import { randomUUID } from 'node:crypto';
import { EpapugError, type LedgerEntry, type Price, type PriceItem } from '@contracts';

export type TxnKind = 'charge' | 'refund' | 'adjustment';

export interface LedgerTxn {
  txnId: string;
  idempotencyKey: string;
  callId: string;
  operatorCallId: string;
  facilityId: string;
  kind: TxnKind;
  createdAt: string;
  entries: LedgerEntry[];
  reason?: string;
}

/** Cena: grosze netto → brutto z VAT, zaokrąglenie half-up do grosza. */
export function computePrice(items: PriceItem[], vatRate: number): Price {
  const netMinor = items.reduce((s, it) => s + it.unitNetMinor * (it.units ?? 1), 0);
  const totalGrossMinor = Math.round(netMinor * (1 + vatRate));
  return { currency: 'PLN', items, vatRate, totalGrossMinor };
}

/**
 * Ledger podwójnego zapisu, append-only, idempotentny.
 * Niezmiennik: suma amountMinor każdej transakcji = 0.
 * Konwencja znaku: receivable_operator (+) to należność ePapug od operatora;
 * revenue_epapug (−) i vat_payable (−) to jej rozksięgowanie.
 */
export class Ledger {
  private readonly txns: LedgerTxn[] = [];
  private readonly byKey = new Map<string, LedgerTxn>();

  /** Idempotentne zaksięgowanie. Powtórka z tym samym kluczem zwraca istniejącą transakcję. */
  post(txn: Omit<LedgerTxn, 'txnId' | 'createdAt'>): LedgerTxn {
    const existing = this.byKey.get(txn.idempotencyKey);
    if (existing) {
      // Konflikt tylko gdy ten sam klucz miałby inną treść (ochrona przed cichym nadpisaniem).
      if (sumMinor(existing.entries) !== 0 || !sameEntries(existing.entries, txn.entries)) {
        throw new EpapugError('IDEMPOTENCY_CONFLICT', `Klucz ${txn.idempotencyKey} użyty z inną treścią.`);
      }
      return existing;
    }
    if (sumMinor(txn.entries) !== 0) {
      throw new EpapugError('INVALID_INPUT', 'Transakcja niezbilansowana (suma ≠ 0).');
    }
    const full: LedgerTxn = { ...txn, txnId: randomUUID(), createdAt: new Date().toISOString() };
    this.txns.push(full);
    this.byKey.set(full.idempotencyKey, full);
    return full;
  }

  charge(input: {
    callId: string;
    operatorCallId: string;
    facilityId: string;
    price: Price;
    idempotencyKey: string;
  }): LedgerTxn {
    const gross = input.price.totalGrossMinor;
    const net = input.price.items.reduce((s, it) => s + it.unitNetMinor * (it.units ?? 1), 0);
    const vat = gross - net;
    return this.post({
      idempotencyKey: input.idempotencyKey,
      callId: input.callId,
      operatorCallId: input.operatorCallId,
      facilityId: input.facilityId,
      kind: 'charge',
      entries: [
        { account: 'receivable_operator', amountMinor: gross },
        { account: 'revenue_epapug', amountMinor: -net },
        { account: 'vat_payable', amountMinor: -vat },
      ],
    });
  }

  refund(input: {
    callId: string;
    operatorCallId: string;
    facilityId: string;
    amountGrossMinor: number;
    reason: string;
    idempotencyKey: string;
  }): LedgerTxn {
    return this.post({
      idempotencyKey: input.idempotencyKey,
      callId: input.callId,
      operatorCallId: input.operatorCallId,
      facilityId: input.facilityId,
      kind: 'refund',
      reason: input.reason,
      entries: [
        { account: 'receivable_operator', amountMinor: -input.amountGrossMinor },
        { account: 'refund', amountMinor: input.amountGrossMinor },
      ],
    });
  }

  all(): readonly LedgerTxn[] {
    return this.txns;
  }

  chargesFor(operatorCallId: string): LedgerTxn[] {
    return this.txns.filter((t) => t.kind === 'charge' && t.operatorCallId === operatorCallId);
  }

  grossFor(operatorCallId: string): number {
    return this.chargesFor(operatorCallId)
      .flatMap((t) => t.entries)
      .filter((e) => e.account === 'receivable_operator')
      .reduce((s, e) => s + e.amountMinor, 0);
  }

  /** Niezmiennik globalny: każda transakcja się bilansuje. */
  assertBalanced(): void {
    for (const t of this.txns) {
      if (sumMinor(t.entries) !== 0) {
        throw new EpapugError('INVALID_INPUT', `Transakcja ${t.txnId} niezbilansowana.`);
      }
    }
  }
}

function sumMinor(entries: LedgerEntry[]): number {
  return entries.reduce((s, e) => s + e.amountMinor, 0);
}

function sameEntries(a: LedgerEntry[], b: LedgerEntry[]): boolean {
  if (a.length !== b.length) return false;
  const key = (e: LedgerEntry) => `${e.account}:${e.amountMinor}`;
  const as = a.map(key).sort();
  const bs = b.map(key).sort();
  return as.every((x, i) => x === bs[i]);
}
