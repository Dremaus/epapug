#!/usr/bin/env node
/** Konwersja pakietu dla prawnika (Markdown) na DOCX do wysłania. */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { Document, HeadingLevel, Packer, Paragraph, TextRun } from 'docx';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC = path.join(ROOT, 'docs', 'LEGAL_REVIEW_CHILDREN.md');
const OUT = path.join(ROOT, 'docs', 'LEGAL_REVIEW_CHILDREN.docx');

const lines = readFileSync(SRC, 'utf8').split(/\r?\n/);
const children = [];
for (const line of lines) {
  if (!line.trim()) {
    children.push(new Paragraph({ text: '' }));
    continue;
  }
  if (line.startsWith('# ')) {
    children.push(new Paragraph({ text: line.slice(2), heading: HeadingLevel.HEADING_1 }));
  } else if (line.startsWith('## ')) {
    children.push(new Paragraph({ text: line.slice(3), heading: HeadingLevel.HEADING_2 }));
  } else if (line.startsWith('### ')) {
    children.push(new Paragraph({ text: line.slice(4), heading: HeadingLevel.HEADING_3 }));
  } else if (/^\s*[-*]\s+/.test(line)) {
    children.push(new Paragraph({ text: line.replace(/^\s*[-*]\s+/, ''), bullet: { level: 0 } }));
  } else if (line.startsWith('|')) {
    if (/^\|\s*-+/.test(line)) continue;
    const cells = line.split('|').slice(1, -1).map((c) => c.trim());
    children.push(new Paragraph({ text: cells.join('  |  '), spacing: { after: 60 } }));
  } else if (line === '---') {
    children.push(new Paragraph({ text: '────────────────────────', spacing: { before: 120, after: 120 } }));
  } else {
    children.push(new Paragraph({ children: [new TextRun(line)] }));
  }
}

const doc = new Document({ sections: [{ children }] });
const buffer = await Packer.toBuffer(doc);
writeFileSync(OUT, buffer);
console.log(`LEGAL_REVIEW_DOCX: ${OUT}`);
