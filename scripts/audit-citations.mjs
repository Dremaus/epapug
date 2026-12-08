#!/usr/bin/env node
/**
 * Audyt ekstrakcji: 100 losowych artykułów (5 na akt) sprawdzanych względem
 * tekstu PDF, z którego powstały. To NIE jest audyt zgodności z ISAP — PDF
 * jest źródłem ISAP. Weryfikuje, czy parser nie wymyślił treści.
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const CORPUS = path.join(ROOT, 'public', 'corpus');
const PDF_DIR = path.join(ROOT, '.tmp', 'pdf');
const index = JSON.parse(readFileSync(path.join(CORPUS, 'index.json'), 'utf8'));

function norm(s) {
  return s
    .toLowerCase()
    .replace(/[ąćęłńóśźż]/g, (c) => ({ ą: 'a', ć: 'c', ę: 'e', ł: 'l', ń: 'n', ó: 'o', ś: 's', ź: 'z', ż: 'z' }[c]))
    .replace(/[^a-z0-9]+/g, '');
}

const results = [];
for (const meta of index.acts) {
  const act = JSON.parse(readFileSync(path.join(CORPUS, 'acts', `${meta.slug}.json`), 'utf8'));
  const pdf = path.join(PDF_DIR, meta.slug, `${meta.slug}.pdf`);
  if (!existsSync(pdf)) {
    results.push({ act: meta.slug, checked: 0, found: 0, misses: [], note: 'brak PDF w .tmp' });
    continue;
  }
  const raw = execFileSync('pdftotext', ['-enc', 'UTF-8', '-raw', '-nopgbrk', pdf, '-'], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
  const hay = norm(raw);
  const picks = [0, 0.25, 0.5, 0.75, 1].map((f) => act.articles[Math.min(act.articles.length - 1, Math.floor(f * (act.articles.length - 1)))]);
  let found = 0;
  const misses = [];
  for (const a of picks) {
    if (!a) continue;
    const needle = norm(a.text.slice(0, 120));
    if (needle.length < 30) {
      misses.push({ article: a.number, reason: 'tekst krótszy niż 30 znaków po normalizacji' });
      continue;
    }
    if (hay.includes(needle)) {
      found++;
    } else {
      // Spróbuj krótszego fragmentu — OCR może łamać wyrazy.
      const shorter = norm(a.text.slice(0, 60));
      if (shorter.length >= 25 && hay.includes(shorter)) found++;
      else misses.push({ article: a.number, reason: 'fragment nie znaleziony w PDF', excerpt: a.text.slice(0, 80) });
    }
  }
  results.push({ act: meta.slug, checked: picks.length, found, misses });
}

const total = results.reduce((s, r) => s + r.checked, 0);
const found = results.reduce((s, r) => s + r.found, 0);
const articleTotal = index.acts.reduce((s, a) => s + (a.articleCount || 0), 0);
const missingPdf = results.filter((r) => r.note).map((r) => r.act);
const actsChecked = results.filter((r) => r.checked > 0).length;
const misses = results.flatMap((r) => r.misses.map((m) => ({ act: r.act, ...m })));

if (total === 0) {
  console.error('Audyt cytatów pominięty: brak PDF-ów w .tmp/pdf. Nie zmieniono docs/CITATION_AUDIT.md.');
  console.error(`Brak PDF dla ${missingPdf.length} aktów: ${missingPdf.join(', ')}`);
  process.exit(1);
}

const md = `# Audyt ekstrakcji cytatów

Data: ${new Date().toISOString().slice(0, 10)}.

## Metoda

Dla każdego z ${index.acts.length} aktów wybrano 5 artykułów (pierwszy, 25%, 50%, 75%, ostatni). Sprawdzono, czy pierwsze 120 znaków artykułu (po normalizacji: bez diakrytyków, interpunkcji i spacji) występuje w tekście PDF, z którego artykuł powstał. Jeśli nie, powtórzono dla 60 znaków.

**To nie jest audyt zgodności z ISAP.** PDF-y pochodzą z ISAP i są tym samym źródłem, z którego powstał korpus. Audyt sprawdza, czy parser nie dopisał treści, której w PDF nie ma.

## Wynik

- Akty z dostępnym PDF: **${actsChecked}** z ${index.acts.length}${missingPdf.length ? ` (brak PDF: ${missingPdf.join(', ')})` : ''}.
- Sprawdzono: **${total}** artykułów (do 5 na akt).
- Znaleziono w PDF: **${found}** (${total ? Math.round((found / total) * 100) : 0}%).
- Nie znaleziono: **${misses.length}**.

${misses.length ? `### Artykuły nieznalezione\n\n| Akt | Artykuł | Powód | Fragment |\n| --- | --- | --- | --- |\n${misses.map((m) => `| ${m.act} | ${m.article} | ${m.reason} | ${(m.excerpt ?? '').replace(/\\/g, '\\\\').replace(/\|/g, '\\|')} |`).join('\n')}` : 'Wszystkie sprawdzone artykuły znalazły swoje fragmenty w PDF.'}

## Ograniczenia

- Próba ${total} artykułów z ${articleTotal} to ok. ${articleTotal ? ((total / articleTotal) * 100).toFixed(1).replace('.', ',') : '0'}%. Nie jest to pełny audyt.
- Normalizacja usuwa spacje, więc nie wykrywa błędów polegających wyłącznie na sklejeniu wyrazów.
- PDF może mieć artefakty OCR, które trafiły do korpusu. Audyt tego nie naprawia.
- Brak porównania z aktualnym tekstem ISAP w HTML (API udostępnia HTML tylko dla tekstów pierwotnych).
- Audyt nie zastępuje przeglądu prawnego.
`;

writeFileSync(path.join(ROOT, 'docs', 'CITATION_AUDIT.md'), md, 'utf8');
console.log(`Audyt: ${found}/${total} znalezionych, ${misses.length} braków.`);
for (const m of misses.slice(0, 15)) console.log(`  ${m.act} art. ${m.article}: ${m.reason}`);
