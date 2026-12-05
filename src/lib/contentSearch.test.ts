import { describe, expect, it } from 'vitest';
import { searchGuides, searchTemplates } from '../lib/contentSearch';
import type { Guide, LetterTemplate } from '../lib/types';

const guides = [
  {
    id: 'zawiadomienie',
    audience: 'obywatel',
    domain: 'karne',
    title: 'Zawiadomienie o przestępstwie',
    problem: 'Chcesz zgłosić podejrzenie popełnienia przestępstwa.',
    authority: 'Prokurator lub Policja',
    deadline: 'Niezwłocznie',
    fee: 'Brak',
    form: 'Pisemnie lub ustnie do protokołu',
    appeal: 'Zażalenie na odmowę wszczęcia',
    risks: ['Brak gwarancji wszczęcia'],
    steps: [{ title: 'Opisz czyn', detail: 'Czas, miejsce, sprawca, dowody.' }],
    citations: [{ actSlug: 'kpk', actShort: 'KPK', article: '304' }],
    risk: 'elevated',
    updatedAt: '2026-12-05'
  },
  {
    id: 'reklamacja',
    audience: 'obywatel',
    domain: 'konsumenckie',
    title: 'Reklamacja konsumencka',
    problem: 'Towar ma wadę.',
    authority: 'Sprzedawca',
    deadline: 'Sprawdź przepis',
    fee: 'Brak',
    form: 'Pisemnie',
    appeal: 'Sąd',
    risks: ['Rękojmia to nie gwarancja'],
    steps: [{ title: 'Opisz wadę', detail: 'Dołącz dowód zakupu.' }],
    citations: [{ actSlug: 'kc', actShort: 'Kodeks cywilny', article: '556' }],
    risk: 'elevated',
    updatedAt: '2026-12-05'
  }
] as unknown as Guide[];

const templates = [
  {
    id: 'zawiadomienie-o-przestepstwie',
    category: 'Karne',
    title: 'Zawiadomienie o podejrzeniu popełnienia przestępstwa',
    description: 'Pismo do prokuratora lub Policji.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1997/555/text.pdf',
    sourceLabel: 'KPK',
    license: 'redakcyjny',
    legalBasis: [{ actSlug: 'kpk', actShort: 'KPK', article: '304' }],
    authority: 'Prokurator lub Policja',
    deadline: 'Niezwłocznie',
    risk: 'elevated',
    attachments: ['Dowody'],
    fields: [],
    body: () => '',
    checklist: ['Opisz czyn'],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  }
] as unknown as LetterTemplate[];

describe('wyszukiwanie treści redakcyjnych', () => {
  it('znajduje procedurę po problemie', () => {
    const hits = searchGuides(guides, 'zawiadomienie o przestępstwie');
    expect(hits[0]?.item.id).toBe('zawiadomienie');
  });

  it('znajduje procedurę po dziedzinie „sprawa karna”', () => {
    const hits = searchGuides(guides, 'sprawa karna');
    expect(hits.some((h) => h.item.domain === 'karne')).toBe(true);
  });

  it('znajduje wzór po kategorii Karne', () => {
    const hits = searchTemplates(templates, 'wniosek karny');
    expect(hits.some((h) => h.item.category === 'Karne')).toBe(true);
  });

  it('nie zwraca trafień dla zapytania poza biblioteką', () => {
    expect(searchGuides(guides, 'lot na Marsa')).toHaveLength(0);
    expect(searchTemplates(templates, 'lot na Marsa')).toHaveLength(0);
  });
});
