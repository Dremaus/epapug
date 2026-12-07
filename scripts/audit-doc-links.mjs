#!/usr/bin/env node
/**
 * Audyt linków w dokumentacji: sprawdza, czy każdy względny link w plikach
 * Markdown wskazuje istniejący plik w repozytorium. Nie sprawdza URL-i
 * zewnętrznych ani kotwic w nagłówkach.
 */
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

export function findBrokenLinks(root, files) {
  const broken = [];

  for (const file of files) {
    let text;
    try {
      text = readFileSync(path.join(root, file), 'utf8');
    } catch {
      broken.push({ file, line: 0, target: '<missing file>' });
      continue;
    }
    const lines = text.split('\n');
    let inFence = false;
    for (let i = 0; i < lines.length; i++) {
      if (/^\s*(```|~~~)/.test(lines[i])) {
        inFence = !inFence;
        continue;
      }
      if (inFence) continue;
      const re = /\[[^\]]*\]\(([^)]+)\)/g;
      for (const match of lines[i].matchAll(re)) {
        let target = match[1].trim();
        if (!target) continue;
        if (/^(https?:|mailto:|tel:|data:|#)/i.test(target)) continue;
        target = target.replace(/\s+("[^"]*"|'[^']*')\s*$/, '').replace(/^<|>$/g, '').trim();
        target = target.split('#')[0].trim();
        if (!target) continue;
        let decoded = target;
        try {
          decoded = decodeURIComponent(target);
        } catch {
          // Zostaw surowy link; brak pliku i tak zostanie zgłoszony.
        }
        const resolved = decoded.startsWith('/')
          ? path.join(root, decoded)
          : path.resolve(path.dirname(path.join(root, file)), decoded);
        if (!existsSync(resolved)) broken.push({ file, line: i + 1, target });
      }
    }
  }

  return broken;
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.dirname, 'audit-doc-links.mjs');

if (isCli) {
  const ROOT = path.resolve(import.meta.dirname, '..');
  const raw = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard', '*.md'], { cwd: ROOT, encoding: 'utf8' });
  const files = [...new Set(raw.split('\0').filter(Boolean))];
  const broken = findBrokenLinks(ROOT, files);

  if (broken.length) {
    console.error(`DOC_LINKS: ${broken.length} martwych linków w ${files.length} plikach Markdown.`);
    for (const item of broken) console.error(`  ${item.file}:${item.line} → ${item.target}`);
    process.exit(1);
  }

  console.log(`DOC_LINKS: ${files.length} plików Markdown, 0 martwych linków względnych.`);
}
