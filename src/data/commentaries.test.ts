import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import type { ActRecord, CommentariesFile } from '../lib/types';

const root = process.cwd();
const data = JSON.parse(readFileSync(path.join(root, 'public', 'commentaries.json'), 'utf8')) as CommentariesFile;
const actsDir = path.join(root, 'public', 'corpus', 'acts');
const acts = readdirSync(actsDir)
  .filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(readFileSync(path.join(actsDir, f), 'utf8')) as ActRecord);

const bySlug = new Map(acts.map((a) => [a.slug, a]));
const totalArticles = acts.reduce((n, a) => n + a.articleCount, 0);

function articleKey(art: ActRecord['articles'][number]) {
  return `${art.numberBase}${art.numberSuffix}`;
}

describe('rejestr komentarzy', () => {
  it('nie mapuje artykułów, których nie ma w korpusie', () => {
    for (const [slug, rows] of Object.entries(data.byAct)) {
      const act = bySlug.get(slug);
      expect(act, `akt ${slug}`).toBeTruthy();
      const known = new Set(act!.articles.map(articleKey));
      for (const key of Object.keys(rows)) {
        expect(known.has(key), `${slug} art. ${key}`).toBe(true);
      }
    }
  });

  it('każdy wpis ma źródło, cytat, link i ograniczenia', () => {
    for (const [slug, rows] of Object.entries(data.byAct)) {
      for (const [key, entry] of Object.entries(rows)) {
        expect(entry.sources.length, `${slug} art. ${key}`).toBeGreaterThan(0);
        expect(entry.number).toBe(key);
        const ids = new Set<string>();
        for (const source of entry.sources) {
          expect(source.id, `${slug} art. ${key}`).toBeTruthy();
          expect(ids.has(source.id), `duplikat ${source.id} w ${slug} art. ${key}`).toBe(false);
          ids.add(source.id);
          expect(source.title.length, `${source.id}`).toBeGreaterThan(2);
          expect(source.url, `${source.id}`).toMatch(/^https?:\/\//);
          expect(source.quote.length, `${source.id}`).toBeGreaterThan(10);
          expect(source.limitations.length, `${source.id}`).toBeGreaterThan(5);
          expect(['expert', 'official', 'case_law', 'pointer']).toContain(source.tier);
          expect(['single', 'list', 'range']).toContain(source.scope);
        }
      }
    }
  });

  it('status i pole „specific” wynikają ze źródeł', () => {
    for (const [slug, rows] of Object.entries(data.byAct)) {
      for (const [key, entry] of Object.entries(rows)) {
        const specific = entry.sources.filter((s) => s.scope !== 'range');
        expect(entry.specific, `${slug} art. ${key}`).toBe(specific.length > 0);
        const expected = specific.some((s) => s.tier === 'expert')
          ? 'expert'
          : specific.some((s) => s.tier === 'official')
            ? 'official'
            : specific.some((s) => s.tier === 'case_law')
              ? 'case_law'
              : 'pointer';
        expect(entry.status, `${slug} art. ${key}`).toBe(expected);
      }
    }
  });

  it('statystyki zgadzają się z danymi', () => {
    expect(data.stats.totalArticles).toBe(totalArticles);
    expect(data.stats.acts).toBe(acts.length);
    expect(Object.keys(data.actStats).sort()).toEqual(acts.map((a) => a.slug).sort());

    let any = 0;
    let specific = 0;
    let expert = 0;
    let official = 0;
    let caseLaw = 0;
    let pointerOnly = 0;

    for (const rows of Object.values(data.byAct)) {
      for (const entry of Object.values(rows)) {
        any++;
        if (entry.specific) specific++;
        if (entry.status === 'expert') expert++;
        if (entry.status === 'official') official++;
        if (entry.status === 'case_law') caseLaw++;
        if (entry.status === 'pointer') pointerOnly++;
      }
    }

    expect(data.stats.articlesWithAnySource).toBe(any);
    expect(data.stats.articlesWithSpecificSource).toBe(specific);
    expect(data.stats.articlesWithExpertCommentary).toBe(expert);
    expect(data.stats.articlesWithOfficialExplanation).toBe(official);
    expect(data.stats.articlesWithCaseLaw).toBe(caseLaw);
    expect(data.stats.articlesWithPointerOnly).toBe(pointerOnly);
    expect(data.stats.actsWithAnySource).toBe(
      Object.values(data.actStats).filter((row) => row.withAny > 0).length
    );
  });

  it('nie deklaruje pokrycia 100%', () => {
    expect(data.stats.articlesWithSpecificSource).toBeLessThan(data.stats.totalArticles);
    expect(data.stats.articlesWithExpertCommentary).toBeLessThan(data.stats.totalArticles);
  });
});
