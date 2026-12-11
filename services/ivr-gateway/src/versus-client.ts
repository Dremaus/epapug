import { createHmac } from 'node:crypto';
import {
  VERSUS_BOOTH_HEALTH_PATH,
  VERSUS_BOOTH_PATH,
  VERSUS_WEB_HEALTH_PATH,
  VERSUS_WEB_PATH,
  VERSUS_CORPUS_STATES,
  type VersusBoothRequest,
  type VersusBoothResponse,
  type VersusCorpusState,
  type VersusHealthResponse,
  type VersusPort,
  type VersusWebRequest,
  type VersusWebResponse,
} from '../../../packages/provider-contracts/src/contracts.js';

export interface VersusClientConfig {
  /** Np. http://versus:8088 - wartość wyłącznie ze środowiska. */
  baseUrl: string;
  /** Token usługowy Versus (booth/web); wyłącznie ze środowiska. */
  token?: string;
  /** EDGE_BOOTH_HMAC_SECRET; wyłącznie ze środowiska. */
  hmacSecret?: string;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  now?: () => number;
}

/** Błąd HTTP Versus z zachowanym Retry-After; nie zawiera treści odpowiedzi ani tokenu. */
export class VersusHttpError extends Error {
  constructor(
    readonly status: number,
    readonly retryAfter?: string,
  ) {
    super(`versus_http_${status}`);
    this.name = 'VersusHttpError';
  }
}

/** Górny limit ciała odpowiedzi Versus; większa odpowiedź jest przerywana (502), nie buforowana. */
export const MAX_VERSUS_RESPONSE_BYTES = 64 * 1024;

/** Czyta JSON strumieniowo z licznikiem bajtów; przekroczenie limitu przerywa połączenie. */
export async function readJsonLimited<T>(
  response: Response,
  controller: AbortController,
  maxBytes: number,
): Promise<T> {
  const declared = Number(response.headers.get('content-length') ?? '');
  if (Number.isFinite(declared) && declared > maxBytes) {
    controller.abort();
    throw new VersusHttpError(502);
  }
  if (!response.body) {
    // Bez strumienia (puste ciało albo odpowiedź spoza fetch): limit sprawdzamy, gdy da się
    // odczytać tekst; inaczej zostaje response.json() z zewnętrznym limitem czasu.
    if (typeof response.text !== 'function') return (await response.json()) as T;
    const text = await response.text();
    if (Buffer.byteLength(text) > maxBytes) throw new VersusHttpError(502);
    return JSON.parse(text) as T;
  }
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      controller.abort();
      await reader.cancel().catch(() => undefined);
      throw new VersusHttpError(502);
    }
    chunks.push(value);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8')) as T;
}

/**
 * Klient budki 1:1 z openapi/versus-booth.yaml:
 * POST /v1/booth/lookup, JSON `{callId, transcript | audioBase64, audioFormat, language}`,
 * `Authorization: Bearer`, opcjonalnie X-Versus-Timestamp/X-Versus-Signature.
 * Nie loguje treści żądania ani odpowiedzi.
 */
export class VersusClient implements VersusPort {
  readonly name = 'versus-http';

  constructor(private readonly cfg: VersusClientConfig) {}

