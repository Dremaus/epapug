#!/usr/bin/env node
/** Generuje public/sitemap.xml z tras rdzeniowych i aktów korpusu. */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const BASE = 'https://epapug.dremauslab.pl';
const index = JSON.parse(readFileSync(path.join(ROOT, 'public', 'corpus', 'index.json'), 'utf8'));
const lastmod = String(index.generatedAt ?? new Date().toISOString()).slice(0, 10);

const routes = [
  '/',
  '/szukaj',
  '/akty',
  '/procedury',
  '/katalog-pism',
  '/sprawy-karne',
  '/kolekcje/rodzina',
  '/kolekcje/sprawy-karne',
  '/terminy',
  '/zrodla',
  '/pokrycie',
  '/komentarze',
  '/o-aplikacji',
  '/prywatnosc',
  '/regulamin',
  ...index.acts.map((act) => `/akty/${act.slug}`)
];

const uniq = [...new Set(routes)].sort((a, b) => a.localeCompare(b, 'pl'));
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniq.map((route) => `  <url><loc>${BASE}${route === '/' ? '/' : route}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n')}
</urlset>
`;
writeFileSync(path.join(ROOT, 'public', 'sitemap.xml'), xml, 'utf8');
console.log(`SITEMAP: ${uniq.length} tras, ${lastmod}`);
