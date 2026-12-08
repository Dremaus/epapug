import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import type { AudioSegment, CdrRecord, ContentSource } from './contracts';

export * from './contracts';

const FIX = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'fixtures');

/** Parser CSV bez zależności dla prostego formatu CDR (bez cudzysłowów/escape). */
export function parseCdrCsv(csv: string): CdrRecord[] {
  const lines = csv.trim().split(/\r?\n/);
  const header = lines[0].split(',');
  const idx = (k: string) => {
    const i = header.indexOf(k);
    if (i < 0) throw new Error(`CDR CSV: brak kolumny ${k}`);
    return i;
  };
  const [iId, iOp, iAni, iStart, iDur, iCharged, iCur] = [
    'cdrId', 'operatorCallId', 'ani', 'startedAt', 'durationSec', 'chargedMinor', 'currency',
  ].map(idx);
  return lines.slice(1).filter(Boolean).map((line) => {
    const c = line.split(',');
    return {
      cdrId: c[iId],
      operatorCallId: c[iOp],
      ani: c[iAni],
      startedAt: c[iStart],
      durationSec: Number(c[iDur]),
      chargedMinor: Number(c[iCharged]),
      currency: c[iCur] as 'PLN',
    };
  });
}

export function loadSampleCdr(): CdrRecord[] {
  return parseCdrCsv(readFileSync(path.join(FIX, 'cdr-sample.csv'), 'utf8'));
}

interface ContentFixture {
  actCodes: Record<string, { actSlug: string; actShort: string }>;
  segments: Record<string, AudioSegment>;
}

export function loadContentFixture(): ContentFixture {
  return JSON.parse(readFileSync(path.join(FIX, 'content-fixture.json'), 'utf8')) as ContentFixture;
}

/** Adapter ContentSource oparty o fixture (hermetyczny). Prod: adapter public/corpus. */
export function fixtureContentSource(): ContentSource {
  const fx = loadContentFixture();
  return {
    resolveAct(numericCode) {
      return fx.actCodes[numericCode] ?? null;
    },
    getSegment(actSlug, article) {
      return fx.segments[`${actSlug}:${article}`] ?? null;
    },
    getArticleText(actSlug, article) {
      return fx.segments[`${actSlug}:${article}`]?.text ?? null;
    },
    getArticleStateDate(actSlug, article) {
      return fx.segments[`${actSlug}:${article}`]?.stateDate ?? null;
    },
    getActLabel(actSlug) {
      const found = Object.values(fx.actCodes).find((a) => a.actSlug === actSlug);
      return found?.actShort ?? null;
    },
  };
}
