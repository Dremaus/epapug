import { describe, expect, it } from 'vitest';
import { VersusClient, VersusHttpError } from '../src/versus-client.js';

function jsonResponse(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', ...headers },
  });
}

describe('VersusClient - web ask', () => {
  it('wysyła question, Bearer i redirect:error', async () => {
    let seenUrl = '';
    let seenInit: RequestInit | undefined;
    const client = new VersusClient({
      baseUrl: 'https://versus.example/',
      token: 'web-token',
      fetchImpl: (async (url: string | URL | Request, init?: RequestInit) => {
        seenUrl = String(url);
        seenInit = init;
        return jsonResponse({
          outcome: 'ok',
          stateDate: '2026-09-02',
          answer: 'Odpowiedź [1].',
          citations: [{ actSlug: 'kpa', article: '1', stateDate: '2026-09-02', fragment: 'x' }],
          candidates: [],
        });
      }) as typeof fetch,
    });
    await client.askWeb({ question: 'Popraw strukturę tekstu' });
    expect(seenUrl).toBe('https://versus.example/v1/web/ask');
    expect(seenInit?.method).toBe('POST');
    expect(seenInit?.redirect).toBe('error');
    const headers = seenInit?.headers as Record<string, string>;
    expect(headers.authorization).toBe('Bearer web-token');
    expect(JSON.parse(String(seenInit?.body))).toEqual({
      question: 'Popraw strukturę tekstu',
      stream: false,
    });
  });

  it('429 zachowuje Retry-After', async () => {
    const client = new VersusClient({
      baseUrl: 'https://versus.example',
      fetchImpl: (async () => jsonResponse({}, 429, { 'retry-after': '9' })) as typeof fetch,
    });
    await expect(client.askWeb({ question: 'x' })).rejects.toMatchObject({
      status: 429,
      retryAfter: '9',
    });
  });

  it('timeout odczytu ciała to VersusHttpError 504', async () => {
    const client = new VersusClient({
      baseUrl: 'https://versus.example',
      timeoutMs: 20,
      fetchImpl: (async () => ({
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: () => new Promise(() => undefined),
      })) as unknown as typeof fetch,
    });
    await expect(client.askWeb({ question: 'x' })).rejects.toBeInstanceOf(VersusHttpError);
  });

  it('webHealth nie wysyła tokenu i sprawdza service=web', async () => {
    let seenInit: RequestInit | undefined;
    const client = new VersusClient({
      baseUrl: 'https://versus.example',
      token: 'web-token',
      fetchImpl: (async (_url: string | URL | Request, init?: RequestInit) => {
        seenInit = init;
        return jsonResponse({ status: 'ok', service: 'web' });
      }) as typeof fetch,
    });
    await expect(client.webHealth()).resolves.toEqual({ status: 'ok' });
    expect(seenInit?.method).toBe('GET');
    expect(seenInit?.headers).toBeUndefined();
  });
});
