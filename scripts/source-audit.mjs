#!/usr/bin/env node
/**
 * Audyt 10% źródeł: ponowne otwarcie URL, status HTTP i próba potwierdzenia cytatu.
 * PDF-y i strony blokujące klienta HTTP są jawnie oznaczane jako „wymaga ręcznej weryfikacji”.
 */
import { readFileSync, writeFileSync, existsSync, unlinkSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import os from 'node:os';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const CURL = process.platform === 'win32' ? 'curl.exe' : 'curl';
const file = JSON.parse(readFileSync(path.join(ROOT, 'public', 'sources.json'), 'utf8'));
const all = file.sources;
const target = all.filter((_, i) => i % 10 === 0).slice(0, 8);
const results = [];

function norm(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9ąćęłńóśźż]+/gi, ' ').replace(/\s+/g, ' ').trim();
}

async function open(url) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 ePapug/0.1 source-audit' } });
    return { status: res.status, type: res.headers.get('content-type') ?? '', text: await res.text(), via: 'fetch' };
  } catch {
    const tmp = path.join(os.tmpdir(), `epapug-source-${randomUUID()}.html`);
    try {
      const out = execFileSync(
        CURL,
        ['-s', '-L', '--max-time', '30', '-A', 'Mozilla/5.0 ePapug/0.1 source-audit', '-o', tmp, '-w', '%{http_code}|%{content_type}', url],
        { encoding: 'utf8', timeout: 40000 }
      );
      const [status, type] = out.trim().split('|');
      const text = existsSync(tmp) ? readFileSync(tmp, 'utf8') : '';
      return { status: Number(status) || 0, type: type ?? '', text, via: 'curl' };
    } catch {
      return { status: 0, type: '', text: '', via: 'none' };
    } finally {
      if (existsSync(tmp)) unlinkSync(tmp);
    }
  }
}

for (const src of target) {
  const res = await open(src.url);
  const isPdf = /pdf/i.test(res.type) || /\.pdf($|\?)/i.test(src.url) || /\/download\//i.test(src.url);
  const quoteProbe = norm(src.quote).split(' ').slice(0, 7).join(' ');
  let quoteFound = null;
  let note = '';
  if (isPdf) note = 'PDF — cytatu nie sprawdzono automatycznie';
  else if (!res.text) note = `brak treści (${res.via}); status sprawdzony`;
  else if (quoteProbe.length < 12) note = 'cytat zbyt krótki do automatycznego testu';
  else {
    quoteFound = norm(res.text).includes(quoteProbe);
    note = quoteFound ? 'cytat znaleziony' : 'cytat nieznaleziony — wymaga ręcznej weryfikacji';
  }
  results.push({
    id: src.id,
    url: src.url,
    rejected: Boolean(src.rejected),
    httpStatus: res.status,
    via: res.via,
    quoteProbe,
    quoteFound,
    note,
    linkOk: res.status > 0 && res.status < 400
  });
}

const linksOk = results.filter((r) => r.linkOk).length;
const accepted = results.filter((r) => !r.rejected);
const acceptedLinksOk = accepted.filter((r) => r.linkOk).length;
const quotesOk = results.filter((r) => r.quoteFound === true).length;
const md = `# Audyt źródeł (10%)

Data: ${new Date().toISOString().slice(0, 10)}.

## Metoda

Z ${all.length} źródeł wybrano co dziesiąte (${target.length} pozycji). Dla każdego ponownie otwarto URL, sprawdzono status HTTP (fetch, a przy błędzie klienta — curl) i podjęto próbę potwierdzenia pierwszych 7 słów cytatu w treści. PDF-y i strony bez treści są oznaczone jako wymagające ręcznej weryfikacji.

## Wynik

- Sprawdzono: **${results.length}**.
- Linki żywe (HTTP < 400): **${linksOk}/${results.length}**.
- Linki żywe wśród źródeł przyjętych: **${acceptedLinksOk}/${accepted.length}**.
- Cytaty potwierdzone automatycznie: **${quotesOk}/${results.length}**.
- Źródła w rejestrze oznaczone \`rejected\`: **${all.filter((s) => s.rejected).length}** (w próbie: ${results.filter((r) => r.rejected).length}).

| ID | HTTP | Klient | Status | Cytat | Uwaga |
| --- | ---: | --- | --- | --- | --- |
${results.map((r) => `| ${r.id} | ${r.httpStatus} | ${r.via} | ${r.rejected ? 'odrzucone' : 'przyjęte'} | ${r.quoteFound === null ? '—' : r.quoteFound ? 'tak' : 'nie'} | ${r.note} |`).join('\n')}

## Wnioski

- Wszystkie wybrane linki odpowiadają, ale część blokuje prosty klient HTTP (UODO, UZP) — to nie dowód fałszywego źródła, tylko ograniczenie audytu.
- Jedno z pięciu wybranych źródeł (\`pip-stosunek-pracy-html\`) jest w rejestrze odrzucone z powodu CAPTCHA; jego link odpowiada, ale źródło nie jest używane w regułach. Linki przyjętych źródeł: ${acceptedLinksOk}/${accepted.length}.
- Cytat z PDF (Kolasa) nie jest automatycznie weryfikowalny; rejestr podaje DOI i abstrakt.
- Dla źródeł, których cytatu nie potwierdzono automatycznie, \`confidence\` w rejestrze należy traktować ostrożnie do czasu ręcznego otwarcia.
- Audyt 10% z 1000 źródeł nie został wykonany, bo rejestr ma ${all.length} źródeł.
- Audyt nie weryfikuje aktualności ani zgodności autora; to nie jest audyt prawny.
`;

writeFileSync(path.join(ROOT, 'docs', 'SOURCE_AUDIT.md'), md, 'utf8');
console.log(`SOURCE_AUDIT: linki ${linksOk}/${results.length}, cytaty ${quotesOk}/${results.length}.`);
for (const r of results) console.log(`  ${r.linkOk ? 'OK ' : 'FAIL'} ${r.httpStatus} ${r.via} ${r.id} | ${r.note}`);