  async resolve(input: VersusBoothRequest): Promise<VersusBoothResponse> {
    const hasTranscript = typeof input.transcript === 'string' && input.transcript.length > 0;
    const hasAudio = typeof input.audioBase64 === 'string' && input.audioBase64.length > 0;
    if (hasTranscript === hasAudio) {
      throw new Error('versus_request_invalid: dokładnie jedno z transcript/audioBase64');
    }
    const body = JSON.stringify(input);
    const headers: Record<string, string> = { 'content-type': 'application/json' };
    if (this.cfg.token) headers.authorization = `Bearer ${this.cfg.token}`;
    if (this.cfg.hmacSecret) {
      const timestamp = String(Math.floor((this.cfg.now?.() ?? Date.now()) / 1000));
      headers['x-versus-timestamp'] = timestamp;
      headers['x-versus-signature'] = createHmac('sha256', this.cfg.hmacSecret)
        .update(`${timestamp}.${body}`)
        .digest('hex');
    }

    const doFetch = this.cfg.fetchImpl ?? fetch;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.cfg.timeoutMs ?? 8000);
    try {
      const response = await doFetch(`${this.cfg.baseUrl.replace(/\/$/, '')}${VERSUS_BOOTH_PATH}`, {
        method: 'POST',
        headers,
        body,
        signal: controller.signal,
      });
      if (!response.ok) throw new Error(`versus_http_${response.status}`);
      return (await response.json()) as VersusBoothResponse;
    } finally {
      clearTimeout(timer);
    }
  }

  async health(): Promise<VersusHealthResponse> {
    const doFetch = this.cfg.fetchImpl ?? fetch;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.cfg.timeoutMs ?? 3000);
    try {
      const response = await doFetch(`${this.cfg.baseUrl.replace(/\/$/, '')}${VERSUS_BOOTH_HEALTH_PATH}`, {
        method: 'GET',
        signal: controller.signal,
      });
      if (!response.ok) return { status: 'degraded' };
      const body = (await response.json()) as { status?: string; service?: string; corpus?: string };
      if (body.status !== 'ok' || body.service !== 'booth') return { status: 'degraded' };
      if (body.corpus === undefined) return { status: 'ok' };
      return VERSUS_CORPUS_STATES.includes(body.corpus as VersusCorpusState)
        ? { status: 'ok', corpus: body.corpus as VersusCorpusState }
        : { status: 'degraded' };
    } catch {
      return { status: 'degraded' };
    } finally {
      clearTimeout(timer);
    }
  }

  /**
   * POST /v1/web/ask. Endpoint publiczny, ale token jest wysyłany tylko z env (nagłówek Bearer).
   * `redirect: 'error'` blokuje podążanie za przekierowaniem na inny host; limit czasu obejmuje
   * także odczyt ciała odpowiedzi.
   */
  async askWeb(input: VersusWebRequest): Promise<VersusWebResponse> {
    if (!input.question || input.question.length > 500) {
      throw new Error('versus_request_invalid: question musi mieć 1-500 znaków');
    }
    const body = JSON.stringify({ question: input.question, stream: false });
    const headers: Record<string, string> = { 'content-type': 'application/json' };
    if (this.cfg.token) headers.authorization = `Bearer ${this.cfg.token}`;
    const doFetch = this.cfg.fetchImpl ?? fetch;
    const timeoutMs = this.cfg.timeoutMs ?? 8000;
    const controller = new AbortController();
    const headerTimer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await doFetch(`${this.cfg.baseUrl.replace(/\/$/, '')}${VERSUS_WEB_PATH}`, {
        method: 'POST',
        headers,
        body,
        signal: controller.signal,
        redirect: 'error',
      });
      clearTimeout(headerTimer);
      if (!response.ok) {
        throw new VersusHttpError(response.status, response.headers.get('retry-after') ?? undefined);
      }
      return await this.readJsonWithTimeout<VersusWebResponse>(response, controller, timeoutMs);
    } catch (error) {
      if (error instanceof VersusHttpError) throw error;
      if (controller.signal.aborted) throw new VersusHttpError(504);
      throw error;
    } finally {
      clearTimeout(headerTimer);
    }
  }

  /** GET /v1/web/health; publiczny, bez tokenu, z limitem czasu także na odczyt ciała. */
  async webHealth(): Promise<VersusHealthResponse> {
    const doFetch = this.cfg.fetchImpl ?? fetch;
    const timeoutMs = this.cfg.timeoutMs ?? 3000;
    const controller = new AbortController();
    const headerTimer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await doFetch(`${this.cfg.baseUrl.replace(/\/$/, '')}${VERSUS_WEB_HEALTH_PATH}`, {
        method: 'GET',
        signal: controller.signal,
        redirect: 'error',
      });
      clearTimeout(headerTimer);
      if (!response.ok) return { status: 'degraded' };
      const body = await this.readJsonWithTimeout<{ status?: string; service?: string }>(
        response,
        controller,
        timeoutMs,
      );
      return body.status === 'ok' && body.service === 'web' ? { status: 'ok' } : { status: 'degraded' };
    } catch {
      return { status: 'degraded' };
    } finally {
      clearTimeout(headerTimer);
    }
  }

  private async readJsonWithTimeout<T>(
    response: Response,
    controller: AbortController,
    timeoutMs: number,
  ): Promise<T> {
    let bodyTimer: ReturnType<typeof setTimeout> | undefined;
    try {
      return await Promise.race([
        readJsonLimited<T>(response, controller, MAX_VERSUS_RESPONSE_BYTES),
        new Promise<T>((_, reject) => {
          bodyTimer = setTimeout(() => {
            controller.abort();
            reject(new VersusHttpError(504));
          }, timeoutMs);
        }),
      ]);
    } finally {
      if (bodyTimer) clearTimeout(bodyTimer);
    }
  }
}
