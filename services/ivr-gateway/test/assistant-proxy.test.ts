import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Server } from 'node:http';
import { connect } from 'node:net';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createAssistantServer } from '../../../deploy/fleet/server.js';

const servers: Server[] = [];
const dirs: string[] = [];

afterEach(async () => {
  await Promise.all(servers.splice(0).map((server) => new Promise<void>((resolve) => server.close(() => resolve()))));
  for (const dir of dirs.splice(0)) rmSync(dir, { recursive: true, force: true });
});

function staticDir(): string {
  const dir = mkdtempSync(join(tmpdir(), 'epapug-assistant-'));
  dirs.push(dir);
  writeFileSync(join(dir, 'index.html'), '<!doctype html><html><head><title>ePapug</title></head><body></body></html>');
  return dir;
}

async function listen(server: Server): Promise<string> {
  servers.push(server);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => resolve()));
  const address = server.address();
  if (!address || typeof address === 'string') throw new Error('no addr');
  return `http://127.0.0.1:${address.port}`;
}

const liveEnv = {
  EPAPUG_VERSUS_URL: 'https://versus.example',
  EPAPUG_VERSUS_TOKEN: 'secret-token-value',
};

const answerBody = {
  outcome: 'ok',
  stateDate: '2026-09-02',
  answer: 'Stan prawny: 2026-09-02. To informacja prawna, nie porada. Poprawiona struktura [1].',
  citations: [
    {
      actSlug: 'kpa',
      article: '1',
      stateDate: '2026-09-02',
      fragment: 'Kodeks postępowania administracyjnego normuje',
    },
  ],
  candidates: [],
};

describe('assistant proxy - status i SPA', () => {
  it('bez env: configured false, / nadal 200 text/html, brak sekretów w odpowiedzi', async () => {
    const server = createAssistantServer({ env: {}, staticDir: staticDir() });
    const base = await listen(server);
    const status = await fetch(`${base}/api/assistant/status`);
    expect(status.status).toBe(200);
    expect(await status.json()).toEqual({ configured: false });
    const root = await fetch(`${base}/`);
    expect(root.status).toBe(200);
    expect(root.headers.get('content-type')).toContain('text/html');
    expect(await root.text()).toContain('name="epapug-assistant" content="false"');
  });

  it('z env: configured true, a URL i token nie trafiają do odpowiedzi', async () => {
    const server = createAssistantServer({ env: liveEnv, staticDir: staticDir() });
    const base = await listen(server);
    const response = await fetch(`${base}/api/assistant/status`);
    const raw = await response.text();
    expect(raw).toBe('{"configured":true}');
    expect(raw).not.toContain('versus.example');
    expect(raw).not.toContain('secret-token-value');
    expect(await (await fetch(`${base}/`)).text()).toContain('name="epapug-assistant" content="true"');
  });

  it('brakujący plik z rozszerzeniem daje 404, ścieżka SPA nadal index.html', async () => {
    const server = createAssistantServer({ env: {}, staticDir: staticDir() });
    const base = await listen(server);
    const missing = await fetch(`${base}/assets/nie-ma.js`);
    expect(missing.status).toBe(404);
    expect(missing.headers.get('content-type')).not.toContain('text/html');
    const spa = await fetch(`${base}/kursy/lekcja-1`);
    expect(spa.status).toBe(200);
    expect(spa.headers.get('content-type')).toContain('text/html');
  });
});

function rawRequest(base: string, requestLine: string): Promise<string> {
  const { hostname, port } = new URL(base);
  return new Promise((resolvePromise, reject) => {
    const socket = connect(Number(port), hostname, () => {
      socket.write(`${requestLine}\r\nHost: x\r\nConnection: close\r\n\r\n`);
    });
    let data = '';
    socket.on('data', (chunk) => (data += chunk.toString()));
    socket.on('end', () => resolvePromise(data));
    socket.on('error', reject);
  });
}

