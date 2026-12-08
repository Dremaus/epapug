#!/usr/bin/env node
/**
 * Generuje docs/TEMPLATES.md i docs/CASE_ANCHORS.md z rzeczywistych plików danych.
 * Nie importuje TS — czyta bloki tekstu i wyciąga pola.
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DATA = path.join(ROOT, 'src', 'data');
const files = [path.join(DATA, 'templates.ts')];
const dir = path.join(DATA, 'templates');
if (existsSync(dir)) for (const f of readdirSync(dir)) if (f.endsWith('.ts')) files.push(path.join(dir, f));

const rows = [];
for (const file of files) {
  const text = readFileSync(file, 'utf8');
  const blocks = [...text.matchAll(/^ {4}id: '([^']+)',([\s\S]*?)(?=^ {4}id: '|^];)/gm)];
  for (const m of blocks) {
    const body = m[2];
    const grab = (re) => re.exec(body)?.[1] ?? '';
    const category = grab(/^ {4}category: '([^']+)'/m);
    const title = grab(/^ {4}title: '([^']+)'/m) || grab(/^ {4}title:\s*\n\s*'([^']+)'/m);
    const risk = grab(/^ {4}risk: '([^']+)'/m);
    const version = grab(/^ {4}version: '([^']+)'/m);
    const sourceType = grab(/^ {4}sourceType: '([^']+)'/m);
    const sourceLabel = grab(/^ {4}sourceLabel: '([^']+)'/m);
    const status = grab(/^ {4}status: '([^']+)'/m);
    const legal = [...body.matchAll(/actShort: '([^']+)', article: '([^']+)'/g)].map((x) => `${x[1]} art. ${x[2]}`);
    const fieldCount = (body.match(/\btype: '(text|textarea|date|select|checkbox)'/g) ?? []).length;
    const anchorList = /caseAnchors:\s*\[([^\]]*)\]/.exec(body)?.[1] ?? '';
    const anchorCount = anchorList.trim()
      ? anchorList.split(',').filter((x) => x.trim().length > 0).length
      : 0;
    rows.push({
      id: m[1],
      category,
      title,
      risk,
      version,
      sourceType,
      sourceLabel,
      status,
      legal: [...new Set(legal)].join('; '),
      fieldCount,
      anchorCount
    });
  }
}

rows.sort((a, b) => a.category.localeCompare(b.category, 'pl') || a.title.localeCompare(b.title, 'pl'));
const byCategory = {};
for (const r of rows) byCategory[r.category] = (byCategory[r.category] ?? 0) + 1;

const md = `# Rejestr wzorów pism

Wygenerowano: ${new Date().toISOString().slice(0, 10)}. Liczba wzorów: **${rows.length}**. Rejestr jest generowany z plików \`src/data/templates/*.ts\`; nie jest deklaracją kompletności.

## Podsumowanie

| Kategoria | Liczba |
| --- | ---: |
${Object.entries(byCategory)
  .sort((a, b) => b[1] - a[1])
  .map(([c, n]) => `| ${c} | ${n} |`)
  .join('\n')}

## Tabela

| ID | Kategoria | Tytuł | Podstawa prawna | Pola | Ryzyko | Wersja | Status | Kontekst orzeczniczy |
| --- | --- | --- | --- | ---: | --- | --- | --- | --- |
${rows
  .map(
    (r) =>
      `| \`${r.id}\` | ${r.category} | ${r.title.replace(/\\/g, '\\\\').replace(/\|/g, '\\|')} | ${r.legal.replace(/\\/g, '\\\\').replace(/\|/g, '\\|')} | ${r.fieldCount} | ${r.risk} | ${r.version} | ${r.status} | ${r.anchorCount ? 'opisany' : 'brak'} |`
  )
  .join('\n')}

## Zasady

1. Każdy wzór jest redakcyjny (\`editorial_derived\`) i ma źródło w ISAP, z wyjątkiem RODO (EUR-Lex).
2. Każda podstawa prawna jest sprawdzana testem względem korpusu.
3. Wszystkie wzory mają watermark; wysokie ryzyko ma dodatkowy banner.
4. Eksport DOCX/PDF nie oznacza złożenia pisma. Aplikacja nie podpisuje i nie wysyła dokumentów.
5. Wzory nie są formularzami urzędowymi. Przed użyciem zweryfikuj je z prawnikiem.

## Luki

- Cel "200 na każdy akt" nie jest osiągnięty. ${rows.length} wzorów łącznie to nie 4 000 (20 aktów) ani 4 800 (24 akty).
- Brak niezależnego audytu prawnego wszystkich wzorów.
- Część wzorów ma terminy opisane jako „sprawdź aktualny przepis” — to celowe, nie brak wiedzy do ukrycia.
- Nie ma wzorów dla każdego aktu; macierz pokrycia: \`docs/TEMPLATE_COVERAGE.md\`.
`;

writeFileSync(path.join(ROOT, 'docs', 'TEMPLATES.md'), md, 'utf8');
console.log(`TEMPLATES.md: ${rows.length} wzorów, ${Object.keys(byCategory).length} kategorii.`);

const linked = rows.filter((r) => r.anchorCount > 0);
const anchorByCategory = {};
for (const r of rows) {
  anchorByCategory[r.category] ??= { total: 0, linked: 0 };
  anchorByCategory[r.category].total++;
  if (r.anchorCount > 0) anchorByCategory[r.category].linked++;
}

const anchorMd = `# Kontekst orzeczniczy wzorów

Wygenerowano: ${new Date().toISOString().slice(0, 10)}. Pokrycie: **${linked.length}/${rows.length}** wzorów ma co najmniej jedno publicznie opisane rozstrzygnięcie podobnego instrumentu.

## Co to jest, a czym nie jest

- **Opisany** oznacza, że przy wzorze jest co najmniej jeden publiczny przypadek (ETPC, sąd, HFPC), w którym użyto podobnego instrumentu. Każdy wpis mówi, co pokazuje i czego nie dowodzi.
- **Brak** oznacza, że nie opisano publicznego rozstrzygnięcia. **To nie jest decyzja negatywna** ani dowód, że instrument nie działa. Większość pism nie trafia do publikowanych orzeczeń.
- Żaden wpis nie jest przeglądem prawnym wzoru. Status przeglądu pozostaje **0/${rows.length}**. Cytowanie sprawy nie oznacza, że wzór jest poprawny, kompletny albo że podobna sprawa zakończy się tak samo.
- Sprawy są publikowane wybiórczo. Brak sprawy w tym rejestrze nie oznacza braku orzecznictwa.

## Pokrycie po kategorii

| Kategoria | Wzory | Z opisem | Bez opisu |
| --- | ---: | ---: | ---: |
${Object.entries(anchorByCategory)
  .sort((a, b) => b[1].total - a[1].total)
  .map(([c, v]) => `| ${c} | ${v.total} | ${v.linked} | ${v.total - v.linked} |`)
  .join('\n')}

## Wszystkie wzory

| ID | Kategoria | Tytuł | Liczba opisanych spraw | Status |
| --- | --- | --- | ---: | --- |
${rows
  .map(
    (r) =>
      `| \`${r.id}\` | ${r.category} | ${r.title.replace(/\\/g, '\\\\').replace(/\|/g, '\\|')} | ${r.anchorCount} | ${r.anchorCount ? 'opisany' : 'brak'} |`
  )
  .join('\n')}

## Zasady

1. Każdy wpis musi mieć publiczny URL, datę, sygnaturę lub oznaczenie sprawy, wynik, „co pokazuje” i „czego nie dowodzi”.
2. Nie dodajemy spraw, których nie da się zweryfikować w publicznym źródle.
3. Nie oznaczamy wzoru jako „rozpatrzony pozytywnie”, „skuteczny” ani „przejrzany” na podstawie jednej sprawy.
4. Brak wpisu nie jest luką do uzupełnienia na siłę; to jawny stan wiedzy.
`;

writeFileSync(path.join(ROOT, 'docs', 'CASE_ANCHORS.md'), anchorMd, 'utf8');
console.log(`CASE_ANCHORS.md: ${linked.length}/${rows.length} wzorów z opisem.`);
