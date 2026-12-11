import { createHmac } from 'node:crypto';
import {
  VERSUS_BOOTH_HEALTH_PATH,
  VERSUS_BOOTH_PATH,
  VERSUS_CORPUS_STATES,
  type VersusBoothRequest,
  type VersusBoothResponse,
  type VersusCorpusState,
  type VersusHealthResponse,
  type VersusPort,
} from '@contracts';

export interface VersusClientConfig {
  /** Np. http://versus:8088 — wartość wyłącznie ze środowiska. */
  baseUrl: string;
  /** Token usługowy z zakresem `booth`; wyłącznie ze środowiska. */
  token?: string;
  /** EDGE_BOOTH_HMAC_SECRET; wyłącznie ze środowiska. */
  hmacSecret?: string;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  now?: () => number;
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
}
