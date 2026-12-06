#!/usr/bin/env node
/**
 * Audyt dziur w numeracji korpusu: sprawdza, czy brakujące artykuły
 * istnieją w źródłowym PDF. Jeśli PDF ich nie ma, prawdopodobnie zostały
 * uchylone i tekst jednolity ich nie zawiera. Jeśli PDF je ma — to błąd parsera.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const graph = JSON.parse(readFileSync(path.join(ROOT, 'docs', 'GRAPH.json'), 'utf8'));
const rows = [];

for (const gap of graph.gaps) {
  const pdf = path.join(ROOT, '.tmp', 'pdf', gap.act, `${gap.act}.pdf`);
  if (!existsSync(pdf)) {
    rows.push({ ...gap, found: [], missing: [], note: 'brak PDF w .tmp' });
    continue;
  }
  const text = execFileSync('pdftotext', ['-enc', 'UTF-8', '-raw', '-nopgbrk', pdf, '-'], {
    encoding: 'utf8',
    maxBuffer: 256 * 1024 * 1024
  });
  const found = [];
  const missing = [];
  for (let n = gap.from; n <= gap.to; n++) {
    const re = new RegExp(`(?:^|\\n)\\s*Art\\.\\s*${n}\\s*\\.`);
    if (re.test(text)) found.push(n);
    else missing.push(n);
  }
  rows.push({ ...gap, found, missing, note: undefined });
}

const checked = rows.filter((r) => !r.note);
if (checked.length === 0) {
  console.error('Audyt dziur pominięty: brak PDF-ów w .tmp/pdf. Nie zmieniono docs/CORPUS_GAPS.md.');
  process.exit(1);
}

const md = `# Dziury w numeracji korpusu — audyt PDF

Data: ${new Date().toISOString().slice(0, 10)}. Źródło: \`docs/GRAPH.json\` + pliki PDF w \`.tmp/pdf\`.

## Metoda

Dla każdej dziury sprawdzono, czy numer artykułu występuje w źródłowym PDF jako nagłówek \`Art. N.\`. To rozstrzyga, czy brak w korpusie wynika z uchylenia (PDF go nie ma), czy z błędu parsera (PDF go ma).

| Akt | Zakres | W PDF jest | Brak w PDF | Wniosek |
| --- | --- | --- | --- | --- |
${rows
  .map((r) => {
    const found = r.found.length ? r.found.join(', ') : '—';
    const missing = r.missing.length ? r.missing.join(', ') : '—';
    const note = r.missing.length === 0 && r.found.length === 0
      ? 'brak PDF w .tmp'
      : r.found.length
        ? '**błąd parsera — do naprawy**'
        : 'brak w PDF — prawdopodobnie uchylone lub pominięte w tekście jednolitym';
    return `| ${r.act} | ${r.from}–${r.to} | ${found} | ${missing} | ${note} |`;
  })
  .join('\n')}

## Uwagi

- Brak numeru w PDF nie dowodzi uchylenia — może oznaczać, że tekst jednolity pomija artykuł bez placeholderu. Wymaga porównania z ISAP.
- Jeśli numer jest w PDF, a nie ma go w korpusie, to błąd parsera i trzeba go naprawić przed publikacją.
- Audyt nie sprawdza treści artykułów ani zgodności z aktualnym tekstem ISAP.
`;

writeFileSync(path.join(ROOT, 'docs', 'CORPUS_GAPS.md'), md, 'utf8');
console.log(`CORPUS_GAPS.md: ${rows.length} dziur.`);
let parserErrors = 0;
for (const r of rows) {
  const note = r.missing.length === 0 && r.found.length === 0
    ? 'brak PDF w .tmp'
    : r.found.length
      ? 'BŁĄD PARSERA — numer jest w PDF, brak w korpusie'
      : 'brak w PDF — prawdopodobnie uchylone';
  if (r.found.length) parserErrors += r.found.length;
  console.log(`${r.act} ${r.from}-${r.to}: PDF=${r.found.length} brak=${r.missing.length} ${note}`);
}
if (parserErrors > 0) {
  console.error(`Błędy parsera: ${parserErrors}. Popraw fetch-corpus.mjs przed commitem.`);
  process.exit(1);
}
