import type { SearchChunk, SearchHit } from './types';

export const SYNONYMS: Record<string, string[]> = {
  zwolnienie: ['rozwiązanie', 'wypowiedzenie', 'praca'],
  praca: ['pracownik', 'pracodawca', 'zatrudnienie'],
  reklamacja: ['rękojmia', 'gwarancja', 'konsument', 'wada'],
  konsument: ['konsumenta', 'przedsiębiorca', 'umowa'],
  spadek: ['dziedziczenie', 'spadkobierca', 'zachowek'],
  rozwód: ['małżeństwo', 'separacja', 'rozwiązanie'],
  alimenty: ['utrzymanie', 'dziecko', 'rodzic'],
  mandat: ['wykroczenie', 'grzywna', 'policja'],
  najem: ['najemca', 'wynajmujący', 'lokal', 'czynsz'],
  odwołanie: ['decyzja', 'organ', 'administracyjne'],
  termin: ['dni', 'upływ', 'zachowanie'],
  przedawnienie: ['roszczenie', 'upływ', 'termin'],
  umowa: ['strony', 'zobowiązanie', 'świadczenie'],
  firma: ['przedsiębiorca', 'działalność', 'CEIDG'],
  działalność: ['przedsiębiorca', 'rejestracja', 'CEIDG'],
  rodo: ['dane', 'osobowe', 'administrator', 'przetwarzanie'],
  dane: ['osobowe', 'RODO', 'administrator'],
  krs: ['spółka', 'rejestr', 'sąd'],
  spółka: ['KSH', 'wspólnik', 'zarząd'],
  podatek: ['ordynacja', 'urząd', 'deklaracja'],
  kara: ['grzywna', 'odpowiedzialność', 'wykroczenie'],
  areszt: ['zatrzymanie', 'karny', 'tymczasowe'],
  przemoc: ['rodzina', 'niebieska', 'ochrona'],
  dziecko: ['rodzic', 'opieka', 'alimenty'],
  wypadek: ['ubezpieczenie', 'odszkodowanie', 'praca'],
  karna: ['karne', 'karny', 'sprawa'],
  karny: ['karne', 'karna', 'sprawa'],
  karne: ['karny', 'karna', 'sprawa'],
  wniosek: ['pismo', 'wzor', 'podanie'],
  pismo: ['wniosek', 'wzor'],
  wzor: ['wniosek', 'pismo'],
  skarga: ['zazalenie', 'odwolanie'],
  zazalenie: ['skarga', 'odwolanie'],
  odwolanie: ['zazalenie', 'skarga'],
  zatrzymanie: ['areszt', 'policja', 'prawa'],
  obronca: ['adwokat', 'pelnomocnik', 'obrona'],
  pokrzywdzony: ['ofiara', 'poszkodowany'],
  prokurator: ['sledztwo', 'oskarzenie', 'postepowanie'],
  akta: ['dokumenty', 'wglad', 'kopie'],
  dowod: ['dowody', 'swiadek', 'biegly'],
  swiadek: ['dowod', 'zeznania'],
  apelacja: ['zazalenie', 'srodek', 'odwolawczy', 'sad'],
  pozew: ['powodztwo', 'sad', 'roszczenie'],
  powodztwo: ['pozew', 'sad', 'roszczenie'],
  roszczenie: ['pozew', 'powodztwo', 'zaplata']
};

