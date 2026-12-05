/** Wczytuje wejście grafu: korpus i źródła z dysku; wzory i procedury podaje wywołujący (moduły TS). */
import { readFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
const readJson = (rel) => JSON.parse(readFileSync(path.join(ROOT, rel), 'utf8'));
const pick = (c) => ({ actSlug: c.actSlug ?? null, actShort: c.actShort, article: c.article });

export function loadInput(templates, guides) {
  const index = readJson('public/corpus/index.json');
  return {
    corpusDate: index.generatedAt.slice(0, 10),
    acts: index.acts.map((a) => readJson(`public/corpus/acts/${a.slug}.json`)),
    sources: readJson('public/sources.json').sources,
    templates: templates.map((t) => ({ id: t.id, title: t.title, citations: t.legalBasis.map(pick) })),
    guides: guides.map((g) => ({
      id: g.id,
      title: g.title,
      citations: [...g.citations, ...g.steps.flatMap((s) => (s.citation ? [s.citation] : []))].map(pick)
    }))
  };
}
