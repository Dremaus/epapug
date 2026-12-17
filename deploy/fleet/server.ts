import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { isIP } from 'node:net';
import { pathToFileURL } from 'node:url';
import { VersusClient, VersusHttpError } from '../../services/ivr-gateway/src/versus-client.js';
import { maskPii } from './mask-pii.js';

/**
 * Serwer obrazu Fleet Home Server: statyczne SPA + minimalne API asystenta.
 *
 * Token i URL Versus są wyłącznie po stronie serwera. Ten plik nie loguje ciała żądania,
 * adresu Versus ani tokenu; status zwraca tylko boolean.
 */

const MAX_BODY_BYTES = 16 * 1024;
const MAX_TEXT_LENGTH = 500;
const DEFAULT_RATE_LIMIT = 10;
const RATE_WINDOW_MS = 60_000;
const ASSISTANT_UNAVAILABLE = 'Asystent chwilowo niedostępny';

export interface AssistantOptions {
  env?: NodeJS.ProcessEnv;
  fetchImpl?: typeof fetch;
  staticDir?: string;
  now?: () => number;
  /** Limit czasu Versus w ms (testy); domyślnie 8000. */
  timeoutMs?: number;
}

interface Runtime {
  configured: boolean;
  dataMode: string;
  client?: VersusClient;
  staticDir: string;
  now: () => number;
  rateLimit: number;
  trustProxy: boolean;
  rate: Map<string, { count: number; resetAt: number }>;
}

class HttpError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

function envValue(env: NodeJS.ProcessEnv, key: string): string | undefined {
  const value = env[key]?.trim();
  return value ? value : undefined;
}

function privateAddress(ip: string): boolean {
  if (ip === '127.0.0.1' || ip === '::1' || ip === 'localhost') return true;
  const clean = ip.replace(/^::ffff:/, '');
  if (!isIP(clean)) return false;
  if (clean.startsWith('10.') || clean.startsWith('192.168.')) return true;
  const parts = clean.split('.').map(Number);
  return parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31;
}

function clientIp(request: IncomingMessage, trustProxy: boolean): string {
  const remote = (request.socket.remoteAddress ?? 'unknown').replace(/^::ffff:/, '');
  if (trustProxy && privateAddress(remote)) {
    // Bierzemy wpis najbliższy nam (od prawej), pomijając prywatne hopy proxy:
    // pierwszy wpis z lewej ustawia klient i można go dowolnie podrobić.
    const hops = String(request.headers['x-forwarded-for'] ?? '')
      .split(',')
      .map((hop) => hop.trim().replace(/^::ffff:/, ''))
      .filter((hop) => isIP(hop));
    for (let i = hops.length - 1; i >= 0; i -= 1) {
      const hop = hops[i] as string;
      if (!privateAddress(hop)) return hop;
    }
  }
  return remote;
}

/** Maksymalna liczba śledzonych adresów; chroni pamięć (128 MB) przed zalewem unikalnych IP. */
export const MAX_RATE_ENTRIES = 10_000;

function pruneRate(runtime: Runtime, at: number): void {
  for (const [key, value] of runtime.rate) {
    if (value.resetAt <= at) runtime.rate.delete(key);
  }
  // Nadal pełno: usuwamy najstarsze wpisy (Map zachowuje kolejność wstawiania).
  for (const key of runtime.rate.keys()) {
    if (runtime.rate.size < MAX_RATE_ENTRIES) break;
    runtime.rate.delete(key);
  }
}

function rateLimited(runtime: Runtime, ip: string): { limited: boolean; retryAfter: number } {
  const at = runtime.now();
  if (runtime.rate.size >= MAX_RATE_ENTRIES) pruneRate(runtime, at);
  const entry = runtime.rate.get(ip);
  if (!entry || entry.resetAt <= at) {
    runtime.rate.set(ip, { count: 1, resetAt: at + RATE_WINDOW_MS });
    return { limited: false, retryAfter: 0 };
  }
  entry.count += 1;
  if (entry.count > runtime.rateLimit) {
    return { limited: true, retryAfter: Math.max(1, Math.ceil((entry.resetAt - at) / 1000)) };
  }
  return { limited: false, retryAfter: 0 };
}

function securityHeaders(response: ServerResponse): void {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  response.setHeader('X-Frame-Options', 'DENY');
  response.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; worker-src 'self' blob:; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
  );
}

function sendJson(response: ServerResponse, status: number, body: unknown, headers: Record<string, string> = {}): void {
  const payload = JSON.stringify(body);
  response.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(payload),
    'cache-control': 'no-store',
    ...headers,
  });
  response.end(payload);
}

function sendText(response: ServerResponse, status: number, body: string, type = 'text/plain; charset=utf-8'): void {
  response.writeHead(status, {
    'content-type': type,
    'content-length': Buffer.byteLength(body),
    'cache-control': 'no-store',
  });
  response.end(body);
}

