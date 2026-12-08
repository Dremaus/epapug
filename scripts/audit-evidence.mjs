#!/usr/bin/env node
/**
 * Audyt dowodów ePapug.
 *
 * Sprawdza bez przeglądarki i bez sieci:
 * 1. czy każda cytowana podstawa prawna rozwiązuje się do artykułu w korpusie
 *    albo do zewnętrznego źródła z HTTPS,
 * 2. czy każdy case anchor ma URL, datę, sygnaturę, wynik, „co pokazuje”
 *    i „czego nie dowodzi”,
 * 3. ile wzorów wysokiego ryzyka nie ma żadnego publicznego rozstrzygnięcia.
 *
 * Nie twierdzi, że wzór jest poprawny prawnie. To audyt kompletności danych,
 * nie przegląd prawnika.
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DATA = path.join(ROOT, 'src', 'data');
const TEMPLATES_DIR = path.join(DATA, 'templates');
const CORPUS_DIR = path.join(ROOT, 'public', 'corpus', 'acts');

const OFFICIAL_HOSTS = new Set([
  'hudoc.echr.coe.int',
  'hfhr.pl',
  'repozytorium2.sn.pl',
  'orzeczenia.nsa.gov.pl',
  'orzeczenia.ms.gov.pl',
  'eur-lex.europa.eu',
  'archiwum.hfhr.pl'
]);

const read = (p) => readFileSync(p, 'utf8');

// ——— Korpus ———
const corpus = new Map();
if (existsSync(CORPUS_DIR)) {
  for (const file of readdirSync(CORPUS_DIR).filter((f) => f.endsWith('.json'))) {
    const act = JSON.parse(read(path.join(CORPUS_DIR, file)));
    const slug = act.slug ?? file.replace('.json', '');
    corpus.set(slug, {
      title: act.title ?? slug,
      articles: new Set((act.articles ?? []).map((a) => String(a.number ?? a.id ?? '')))
    });
  }
}

const normArticle = (s) =>
  String(s ?? '')
    .replace(/\[[^\]]*\]/g, '')
    .replace(/\s+/g, '')
    .replace(/^0+(?=\d)/, '');

function articleExists(actSlug, article) {
  const act = corpus.get(actSlug);
  if (!act) return false;
  const raw = String(article ?? '').trim();
  if (act.articles.has(raw)) return true;
  const normalized = normArticle(raw);
  if (act.articles.has(normalized)) return true;
  for (const candidate of act.articles) {
    if (normArticle(candidate) === normalized) return true;
  }
  const numeric = /^\d+/.exec(normalized)?.[0];
  if (numeric && act.articles.has(numeric)) return true;
  return false;
}

// ——— Helpery cytowań (np. kk('77')) ———
function helperMapFor(fileText) {
  const map = new Map();
  const re = /const\s+([A-Za-z_$][\w$]*)\s*=\s*\(article[^)]*\)\s*=>\s*\(\{\s*actSlug:\s*'([^']*)'/g;
  for (const m of fileText.matchAll(re)) map.set(m[1], m[2]);
  return map;
}

function constMapFor(fileText) {
  const map = new Map();
  const re = /const\s+([A-Za-z_$][\w$]*)\s*=\s*'([^']+)'/g;
  for (const m of fileText.matchAll(re)) map.set(m[1], m[2]);
  return map;
}

function resolveSourceUrl(raw, constMap) {
  const value = String(raw ?? '').trim().replace(/,$/, '').trim();
  if (!value) return '';
  if (value.startsWith("'") && value.endsWith("'")) return value.slice(1, -1);
  return constMap.get(value) ?? '';
}

/** Znajduje tablicę po kluczu, z pominięciem nawiasów w stringach. */
function findArray(text, key) {
  const keyIdx = text.indexOf(key);
  if (keyIdx < 0) return '';
  const start = text.indexOf('[', keyIdx);
  if (start < 0) return '';
  let depth = 0;
  let inStr = false;
  let quote = '';
  for (let i = start; i < text.length; i++) {
    const c = text[i];
    if (inStr) {
      if (c === '\\') {
        i++;
        continue;
      }
      if (c === quote) inStr = false;
      continue;
    }
    if (c === "'" || c === '"' || c === '`') {
      inStr = true;
      quote = c;
      continue;
    }
    if (c === '[') depth++;
    else if (c === ']') {
      depth--;
      if (depth === 0) return text.slice(start, i + 1);
    }
  }
  return '';
}

// ——— Case anchors ———
function parseAnchors() {
  const file = path.join(DATA, 'case-anchors.ts');
  const map = new Map();
  if (!existsSync(file)) return map;
  const text = read(file);
  for (const m of text.matchAll(/export const\s+([A-Za-z_$][\w$]*):\s*CaseAnchor\s*=\s*\{([\s\S]*?)\n\};/g)) {
    const name = m[1];
    const body = m[2];
    const grab = (key) => {
      const re = new RegExp(`${key}:\\s*\\n?\\s*'([^']*)'`);
      return re.exec(body)?.[1] ?? '';
    };
    map.set(name, {
      name,
      id: grab('id'),
      url: grab('url'),
      date: grab('date'),
      caseRef: grab('caseRef'),
      outcome: grab('outcome'),
      summary: grab('summary'),
      proves: grab('proves'),
      doesNotProve: grab('doesNotProve')
    });
  }
  return map;
}

