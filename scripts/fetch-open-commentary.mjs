#!/usr/bin/env node
/**
 * Pobiera otwarte komentarze z open-commentary.com (Apache-2.0) i buduje
 * per-artykuł pliki dla czytelni.
 *
 * Źródło: https://open-commentary.com/pl
 * Autor: Vojtěch Říha, licencja Apache-2.0.
 * Zmiany: usuwamy dosłowne brzmienie przepisu (jest w korpusie), zostawiamy
 * komentarz, normalizujemy formatowanie i numerację. Nie zmieniamy treści.
 *
 * Mapujemy wyłącznie artykuły, które istnieją w korpusie. Nagłówki z indeksem
 * górnym (np. Art. 22¹) pomijamy, bo korpus nie ma ich jako osobnych rekordów,
 * a normalizacja 22¹ → 221 kolidowałaby z art. 221.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const CACHE = path.join(ROOT, '.cache', 'open-commentary');
const OUT = path.join(ROOT, 'public', 'open-commentary');
const REPOS = {
  konstytucja: 'Komentar-PL-KONST-483-1997',
  kc: 'Komentar-PL-KC-93-1964',
  kpc: 'Komentar-PL-KPC-296-1964',
  kk: 'Komentar-PL-KK-553-1997',
  kpk: 'Komentar-PL-KPK-555-1997',
  kkw: 'Komentar-PL-KKW-557-1997',
  kp: 'Komentar-PL-KP-141-1974',
  kpa: 'Komentar-PL-KPA-168-1960',
  ksh: 'Komentar-PL-KSH-1037-2000',
  kro: 'Komentar-PL-KRO-59-1964',
  'ordynacja-podatkowa': 'Komentar-PL-OP-926-1997',
  kw: 'Komentar-PL-KW-114-1971',
  'kpk-wykroczenia': 'Komentar-PL-KPW-116-1971',
  'prawo-o-ruchu-drogowym': 'Komentar-PL-PRD-602-1997',
  'prawa-konsumenta': 'Komentar-PL-PK-827-2014',
  uodo: 'Komentar-PL-ODO-1000-2018',
  'prawo-przedsiebiorcow': 'Komentar-PL-PP-646-2018',
  'dostep-do-informacji-publicznej': 'Komentar-PL-DIP-1198-2001',
  ppsa: 'Komentar-PL-PPSA-1270-2002',
  'system-ubezpieczen-spolecznych': 'Komentar-PL-SUS-887-1998',
  kks: 'Komentar-PL-KKS-930-1999',
  'kodeks-morski': 'Komentar-PL-KM-1545-2001',
  'kodeks-wyborczy': 'Komentar-PL-KWYB-112-2011',
  'prawo-lotnicze': 'Komentar-PL-PLOT-1112-2002'
};

const SOURCE = {
  name: 'Open Commentary',
  author: 'Vojtěch Říha',
  license: 'Apache-2.0',
  url: 'https://open-commentary.com/pl',
  note:
    'Komentarz otwarty: opracowanie adwokata z użyciem narzędzi AI, na podstawie urzędowego tekstu jednolitego, bez recenzji naukowej. Źródło wtórne, nie zastępuje lektury przepisu ani porady prawnika.'
};

function ensureRepo(repo) {
  const dir = path.join(CACHE, repo);
  if (!existsSync(dir)) {
    mkdirSync(CACHE, { recursive: true });
    execFileSync('git', ['clone', '--depth', '1', '--quiet', `https://github.com/LexaurinTheDog/${repo}.git`, dir], {
      stdio: 'pipe'
    });
    return dir;
  }
  // Odświeżenie tylko na żądanie: --refresh. Domyślnie używamy lokalnej kopii,
  // żeby build był powtarzalny i nie zależał od sieci.
  return dir;
}

function cleanCommentary(text) {
  // W tekstach z Dz.U. przed komentarzem często stoją przypisy („Odnośnik w tekście
  // jednolitym…”). To nie jest komentarz — usuwamy całe takie akapity.
  return text
    .replace(/\r\n/g, '\n')
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph.length > 0)
    .filter(
      (paragraph) =>
        !/^(Odnośnik w tekście jednolitym|Przypis|Źródło:)/i.test(paragraph) &&
        !/^(KSIĘGA|TYTUŁ|DZIAŁ|Rozdział|Oddział)(?=\s|$)/i.test(paragraph) &&
        !/^Art\.\s*\d+[a-z]*[¹²³⁴⁵⁶⁷⁸⁹]*$/i.test(paragraph) &&
        !/^\(\d+\)\s/.test(paragraph)
    )
    .join('\n\n')
    .trim();
}

function stripMarkdown(text) {
  return text
    .replace(/^>\s?/gm, '')
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^\s*[-*]\s+/gm, '• ')
    .replace(/^\s*---+\s*$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function parseAct(slug, repo) {
  const dir = ensureRepo(repo);
  const branch = execFileSync('git', ['-C', dir, 'rev-parse', '--abbrev-ref', 'HEAD'], { encoding: 'utf8' }).trim();
  const act = JSON.parse(readFileSync(path.join(ROOT, 'public', 'corpus', 'acts', `${slug}.json`), 'utf8'));
  const known = new Map(act.articles.map((a) => [`${a.numberBase}${a.numberSuffix}`, a]));
  const files = readdirSync(dir).filter((f) => f.endsWith('.md') && !/^(README|INDEX|00-)/i.test(f)).sort();
  const articles = {};
  const skipped = [];

  for (const file of files) {
    const text = readFileSync(path.join(dir, file), 'utf8');
    // Granicą jest KAŻDY nagłówek „### Art.”, także z indeksem górnym.
    // Inaczej treść art. 183¹ wchodziłaby do art. 183.
    const allHeadings = [...text.matchAll(/^###\s+Art\..*$/gim)];
    for (let i = 0; i < allHeadings.length; i++) {
      const heading = allHeadings[i];
      const plain = /^###\s+Art\.\s*([0-9]+)\s*([a-z]{0,3})(?=[.\s]|$)/i.exec(heading[0]);
      if (!plain) {
        skipped.push(`${file}:${heading[0]} (indeks górny)`);
        continue;
      }
      const key = `${Number(plain[1])}${(plain[2] || '').toLowerCase()}`;
      if (!known.has(key)) {
        skipped.push(`${file}:${heading[0]}`);
        continue;
      }
      const start = (heading.index ?? 0) + heading[0].length;
      const end = i + 1 < allHeadings.length ? allHeadings[i + 1].index ?? text.length : text.length;
      const raw = text.slice(start, end);
      const withoutStatute = raw
        .replace(/\*\*Brzmienie przepisu:\*\*/gi, '')
        .replace(/\*\*Komentarz:\*\*/gi, '')
        .replace(/^>\s?.*$/gm, '');
      const commentary = cleanCommentary(stripMarkdown(withoutStatute));
      if (commentary.length < 40) {
        skipped.push(`${file}:${heading[0]} (brak komentarza)`);
        continue;
      }
      const existing = articles[key];
      if (!existing || commentary.length > existing.text.length) {
        articles[key] = {
          heading: heading[0].replace(/^###\s+/, '').trim(),
          chapter: file,
          text: commentary,
          url: `https://github.com/LexaurinTheDog/${repo}/blob/${branch}/${file}`
        };
      }
    }
  }

  return { act, articles, skipped };
}