async function readJsonBody(request: IncomingMessage): Promise<unknown> {
  const length = Number(request.headers['content-length'] ?? 0);
  if (Number.isFinite(length) && length > MAX_BODY_BYTES) {
    request.resume();
    throw new HttpError(413, 'body_too_large', 'Treść żądania jest za duża');
  }
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of request) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buffer.length;
    if (size > MAX_BODY_BYTES) {
      request.resume();
      throw new HttpError(413, 'body_too_large', 'Treść żądania jest za duża');
    }
    chunks.push(buffer);
  }
  if (size === 0) throw new HttpError(400, 'invalid_request', 'Brak treści żądania');
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8')) as unknown;
  } catch {
    throw new HttpError(400, 'invalid_request', 'Nieprawidłowy JSON');
  }
}

function textFromBody(body: unknown): string {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    throw new HttpError(400, 'invalid_request', 'Oczekiwano {text}');
  }
  const text = (body as { text?: unknown }).text;
  if (typeof text !== 'string' || text.trim().length === 0) {
    throw new HttpError(400, 'invalid_request', 'Pole text musi być niepuste');
  }
  if (text.length > MAX_TEXT_LENGTH) {
    throw new HttpError(413, 'text_too_long', `Tekst może mieć maks. ${MAX_TEXT_LENGTH} znaków`);
  }
  return text.trim();
}

function assistantResponse(body: Awaited<ReturnType<VersusClient['askWeb']>>): {
  answer: string;
  sources: { label: string; href: string }[];
} {
  if (body.outcome === 'refused') return { answer: 'brak źródła', sources: [] };
  if (!body.citations?.length) return { answer: 'brak źródła', sources: [] };
  return {
    answer: body.answer,
    sources: body.citations.slice(0, 6).map((citation) => ({
      label: `${citation.actSlug} art. ${citation.article}`,
      href: `/akty/${encodeURIComponent(citation.actSlug)}#art-${encodeURIComponent(citation.article)}`,
    })),
  };
}

const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
};

async function serveFile(
  response: ServerResponse,
  file: string,
  pathname: string,
  head = false,
): Promise<boolean> {
  try {
    const info = await stat(file);
    if (!info.isFile()) return false;
    const data = await readFile(file);
    const type = MIME[extname(file).toLowerCase()] ?? 'application/octet-stream';
    const headers: Record<string, string> = {
      'content-type': type,
      'content-length': String(data.length),
      'cache-control': pathname.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache',
    };
    response.writeHead(200, headers);
    response.end(head ? undefined : data);
    return true;
  } catch {
    return false;
  }
}

async function serveIndex(response: ServerResponse, runtime: Runtime, head = false): Promise<boolean> {
  try {
    const index = join(runtime.staticDir, 'index.html');
    const html = await readFile(index, 'utf8');
    const marker = `<meta name="epapug-assistant" content="${runtime.configured ? 'true' : 'false'}">`;
    const withMarker = html.includes('</head>') ? html.replace('</head>', `${marker}</head>`) : html;
    response.writeHead(200, {
      'content-type': 'text/html; charset=utf-8',
      'content-length': Buffer.byteLength(withMarker),
      'cache-control': 'no-cache',
    });
    response.end(head ? undefined : withMarker);
    return true;
  } catch {
    return false;
  }
}

async function serveSpa(
  response: ServerResponse,
  runtime: Runtime,
  pathname: string,
  head = false,
): Promise<void> {
  if (pathname === '/' || pathname === '/index.html') {
    if (await serveIndex(response, runtime, head)) return;
    sendText(response, 404, 'Not found');
    return;
  }
  const root = resolve(runtime.staticDir);
  const relative = pathname.replace(/^\/+/, '');
  const candidate = resolve(root, relative);
  if (candidate === root || candidate.startsWith(`${root}${sep}`)) {
    if (await serveFile(response, candidate, pathname, head)) return;
  }
  // Brakujący plik z rozszerzeniem (np. /assets/stary.js) to 404, nie index.html:
  // inaczej przeglądarka dostaje HTML jako skrypt.
  if (extname(pathname) !== '') {
    sendText(response, 404, 'Not found');
    return;
  }
  if (await serveIndex(response, runtime, head)) return;
  sendText(response, 404, 'Not found');
}

