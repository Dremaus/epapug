#!/usr/bin/env node
/**
 * Buduje warstwę komentarzy do artykułów z zweryfikowanego rejestru źródeł.
 *
 * Zasada: nie kopiujemy treści publikacji i nie generujemy komentarzy modelem.
 * Mapujemy tylko te źródła, które w `public/sources.json` mają pole
 * `relevantArticles` wskazujące konkretny akt i artykuł (lub zakres).
 *
 * Rozróżniamy:
 *  - `single` — źródło wskazuje ten artykuł,
 *  - `list`   — źródło wskazuje kilka konkretnych artykułów,
 *  - `range`  — źródło obejmuje zakres, ale nie ma tezy do każdego artykułu.
 *
 * Zakres (`range`) nie jest liczony jako komentarz do artykułu. Dzięki temu
 * raport nie zawyża pokrycia.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const index = JSON.parse(readFileSync(path.join(ROOT, 'public', 'corpus', 'index.json'), 'utf8'));
const sources = JSON.parse(readFileSync(path.join(ROOT, 'public', 'sources.json'), 'utf8')).sources;

/** Kolejność ma znaczenie: dłuższe i bardziej szczegółowe nazwy najpierw. */
const ACT_PATTERNS = [
  [/Kodeks\s+karny\s+skarbowy|\bKKS\b/i, 'kks'],
  [/Kodeks\s+morski/i, 'kodeks-morski'],
  [/Kodeks\s+wyborczy/i, 'kodeks-wyborczy'],
  [/Prawo\s+lotnicze/i, 'prawo-lotnicze'],
  [/Kodeks\s+postępowania\s+administracyjnego|\bKPA\b/i, 'kpa'],
  [/Kodeks\s+rodzinny\s+i\s+opiekuńczy|\bKRO\b/i, 'kro'],
  [/Kodeks\s+postępowania\s+cywilnego|\bKPC\b/i, 'kpc'],
  [/Kodeks\s+cywilny|\bKC\b/i, 'kc'],
  [/Kodeks\s+pracy|k\.p\./i, 'kp'],
  [/Kodeks\s+karny\s+wykonawczy|\bKKW\b/i, 'kkw'],
  [/Kodeks\s+postępowania\s+karnego|\bKPK\b/i, 'kpk'],
  [/Kodeks\s+karny|\bKK\b/i, 'kk'],
  [/Kodeks\s+spółek\s+handlowych|\bKSH\b/i, 'ksh'],
  [/Kodeks\s+wykroczeń|\bKW\b/i, 'kw'],
  [/Kodeks\s+postępowania\s+w\s+sprawach\s+o\s+wykroczenia/i, 'kpk-wykroczenia'],
  [/Prawo\s+o\s+postępowaniu\s+przed\s+sądami\s+administracyjnymi|\bPPSA\b/i, 'ppsa'],
  [/Konstytucj/i, 'konstytucja'],
  [/prawach\s+konsumenta/i, 'prawa-konsumenta'],
  [/dostępie\s+do\s+informacji\s+publicznej/i, 'dostep-do-informacji-publicznej'],
  [/Ordynacj[ai]\s+podatkow/i, 'ordynacja-podatkowa'],
  [/prawa\s+przedsiębiorców/i, 'prawo-przedsiebiorcow'],
  [/systemie\s+ubezpieczeń\s+społecznych/i, 'system-ubezpieczen-spolecznych'],
  [/o\s+ochronie\s+danych\s+osobowych/i, 'uodo'],
  [/o\s+ruchu\s+drogowym/i, 'prawo-o-ruchu-drogowym']
];

const TIER_RANK = { expert: 0, official: 1, case_law: 2, pointer: 3 };
const SCOPE_RANK = { single: 0, list: 1, range: 2 };

function parseArt(value) {
  const m = /^(\d+)\s*([a-z]{0,2})$/i.exec(String(value).trim());
  return m ? { base: Number(m[1]), suffix: (m[2] || '').toLowerCase() } : null;
}

