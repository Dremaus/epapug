// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { buildGraph, extractFromArticle } from './lib/graph-core.mjs';
import { loadInput } from './lib/graph-input.mjs';
import { TEMPLATES } from '../src/data/templates';
import { GUIDES } from '../src/data/guides';

const input = loadInput(TEMPLATES, GUIDES);
const graph = buildGraph(input);
const acts = new Map(input.acts.map((a) => [a.slug, a]));
// Sufiksy literowe są w korpusie zapisane ze spacją („23 a”).
const textOf = (slug, n) => acts.get(slug).articles.find((a) => a.number === n)?.text;
const slugOf = (id) => id.replace(/^act:/, '');
const find = (from, art, to, type) => graph.edges.filter((e) => e.from === `act:${from}` && e.fromArticle === art && e.to === `act:${to}` && e.type === type);
const run = (slug, text) => extractFromArticle(input, acts.get(slug), { number: '1', text });

describe('graf: niezmienniki', () => {
  it('każda krawędź ma komplet pól', () => {
    expect(graph.edges.filter((e) => !e.from || !e.to || !e.type || !e.origin || !e.quote || !e.stateDate || !('fromArticle' in e))).toEqual([]);
  });

  it('cytat krawędzi z przepisu istnieje dosłownie w tekście artykułu', () => {
    const textEdges = graph.edges.filter((e) => e.origin === 'przepis' || e.origin === 'konstytucja');
    expect(textEdges.length).toBeGreaterThan(300);
    expect(textEdges.filter((e) => !textOf(slugOf(e.from), e.fromArticle)?.includes(e.quote))).toEqual([]);
  });

  it('cytat krawędzi z metadanych to rekord z amendments', () => {
    const meta = graph.edges.filter((e) => e.origin === 'metadane');
    expect(meta.length).toBeGreaterThan(500);
    expect(meta.filter((e) => !acts.get(slugOf(e.to)).amendments.some((r) => JSON.stringify(r) === e.quote))).toEqual([]);
  });

  it('cytat krawędzi redakcyjnej istnieje w rejestrze źródeł albo w podstawie prawnej', () => {
    const cited = (list, id, quote) => list.find((x) => x.id === id)?.citations.some((c) => JSON.stringify(c) === quote);
    const bad = graph.edges.filter((e) => {
      const id = e.from.slice(e.from.indexOf(':') + 1);
      if (e.origin === 'rejestr_zrodel') return !input.sources.find((s) => s.id === id)?.relevantArticles.includes(e.quote);
      if (e.origin === 'wzor') return !cited(input.templates, id, e.quote);
      if (e.origin === 'procedura') return !cited(input.guides, id, e.quote);
      return false;
    });
    expect(bad).toEqual([]);
  });

  it('brak krawędzi do nieistniejących artykułów i węzłów', () => {
    const ids = new Set(graph.nodes.map((n) => n.id));
    expect(graph.edges.filter((e) => !ids.has(e.from) || !ids.has(e.to))).toEqual([]);
    const bad = graph.edges.flatMap((e) => (e.to.startsWith('act:') ? e.toArticles.filter((n) => !textOf(slugOf(e.to), n)).map((n) => `${e.from} → ${e.to} ${n}`) : []));
    expect(bad).toEqual([]);
  });

  // Pełny graf korpusu (9 685 artykułów) budowany drugi raz; przy równoległych
  // workerach Vitest potrafi przekroczyć domyślne 5 s, więc limit jest jawny.
  it('ten sam korpus daje ten sam graf, niezależnie od kolejności wejścia', () => {
    const reversed = { ...input, acts: [...input.acts].reverse(), sources: [...input.sources].reverse(), templates: [...input.templates].reverse(), guides: [...input.guides].reverse() };
    expect(buildGraph(reversed).meta).toEqual(graph.meta);
  }, 20_000);

  it('zapisany docs/GRAPH.json i related.json są aktualne', () => {
    const saved = JSON.parse(readFileSync('docs/GRAPH.json', 'utf8'));
    expect(saved.meta.hash).toBe(graph.meta.hash);
    expect(saved.edges).toEqual(graph.edges);
    expect(JSON.parse(readFileSync('public/graph/related.json', 'utf8')).hash).toBe(graph.meta.hash);
  });
});

