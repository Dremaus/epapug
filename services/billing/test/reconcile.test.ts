import { describe, it, expect } from 'vitest';
import { loadSampleCdr } from '@contracts';
import { Ledger, computePrice } from '../src/ledger';
import { reconcile } from '../src/reconcile';

const price = () => computePrice([{ chargeType: 'SETUP', unitNetMinor: 50, units: 1 }, { chargeType: 'SEGMENT', unitNetMinor: 72, units: 1 }], 0.23);

describe('reconcile — klasyfikacja CDR ↔ ledger (100% fixtures)', () => {
  it('klasyfikuje wszystkie 5 klas na fixtures', () => {
    const ledger = new Ledger();
    // OP-C1 zgodny (gross 150 = CDR 150), OP-C2 niezgodny (150 vs 200), OP-C5 bez CDR.
    ledger.charge({ callId: 'c1', operatorCallId: 'OP-C1', facilityId: 'ZK-1', price: price(), idempotencyKey: 'k1' });
    ledger.charge({ callId: 'c2', operatorCallId: 'OP-C2', facilityId: 'ZK-1', price: price(), idempotencyKey: 'k2' });
    ledger.charge({ callId: 'c5', operatorCallId: 'OP-C5', facilityId: 'ZK-1', price: price(), idempotencyKey: 'k5' });

    const cdr = loadSampleCdr();
    const report = reconcile({
      facilityId: 'ZK-1',
      from: '2026-12-04',
      to: '2026-12-04',
      cdr,
      ledger,
      outcomes: [{ operatorCallId: 'OP-C4', deliveredPaid: false }],
    });

    expect(report.classes).toEqual({
      match: 1,
      amount_mismatch: 1,
      operator_only: 1,
      free_but_charged: 1,
      ledger_only: 1,
    });
    // każda linia sklasyfikowana (brak nieznanych)
    expect(report.lines).toHaveLength(5);
    expect(report.lines.every((l) => l.klass)).toBe(true);
  });

  it('sugeruje zwroty: nadpłata C2 (50) + darmowe-ale-naliczone C4 (100) = 150', () => {
    const ledger = new Ledger();
    ledger.charge({ callId: 'c1', operatorCallId: 'OP-C1', facilityId: 'ZK-1', price: price(), idempotencyKey: 'k1' });
    ledger.charge({ callId: 'c2', operatorCallId: 'OP-C2', facilityId: 'ZK-1', price: price(), idempotencyKey: 'k2' });
    ledger.charge({ callId: 'c5', operatorCallId: 'OP-C5', facilityId: 'ZK-1', price: price(), idempotencyKey: 'k5' });
    const report = reconcile({
      facilityId: 'ZK-1',
      from: '2026-12-04',
      to: '2026-12-04',
      cdr: loadSampleCdr(),
      ledger,
      outcomes: [{ operatorCallId: 'OP-C4', deliveredPaid: false }],
    });
    expect(report.totals.refundsSuggestedMinor).toBe(150);
    expect(report.totals.cdrGrossMinor).toBe(550);
    expect(report.totals.ledgerGrossMinor).toBe(450);
  });
});
