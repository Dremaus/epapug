import { describe, expect, it } from 'vitest';
import { computePriceStub, fixtureContentSource } from './helpers';
import { IvrMachine } from '../src/machine';
import { versusMock, type VersusBehavior } from './versus-mock';

function newMachine(versusEnabled = true) {
  return new IvrMachine('call-versus-1', fixtureContentSource(), {
    stateDate: '2026-09-02',
    priceForPaidSegment: computePriceStub,
    versusEnabled,
  });
}

async function answer(m: IvrMachine, behavior: VersusBehavior = 'answer') {
  m.startSpeech();
  return m.handleSpeech('chcę informacji o karze', versusMock(behavior));
}

describe('Versus — odpowiedź głosowa za flagą', () => {
  it('domyślnie wyłączona: startSpeech wraca do menu DTMF', () => {
    const r = newMachine(false).startSpeech();
    expect(r.state).toBe('menu');
    expect(r.billing?.action).toBe('cancel_no_charge');
    expect(r.audioPlan.segments[0].text).toMatch(/nie naliczono opłaty/i);
  });

  it('poprawna odpowiedź: cena przed odtworzeniem, #, disclaimer i pełny tekst', async () => {
    const m = newMachine();
    expect(m.startSpeech().state).toBe('speech_intro');
    const offer = await answer(m);
    expect(offer.state).toBe('offer_price');
    expect(offer.billing?.action).toBe('announce_price');
    expect(m.paidCommitted).toBe(false);

    const played = m.input('#');
    expect(played.state).toBe('playing');
    expect(played.billing?.action).toBe('commit_paid_content');
    expect(played.audioPlan.segments[0].text).toMatch(/^Stan prawny: 2026-09-02\./);
    expect(played.audioPlan.segments[0].text).toMatch(/nie porada/i);
    expect(played.audioPlan.segments[0].text).toMatch(/pomocy obrońcy/i);
    expect(played.audioPlan.segments[1].text).toMatch(/1 pełny tekst.*9 menu/i);
    expect(m.paidCommitted).toBe(true);

    const full = m.input('1');
    expect(full.state).toBe('playing');
    expect(full.audioPlan.segments[0].kind).toBe('legal_fulltext');
    expect(full.audioPlan.segments[0].text).toMatch(/Kodeks karny wykonawczy|przepis stanowi/i);
  });

  it('brak cytatu: brak odtworzenia, menu DTMF, bez opłaty', async () => {
    const m = newMachine();
    const r = await answer(m, 'invalid-citation');
    expect(r.state).toBe('menu');
    expect(r.billing?.action).toBe('cancel_no_charge');
    expect(r.audioPlan.segments[0].text).toMatch(/Nie mogę bezpiecznie odtworzyć/i);
    expect(m.paidCommitted).toBe(false);
    expect(m.input('1').state).toBe('pick_act');
  });

  it('fragment niezgodny z korpusem jest odrzucany', async () => {
    const m = newMachine();
    const r = await answer(m, 'mismatch');
    expect(r.state).toBe('menu');
    expect(r.billing?.action).toBe('cancel_no_charge');
    expect(m.paidCommitted).toBe(false);
  });

  it('niezgodny stateDate jest odrzucany', async () => {
    const m = newMachine();
    const r = await answer(m, 'wrong-date');
    expect(r.state).toBe('menu');
    expect(r.billing?.action).toBe('cancel_no_charge');
    expect(m.paidCommitted).toBe(false);
  });

  it('zakazane sformułowania (ocena szans/strategia) są odrzucane', async () => {
    const m = newMachine();
    const r = await answer(m, 'banned');
    expect(r.state).toBe('menu');
    expect(r.billing?.action).toBe('cancel_no_charge');
    expect(m.paidCommitted).toBe(false);
  });

  it('odmowa, timeout i injection kończą się fallbackiem bez opłaty', async () => {
    for (const behavior of ['refusal', 'timeout', 'injection', 'transport-timeout'] as const) {
      const m = newMachine();
      const r = await answer(m, behavior);
      expect(r.state).toBe('menu');
      expect(r.billing?.action).toBe('cancel_no_charge');
      expect(m.paidCommitted).toBe(false);
    }
  });

  it('odmowa i timeout podają stan prawny, gdy Versus go zwrócił', async () => {
    for (const behavior of ['refusal', 'timeout'] as const) {
      const m = newMachine();
      const r = await answer(m, behavior);
      expect(r.audioPlan.segments[0].text).toMatch(/^Stan prawny: 2026-09-02\./);
      expect(r.billing?.action).toBe('cancel_no_charge');
    }
  });
});