const anchors = parseAnchors();

// ——— Wzory ———
const templateFiles = [path.join(DATA, 'templates.ts')];
if (existsSync(TEMPLATES_DIR)) {
  for (const f of readdirSync(TEMPLATES_DIR)) {
    if (f.endsWith('.ts') && !f.endsWith('.test.ts')) templateFiles.push(path.join(TEMPLATES_DIR, f));
  }
}

const templates = [];
const errors = [];
const warnings = [];

for (const file of templateFiles) {
  if (!existsSync(file)) continue;
  const text = read(file);
  const helpers = helperMapFor(text);
  const consts = constMapFor(text);
  for (const m of text.matchAll(/^ {4}id: '([^']+)',([\s\S]*?)(?=^ {4}id: '|^];)/gm)) {
    const id = m[1];
    const body = m[2];
    const grab = (re) => re.exec(body)?.[1] ?? '';
    const category = grab(/^ {4}category: '([^']+)'/m);
    const risk = grab(/^ {4}risk: '([^']+)'/m);
    const sourceUrl = resolveSourceUrl(grab(/^ {4}sourceUrl:\s*(.+)$/m), consts);

    const citations = [];
    const seen = new Set();
    const legalBasis = findArray(body, 'legalBasis:');
    for (const c of legalBasis.matchAll(/actSlug:\s*'([^']*)'[^}]*?article:\s*'([^']*)'/g)) {
      const key = `${c[1]}|${c[2]}`;
      if (seen.has(key)) continue;
      seen.add(key);
      citations.push({ actSlug: c[1], article: c[2], kind: 'inline', sourceUrl: '' });
    }
    for (const c of legalBasis.matchAll(/([A-Za-z_$][\w$]*)\(\s*'([^']*)'\s*\)/g)) {
      const actSlug = helpers.get(c[1]);
      if (actSlug === undefined) continue;
      const key = `${actSlug}|${c[2]}`;
      if (seen.has(key)) continue;
      seen.add(key);
      citations.push({ actSlug, article: c[2], kind: 'helper', sourceUrl: '' });
    }
    // Inline sourceUrl wewnątrz konkretnej cytacji (np. RODO).
    for (const c of legalBasis.matchAll(/actSlug:\s*''[^}]*?sourceUrl:\s*'([^']+)'/g)) {
      const url = c[1];
      citations.push({ actSlug: '', article: '', kind: 'inline-external', sourceUrl: url });
    }

    const anchorNames = [];
    const anchorList = /caseAnchors:\s*\[([^\]]*)\]/.exec(body)?.[1] ?? '';
    for (const part of anchorList.split(',')) {
      const name = part.trim();
      if (name) anchorNames.push(name);
    }

    templates.push({ id, category, risk, sourceUrl, citations, anchorNames });
  }
}

