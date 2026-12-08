#!/usr/bin/env node
/**
 * Audyt rejestru CHILDREN_SOURCES.json.
 * Losowa, powtarzalna próba 10% (min. 20): otwiera API, sprawdza HTTP, hash
 * znormalizowanego tekstu i obecność dosłownego cytatu. Nie zmienia rejestru.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const FILE = path.join(ROOT, 'docs', 'CHILDREN_SOURCES.json');
const MD = path.join(ROOT, 'docs', 'CHILDREN_SOURCES_AUDIT.md');
const data = JSON.parse(readFileSync(FILE, 'utf8'));
const records = data.records ?? [];
const MIN = 1000;

const NAMED_ENTITIES = {
  nbsp: ' ',
  oacute: 'ó',
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'"
};

/** Jednoprzebiegowe dekodowanie encji; bez łańcuchowego „double unescape”. */
function decodeEntities(s) {
  return String(s ?? '').replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code) => {
    if (code[0] === '#') {
      const hex = code[1].toLowerCase() === 'x';
      const cp = hex ? Number.parseInt(code.slice(2), 16) : Number.parseInt(code.slice(1), 10);
      if (!Number.isFinite(cp) || cp < 1 || cp > 0x10ffff) return match;
      try {
        return String.fromCodePoint(cp);
      } catch {
        return match;
      }
    }
    return NAMED_ENTITIES[code.toLowerCase()] ?? match;
  });
}

function norm(s) {
  return decodeEntities(String(s ?? '').replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

/** Bezpieczna komórka tabeli Markdown: backslash, pipe i nowa linia. */
function mdCell(value) {
  return String(value ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/\|/g, '\\|')
    .replace(/\r?\n/g, ' ');
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Cytat zredagowany ma znaczniki [osoba]/[dziecko]/[adres]. Zamiast porównywać
 * dosłownie, dopuszczamy dowolny fragment w miejscu znacznika — ale tylko
 * w obrębie tego samego cytatu.
 */
function quoteMatches(text, quote) {
  const normalizedQuote = norm(quote);
  if (!normalizedQuote.includes('[')) return text.includes(normalizedQuote);
  const parts = normalizedQuote.split(/\[(?:osoba|dziecko|adres)\]/g).map(escapeRegExp);
  return new RegExp(parts.join('[^]{1,160}?'), 'i').test(text);
}
const hash = (s) => createHash('sha256').update(s).digest('hex');

function sample(list, fraction = 0.1, min = 20) {
  const sorted = [...list].sort((a, b) => a.id.localeCompare(b.id));
  const n = Math.min(sorted.length, Math.max(min, Math.ceil(sorted.length * fraction)));
  let seed = 20261207;
  const out = [];
  const used = new Set();
  while (out.length < n) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const i = seed % sorted.length;
    if (used.has(i)) continue;
    used.add(i);
    out.push(sorted[i]);
  }
  return out;
}

async function fetchJson(url, attempts = 3) {
  let last;
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'ePapug/0.1 (children-audit; local)' } });
      if (!res.ok) throw new Error(`${res.status} ${url}`);
      return { status: res.status, json: await res.json() };
    } catch (e) {
      last = e;
      await new Promise((r) => setTimeout(r, 500 * (i + 1)));
    }
  }
  throw last;
}

async function check(record) {
  try {
    const { status, json } = await fetchJson(record.apiUrl);
    const text = norm(json.data?.textContent);
    const h = hash(text);
    const quoteOk = quoteMatches(text, record.quote);
    const hashOk = h === record.sha256;
    return { record, status, hashOk, quoteOk, textLength: text.length, ok: status === 200 && hashOk && quoteOk };
  } catch (e) {
    return { record, status: 0, hashOk: false, quoteOk: false, textLength: 0, ok: false, error: e.message };
  }
}

async function main() {
  const picked = sample(records);
  const results = [];
  for (const r of picked) results.push(await check(r));
  const ok = results.filter((r) => r.ok).length;
  const bad = results.filter((r) => !r.ok);
  const redacted = records.filter((r) => r.redacted).length;
  const md = `# Audyt rejestru źródeł — dzieci i niepełnosprawność

Data: ${new Date().toISOString().slice(0, 10)}.

## Metoda

Rejestr: **${records.length}** źródeł. Próba losowa, powtarzalna: **${results.length}** (10%, min. 20). Dla każdego źródła ponownie otwarto \`apiUrl\`, sprawdzono HTTP, SHA-256 znormalizowanego tekstu i obecność cytatu. Cytat zredagowany (\`[osoba]\`, \`[dziecko]\`, \`[adres]\`) jest porównywany z dowolnym fragmentem w miejscu znacznika; SHA-256 dokumentu źródłowego pozostaje bez zmian, a \`quoteSha256\` opisuje wersję zredagowaną.

## Wynik

- Rekordów w rejestrze: **${records.length}** (próg: ${MIN}).
- Sprawdzono: **${results.length}**.
- Zgodne: **${ok}**.
- Niezgodne: **${bad.length}**.
- Rekordy zredagowane: **${redacted}**.
- **Status: ${records.length >= MIN && bad.length === 0 ? 'PASS' : 'FAIL'}**.

${bad.length ? `## Niezgodne\n\n| ID | HTTP | Hash | Cytat | Błąd |\n| --- | ---: | --- | --- | --- |\n${bad.map((r) => `| ${mdCell(r.record.id)} | ${r.status} | ${r.hashOk ? 'tak' : 'nie'} | ${r.quoteOk ? 'tak' : 'nie'} | ${mdCell(r.error ?? '')} |`).join('\n')}` : 'Wszystkie sprawdzone źródła przeszły kontrolę.'}

## Ograniczenia

- Próba 10% nie jest audytem pełnym.
- Hash zależy od dokładnej treści API w dniu audytu; zmiana tekstu w SAOS może dać niezgodność.
- Audyt nie sprawdza prawomocności, aktualności ani trafności prawnej orzeczenia.
- To nie jest przegląd prawny.
`;
  writeFileSync(MD, md);
  console.log(`CHILDREN_SOURCES_AUDIT: ${records.length} rekordów, próba ${results.length}, zgodne ${ok}, niezgodne ${bad.length}.`);
  if (records.length < MIN) {
    console.error(`FAIL: ${records.length} < ${MIN} zweryfikowanych źródeł.`);
    process.exit(1);
  }
  if (bad.length) {
    for (const r of bad) console.error(`FAIL ${r.record.id} status=${r.status} hash=${r.hashOk} quote=${r.quoteOk} ${r.error ?? ''}`);
    process.exit(1);
  }
}

await main();
