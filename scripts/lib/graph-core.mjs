/**
 * Graf powiązań ePapug — czysta, deterministyczna funkcja (docs/ADR/0005-graf-powiazan.md).
 * Żadnego LLM: krawędź powstaje z tekstu przepisu (regex), z metadanych API Sejmu
 * albo z zapisu w danych redakcyjnych (źródła, wzory, procedury) — z dosłownym cytatem.
 */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

export const PARSER_VERSION = '3';
/** Źródło parsera wchodzi do klucza cache: zmiana kodu unieważnia zapisany graf. */
const parserSource = () => readFileSync(new URL(import.meta.url), 'utf8').split(String.fromCharCode(13)).join('');
const UNDETERMINED = 'nieustalona — wymaga prawnika';

const sha = (v) => `sha256:${createHash('sha256').update(JSON.stringify(v)).digest('hex')}`;
const byKey = (key) => (a, b) => (key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0);

/* ——— normalizacja z mapą pozycji ——— */

/** Usuwa dzielenia wyrazów, miękkie łączniki i nagłówki stron; map[i] = pozycja w oryginale. */
export function normalize(original) {
  const skip = new Uint8Array(original.length);
  const drop = (re) => {
    for (const m of original.matchAll(re)) skip.fill(1, m.index, m.index + m[0].length);
  };
  drop(/(?:Poz\.\s*\d+)?Dziennik\s*Ustaw(?:\s*Nr\s*\d+)?\s*[–-]\s*\d+\s*[–-](?:\s*Poz\.\s*\d+)?/g);
  drop(/(?<=\p{L})-\s+(?=\p{Ll})|­\s*/gu);
  let text = '';
  const map = [];
  for (let i = 0; i < original.length; i++) {
    if (skip[i]) continue;
    const ch = /\s/.test(original[i]) ? ' ' : original[i];
    if (ch === ' ' && text.endsWith(' ')) continue;
    text += ch;
    map.push(i);
  }
  return { text, map };
}

/* ——— cele: akty z korpusu i spoza niego ——— */

const CASES = '(?:u|ie|em|owi)?';
const NAMES = [
  ['act:konstytucja', 'Konstytucj(?:a|i|ę|ą)(?!\\p{L})'],
  ['act:kc', `Kodeks${CASES}\\s*cywiln\\p{L}+`],
  ['act:kpc', `Kodeks${CASES}\\s*postępowania\\s*cywilnego`],
  ['act:kkw', `Kodeks${CASES}\\s*karn\\p{L}+\\s*wykonawcz\\p{L}+`],
  ['act:kks', `Kodeks${CASES}\\s*karn\\p{L}+\\s*skarbow\\p{L}+`],
  ['act:kk', `Kodeks${CASES}\\s*karn(?:y|ego|ym|emu)(?!\\p{L})(?!\\s*(?:skarbow|wykonawcz))`],
  ['act:kpk', `Kodeks${CASES}\\s*postępowania\\s*karnego`],
  ['act:kpk-wykroczenia', `Kodeks${CASES}\\s*postępowania\\s*w\\s*sprawach\\s*o\\s*wykroczenia`],
  ['act:kw', `Kodeks${CASES}\\s*wykroczeń`],
  ['act:kp', `Kodeks${CASES}\\s*pracy`],
  ['act:kro', `Kodeks${CASES}\\s*rodzinn\\p{L}+\\s*i\\s*opiekuńcz\\p{L}+`],
  ['act:ksh', `Kodeks${CASES}\\s*spółek\\s*handlowych`],
  ['act:kpa', `Kodeks${CASES}\\s*postępowania\\s*administracyjnego`],
  ['ext:kodeks-handlowy', `Kodeks${CASES}\\s*handlow\\p{L}+`],
  ['act:kodeks-morski', `Kodeks${CASES}\\s*morsk\\p{L}+`],
  ['act:kodeks-wyborczy', `Kodeks${CASES}\\s*wyborcz\\p{L}+`],
  ['act:prawo-lotnicze', `Praw(?:o|a|em|ie)\\s*lotnicz\\p{L}+`],
  ['act:ordynacja-podatkowa', 'Ordynacj\\p{L}+\\s*podatkow\\p{L}+'],
  ['act:ppsa', 'Praw(?:o|a|em|ie)\\s*o\\s*postępowaniu\\s*przed\\s*sądami\\s*administracyjnymi'],
  ['act:prawo-o-ruchu-drogowym', 'Praw(?:o|a|em|ie)\\s*o\\s*ruchu\\s*drogowym'],
  ['act:prawo-przedsiebiorcow', 'Praw(?:o|a|em|ie)\\s*przedsiębiorców'],
  ['ext:rodo', 'rozporządzeni\\p{L}+(?:\\s*Parlamentu[^;]{0,60}?)?\\s*(?:\\(UE\\)\\s*)?(?:nr\\s*)?2016/679']
].map(([id, src]) => [id, new RegExp(`(?<!\\p{L})${src}`, 'giu')]);

