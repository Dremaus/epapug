import type { LetterTemplate, ReviewStatus, RiskLevel } from '../lib/types';
import { normalize } from '../lib/search';

/** Cel programu właściciela: 200 wzorów na akt. Pokazywany jako liczba, nie jako pasek postępu. */
export const PROGRAM_TARGET_PER_ACT = 200;

/** Identyfikator partii dodanej w tej sesji (pole `addedIn` wzoru). */
export const RECENT_BATCH = '2026-12-06-s11';

export type Audience = 'obywatel' | 'przedsiębiorca' | 'oba';

const CATEGORY_AUDIENCE: Record<string, Audience> = {
  Gospodarcze: 'przedsiębiorca',
  Podatki: 'oba',
  RODO: 'oba',
  Administracja: 'oba',
  Praca: 'oba',
  Karne: 'obywatel',
  Rodzinne: 'obywatel',
  Cywilne: 'oba',
  Konsument: 'obywatel',
  Najem: 'oba'
};

export function templateAudience(t: LetterTemplate): Audience {
  return t.audience ?? CATEGORY_AUDIENCE[t.category] ?? 'oba';
}

export interface CatalogFilter {
  category?: string;
  risk?: RiskLevel | 'all';
  audience?: Audience | 'all';
  review?: ReviewStatus | 'all';
  anchored?: 'all' | 'with' | 'without';
  q?: string;
}

export function filterCatalog(templates: LetterTemplate[], f: CatalogFilter): LetterTemplate[] {
  const q = normalize(f.q ?? '').trim();
  const terms = q.split(/\s+/).filter(Boolean);
  return templates.filter((t) => {
    if (f.category && f.category !== 'all' && t.category !== f.category) return false;
    if (f.risk && f.risk !== 'all' && t.risk !== f.risk) return false;
    if (f.audience && f.audience !== 'all') {
      const a = templateAudience(t);
      if (a !== 'oba' && a !== f.audience) return false;
    }
    if (f.review && f.review !== 'all' && reviewStatus(t) !== f.review) return false;
    if (f.anchored && f.anchored !== 'all') {
      const hasAnchor = Boolean(t.caseAnchors?.length);
      if (f.anchored === 'with' ? !hasAnchor : hasAnchor) return false;
    }
    if (terms.length) {
      const hay = normalize(`${t.title} ${t.description} ${t.category} ${t.authority} ${t.legalBasis.map((c) => `${c.actShort} art ${c.article}`).join(' ')}`);
      if (!terms.every((term) => hay.includes(term))) return false;
    }
    return true;
  });
}

export interface CatalogCounts {
  total: number;
  byCategory: Record<string, number>;
  byRisk: Record<RiskLevel, number>;
  byAct: Record<string, number>;
  recent: number;
}

export function catalogCounts(templates: LetterTemplate[]): CatalogCounts {
  const byCategory: Record<string, number> = {};
  const byRisk: Record<RiskLevel, number> = { standard: 0, elevated: 0, high: 0 };
  const byAct: Record<string, number> = {};
  for (const t of templates) {
    byCategory[t.category] = (byCategory[t.category] ?? 0) + 1;
    byRisk[t.risk] += 1;
    for (const slug of new Set(t.legalBasis.map((c) => c.actSlug || 'zewnętrzne'))) byAct[slug] = (byAct[slug] ?? 0) + 1;
  }
  return { total: templates.length, byCategory, byRisk, byAct, recent: templates.filter((t) => t.addedIn === RECENT_BATCH).length };
}

/** Kategorie, które kolekcje deklarują, a które nie mają wzorów — pokazywane jako jawna luka. */
export const KNOWN_CATEGORIES = ['Karne', 'Prawa człowieka', 'Rodzinne', 'Dziecko i niepełnosprawność', 'Cywilne', 'Administracja', 'Praca', 'Konsument', 'Najem', 'Gospodarcze', 'Podatki', 'RODO'];


/** Status przeglądu prawnika. „Przejrzany” bez recenzenta i daty to błąd danych, nie wzór przejrzany. */
export function reviewStatus(t: LetterTemplate): ReviewStatus {
  if (!t.review || t.review.status === 'nieprzejrzany') return 'nieprzejrzany';
  if (!t.review.reviewer?.trim() || !/^\d{4}-\d{2}-\d{2}$/.test(t.review.reviewedAt ?? '')) {
    throw new Error(`Wzór ${t.id}: status „przejrzany” wymaga recenzenta i daty przeglądu`);
  }
  return 'przejrzany';
}

const RISK_RANK: Record<RiskLevel, number> = { high: 0, elevated: 1, standard: 2 };

export interface CatalogGroup {
  category: string;
  items: LetterTemplate[];
}

/** Grupuje wzory po kategorii (kolejność KNOWN_CATEGORIES, potem pozostałe alfabetycznie); w grupie: ryzyko malejąco, tytuł rosnąco. */
export function groupCatalog(templates: LetterTemplate[]): CatalogGroup[] {
  const map = new Map<string, LetterTemplate[]>();
  for (const t of templates) map.set(t.category, [...(map.get(t.category) ?? []), t]);
  const order = [...KNOWN_CATEGORIES.filter((c) => map.has(c)), ...[...map.keys()].filter((c) => !KNOWN_CATEGORIES.includes(c)).sort()];
  return order.map((category) => ({
    category,
    items: [...map.get(category)!].sort((a, b) => RISK_RANK[a.risk] - RISK_RANK[b.risk] || a.title.localeCompare(b.title, 'pl'))
  }));
}
