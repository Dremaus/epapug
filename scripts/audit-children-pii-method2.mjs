#!/usr/bin/env node
/**
 * Druga metoda skanu: pełne imiona, inicjały z nazwiskiem oraz adresy
 * (ul./zam./kod pocztowy). Raport zawiera tylko indeksy i typy — bez treści.
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { scanAddressContext, scanInitials, scanMatches } from './lib/pii-scan.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const FILE = path.join(ROOT, 'docs', 'CHILDREN_SOURCES.json');
const ALLOWLIST = path.join(ROOT, 'docs', 'CHILDREN_PII_ALLOWLIST.json');
const OUT = path.join(ROOT, 'docs', 'CHILDREN_PII_METHOD2.md');
const data = JSON.parse(readFileSync(FILE, 'utf8'));
const allowlist = JSON.parse(readFileSync(ALLOWLIST, 'utf8'));
const allowedHashes = new Set(allowlist.entries.map((e) => `${e.type}|${e.matchSha256}`));
const sha = (value) => `sha256:${createHash('sha256').update(String(value)).digest('hex')}`;

const fullNames = [];
const initials = [];
const addresses = [];
for (const [index, record] of data.records.entries()) {
  const text = String(record.quote ?? '');
  for (const match of scanMatches(text)) {
    if (match.type === 'imię_i_nazwisko') fullNames.push({ index: index + 1, id: record.id, allowed: allowedHashes.has(`imię_i_nazwisko|${sha(match.value)}`) });
    if (match.type === 'adres') addresses.push({ index: index + 1, id: record.id, allowed: allowedHashes.has(`adres|${sha(match.value)}`) });
  }
  for (const match of scanInitials(text)) initials.push({ index: index + 1, id: record.id });
  for (const match of scanAddressContext(text)) addresses.push({ index: index + 1, id: record.id, allowed: allowedHashes.has(`adres|${sha(match.value)}`) });
}

const unallowedNames = fullNames.filter((h) => !h.allowed);
const unallowedAddresses = addresses.filter((h) => !h.allowed);

const sample = [...data.records]
  .map((record) => ({ record, key: sha(record.id) }))
  .sort((a, b) => a.key.localeCompare(b.key))
  .slice(0, 100);
const sampleHits = [];
const sampleUnallowed = [];
for (const { record } of sample) {
  const text = String(record.quote ?? '');
  const types = new Set();
  for (const match of scanMatches(text)) {
    types.add(match.type);
    if (['imię_i_nazwisko', 'adres'].includes(match.type) && !allowedHashes.has(`${match.type}|${sha(match.value)}`)) {
      sampleUnallowed.push({ id: record.id, type: match.type });
    }
  }
  for (const _ of scanInitials(text)) types.add('inicjały_z_nazwiskiem');
  for (const _ of scanAddressContext(text)) types.add('adres');
  for (const type of types) sampleHits.push({ id: record.id, type });
}

const md = `# Druga metoda skanu — rejestr SAOS

Data: ${new Date().toISOString().slice(0, 10)}. Przeskanowano **${data.records.length}** cytatów.

## Wyniki metod

| Metoda | Trafienia | Rekordy | Poza allowlistą |
| --- | ---: | ---: | ---: |
| Pełne „Imię Nazwisko” | ${fullNames.length} | ${new Set(fullNames.map((h) => h.id)).size} | ${unallowedNames.length} |
| Inicjały z nazwiskiem | ${initials.length} | ${new Set(initials.map((h) => h.id)).size} | — |
| ul. / zam. / kod pocztowy | ${addresses.length} | ${new Set(addresses.map((h) => h.id)).size} | ${unallowedAddresses.length} |

Inicjały z nazwiskiem są pseudonimizacją, nie pełnym imieniem i nazwiskiem; nie są redagowane jak klasa b. Pełne nazwiska poza allowlistą: **${unallowedNames.length}**, adresy poza allowlistą: **${unallowedAddresses.length}**.

${unallowedNames.length ? `### Pełne nazwiska poza allowlistą\n\n| # | ID |\n| ---: | --- |\n${unallowedNames.map((h) => `| ${h.index} | ${h.id} |`).join('\n')}` : ''}
${unallowedAddresses.length ? `### Adresy poza allowlistą\n\n| # | ID |\n| ---: | --- |\n${unallowedAddresses.map((h) => `| ${h.index} | ${h.id} |`).join('\n')}` : ''}

## Losowa próba 100 cytatów

Próba deterministyczna: 100 rekordów posortowanych po SHA-256 identyfikatora. Sprawdzono pełne nazwiska, inicjały, \`ul.\`, \`zam.\` i kody pocztowe.

- Rekordy z co najmniej jednym wzorcem: **${new Set(sampleHits.map((h) => h.id)).size}**.
- Trafienia według typu: ${['imię_i_nazwisko', 'inicjały_z_nazwiskiem', 'adres'].map((type) => `${type}=${sampleHits.filter((h) => h.type === type).length}`).join(', ')}.
- Nowe pełne nazwiska lub adresy poza allowlistą w próbie: **${sampleUnallowed.length}**.${sampleUnallowed.length ? `\n\n| ID | Typ |\n| --- | --- |\n${sampleUnallowed.map((h) => `| ${h.id} | ${h.type} |`).join('\n')}` : ''}

## Ograniczenia

- Lista imion jest niepełna.
- Inicjały nie pozwalają odróżnić osoby prywatnej od urzędnika.
- Próba 100 nie jest audytem pełnym.
- Raport nie zawiera dopasowanych wartości.
`;

writeFileSync(OUT, md, 'utf8');
console.log(
  `PII_METHOD2: pełne nazwiska ${fullNames.length} (poza allowlistą ${unallowedNames.length}), inicjały ${initials.length}, adresy ${addresses.length} (poza allowlistą ${unallowedAddresses.length}), próba 100: ${new Set(sampleHits.map((h) => h.id)).size} rekordów`
);
if (unallowedNames.length || unallowedAddresses.length) process.exit(1);