const EXTERNAL_LABELS = {
  'ext:kks': 'Kodeks karny skarbowy',
  'ext:kodeks-handlowy': 'Kodeks handlowy',
  'ext:kodeks-morski': 'Kodeks morski',
  'ext:kodeks-wyborczy': 'Kodeks wyborczy',
  'ext:rodo': 'RODO — rozporządzenie 2016/679 (EUR-Lex)',
  'ext:rozporzadzenia': 'Rozporządzenia',
  'ext:umowy-miedzynarodowe': 'Ratyfikowane umowy międzynarodowe'
};

const MONTHS = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
const DATED = new RegExp(`(?<!\\p{L})ustaw\\p{L}*\\s*z\\s*dnia\\s*(\\d{1,2})\\s*(${MONTHS.join('|')})\\s*(\\d{4})\\s*r\\.\\s*[–—-]?\\s*`, 'giu');
const squash = (s) => s.toLowerCase().replace(/[^\p{L}\d]/gu, '');

/** Klucze aktów korpusu do dopasowania „ustawy z dnia D r. – Tytuł”. */
function datedKeys(acts) {
  return acts.flatMap((a) => {
    const m = a.title.match(/z dnia (\d{1,2}) (\p{L}+) (\d{4}) r\.\s*[–-]?\s*(.*)/u);
    return m ? [{ id: `act:${a.slug}`, date: `${m[3]}-${m[2]}-${m[1]}`, title: squash(m[4]) }] : [];
  });
}

/** Długość prefiksu `s`, który zawiera `count` liter i cyfr. */
function prefixLength(s, count) {
  let n = 0;
  let i = 0;
  while (i < s.length && n < count) if (/[\p{L}\d]/u.test(s[i++])) n++;
  return i;
}

function findMentions(text, keys, external) {
  const found = [];
  for (const m of text.matchAll(DATED)) {
    const date = `${m[3]}-${m[2].toLowerCase()}-${m[1]}`;
    const head = m.index + m[0].length;
    const after = text.slice(head, head + 260);
    const own = keys
      .filter((k) => k.date === date && squash(after).startsWith(k.title))
      .sort((a, b) => b.title.length - a.title.length)[0];
    if (own) {
      found.push({ id: own.id, start: m.index, end: head + prefixLength(after, own.title.length) });
      continue;
    }
    const title = after.split(/\(|,|;|\)| oraz | lub | albo | stosuje| nie | składa| w brzmieniu|\.(?= |$)/u)[0].trim().slice(0, 140);
    if (!title) continue;
    const month = String(MONTHS.indexOf(m[2].toLowerCase()) + 1).padStart(2, '0');
    const id = `ext:ustawa-${m[3]}-${month}-${m[1].padStart(2, '0')}-${squash(title).slice(0, 24)}`;
    external.set(id, [...(external.get(id) ?? []), `Ustawa z dnia ${m[1]} ${m[2]} ${m[3]} r. ${title}`]);
    found.push({ id, start: m.index, end: head + title.length });
  }
  for (const [id, re] of NAMES) {
    for (const m of text.matchAll(re)) {
      const start = m.index;
      const end = start + m[0].length;
      if (!found.some((f) => start < f.end && end > f.start)) found.push({ id, start, end });
    }
  }
  const sorted = found.sort((a, b) => a.start - b.start || b.end - a.end);
  const kept = [];
  for (const f of sorted) {
    if (kept.some((p) => f.start < p.end && f.end > p.start)) continue;
    kept.push(f);
  }
  return kept;
}

