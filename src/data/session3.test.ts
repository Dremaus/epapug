import { describe, expect, it } from 'vitest';
import { TEMPLATES } from './templates';
import { GUIDES } from './guides';
import { COLLECTIONS } from './collections';
import { catalogCounts, filterCatalog, templateAudience, RECENT_BATCH, PROGRAM_TARGET_PER_ACT } from './catalog';
import { lawyerQuestionsFor, nextStepsFor, relatedGuidesForTemplate, relatedTemplatesForGuide } from './relations';
import { watermarkText } from '../lib/watermark';
import { searchGuides, searchTemplates } from '../lib/contentSearch';
import { expandTokens } from '../lib/search';

const NEW = TEMPLATES.filter((t) => t.addedIn === RECENT_BATCH);

describe('sesja 3 — jakość pól i bezpieczniki', () => {
  it('każde wymagane pole ma niepustą podpowiedź', () => {
    for (const t of TEMPLATES) {
      for (const f of t.fields.filter((x) => x.required)) {
        expect(f.hint.trim().length, `${t.id}.${f.id}`).toBeGreaterThan(3);
      }
    }
  });

  it('identyfikatory pól są unikalne w obrębie wzoru', () => {
    for (const t of TEMPLATES) {
      const ids = t.fields.map((f) => f.id);
      expect(new Set(ids).size, t.id).toBe(ids.length);
    }
  });

  it('wzór wysokiego ryzyka ma watermark wymagający prawnika', () => {
    expect(watermarkText('high')).toMatch(/WYMAGA WERYFIKACJI PRAWNIKA/);
    expect(watermarkText('standard')).toMatch(/WZÓR/);
    for (const t of TEMPLATES.filter((x) => x.risk === 'high')) {
      expect(watermarkText(t.risk), t.id).toMatch(/PRAWNIKA/);
    }
  });

  it('nowa partia: 6–12 pól, ≥4 punkty checklisty, ≥1 załącznik, termin z podstawą albo „sprawdź”', () => {
    expect(NEW.length).toBeGreaterThanOrEqual(30);
    for (const t of NEW) {
      expect(t.fields.length, `${t.id} fields`).toBeGreaterThanOrEqual(6);
      expect(t.fields.length, `${t.id} fields`).toBeLessThanOrEqual(12);
      expect(t.checklist.length, `${t.id} checklist`).toBeGreaterThanOrEqual(4);
      expect(t.attachments.length, `${t.id} attachments`).toBeGreaterThanOrEqual(1);
      expect(t.deadline, `${t.id} deadline`).toMatch(/art\.|sprawdź|brak/i);
      const body = t.body({});
      expect(body, t.id).not.toMatch(/undefined|NaN|\[object Object\]/);
      for (const f of t.fields.filter((x) => x.required)) {
        // każde wymagane pole trafia do treści pisma
        const marker = `ZNACZNIK${f.id.toUpperCase()}`;
        expect(t.body({ [f.id]: marker }), `${t.id} nie używa pola ${f.id}`).toContain(marker);
      }
    }
  });

  it('pisma rodzinne o alimenty i rozwód są wysokiego ryzyka', () => {
    for (const t of TEMPLATES.filter((x) => x.category === 'Rodzinne' && /alimen|rozw/i.test(x.title))) {
      expect(t.risk, t.id).toBe('high');
    }
  });

  it('brak cytatów z artykułów z indeksem górnym (nie ma ich jako odrębnych rekordów w korpusie)', () => {
    for (const t of TEMPLATES) {
      for (const c of t.legalBasis) expect(c.article, t.id).not.toMatch(/[¹²³⁴⁵⁶⁷⁸⁹]|\^/);
    }
  });
});

describe('sesja 3 — liczebność partii (realne liczby, nie cel)', () => {
  const count = (cat: string) => TEMPLATES.filter((t) => t.category === cat).length;
  const guides = (d: string) => GUIDES.filter((g) => g.domain === d).length;

  it('partia 1: karne', () => {
    expect(count('Karne')).toBeGreaterThanOrEqual(32);
    expect(guides('karne')).toBeGreaterThanOrEqual(14);
  });

  it('partia 2: rodzinne i cywilne', () => {
    expect(count('Rodzinne')).toBeGreaterThanOrEqual(5);
    expect(count('Cywilne')).toBeGreaterThanOrEqual(8);
    expect(guides('rodzinne')).toBeGreaterThanOrEqual(3);
    expect(guides('cywilne')).toBeGreaterThanOrEqual(5);
  });

  it('partia 3: procedury admin, praca, ZUS', () => {
    expect(guides('administracyjne')).toBeGreaterThanOrEqual(9);
    expect(guides('praca')).toBeGreaterThanOrEqual(4);
  });

  it('cel programu jest jawny i nie jest raportowany jako osiągnięty', () => {
    expect(PROGRAM_TARGET_PER_ACT).toBe(200);
    expect(TEMPLATES.length).toBeLessThan(20 * PROGRAM_TARGET_PER_ACT);
  });
});

