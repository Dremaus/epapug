#!/usr/bin/env node
/**
 * Redakcja danych osobowych w rejestrze SAOS.
 *
 * Redagujemy wyłącznie trafienia zaklasyfikowane ręcznie jako klasa b.
 * Skrypt nie wypisuje dopasowanych wartości.
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { scanMatches } from './lib/pii-scan.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const FILE = path.join(ROOT, 'docs', 'CHILDREN_SOURCES.json');
const data = JSON.parse(readFileSync(FILE, 'utf8'));

const REDACTIONS = [
  {
    id: 'saos-357629',
    field: 'quote',
    // Prokurator w roli urzędowej nie jest w klasie a z polecenia właściciela;
    // redagujemy imię i nazwisko, zostawiając funkcję.
    context: /prokurator/i,
    placeholder: '[osoba]',
    type: 'imię_i_nazwisko'
  }
];

const summary = [];
for (const plan of REDACTIONS) {
  const record = data.records.find((r) => r.id === plan.id);
  if (!record) throw new Error(`Brak rekordu ${plan.id}`);
  const text = String(record[plan.field] ?? '');
  const matches = scanMatches(text).filter((m) => m.type === plan.type);
  const targets = matches.filter((m) => plan.context.test(text.slice(Math.max(0, m.start - 90), m.start)));
  if (targets.length === 0) {
    if (!text.includes(plan.placeholder)) throw new Error(`Brak trafienia do redakcji w ${plan.id}`);
    summary.push({ id: plan.id, field: plan.field, redacted: 0, already: true });
    continue;
  }
  let next = text;
  for (const match of targets.sort((a, b) => b.start - a.start)) {
    next = next.slice(0, match.start) + plan.placeholder + next.slice(match.end);
  }
  record[plan.field] = next;
  record.redacted = true;
  record.redactedTypes = [...new Set([...(record.redactedTypes ?? []), plan.type])];
  record.quoteSha256 = `sha256:${createHash('sha256').update(next).digest('hex')}`;
  summary.push({ id: plan.id, field: plan.field, redacted: targets.length, already: false });
}

writeFileSync(FILE, JSON.stringify(data, null, 2), 'utf8');
for (const row of summary) {
  console.log(`REDACT: ${row.id} ${row.field} redacted=${row.redacted}${row.already ? ' (już zredagowane)' : ''}`);
}