/* ——— numery artykułów przed nazwą aktu ——— */

const TOKEN = /\s+|art\.|\d+[a-z]{0,4}(?:\[\d+\])?|§|ust\.|pkt|lit\.|zdani\p{L}+|pierwsz\p{L}+|drugi\p{L}*|trzeci\p{L}*|[–—-]|,|\)|oraz(?!\p{L})|lub(?!\p{L})|albo(?!\p{L})|i(?!\p{L})|[a-z](?=\))/uy;

function tokenize(s) {
  const out = [];
  let at = 0;
  while (at < s.length) {
    TOKEN.lastIndex = at;
    const m = TOKEN.exec(s);
    if (!m) return null;
    at = TOKEN.lastIndex;
    if (m[0].trim()) out.push(m[0]);
  }
  return out;
}

/** Lista „art. …” bezpośrednio przed pozycją `at`: { start, refs: [{ from, to? }] }. */
function articleList(text, at) {
  const base = Math.max(0, at - 320);
  const head = text.slice(base, at).replace(/\s*(?:ustaw\p{L}*\s*)?$/u, '');
  for (const m of head.matchAll(/(?<!\p{L})art\./gu)) {
    const tokens = tokenize(head.slice(m.index));
    if (!tokens) continue;
    const refs = [];
    let mode = 'art';
    let range = false;
    for (const t of tokens) {
      if (t === 'art.') mode = 'art';
      else if (t === '§' || t === 'ust.' || t === 'pkt' || t === 'lit.') mode = 'unit';
      else if (/^[–—-]$/.test(t)) range = mode === 'art';
      else if (/^\d/.test(t) && mode === 'art') {
        if (range && refs.length) refs[refs.length - 1].to = t;
        else refs.push({ from: t });
        range = false;
      }
    }
    return { start: base + m.index, refs };
  }
  return null;
}

function resolveArticles(targetSlug, refs, numbers) {
  const index = numbers.get(targetSlug);
  const ok = [];
  const missing = [];
  const flags = [];
  const one = (n) => {
    if (index.has(n)) return ok.push(index.get(n));
    const bracket = n.match(/^(\d+[a-z]*)\[\d+\]$/);
    if (bracket && index.has(bracket[1])) {
      flags.push('indeks_gorny_scalony');
      return ok.push(index.get(bracket[1]));
    }
    return missing.push(n);
  };
  for (const r of refs) {
    one(r.from);
    if (!r.to) continue;
    const a = parseInt(r.from, 10);
    const b = parseInt(r.to, 10);
    if (b > a && b - a <= 60) {
      for (const n of index.values()) {
        const v = parseInt(n, 10);
        if (v > a && v < b) ok.push(n);
      }
      flags.push('z_zakresu');
    }
    one(r.to);
  }
  return { ok: [...new Set(ok)], missing, flags: [...new Set(flags)] };
}

/* ——— typ relacji z frazy w zdaniu ——— */

const SUBSIDIARY = /nieuregulowan\p{L}*|nieunormowan\p{L}*|(?:nie\s*)?(?:są|jest)\s*uregulowan\p{L}*(?=[^.]*innymi przepisami)|nie\s*uregulowan\p{L}*/u;
const SIGNALS = [
  ['wylaczenie', /nie\s*stosuje\s*się|nie\s*(?:ma|mają)\s*zastosowania/u],
  ['posilkowe', SUBSIDIARY],
  ['odpowiednie', /stosuje\s*się\s*(?:\p{L}+\s*){0,2}?odpowiednio|odpowiednio\s*stosuje\s*się|odpowiedni\p{L}*\s*zastosowanie|stosuj\p{L}*\s*odpowiednio|odpowiednio\s*przepis\p{L}*/u],
  ['w_zwiazku', /w\s*związku\s*z\s*art\./u]
];

/** Akt wymieniony tylko opisowo („o którym mowa w …”) nie jest przedmiotem frazy o stosowaniu. */
const DESCRIPTIVE = /(?:o\s*któr\p{L}+\s*mowa\s*w|określon\p{L}+\s*w|wymienion\p{L}+\s*w|przewidzian\p{L}+\s*w|w\s*rozumieniu|zgodnie\s*z)(?:\s*przepisach|\s*rozdzia\p{L}+\s*[\dIVXL]+\p{L}?)?\s*$/u;

