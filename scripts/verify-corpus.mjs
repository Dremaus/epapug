#!/usr/bin/env node
/**
 * Kontrola spójności korpusu. Nie zastępuje audytu prawnego.
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const CORPUS = path.join(ROOT, 'public', 'corpus');
const errors = [];
const warnings = [];

if (!existsSync(path.join(CORPUS, 'index.json'))) {
  console.error('Brak public/corpus/index.json. Uruchom: npm run corpus');
  process.exit(1);
}

const index = JSON.parse(readFileSync(path.join(CORPUS, 'index.json'), 'utf8'));
const files = readdirSync(path.join(CORPUS, 'acts')).filter((f) => f.endsWith('.json'));
let total = 0;

for (const meta of index.acts) {
  const file = path.join(CORPUS, 'acts', `${meta.slug}.json`);
  if (!existsSync(file)) {
    errors.push(`Brak pliku aktu: ${meta.slug}`);
    continue;
  }
  const act = JSON.parse(readFileSync(file, 'utf8'));
  total += act.articles.length;
  if (act.articleCount !== act.articles.length) errors.push(`${act.slug}: articleCount != articles.length`);
  if (!act.sourceUrl.includes('api.sejm.gov.pl')) errors.push(`${act.slug}: brak sourceUrl API Sejmu`);
  if (!/^sha256:[a-f0-9]{64}$/.test(act.contentHash)) errors.push(`${act.slug}: zły contentHash`);
  if (!act.validFrom) errors.push(`${act.slug}: brak validFrom`);
  if (act.articles.length < 5) errors.push(`${act.slug}: zbyt mało artykułów (${act.articles.length})`);
  const ids = new Set();
  for (const a of act.articles) {
    if (ids.has(a.id)) errors.push(`${act.slug}: duplikat id ${a.id}`);
    ids.add(a.id);
    if (!a.text || a.text.length < 2) errors.push(`${act.slug}: pusty artykuł ${a.number}`);
    if (a.text.length < 20 && !/uchylon|utracił moc|pominięty/i.test(a.text)) {
      warnings.push(`${act.slug} art. ${a.number}: bardzo krótki tekst (${a.text.length})`);
    }
  }
}

const search = JSON.parse(readFileSync(path.join(CORPUS, 'search.json'), 'utf8'));
if (search.chunks.length !== total) errors.push(`search.json: ${search.chunks.length} chunków != ${total} artykułów`);

if (files.length !== index.acts.length) errors.push(`Liczba plików (${files.length}) != liczba aktów w indeksie (${index.acts.length})`);

console.log(`Akty: ${index.acts.length}, artykuły: ${total}, chunki: ${search.chunks.length}`);
console.log(`Ostrzeżenia: ${warnings.length}`);
for (const w of warnings.slice(0, 10)) console.log(`  ! ${w}`);
if (errors.length) {
  console.error(`Błędy: ${errors.length}`);
  for (const e of errors) console.error(`  x ${e}`);
  process.exit(1);
}
console.log('Korpus spójny na poziomie struktury. To nie jest audyt prawny.');
