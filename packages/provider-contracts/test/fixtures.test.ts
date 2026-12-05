import { describe, it, expect } from 'vitest';
import { parseCdrCsv, loadSampleCdr, fixtureContentSource } from '@contracts';

describe('fixtures', () => {
  it('parsuje CDR CSV', () => {
    const rows = parseCdrCsv('cdrId,operatorCallId,ani,startedAt,durationSec,chargedMinor,currency\nX,OP,48,2026-12-04T09:00:00Z,10,50,PLN');
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ cdrId: 'X', durationSec: 10, chargedMinor: 50, currency: 'PLN' });
  });

  it('wczytuje próbkę CDR (4 rekordy)', () => {
    expect(loadSampleCdr()).toHaveLength(4);
  });

  it('ContentSource z fixture: mapuje kody aktów i segmenty', () => {
    const cs = fixtureContentSource();
    expect(cs.resolveAct('60')).toEqual({ actSlug: 'kkw', actShort: 'Kodeks karny wykonawczy' });
    expect(cs.resolveAct('99')).toBeNull();
    expect(cs.getSegment('konstytucja', '42')?.free).toBe(true);
    expect(cs.getSegment('kkw', '105')?.reviewStatus).toBe('nieprzejrzany');
  });
});