/** Typ z frazy w zdaniu; przy „nie stosuje się” obok „odpowiednio” nie zgadujemy. */
function classify(sentence) {
  if (sentence.length > 900) return { type: 'odeslanie' };
  const hits = SIGNALS.map(([type, re]) => ({ type, match: sentence.match(re) })).filter((h) => h.match);
  if (hits.some((h) => h.type === 'wylaczenie') && hits.some((h) => h.type === 'odpowiednie')) return { type: 'odeslanie', ambiguous: true };
  return hits[0] ?? { type: 'odeslanie' };
}

const BOUNDARY = /(?<!(?:art|ust|pkt|lit|poz|późn|zm| r|Dz|nr|zd))[.;](?=\s+(?:§|\p{Lu}|\d+[a-z]?[).]))/gu;

function sentences(text) {
  const out = [];
  let start = 0;
  for (const m of text.matchAll(BOUNDARY)) {
    out.push([start, m.index + 1]);
    start = m.index + 1;
  }
  out.push([start, text.length]);
  return out;
}

const FOOTNOTE_BEFORE = /(?:W brzmieniu|Dodan\p{L}+ przez|Ze zmian\p{L}+ wprowadzon|Uchylon\p{L}+ przez|Zmiany(?: tekstu jednolitego)? wymienion|Niniejsz\p{L}+ ustaw\p{L}+ (?:wdraża|dokonuje|służy)|Utracił\p{L}* moc|\d+\) Przez art\.)[^;]{0,220}$/u;
/** Nazwa aktu będąca częścią tytułu innej ustawy („o zmianie Kodeksu cywilnego”). */
const IN_TITLE = /(?:o\s*zmianie(?:\s*ustawy)?(?:\s*[–-])?|wprowadzając\p{L}+(?:\s*ustawę)?(?:\s*[–-])?)\s*$/u;
const FOOTNOTE_AFTER = /^[^;]{0,220}?któr[ay] (?:weszła|wszedł|wejdzie) w życie|^[^;]{0,220}?; wejdzie w życie/u;

/** Odesłania z jednego artykułu: { edges, unresolved, footnotes }. */
function parseArticle(ctx, act, article) {
  const self = `act:${act.slug}`;
  const { text, map } = normalize(article.text);
  const literal = (s, e) => {
    while (text[s] === ' ') s++;
    while (text[e - 1] === ' ') e--;
    return article.text.slice(map[s], map[e - 1] + 1);
  };
  const stateDate = act.validFrom ?? ctx.corpusDate;
  const origin = act.slug === 'konstytucja' ? 'konstytucja' : 'przepis';
  const edges = [];
  const unresolved = [];
  let footnotes = 0;
  const parts = sentences(text);
  const mentions = findMentions(text, ctx.keys, ctx.external);
  const edge = (to, type, toArticles, quote, extra = {}) =>
    edges.push({ from: self, fromArticle: article.number, to, toArticles, type, origin, quote, stateDate, ...extra });

  for (const mention of mentions) {
    if (FOOTNOTE_BEFORE.test(text.slice(Math.max(0, mention.start - 260), mention.start)) || FOOTNOTE_AFTER.test(text.slice(mention.end, mention.end + 260))) {
      footnotes++;
      continue;
    }
    if (mention.id === self || IN_TITLE.test(text.slice(Math.max(0, mention.start - 60), mention.start))) continue;
    const list = articleList(text, mention.start);
    const refStart = list?.start ?? mention.start;
    const [sStart] = parts.find(([a, b]) => refStart >= a && refStart < b) ?? [0];
    const [, sEnd] = parts.find(([a, b]) => mention.end > a && mention.end <= b) ?? [0, text.length];
    const descriptive = DESCRIPTIVE.test(text.slice(Math.max(0, refStart - 80), refStart));
    const { type, match, ambiguous } = descriptive ? { type: 'odeslanie' } : classify(text.slice(sStart, sEnd));
    const signal = match?.[0];
    const signalAt = match ? [sStart + match.index, sStart + match.index + match[0].length] : null;
    let qStart = Math.max(sStart, refStart - 160);
    let qEnd = Math.min(sEnd, mention.end + 120);
    if (signalAt) {
      qStart = Math.min(qStart, signalAt[0]);
      qEnd = Math.max(qEnd, signalAt[1]);
    }
    while (qStart > sStart && text[qStart - 1] !== ' ') qStart--;
    while (qEnd < sEnd && text[qEnd] !== ' ') qEnd++;
    const quote = literal(qStart, qEnd);
    let toArticles = [];
    let flags = ambiguous ? ['wiele_fraz'] : [];
    if (list?.refs.length && mention.id.startsWith('act:')) {
      const res = resolveArticles(mention.id.slice(4), list.refs, ctx.numbers);
      toArticles = res.ok;
      flags = [...flags, ...res.flags];
      for (const n of res.missing) {
        const kroGap = mention.id === 'act:kro' && parseInt(n, 10) >= 5 && parseInt(n, 10) <= 40;
        unresolved.push({ from: self, fromArticle: article.number, to: mention.id, article: n, quote, reason: kroGap ? 'luka korpusu: KRO art. 5–40' : 'brak artykułu o tym numerze w korpusie (możliwy indeks górny sklejony z numerem)' });
      }
      if (!toArticles.length) continue;
    }
    edge(mention.id, type, toArticles, quote, { ...(signal ? { signal } : {}), ...(flags.length ? { flags } : {}) });
  }

  // Klauzule posiłkowe wewnątrz aktu (np. art. 750 KC): zdanie bez nazwy innego aktu.
  for (const [a, b] of parts) {
    if (mentions.some((m) => m.start >= a && m.start < b && m.id !== self)) continue;
    const sentence = text.slice(a, b);
    const sig = sentence.match(SUBSIDIARY);
    if (!sig || sentence.length > 900 || !/zastosowanie|stosuj\p{L}*/u.test(sentence) || !/przepis/iu.test(sentence)) continue;
    edge(self, 'posilkowe', [], literal(a, b), { signal: sig[0], flags: ['cel_niewskazany'] });
  }
  return { edges, unresolved, footnotes };
}