function main() {
  mkdirSync(OUT, { recursive: true });
  const index = {
    generatedAt: new Date().toISOString().slice(0, 10),
    source: SOURCE,
    licenseUrl: 'https://www.apache.org/licenses/LICENSE-2.0',
    changes: 'Usunięto dosłowne brzmienie przepisu; zachowano komentarz, znormalizowano formatowanie.',
    acts: {},
    totals: { acts: 0, articles: 0, withCommentary: 0, coverage: 0 }
  };
  let total = 0;
  let withCommentary = 0;

  for (const [slug, repo] of Object.entries(REPOS)) {
    const { act, articles, skipped } = parseAct(slug, repo);
    const count = Object.keys(articles).length;
    const payload = {
      slug,
      actShort: act.shortTitle,
      source: { ...SOURCE, repo: `https://github.com/LexaurinTheDog/${repo}` },
      articles
    };
    writeFileSync(path.join(OUT, `${slug}.json`), JSON.stringify(payload), 'utf8');
    const missingKeys = act.articles
      .map((article) => `${article.numberBase}${article.numberSuffix}`)
      .filter((key) => !articles[key]);
    index.acts[slug] = {
      shortTitle: act.shortTitle,
      repo: `https://github.com/LexaurinTheDog/${repo}`,
      totalArticles: act.articleCount,
      withCommentary: count,
      missing: act.articleCount - count,
      missingKeys,
      skippedHeadings: skipped.length
    };
    total += act.articleCount;
    withCommentary += count;
    console.log(`${slug}: ${count}/${act.articleCount} (pominięte nagłówki: ${skipped.length})`);
  }

  index.totals = {
    acts: Object.keys(index.acts).length,
    articles: total,
    withCommentary,
    coverage: total ? Number(((withCommentary / total) * 100).toFixed(1)) : 0
  };
  writeFileSync(path.join(OUT, 'index.json'), JSON.stringify(index, null, 2), 'utf8');

  const rows = Object.entries(index.acts)
    .map(
      ([slug, a]) =>
        `| ${a.shortTitle} | ${a.totalArticles} | ${a.withCommentary} | ${a.missing} | ${((a.withCommentary / a.totalArticles) * 100).toFixed(1).replace('.', ',')}% |`
    )
    .join('\n');

  const md = `# Otwarte komentarze (Apache-2.0)

Data: ${index.generatedAt}.

## Źródło i licencja

- Projekt: [Open Commentary](${SOURCE.url})
- Autor: **${SOURCE.author}**
- Licencja: **Apache-2.0** ([tekst licencji](https://www.apache.org/licenses/LICENSE-2.0))
- Repozytoria: GitHub \`LexaurinTheDog/Komentar-PL-*\`
- Zmiany w ePapug: ${index.changes}

Komentarz jest opracowaniem adwokata z użyciem narzędzi AI, na podstawie urzędowego tekstu jednolitego, bez recenzji naukowej. To źródło wtórne. Nie zastępuje lektury przepisu, orzecznictwa ani porady prawnika.

## Pokrycie

- Akty: **${index.totals.acts}**
- Artykuły w korpusie: **${index.totals.articles}**
- Artykuły z komentarzem: **${index.totals.withCommentary}** (${String(index.totals.coverage).replace('.', ',')}%)
- Braki: **${index.totals.articles - index.totals.withCommentary}**

| Akt | Artykuły | Z komentarzem | Braki | Pokrycie |
| --- | ---: | ---: | ---: | ---: |
${rows}

## Zasada mapowania

Mapujemy tylko artykuły istniejące w korpusie. Nagłówki z indeksem górnym (np. \`Art. 22¹\`) są pomijane, bo korpus nie ma ich jako osobnych rekordów, a normalizacja \`22¹ → 221\` kolidowałaby z art. 221. Dzięki temu nie tworzymy fałszywych przypisań.

Usuwamy akapity-przypisy („Odnośnik w tekście jednolitym…”, „Przypis…”). Jeśli po ich usunięciu nie zostaje komentarz, artykuł nie jest liczony. Dlatego pokrycie jest niższe niż liczba nagłówków w repozytoriach: wolimy jawną lukę niż przypis podany jako komentarz.

## Pliki

- \`public/open-commentary/index.json\` — metadane i pokrycie,
- \`public/open-commentary/{slug}.json\` — komentarze per artykuł,
- \`scripts/fetch-open-commentary.mjs\` — pobieranie i parser,
- \`src/components/ArticleCommentary.tsx\` — panel przy artykule,
- \`docs/OPEN_COMMENTARY_AUDIT.md\` — audyt techniczny warstwy (nagłówki, przypisy, duplikaty).
`;

  writeFileSync(path.join(ROOT, 'docs', 'OPEN_COMMENTARY.md'), md, 'utf8');
  console.log(
    `OPEN_COMMENTARY: ${withCommentary}/${total} artykułów (${index.totals.coverage}%).`
  );
}

main();