describe('assistant proxy - odporność na zniekształcone żądania', () => {
  it('request-target "//[" daje 400 i serwer dalej odpowiada', async () => {
    const server = createAssistantServer({ env: {}, staticDir: staticDir() });
    const base = await listen(server);
    const response = await rawRequest(base, 'GET //[ HTTP/1.1');
    expect(response.split('\r\n')[0]).toContain('400');
    expect((await fetch(`${base}/api/assistant/status`)).status).toBe(200);
  });

  it('zły request-line kończy tylko połączenie', async () => {
    const server = createAssistantServer({ env: {}, staticDir: staticDir() });
    const base = await listen(server);
    expect(await rawRequest(base, 'NIE-HTTP')).toContain('400');
    expect((await fetch(`${base}/`)).status).toBe(200);
  });

  it('za duża odpowiedź Versus jest przerywana i daje 503 bez treści', async () => {
    const huge = JSON.stringify({ answer: 'x'.repeat(200_000), citations: [] });
    const fetchMock = vi.fn(async () => new Response(huge, { status: 200 }));
    const server = createAssistantServer({
      env: liveEnv,
      staticDir: staticDir(),
      fetchImpl: fetchMock as unknown as typeof fetch,
    });
    const base = await listen(server);
    const response = await fetch(`${base}/api/assistant/ask`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ text: 'Tekst' }),
    });
    expect(response.status).toBe(503);
    expect(await response.text()).not.toContain('xxxxxxxx');
  });
});

