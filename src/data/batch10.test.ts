import { describe, expect, it } from 'vitest';
import { TEMPLATES } from './templates';
import { BATCH10_ETPC } from './templates/batch10-etpc';

const BATCH = '2026-12-06-s10';
const ECHR = 'https://www.echr.coe.int/documents/d/echr/Convention_ENG';
const RULES = 'https://www.echr.coe.int/documents/d/echr/Rules_Court_ENG';
const PD39 = 'https://www.echr.coe.int/documents/d/echr/pd_interim_measures_eng';
const CM = 'https://www.coe.int/en/web/execution/the-supervision-process';

const ALLOWED: Record<string, Set<string>> = {
  [ECHR]: new Set(['34', '35', '37', '39', '41', '43', '46']),
  [RULES]: new Set(['36', '39', '43', '47', '62', '73', '79', '80', '81', '105', '106', '107']),
  [PD39]: new Set(['39']),
  [CM]: new Set(['46'])
};

describe('partia 10 — pisma proceduralne ETPC', () => {
  it('ma co najmniej 12 wzorów i wszystkie są oznaczone partią 10', () => {
    expect(BATCH10_ETPC.length).toBeGreaterThanOrEqual(12);
    for (const t of BATCH10_ETPC) expect(t.addedIn, t.id).toBe(BATCH);
  });

  it('cytuje wyłącznie oficjalne źródła ETPC z allowlisty', () => {
    for (const t of BATCH10_ETPC) {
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
    for (const t of BATCH10_ETPC) {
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
    for (const t of BATCH10_ETPC) {
      const text = [t.deadline, t.description, t.authority, ...t.checklist, t.body({})].join(' ');
      expect(text, t.id).not.toMatch(/\d[\d\s]*(zł|złotych|PLN)/i);
    }
  });

  it('sprawy wysokiego ryzyka są oznaczone jako high', () => {
    for (const t of BATCH10_ETPC) {
      if (/szkic|środek tymczasowy|Wielkiej Izby|wznowienie/i.test(t.title)) {
        expect(t.risk, t.id).toBe('high');
      }
    }
  });

  it('nie udaje oficjalnego formularza ETPC', () => {
    for (const t of BATCH10_ETPC) {
      expect(t.description, t.id).not.toMatch(/oficjalny formularz ETPC$/i);
      expect(t.body({}), t.id).toMatch(/nie (jest )?oficjaln|formularz|wzór redakcyjny|szkic/i);
    }
  });
});
