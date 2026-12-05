import { describe, it, expect } from 'vitest';
import { fixtureContentSource, loadSampleCdr } from '@contracts';
import { Ledger } from '../../billing/src/ledger';
import { FileCdrProvider } from '../../billing/src/adapters/file-cdr';
import { reconcile } from '../../billing/src/reconcile';
import { Gateway, type Facility } from '../src/gateway';

const facility: Facility = {
  id: 'ZK-1',
  vatRate: 0.23,
  aniAllowlist: new Set(['48600000001', '48600000002']),
  stateDate: '2026-09-02',
};

function newGateway() {
  const ledger = new Ledger();
  const provider = new FileCdrProvider(facility.aniAllowlist);
  const gw = new Gateway({ ledger, provider, content: fixtureContentSource(), facility });
  return { ledger, provider, gw };
}

describe('Pionowy przekrój: połączenie → artykuł → audio → cena → zgoda → ledger → CDR → reconcile', () => {
  it('pełny płatny przepływ nalicza raz i uzgadnia się z CDR jako match', async () => {
    const { ledger, gw } = newGateway();
    const { callId, response } = await gw.startCall({ facilityId: 'ZK-1', ani: '48600000001', operatorCallId: 'OP-C1' });
    expect(response.state).toBe('greeting');

    gw.sendDtmf(callId, '1'); // greeting -> menu
    gw.sendDtmf(callId, '1'); // menu -> pick_act
    gw.sendDtmf(callId, '#', '60'); // -> pick_article (KKW)
    const offer = gw.sendDtmf(callId, '#', '8'); // -> offer_price
    expect(offer.state).toBe('offer_price');
    expect(offer.billing?.action).toBe('announce_price');
    expect(ledger.all()).toHaveLength(0); // jeszcze nic nie naliczono

    const played = gw.sendDtmf(callId, '#'); // potwierdzenie -> naliczenie
    expect(played.state).toBe('playing');
    expect(played.billing?.action).toBe('commit_paid_content');

    ledger.assertBalanced();
    expect(ledger.grossFor('OP-C1')).toBe(150);

    const summary = gw.endCall(callId);
    expect(summary.charged).toBe(true);
    expect(summary.totalGrossMinor).toBe(150);

    const report = reconcile({ facilityId: 'ZK-1', from: '2026-12-04', to: '2026-12-04', cdr: loadSampleCdr(), ledger, outcomes: gw.collectedOutcomes() });
    const c1 = report.lines.find((l) => l.operatorCallId === 'OP-C1');
    expect(c1?.klass).toBe('match');
  });

  it('free_but_charged wpięte end-to-end: darmowe połączenie + CDR z opłatą → zwrot', async () => {
    const { ledger, gw } = newGateway();
    const { callId } = await gw.startCall({ facilityId: 'ZK-1', ani: '48600000002', operatorCallId: 'OP-FREE' });
    gw.sendDtmf(callId, '1');
    gw.sendDtmf(callId, '1');
    gw.sendDtmf(callId, '#', '10');
    gw.sendDtmf(callId, '#', '42'); // Konstytucja — darmowe
    gw.endCall(callId); // outcome: deliveredPaid=false
    const cdr = [{ cdrId: 'CDR-F', operatorCallId: 'OP-FREE', ani: '48600000002', startedAt: '2026-12-04T10:00:00Z', durationSec: 40, chargedMinor: 90, currency: 'PLN' as const }];
    const report = reconcile({ facilityId: 'ZK-1', from: '2026-12-04', to: '2026-12-04', cdr, ledger, outcomes: gw.collectedOutcomes() });
    const line = report.lines.find((l) => l.operatorCallId === 'OP-FREE');
    expect(line?.klass).toBe('free_but_charged');
    expect(report.totals.refundsSuggestedMinor).toBe(90);
  });

  it('odrzuca ANI spoza puli budek (ZK-T2)', async () => {
    const { gw } = newGateway();
    await expect(gw.startCall({ facilityId: 'ZK-1', ani: '48999999999', operatorCallId: 'OP-X' })).rejects.toThrow(/ANI_NOT_ALLOWED|odrzucone/);
  });

  it('failed call = no charge: rezygnacja przy ofercie ceny nie nalicza', async () => {
    const { ledger, gw } = newGateway();
    const { callId } = await gw.startCall({ facilityId: 'ZK-1', ani: '48600000001', operatorCallId: 'OP-C9' });
    gw.sendDtmf(callId, '1');
    gw.sendDtmf(callId, '1');
    gw.sendDtmf(callId, '#', '60');
    gw.sendDtmf(callId, '#', '8'); // offer_price
    gw.sendDtmf(callId, '*'); // anuluj
    const summary = gw.endCall(callId);
    expect(summary.charged).toBe(false);
    expect(ledger.all()).toHaveLength(0);
  });

  it('treść darmowa (Konstytucja) nie nalicza', async () => {
    const { ledger, gw } = newGateway();
    const { callId } = await gw.startCall({ facilityId: 'ZK-1', ani: '48600000002', operatorCallId: 'OP-C8' });
    gw.sendDtmf(callId, '1');
    gw.sendDtmf(callId, '1');
    gw.sendDtmf(callId, '#', '10');
    const played = gw.sendDtmf(callId, '#', '42');
    expect(played.state).toBe('playing');
    expect(ledger.all()).toHaveLength(0);
  });
});
