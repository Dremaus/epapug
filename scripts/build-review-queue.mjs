#!/usr/bin/env node
/**
 * Kolejka przeglądu prawnego. Czyta TEMPLATES przez Vite SSR, grupuje według
 * ryzyka i pokazuje, co wymaga prawnika w pierwszej kolejności.
 *
 * To nie jest audyt prawny. To lista robocza: 0/275 przejrzanych.
 */
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

const ROOT = path.resolve(import.meta.dirname, '..');
const server = await createServer({
  root: ROOT,
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false },
  appType: 'custom'
});
const { TEMPLATES } = await server.ssrLoadModule('/src/data/templates.ts');
const { reviewStatus } = await server.ssrLoadModule('/src/data/catalog.ts');
await server.close();

const reviewed = TEMPLATES.filter((t) => reviewStatus(t) === 'przejrzany');
const unreviewed = TEMPLATES.filter((t) => reviewStatus(t) !== 'przejrzany');
const byRisk = { high: [], elevated: [], standard: [] };
for (const t of unreviewed) byRisk[t.risk].push(t);

const anchored = TEMPLATES.filter((t) => Boolean(t.caseAnchors?.length));
const highAnchored = byRisk.high.filter((t) => Boolean(t.caseAnchors?.length));
const highWithoutAnchor = byRisk.high.filter((t) => !t.caseAnchors?.length);

const actLabels = {
  kc: 'Kodeks cywilny',
  kpc: 'Kodeks postępowania cywilnego',
  kk: 'Kodeks karny',
  kpk: 'Kodeks postępowania karnego',
  kkw: 'Kodeks karny wykonawczy',
  kp: 'Kodeks pracy',
  kpa: 'Kodeks postępowania administracyjnego',
  ksh: 'Kodeks spółek handlowych',
  kro: 'Kodeks rodzinny i opiekuńczy',
  'ordynacja-podatkowa': 'Ordynacja podatkowa',
  kw: 'Kodeks wykroczeń',
  'kpk-wykroczenia': 'Kodeks postępowania w sprawach o wykroczenia',
  'prawa-konsumenta': 'Ustawa o prawach konsumenta',
  uodo: 'Ustawa o ochronie danych osobowych',
  'prawo-przedsiebiorcow': 'Prawo przedsiębiorców',
  'dostep-do-informacji-publicznej': 'Ustawa o dostępie do informacji publicznej',
  ppsa: 'Prawo o postępowaniu przed sądami administracyjnymi',
  'system-ubezpieczen-spolecznych': 'Ustawa o systemie ubezpieczeń społecznych',
  'prawo-o-ruchu-drogowym': 'Prawo o ruchu drogowym',
  konstytucja: 'Konstytucja RP',
  kks: 'Kodeks karny skarbowy',
  'kodeks-morski': 'Kodeks morski',
  'kodeks-wyborczy': 'Kodeks wyborczy',
  'prawo-lotnicze': 'Prawo lotnicze'
};

function cite(t) {
  return t.legalBasis
    .map((c) => `${c.actShort} art. ${c.article}`)
    .join(', ');
}

// Mieszamy kategorie w obrębie ryzyka: pierwsza kolejka nie może być wyłącznie karna.
const CAT_ORDER = ['Rodzinne', 'Karne', 'Cywilne', 'Praca', 'Podatki', 'Gospodarcze', 'Administracja', 'RODO', 'Konsument', 'Najem'];
const catRank = (c) => (CAT_ORDER.includes(c) ? CAT_ORDER.indexOf(c) : CAT_ORDER.length);
const highSorted = [...highWithoutAnchor].sort((a, b) => catRank(a.category) - catRank(b.category) || a.id.localeCompare(b.id));
const highAnchoredSorted = [...highAnchored].sort((a, b) => catRank(a.category) - catRank(b.category) || a.id.localeCompare(b.id));
const elevatedSorted = [...byRisk.elevated].sort((a, b) => catRank(a.category) - catRank(b.category) || a.id.localeCompare(b.id));
const first = [...highSorted, ...highAnchoredSorted, ...elevatedSorted].slice(0, 30);
const rows = first
  .map(
    (t, i) =>
      `| ${i + 1} | ${t.risk} | ${t.category} | ${t.title} | \`${t.id}\` | ${t.caseAnchors?.length ? 'tak' : 'nie'} | ${cite(t)} |`
  )
  .join('\n');

