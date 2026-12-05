import { describe, it, expect } from 'vitest';
import { loadSampleCdr } from '@contracts';
import { FileCdrProvider } from '../src/adapters/file-cdr';
import { RestProvider } from '../src/adapters/rest';

const POOL = new Set(['48600000001', '48600000002']);

describe('FileCdrProvider (legacy, SFTP/CSV)', () => {
  it('odrzuca ANI spoza puli budek zakładu (ZK-T2)', async () => {
    const p = new FileCdrProvider(POOL);
    expect(await p.verifyCall({ facilityId: 'ZK-1', ani: '48600000001', operatorCallId: 'OP-1' })).toEqual({ allowed: true });
    expect(await p.verifyCall({ facilityId: 'ZK-1', ani: '48999999999', operatorCallId: 'OP-2' })).toEqual({ allowed: false, reason: 'ANI_NOT_ALLOWED' });
  });

  it('ingest CDR jest idempotentny po cdrId', async () => {
    const p = new FileCdrProvider(POOL);
    const cdr = loadSampleCdr();
    expect(await p.ingestCdr(cdr)).toEqual({ accepted: 4, duplicates: 0 });
    expect(await p.ingestCdr(cdr)).toEqual({ accepted: 0, duplicates: 4 });
  });
});

describe('RestProvider (HMAC + replay)', () => {
  const now = () => 1_000_000;
  const body = JSON.stringify({ records: [{ cdrId: 'X1', operatorCallId: 'OP-1', ani: '48600000001', startedAt: '2026-12-04T09:00:00Z', durationSec: 10, chargedMinor: 50, currency: 'PLN' }] });

  it('przyjmuje poprawnie podpisany webhook', () => {
    const p = new RestProvider('sekret', POOL, now);
    const h = p.signHeaders(body, 'nonce-1', now());
    // ingestWebhook is async wrapper; verifySignature sync inside
    return p.ingestWebhook(body, h).then((r) => expect(r).toEqual({ accepted: 1, duplicates: 0 }));
  });

  it('odrzuca błędny podpis (UNAUTHENTICATED)', () => {
    const p = new RestProvider('sekret', POOL, now);
    expect(() => p.verifySignature(body, { signature: 'deadbeef', nonce: 'n', tsMs: now() })).toThrow(/UNAUTHENTICATED|podpis/);
  });

  it('odrzuca replay tego samego nonce (ZK-T4)', () => {
    const p = new RestProvider('sekret', POOL, now);
    const h = p.signHeaders(body, 'nonce-2', now());
    p.verifySignature(body, h);
    expect(() => p.verifySignature(body, h)).toThrow(/REPLAY_DETECTED|Nonce/);
  });

  it('odrzuca żądanie poza oknem czasowym', () => {
    const p = new RestProvider('sekret', POOL, now, 1000);
    const h = p.signHeaders(body, 'nonce-3', now() - 5000);
    expect(() => p.verifySignature(body, h)).toThrow(/REPLAY_DETECTED|oknem/);
  });
});