function context(input) {
  return {
    corpusDate: input.corpusDate,
    keys: datedKeys(input.acts),
    external: new Map(),
    numbers: new Map(input.acts.map((a) => [a.slug, new Map(a.articles.map((x) => [x.number.replace(/\s/g, ''), x.number]))]))
  };
}

export function extractFromArticle(input, act, article) {
  return parseArticle(context(input), act, article);
}

/* ——— hierarchia z Konstytucji ——— */

function constitutionEdges(ctx, acts) {
  const k = acts.find((a) => a.slug === 'konstytucja');
  if (!k) return [];
  const quoteFrom = (number, re) => {
    const article = k.articles.find((x) => x.number === number);
    const n = normalize(article.text);
    const m = n.text.match(re);
    if (!m) throw new Error(`Konstytucja art. ${number}: brak oczekiwanego fragmentu`);
    return article.text.slice(n.map[m.index], n.map[m.index + m[0].length - 1] + 1);
  };
  const base = { from: 'act:konstytucja', toArticles: [], origin: 'konstytucja', stateDate: k.validFrom ?? ctx.corpusDate };
  const top = quoteFrom('8', /Konstytucja jest najwyższym prawem[^.]*\./u);
  const list = quoteFrom('87', /Źródłami powszechnie obowiązującego[^.]*\./u);
  const priority = quoteFrom('91', /Umowa międzynarodowa ratyfikowana za uprzednią[^.]*\./u);
  return [
    ...acts.filter((a) => a.slug !== 'konstytucja').map((a) => ({ ...base, fromArticle: '8', to: `act:${a.slug}`, type: 'nadrzednosc', quote: top, flags: ['nie_oznacza_badania_zgodnosci'] })),
    { ...base, fromArticle: '87', to: 'ext:rozporzadzenia', type: 'zrodla_prawa', quote: list },
    { ...base, fromArticle: '87', to: 'ext:umowy-miedzynarodowe', type: 'zrodla_prawa', quote: list },
    { ...base, fromArticle: '91', to: 'ext:umowy-miedzynarodowe', type: 'pierwszenstwo_umowy_przed_ustawa', quote: priority }
  ];
}

/* ——— źródła, wzory, procedury ——— */

