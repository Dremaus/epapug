import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

interface ChildSource {
  id: string;
  type: string;
  publisher: string;
  caseNumber: string;
  documentDate: string;
  accessedAt: string;
  url: string;
  apiUrl: string;
  httpStatus: number;
  sha256: string;
  quote: string;
  note: string;
  verified: boolean;
}

const data = JSON.parse(readFileSync('docs/CHILDREN_SOURCES.json', 'utf8')) as {
  verifiedCount: number;
  corpusScan: { scannedArticles: number; matches: number };
  records: ChildSource[];
};

describe('rejestr źródeł — dzieci i niepełnosprawność', () => {
  it('ma co najmniej 1000 zweryfikowanych źródeł', () => {
    expect(data.verifiedCount).toBeGreaterThanOrEqual(1000);
    expect(data.records.length).toBeGreaterThanOrEqual(1000);
    expect(data.records.every((r) => r.verified)).toBe(true);
  });

  it('każdy rekord ma URL, status, hash, cytat i notatkę', () => {
    const bad = data.records.filter(
      (r) =>
        !r.id ||
        !r.url.startsWith('https://') ||
        !r.apiUrl.startsWith('https://') ||
        r.httpStatus !== 200 ||
        !/^[a-f0-9]{64}$/.test(r.sha256) ||
        !r.quote?.trim() ||
        r.quote.length > 300 ||
        !r.note?.trim() ||
        !r.documentDate ||
        !r.publisher
    );
    expect(bad).toEqual([]);
  });

  it('nie ma duplikatów id, hashów ani tej samej sygnatury i sądu', () => {
    const ids = new Set(data.records.map((r) => r.id));
    const hashes = new Set(data.records.map((r) => r.sha256));
    const cases = new Set(data.records.map((r) => `${r.caseNumber}|${r.publisher}`));
    expect(ids.size).toBe(data.records.length);
    expect(hashes.size).toBe(data.records.length);
    expect(cases.size).toBe(data.records.length);
  });

  it('korpus jest policzony osobno, nie jako źródła zewnętrzne', () => {
    expect(data.corpusScan.scannedArticles).toBeGreaterThan(10_000);
    expect(data.corpusScan.matches).toBeGreaterThan(0);
  });
});
