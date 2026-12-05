import { describe, expect, it } from 'vitest';
import { COLLECTIONS } from './collections';
import { GUIDES } from './guides';
import { TEMPLATES } from './templates';

describe('kolekcje i treści karne', () => {
  it('kolekcja spraw karnych istnieje i ma mapowanie', () => {
    const criminal = COLLECTIONS.find((c) => c.id === 'sprawy-karne');
    expect(criminal).toBeTruthy();
    expect(criminal?.guideDomains).toContain('karne');
    expect(criminal?.templateCategories).toContain('Karne');
  });

  it('procedura mandatowa nie twierdzi, że od mandatu jest sprzeciw', () => {
    const guide = GUIDES.find((g) => g.id === 'sprzeciw-mandat');
    expect(guide).toBeTruthy();
    expect(guide?.title).toMatch(/Odmowa przyjęcia mandatu/i);
    expect(guide?.citations.some((c) => c.actSlug === 'kpk-wykroczenia' && c.article === '99')).toBe(true);
    expect(guide?.citations.some((c) => c.actSlug === 'kpk-wykroczenia' && c.article === '96')).toBe(false);
  });

  it('jest co najmniej 12 wzorów karnych i 6 procedur karnych', () => {
    expect(TEMPLATES.filter((t) => t.category === 'Karne').length).toBeGreaterThanOrEqual(12);
    expect(GUIDES.filter((g) => g.domain === 'karne').length).toBeGreaterThanOrEqual(6);
  });

  it('każdy wzór ma unikalny identyfikator', () => {
    const ids = TEMPLATES.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('każdy wzór ma minimum pól, checklistę i źródło', () => {
    for (const template of TEMPLATES) {
      expect(template.fields.length, `${template.id} fields`).toBeGreaterThanOrEqual(4);
      expect(template.checklist.length, `${template.id} checklist`).toBeGreaterThanOrEqual(3);
      expect(template.sourceUrl, `${template.id} sourceUrl`).toMatch(/^https:\/\//);
      expect(template.license.length, `${template.id} license`).toBeGreaterThan(10);
    }
  });

  it('każda procedura ma minimum trzy kroki', () => {
    for (const guide of GUIDES) {
      expect(guide.steps.length, `${guide.id} steps`).toBeGreaterThanOrEqual(3);
    }
  });
});