const SOURCE_ACTS = [
  [/ustawy o prawach konsumenta/i, 'act:prawa-konsumenta'],
  [/ustawy o dostępie do informacji publicznej/i, 'act:dostep-do-informacji-publicznej'],
  [/ustawy o systemie ubezpieczeń społecznych/i, 'act:system-ubezpieczen-spolecznych'],
  [/Ordynacji podatkowej/i, 'act:ordynacja-podatkowa'],
  [/Konstytucji/i, 'act:konstytucja'],
  [/\bRODO\b(?!.*Karty)/, 'ext:rodo'],
  [/\bPPSA\b/, 'act:ppsa'],
  [/\bKPC\b/, 'act:kpc'],
  [/\bKPA\b/, 'act:kpa'],
  [/\bKRO\b/, 'act:kro'],
  [/\bKC\b/, 'act:kc'],
  [/k\.p\.(?!\p{L})/u, 'act:kp']
];
const SOURCE_NAME_START = /(?:ustawy|ustawa|Ordynacji|Konstytucji|Karty|RODO|PPSA|KPC|KPA|KRO|KC|k\.p\.|DMA|Pzp|TFUE)/;

function sourceRefs(quote) {
  const name = quote.match(SOURCE_NAME_START);
  if (!quote.startsWith('art.') || !name) return [];
  return quote
    .slice(4, name.index)
    .replace(/\b(?:ust\.|§|pkt|lit\.)\s*[\da-z]+|§\s*\d+|i nast\./g, '')
    .replace(/\((\d+)\)/g, '[$1]')
    .split(/,|\bi\b/)
    .map((p) => p.trim().split(/[–-]/))
    .filter(([from]) => /^\d/.test(from))
    .map(([from, to]) => ({ from, ...(to ? { to } : {}) }));
}

const externalId = (name) => `ext:${squash(name).slice(0, 48)}`;

function editorialEdges(ctx, input, unresolved) {
  const edges = [];
  const slugs = new Set(input.acts.map((a) => a.slug));
  const stateOf = (slug) => input.acts.find((a) => a.slug === slug)?.validFrom ?? ctx.corpusDate;
  const missing = (from, to, article, quote) =>
    unresolved.push({ from, fromArticle: null, to, article, quote, reason: 'brak artykułu o tym numerze w korpusie' });

  for (const s of input.sources) {
    for (const quote of s.relevantArticles) {
      let to = SOURCE_ACTS.find(([re]) => re.test(quote))?.[1];
      if (!to) {
        const name = quote.slice(quote.startsWith('art.') ? (quote.match(SOURCE_NAME_START)?.index ?? 0) : 0);
        to = externalId(name);
        ctx.external.set(to, [...(ctx.external.get(to) ?? []), name]);
      }
      let toArticles = [];
      let flags = [];
      if (to.startsWith('act:')) {
        const res = resolveArticles(to.slice(4), sourceRefs(quote), ctx.numbers);
        toArticles = res.ok;
        flags = res.flags;
        res.missing.forEach((n) => missing(`src:${s.id}`, to, n, quote));
      }
      edges.push({ from: `src:${s.id}`, fromArticle: null, to, toArticles, type: 'zrodlo_dotyczy', origin: 'rejestr_zrodel', quote, stateDate: s.accessedAt, ...(flags.length ? { flags } : {}) });
    }
  }

  for (const [list, prefix, type, origin] of [
    [input.templates, 'tpl', 'podstawa_wzoru', 'wzor'],
    [input.guides, 'guide', 'podstawa_procedury', 'procedura']
  ]) {
    for (const item of list) {
      const seen = new Set();
      for (const c of item.citations) {
        const quote = JSON.stringify(c);
        if (seen.has(quote)) continue;
        seen.add(quote);
        const from = `${prefix}:${item.id}`;
        const inCorpus = Boolean(c.actSlug) && slugs.has(c.actSlug);
        const to = inCorpus ? `act:${c.actSlug}` : c.actShort === 'RODO' ? 'ext:rodo' : externalId(c.actShort);
        if (!inCorpus && to !== 'ext:rodo') ctx.external.set(to, [...(ctx.external.get(to) ?? []), c.actShort]);
        let toArticles = [];
        if (inCorpus) {
          const res = resolveArticles(c.actSlug, [{ from: c.article.replace(/\s/g, '') }], ctx.numbers);
          toArticles = res.ok;
          res.missing.forEach((n) => missing(from, to, n, quote));
        }
        edges.push({ from, fromArticle: null, to, toArticles, type, origin, quote, stateDate: inCorpus ? stateOf(c.actSlug) : ctx.corpusDate });
      }
    }
  }
  return edges;
}

