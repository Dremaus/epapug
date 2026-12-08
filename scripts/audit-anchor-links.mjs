#!/usr/bin/env node
/**
 * Sprawdza, czy URL-e case anchorów odpowiadają.
 *
 * To audyt dostępności, nie audyt prawny. HTTP 403/429 oznacza blokadę
 * bota, nie brak źródła. Skrypt nie zmienia anchorów; tylko raportuje.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const FILE = path.join(ROOT, 'src', 'data', 'case-anchors.ts');
const text = readFileSync(FILE, 'utf8');

const anchors = [];
for (const m of text.matchAll(/export const\s+([A-Za-z_$][\w$]*):\s*CaseAnchor\s*=\s*\{([\s\S]*?)\n\};/g)) {
  const body = m[2];
  const grab = (key) => new RegExp(`${key}:\\s*\\n?\\s*'([^']*)'`).exec(body)?.[1] ?? '';
  anchors.push({ name: m[1], id: grab('id'), label: grab('label'), url: grab('url') });
}

const TIMEOUT_MS = 15000;

async function check(anchor) {
  const started = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(anchor.url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'user-agent': 'Mozilla/5.0 (compatible; ePapug-source-audit/1.0)',
        accept: 'text/html,application/xhtml+xml,application/pdf;q=0.9,*/*;q=0.8'
      }
    });
    const body = await res.text();
    const status = res.status;
    let state = 'reachable';
    if (status === 401 || status === 403 || status === 429) state = 'blocked';
    else if (status === 404 || status === 410) state = 'missing';
    else if (status >= 500) state = 'server-error';
    else if (status < 200 || status >= 300) state = `http-${status}`;
    return {
      ...anchor,
      state,
      status,
      finalUrl: res.url,
      contentType: res.headers.get('content-type') ?? '',
      bytes: body.length,
      ms: Date.now() - started,
      error: ''
    };
  } catch (e) {
    const aborted = e?.name === 'AbortError';
    return {
      ...anchor,
      state: aborted ? 'timeout' : 'network-error',
      status: 0,
      finalUrl: '',
      contentType: '',
      bytes: 0,
      ms: Date.now() - started,
      error: aborted ? `timeout ${TIMEOUT_MS} ms` : String(e?.message ?? e)
    };
  } finally {
    clearTimeout(timer);
  }
}

const results = [];
for (const anchor of anchors) {
  process.stdout.write(`Sprawdzam ${anchor.id}… `);
  const result = await check(anchor);
  results.push(result);
  console.log(result.state, result.status || '');
}

const counts = results.reduce((acc, r) => {
  acc[r.state] = (acc[r.state] ?? 0) + 1;
  return acc;
}, {});
const hardFailures = results.filter((r) => r.state === 'missing' || r.state === 'server-error');

const json = {
  generatedAt: new Date().toISOString().slice(0, 10),
  method:
    'GET z limitem 15 s i podążaniem za przekierowaniem. 403/429 to blokada bota, nie brak źródła. Audyt nie zmienia anchorów.',
  total: results.length,
  counts,
  results
};
writeFileSync(path.join(ROOT, 'docs', 'ANCHOR_LINKS.json'), `${JSON.stringify(json, null, 2)}\n`, 'utf8');

const rows = results
  .map(
    (r) =>
      `| \`${r.id}\` | ${r.label.replace(/\\/g, '\\\\').replace(/\|/g, '\\|')} | ${r.state} | ${r.status || '-'} | ${r.bytes} | ${r.ms} ms | ${r.error || r.finalUrl} |`
  )
  .join('\n');

const md = `# Dostępność linków case anchorów

Wygenerowano: ${json.generatedAt}. **To nie jest audyt prawny.** Status przeglądu wzorów pozostaje **0/563**.

## Podsumowanie

| Miara | Wartość |
| --- | ---: |
| Anchory | ${results.length} |
| Osiągalne (2xx) | ${counts.reachable ?? 0} |
| Zablokowane (401/403/429) | ${counts.blocked ?? 0} |
| Brak (404/410) | ${counts.missing ?? 0} |
| Błąd serwera (5xx) | ${counts['server-error'] ?? 0} |
| Timeout | ${counts.timeout ?? 0} |
| Błąd sieci | ${counts['network-error'] ?? 0} |

## Wyniki

| ID | Label | Stan | HTTP | Bajty | Czas | URL / błąd |
| --- | --- | --- | ---: | ---: | ---: | --- |
${rows}

## Jak czytać wynik

- **reachable** — serwer odpowiedział 2xx. To nadal nie dowodzi, że orzeczenie istnieje w tej wersji; treść trzeba otworzyć.
- **blocked** — 401/403/429. Najczęściej ochrona przed botami. Źródło może działać w przeglądarce.
- **missing** — 404/410. To twardy błąd; link wymaga poprawy albo usunięcia.
- **timeout / network-error** — brak odpowiedzi w 15 s albo błąd sieci. Nie przesądza o źródle.

Skrypt nie zmienia żadnego anchora i nie zmienia statusu przeglądu prawnego.
`;

writeFileSync(path.join(ROOT, 'docs', 'ANCHOR_LINKS.md'), md, 'utf8');
console.log(`ANCHOR_LINKS: ${results.length} anchorów, ${hardFailures.length} twardych błędów.`);
if (hardFailures.length) process.exitCode = 1;
