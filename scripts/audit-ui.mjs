#!/usr/bin/env node
/**
 * Audyt UI/SEO/A11y dla ePapug.
 *
 * Użycie:
 *   node scripts/audit-ui.mjs --base http://127.0.0.1:4173 --out docs/audit/after --screenshots
 *   node scripts/audit-ui.mjs --base https://epapug.dremauslab.pl --out docs/audit/before --screenshots --no-fail
 *
 * Skrypt nie deklaruje zgodności WCAG ani jakości prawnej. To bramka techniczna.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const BASE = arg('--base', process.env.BASE_URL ?? 'http://127.0.0.1:4173').replace(/\/$/, '');
const OUT = arg('--out', 'docs/audit/current');
const SHOTS = args.includes('--screenshots');
const NO_FAIL = args.includes('--no-fail');
const WIDTHS = [320, 360, 375, 414, 768, 1024, 1280];
const PAGES = ['/', '/katalog-pism', '/kolekcje/rodzina', '/wzory/kons-reklamacja-7a', '/prywatnosc', '/regulamin'];
const LAYOUT_PAGES = ['/', '/katalog-pism'];

mkdirSync(OUT, { recursive: true });

async function prepare(page, url) {
  await page.goto(BASE + url, { waitUntil: 'networkidle', timeout: 60_000 });
  const checkbox = page.getByRole('checkbox').first();
  if (await checkbox.isVisible().catch(() => false)) {
    await checkbox.check();
    const button = page.getByRole('button', { name: 'Kontynuuj' });
    if (await button.isVisible().catch(() => false)) {
      await button.click();
      await page.waitForTimeout(150);
    }
  }
}

async function measure(page) {
  return page.evaluate(() => {
    const overflow = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - window.innerWidth;
    const controls = [...document.querySelectorAll('button, input, select, textarea, summary, .btn, [role="button"]')]
      .filter((el) => {
        const style = getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        return style.display !== 'none' && style.visibility !== 'hidden' && (rect.width || rect.height);
      })
      .map((el) => ({ tag: el.tagName, text: (el.textContent ?? '').trim().slice(0, 40), w: Math.round(el.getBoundingClientRect().width), h: Math.round(el.getBoundingClientRect().height) }));
    return {
      overflow,
      overflowing: [...document.querySelectorAll('body *')]
        .map((el) => {
          const rect = el.getBoundingClientRect();
          return { tag: el.tagName, cls: String(el.className ?? '').slice(0, 60), left: Math.round(rect.left), right: Math.round(rect.right), w: Math.round(rect.width) };
        })
        .filter((x) => x.right > window.innerWidth + 1 || x.left < -1)
        .slice(0, 12),
      smallControls: controls.filter((c) => c.w < 44 || c.h < 44),
      h1: document.querySelectorAll('h1').length,
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? null,
      description: document.querySelector('meta[name="description"]')?.getAttribute('content') ?? null,
      hreflang: [...document.querySelectorAll('link[hreflang]')].map((l) => l.getAttribute('hreflang')),
      title: document.title
    };
  });
}

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await context.newPage();
const report = { base: BASE, generatedAt: new Date().toISOString(), layout: [], axe: [], seo: [], links: [], screenshots: [] };

try {
  // 1. Macierz layoutu: 7 szerokości × 2 motywy × 2 rozmiary tekstu.
  for (const url of LAYOUT_PAGES) {
    for (const theme of ['light', 'dark']) {
      await page.emulateMedia({ colorScheme: theme });
      for (const zoom of [100, 200]) {
        for (const width of WIDTHS) {
          await page.setViewportSize({ width, height: 900 });
          await prepare(page, url);
          if (zoom === 200) await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
          const m = await measure(page);
          report.layout.push({ url, theme, zoom, width, ...m });
          if (SHOTS && [320, 768, 1280].includes(width) && zoom === 100) {
            const file = path.join(OUT, `layout-${theme}-${width}-${url.replace(/[^a-z0-9]+/gi, '-') || 'home'}.png`);
            await page.screenshot({ path: file, fullPage: false });
            report.screenshots.push(file.replace(/\\/g, '/'));
          }
        }
      }
    }
  }

  // 2. SEO per strona (jeden przebieg, 1280/light/100%).
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.emulateMedia({ colorScheme: 'light' });
  for (const url of PAGES) {
    await prepare(page, url);
    report.seo.push({ url, ...(await measure(page)) });
  }

  // 3. Axe na dwóch szerokościach × dwóch motywach (systemowy).
  for (const theme of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme: theme });
    for (const width of [320, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      for (const url of PAGES) {
        await prepare(page, url);
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
        report.axe.push({ url, theme, width, violations: results.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length })) });
      }
    }
  }

  // 4. Linki wewnętrzne: status HTTP i finalny URL.
  await page.setViewportSize({ width: 1280, height: 900 });
  await prepare(page, '/');
  const hrefs = await page.locator('a[href^="/"]').evaluateAll((as) => [...new Set(as.map((a) => a.getAttribute('href')))].slice(0, 80));
  for (const href of hrefs) {
    const response = await page.request.get(BASE + href, { maxRedirects: 5 });
    report.links.push({ href, status: response.status(), finalUrl: response.url() });
  }

  // 5. robots/sitemap jako treść, nie sam status 200 (SPA fallback).
  for (const file of ['/robots.txt', '/sitemap.xml']) {
    const response = await page.request.get(BASE + file);
    const body = await response.text();
    report.links.push({ href: file, status: response.status(), contentType: response.headers()['content-type'] ?? '', looksLikeSpa: /<div id="root"|<!doctype html/i.test(body) });
  }
} finally {
  await browser.close();
}

const axeViolations = report.axe.reduce((n, row) => n + row.violations.length, 0);
const overflows = report.layout.filter((row) => row.overflow > 1);
const small = report.layout.reduce((n, row) => n + row.smallControls.length, 0);
const seoIssues = report.seo.filter((row) => row.h1 !== 1 || !row.canonical || !row.description);
const sitemap = report.links.find((l) => l.href === '/sitemap.xml');
const robots = report.links.find((l) => l.href === '/robots.txt');
const summary = {
  axeViolations,
  overflowRows: overflows.length,
  smallControls: small,
  seoIssues: seoIssues.length,
  sitemapLooksLikeSpa: Boolean(sitemap?.looksLikeSpa),
  robotsLooksLikeSpa: Boolean(robots?.looksLikeSpa),
  link404: report.links.filter((l) => l.status === 404).length
};
report.summary = summary;

writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2), 'utf8');
const lines = [
  '# Audyt UI/SEO/A11y — ePapug',
  '',
  `Base: \`${BASE}\``,
  '',
  `- axe violations: **${summary.axeViolations}**`,
  `- wiersze z poziomym overflow: **${summary.overflowRows}**`,
  `- kontrolki < 44 px (wszystkie przebiegi): **${summary.smallControls}**`,
  `- problemy SEO (H1/canonical/description): **${summary.seoIssues}**`,
  `- sitemap wygląda jak SPA fallback: **${summary.sitemapLooksLikeSpa ? 'tak' : 'nie'}**`,
  `- robots wygląda jak SPA fallback: **${summary.robotsLooksLikeSpa ? 'tak' : 'nie'}**`,
  `- linki 404: **${summary.link404}**`,
  '',
  'To bramka techniczna, nie deklaracja WCAG ani przegląd prawny.'
];
writeFileSync(path.join(OUT, 'report.md'), lines.join('\n'), 'utf8');
console.log(JSON.stringify(summary));
if (!NO_FAIL && (axeViolations || overflows.length || seoIssues.length || sitemap?.looksLikeSpa || robots?.looksLikeSpa)) process.exit(1);