/* ——— nowelizacje z metadanych ——— */

function amendmentEdges(ctx, acts) {
  return acts.flatMap((a) => {
    const capped = a.amendments.length >= 400;
    return a.amendments
      .filter((r) => r.group === 'Akty zmieniające')
      .map((r) => ({
        from: `eli:${r.eli}`,
        fromArticle: null,
        to: `act:${a.slug}`,
        toArticles: [],
        type: 'nowelizacja',
        origin: 'metadane',
        quote: JSON.stringify(r),
        stateDate: ctx.corpusDate,
        ...(capped ? { flags: ['lista_obcieta'] } : {})
      }));
  });
}

/* ——— pary i luki ——— */

const PAIRS = [
  ['kc', 'kpc', 'materialny ↔ procesowy'],
  ['kk', 'kpk', 'materialny ↔ procesowy'],
  ['kk', 'kkw', 'materialny ↔ wykonawczy'],
  ['kpk', 'kkw', 'procesowy ↔ wykonawczy'],
  ['kw', 'kpk-wykroczenia', 'materialny ↔ procesowy'],
  ['kpa', 'ppsa', 'postępowanie administracyjne ↔ sądowoadministracyjne'],
  ['ordynacja-podatkowa', 'ppsa', 'postępowanie podatkowe ↔ sądowoadministracyjne']
];

function pairRows(edges) {
  return PAIRS.map(([a, b, label]) => {
    const dir = (x, y) => {
      const list = edges.filter((e) => e.from === `act:${x}` && e.to === `act:${y}`);
      return { count: list.length, signals: [...new Set(list.filter((e) => e.type !== 'odeslanie').map((e) => `${e.type}: art. ${e.fromArticle}`))] };
    };
    return { a, b, label, aToB: dir(a, b), bToA: dir(b, a), status: UNDETERMINED };
  });
}

/** Ciągi co najmniej 10 brakujących numerów podstawowych. */
function corpusGaps(acts) {
  return acts.flatMap((a) => {
    const present = new Set(a.articles.map((x) => x.numberBase));
    const max = Math.max(...present);
    const gaps = [];
    let from = null;
    for (let n = 1; n <= max; n++) {
      if (!present.has(n)) from ??= n;
      else if (from !== null) {
        if (n - from >= 10) gaps.push({ act: a.slug, from, to: n - 1, note: 'brak artykułów w korpusie — odesłań z tych i do tych artykułów graf nie zawiera' });
        from = null;
      }
    }
    return gaps;
  });
}

/** Ten sam akt zewnętrzny bywa wycięty z różną długością tytułu: scala przy tej samej dacie. */
function mergeExternalTitles(edges, external) {
  const dated = /^(ext:ustawa-\d{4}-\d{2}-\d{2}-)(.*)$/;
  const ids = [...external.keys()].filter((id) => dated.test(id)).sort((a, b) => a.length - b.length || (a < b ? -1 : 1));
  const canonical = new Map();
  for (const id of ids) {
    const [, date, title] = id.match(dated);
    const base = ids.find((other) => other !== id && other.startsWith(date) && title.startsWith(other.slice(date.length)) && other.length - date.length >= 8);
    if (base) canonical.set(id, canonical.get(base) ?? base);
  }
  for (const e of edges) e.to = canonical.get(e.to) ?? e.to;
}

/* ——— całość ——— */

export function inputHash(input) {
  const lists = [input.acts.map((a) => [a.slug, a.contentHash, a.articles.length, a.amendments]), input.sources, input.templates, input.guides];
  return sha([PARSER_VERSION, parserSource(), input.corpusDate, ...lists.map((l) => l.map((x) => JSON.stringify(x)).sort())]);
}

