#!/usr/bin/env node
/**
 * Generuje docs/DOCUMENT_TAXONOMY.md z src/data/document-taxonomy.ts.
 * Nie importuje TS; czyta bloki tekstu. To dokumentacja pokrycia, nie audyt prawny.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const FILE = path.join(ROOT, 'src', 'data', 'document-taxonomy.ts');
const text = readFileSync(FILE, 'utf8');

const proceedings = [...text.matchAll(/id: '([^']+)', label: '([^']+)', description: '([^']+)'/g)].map((m) => ({
  id: m[1],
  label: m[2],
  description: m[3]
}));

const entries = [];
for (const m of text.matchAll(/^  \{\n    type: '([^']+)',([\s\S]*?)\n  \},/gm)) {
  const body = m[2];
  const grab = (key) => new RegExp(`${key}:\\s*'([^']*)'`).exec(body)?.[1] ?? '';
  const patternsRaw = /patterns:\s*\[([^\]]*)\]/.exec(body)?.[1] ?? '';
  const patterns = [...patternsRaw.matchAll(/'([^']*)'/g)].map((x) => x[1]);
  entries.push({
    type: m[1],
    label: grab('label'),
    proceeding: grab('proceeding'),
    family: grab('family'),
    patterns,
    query: grab('query')
  });
}

const byProceeding = new Map(proceedings.map((p) => [p.id, []]));
for (const entry of entries) {
  if (!byProceeding.has(entry.proceeding)) byProceeding.set(entry.proceeding, []);
  byProceeding.get(entry.proceeding).push(entry);
}

const summaryRows = proceedings
  .map((p) => `| ${p.label} | ${(byProceeding.get(p.id) ?? []).length} | ${p.description} |`)
  .join('\n');

const sections = proceedings
  .map((p) => {
    const list = (byProceeding.get(p.id) ?? []).sort((a, b) => a.label.localeCompare(b.label, 'pl'));
    const rows = list
      .map(
        (e) =>
          `| \`${e.type}\` | ${e.label.replace(/\\/g, '\\\\').replace(/\|/g, '\\|')} | ${e.family} | ${e.patterns.length} | \`/katalog-pism?q=${e.query}\` |`
      )
      .join('\n');
    return `## ${p.label} (${list.length})\n\n${p.description}\n\n| Typ | Etykieta | Rodzina | Wzorce | Szukaj |\n| --- | --- | --- | ---: | --- |\n${rows || '| — | — | — | 0 | — |'}`;
  })
  .join('\n\n');

const md = `# Taksonomia dokumentów ePapug

Wygenerowano: ${new Date().toISOString().slice(0, 10)}. **To nie jest lista wszystkich możliwych pism w polskim prawie.** To pokrycie głównych rodzin pism i dokumentów użytkownika w ${proceedings.length} obszarach: **${entries.length} typów**.

## Zasady

- Klasyfikacja opiera się na słowach kluczowych i jest deterministyczna.
- Każdy wynik ma poziom pewności; przy niskiej pewności użytkownik wybiera typ ręcznie.
- Lista typów jest pogrupowana po obszarach w „Moich sprawach”.
- Brak typu jest jawną luką, nie udawanym rozpoznaniem.
- Status przeglądu prawnego wzorów pozostaje **0/563**; taksonomia nie jest opinią prawną.

## Pokrycie po obszarach

| Obszar | Typy | Opis |
| --- | ---: | --- |
${summaryRows}

## Typy dokumentów

${sections}

## Jak rozszerzyć

1. Dodaj wpis do \`DOCUMENT_CATALOG\` w \`src/data/document-taxonomy.ts\`.
2. Użyj istniejącej rodziny z \`CaseDocumentFamily\` albo dodaj nową razem z krokami i listą „co przygotować”.
3. Dodaj test w \`src/lib/case-file-analysis.test.ts\`.
4. Uruchom \`npm run docs:taxonomy\`, \`npx tsc --noEmit\`, \`npm test\` i \`npm run build\`.

## Ograniczenia

- Brak OCR: skany i zdjęcia wymagają wklejenia treści.
- Klasyfikator może się mylić; użytkownik zawsze może wybrać typ ręcznie.
- To informacja, nie porada prawna i nie ocena szans.
`;

writeFileSync(path.join(ROOT, 'docs', 'DOCUMENT_TAXONOMY.md'), md, 'utf8');
console.log(`DOCUMENT_TAXONOMY: ${entries.length} typów, ${proceedings.length} obszarów.`);
