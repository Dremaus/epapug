import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { TEMPLATES } from './templates';
import { GUIDES } from './guides';
import { COLLECTIONS } from './collections';
import { redirectTarget } from './template-redirects';

const ROOT = process.cwd();

function walk(dir: string, exts: string[]): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) return walk(p, exts);
    return exts.some((e) => name.endsWith(e)) && !name.includes('.test.') ? [p] : [];
  });
}

const sources = walk(path.join(ROOT, 'src'), ['.ts', '.tsx']).map((f) => ({ f, text: readFileSync(f, 'utf8') }));
const templateIds = new Set(TEMPLATES.map((t) => t.id));
const guideIds = new Set(GUIDES.map((g) => g.id));
const collectionIds = new Set(COLLECTIONS.map((c) => c.id));
const ROUTES = new Set(['/', '/szukaj', '/akty', '/procedury', '/sprawy-karne', '/pokrycie', '/komentarze', '/terminy', '/wzory', '/katalog-pism', '/zrodla', '/sprawy', '/o-aplikacji', '/prywatnosc', '/regulamin']);

describe('sesja 4 — brak martwych linków', () => {
  it('statyczne linki do wzorów, procedur i kolekcji w kodzie wskazują istniejące elementy', () => {
    const dead: string[] = [];
    for (const { f, text } of sources) {
      for (const m of text.matchAll(/['"`](\/(wzory|procedury|kolekcje)\/([a-z0-9-]+))['"`]/g)) {
        const [, href, kind, id] = m;
        const ok = kind === 'wzory' ? templateIds.has(id) || Boolean(redirectTarget(id)) : kind === 'procedury' ? guideIds.has(id) : collectionIds.has(id);
        if (!ok) dead.push(`${path.relative(ROOT, f)}: ${href}`);
      }
      for (const m of text.matchAll(/templateId: '([a-z0-9-]+)'/g)) if (!templateIds.has(m[1])) dead.push(`${path.relative(ROOT, f)}: templateId ${m[1]}`);
    }
    expect(dead).toEqual([]);
  });

  it('statyczne trasy w NavLink/Link istnieją w routerze', () => {
    const dead: string[] = [];
    for (const { f, text } of sources) {
      for (const m of text.matchAll(/\bto="(\/[a-z0-9/-]*)"/g)) {
        const href = m[1];
        const ok = ROUTES.has(href) || /^\/(wzory|procedury|kolekcje|akty)\/[a-z0-9-]+$/.test(href);
        if (!ok) dead.push(`${path.relative(ROOT, f)}: ${href}`);
      }
    }
    expect(dead).toEqual([]);
  });

  it('względne linki w README i docs/*.md prowadzą do istniejących plików', () => {
    const files = [path.join(ROOT, 'README.md'), ...readdirSync(path.join(ROOT, 'docs')).filter((n) => n.endsWith('.md')).map((n) => path.join(ROOT, 'docs', n))];
    const dead: string[] = [];
    for (const file of files) {
      const text = readFileSync(file, 'utf8');
      for (const m of text.matchAll(/\]\(([^)\s#]+)(#[^)]*)?\)/g)) {
        const target = m[1];
        if (/^(https?:|mailto:|tel:)/.test(target)) continue;
        if (!existsSync(path.resolve(path.dirname(file), target))) dead.push(`${path.relative(ROOT, file)} → ${target}`);
      }
    }
    expect(dead).toEqual([]);
  });
});
