import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { VERSUS_BOOTH_PATH } from '@contracts';
import { VersusClient } from '../src/versus-client';

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
}

describe('VersusClient — POST /v1/booth/lookup', () => {
  type FetchInit = NonNullable<Parameters<typeof fetch>[1]>;

  it('wysyła pola kontraktu, Bearer i HMAC bez menuState/answerText', async () => {
    let seenUrl = '';
    let seenInit: FetchInit | undefined;
    const client = new VersusClient({
      baseUrl: 'http://versus:8088/',
      token: 'booth-token',
      hmacSecret: 'secret',
      now: () => 1_760_000_000_000,
      fetchImpl: (async (url: string | URL | Request, init?: FetchInit) => {
        seenUrl = String(url);
        seenInit = init;
        return jsonResponse({ callId: 'c1', outcome: 'refused', reason: 'no_source', message: 'x', candidates: [] });
      }) as typeof fetch,
    });

    await client.resolve({ callId: 'c1', transcript: 'pytanie', language: 'pl', audioFormat: 'wav' });

    expect(seenUrl).toBe(`http://versus:8088${VERSUS_BOOTH_PATH}`);
    const headers = seenInit?.headers as Record<string, string>;
    expect(headers.authorization).toBe('Bearer booth-token');
    const body = String(seenInit?.body);
    expect(JSON.parse(body)).toEqual({ callId: 'c1', transcript: 'pytanie', language: 'pl', audioFormat: 'wav' });
    expect(body).not.toContain('menuState');
    const timestamp = headers['x-versus-timestamp'];
    expect(timestamp).toBe('1760000000');
    expect(headers['x-versus-signature']).toBe(
      createHmac('sha256', 'secret').update(`${timestamp}.${body}`).digest('hex')
    );
  });

  it('odrzuca żądanie bez transkryptu i bez audio', async () => {
    let called = false;
    const client = new VersusClient({
      baseUrl: 'http://versus:8088',
      fetchImpl: (async () => {
        called = true;
        return jsonResponse({});
      }) as typeof fetch,
    });
    await expect(client.resolve({ callId: 'c1' })).rejects.toThrow(/transcript/);
    expect(called).toBe(false);
  });
});