function keyOf(art) {
  const base = art.base ?? art.numberBase;
  const suffix = art.suffix ?? art.numberSuffix ?? '';
  return `${base}${String(suffix).toLowerCase()}`;
}

function tierOf(type) {
  if (type === 'scientific' || type === 'specialist') return 'expert';
  if (type === 'official_explanation' || type === 'interpretation') return 'official';
  if (type === 'case_law') return 'case_law';
  return 'pointer';
}

function actFor(text) {
  const found = ACT_PATTERNS.find(([re]) => re.test(text));
  return found ? found[1] : null;
}

/** Zwraca kandydatów z jednego fragmentu, np. „art. 43a–43e” albo „art. 27–29”. */
function expandMatch(first, second) {
  const a = parseArt(first);
  const b = second ? parseArt(second) : null;
  if (!a) return { candidates: [], scope: 'single' };

  if (!b) return { candidates: [a], scope: 'single' };

  if (a.base === b.base) {
    const start = a.suffix || 'a';
    const end = b.suffix || 'z';
    if (start.charCodeAt(0) > end.charCodeAt(0)) return { candidates: [], scope: 'range' };
    const candidates = [];
    for (let code = start.charCodeAt(0); code <= end.charCodeAt(0); code++) {
      candidates.push({ base: a.base, suffix: String.fromCharCode(code) });
    }
    return { candidates, scope: 'range' };
  }

  const low = Math.min(a.base, b.base);
  const high = Math.max(a.base, b.base);
  if (high - low > 300) return { candidates: [], scope: 'range' };
  const candidates = [];
  for (let base = low; base <= high; base++) candidates.push({ base, suffix: '' });
  return { candidates, scope: 'range' };
}

const acts = new Map();
for (const entry of index.acts) {
  const act = JSON.parse(readFileSync(path.join(ROOT, 'public', 'corpus', 'acts', `${entry.slug}.json`), 'utf8'));
  const articleKeys = new Set(act.articles.map((a) => keyOf(a)));
  acts.set(entry.slug, { ...entry, articleKeys });
}

/** slug -> articleKey -> Map(sourceId -> mapping) */
const mapped = new Map();
let sourceMappings = 0;

