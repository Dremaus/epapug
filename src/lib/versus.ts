import type {
  VersusCandidate,
  VersusWebCitation,
  VersusWebResponse,
} from '../../packages/provider-contracts/src/contracts';
import type { ActRecord } from './types';
import { loadAct } from './corpus';

/**
 * Panel SPA jest domyślnie wyłączony w buildzie. Włączenie:
 *   VITE_VERSUS_WEB_ENABLED=true
 *   VITE_VERSUS_WEB_URL=/api/versus/epapug   (ścieżka względna, same-origin)
 *   VITE_VERSUS_WEB_TIMEOUT_MS=8000          (opcjonalnie)
 * Caddy przekierowuje /api/versus/epapug -> versus:8088/v1/web/ask.
 * Żadnego klucza ani tokenu w bundlu.
 */
export const VERSUS_WEB_ENABLED = import.meta.env.VITE_VERSUS_WEB_ENABLED === 'true';
export const VERSUS_WEB_URL = import.meta.env.VITE_VERSUS_WEB_URL || '/api/versus/epapug';
export const VERSUS_WEB_TIMEOUT_MS = Number(import.meta.env.VITE_VERSUS_WEB_TIMEOUT_MS ?? 8000);

export type VersusValidation =
  | { ok: true; answer: string; stateDate: string; citations: VersusWebCitation[]; candidates: VersusCandidate[] }
  | { ok: false; reason: 'empty' | 'banned' | 'citation' };

const BANNED = /(powinieneś|radzę|wygrasz|masz szans|gwarantuj|strategi|skuteczno)/i;

export function normalizeText(value: string): string {
  return String(value ?? '').replace(/\s+/g, ' ').trim().toLowerCase();
}

/** Ścieżka SPA zostaje bez zmian; kontrakt Versus: `{question, stream?}`, max 500 znaków. */
export async function askVersus(question: string): Promise<VersusWebResponse> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), VERSUS_WEB_TIMEOUT_MS);
  try {
    const response = await fetch(VERSUS_WEB_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ question, stream: false }),
      signal: controller.signal
    });
    if (!response.ok) throw new Error(`Versus HTTP ${response.status}`);
    return (await response.json()) as VersusWebResponse;
  } finally {
    clearTimeout(timer);
  }
}

export async function validateVersusAnswer(response: VersusWebResponse): Promise<VersusValidation> {
  if (response.outcome !== 'ok' || !response.answer?.trim() || !response.citations?.length) {
    return { ok: false, reason: 'empty' };
  }
  const answer = response.answer;
  if (
    answer.length > 1500 ||
    BANNED.test(answer) ||
    !/^Stan prawny:\s*\d{4}-\d{2}-\d{2}\./.test(answer) ||
    !/nie porada/i.test(answer) ||
    response.citations.length > 6
  ) {
    return { ok: false, reason: 'banned' };
  }
  const markers = [...answer.matchAll(/\[(\d+)\]/g)].map((match) => Number(match[1]));
  if (markers.some((n) => n < 1 || n > response.citations.length)) {
    return { ok: false, reason: 'citation' };
  }
  for (const citation of response.citations) {
    let act: ActRecord;
    try {
      act = await loadAct(citation.actSlug);
    } catch {
      return { ok: false, reason: 'citation' };
    }
    const article = act.articles.find(
      (a) => a.number === citation.article || `${a.numberBase}${a.numberSuffix}` === citation.article
    );
    if (
      !article ||
      !act.textSourceStatusDate ||
      !citation.stateDate ||
      citation.stateDate !== response.stateDate ||
      act.textSourceStatusDate !== citation.stateDate ||
      !normalizeText(article.text).includes(normalizeText(citation.fragment))
    ) {
      return { ok: false, reason: 'citation' };
    }
  }
  return {
    ok: true,
    answer,
    stateDate: response.stateDate,
    citations: response.citations,
    candidates: response.candidates ?? [],
  };
}