describe('katalog pism', () => {
  it('liczniki kategorii sumują się do liczby wzorów', () => {
    const counts = catalogCounts(TEMPLATES);
    const sum = Object.values(counts.byCategory).reduce((a, b) => a + b, 0);
    expect(sum).toBe(TEMPLATES.length);
    expect(counts.total).toBe(TEMPLATES.length);
    expect(counts.byRisk.high + counts.byRisk.elevated + counts.byRisk.standard).toBe(TEMPLATES.length);
  });

  it('filtry: kategoria, ryzyko, odbiorca, fraza', () => {
    const karne = filterCatalog(TEMPLATES, { category: 'Karne' });
    expect(karne.length).toBe(TEMPLATES.filter((t) => t.category === 'Karne').length);
    const high = filterCatalog(TEMPLATES, { risk: 'high' });
    expect(high.every((t) => t.risk === 'high')).toBe(true);
    const biz = filterCatalog(TEMPLATES, { audience: 'przedsiębiorca' });
    expect(biz.length).toBeGreaterThan(0);
    expect(biz.every((t) => templateAudience(t) !== 'obywatel')).toBe(true);
    expect(filterCatalog(TEMPLATES, { q: 'alimenty' }).length).toBeGreaterThan(0);
    expect(filterCatalog(TEMPLATES, { category: 'Nieistniejąca' })).toEqual([]);
  });

  it('fraza w katalogu ignoruje wielkość liter i polskie znaki', () => {
    expect(filterCatalog(TEMPLATES, { q: 'ZAZALENIE' }).length).toBeGreaterThan(0);
  });
});

describe('powiązania i „co dalej”', () => {
  it('każda procedura z templateIds wskazuje istniejące wzory', () => {
    const ids = new Set(TEMPLATES.map((t) => t.id));
    for (const g of GUIDES) for (const id of g.templateIds ?? []) expect(ids.has(id), `${g.id} → ${id}`).toBe(true);
  });

  it('każdy wzór karny, rodzinny i cywilny ma co najmniej jedną powiązaną procedurę', () => {
    for (const t of TEMPLATES.filter((x) => ['Karne', 'Rodzinne', 'Cywilne'].includes(x.category))) {
      expect(relatedGuidesForTemplate(t).length, t.id).toBeGreaterThan(0);
    }
  });

  it('każda procedura ma co najmniej jeden powiązany wzór', () => {
    for (const g of GUIDES) expect(relatedTemplatesForGuide(g).length, g.id).toBeGreaterThan(0);
  });

  it('powiązania są symetryczne dla jawnych templateIds', () => {
    for (const g of GUIDES) {
      for (const id of g.templateIds ?? []) {
        const t = TEMPLATES.find((x) => x.id === id)!;
        expect(relatedGuidesForTemplate(t).map((x) => x.id), `${id} ← ${g.id}`).toContain(g.id);
      }
    }
  });

  it('pytania do prawnika i „co dalej” istnieją dla każdej procedury i wzoru', () => {
    for (const g of GUIDES) {
      expect(lawyerQuestionsFor(g.domain).length, g.id).toBeGreaterThanOrEqual(3);
      expect(nextStepsFor(g.domain).length, g.id).toBeGreaterThanOrEqual(2);
    }
  });

  it('każda kolekcja ma pytania do prawnika, „co dalej” i komunikat pustego stanu', () => {
    for (const c of COLLECTIONS) {
      expect(c.lawyerQuestions.length, c.id).toBeGreaterThanOrEqual(3);
      expect(c.nextSteps.length, c.id).toBeGreaterThanOrEqual(2);
      expect(c.emptyMessage, c.id).toMatch(/luka/);
    }
  });

  it('kolekcja „Rodzina i spadek” nie jest pusta', () => {
    const c = COLLECTIONS.find((x) => x.id === 'rodzina')!;
    expect(TEMPLATES.filter((t) => c.templateCategories.includes(t.category)).length).toBeGreaterThanOrEqual(10);
  });
});

describe('wyszukiwanie obejmuje nowe treści', () => {
  it('synonimy dla kluczowych haseł', () => {
    for (const word of ['apelacja', 'pozew', 'mandat', 'zatrzymanie', 'obronca', 'akta', 'alimenty', 'spadek', 'wniosek', 'skarga', 'zazalenie']) {
      expect(expandTokens([word]).length, word).toBeGreaterThan(1);
    }
  });

  it('„wniosek dowodowy” trafia we wzór karny', () => {
    const hits = searchTemplates(TEMPLATES, 'wniosek dowodowy sprawa karna');
    expect(hits.slice(0, 5).map((h) => h.item.id)).toContain('karne-wniosek-dowodowy');
  });

  it('„alimenty” trafia we wzory rodzinne i procedurę', () => {
    expect(searchTemplates(TEMPLATES, 'alimenty').some((h) => h.item.category === 'Rodzinne')).toBe(true);
    expect(searchGuides(GUIDES, 'alimenty').length).toBeGreaterThan(0);
  });

  it('„sprzeciw od nakazu zapłaty” trafia we wzór cywilny', () => {
    const hits = searchTemplates(TEMPLATES, 'sprzeciw od nakazu zapłaty');
    expect(hits[0]?.item.id).toBe('cyw-sprzeciw-nakaz-zaplaty');
  });

  it('„warunkowe zwolnienie” trafia we wzór wykonawczy', () => {
    const hits = searchTemplates(TEMPLATES, 'warunkowe przedterminowe zwolnienie');
    expect(hits.slice(0, 3).map((h) => h.item.id)).toContain('karne-warunkowe-zwolnienie');
  });
});
