import { describe, it, expect } from 'vitest';
import { Ledger, computePrice } from '../src/ledger';

const price = () => computePrice([{ chargeType: 'SETUP', unitNetMinor: 50, units: 1 }, { chargeType: 'SEGMENT', unitNetMinor: 72, units: 1 }], 0.23);

describe('computePrice', () => {
  it('liczy brutto z VAT half-up (122 netto, 23% → 150 brutto)', () => {
    const p = price();
    expect(p.totalGrossMinor).toBe(150);
  });
});

describe('Ledger — podwójny zapis', () => {
  it('każda transakcja bilansuje się do zera', () => {
    const l = new Ledger();
    l.charge({ callId: 'c1', operatorCallId: 'OP-1', facilityId: 'ZK-1', price: price(), idempotencyKey: 'k1' });
    l.assertBalanced();
    const txn = l.all()[0];
    expect(txn.entries.reduce((s, e) => s + e.amountMinor, 0)).toBe(0);
    expect(txn.entries).toEqual(
      expect.arrayContaining([
        { account: 'receivable_operator', amountMinor: 150 },
        { account: 'revenue_epapug', amountMinor: -122 },
        { account: 'vat_payable', amountMinor: -28 },
      ]),
    );
  });

  it('jest idempotentny: ten sam klucz nie tworzy drugiej transakcji', () => {
    const l = new Ledger();
    const a = l.charge({ callId: 'c1', operatorCallId: 'OP-1', facilityId: 'ZK-1', price: price(), idempotencyKey: 'k1' });
    const b = l.charge({ callId: 'c1', operatorCallId: 'OP-1', facilityId: 'ZK-1', price: price(), idempotencyKey: 'k1' });
    expect(l.all()).toHaveLength(1);
    expect(a.txnId).toBe(b.txnId);
  });

  it('wykrywa konflikt idempotencji przy innej treści', () => {
    const l = new Ledger();
    l.charge({ callId: 'c1', operatorCallId: 'OP-1', facilityId: 'ZK-1', price: price(), idempotencyKey: 'k1' });
    const other = computePrice([{ chargeType: 'SETUP', unitNetMinor: 999, units: 1 }], 0.23);
    expect(() => l.charge({ callId: 'c1', operatorCallId: 'OP-1', facilityId: 'ZK-1', price: other, idempotencyKey: 'k1' })).toThrow(/IDEMPOTENCY_CONFLICT|użyty z inną/);
  });

  it('odrzuca niezbilansowaną transakcję', () => {
    const l = new Ledger();
    expect(() =>
      l.post({ idempotencyKey: 'x', callId: 'c', operatorCallId: 'o', facilityId: 'f', kind: 'adjustment', entries: [{ account: 'adjustment', amountMinor: 10 }] }),
    ).toThrow(/niezbilansowana/);
  });

  it('zwrot to przeciwstawne wpisy; należność spada', () => {
    const l = new Ledger();
    l.charge({ callId: 'c1', operatorCallId: 'OP-1', facilityId: 'ZK-1', price: price(), idempotencyKey: 'k1' });
    l.refund({ callId: 'c1', operatorCallId: 'OP-1', facilityId: 'ZK-1', amountGrossMinor: 150, reason: 'no_content_delivered', idempotencyKey: 'r1' });
    l.assertBalanced();
    expect(l.grossFor('OP-1')).toBe(150); // grossFor liczy tylko charge; należność netto = 0 po zwrocie
    const refundTxn = l.all().find((t) => t.kind === 'refund')!;
    expect(refundTxn.entries.reduce((s, e) => s + e.amountMinor, 0)).toBe(0);
  });
});
