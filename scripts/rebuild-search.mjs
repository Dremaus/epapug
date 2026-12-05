#!/usr/bin/env node
/**
 * Odbudowuje search.json bez pola tokens (nieużywane przez wyszukiwarkę).
 * Zmniejsza transfer bez zmiany wyników.
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const CORPUS = path.join(ROOT, 'public', 'corpus');
const index = JSON.parse(readFileSync(path.join(CORPUS, 'index.json'), 'utf8'));
const chunks = [];
for (const rec of index.acts) {
  const act = JSON.parse(readFileSync(path.join(CORPUS, 'acts', `${rec.slug}.json`), 'utf8'));
  for (const a of act.articles) {
    chunks.push({ id: a.id, act: rec.slug, actShort: rec.shortTitle, art: a.number, path: a.path, text: a.text });
  }
}
const out = { generatedAt: new Date().toISOString(), chunks };
const file = path.join(CORPUS, 'search.json');
writeFileSync(file, JSON.stringify(out), 'utf8');
console.log(`search.json: ${chunks.length} chunków, ${(JSON.stringify(out).length / 1024 / 1024).toFixed(2)} MB`);
