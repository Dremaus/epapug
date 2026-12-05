import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { GUIDES } from './guides';
import { TEMPLATES } from './templates';
import type { ActRecord, Citation } from '../lib/types';

const actsDir = path.resolve(process.cwd(), 'public', 'corpus', 'acts');
const actFiles = existsSync(actsDir) ? readdirSync(actsDir).filter((f) => f.endsWith('.json')) : [];
const acts: ActRecord[] = actFiles.map((f) => JSON.parse(readFileSync(path.join(actsDir, f), 'utf8')) as ActRecord);
const bySlug = new Map(acts.map((a) => [a.slug, a]));

function hasArticle(actSlug: string, article: string): boolean {
  const act = bySlug.get(actSlug);
  if (!act) return false;
  const m = /(\d+)\s*([a-z]*)/i.exec(article);
  if (!m) return false;
  const base = Number(m[1]);
  const suffix = (m[2] ?? '').toLowerCase();
  return act.articles.some((a) => a.numberBase === base && a.numberSuffix === suffix);
}

function checkCitation(c: Citation): string | null {
  if (!c.actSlug) {
    return c.sourceUrl ? null : `Brak actSlug i sourceUrl dla ${c.actShort} art. ${c.article}`;
  }
  if (!bySlug.has(c.actSlug)) return `Nieznany akt ${c.actSlug}`;
  if (!hasArticle(c.actSlug, c.article)) return `Brak artykułu ${c.article} w ${c.actSlug}`;
  return null;
}

describe('spójność korpusu', () => {
  it('korpus zawiera akty i artykuły', () => {
    expect(acts.length).toBeGreaterThanOrEqual(1);
    for (const act of acts) {
      expect(act.articleCount).toBe(act.articles.length);
      expect(act.articles.length).toBeGreaterThan(4);
      expect(act.sourceUrl).toContain('api.sejm.gov.pl');
      expect(act.contentHash).toMatch(/^sha256:[a-f0-9]{64}$/);
      expect(act.validFrom).toMatch(/^\d{4}-\d{2}-\d{2}/);
    }
  });

  it('każdy akt ma unikalne identyfikatory artykułów', () => {
    for (const act of acts) {
      const ids = new Set(act.articles.map((a) => a.id));
      expect(ids.size).toBe(act.articles.length);
    }
  });

  it('KRO 5–40 są osobnymi artykułami, a nie tekstem wchłoniętym przez art. 41', () => {
    const kro = bySlug.get('kro');
    expect(kro).toBeTruthy();
    for (const n of [5, 6, 40, 41]) {
      expect(kro?.articles.some((a) => a.numberBase === n), `KRO art. ${n}`).toBe(true);
    }
    const art41 = kro?.articles.find((a) => a.numberBase === 41);
    expect(art41?.text ?? '').not.toContain('Kierownik urzędu stanu cywilnego');
  });

  it('każdy przewodnik ma komplet pól i istniejące cytaty', () => {
    for (const guide of GUIDES) {
      expect(guide.title.length).toBeGreaterThan(5);
      expect(guide.citations.length).toBeGreaterThan(0);
      expect(guide.steps.length).toBeGreaterThanOrEqual(3);
      expect(guide.risks.length).toBeGreaterThan(0);
      expect(guide.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      for (const c of guide.citations) {
        const err = checkCitation(c);
        expect(err, `${guide.id}: ${err}`).toBeNull();
      }
      for (const step of guide.steps) {
        if (step.citation) {
          const err = checkCitation(step.citation);
          expect(err, `${guide.id} / ${step.title}: ${err}`).toBeNull();
        }
      }
    }
  });

  it('każdy wzór ma podstawę prawną istniejącą w korpusie', () => {
    for (const template of TEMPLATES) {
      expect(template.fields.length).toBeGreaterThan(3);
      expect(template.checklist.length).toBeGreaterThan(0);
      expect(template.sourceUrl).toMatch(/^https:\/\//);
      expect(template.license.length).toBeGreaterThan(10);
      for (const c of template.legalBasis) {
        const err = checkCitation(c);
        expect(err, `${template.id}: ${err}`).toBeNull();
      }
    }
  });

  it('generator wzoru nie zawiera undefined', () => {
    for (const template of TEMPLATES) {
      const text = template.body({});
      expect(text).not.toContain('undefined');
      expect(text).toContain('[uzupełnij:');
      expect(text.length).toBeGreaterThan(200);
    }
  });
});