for (const t of templates) {
  for (const c of t.citations) {
    if (c.kind === 'inline-external') {
      if (!/^https:\/\//.test(c.sourceUrl)) {
        errors.push(`${t.id}: zewnętrzna cytacja bez HTTPS (${c.sourceUrl || 'brak URL'})`);
      }
      continue;
    }
    if (c.actSlug === '') {
      if (!/^https:\/\//.test(t.sourceUrl)) {
        errors.push(`${t.id}: cytacja ETPC/RODO bez HTTPS w sourceUrl`);
      }
      continue;
    }
    if (!corpus.has(c.actSlug)) {
      errors.push(`${t.id}: akt "${c.actSlug}" nie istnieje w korpusie`);
      continue;
    }
    if (!articleExists(c.actSlug, c.article)) {
      errors.push(`${t.id}: ${c.actSlug} art. ${c.article} nie istnieje w korpusie`);
    }
  }

  for (const name of t.anchorNames) {
    const a = anchors.get(name);
    if (!a) {
      errors.push(`${t.id}: anchor "${name}" nie istnieje w case-anchors.ts`);
      continue;
    }
    if (!/^https:\/\//.test(a.url)) errors.push(`${t.id}/${a.id}: URL bez HTTPS`);
    else {
      try {
        const host = new URL(a.url).hostname;
        if (!OFFICIAL_HOSTS.has(host)) errors.push(`${t.id}/${a.id}: host poza listą (${host})`);
      } catch {
        errors.push(`${t.id}/${a.id}: nieprawidłowy URL`);
      }
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(a.date)) errors.push(`${t.id}/${a.id}: data nie jest ISO`);
    if (a.caseRef.trim().length < 4) errors.push(`${t.id}/${a.id}: sygnatura za krótka`);
    if (a.outcome.trim().length < 6) errors.push(`${t.id}/${a.id}: wynik za krótki`);
    if (a.proves.trim().length < 30) errors.push(`${t.id}/${a.id}: „proves” za krótkie`);
    if (a.doesNotProve.trim().length < 30) errors.push(`${t.id}/${a.id}: „doesNotProve” za krótkie`);
    if (!/nie oznacza|nie dowodzi|nie jest/i.test(a.doesNotProve)) {
      errors.push(`${t.id}/${a.id}: „doesNotProve” bez granicy wniosku`);
    }
  }
}

// ——— Statystyki ———
const byCategory = {};
const highRisk = { total: 0, anchored: 0, without: 0, byCategory: {} };
for (const t of templates) {
  byCategory[t.category] = (byCategory[t.category] ?? 0) + 1;
  if (t.risk === 'high') {
    highRisk.total++;
    highRisk.byCategory[t.category] = (highRisk.byCategory[t.category] ?? 0) + 1;
    if (t.anchorNames.length) highRisk.anchored++;
    else highRisk.without++;
  }
}

const anchoredTemplates = templates.filter((t) => t.anchorNames.length);
const uniqueAnchors = new Set(anchoredTemplates.flatMap((t) => t.anchorNames)).size;
const citationCount = templates.reduce((n, t) => n + t.citations.length, 0);

// ——— Raport ———
const date = new Date().toISOString().slice(0, 10);
const status = errors.length === 0 ? 'PASS' : 'FAIL';
const errorRows = errors.length
  ? errors.map((e) => `| ${e.replace(/\\/g, '\\\\').replace(/\|/g, '\\|')} |`).join('\n')
  : '| — |';
const anchoredRows = anchoredTemplates
  .sort((a, b) => b.anchorNames.length - a.anchorNames.length || a.id.localeCompare(b.id))
  .map((t) => `| \`${t.id}\` | ${t.category} | ${t.risk} | ${t.anchorNames.length} |`)
  .join('\n');
const highRiskRows = Object.entries(highRisk.byCategory)
  .sort((a, b) => b[1] - a[1])
  .map(([c, n]) => `| ${c} | ${n} |`)
  .join('\n');

const md = `# Audyt dowodów ePapug

Wygenerowano: ${date}. **Status: ${status}.** To audyt kompletności danych, nie przegląd prawny. Status przeglądu prawnego pozostaje **0/${templates.length}**.

## Podsumowanie

| Miara | Wartość |
| --- | ---: |
| Wzory | ${templates.length} |
| Cytacje prawne | ${citationCount} |
| Wzory z co najmniej jednym case anchor | ${anchoredTemplates.length} |
| Unikalne case anchors użyte w wzorach | ${uniqueAnchors} |
| Wzory wysokiego ryzyka | ${highRisk.total} |
| Wysokie ryzyko z anchorem | ${highRisk.anchored} |
| Wysokie ryzyko bez anchora | ${highRisk.without} |
| Błędy audytu | ${errors.length} |

## Wzory z kontekstem orzeczniczym

| ID | Kategoria | Ryzyko | Anchory |
| --- | --- | --- | ---: |
${anchoredRows || '| — | — | — | 0 |'}

## Wysokie ryzyko bez publicznego rozstrzygnięcia

| Kategoria | Wzory wysokiego ryzyka |
| --- | ---: |
${highRiskRows || '| — | 0 |'}

To nie jest lista „przegranych”. Oznacza brak opisanego publicznie rozstrzygnięcia, nie brak orzecznictwa.

## Błędy

| Błąd |
| --- |
${errorRows}

## Co sprawdza audyt

1. Każda cytacja z \`actSlug\` wskazuje akt i artykuł obecny w \`public/corpus/acts/*.json\`.
2. Cytacje z \`actSlug: ''\` (ETPC, RODO) mają HTTPS w \`sourceUrl\`.
3. Każdy case anchor ma HTTPS, datę ISO, sygnaturę, wynik, „co pokazuje” i „czego nie dowodzi”.
4. Host case anchora jest na liście oficjalnych źródeł.
5. Wzór wysokiego ryzyka bez anchora jest policzony jawnie, nie ukryty.

## Czego audyt nie sprawdza

- Nie ocenia, czy wzór jest poprawny prawnie.
- Nie sprawdza, czy orzeczenie nadal obowiązuje.
- Nie sprawdza dostępności URL (to wymaga sieci).
- Nie zmienia statusu przeglądu prawnego.
`;

writeFileSync(path.join(ROOT, 'docs', 'EVIDENCE_AUDIT.md'), md, 'utf8');
console.log(
  `EVIDENCE_AUDIT: ${templates.length} wzorów, ${citationCount} cytacji, ${anchoredTemplates.length} z anchorem, ${errors.length} błędów.`
);
if (errors.length) process.exitCode = 1;
