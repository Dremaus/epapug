import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { TEMPLATES } from './templates';
import type { ActRecord, LetterTemplate } from '../lib/types';
import { BATCH6_KPK } from './templates/batch6-kpk';
import { BATCH6_KPC } from './templates/batch6-kpc';
import { BATCH6_KPA } from './templates/batch6-kpa';
import { BATCH6_KC } from './templates/batch6-kc';
import { BATCH6_KP } from './templates/batch6-kp';
import { BATCH6_TAX } from './templates/batch6-tax';
import { BATCH6_KRO } from './templates/batch6-kro';
import { BATCH6_BUSINESS } from './templates/batch6-business';
import { BATCH6_CRIMINAL } from './templates/batch6-criminal';
import { BATCH6_PUBLIC } from './templates/batch6-public';

const BATCH = '2026-12-05-s6';
const BATCH6: LetterTemplate[] = [
  ...BATCH6_KPK,
  ...BATCH6_KPC,
  ...BATCH6_KPA,
  ...BATCH6_KC,
  ...BATCH6_KP,
  ...BATCH6_TAX,
  ...BATCH6_KRO,
  ...BATCH6_BUSINESS,
  ...BATCH6_CRIMINAL,
  ...BATCH6_PUBLIC
];

const corpusDir = path.resolve(process.cwd(), 'public', 'corpus', 'acts');
const actCache = new Map<string, ActRecord>();
function act(slug: string): ActRecord | undefined {
  if (!actCache.has(slug)) {
    try {
      actCache.set(slug, JSON.parse(readFileSync(path.join(corpusDir, `${slug}.json`), 'utf8')) as ActRecord);
    } catch {
      return undefined;
    }
  }
  return actCache.get(slug);
}

function hasArticle(slug: string, article: string): boolean {
  const record = act(slug);
  if (!record) return false;
  const m = /^(\d+)\s*([a-z]*)$/i.exec(article.trim());
  if (!m) return false;
  return record.articles.some((a) => a.numberBase === Number(m[1]) && a.numberSuffix === m[2].toLowerCase());
}

describe('partia 6 — wzory z korpusu', () => {
  it('ma co najmniej 100 wzorów i wszystkie są oznaczone partią 6', () => {
    expect(BATCH6.length).toBeGreaterThanOrEqual(100);
    for (const t of BATCH6) expect(t.addedIn, t.id).toBe(BATCH);
  });

  it('identyfikatory i tytuły są unikalne w całym katalogu', () => {
    const ids = TEMPLATES.map((t) => t.id);
    expect(new Set(ids).size, 'id').toBe(ids.length);
    const titles = TEMPLATES.map((t) => t.title.trim().toLowerCase());
    expect(new Set(titles).size, 'title').toBe(titles.length);
  });

  it('każda podstawa prawna istnieje w korpusie', () => {
    for (const t of BATCH6) {
      expect(t.legalBasis.length, `${t.id} legalBasis`).toBeGreaterThan(0);
      for (const c of t.legalBasis) {
        expect(c.article, `${t.id} article`).not.toMatch(/[¹²³⁴⁵⁶⁷⁸⁹]|\^/);
        if (!c.actSlug) {
          expect(c.sourceUrl, `${t.id} bez actSlug i sourceUrl`).toBeTruthy();
          continue;
        }
        expect(hasArticle(c.actSlug, c.article), `${t.id}: ${c.actSlug} art. ${c.article}`).toBe(true);
      }
    }
  });

  it('jakość: 6–12 pól, checklista, załącznik, termin i treść', () => {
    for (const t of BATCH6) {
      expect(t.fields.length, `${t.id} fields`).toBeGreaterThanOrEqual(6);
      expect(t.fields.length, `${t.id} fields`).toBeLessThanOrEqual(12);
      expect(t.checklist.length, `${t.id} checklist`).toBeGreaterThanOrEqual(4);
      expect(t.attachments.length, `${t.id} attachments`).toBeGreaterThanOrEqual(1);
      expect(t.deadline, `${t.id} deadline`).toMatch(/art\.|sprawdź|brak/i);
      expect(t.sourceUrl, `${t.id} sourceUrl`).toMatch(/^https:\/\//);
      expect(t.license.length, `${t.id} license`).toBeGreaterThan(10);
      expect(['standard', 'elevated', 'high']).toContain(t.risk);
      const body = t.body({});
      expect(body, t.id).not.toMatch(/undefined|NaN|\[object Object\]/);
      for (const f of t.fields.filter((x) => x.required)) {
        expect(f.hint.trim().length, `${t.id}.${f.id} hint`).toBeGreaterThan(3);
        const marker = `ZNACZNIK${f.id.toUpperCase()}`;
        expect(t.body({ [f.id]: marker }), `${t.id} nie używa pola ${f.id}`).toContain(marker);
      }
    }
  });

  it('nie podaje kwot w złotych', () => {
    for (const t of BATCH6) {
      const text = [t.deadline, t.description, t.authority, ...t.checklist, t.body({})].join(' ');
      expect(text, t.id).not.toMatch(/\d[\d\s]*(zł|złotych|PLN)/i);
    }
  });

  it('ryzyko rodzinne nie jest zaniżone', () => {
    for (const t of BATCH6.filter((x) => x.category === 'Rodzinne')) {
      expect(t.risk, t.id).toBe('high');
    }
  });
});