export function createAssistantServer(options: AssistantOptions = {}): Server {
  const env = options.env ?? process.env;
  const url = envValue(env, 'EPAPUG_VERSUS_URL');
  const token = envValue(env, 'EPAPUG_VERSUS_TOKEN');
  const configured = Boolean(url && token);
  const runtime: Runtime = {
    configured,
    dataMode: envValue(env, 'EPAPUG_VERSUS_DATA_MODE') ?? 'live',
    ...(configured
      ? {
          client: new VersusClient({
            baseUrl: url as string,
            token: token as string,
            timeoutMs: options.timeoutMs ?? 8000,
            ...(options.fetchImpl ? { fetchImpl: options.fetchImpl } : {}),
          }),
        }
      : {}),
    staticDir: options.staticDir ?? join(process.cwd(), 'dist'),
    now: options.now ?? Date.now,
    rateLimit: Math.min(100, Math.max(1, Number(envValue(env, 'EPAPUG_ASSISTANT_RATE_LIMIT') ?? DEFAULT_RATE_LIMIT))),
    trustProxy: envValue(env, 'EPAPUG_TRUST_PROXY') === '1',
    rate: new Map(),
  };

  const server = createServer(async (request, response) => {
    securityHeaders(response);
    const method = request.method ?? 'GET';
    // Zniekształcony request-target (np. "//[") rzuca ERR_INVALID_URL; w handlerze async
    // byłby to unhandledRejection, który kończy proces. Odpowiadamy 400.
    let pathname: string;
    try {
      pathname = new URL(request.url ?? '/', 'http://localhost').pathname;
    } catch {
      return sendText(response, 400, 'Bad request');
    }

    try {
      if (pathname === '/api/assistant/status') {
        if (method !== 'GET') return sendJson(response, 405, { error: 'method_not_allowed' });
        return sendJson(response, 200, { configured: runtime.configured });
      }

      if (pathname === '/api/assistant/ask') {
        if (method !== 'POST') return sendJson(response, 405, { error: 'method_not_allowed' });
        if (!runtime.configured || !runtime.client) {
          return sendJson(response, 503, {
            error: 'assistant_unavailable',
            message: ASSISTANT_UNAVAILABLE,
          });
        }
        const ip = clientIp(request, runtime.trustProxy);
        const limit = rateLimited(runtime, ip);
        if (limit.limited) {
          return sendJson(
            response,
            429,
            { error: 'rate_limited', message: ASSISTANT_UNAVAILABLE },
            { 'retry-after': String(limit.retryAfter) },
          );
        }
        const body = await readJsonBody(request);
        const text = textFromBody(body);
        const masked = maskPii(text);
        if (runtime.dataMode === 'demo') {
          return sendJson(response, 200, { answer: 'brak źródła', sources: [] });
        }
        try {
          const result = await runtime.client.askWeb({ question: masked, stream: false });
          return sendJson(response, 200, assistantResponse(result));
        } catch (error) {
          if (error instanceof VersusHttpError && error.status === 429) {
            const retryAfter = /^\d{1,4}$/.test(error.retryAfter ?? '') ? (error.retryAfter as string) : '30';
            return sendJson(
              response,
              429,
              { error: 'assistant_unavailable', message: ASSISTANT_UNAVAILABLE },
              { 'retry-after': retryAfter },
            );
          }
          return sendJson(response, 503, {
            error: 'assistant_unavailable',
            message: ASSISTANT_UNAVAILABLE,
          });
        }
      }

      if (pathname.startsWith('/api/')) {
        return sendJson(response, 404, { error: 'not_found' });
      }
      if (method !== 'GET' && method !== 'HEAD') {
        return sendText(response, 405, 'Method not allowed');
      }
      return await serveSpa(response, runtime, pathname, method === 'HEAD');
    } catch (error) {
      if (error instanceof HttpError) {
        return sendJson(response, error.status, { error: error.code, message: error.message });
      }
      return sendJson(response, 500, { error: 'internal_error', message: 'Błąd serwera' });
    }
  });
  // Błędy parsera HTTP kończą tylko to połączenie, nie proces.
  server.on('clientError', (_error, socket) => {
    if (socket.writable) socket.end('HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n');
    else socket.destroy();
  });
  return server;
}

/** Uruchomienie produkcyjne: `node server/deploy/fleet/server.js`. */
export function startAssistantServer(options: AssistantOptions = {}): Server {
  const server = createAssistantServer(options);
  const port = Number(options.env?.PORT ?? process.env.PORT ?? 8080);
  server.listen(port, '0.0.0.0', () => {
    const configured = Boolean(
      (options.env ?? process.env).EPAPUG_VERSUS_URL && (options.env ?? process.env).EPAPUG_VERSUS_TOKEN,
    );
    process.stdout.write(`ePapug assistant proxy listening on ${port} (configured=${configured})\n`);
  });
  const shutdown = () => server.close(() => process.exit(0));
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);

  // U2: nieukrywamy błędów procesu. U1 łapie błędy w handlerach, ale jeśli coś ucieknie
  // poza handler (np. błąd w module, którego nie obsługujemy), logujemy i kończymy z exit 1
  // (stan nieznany). unhandledRejection nie exituje automatycznie — U1 powinien łapać odrzucone
  // obietnice w handlerach async.
  process.on('uncaughtException', (error: unknown) => {
    const message = error instanceof Error ? error.stack ?? error.message : String(error);
    process.stdout.write(`uncaughtException: ${message}\n`);
    process.exit(1);
  });
  process.on('unhandledRejection', (reason: unknown) => {
    const error = reason instanceof Error ? reason : new Error(String(reason));
    process.stdout.write(`unhandledRejection: ${error.stack ?? error.message}\n`);
  });
  return server;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  startAssistantServer();
}
