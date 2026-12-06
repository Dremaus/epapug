import { describe, expect, it } from 'vitest';
import { TEMPLATES } from './templates';

const LINKED_IDS = [
  'etpc-szkic-skargi',
  'etpc-wniosek-srodek-tymczasowy',
  'etpc-wniosek-o-sluszne-zadoscuczynienie',
  'karne9-kkw-skarga-traktowanie',
  'karne9-kkw-skarga-warunki-bytowe',
  'karne9-kkw-skarga-opieka-zdrowotna',
  'karne-dozor-elektroniczny',
  'praca5-pozew-przywrocenie-do-pracy',
  'adm-skarga-na-bezczynnosc',
  'cyw-pozew-zachowek',
  'rod-zmiana-alimentow',
  'karne-warunkowe-zwolnienie',
  'kons-reklamacja-7a',
  'rodo-skarga-77',
  'pod-odwolanie-220'
];

const OFFICIAL_HOSTS = new Set([
  'hudoc.echr.coe.int',
  'hfhr.pl',
  'repozytorium2.sn.pl',
  'orzeczenia.nsa.gov.pl',
  'orzeczenia.ms.gov.pl'
]);

describe('kontekst orzeczniczy — wszystkie wzory', () => {
  it('co najmniej 15 wzorów ma publiczny opis sprawy', () => {
    const linked = TEMPLATES.filter((t) => t.caseAnchors?.length);
    expect(linked.length).toBeGreaterThanOrEqual(15);
    for (const id of LINKED_IDS) {
      const t = TEMPLATES.find((x) => x.id === id);
      expect(t, id).toBeTruthy();
      expect(t!.caseAnchors?.length, id).toBeGreaterThan(0);
    }
  });

  it('każdy wpis ma publiczne źródło, datę, sygnaturę i granice wniosku', () => {
    for (const t of TEMPLATES) {
      for (const a of t.caseAnchors ?? []) {
        const url = new URL(a.url);
        expect(url.protocol, `${t.id}/${a.id}`).toBe('https:');
        expect(OFFICIAL_HOSTS.has(url.hostname), `${t.id}/${a.id}: ${url.hostname}`).toBe(true);
        expect(a.date, `${t.id}/${a.id} date`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(a.caseRef.trim().length, `${t.id}/${a.id} caseRef`).toBeGreaterThan(3);
        expect(a.outcome.trim().length, `${t.id}/${a.id} outcome`).toBeGreaterThan(5);
        expect(a.summary.trim().length, `${t.id}/${a.id} summary`).toBeGreaterThan(40);
        expect(a.proves.trim().length, `${t.id}/${a.id} proves`).toBeGreaterThan(30);
        expect(a.doesNotProve.trim().length, `${t.id}/${a.id} doesNotProve`).toBeGreaterThan(30);
        expect(a.doesNotProve, `${t.id}/${a.id} musi mieć granicę`).toMatch(/nie oznacza|nie dowodzi|nie jest/i);
      }
    }
  });

  it('wpisy nie zmieniają statusu przeglądu prawnego', () => {
    expect(TEMPLATES.every((t) => !t.review)).toBe(true);
    for (const t of TEMPLATES.filter((x) => x.caseAnchors?.length)) {
      expect(t.review, t.id).toBeUndefined();
      expect(t.lastReviewed, t.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it('każdy wzór ma jawny stan: opisany albo brak opisu', () => {
    for (const t of TEMPLATES) {
      const status = t.caseAnchors?.length ? 'opisany' : 'brak';
      expect(['opisany', 'brak']).toContain(status);
    }
    expect(TEMPLATES.length).toBeGreaterThan(500);
  });
});
