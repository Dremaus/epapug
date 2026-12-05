import type { CdrRecord, ReconcileClass } from '@contracts';
import type { Ledger } from './ledger';

export interface CallOutcome {
  operatorCallId: string;
  /** Czy dostarczono płatną treść (po ogłoszeniu ceny i potwierdzeniu #). */
  deliveredPaid: boolean;
}

export interface ReconcileLine {
  operatorCallId: string;
  klass: ReconcileClass;
  cdrChargedMinor: number;
  ledgerGrossMinor: number;
  refundSuggestedMinor: number;
}

export interface ReconcileReport {
  facilityId: string;
  from: string;
  to: string;
  classes: Record<ReconcileClass, number>;
  totals: { cdrGrossMinor: number; ledgerGrossMinor: number; refundsSuggestedMinor: number };
  lines: ReconcileLine[];
}

/**
 * Dopasowanie CDR ↔ ledger po operatorCallId i klasyfikacja rozbieżności.
 * (customer-billing-ops: klasyfikuj zanim zasugerujesz zwrot.)
 */
export function reconcile(input: {
  facilityId: string;
  from: string;
  to: string;
  cdr: CdrRecord[];
  ledger: Ledger;
  outcomes?: CallOutcome[];
}): ReconcileReport {
  const outcomeBy = new Map((input.outcomes ?? []).map((o) => [o.operatorCallId, o]));
  const cdrBy = new Map(input.cdr.map((c) => [c.operatorCallId, c]));

  const ledgerOpIds = new Set(input.ledger.all().filter((t) => t.kind === 'charge').map((t) => t.operatorCallId));
  const allIds = new Set<string>([...cdrBy.keys(), ...ledgerOpIds]);

  const classes: Record<ReconcileClass, number> = {
    match: 0,
    operator_only: 0,
    ledger_only: 0,
    amount_mismatch: 0,
    free_but_charged: 0,
  };
  const lines: ReconcileLine[] = [];
  let cdrGrossMinor = 0;
  let ledgerGrossMinor = 0;
  let refundsSuggestedMinor = 0;

  for (const opId of [...allIds].sort()) {
    const cdr = cdrBy.get(opId);
    const ledgerGross = input.ledger.grossFor(opId);
    const cdrCharged = cdr?.chargedMinor ?? 0;
    cdrGrossMinor += cdrCharged;
    ledgerGrossMinor += ledgerGross;

    let klass: ReconcileClass;
    let refund = 0;

    if (cdr && ledgerGross > 0) {
      if (cdrCharged === ledgerGross) {
        klass = 'match';
      } else {
        klass = 'amount_mismatch';
        refund = Math.max(0, cdrCharged - ledgerGross);
      }
    } else if (cdr && ledgerGross === 0) {
      const outcome = outcomeBy.get(opId);
      if (outcome && outcome.deliveredPaid === false && cdrCharged > 0) {
        klass = 'free_but_charged';
        refund = cdrCharged;
      } else {
        klass = 'operator_only';
      }
    } else {
      klass = 'ledger_only';
    }

    classes[klass] += 1;
    refundsSuggestedMinor += refund;
    lines.push({ operatorCallId: opId, klass, cdrChargedMinor: cdrCharged, ledgerGrossMinor: ledgerGross, refundSuggestedMinor: refund });
  }

  return {
    facilityId: input.facilityId,
    from: input.from,
    to: input.to,
    classes,
    totals: { cdrGrossMinor, ledgerGrossMinor, refundsSuggestedMinor },
    lines,
  };
}