for (const source of sources) {
  if (source.rejected || !source.url) continue;
  const tier = tierOf(source.type);
  if (tier === 'pointer' && source.type !== 'official_act') {
    // Nieznany typ traktujemy jako wskazanie, ale go nie gubimy.
  }
  if (source.type === 'official_act') continue; // sam akt to nie komentarz

  for (const relevant of source.relevantArticles || []) {
    const slug = actFor(relevant);
    if (!slug) continue;
    const act = acts.get(slug);
    if (!act) continue;

    for (const match of relevant.matchAll(/art\.\s*(\d+[a-z]?)(?:\s*[–-]\s*(\d+[a-z]?))?/gi)) {
      const after = relevant.slice((match.index ?? 0) + match[0].length);
      // Art. 401(1) albo 480² to odrębne jednostki redakcyjne. Nie mapujemy ich
      // na artykuł bazowy, bo to fałszywe wskazanie.
      if (/^[\(¹²³⁴⁵⁶⁷⁸⁹]/.test(after)) continue;
      const { candidates, scope } = expandMatch(match[1], match[2]);
      if (!candidates.length) continue;
      const found = candidates.filter((c) => act.articleKeys.has(keyOf(c)));
      if (!found.length) continue;
      const effectiveScope = scope === 'range' ? 'range' : found.length > 1 ? 'list' : 'single';

      for (const candidate of found) {
        const articleKey = keyOf(candidate);
        if (!mapped.has(slug)) mapped.set(slug, new Map());
        const byArticle = mapped.get(slug);
        if (!byArticle.has(articleKey)) byArticle.set(articleKey, new Map());

        const existing = byArticle.get(articleKey).get(source.id);
        const next = {
          id: source.id,
          type: source.type,
          tier,
          scope: effectiveScope,
          matched: relevant,
          title: source.title,
          author: source.author,
          institution: source.institution,
          year: source.year,
          url: source.url,
          doiIsbn: source.doiIsbn ?? null,
          legalStatus: source.legalStatus,
          quote: source.quote,
          analysis: source.analysis,
          limitations: source.limitations
        };

        if (!existing) {
          byArticle.get(articleKey).set(source.id, next);
          sourceMappings++;
        } else if (
          SCOPE_RANK[next.scope] < SCOPE_RANK[existing.scope] ||
          (SCOPE_RANK[next.scope] === SCOPE_RANK[existing.scope] && TIER_RANK[next.tier] < TIER_RANK[existing.tier])
        ) {
          byArticle.get(articleKey).set(source.id, next);
        }
      }
    }
  }
}

const byAct = {};
const actStats = {};
let withAny = 0;
let withSpecific = 0;
let withExpert = 0;
let withOfficial = 0;
let withCaseLaw = 0;
let withPointerOnly = 0;

for (const entry of index.acts) {
  const slug = entry.slug;
  const articles = mapped.get(slug) ?? new Map();
  const rows = {};

  for (const [articleKey, sourceMap] of articles) {
    const list = [...sourceMap.values()].sort(
      (a, b) =>
        TIER_RANK[a.tier] - TIER_RANK[b.tier] ||
        SCOPE_RANK[a.scope] - SCOPE_RANK[b.scope] ||
        a.title.localeCompare(b.title, 'pl')
    );
    const specific = list.filter((s) => s.scope !== 'range');
    const hasExpert = specific.some((s) => s.tier === 'expert');
    const hasOfficial = specific.some((s) => s.tier === 'official');
    const hasCaseLaw = specific.some((s) => s.tier === 'case_law');
    const status = hasExpert ? 'expert' : hasOfficial ? 'official' : hasCaseLaw ? 'case_law' : 'pointer';

    rows[articleKey] = { number: articleKey, status, specific: specific.length > 0, sources: list };

    withAny++;
    if (specific.length) withSpecific++;
    // Statystyki są rozłączne: liczymy najwyższy status wpisu, nie każdą obecną warstwę.
    if (status === 'expert') withExpert++;
    if (status === 'official') withOfficial++;
    if (status === 'case_law') withCaseLaw++;
    if (status === 'pointer') withPointerOnly++;
  }

  byAct[slug] = rows;
  actStats[slug] = {
    shortTitle: entry.shortTitle,
    totalArticles: entry.articleCount,
    withAny: Object.keys(rows).length,
    withSpecific: Object.values(rows).filter((r) => r.specific).length,
    withExpert: Object.values(rows).filter((r) => r.status === 'expert').length,
    withOfficial: Object.values(rows).filter((r) => r.status === 'official').length,
    withCaseLaw: Object.values(rows).filter((r) => r.status === 'case_law').length,
    pointerOnly: Object.values(rows).filter((r) => r.status === 'pointer').length
  };
}

const totalArticles = index.acts.reduce((n, a) => n + a.articleCount, 0);

const payload = {
  generatedAt: new Date().toISOString().slice(0, 10),
  policy:
    'Komentarze są mapowane z rejestru źródeł. Nie kopiujemy treści publikacji; pokazujemy link, cytat i ograniczenia. Wpis „range” oznacza, że publikacja obejmuje zakres, a nie że zawiera tezę do tego artykułu. Brak wpisu oznacza brak zweryfikowanego wskazania, nie brak komentarza w doktrynie. To nie jest porada prawna.',
  stats: {
    totalArticles,
    articlesWithAnySource: withAny,
    articlesWithSpecificSource: withSpecific,
    articlesWithExpertCommentary: withExpert,
    articlesWithOfficialExplanation: withOfficial,
    articlesWithCaseLaw: withCaseLaw,
    articlesWithPointerOnly: withPointerOnly,
    sourceMappings,
    acts: index.acts.length,
    actsWithAnySource: Object.values(actStats).filter((a) => a.withAny > 0).length
  },
  actStats,
  byAct
};

writeFileSync(path.join(ROOT, 'public', 'commentaries.json'), JSON.stringify(payload, null, 2), 'utf8');

const pct = (n) => ((n / totalArticles) * 100).toFixed(1).replace('.', ',');
const table = index.acts
  .map((a) => ({ slug: a.slug, ...actStats[a.slug] }))
  .sort((a, b) => b.withSpecific - a.withSpecific || a.shortTitle.localeCompare(b.shortTitle, 'pl'))
  .map(
    (a) =>
      `| ${a.shortTitle} | ${a.totalArticles} | ${a.withAny} | ${a.withSpecific} | ${a.withExpert} | ${a.pointerOnly} |`
  )
  .join('\n');

const md = `# Komentarze do artykułów — rejestr

Data: ${payload.generatedAt}.

## Zasada

Nie kopiujemy komentarzy z publikacji eksperckich i nie generujemy ich modelem. Mapujemy **zweryfikowane źródła** wskazane w \`public/sources.json\` (pole \`relevantArticles\`) do artykułów. Każdy wpis ma link, cytat i ograniczenia.

Rozróżniamy wpis konkretny (\`single\`/\`list\`) od zakresu (\`range\`). Zakres oznacza, że publikacja obejmuje dany obszar, ale nie mamy tezy do tego artykułu — dlatego nie liczymy go jako komentarza do artykułu.

Brak wpisu oznacza brak wskazanego źródła, nie brak komentarza w doktrynie.

## Warstwa otwarta

Ten plik dotyczy **tylko** rejestru źródeł eksperckich i urzędowych. Osobno działa warstwa otwartych komentarzy Apache-2.0 z projektu Open Commentary — patrz [\`OPEN_COMMENTARY.md\`](OPEN_COMMENTARY.md). Nie mieszamy tych warstw w statystykach.

## Pokrycie

- Artykuły w korpusie: **${totalArticles}**
- Artykuły z jakimkolwiek wskazanym źródłem: **${withAny}** (${pct(withAny)}%)
- Artykuły ze źródłem konkretnym: **${withSpecific}** (${pct(withSpecific)}%)
- Artykuły z komentarzem eksperckim (naukowym lub specjalistycznym): **${withExpert}** (${pct(withExpert)}%)
- Artykuły z objaśnieniem urzędowym: **${withOfficial}**
- Artykuły z orzecznictwem: **${withCaseLaw}**
- Artykuły wyłącznie z zakresem (bez tezy): **${withPointerOnly}**
- Mapowania źródło–artykuł: **${sourceMappings}**
- Akty z jakimkolwiek źródłem: **${payload.stats.actsWithAnySource}/${index.acts.length}**

To nie jest pokrycie 100%. Pełne pokrycie wymaga licencji na komentarze (Wolters Kluwer, Legalis, Lex, C.H. Beck) i przeglądu prawnika. Nie uzupełniamy liczby streszczeniami z LLM.

## Pokrycie według aktów

| Akt | Artykuły | Ze źródłem | Konkretne | Eksperckie | Tylko zakres |
| --- | ---: | ---: | ---: | ---: | ---: |
${table}

## Pliki

- \`public/commentaries.json\` — dane dla UI,
- \`scripts/build-commentaries.mjs\` — generator,
- \`src/components/ArticleCommentary.tsx\` — panel przy artykule,
- \`src/pages/CommentariesPage.tsx\` — strona pokrycia i metodyki.
`;

writeFileSync(path.join(ROOT, 'docs', 'COMMENTARIES.md'), md, 'utf8');
console.log(
  `COMMENTARIES: ${withSpecific}/${totalArticles} konkretnych, ${withExpert} eksperckich, ${withPointerOnly} tylko zakres, ${sourceMappings} mapowań.`
);
