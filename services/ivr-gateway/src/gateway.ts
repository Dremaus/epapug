import { createHash, randomUUID } from 'node:crypto';
import {
  EpapugError,
  type CallStateResponse,
  type ContentSource,
  type DtmfKey,
  type Price,
  type TelcoProvider,
} from '@contracts';
import { Ledger, computePrice } from '../../billing/src/ledger';
import type { CallOutcome } from '../../billing/src/reconcile';
import { IvrMachine } from './machine';

export interface Facility {
  id: string;
  vatRate: number;
  aniAllowlist: ReadonlySet<string>;
  stateDate: string;
  /** Sól do haszowania ANI (DPIA: ANI tylko jako pseudonim). Domyślnie wyprowadzana z id. */
  aniSalt?: string;
}

interface CallMeta {
  machine: IvrMachine;
  facilityId: string;
  /** Pseudonim ANI (sól+hash). Surowego ANI nie przechowujemy po weryfikacji. */
  aniHash: string;
  operatorCallId: string;
}

export interface CallSummary {
  callId: string;
  charged: boolean;
  totalGrossMinor: number;
  txnIds: string[];
}

/** Kompozycja: maszyna IVR + ledger + port telco. Naliczenie TYLKO przy commit_paid_content. */
export class Gateway {
  private readonly calls = new Map<string, CallMeta>();
  private readonly outcomes: CallOutcome[] = [];

  private hashAni(ani: string): string {
    const salt = this.deps.facility.aniSalt ?? `salt:${this.deps.facility.id}`;
    return createHash('sha256').update(`${salt}:${ani}`).digest('hex');
  }

  constructor(
    private readonly deps: {
      ledger: Ledger;
      provider: TelcoProvider;
      content: ContentSource;
      facility: Facility;
    },
  ) {}

  private priceForPaidSegment(): Price {
    return computePrice(
      [
        { chargeType: 'SETUP', unitNetMinor: 50, units: 1 },
        { chargeType: 'SEGMENT', unitNetMinor: 72, units: 1 },
      ],
      this.deps.facility.vatRate,
    );
  }

  async startCall(input: { facilityId: string; ani: string; operatorCallId: string }): Promise<{ callId: string; response: CallStateResponse }> {
    if (input.facilityId !== this.deps.facility.id) {
      throw new EpapugError('FORBIDDEN', 'Nieznany zakład.');
    }
    const verdict = await this.deps.provider.verifyCall(input);
    if (!verdict.allowed) {
      throw new EpapugError(verdict.reason ?? 'FORBIDDEN', 'Połączenie odrzucone.');
    }
    const callId = randomUUID();
    const machine = new IvrMachine(callId, this.deps.content, {
      stateDate: this.deps.facility.stateDate,
      priceForPaidSegment: () => this.priceForPaidSegment(),
    });
    // DPIA: surowy ANI użyty tylko do verifyCall; przechowujemy wyłącznie pseudonim.
    this.calls.set(callId, { machine, facilityId: input.facilityId, aniHash: this.hashAni(input.ani), operatorCallId: input.operatorCallId });
    return { callId, response: machine.start() };
  }

  sendDtmf(callId: string, key: DtmfKey, buffer?: string): CallStateResponse {
    const meta = this.calls.get(callId);
    if (!meta) throw new EpapugError('CALL_NOT_FOUND', 'Brak sesji.');
    const response = meta.machine.input(key, buffer);
    if (response.billing?.action === 'commit_paid_content' && response.billing.price) {
      // Failed-call-no-charge: naliczamy dopiero tutaj, po potwierdzeniu #.
      this.deps.ledger.charge({
        callId,
        operatorCallId: meta.operatorCallId,
        facilityId: meta.facilityId,
        price: response.billing.price,
        idempotencyKey: `${meta.facilityId}:${callId}:paid`,
      });
    }
    return response;
  }

  endCall(callId: string): CallSummary {
    const meta = this.calls.get(callId);
    if (!meta) throw new EpapugError('CALL_NOT_FOUND', 'Brak sesji.');
    const charges = this.deps.ledger.all().filter((t) => t.callId === callId && t.kind === 'charge');
    const totalGrossMinor = this.deps.ledger.grossFor(meta.operatorCallId);
    // Zapis wyniku połączenia do późniejszej reconciliation (free_but_charged).
    this.outcomes.push({ operatorCallId: meta.operatorCallId, deliveredPaid: meta.machine.paidCommitted });
    this.calls.delete(callId);
    return { callId, charged: charges.length > 0, totalGrossMinor, txnIds: charges.map((t) => t.txnId) };
  }

  /** Wyniki zakończonych połączeń — wejście do reconcile (klasyfikacja free_but_charged). */
  collectedOutcomes(): CallOutcome[] {
    return [...this.outcomes];
  }
}
