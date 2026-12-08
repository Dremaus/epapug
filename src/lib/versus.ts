import type { VersusCitation, VersusResponse } from '../../packages/provider-contracts/src/contracts';
import type { ActRecord } from './types';
import { loadAct } from './corpus';

/**
 * Panel SPA jest domyślnie wyłączony w buildzie. Włączenie:
 *   VITE_VERSUS_WEB_ENABLED=true
 *   VITE_VERSUS_WEB_URL=/api/versus/epapug   (ścieżka względna, same-origin)
 *   VITE_VERSUS_WEB_TIMEOUT_MS=8000          (opcjonalnie)
 * Żadnego klucza ani tokenu w bundlu.
 */
export const VERSUS_WEB_ENABLED = import.meta.env.VITE_VERSUS_WEB_ENABLED === 'true';
export const VERSUS_WEB_URL = import.meta.env.VITE_VERSUS_WEB_URL || '/api/versus/epapug';
export const VERSUS_WEB_TIMEOUT_MS = Number(import.meta.env.VITE_VERSUS_WEB_TIMEOUT_MS ?? 8000);

export type VersusValidation =
  | { ok: true; citations: VersusCitation[] }
  | { ok: false; reason: 'empty' | 'banned' | 'citation' };

const BANNED = /(powinieneś|radzę|wygrasz|masz szans|gwarantuj|strategi|skuteczno)/i;

export function normalizeText(value: string): string {
  return String(value ?? '').replace(/\s+/g, ' ').trim().toLowerCase();
}

export async function askVersus(question: string): Promise<VersusResponse> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), VERSUS_WEB_TIMEOUT_MS);
  try {
    const response = await fetch(VERSUS_WEB_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ question, language: 'pl' }),
      signal: controller.signal
    });
    if (!response.ok) throw new Error(`Versus HTTP ${response.status}`);
    return (await response.json()) as VersusResponse;
  } finally {
    clearTimeout(timer);
  }
}

export async function validateVersusAnswer(response: VersusResponse): Promise<VersusValidation> {
  if (response.decision !== 'answer' || !response.answerText?.trim() || !response.citations?.length) {
    return { ok: false, reason: 'empty' };
  }
  if (response.answerText.length > 1500 || BANNED.test(response.answerText) || response.citations.length > 3) {
    return { ok: false, reason: 'banned' };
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
      act.textSourceStatusDate !== citation.stateDate ||
      !normalizeText(article.text).includes(normalizeText(citation.quotedFragment))
    ) {
      return { ok: false, reason: 'citation' };
    }
  }
  return { ok: true, citations: response.citations };
}
