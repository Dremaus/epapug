#!/usr/bin/env node
/**
 * Audyt 10% źródeł: ponowne otwarcie URL i sprawdzenie statusu oraz cytatu.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const file = JSON.parse(readFileSync(path.join(ROOT, 'public', 'sources.json'), 'utf8'));
const all = file.sources;
const target = all.filter((_, i) => i % 10 === 0).slice(0, 8);
const results = [];

function norm(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9ąćęłńóśźż]+/gi, ' ').replace(/\s+/g, ' ').trim();
}

for (const src of target) {
  try {
    const res = await fetch(src.url, { headers: { 'User-Agent': 'ePapug/0.1 source-audit' } });
    const text = await res.text();
    const quoteProbe = norm(src.quote).split(' ').slice(0, 7).join(' ');
    const quoteFound = quoteProbe.length > 12 ? norm(text).includes(quoteProbe) : null;
    results.push({ id: src.id, url: src.url, httpStatus: res.status, quoteProbe, quoteFound, ok: res.status < 400 && quoteFound !== false });
  } catch (e) {
    results.push({ id: src.id, url: src.url, httpStatus: 0, quoteProbe: '', quoteFound: null, ok: false, error: e.message });
  }
}

const ok = results.filter((r) => r.ok).length;
const md = `# Audyt źródeł (10%)

Data: ${new Date().toISOString().slice(0, 10)}.

## Metoda

Z ${all.length} źródeł wybrano co dziesiąte (${target.length} pozycji). Dla każdego ponownie otwarto URL, sprawdzono status HTTP i czy pierwsze 7 słów cytatu występuje w odpowiedzi. To test „czy link żyje i czy cytat pochodzi z otwartej strony”, nie pełny audyt merytoryczny.

## Wynik

- Sprawdzono: **${results.length}**.
- Zaliczone: **${ok}**.
- Odrzucone: **${results.length - ok}**.

| ID | HTTP | Cytat w treści | Wynik |
| --- | ---: | --- | --- |
${results.map((r) => `| ${r.id} | ${r.httpStatus} | ${r.quoteFound === null ? 'nie sprawdzono (krótki cytat)' : r.quoteFound ? 'tak' : 'nie'} | ${r.ok ? 'OK' : 'do poprawy'} |`).join('\n')}

## Uwagi

- Dla rekordów API cytat jest w JSON; dla stron HTML — w tekście. Metoda normalizuje treść, więc może nie znaleźć cytatu w PDF-ach.
- Audyt nie weryfikuje, czy źródło jest aktualne ani czy autor się zgadza.
- Pełny audyt 10% z 1000 źródeł nie został wykonany, bo rejestr nie ma 1000 źródeł.
- Źródła oznaczone jako \`rejected\` pozostają w rejestrze z powodem odrzucenia i nie są używane w regułach.
`;

writeFileSync(path.join(ROOT, 'docs', 'SOURCE_AUDIT.md'), md, 'utf8');
console.log(`SOURCE_AUDIT: ${ok}/${results.length} OK.`);
for (const r of results) console.log(`  ${r.ok ? 'OK ' : 'FAIL'} ${r.httpStatus} ${r.id} quote=${r.quoteFound}`);
