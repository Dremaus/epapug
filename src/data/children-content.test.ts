import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { CHILDREN_GUIDES } from './guides/children';
import { CHILDREN_TEMPLATES } from './templates/children';
import { COLLECTIONS } from './collections';

const corpus = new Map<string, Set<string>>();
for (const file of readdirSync('public/corpus/acts').filter((f) => f.endsWith('.json'))) {
  const act = JSON.parse(readFileSync(path.join('public/corpus/acts', file), 'utf8'));
  corpus.set(act.slug, new Set(act.articles.map((a: { number: string }) => a.number)));
}

function assertCitation(citation: { actSlug: string; actShort: string; article: string }, where: string) {
  if (!citation.actSlug) return;
  const articles = corpus.get(citation.actSlug);
  expect(articles, `${where}: nie ma aktu ${citation.actSlug}`).toBeTruthy();
  expect(articles?.has(citation.article), `${where}: ${citation.actShort} art. ${citation.article} nie istnieje w korpusie`).toBe(true);
}

describe('obszar: prawa rodzicielskie i dziecko z niepełnosprawnością', () => {
  it('ma kolekcję, procedury i wzory', () => {
    expect(COLLECTIONS.some((c) => c.id === 'dziecko-niepelnosprawnosc')).toBe(true);
    expect(CHILDREN_GUIDES.length).toBeGreaterThanOrEqual(10);
    expect(CHILDREN_TEMPLATES.length).toBeGreaterThanOrEqual(8);
  });

  it('każdy cytat istnieje w korpusie', () => {
    for (const guide of CHILDREN_GUIDES) {
      for (const citation of guide.citations) assertCitation(citation, guide.id);
      for (const step of guide.steps) if (step.citation) assertCitation(step.citation, guide.id);
    }
    for (const template of CHILDREN_TEMPLATES) {
      for (const citation of template.legalBasis) assertCitation(citation, template.id);
    }
  });

  it('wzory nie mają statusu przeglądu prawnika i nie zbierają diagnozy', () => {
    for (const template of CHILDREN_TEMPLATES) {
      expect(template.review, template.id).toBeUndefined();
      expect(template.fields.every((f) => !/diagnoza|icd|kod choroby/i.test(f.label + ' ' + f.id)), template.id).toBe(true);
    }
  });

  it('wzory o nieodwracalnych skutkach mają twardą blokadę eksportu', () => {
    const blocked = CHILDREN_TEMPLATES.filter((t) => t.requiresLegalReviewBeforeExport).map((t) => t.id);
    expect(blocked.sort()).toEqual(
      ['rodzina-wniosek-piecza-kontakt', 'rodzina-wniosek-wladza-rodzicielska', 'rodzina-zawiadomienie-przemoc'].sort()
    );
    for (const template of CHILDREN_TEMPLATES) {
      if (!template.requiresLegalReviewBeforeExport) continue;
      expect(template.risk, template.id).toBe('high');
      expect(template.review, template.id).toBeUndefined();
    }
  });

  it('nie używa stygmatyzującego języka', () => {
    const text = JSON.stringify([CHILDREN_GUIDES, CHILDREN_TEMPLATES]);
    expect(text).not.toMatch(/upośledzone dziecko|niedorozwinięte dziecko|ciężki przypadek|walka o dziecko/i);
    expect(text).toMatch(/dziecko z niepełnosprawnością|uczeń ze specjalnymi potrzebami edukacyjnymi/i);
  });

  it('pakiet przeglądu obejmuje wszystkie wzory i oznacza blokady', () => {
    const doc = readFileSync('docs/LEGAL_REVIEW_CHILDREN.md', 'utf8');
    const ids = [...doc.matchAll(/^\s*-\s+\*\*Identyfikator:\*\*\s+`([^`]+)`/gm)].map((m) => m[1]);
    expect(new Set(ids)).toEqual(new Set(CHILDREN_TEMPLATES.map((t) => t.id)));
    const sections = doc.split(/\n## /).slice(1);
    const blocked = CHILDREN_TEMPLATES.filter((t) => t.requiresLegalReviewBeforeExport).map((t) => t.id);
    expect(blocked.length).toBeGreaterThan(0);
    for (const id of blocked) {
      const section = sections.find((s) => s.includes(`\`${id}\``));
      expect(section, id).toBeTruthy();
      expect(section, id).toMatch(/eksport zablokowany/i);
    }
  });

  it('kolekcja zawiera właściwe akty i jest wysoko ryzykowna', () => {
    const collection = COLLECTIONS.find((c) => c.id === 'dziecko-niepelnosprawnosc');
    expect(collection?.risk).toBe('high');
    for (const slug of ['kro', 'swiadczenia-rodzinne', 'rehabilitacja-niepelnosprawnych', 'prawo-oswiatowe', 'piecza-zastepcza', 'fundusz-alimentacyjny', 'przemoc-domowa']) {
      expect(collection?.actSlugs, slug).toContain(slug);
      expect(corpus.has(slug), slug).toBe(true);
    }
  });
});
