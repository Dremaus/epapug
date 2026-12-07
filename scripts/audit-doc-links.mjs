#!/usr/bin/env node
/**
 * Audyt linków w dokumentacji: sprawdza, czy każdy względny link w plikach
 * Markdown wskazuje istniejący plik w repozytorium. Nie sprawdza URL-i
 * zewnętrznych ani kotwic w nagłówkach.
 */
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const raw = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '*.md'], { cwd: ROOT, encoding: 'utf8' });
const files = [...new Set(raw.trim().split('\n').filter(Boolean))];
const broken = [];

for (const file of files) {
  const text = readFileSync(path.join(ROOT, file), 'utf8');
  const lines = text.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const re = /\[[^\]]*\]\(([^)]+)\)/g;
    for (const match of lines[i].matchAll(re)) {
      let target = match[1].trim();
      if (!target) continue;
      if (/^(https?:|mailto:|tel:|data:|#)/i.test(target)) continue;
      target = target.split('#')[0].replace(/^<|>$/g, '').trim();
      if (!target) continue;
      let decoded = target;
      try {
        decoded = decodeURIComponent(target);
      } catch {
        // Zostaw surowy link; brak pliku i tak zostanie zgłoszony.
      }
      const resolved = decoded.startsWith('/')
        ? path.join(ROOT, decoded)
        : path.resolve(path.dirname(path.join(ROOT, file)), decoded);
      if (!existsSync(resolved)) broken.push({ file, line: i + 1, target });
    }
  }
}

if (broken.length) {
  console.error(`DOC_LINKS: ${broken.length} martwych linków w ${files.length} plikach Markdown.`);
  for (const item of broken) console.error(`  ${item.file}:${item.line} → ${item.target}`);
  process.exit(1);
}

console.log(`DOC_LINKS: ${files.length} plików Markdown, 0 martwych linków względnych.`);
