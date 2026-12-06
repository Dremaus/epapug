import { describe, expect, it } from 'vitest';
import { TEMPLATES } from './templates';
import { BATCH11_ETPC2 } from './templates/batch11-etpc2';

const BATCH = '2026-12-06-s11';
const ECHR = 'https://www.echr.coe.int/documents/d/echr/Convention_ENG';
const RULES = 'https://www.echr.coe.int/documents/d/echr/Rules_Court_ENG';
const PD39 = 'https://www.echr.coe.int/documents/d/echr/pd_interim_measures_eng';

const ALLOWED: Record<string, Set<string>> = {
  [ECHR]: new Set(['34', '35', '37', '39', '41', '43', '46']),
  [RULES]: new Set(['36', '39', '41', '43', '47', '54', '59', '60', '62', '73', '79', '80', '81', '105', '106', '107']),
  [PD39]: new Set(['39'])
};

describe('partia 11 — dalsze pisma ETPC', () => {
  it('ma co najmniej 5 wzorów i wszystkie są oznaczone partią 11', () => {
    expect(BATCH11_ETPC2.length).toBeGreaterThanOrEqual(5);
    for (const t of BATCH11_ETPC2) expect(t.addedIn, t.id).toBe(BATCH);
  });

  it('cytuje wyłącznie oficjalne źródła ETPC z allowlisty', () => {
    for (const t of BATCH11_ETPC2) {
      expect(t.legalBasis.length, `${t.id} legalBasis`).toBeGreaterThan(0);
      for (const c of t.legalBasis) {
        expect(c.actSlug, `${t.id} nie może udawać aktu z korpusu`).toBe('');
        expect(c.sourceUrl, `${t.id} sourceUrl`).toBeTruthy();
        const allowed = ALLOWED[c.sourceUrl!];
        expect(allowed, `${t.id}: nieznane źródło ${c.sourceUrl}`).toBeTruthy();
        expect(allowed.has(c.article), `${t.id}: ${c.actShort} ${c.article}`).toBe(true);
      }
    }
  });

  it('identyfikatory i tytuły są unikalne w całym katalogu', () => {
    const ids = TEMPLATES.map((t) => t.id);
    expect(new Set(ids).size, 'id').toBe(ids.length);
    const titles = TEMPLATES.map((t) => t.title.trim().toLowerCase());
    expect(new Set(titles).size, 'title').toBe(titles.length);
  });

  it('jakość: 6–12 pól, checklista, załącznik, termin i treść', () => {
    for (const t of BATCH11_ETPC2) {
      expect(t.category, t.id).toBe('Prawa człowieka');
      expect(t.fields.length, `${t.id} fields`).toBeGreaterThanOrEqual(6);
      expect(t.fields.length, `${t.id} fields`).toBeLessThanOrEqual(12);
      expect(t.checklist.length, `${t.id} checklist`).toBeGreaterThanOrEqual(4);
      expect(t.attachments.length, `${t.id} attachments`).toBeGreaterThanOrEqual(1);
      expect(t.deadline, `${t.id} deadline`).toMatch(/art\.|rule|sprawdź|brak/i);
      expect(t.sourceUrl, `${t.id} sourceUrl`).toMatch(/^https:\/\//);
      expect(t.license.length, `${t.id} license`).toBeGreaterThan(10);
      expect(['standard', 'elevated', 'high']).toContain(t.risk);
      const body = t.body({});
      expect(body, t.id).not.toMatch(/undefined|NaN|\[object Object\]/);
      for (const f of t.fields.filter((x) => x.required)) {
        expect(f.hint.trim().length, `${t.id}.${f.id} hint`).toBeGreaterThan(3);
        const marker = `ZNACZNIK${f.id.toUpperCase()}`;
        expect(t.body({ [f.id]: marker }), `${t.id} nie używa pola ${f.id}`).toContain(marker);
      }
    }
  });

  it('nie podaje kwot w złotych', () => {
    for (const t of BATCH11_ETPC2) {
      const text = [t.deadline, t.description, t.authority, ...t.checklist, t.body({})].join(' ');
      expect(text, t.id).not.toMatch(/\d[\d\s]*(zł|złotych|PLN)/i);
    }
  });

  it('sprawy wysokiego ryzyka są oznaczone jako high', () => {
    for (const t of BATCH11_ETPC2) {
      if (/uchylenie.*Rule 39/i.test(t.title)) expect(t.risk, t.id).toBe('high');
    }
  });

  it('nie udaje oficjalnego formularza ETPC', () => {
    for (const t of BATCH11_ETPC2) {
      expect(t.description, t.id).not.toMatch(/oficjalny formularz ETPC$/i);
      expect(t.body({}), t.id).toMatch(/nie (jest )?oficjaln|formularz|wzór redakcyjny|szkic/i);
    }
  });
});
