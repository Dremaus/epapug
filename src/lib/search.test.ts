import { describe, expect, it } from 'vitest';
import { detectArticleQuery, expandTokens, highRiskCategories, normalize, searchChunks, tokenize } from '../lib/search';
import type { SearchChunk } from '../lib/types';

const chunks: (SearchChunk & { tokens: string[] })[] = [
  {
    id: 'kc-art-415',
    act: 'kc',
    actShort: 'Kodeks cywilny',
    art: '415',
    path: ['Księga trzecia', 'Tytuł VI', 'Czyny niedozwolone'],
    text: 'Kto z winy swej wyrządził drugiemu szkodę, obowiązany jest do jej naprawienia.',
    tokens: ['kto', 'winy', 'wyrzadzil', 'szkode']
  },
  {
    id: 'kpa-art-127',
    act: 'kpa',
    actShort: 'Kodeks postępowania administracyjnego',
    art: '127',
    path: ['Dział VI', 'Odwołania'],
    text: 'Od decyzji wydanej w pierwszej instancji służy stronie odwołanie do organu wyższego stopnia.',
    tokens: ['decyzji', 'odwolanie', 'organu']
  },
  {
    id: 'kp-art-36',
    act: 'kp',
    actShort: 'Kodeks pracy',
    art: '36',
    path: ['Dział drugi', 'Rozwiązanie umowy o pracę'],
    text: 'Okres wypowiedzenia umowy o pracę zawartej na czas nieokreślony wynosi dwa tygodnie, jeżeli pracownik był zatrudniony krócej niż sześć miesięcy.',
    tokens: ['okres', 'wypowiedzenia', 'praca']
  }
];

describe('normalizacja i tokenizacja', () => {
  it('usuwa diakrytyki i interpunkcję', () => {
    expect(normalize('Rozwiązanie umowy o pracę!')).toBe('rozwiazanie umowy o prace');
  });

  it('usuwa stopwords i krótkie tokeny', () => {
    expect(tokenize('co to jest umowa o pracę')).toEqual(['umowa', 'prace']);
  });

  it('rozszerza synonimy prawne', () => {
    const expanded = expandTokens(['zwolnienie']);
    expect(expanded).toContain('zwolnienie');
    expect(expanded).toContain('rozwiazanie');
  });
});

describe('wykrywanie zapytania o artykuł', () => {
  it('rozpoznaje numer i podpowiedź aktu', () => {
    expect(detectArticleQuery('art. 415 kc')).toEqual({ art: '415', actHint: 'kc' });
    expect(detectArticleQuery('art 127 KPA')).toEqual({ art: '127', actHint: 'KPA' });
    expect(detectArticleQuery('art. 14b ordynacja')).toEqual({ art: '14 b', actHint: 'ordynacja' });
  });

  it('zwraca null dla zwykłego zapytania', () => {
    expect(detectArticleQuery('reklamacja konsumencka')).toBeNull();
  });
});

describe('wyszukiwanie deterministyczne', () => {
  it('trafia po numerze artykułu', () => {
    const hits = searchChunks(chunks, 'art. 415 kc');
    expect(hits[0]?.chunk.id).toBe('kc-art-415');
    expect(hits[0]?.matchedBy).toBe('article');
  });

  it('trafia po frazie i zwraca snippet', () => {
    const hits = searchChunks(chunks, 'odwołanie do organu');
    expect(hits[0]?.chunk.art).toBe('127');
    expect(hits[0]?.snippet.length).toBeGreaterThan(0);
  });

  it('trafia po synonimie', () => {
    const hits = searchChunks(chunks, 'zwolnienie z pracy');
    expect(hits.some((h) => h.chunk.art === '36')).toBe(true);
  });

  it('odmawia, gdy brak podstawy', () => {
    const hits = searchChunks(chunks, 'lot w kosmos i podatek od planetoid');
    expect(hits).toHaveLength(0);
  });

  it('filtruje po akcie', () => {
    const hits = searchChunks(chunks, 'odwołanie', { act: 'kpa' });
    expect(hits.every((h) => h.chunk.act === 'kpa')).toBe(true);
  });

  it('wyniki nie zależą od nieużywanego pola tokens (20 zapytań)', () => {
    const withoutTokens = chunks.map(({ tokens: _tokens, ...chunk }) => chunk);
    const queries = [
      'art. 415 kc',
      'odszkodowanie',
      'szkoda',
      'wina',
      'odwołanie od decyzji',
      'decyzja administracyjna',
      'organ wyższego stopnia',
      'wypowiedzenie umowy',
      'okres wypowiedzenia',
      'pracownik',
      'zatrudnienie',
      'umowa o pracę',
      'sześć miesięcy',
      'dwa tygodnie',
      'kodeks cywilny',
      'kodeks pracy',
      'kpa',
      'art. 127',
      'nie ma takiego przepisu',
      'reklamacja',
    ];
    for (const query of queries) {
      const clean = (hits: ReturnType<typeof searchChunks>) =>
        hits.map(({ score, matchedBy, snippet, chunk }) => ({
          score,
          matchedBy,
          snippet,
          chunk: { id: chunk.id, act: chunk.act, actShort: chunk.actShort, art: chunk.art, path: chunk.path, text: chunk.text },
        }));
      expect(clean(searchChunks(withoutTokens, query)), query).toEqual(clean(searchChunks(chunks, query)));
    }
  });
});

describe('wykrywanie wysokiego ryzyka', () => {
  it('rozpoznaje zatrzymanie i przemoc', () => {
    const cats = highRiskCategories('zatrzymanie przez policję i przemoc domowa');
    expect(cats.length).toBeGreaterThan(0);
    expect(cats.join(' ')).toMatch(/zatrzymanie|przemoc/);
  });

  it('nie oznacza zwykłego zapytania', () => {
    expect(highRiskCategories('reklamacja butów')).toHaveLength(0);
  });
});