export function normalize(s: string): string {
  return s
    .toLowerCase()
    .replace(/[ąćęłńóśźż]/g, (c) => ({ ą: 'a', ć: 'c', ę: 'e', ł: 'l', ń: 'n', ó: 'o', ś: 's', ź: 'z', ż: 'z' })[c] as string)
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const STOP = new Set(
  'i w z na do od po za pod nad przy przez dla oraz lub albo ale że się nie jest są był była było były będzie mogą może który która które których którym jakie jaki jaka jako tak także tylko już jeszcze gdy jeśli aby żeby ze we ku o u a the of to in and czy co jak gdzie kiedy dlaczego kto'.split(
    /\s+/
  )
);

export function tokenize(s: string): string[] {
  return normalize(s)
    .split(/\s+/)
    .filter((t) => t.length >= 3 && !STOP.has(t));
}

export function expandTokens(tokens: string[]): string[] {
  const out = new Set(tokens);
  for (const t of tokens) {
    for (const syn of SYNONYMS[t] ?? []) out.add(normalize(syn));
    for (const [key, list] of Object.entries(SYNONYMS)) {
      if (list.some((x) => normalize(x) === t)) out.add(normalize(key));
    }
  }
  return [...out];
}

export function detectArticleQuery(query: string): { art: string; actHint: string } | null {
  const m = /art(?:yku[lł])?\.?\s*(\d+)([a-z]{0,2})?/i.exec(query);
  if (!m) return null;
  return { art: `${m[1]}${m[2] ? ' ' + m[2].toLowerCase() : ''}`.trim(), actHint: query.replace(m[0], '').trim() };
}

function snippetAround(text: string, terms: string[]): string {
  const lower = normalize(text);
  let idx = -1;
  for (const t of terms) {
    const i = lower.indexOf(t);
    if (i >= 0 && (idx < 0 || i < idx)) idx = i;
  }
  if (idx < 0) return text.slice(0, 260) + (text.length > 260 ? '…' : '');
  const start = Math.max(0, idx - 120);
  const end = Math.min(text.length, idx + 220);
  return `${start > 0 ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`;
}

export function searchChunks(
  chunks: SearchChunk[],
  query: string,
  opts: { act?: string; domainActs?: string[]; limit?: number } = {}
): SearchHit[] {
  const q = query.trim();
  if (!q) return [];
  const normalizedQuery = normalize(q);
  const articleQuery = detectArticleQuery(q);
  const tokens = tokenize(q);
  const expanded = expandTokens(tokens);
  const hits: SearchHit[] = [];
  const actFilter = opts.act ? new Set([opts.act]) : opts.domainActs ? new Set(opts.domainActs) : null;

  for (const chunk of chunks) {
    if (actFilter && !actFilter.has(chunk.act)) continue;
    let score = 0;
    let matchedBy: SearchHit['matchedBy'] = 'tokens';

    if (articleQuery && chunk.art.replace(/\s+/g, ' ') === articleQuery.art) {
      const hint = normalize(articleQuery.actHint);
      if (!hint || normalize(chunk.actShort).includes(hint) || hint.includes(normalize(chunk.actShort)) || normalize(chunk.act).includes(hint)) {
        score += 100;
        matchedBy = 'article';
      }
    }

    const haystack = normalize(`${chunk.actShort} ${chunk.path.join(' ')} ${chunk.text}`);
    if (normalizedQuery.length >= 4 && haystack.includes(normalizedQuery)) {
      score += 14;
      if (matchedBy !== 'article') matchedBy = 'phrase';
    }

    let tokenMatches = 0;
    for (const t of expanded) {
      if (haystack.includes(t)) {
        tokenMatches++;
        score += t.length >= 6 ? 2.4 : 1.6;
      }
    }
    const coverage = tokens.length ? tokens.filter((t) => haystack.includes(t)).length / tokens.length : 0;
    score += coverage * 8;
    score += Math.min(chunk.text.length / 1200, 1.2);

    if (score >= 3.2 && (coverage >= 0.5 || matchedBy === 'phrase' || matchedBy === 'article')) {
      hits.push({ chunk, score, snippet: snippetAround(chunk.text, [...tokens, normalizedQuery].filter(Boolean)), matchedBy });
    }
  }

  hits.sort((a, b) => b.score - a.score);
  return hits.slice(0, opts.limit ?? 30);
}

export function highRiskCategories(text: string): string[] {
  const t = normalize(text);
  const rules: { label: string; terms: string[] }[] = [
    { label: 'zatrzymanie lub areszt', terms: ['zatrzymanie', 'zatrzymany', 'areszt', 'aresztowanie', 'tymczasowe'] },
    { label: 'przemoc', terms: ['przemoc', 'niebieska', 'znęcanie', 'gwałt'] },
    { label: 'sprawa karna', terms: ['karny', 'zarzut', 'oskarżony', 'wyrok', 'prokurator'] },
    { label: 'deportacja lub cudzoziemcy', terms: ['deportacja', 'cudzoziemiec', 'wiza', 'pobyt', 'uchodźca'] },
    { label: 'opieka nad dzieckiem', terms: ['opieka', 'dziecko', 'władza rodzicielska', 'kontakt'] },
    { label: 'alimenty', terms: ['alimenty', 'alimentacyjny', 'utrzymanie'] },
    { label: 'przedawnienie lub termin zawity', terms: ['przedawnienie', 'termin zawity', 'zawity'] },
    { label: 'rozprawa lub środek zaskarżenia', terms: ['rozprawa', 'apelacja', 'zażalenie', 'skarga kasacyjna', 'pozew'] },
    { label: 'duże kwoty', terms: ['milion', '100 000', '500 000', 'znaczna kwota'] },
    { label: 'bezpieczeństwo', terms: ['zagrożenie życia', 'przemoc domowa', 'samouszkodzenie'] }
  ];
  return rules.filter((r) => r.terms.some((term) => t.includes(normalize(term)))).map((r) => r.label);
}
