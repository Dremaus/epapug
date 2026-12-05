import { describe, it, expect } from 'vitest';
import { fixtureContentSource, computePriceStub } from './helpers';
import { IvrMachine } from '../src/machine';

function newMachine() {
  return new IvrMachine('call-1', fixtureContentSource(), { stateDate: '2026-09-02', priceForPaidSegment: computePriceStub });
}

function toArticle(m: IvrMachine, actCode: string, article: string) {
  m.start();
  m.input('1'); // greeting -> menu
  m.input('1'); // menu -> pick_act
  m.input('#', actCode); // -> pick_article
  return m.input('#', article);
}

describe('IvrMachine — powitanie i disclaimer', () => {
  it('pierwszy plan zaczyna się od disclaimera i informacji o monitoringu', () => {
    const r = newMachine().start();
    expect(r.state).toBe('greeting');
    expect(r.audioPlan.segments[0].kind).toBe('disclaimer');
    expect(r.audioPlan.segments.some((s) => s.kind === 'monitoring_notice')).toBe(true);
    expect(r.audioPlan.segments.some((s) => /nie porada prawna/i.test(s.text))).toBe(true);
  });
});

describe('IvrMachine — bramka przeglądu', () => {
  it('blokuje segment nieprzejrzany (KKW art. 105) i nie nalicza', () => {
    const m = newMachine();
    const r = toArticle(m, '60', '105');
    expect(r.state).toBe('pick_article');
    expect(r.audioPlan.segments[0].kind).toBe('error');
    expect(r.billing?.action).toBe('none');
    // żaden segment nieprzejrzany nie trafia do planu
    expect(r.audioPlan.segments.every((s) => s.reviewStatus !== 'nieprzejrzany')).toBe(true);
    expect(m.paidCommitted).toBe(false);
  });
});

describe('IvrMachine — treść darmowa', () => {
  it('Konstytucja art. 42 gra od razu, bez ceny i bez naliczenia', () => {
    const m = newMachine();
    const r = toArticle(m, '10', '42');
    expect(r.state).toBe('playing');
    expect(r.billing?.action).toBe('none');
    expect(r.audioPlan.segments[0].text).toMatch(/prawo do obrony/i);
  });
});

describe('IvrMachine — cena przed naliczeniem', () => {
  it('KKW art. 8 ogłasza cenę przed naliczeniem; dopiero # commituje', () => {
    const m = newMachine();
    const offer = toArticle(m, '60', '8');
    expect(offer.state).toBe('offer_price');
    expect(offer.billing?.action).toBe('announce_price');
    expect(offer.billing?.price?.totalGrossMinor).toBe(150);
    expect(m.paidCommitted).toBe(false);

    const played = m.input('#');
    expect(played.state).toBe('playing');
    expect(played.billing?.action).toBe('commit_paid_content');
    expect(m.paidCommitted).toBe(true);
  });

  it('gwiazdka przy ofercie ceny anuluje bez opłaty', () => {
    const m = newMachine();
    toArticle(m, '60', '8');
    const r = m.input('*');
    expect(r.state).toBe('ended');
    expect(r.billing?.action).toBe('cancel_no_charge');
    expect(m.paidCommitted).toBe(false);
  });
});

describe('IvrMachine — walidacja wejścia (ZK-T12)', () => {
  function toPickArticle(m: IvrMachine, actCode: string) {
    m.start();
    m.input('1');
    m.input('1');
    m.input('#', actCode);
  }
  it('odrzuca numer artykułu z path traversal / nie-cyframi', () => {
    for (const bad of ['../etc', '1/2', ' 42; rm', 'abc', '']) {
      const m = newMachine();
      toPickArticle(m, '60');
      const r = m.input('#', bad);
      expect(r.state).toBe('pick_article');
      expect(r.audioPlan.segments[0].kind).toBe('error');
      expect(m.paidCommitted).toBe(false);
    }
  });
});

describe('IvrMachine — determinizm', () => {
  it('ten sam ciąg DTMF daje ten sam stan', () => {
    const a = newMachine();
    const b = newMachine();
    const ra = toArticle(a, '60', '8');
    const rb = toArticle(b, '60', '8');
    expect(ra.state).toBe(rb.state);
    expect(ra.billing?.price?.totalGrossMinor).toBe(rb.billing?.price?.totalGrossMinor);
  });
});