describe('graf: parser na przykładach', () => {
  it('rozpoznaje odesłanie z numerem artykułu mimo dzielenia wyrazu', () => {
    const { edges } = run('ksh', 'Stosuje się art. 415 Kodeksu cywil- nego.');
    expect(edges).toHaveLength(1);
    expect(edges[0]).toMatchObject({ to: 'act:kc', toArticles: ['415'], quote: 'Stosuje się art. 415 Kodeksu cywil- nego.' });
  });

  it('pomija przypisy o zmianach i je liczy', () => {
    const r = run('kc', 'Treść. W brzmieniu ustalonym przez art. 1 ustawy z dnia 17 listopada 1964 r. – Kodeks postępowania cywilnego.');
    expect(r.edges).toEqual([]);
    expect(r.footnotes).toBe(1);
  });

  it('nie linkuje „tej ustawy”', () => {
    expect(run('kc', 'Przepis art. 5 tej ustawy stosuje się odpowiednio.').edges).toEqual([]);
  });

  it('artykuł z KRO trafia do krawędzi po naprawie parsera (nie jest już luką)', () => {
    const r = run('kc', 'Stosuje się art. 31 Kodeksu rodzinnego i opiekuńczego.');
    expect(r.edges[0]).toMatchObject({ to: 'act:kro', toArticles: ['31'] });
    expect(r.unresolved).toEqual([]);
  });

  it('sufiks literowy bez spacji trafia w numer z korpusu', () => {
    expect(run('kc', 'Stosuje się art. 23a Kodeksu postępowania karnego.').edges[0].toArticles).toEqual(['23 a']);
  });

  it('nazwa kodeksu w tytule ustawy zmieniającej nie jest odesłaniem', () => {
    const r = run('prawa-konsumenta', 'Traci moc ustawa z dnia 27 lipca 2002 r. o szczególnych warunkach sprzedaży oraz o zmianie Kodeksu cywilnego.');
    expect(r.edges.map((e) => e.to)).not.toContain('act:kc');
  });

  it('klauzula posiłkowa bez nazwanego aktu ma flagę „cel niewskazany”', () => {
    const [e] = run('kpk', 'W kwestiach nieunormowanych stosuje się przepisy obowiązujące w postępowaniu cywilnym.').edges;
    expect(e.flags).toEqual(['cel_niewskazany']);
  });

  it('akt wymieniony opisowo („o których mowa w”) nie dostaje typu z frazy', () => {
    const [e] = run('kkw', 'Przepisy niniejszego rozdziału stosuje się odpowiednio do kar, o których mowa w rozdziale 66b Kodeksu postępowania karnego.').edges;
    expect(e).toMatchObject({ to: 'act:kpk', type: 'odeslanie' });
    expect(e.signal).toBeUndefined();
  });

  it('dwie sprzeczne frazy w zdaniu: bez typu, z flagą', () => {
    const [e] = run('kkw', 'Stosuje się odpowiednio przepisy Kodeksu postępowania cywilnego, z tym że art. 5 nie stosuje się.').edges;
    expect(e).toMatchObject({ type: 'odeslanie', flags: ['wiele_fraz'] });
  });

  it('Kodeks karny skarbowy jest teraz aktem korpusu, a nie węzłem zewnętrznym', () => {
    expect(run('kk', 'Przepisy Kodeksu karnego skarbowego stosuje się.').edges[0].to).toBe('act:kks');
  });

  it('akt spoza korpusu nadal staje się węzłem zewnętrznym', () => {
    expect(run('kk', 'Przepisy Kodeksu handlowego stosuje się.').edges[0].to).toBe('ext:kodeks-handlowy');
  });
});

describe('graf: znane relacje z korpusu', () => {
  it('klauzule posiłkowe i odpowiednie', () => {
    expect(find('ksh', '2', 'kc', 'posilkowe').length).toBeGreaterThan(0);
    expect(find('kp', '300', 'kc', 'posilkowe')).toHaveLength(1);
    expect(find('kkw', '1', 'kpk', 'posilkowe')).toHaveLength(1);
    expect(find('kc', '750', 'kc', 'posilkowe')).toHaveLength(1);
    expect(find('ordynacja-podatkowa', '239', 'ordynacja-podatkowa', 'posilkowe')).toHaveLength(1);
    const [kpw] = find('kpk-wykroczenia', '8', 'kpk', 'odpowiednie');
    expect(kpw.toArticles).toEqual(expect.arrayContaining(['2', '7', '8', '9', '23 a']));
  });

  it('nadrzędność Konstytucji cytowana z art. 8 dla wszystkich pozostałych aktów', () => {
    const e = graph.edges.filter((x) => x.type === 'nadrzednosc');
    expect(e).toHaveLength(input.acts.length - 1);
    expect(e[0].quote).toContain('najwyższym prawem');
  });

  it('luka KRO 5–40 została naprawiona w korpusie, a pary materialne–procesowe są nieustalone', () => {
    expect(graph.gaps.every((g) => g.act !== 'kro')).toBe(true);
    expect(graph.pairs.every((p) => p.status === 'nieustalona — wymaga prawnika')).toBe(true);
  });
});