describe('assistant proxy - ask', () => {
  it('maskuje PII, wysyła redirect:error i zwraca źródła', async () => {
    let seenUrl = '';
    let seenInit: RequestInit | undefined;
    const fetchMock = vi.fn(async (url: string | URL | Request, init?: RequestInit) => {
      seenUrl = String(url);
      seenInit = init;
      return new Response(JSON.stringify(answerBody), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    });
    const server = createAssistantServer({
      env: liveEnv,
      staticDir: staticDir(),
      fetchImpl: fetchMock as unknown as typeof fetch,
    });
    const base = await listen(server);
    const response = await fetch(`${base}/api/assistant/ask`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        text: 'Kontakt jan@example.com, PESEL 44051401359, data 10.12.2026, kwota 1 200,00 zł.',
      }),
    });
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      answer: answerBody.answer,
      sources: [{ label: 'kpa art. 1', href: '/akty/kpa#art-1' }],
    });
    expect(seenUrl).toBe('https://versus.example/v1/web/ask');
    expect(seenInit?.redirect).toBe('error');
    const headers = seenInit?.headers as Record<string, string>;
    expect(headers.authorization).toBe('Bearer secret-token-value');
    const sent = String(seenInit?.body);
    expect(sent).toContain('[e-mail]');
    expect(sent).toContain('[PESEL]');
    expect(sent).toContain('10.12.2026');
    expect(sent).toContain('1 200,00 zł');
    expect(sent).not.toContain('jan@example.com');
    expect(sent).not.toContain('44051401359');
  });

  it('brak cytatów daje "brak źródła"', async () => {
    const fetchMock = vi.fn(async () =>
      new Response(JSON.stringify({ ...answerBody, citations: [] }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      }),
    );
    const server = createAssistantServer({
      env: liveEnv,
      staticDir: staticDir(),
      fetchImpl: fetchMock as unknown as typeof fetch,
    });
    const base = await listen(server);
    const response = await fetch(`${base}/api/assistant/ask`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ text: 'Tekst bez źródła' }),
    });
    expect(await response.json()).toEqual({ answer: 'brak źródła', sources: [] });
  });

  it('429 zachowuje Retry-After i komunikat niedostępności', async () => {
    const fetchMock = vi.fn(async () =>
      new Response('{}', { status: 429, headers: { 'retry-after': '7' } }),
    );
    const server = createAssistantServer({
      env: liveEnv,
      staticDir: staticDir(),
      fetchImpl: fetchMock as unknown as typeof fetch,
    });
    const base = await listen(server);
    const response = await fetch(`${base}/api/assistant/ask`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ text: 'Tekst' }),
    });
    expect(response.status).toBe(429);
    expect(response.headers.get('retry-after')).toBe('7');
    expect(await response.json()).toMatchObject({
      error: 'assistant_unavailable',
      message: 'Asystent chwilowo niedostępny',
    });
  });

  it('5xx daje 503 z komunikatem', async () => {
    const fetchMock = vi.fn(async () => new Response('{}', { status: 500 }));
    const server = createAssistantServer({
      env: liveEnv,
      staticDir: staticDir(),
      fetchImpl: fetchMock as unknown as typeof fetch,
    });
    const base = await listen(server);
    const response = await fetch(`${base}/api/assistant/ask`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ text: 'Tekst' }),
    });
    expect(response.status).toBe(503);
    expect(await response.json()).toMatchObject({ message: 'Asystent chwilowo niedostępny' });
  });

  it('timeout odczytu ciała daje 503', async () => {
    const fetchMock = vi.fn(async () => ({
      ok: true,
      status: 200,
      headers: new Headers({ 'content-type': 'application/json' }),
      json: () => new Promise(() => undefined),
    }));
    const server = createAssistantServer({
      env: liveEnv,
      staticDir: staticDir(),
      fetchImpl: fetchMock as unknown as typeof fetch,
      timeoutMs: 25,
    });
    const base = await listen(server);
    const response = await fetch(`${base}/api/assistant/ask`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ text: 'Tekst' }),
    });
    expect(response.status).toBe(503);
  });

  it('bez EPAPUG_TRUST_PROXY=1 nagłówek X-Forwarded-For jest ignorowany', async () => {
    const server = createAssistantServer({
      env: { ...liveEnv, EPAPUG_VERSUS_DATA_MODE: 'demo', EPAPUG_ASSISTANT_RATE_LIMIT: '1' },
      staticDir: staticDir(),
    });
    const base = await listen(server);
    const ask = (ip: string) =>
      fetch(`${base}/api/assistant/ask`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': ip },
        body: JSON.stringify({ text: 'Tekst' }),
      });
    expect((await ask('203.0.113.1')).status).toBe(200);
    // inny podany adres nie daje nowego limitu: liczy się adres połączenia
    expect((await ask('203.0.113.2')).status).toBe(429);
  });

  it('z EPAPUG_TRUST_PROXY=1 podrobiony lewy wpis XFF nie omija limitu', async () => {
    const server = createAssistantServer({
      env: {
        ...liveEnv,
        EPAPUG_VERSUS_DATA_MODE: 'demo',
        EPAPUG_ASSISTANT_RATE_LIMIT: '1',
        EPAPUG_TRUST_PROXY: '1',
      },
      staticDir: staticDir(),
    });
    const base = await listen(server);
    const ask = (xff: string) =>
      fetch(`${base}/api/assistant/ask`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': xff },
        body: JSON.stringify({ text: 'Tekst' }),
      });
    expect((await ask('198.51.100.1, 203.0.113.9, 172.18.0.2')).status).toBe(200);
    expect((await ask('198.51.100.2, 203.0.113.9, 172.18.0.2')).status).toBe(429);
  });

  it('limit per IP korzysta z zaufanego X-Forwarded-For', async () => {
    const fetchMock = vi.fn(async () =>
      new Response(JSON.stringify({ ...answerBody, citations: [] }), { status: 200 }),
    );
    const server = createAssistantServer({
      env: {
        ...liveEnv,
        EPAPUG_VERSUS_DATA_MODE: 'demo',
        EPAPUG_ASSISTANT_RATE_LIMIT: '2',
        EPAPUG_TRUST_PROXY: '1',
      },
      staticDir: staticDir(),
      fetchImpl: fetchMock as unknown as typeof fetch,
    });
    const base = await listen(server);
    const ask = (ip: string) =>
      fetch(`${base}/api/assistant/ask`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-forwarded-for': ip },
        body: JSON.stringify({ text: 'Tekst' }),
      });
    expect((await ask('203.0.113.9')).status).toBe(200);
    expect((await ask('203.0.113.9')).status).toBe(200);
    const limited = await ask('203.0.113.9');
    expect(limited.status).toBe(429);
    expect(limited.headers.get('retry-after')).toBeTruthy();
    expect((await ask('203.0.113.10')).status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('za duże ciało żądania daje 413', async () => {
    const server = createAssistantServer({ env: { ...liveEnv, EPAPUG_VERSUS_DATA_MODE: 'demo' }, staticDir: staticDir() });
    const base = await listen(server);
    const response = await fetch(`${base}/api/assistant/ask`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ text: 'x'.repeat(17_000) }),
    });
    expect(response.status).toBe(413);
  });

  it('dem o nie woła Versus i zwraca brak źródła', async () => {
    const fetchMock = vi.fn();
    const server = createAssistantServer({
      env: { ...liveEnv, EPAPUG_VERSUS_DATA_MODE: 'demo' },
      staticDir: staticDir(),
      fetchImpl: fetchMock as unknown as typeof fetch,
    });
    const base = await listen(server);
    const response = await fetch(`${base}/api/assistant/ask`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ text: 'Tekst' }),
    });
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ answer: 'brak źródła', sources: [] });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