const highAnchoredRows = highAnchoredSorted
  .map((t, i) => `| ${i + 1} | ${t.category} | ${t.title} | \`${t.id}\` | ${cite(t)} |`)
  .join('\n');
const highWithoutRows = highSorted
  .map((t, i) => `| ${i + 1} | ${t.category} | ${t.title} | \`${t.id}\` | ${cite(t)} |`)
  .join('\n');

const perCategory = {};
for (const t of TEMPLATES) perCategory[t.category] = (perCategory[t.category] ?? 0) + 1;
const categoryRows = Object.entries(perCategory)
  .sort((a, b) => b[1] - a[1])
  .map(([c, n]) => `| ${c} | ${n} |`)
  .join('\n');

const md = `# Kolejka przeglądu prawnego

Wygenerowano: ${new Date().toISOString().slice(0, 10)}. Liczby z \`src/data/templates.ts\`.

## Stan

- Wzory: **${TEMPLATES.length}**
- Przejrzane przez prawnika: **${reviewed.length}**
- Do przeglądu: **${unreviewed.length}**
- Wysokie ryzyko: **${byRisk.high.length}**
- Podwyższone ryzyko: **${byRisk.elevated.length}**
- Standardowe: **${byRisk.standard.length}**
- Z publicznym kontekstem orzeczniczym: **${anchored.length}**
- Wysokie ryzyko z anchorem: **${highAnchored.length}**
- Wysokie ryzyko bez anchora: **${highWithoutAnchor.length}**

## Pierwsza kolejka (30)

Kolejność: najpierw wysokie ryzyko, potem podwyższone; w obrębie grupy kategorie: rodzinne, karne, cywilne, praca, podatki, gospodarcze, administracja. To propozycja, nie kolejność prawna.

| # | Ryzyko | Kategoria | Tytuł | ID | Kontekst | Podstawa |
| ---: | --- | --- | --- | --- | --- | --- |
${rows}

Brak anchora nie oznacza, że wzór jest zły. Oznacza brak publicznie opisanego rozstrzygnięcia podobnego instrumentu.

## Wysokie ryzyko z anchorem (${highAnchored.length})

| # | Kategoria | Tytuł | ID | Podstawa |
| ---: | --- | --- | --- | --- |
${highAnchoredRows || '| — | — | — | — | — |'}

## Wysokie ryzyko bez anchora (${highWithoutAnchor.length})

| # | Kategoria | Tytuł | ID | Podstawa |
| ---: | --- | --- | --- | --- |
${highWithoutRows || '| — | — | — | — | — |'}

## Kategorie

| Kategoria | Wzory |
| --- | ---: |
${categoryRows}

## Co sprawdzić w każdym wzorze

1. Czy cytowany artykuł istnieje w korpusie i czy stan prawny jest aktualny.
2. Czy organ, sąd i tryb są właściwe dla tej czynności.
3. Czy termin jest ustawowy, umowny, czy „sprawdź” — i czy nie został wymyślony.
4. Czy pola, załączniki i checklista pokrywają wymagania formalne.
5. Czy ryzyko nie jest zaniżone; wzory wysokiego ryzyka muszą mieć watermark i skierowanie do prawnika.
6. Czy treść nie obiecuje wyniku, nie udziela porady i nie sugeruje auto-send.

## Czego ta lista nie robi

- Nie zastępuje przeglądu prawnego.
- Nie oznacza wzoru jako „przejrzany”; status zmienia się tylko po dodaniu recenzenta i daty w \`review\`.
- Nie zawiera wszystkich wzorów; pełna lista jest w \`docs/TEMPLATES.md\`.
`;

writeFileSync(path.join(ROOT, 'docs', 'REVIEW_QUEUE.md'), md, 'utf8');
console.log(`REVIEW_QUEUE: ${TEMPLATES.length} wzorów, ${reviewed.length} przejrzanych, ${byRisk.high.length} high.`);
