/** docs/GRAPH.md z danych grafu. Bez dat generowania — ten sam graf daje ten sam plik. */
const esc = (s) => String(s).replace(/\\/g, '\\\\').replace(/\|/g, '\\|').replace(/\s+/g, ' ');
const table = (head, rows) => `| ${head.join(' | ')} |\n|${head.map(() => ' --- ').join('|')}|\n${rows.map((r) => `| ${r.map(esc).join(' | ')} |`).join('\n')}`;
const tally = (list, key) => {
  const m = new Map();
  for (const x of list) m.set(key(x), (m.get(key(x)) ?? 0) + 1);
  return [...m].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
};

export function renderMarkdown(g) {
  const label = new Map(g.nodes.map((n) => [n.id, n.label]));
  const legal = g.edges.filter((e) => e.origin === 'przepis' && e.from !== e.to);
  const inner = g.edges.filter((e) => e.flags?.includes('cel_niewskazany'));
  const subsidiary = legal.filter((e) => e.type === 'posilkowe');
  const hierarchy = new Map(g.edges.filter((e) => ['nadrzednosc', 'zrodla_prawa', 'pierwszenstwo_umowy_przed_ustawa'].includes(e.type)).map((e) => [e.quote, e]));
  const external = tally(legal.filter((e) => e.to.startsWith('ext:')), (e) => e.to);
  const unamended = g.nodes.filter((n) => n.kind === 'akt' && !g.edges.some((e) => e.type === 'nowelizacja' && e.to === n.id)).map((n) => n.label);
  return `# Graf powiązań ePapug

> Plik generowany przez \`npm run graph\`. Nie edytuj ręcznie. Stan korpusu: ${g.meta.corpusDate}. Hash grafu: \`${g.meta.hash}\`.
>
> **Informacja, nie porada prawna.** Graf jest niepełny i nieprzejrzany przez prawnika. Brak krawędzi nie oznacza braku związku. Typ relacji pochodzi z frazy w tym samym zdaniu; zakresu tej frazy parser nie analizuje. Decyzje: [ADR-0005](ADR/0005-graf-powiazan.md). Dane: [GRAPH.json](GRAPH.json). Diagram: [graph/hierarchy.html](graph/hierarchy.html). Analiza graphify: [graphify/GRAPH_REPORT.md](graphify/GRAPH_REPORT.md).

## Liczby

Razem: ${g.nodes.length} węzłów, ${g.edges.length} krawędzi.

${table(['Węzły', 'Liczba'], tally(g.nodes, (n) => n.kind))}

${table(['Typ krawędzi', 'Liczba'], tally(g.edges, (e) => e.type))}

${table(['Pochodzenie', 'Liczba'], tally(g.edges, (e) => e.origin))}

## Hierarchia (cytaty z Konstytucji)

${table(['Relacja', 'Podstawa', 'Cytat'], [...hierarchy.values()].map((e) => [e.type, `Konstytucja art. ${e.fromArticle}`, e.quote]))}

Nadrzędność z art. 8 nie oznacza, że ktokolwiek zbadał zgodność ustaw z Konstytucją. Pierwszeństwo kodeksu przed inną ustawą: **nieustalona — wymaga prawnika** (parser nie ma przepisu do zacytowania).

## Pary materialne ↔ procesowe

Liczby to odesłania z tekstu. Samej kwalifikacji pary żaden przepis tu nie cytuje.

${table(['Para', 'Charakter (opis redakcyjny)', '1 → 2', '2 → 1', 'Frazy (przykłady)', 'Kwalifikacja pary'], g.pairs.map((p) => [`${label.get(`act:${p.a}`)} / ${label.get(`act:${p.b}`)}`, p.label, p.aToB.count, p.bToA.count, [...p.aToB.signals.slice(0, 2), ...p.bToA.signals.slice(0, 2)].join('; ') || '—', p.status]))}

## Najczęstsze odesłania między dokumentami (z tekstu przepisów)

${table(['Z', 'Do', 'Krawędzie'], tally(legal, (e) => `${e.from}\u0000${e.to}`).slice(0, 25).map(([k, n]) => [...k.split('\u0000').map((id) => label.get(id)), n]))}

## Stosowanie posiłkowe między aktami (lex generalis w zakresie zdania)

${table(['Przepis', 'Cel', 'Cytat'], subsidiary.map((e) => [`${label.get(e.from)} art. ${e.fromArticle}`, label.get(e.to), e.quote]))}

Typy \`odpowiednie\`, \`wylaczenie\`, \`w_zwiazku\` i ich cytaty: [GRAPH.json](GRAPH.json).

## Klauzule posiłkowe bez nazwanego aktu

Krawędź akt → ten sam akt z flagą \`cel_niewskazany\`. Zwykle chodzi o przepisy tego samego aktu (art. 750 KC: o zleceniu; art. 239 Ordynacji: o odwołaniach), ale bywa inaczej (art. 89 KPK: postępowanie cywilne). Celu nie ustalamy automatycznie.

${table(['Przepis', 'Cytat (skrócony)'], inner.map((e) => [`${label.get(e.from)} art. ${e.fromArticle}`, e.quote.slice(0, 200)]))}

Pozostałe relacje lex specialis / lex generalis: **nieustalona — wymaga prawnika**.

## Akty spoza korpusu

${external.length} węzłów zewnętrznych cytowanych w przepisach; 30 najczęstszych. Tytuły są wycięte z tekstu i bywają skrócone, więc jeden akt może mieć dwa węzły.

${table(['Akt (poza korpusem)', 'Krawędzie'], external.slice(0, 30).map(([id, n]) => [label.get(id), n]))}

## Luki

${g.gaps.map((x) => `- **${label.get(`act:${x.act}`)}**, art. ${x.from}–${x.to}: ${x.note}.`).join('\n')}
- Pominięte wzmianki o aktach w przypisach o zmianach: ${g.excluded.footnotes}.
- Nierozstrzygnięte odesłania (wskazany artykuł nie istnieje w korpusie): ${g.unresolved.length}.
- Listy z 400 pozycjami są obcięte (flaga \`lista_obcieta\`). Akty bez krawędzi nowelizacji w metadanych: ${unamended.join(', ') || 'brak'}.
- Parser nie rozwiązuje „tej ustawy”, skrótów zdefiniowanych w akcie, odesłań opisowych („odrębne przepisy”) ani odesłań wewnątrz aktu poza klauzulami posiłkowymi.
- Indeks górny sklejony z numerem (art. 23¹ zapisany jako „231”) może wskazać istniejący artykuł o tym numerze. Przed użyciem krawędzi sprawdź cytat w tekście źródłowym.

Pierwsze 40 nierozstrzygniętych:

${table(['Skąd', 'Cel', 'Artykuł', 'Powód'], g.unresolved.slice(0, 40).map((u) => [`${label.get(u.from)}${u.fromArticle ? ` art. ${u.fromArticle}` : ''}`, label.get(u.to) ?? u.to, u.article, u.reason]))}
`;
}