export function buildGraph(input) {
  const ctx = context(input);
  const acts = [...input.acts].sort(byKey((a) => a.slug));
  const ordered = { ...input, acts, sources: [...input.sources].sort(byKey((s) => s.id)), templates: [...input.templates].sort(byKey((t) => t.id)), guides: [...input.guides].sort(byKey((g) => g.id)) };
  const unresolved = [];
  let footnotes = 0;
  const textEdges = [];
  for (const act of acts) {
    for (const article of act.articles) {
      const r = parseArticle(ctx, act, article);
      textEdges.push(...r.edges);
      unresolved.push(...r.unresolved);
      footnotes += r.footnotes;
    }
  }
  mergeExternalTitles(textEdges, ctx.external);
  const edgeKey = (e) => [e.from, e.fromArticle ?? '', e.to, e.type, e.quote, e.toArticles.join(',')].join('|');
  const all = [...textEdges, ...constitutionEdges(ctx, acts), ...editorialEdges(ctx, ordered, unresolved), ...amendmentEdges(ctx, acts)];
  const edges = [...new Map(all.map((e) => [edgeKey(e), e])).values()].sort(byKey(edgeKey));

  const nodes = new Map();
  const add = (id, kind, label, extra = {}) => nodes.set(id, { id, kind, label, ...extra });
  for (const a of acts) add(`act:${a.slug}`, 'akt', a.shortTitle, { articles: a.articles.length, stateDate: a.validFrom ?? input.corpusDate });
  for (const s of ordered.sources) add(`src:${s.id}`, 'zrodlo', s.title, { sourceType: s.type });
  for (const t of ordered.templates) add(`tpl:${t.id}`, 'wzor', t.title);
  for (const g of ordered.guides) add(`guide:${g.id}`, 'procedura', g.title);
  const shortest = (list) => [...list].sort((a, b) => a.length - b.length || (a < b ? -1 : 1))[0];
  for (const e of edges) {
    for (const id of [e.from, e.to]) {
      if (nodes.has(id)) continue;
      if (id.startsWith('eli:')) add(id, 'akt_zmieniajacy', id.slice(4), { outsideCorpus: true });
      else add(id, 'akt_zewnetrzny', EXTERNAL_LABELS[id] ?? shortest(ctx.external.get(id) ?? [id]), { outsideCorpus: true, note: 'poza korpusem' });
    }
  }

  const body = {
    nodes: [...nodes.values()].sort(byKey((n) => n.id)),
    edges,
    unresolved: unresolved.sort(byKey((u) => JSON.stringify(u))),
    gaps: corpusGaps(acts),
    pairs: pairRows(edges),
    excluded: { footnotes }
  };
  return { meta: { parserVersion: PARSER_VERSION, corpusDate: input.corpusDate, inputHash: inputHash(input), hash: sha(body) }, ...body };
}

/** Zwięzłe dane dla widoku „Powiązane akty” (tylko tekst przepisów, bez nowelizacji i redakcji). */
export function relatedByAct(graph) {
  const label = new Map(graph.nodes.map((n) => [n.id, n.label]));
  const legal = graph.edges.filter((e) => (e.origin === 'przepis' || e.origin === 'konstytucja') && e.from !== e.to && e.type !== 'nadrzednosc');
  const group = (list, side) => {
    const map = new Map();
    for (const e of list) {
      const id = e[side];
      const g = map.get(id) ?? { id, label: label.get(id), outside: !id.startsWith('act:'), count: 0, types: {}, sample: null };
      g.count++;
      g.types[e.type] = (g.types[e.type] ?? 0) + 1;
      if (!g.sample || (g.sample.type === 'odeslanie' && e.type !== 'odeslanie')) g.sample = { type: e.type, from: e.from.slice(4), article: e.fromArticle, quote: e.quote };
      map.set(id, g);
    }
    return [...map.values()].sort((a, b) => b.count - a.count || (a.id < b.id ? -1 : 1));
  };
  const acts = {};
  for (const n of graph.nodes.filter((x) => x.kind === 'akt')) {
    acts[n.id.slice(4)] = {
      outgoing: group(legal.filter((e) => e.from === n.id), 'to'),
      incoming: group(legal.filter((e) => e.to === n.id), 'from'),
      gaps: graph.gaps.filter((g) => `act:${g.act}` === n.id).map((g) => `art. ${g.from}–${g.to}`)
    };
  }
  return { hash: graph.meta.hash, corpusDate: graph.meta.corpusDate, acts };
}
