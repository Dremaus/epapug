import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import type { ActRecord, OpenCommentaryActFile, OpenCommentaryIndex } from '../lib/types';

const root = process.cwd();
const index = JSON.parse(
  readFileSync(path.join(root, 'public', 'open-commentary', 'index.json'), 'utf8')
) as OpenCommentaryIndex;
const acts = readdirSync(path.join(root, 'public', 'corpus', 'acts'))
  .filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(readFileSync(path.join(root, 'public', 'corpus', 'acts', f), 'utf8')) as ActRecord);
const bySlug = new Map(acts.map((a) => [a.slug, a]));

function articleKey(art: ActRecord['articles'][number]) {
  return `${art.numberBase}${art.numberSuffix}`;
}

describe('otwarte komentarze (Apache-2.0)', () => {
  it('każdy akt ma plik z komentarzami i metadanymi licencji', () => {
    expect(index.source.license).toBe('Apache-2.0');
    expect(index.source.author).toContain('Říha');
    expect(index.source.url).toContain('open-commentary.com');
    expect(Object.keys(index.acts).sort()).toEqual(
      Object.keys(index.acts).filter((slug) => bySlug.has(slug)).sort()
    );
    expect(Object.keys(index.acts).length).toBeGreaterThan(20);
    expect(Object.keys(index.acts).length).toBeLessThanOrEqual(acts.length);

    for (const slug of Object.keys(index.acts)) {
      const file = JSON.parse(
        readFileSync(path.join(root, 'public', 'open-commentary', `${slug}.json`), 'utf8')
      ) as OpenCommentaryActFile;
      expect(file.slug).toBe(slug);
      expect(file.source.license).toBe('Apache-2.0');
      expect(file.source.repo).toContain('github.com/LexaurinTheDog/');
    }
  });

  it('nie mapuje artykułów spoza korpusu', () => {
    for (const [slug, stats] of Object.entries(index.acts)) {
      const act = bySlug.get(slug);
      expect(act, slug).toBeTruthy();
      const known = new Set(act!.articles.map(articleKey));
      const file = JSON.parse(
        readFileSync(path.join(root, 'public', 'open-commentary', `${slug}.json`), 'utf8')
      ) as OpenCommentaryActFile;
      for (const key of Object.keys(file.articles)) {
        expect(known.has(key), `${slug} art. ${key}`).toBe(true);
      }
      expect(Object.keys(file.articles).length).toBe(stats.withCommentary);
      expect(stats.missingKeys.length).toBe(stats.missing);
      for (const key of stats.missingKeys) {
        expect(file.articles[key], `${slug} art. ${key}`).toBeUndefined();
        expect(known.has(key), `${slug} art. ${key}`).toBe(true);
      }
    }
  });

  it('każdy komentarz ma treść, nagłówek, rozdział i link do źródła', () => {
    for (const slug of Object.keys(index.acts)) {
      const file = JSON.parse(
        readFileSync(path.join(root, 'public', 'open-commentary', `${slug}.json`), 'utf8')
      ) as OpenCommentaryActFile;
      for (const [key, entry] of Object.entries(file.articles)) {
        expect(entry.text.length, `${slug} art. ${key}`).toBeGreaterThan(40);
        expect(entry.heading, `${slug} art. ${key}`).toMatch(/^Art\.\s*\d+/);
        expect(entry.chapter, `${slug} art. ${key}`).toMatch(/\.md$/);
        expect(entry.url, `${slug} art. ${key}`).toMatch(/^https:\/\/github\.com\/LexaurinTheDog\//);
        expect(entry.text).not.toContain('Brzmienie przepisu');
      }
    }
  });

  it('nie zaczyna komentarza od przypisu ani nagłówka strukturalnego', () => {
    for (const slug of Object.keys(index.acts)) {
      const file = JSON.parse(
        readFileSync(path.join(root, 'public', 'open-commentary', `${slug}.json`), 'utf8')
      ) as OpenCommentaryActFile;
      for (const [key, entry] of Object.entries(file.articles)) {
        expect(entry.text, `${slug} art. ${key}`).not.toMatch(
          /^(Odnośnik w tekście jednolitym|Przypis|Źródło:|KSIĘGA|TYTUŁ|DZIAŁ|Rozdział|Oddział)(\s|$)/i
        );
      }
    }
  });

  it('nie myli artykułu 221 z indeksem górnym 22¹', () => {
    const kc = JSON.parse(
      readFileSync(path.join(root, 'public', 'open-commentary', 'kc.json'), 'utf8')
    ) as OpenCommentaryActFile;
    expect(kc.articles['221']).toBeTruthy();
    expect(kc.articles['221'].heading).toMatch(/221/);
    expect(kc.articles['22¹']).toBeUndefined();
  });

  it('pokrycie jest wysokie, ale nie deklaruje 100%', () => {
    expect(index.totals.withCommentary).toBeGreaterThan(index.totals.articles * 0.9);
    expect(index.totals.withCommentary).toBeLessThanOrEqual(index.totals.articles);
    const sum = Object.values(index.acts).reduce((n, a) => n + a.withCommentary, 0);
    expect(index.totals.withCommentary).toBe(sum);
    const indexedArticles = Object.keys(index.acts).reduce((n, slug) => n + (bySlug.get(slug)?.articleCount ?? 0), 0);
    expect(index.totals.articles).toBe(indexedArticles);
  });
});
