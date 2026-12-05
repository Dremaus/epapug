import type { ActIndexEntry, LetterTemplate } from '../lib/types';

/** Stan korpusu dla jednego aktu cytowanego we wzorze: z jakiego tekstu jednolitego i z jakiej daty pochodzi przepis. */
export interface CorpusActState {
  slug: string;
  actShort: string;
  /** Adres publikacyjny tekstu jednolitego, np. „Dz.U. 2026 poz. 795”. */
  address: string;
  /** Data stanu prawnego tekstu jednolitego (z obwieszczenia). */
  validFrom: string;
  /** Data pobrania tekstu z API Sejmu. */
  accessedAt: string;
}

export interface CorpusState {
  acts: CorpusActState[];
  /** Wzór cytuje źródło spoza korpusu (np. RODO z EUR-Lex). */
  external: boolean;
  /** Akty z podstawy prawnej, których nie ma w indeksie korpusu — pokazywane jako błąd, nie pomijane. */
  missing: string[];
}

export function corpusStateFor(t: LetterTemplate, index: ActIndexEntry[]): CorpusState {
  const bySlug = new Map(index.map((a) => [a.slug, a]));
  const slugs = [...new Set(t.legalBasis.map((c) => c.actSlug).filter(Boolean))];
  const acts: CorpusActState[] = [];
  const missing: string[] = [];
  for (const slug of slugs) {
    const a = bySlug.get(slug);
    if (!a) {
      missing.push(slug);
      continue;
    }
    acts.push({
      slug,
      actShort: a.shortTitle,
      address: a.textSourceAddress ?? a.displayAddress ?? 'brak adresu w źródle',
      validFrom: (a.validFrom ?? '').slice(0, 10),
      accessedAt: a.accessedAt
    });
  }
  return { acts, external: t.legalBasis.some((c) => !c.actSlug), missing };
}

/** Jedna linia do eksportu i podglądu: z jakich tekstów jednolitych pochodzą przepisy wzoru. */
export function formatCorpusState(state: CorpusState): string {
  const parts = state.acts.map((a) => `${a.actShort}: ${a.address}, stan prawny z ${a.validFrom}, pobrano ${a.accessedAt}`);
  if (state.external) parts.push('źródło zewnętrzne poza korpusem (EUR-Lex) — sprawdź wersję u źródła');
  if (state.missing.length) parts.push(`brak w korpusie: ${state.missing.join(', ')}`);
  return parts.join('; ');
}
