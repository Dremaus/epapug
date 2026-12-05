import type { RiskLevel } from './types';

/** Tekst znaku wodnego na podglądzie i w eksporcie DOCX/PDF. Jedno źródło prawdy dla UI i testów. */
export function watermarkText(risk: RiskLevel): string {
  return risk === 'high' ? 'WZÓR — WYMAGA WERYFIKACJI PRAWNIKA' : 'WZÓR — SPRAWDŹ PRZED UŻYCIEM';
}
