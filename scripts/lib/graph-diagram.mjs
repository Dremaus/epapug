/** docs/graph/hierarchy.html — samodzielny diagram: hierarchia z cytatami i macierz odesłań akt → akt. */
const h = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ABBR = {
  konstytucja: 'Konst.', kc: 'KC', kpc: 'KPC', kk: 'KK', kpk: 'KPK', kkw: 'KKW', kw: 'KW', 'kpk-wykroczenia': 'KPW', kp: 'KP', kpa: 'KPA',
  ppsa: 'PPSA', 'ordynacja-podatkowa': 'Ord.', kro: 'KRO', ksh: 'KSH', 'prawo-przedsiebiorcow': 'PP', 'prawa-konsumenta': 'UPK',
  'system-ubezpieczen-spolecznych': 'SUS', uodo: 'UODO', 'dostep-do-informacji-publicznej': 'UDIP', 'prawo-o-ruchu-drogowym': 'PRD'
};
// Jeden odcień, od jasnego do ciemnego (skala sekwencyjna); liczba w komórce niesie wartość bez koloru.
const STEPS = [[1, '#e3edf7', '#14212e'], [5, '#bcd4ec', '#14212e'], [15, '#86b0dd', '#14212e'], [40, '#2f6aa8', '#ffffff'], [Infinity, '#163f6b', '#ffffff']];

export function renderDiagram(g) {
  const label = new Map(g.nodes.map((n) => [n.id, n.label]));
  const acts = Object.keys(ABBR).filter((s) => label.has(`act:${s}`));
  const count = new Map();
  for (const e of g.edges) {
    if (e.origin !== 'przepis' || e.from === e.to) continue;
    count.set(`${e.from}|${e.to}`, (count.get(`${e.from}|${e.to}`) ?? 0) + 1);
  }
  const quote = (type) => g.edges.find((e) => e.type === type);
  const level = (title, items, e) =>
    `<li><div class="box"><strong>${h(title)}</strong>${items ? `<p>${h(items)}</p>` : ''}${e ? `<blockquote>„${h(e.quote.replace(/\s+/g, ' '))}” <cite>Konstytucja, art. ${h(e.fromArticle)}</cite></blockquote>` : ''}</div></li>`;
  const cell = (a, b) => {
    const n = count.get(`act:${a}|act:${b}`);
    if (a === b) return '<td class="self" aria-label="ten sam akt">·</td>';
    if (!n) return '<td></td>';
    const [, bg, fg] = STEPS.find(([max]) => n <= max);
    return `<td style="background:${bg};color:${fg}" title="${h(`${label.get(`act:${a}`)} → ${label.get(`act:${b}`)}: ${n}`)}">${n}</td>`;
  };
  return `<!DOCTYPE html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>ePapug — hierarchia i odesłania między aktami</title>
<style>
body{font:16px/1.5 system-ui,sans-serif;color:#14212e;background:#fff;margin:0 auto;padding:1rem;max-width:70rem}
ol{list-style:none;padding:0;margin:0}ol>li+li::before{content:"▼";display:block;text-align:center;color:#5a6672}
.box{border:2px solid #14212e;border-radius:4px;padding:.6rem .9rem;overflow-wrap:anywhere}
blockquote{margin:.4rem 0 0;font-size:.9rem;border-left:3px solid #86b0dd;padding-left:.7rem}
.note{border:2px dashed #8a5a00;padding:.6rem .9rem}
.scroll{overflow-x:auto}table{border-collapse:collapse;font-size:.8rem}th,td{border:1px solid #c8cfd6;padding:.25rem .4rem;text-align:center;min-width:2rem}
th[scope=row]{text-align:left;white-space:nowrap;position:sticky;left:0;background:#fff}.self{color:#5a6672}
</style></head><body>
<h1>Hierarchia źródeł prawa i odesłania między aktami</h1>
<p>Stan korpusu: ${h(g.meta.corpusDate)}. Informacja, nie porada prawna; graf nieprzejrzany przez prawnika i niepełny.</p>
<h2>Hierarchia — tylko to, co da się zacytować</h2>
<ol>
${level('Konstytucja RP', '', quote('nadrzednosc'))}
${level('Ratyfikowane umowy międzynarodowe (poza korpusem)', 'Pierwszeństwo przed ustawą dotyczy umów ratyfikowanych za zgodą wyrażoną w ustawie.', quote('pierwszenstwo_umowy_przed_ustawa'))}
${level('Ustawy, w tym kodeksy', acts.filter((s) => s !== 'konstytucja').map((s) => label.get(`act:${s}`)).join(' · '))}
${level('Rozporządzenia (poza korpusem)', 'Kolejność źródeł prawa powszechnie obowiązującego:', quote('zrodla_prawa'))}
</ol>
<p class="note">Nadrzędność kodeksu nad inną ustawą oraz kwalifikacja par materialne ↔ procesowe: <strong>nieustalona — wymaga prawnika</strong>.</p>
<h2>Odesłania z tekstu: wiersz odsyła do kolumny</h2>
<p>Liczba krawędzi. Ciemniejsze tło to większa liczba. Przewiń tabelę w bok na wąskim ekranie.</p>
<div class="scroll" tabindex="0" role="region" aria-label="Macierz odesłań"><table>
<thead><tr><th scope="col">z \ do</th>${acts.map((s) => `<th scope="col"><abbr title="${h(label.get(`act:${s}`))}">${h(ABBR[s])}</abbr></th>`).join('')}</tr></thead>
<tbody>${acts.map((a) => `<tr><th scope="row">${h(ABBR[a])}</th>${acts.map((b) => cell(a, b)).join('')}</tr>`).join('\n')}</tbody>
</table></div>
<h2>Skróty</h2>
<ul>${acts.map((s) => `<li>${h(ABBR[s])} — ${h(label.get(`act:${s}`))}</li>`).join('')}</ul>
</body></html>
`;
}
