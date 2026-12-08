#!/usr/bin/env node
/**
 * Buduje allowlistę dla trafień klasy a (sędzia, ławnik, protokolant w roli
 * urzędowej). Nie zapisuje dopasowanych wartości — tylko SHA-256 i uzasadnienie.
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { scanMatches } from './lib/pii-scan.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const FILE = path.join(ROOT, 'docs', 'CHILDREN_SOURCES.json');
const OUT = path.join(ROOT, 'docs', 'CHILDREN_PII_ALLOWLIST.json');
const data = JSON.parse(readFileSync(FILE, 'utf8'));

const MANUAL_ALLOWED = new Set([
  'saos-541994',
  'saos-485685',
  'saos-474700',
  'saos-478532',
  'saos-452633',
  'saos-443738',
  'saos-426314',
  'saos-280839',
  'saos-294289'
]);

function reasonFor(record, type) {
  if (type === 'imię_i_nazwisko' && MANUAL_ALLOWED.has(record.id)) {
    return 'sędzia lub protokolant w roli urzędowej — weryfikacja ręczna';
  }
  return null;
}

const entries = [];
const rejected = [];
for (const [index, record] of data.records.entries()) {
  for (const field of ['quote', 'note', 'publisher', 'caseNumber', 'termLabel']) {
    const text = String(record[field] ?? '');
    for (const match of scanMatches(text)) {
      if (match.type !== 'imię_i_nazwisko' && match.type !== 'adres') continue;
      const reason = reasonFor(record, match.type);
      if (!reason) {
        rejected.push({ index: index + 1, id: record.id, field, type: match.type });
        continue;
      }
      entries.push({
        index: index + 1,
        id: record.id,
        field,
        type: match.type,
        class: 'a',
        reason,
        matchSha256: `sha256:${createHash('sha256').update(match.value).digest('hex')}`
      });
    }
  }
}

if (rejected.length) {
  console.error(`ALLOWLIST: ${rejected.length} trafień poza klasą a — wymagają redakcji:`);
  for (const row of rejected) console.error(`  ${row.index} ${row.id} ${row.field} ${row.type}`);
  process.exit(1);
}

writeFileSync(
  OUT,
  JSON.stringify(
    {
      generatedAt: new Date().toISOString().slice(0, 10),
      note: 'Allowlista klasa a: sędzia, ławnik lub protokolant w roli urzędowej. Zapisujemy tylko SHA-256 dopasowania, bez treści.',
      count: entries.length,
      entries
    },
    null,
    2
  ),
  'utf8'
);
console.log(`ALLOWLIST: ${entries.length} wpisów, ${new Set(entries.map((e) => e.id)).size} rekordów.`);
