import { describe, expect, it } from 'vitest';
import { DOMAIN_GRAPH, collectSlice, graphPrompt, graphSlice, validateGraph } from './domainGraph';

const REAL_COLLECTIONS = [
  'collection:akty',
  'collection:wzory-pism',
  'collection:procedury',
  'collection:kolekcje',
  'collection:komentarze',
  'collection:komentarze-otwarte',
  'collection:zrodla',
  'collection:orzecznictwo',
  'collection:terminy',
  'collection:moje-sprawy',
  'collection:typy-dokumentow'
];

describe('assistant/domainGraph — walidacja', () => {
  it('przyjmuje dostarczony graf i zawiera realne kolekcje', () => {
    expect(DOMAIN_GRAPH.version).toBe(1);
    const collections = DOMAIN_GRAPH.nodes.filter((node) => node.kind === 'collection').map((node) => node.id);
    expect(collections.sort()).toEqual([...REAL_COLLECTIONS].sort());
    expect(DOMAIN_GRAPH.nodes.some((node) => node.id === 'rule:cite-source')).toBe(true);
    expect(DOMAIN_GRAPH.nodes.some((node) => node.id === 'rule:no-user-visible-ai')).toBe(true);
    expect(DOMAIN_GRAPH.nodes.some((node) => node.id === 'concept:citation-id')).toBe(true);
  });

  it('odrzuca zły version, duplikat węzła, zwisającą krawędź i treść aktu w węźle', () => {
    expect(() => validateGraph({ ...DOMAIN_GRAPH, version: 2 })).toThrow(/version/);
    expect(() =>
      validateGraph({ ...DOMAIN_GRAPH, nodes: [...DOMAIN_GRAPH.nodes, DOMAIN_GRAPH.nodes[0]] })
    ).toThrow(/duplikat węzła/);
    expect(() =>
      validateGraph({
        ...DOMAIN_GRAPH,
        edges: [...DOMAIN_GRAPH.edges, { from: 'collection:akty', to: 'collection:nie-ma' }]
      })
    ).toThrow(/nieznany węzeł docelowy/);
    expect(() =>
      validateGraph({
        ...DOMAIN_GRAPH,
        nodes: DOMAIN_GRAPH.nodes.map((node, index) =>
          index === 0 ? { ...node, text: 'treść artykułu' } : node
        )
      })
    ).toThrow(/zabronione/);
  });

  it('odrzuca zadanie z entry spoza grafu i z limitem mniejszym niż entry', () => {
    expect(() =>
      validateGraph({
        ...DOMAIN_GRAPH,
        tasks: [{ id: 'x', label: 'X', entry: ['collection:nie-ma'], depth: 2, max_nodes: 24 }]
      })
    ).toThrow(/nieznany węzeł/);
    expect(() =>
      validateGraph({
        ...DOMAIN_GRAPH,
        tasks: [
          {
            id: 'x',
            label: 'X',
            entry: ['collection:akty', 'collection:zrodla'],
            depth: 2,
            max_nodes: 1
          }
        ]
      })
    ).toThrow(/max_nodes/);
  });
});

describe('assistant/domainGraph — wycinki zadań', () => {
  it('find-source zawiera regułę cytatu i realną kolekcję w limicie 24 węzłów', () => {
    const slice = graphSlice(DOMAIN_GRAPH, 'find-source');
    const ids = slice.nodes.map((node) => node.id);
    expect(ids).toContain('rule:cite-source');
    expect(slice.nodes.some((node) => node.kind === 'collection')).toBe(true);
    expect(ids).toContain('collection:akty');
    expect(slice.nodes.length).toBeLessThanOrEqual(24);
    expect(slice.task.depth).toBe(2);
    expect(slice.task.max_nodes).toBe(24);
    expect(slice.truncated).toBe(false);
  });

  it('draft-letter zawiera wzory, procedury i zakaz AI widocznego dla użytkownika', () => {
    const slice = graphSlice(DOMAIN_GRAPH, 'draft-letter');
    const ids = slice.nodes.map((node) => node.id);
    expect(ids).toContain('collection:wzory-pism');
    expect(ids).toContain('collection:procedury');
    expect(ids).toContain('rule:no-user-visible-ai');
    expect(ids).toContain('rule:cite-source');
    expect(slice.nodes.length).toBeLessThanOrEqual(24);
  });

  it('każdy węzeł grafu jest osiągalny z któregoś zadania', () => {
    const reached = new Set([
      ...graphSlice(DOMAIN_GRAPH, 'find-source').nodes.map((node) => node.id),
      ...graphSlice(DOMAIN_GRAPH, 'draft-letter').nodes.map((node) => node.id)
    ]);
    expect(DOMAIN_GRAPH.nodes.map((node) => node.id).filter((id) => !reached.has(id))).toEqual([]);
  });

  it('respektuje limit węzłów i oznacza obcięcie', () => {
    const slice = collectSlice(
      DOMAIN_GRAPH,
      ['collection:wzory-pism', 'collection:procedury'],
      2,
      3
    );
    expect(slice.nodes).toHaveLength(3);
    expect(slice.truncated).toBe(true);
    expect(slice.nodes.map((node) => node.id)).toEqual([
      'collection:wzory-pism',
      'collection:procedury',
      'collection:kolekcje'
    ]);
  });

  it('nieznane zadanie rzuca błąd', () => {
    expect(() => graphSlice(DOMAIN_GRAPH, 'nie-ma-takiego-zadania')).toThrow(/nieznane zadanie/);
  });
});

describe('assistant/domainGraph — prompt', () => {
  it('jest deterministyczny i zawiera reguły, kolekcje oraz granicę', () => {
    const slice = graphSlice(DOMAIN_GRAPH, 'find-source');
    const first = graphPrompt(slice);
    expect(graphPrompt(slice)).toBe(first);
    expect(first).toContain('rule:cite-source');
    expect(first).toContain('collection:akty');
    expect(first).toContain('Granica:');
    expect(first).toContain('Nie dodawaj AI widocznego dla użytkownika');
    expect(first).not.toContain('undefined');
  });
});
