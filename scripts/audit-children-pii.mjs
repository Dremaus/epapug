#!/usr/bin/env node
/**
 * Audyt danych osobowych w rejestrze SAOS. Raport nie zawiera dopasowanych
 * wartości — tylko indeks rekordu, pole i typ trafienia.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { PII_TYPES, scanMatches } from './lib/pii-scan.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const JSON_FILE = path.join(ROOT, 'docs', 'CHILDREN_SOURCES.json');
const MD_FILE = path.join(ROOT, 'docs', 'CHILDREN_SOURCES.md');
const ALLOWLIST_FILE = path.join(ROOT, 'docs', 'CHILDREN_PII_ALLOWLIST.json');
const OUT = path.join(ROOT, 'docs', 'CHILDREN_PII_AUDIT.md');

const data = JSON.parse(readFileSync(JSON_FILE, 'utf8'));
const records = data.records ?? [];
const allowlist = existsSync(ALLOWLIST_FILE) ? JSON.parse(readFileSync(ALLOWLIST_FILE, 'utf8')) : { entries: [] };
const textFields = ['id', 'type', 'publisher', 'caseNumber', 'documentDate', 'accessedAt', 'url', 'apiUrl', 'quote', 'note', 'termLabel'];
const sha = (value) => `sha256:${createHash('sha256').update(String(value)).digest('hex')}`;
const allowedKeys = new Set(allowlist.entries.map((e) => `${e.id}|${e.field}|${e.type}|${e.matchSha256}`));
const allowedHashes = new Set(allowlist.entries.map((e) => `${e.type}|${e.matchSha256}`));

const hits = [];
for (const [index, record] of records.entries()) {
  for (const field of textFields) {
    for (const match of scanMatches(record[field])) {
      const matchSha256 = sha(match.value);
      hits.push({
        index: index + 1,
        id: record.id,
        field,
        type: match.type,
        allowed: allowedKeys.has(`${record.id}|${field}|${match.type}|${matchSha256}`)
      });
    }
  }
}

const mdLines = readFileSync(MD_FILE, 'utf8').split(/\r?\n/);
const mdHits = [];
for (const [i, line] of mdLines.entries()) {
  if (!line.startsWith('|') || /^\|\s*-+/.test(line)) continue;
  const cells = line.split('|').slice(1, -1);
  // Kolumna 6 to SHA-256; hash nie jest daną osobową, a przypadkowy ciąg cyfr
  // mógłby wyglądać jak PESEL. Każdą komórkę skanujemy osobno, żeby nie tworzyć
  // pozornych trafień na granicy kolumn.
  for (const [cellIndex, cell] of cells.entries()) {
    if (cellIndex === 5) continue;
    for (const match of scanMatches(cell)) {
      const matchSha256 = sha(match.value);
      mdHits.push({ line: i + 1, type: match.type, allowed: allowedHashes.has(`${match.type}|${matchSha256}`) });
    }
  }
}

const count = (list, predicate = () => true) =>
  Object.fromEntries(PII_TYPES.map((type) => [type, list.filter((hit) => hit.type === type && predicate(hit)).length]));
const jsonCounts = count(hits);
const mdCounts = count(mdHits);
const allowed = hits.filter((h) => h.allowed).length + mdHits.filter((h) => h.allowed).length;
const unallowedHits = hits.filter((h) => !h.allowed);
const unallowedMd = mdHits.filter((h) => !h.allowed);
const total = unallowedHits.length + unallowedMd.length;
const redacted = records.filter((r) => r.redacted).length;
const classRows = [];
const seen = new Set();
for (const entry of allowlist.entries) {
  const key = `${entry.index}|${entry.id}`;
  if (seen.has(key)) continue;
  seen.add(key);
  classRows.push(`| ${entry.index} | ${entry.id} | a | allowlista: ${entry.reason} |`);
}
for (const [index, record] of records.entries()) {
  if (!record.redacted) continue;
  classRows.push(`| ${index + 1} | ${record.id} | b | redakcja: ${(record.redactedTypes ?? []).join(', ')} |`);
}

const rows = unallowedHits
  .map((hit) => `| ${hit.index} | ${hit.id} | ${hit.field} | ${hit.type} |`)
  .join('\n');
const mdRows = unallowedMd.map((hit) => `| ${hit.line} | ${hit.type} |`).join('\n');

const md = `# Audyt danych osobowych — rejestr SAOS

Data: ${new Date().toISOString().slice(0, 10)}. Zakres: **${records.length}** rekordów w \`docs/CHILDREN_SOURCES.json\` i wygenerowana tabela \`docs/CHILDREN_SOURCES.md\`.

**Status: ${total === 0 ? 'PASS' : 'FAIL'}** · trafienia poza allowlistą: **${total}** · wpisy allowlisty: **${allowlist.entries.length}** · dopasowania w allowliście: **${allowed}** · rekordy zredagowane: **${redacted}**.

## Metoda

Skanowane pola: ${textFields.map((f) => `\`${f}\``).join(', ')}. Wykrywane typy:

- \`pesel\` — 11 cyfr z poprawną sumą kontrolną i poprawną datą urodzenia,
- \`imię_i_nazwisko\` — dwa tokeny z imieniem z listy najczęstszych imion, z pominięciem nazw instytucji i wzmianek o sędzim/przewodniczącym,
- \`adres\` — kod pocztowy \`NN-NNN\` z miastem lub ulica/aleja/plac z numerem,
- \`telefon\` — numer z prefiksem \`+48\`/\`0048\` albo po słowie \`tel.\`/\`telefon\`/\`fax\`/\`kom.\`,
- \`rachunek_bankowy\` — IBAN \`PL\` lub 26-cyfrowy NRB.

Trafienia klasy a (sędzia, ławnik lub protokolant w roli urzędowej) są w allowliście \`docs/CHILDREN_PII_ALLOWLIST.json\` jako SHA-256 dopasowania i uzasadnienie — bez treści. Trafienia klasy b są redagowane znacznikami \`[osoba]\`, \`[dziecko]\` lub \`[adres]\`; rekord dostaje \`redacted: true\`, \`redactedTypes\` i \`quoteSha256\` wersji zredagowanej.

Raport celowo **nie zawiera dopasowanych wartości** — tylko indeks, identyfikator, pole i typ. Dzięki temu można go bezpiecznie pokazać w publicznym repo.

## Klasy i decyzje

| # | ID | Klasa | Decyzja |
| ---: | --- | --- | --- |
${classRows.join('\n')}

## Trafienia poza allowlistą (JSON)

| Typ | Liczba |
| --- | ---: |
${PII_TYPES.map((type) => `| ${type} | ${jsonCounts[type] - count(hits, (h) => h.allowed)[type]} |`).join('\n')}

${unallowedHits.length ? `| # | ID | Pole | Typ |\n| ---: | --- | --- | --- |\n${rows}` : 'Brak trafień poza allowlistą.'}

## Trafienia poza allowlistą (Markdown)

| Typ | Liczba |
| --- | ---: |
${PII_TYPES.map((type) => `| ${type} | ${mdCounts[type] - count(mdHits, (h) => h.allowed)[type]} |`).join('\n')}

${unallowedMd.length ? `| Linia | Typ |\n| ---: | --- |\n${mdRows}` : 'Brak trafień poza allowlistą.'}

## Ograniczenia

- Lista imion jest niepełna; egzotyczne imiona mogą nie zostać wykryte.
- Allowlista jest ręcznie zweryfikowana; nie jest automatyczną klasyfikacją ról.
- Skan nie obejmuje adresów e-mail, NIP, REGON ani danych w innych plikach repo.
`;

writeFileSync(OUT, md, 'utf8');
console.log(
  `CHILDREN_PII_AUDIT: ${records.length} rekordów, poza allowlistą ${total}, wpisy allowlisty ${allowlist.entries.length}, dopasowania ${allowed}, zredagowane ${redacted}, status ${total === 0 ? 'PASS' : 'FAIL'}`
);
if (total > 0) {
  const summary = PII_TYPES.map((type) => `${type}=${count(hits, (h) => !h.allowed)[type] + count(mdHits, (h) => !h.allowed)[type]}`).join(', ');
  console.error(`Trafienia poza allowlistą według typu: ${summary}. Szczegóły w docs/CHILDREN_PII_AUDIT.md (bez treści).`);
  process.exit(1);
}
