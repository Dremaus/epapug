#!/usr/bin/env node
/**
 * ePapug corpus ingest.
 *
 * Pobiera metadane i teksty jednolite aktów z oficjalnego API Sejmu
 * (api.sejm.gov.pl/eli). Nie wymyśla treści: każdy artykuł pochodzi
 * z tekstu udostępnionego przez ISAP.
 *
 * Wynik: public/corpus/index.json, public/corpus/acts/<slug>.json,
 * public/corpus/search.json
 */
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'public', 'corpus');
const TMP = path.join(ROOT, '.tmp', 'pdf');
const API = 'https://api.sejm.gov.pl/eli/acts';

const ACTS = [
  { eli: 'DU/1997/483', slug: 'konstytucja', short: 'Konstytucja RP', domain: 'ustrojowe', note: 'Akt najwyższej rangi; tekst ujednolicony z API Sejmu.' },
  { eli: 'DU/1964/93', slug: 'kc', short: 'Kodeks cywilny', domain: 'cywilne' },
  { eli: 'DU/1964/296', slug: 'kpc', short: 'Kodeks postępowania cywilnego', domain: 'cywilne' },
  { eli: 'DU/1997/553', slug: 'kk', short: 'Kodeks karny', domain: 'karne' },
  { eli: 'DU/1997/555', slug: 'kpk', short: 'Kodeks postępowania karnego', domain: 'karne' },
  { eli: 'DU/1997/557', slug: 'kkw', short: 'Kodeks karny wykonawczy', domain: 'karne' },
  { eli: 'DU/1974/141', slug: 'kp', short: 'Kodeks pracy', domain: 'praca' },
  { eli: 'DU/1960/168', slug: 'kpa', short: 'Kodeks postępowania administracyjnego', domain: 'administracyjne' },
  { eli: 'DU/2000/1037', slug: 'ksh', short: 'Kodeks spółek handlowych', domain: 'gospodarcze' },
  { eli: 'DU/1964/59', slug: 'kro', short: 'Kodeks rodzinny i opiekuńczy', domain: 'rodzinne' },
  { eli: 'DU/1997/926', slug: 'ordynacja-podatkowa', short: 'Ordynacja podatkowa', domain: 'podatkowe' },
  { eli: 'DU/1971/114', slug: 'kw', short: 'Kodeks wykroczeń', domain: 'karne' },
  { eli: 'DU/2001/1148', slug: 'kpk-wykroczenia', short: 'Kodeks postępowania w sprawach o wykroczenia', domain: 'karne' },
  { eli: 'DU/1997/602', slug: 'prawo-o-ruchu-drogowym', short: 'Prawo o ruchu drogowym', domain: 'administracyjne' },
  { eli: 'DU/2014/827', slug: 'prawa-konsumenta', short: 'Ustawa o prawach konsumenta', domain: 'konsumenckie' },
  { eli: 'DU/2018/1000', slug: 'uodo', short: 'Ustawa o ochronie danych osobowych', domain: 'rodo' },
  { eli: 'DU/2018/646', slug: 'prawo-przedsiebiorcow', short: 'Prawo przedsiębiorców', domain: 'gospodarcze' },
  { eli: 'DU/2001/1198', slug: 'dostep-do-informacji-publicznej', short: 'Ustawa o dostępie do informacji publicznej', domain: 'administracyjne' },
  { eli: 'DU/2002/1270', slug: 'ppsa', short: 'Prawo o postępowaniu przed sądami administracyjnymi', domain: 'administracyjne' },
  { eli: 'DU/1998/887', slug: 'system-ubezpieczen-spolecznych', short: 'Ustawa o systemie ubezpieczeń społecznych', domain: 'praca' },
  { eli: 'DU/1999/930', slug: 'kks', short: 'Kodeks karny skarbowy', domain: 'karne' },
  { eli: 'DU/2001/1545', slug: 'kodeks-morski', short: 'Kodeks morski', domain: 'gospodarcze' },
  { eli: 'DU/2011/112', slug: 'kodeks-wyborczy', short: 'Kodeks wyborczy', domain: 'ustrojowe' },
  { eli: 'DU/2002/1112', slug: 'prawo-lotnicze', short: 'Prawo lotnicze', domain: 'administracyjne' },
  { eli: 'DU/2026/1240', slug: 'swiadczenia-rodzinne', short: 'Ustawa o świadczeniach rodzinnych', domain: 'rodzinne' },
  { eli: 'DU/2026/884', slug: 'rehabilitacja-niepelnosprawnych', short: 'Ustawa o rehabilitacji zawodowej i społecznej oraz zatrudnianiu osób niepełnosprawnych', domain: 'praca' },
  { eli: 'DU/2026/820', slug: 'prawo-oswiatowe', short: 'Prawo oświatowe', domain: 'administracyjne' },
  { eli: 'DU/2025/881', slug: 'system-oswiaty', short: 'Ustawa o systemie oświaty', domain: 'administracyjne' },
  { eli: 'DU/2026/980', slug: 'piecza-zastepcza', short: 'Ustawa o wspieraniu rodziny i systemie pieczy zastępczej', domain: 'rodzinne' },
  { eli: 'DU/2026/508', slug: 'pomoc-wychowywanie-dzieci', short: 'Ustawa o pomocy państwa w wychowywaniu dzieci', domain: 'rodzinne' },
  { eli: 'DU/2026/873', slug: 'swiadczenie-wspierajace', short: 'Ustawa o świadczeniu wspierającym', domain: 'rodzinne' },
  { eli: 'DU/2024/1829', slug: 'za-zyciem', short: 'Ustawa o wsparciu kobiet w ciąży i rodzin „Za życiem”', domain: 'rodzinne' },
  { eli: 'DU/2026/79', slug: 'fundusz-alimentacyjny', short: 'Ustawa o pomocy osobom uprawnionym do alimentów', domain: 'rodzinne' },
  { eli: 'DU/2024/1673', slug: 'przemoc-domowa', short: 'Ustawa o przeciwdziałaniu przemocy domowej', domain: 'rodzinne' }
];

function decodeEntities(s) {
  const named = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", oacute: 'ó', Oacute: 'Ó', lstrok: 'ł', Lstrok: 'Ł', sacute: 'ś', Sacute: 'Ś', zacute: 'ź', Zacute: 'Ź', zdot: 'ż', Zdot: 'Ż', cacute: 'ć', Cacute: 'Ć', nacute: 'ń', Nacute: 'Ń', eogon: 'ę', Eogon: 'Ę', aogon: 'ą', Aogon: 'Ą' };
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-zA-Z]+);/g, (m, k) => named[k] ?? m);
}

function htmlToText(html) {
  let s = html;
  s = s.replace(/<head[\s\S]*?<\/head>/i, '');
  s = s.replace(/<div id="toc"[\s\S]*?<\/div>/i, '');
  s = s.replace(/<script[\s\S]*?<\/script>/gi, '');
  s = s.replace(/<style[\s\S]*?<\/style>/gi, '');
  s = s.replace(/<h1[^>]*>[\s\S]*?<\/h1>/i, '');
  s = s.replace(/<br\s*\/?>/gi, '\n');
  s = s.replace(/<\/(p|div|li|tr|h[1-6])>/gi, '\n');
  s = s.replace(/<[^>]+>/g, ' ');
  s = decodeEntities(s);
  s = s.replace(/\r/g, '');
  s = s.replace(/[ \t\u00a0]+/g, ' ');
  s = s.replace(/ *\n */g, '\n');
  s = s.replace(/\n{2,}/g, '\n');
  return s.trim();
}

function norm(s) {
  return s
    .toLowerCase()
    .replace(/[ąćęłńóśźż]/g, (c) => ({ ą: 'a', ć: 'c', ę: 'e', ł: 'l', ń: 'n', ó: 'o', ś: 's', ź: 'z', ż: 'z' }[c]))
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const STOP = new Set('i w z na do od po za pod nad przy przez dla oraz lub albo ale że się nie jest są był była było były będzie mogą może który która które których którym jakie jaki jaka jako tak także tylko już jeszcze gdy jeśli aby żeby ze we ku o u a the of to in and'.split(/\s+/));

function tokens(s) {
  const out = [];
  for (const t of norm(s).split(/\s+/)) {
    if (t.length < 3 || STOP.has(t)) continue;
    out.push(t);
  }
  return [...new Set(out)];
}

function parseArticleNumber(line) {
  const m = /^Art\.\s*(\d+)\s*([a-z]{0,2})\s*\./.exec(line);
  if (!m) return null;
  return { base: Number(m[1]), suffix: m[2] || '', rest: line.slice(m[0].length).trim() };
}

function isNext(prev, cur) {
  if (!prev) return cur.base === 1;
  if (cur.base === prev.base + 1 && !cur.suffix) return true;
  if (cur.base === prev.base && cur.suffix && cur.suffix > prev.suffix) return true;
  return cur.base > prev.base && cur.base <= prev.base + 5 && !cur.suffix;
}

const UNIT_RE = /^(Księga|Tytuł|Dział|Rozdział|Oddział|Pododdział|Część)\s+([IVXLCDM]+|[A-ZĄĆĘŁŃÓŚŹŻ][a-ząćęłńóśźż]+)\b/;

function parseArticles(text, act) {
  const order = ['Część', 'Księga', 'Tytuł', 'Dział', 'Rozdział', 'Oddział', 'Pododdział'];
  const units = [];
  const unitRe = /^(Księga|Tytuł|Dział|Rozdział|Oddział|Pododdział|Część)\s+([IVXLCDM]+|[A-ZĄĆĘŁŃÓŚŹŻ][a-ząćęłńóśźż]+)\b.*$/gm;
  for (const m of text.matchAll(unitRe)) {
    const label = m[0].trim().replace(/\s+/g, ' ');
    if (label.length >= 160) continue;
    const kind = m[1];
    const idx = order.indexOf(kind);
    while (units.length && order.indexOf(units[units.length - 1].kind) >= idx) units.pop();
    units.push({ kind, label, index: m.index ?? 0 });
  }

  // Numery artykułów w tekstach ISAP występują najczęściej na początku linii,
  // ale w PDF-ach część bywa sklejona z poprzednim akapitem. Dopasowujemy
  // „Art. N.” z wielkiej litery i pilnujemy rosnącej numeracji, żeby nie łapać
  // odesłań do odległych przepisów.
  const matches = [...text.matchAll(/Art\.\s*(\d+)\s*([a-z]{0,2})\s*\./g)];
  const accepted = [];
  let prev = null;
  const seen = new Set();
  for (let mi = 0; mi < matches.length; mi++) {
    const m = matches[mi];
    const base = Number(m[1]);
    const suffix = m[2] || '';
    const key = `${base}${suffix}`;
    if (seen.has(key)) continue;
    if (!prev) {
      if (base !== 1) continue;
    } else {
      const greater = base > prev.base || (base === prev.base && suffix && suffix > prev.suffix);
      if (!greater) continue;
      if (base > prev.base + 40) continue;
      // Odesłanie do odległego artykułu bywa wcześniej niż własne nagłówki
      // brakujących artykułów (np. KRO: art. 41 przed art. 5–40). Jeśli
      // brakujące numery występują później, potraktuj bieżące trafienie jako
      // odesłanie, a nie początek artykułu.
      const laterMissing = matches.slice(mi + 1).some((x) => {
        const laterBase = Number(x[1]);
        return laterBase > prev.base && laterBase < base;
      });
      if (laterMissing) continue;
    }
    accepted.push({ index: m.index ?? 0, end: (m.index ?? 0) + m[0].length, base, suffix });
    seen.add(key);
    prev = { base, suffix };
  }

  const articles = [];
  for (let i = 0; i < accepted.length; i++) {
    const a = accepted[i];
    const start = a.end;
    const end = i + 1 < accepted.length ? accepted[i + 1].index : text.length;
    const path = units.filter((u) => u.index <= a.index).map((u) => u.label);
    let body = text.slice(start, end).replace(/\s*\n\s*/g, ' ').replace(/[ \t]{2,}/g, ' ').trim();
    if (!body) body = '(przepis bez tekstu w źródle)';
    articles.push({
      id: `${act.slug}-art-${a.base}${a.suffix}`,
      number: `${a.base}${a.suffix ? ' ' + a.suffix : ''}`.trim(),
      numberBase: a.base,
      numberSuffix: a.suffix,
      title: '',
      text: body,
      path
    });
  }

  for (const a of articles) {
    a.tokens = tokens(`${a.number} ${a.path.join(' ')} ${a.text}`);
  }
  return articles;
}

async function fetchJson(url, attempts = 3) {
  let lastErr;
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'ePapug/0.1 (research; local)' } });
      if (!res.ok) throw new Error(`${res.status} ${url}`);
      return await res.json();
    } catch (e) {
      lastErr = e;
      await new Promise((r) => setTimeout(r, 800 * (i + 1)));
    }
  }
  throw lastErr;
}

async function fetchBuffer(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'ePapug/0.1 (research; local)' } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

function pdfToText(file) {
  return execFileSync('pdftotext', ['-enc', 'UTF-8', '-raw', '-nopgbrk', file, '-'], { encoding: 'utf8', maxBuffer: 128 * 1024 * 1024 });
}

function cleanPdf(text) {
  const OCR = { l: '1', I: '1', O: '0', B: '8', S: '5', Z: '2', G: '6', T: '7' };
  return text
    .replace(/\bArł\./g, 'Art.')
    .replace(/\bArt\.\s*([0-9lIOBSZGT]{1,4})\s*\./g, (_m, num) => `Art. ${[...num].map((c) => OCR[c] ?? c).join('')}.`)
    .replace(/^Art\.\s*\n\s*(\d+[a-z]*)\s*\./gm, 'Art. $1.')
    .split('\n')
    .filter((line) => {
      const s = line.trim();
      if (!s) return true;
      if (/^DZIENNIK USTAW/.test(s)) return false;
      if (/^RZECZYPOSPOLITEJ POLSKIEJ$/.test(s)) return false;
      if (/^Warszawa, dnia/.test(s)) return false;
      if (/^Poz\.\s*\d+$/.test(s)) return false;
      if (/^Dziennik Ustaw/.test(s)) return false;
      if (/^[–-]\s*\d+\s*[–-]$/.test(s)) return false;
      if (/^©/.test(s)) return false;
      if (/^Kancelaria Sejmu/.test(s)) return false;
      if (/^Stan prawny/.test(s)) return false;
      return true;
    })
    .join('\n');
}

async function resolveText(meta, act) {
  const tjList = meta.references?.['Inf. o tekście jednolitym'] || [];
  if (tjList.length) {
    const sorted = [...tjList].sort((a, b) => {
      const pa = a.id.split('/');
      const pb = b.id.split('/');
      return Number(pb[1]) - Number(pa[1]) || Number(pb[2]) - Number(pa[2]);
    });
    const tjEli = sorted[0].id;
    const tjMeta = await fetchJson(`${API}/${tjEli}`);
    const url = `${API}/${tjEli}/text.pdf?type=T`;
    console.log(`[${act.slug}] tekst jednolity ${tjEli} (T)`);
    const buf = await fetchBuffer(url);
    return { buf, url, kind: 'pdf-tekst-jednolity', tjEli, tjMeta };
  }

  const uUrl = `${API}/${act.eli}/text.pdf?type=U`;
  try {
    const buf = await fetchBuffer(uUrl);
    if (buf.length > 20000) {
      console.log(`[${act.slug}] tekst ujednolicony (U)`);
      return { buf, url: uUrl, kind: 'pdf-tekst-ujednolicony', tjEli: act.eli, tjMeta: meta };
    }
  } catch (e) {
    console.log(`[${act.slug}] brak U (${e.message})`);
  }

  if (meta.textHTML) {
    console.log(`[${act.slug}] UWAGA: tylko HTML (może być tekstem pierwotnym)`);
    const buf = await fetchBuffer(`${API}/${act.eli}/text.html`);
    return { buf, url: `${API}/${act.eli}/text.html`, kind: 'html', tjEli: act.eli, tjMeta: meta };
  }
  throw new Error(`Brak tekstu jednolitego dla ${act.slug}`);
}

async function ingest(act) {
  console.log(`\n[${act.slug}] metadane ${act.eli}`);
  const meta = await fetchJson(`${API}/${act.eli}`);
  const title = meta.title;
  const sourceUrl = `https://api.sejm.gov.pl/eli/acts/${act.eli}`;
  const source = await resolveText(meta, act);
  let raw = '';
  if (source.kind === 'html') {
    raw = htmlToText(source.buf.toString('utf8'));
  } else {
    await mkdir(path.join(TMP, act.slug), { recursive: true });
    const pdfPath = path.join(TMP, act.slug, `${act.slug}.pdf`);
    await writeFile(pdfPath, source.buf);
    raw = cleanPdf(pdfToText(pdfPath));
    if (source.kind === 'pdf-tekst-jednolity') {
      const z = raw.search(/Załącznik do obwieszczenia/i);
      if (z > 0) raw = raw.slice(z);
    }
  }

  const articles = parseArticles(raw, act);
  if (articles.length < 5) {
    throw new Error(`[${act.slug}] parser znalazł tylko ${articles.length} artykułów — przerywam, żeby nie publikować uszkodzonego tekstu`);
  }
  const hash = createHash('sha256').update(raw).digest('hex');
  const changes = Object.entries(meta.references || {})
    .filter(([k]) => /zmieniające|uchylone|wykonawcze|Tekst jednolity|Orzeczenie TK/i.test(k))
    .flatMap(([group, arr]) => (Array.isArray(arr) ? arr.map((x) => ({ group, eli: x.id, date: x.date || null })) : []));

  const record = {
    slug: act.slug,
    eli: act.eli,
    shortTitle: act.short,
    title,
    domain: act.domain,
    status: meta.status || null,
    inForce: meta.inForce || null,
    announcementDate: meta.announcementDate || null,
    promulgation: meta.promulgation || null,
    entryIntoForce: meta.entryIntoForce || null,
    validFrom: source.tjMeta.legalStatusDate || source.tjMeta.validFrom || meta.validFrom || meta.entryIntoForce || null,
    changeDate: meta.changeDate || null,
    displayAddress: meta.displayAddress || null,
    sourceUrl,
    sourceTextUrl: source.url,
    textSourceEli: source.tjEli,
    textSourceAddress: source.tjMeta.displayAddress || null,
    textSourceStatusDate: source.tjMeta.legalStatusDate || null,
    publisher: 'Sejm RP / ISAP (api.sejm.gov.pl/eli)',
    accessedAt: new Date().toISOString().slice(0, 10),
    contentHash: `sha256:${hash}`,
    textKind: source.kind,
    coverage: 'structured',
    note: act.note || null,
    amendments: changes,
    articleCount: articles.length,
    articles
  };
  await writeFile(path.join(OUT, 'acts', `${act.slug}.json`), JSON.stringify(record), 'utf8');
  console.log(`[${act.slug}] OK: ${articles.length} artykułów, ${(JSON.stringify(record).length / 1024 / 1024).toFixed(2)} MB`);
  return {
    slug: record.slug,
    eli: record.eli,
    shortTitle: record.shortTitle,
    title: record.title,
    domain: record.domain,
    status: record.status,
    validFrom: record.validFrom,
    changeDate: record.changeDate,
    displayAddress: record.displayAddress,
    sourceUrl: record.sourceUrl,
    sourceTextUrl: record.sourceTextUrl,
    textSourceEli: record.textSourceEli,
    textSourceAddress: record.textSourceAddress,
    contentHash: record.contentHash,
    coverage: record.coverage,
    articleCount: record.articleCount,
    accessedAt: record.accessedAt,
    note: record.note
  };
}

async function main() {
  await mkdir(path.join(OUT, 'acts'), { recursive: true });
  const index = [];
  const failures = [];
  for (const act of ACTS) {
    try {
      index.push(await ingest(act));
    } catch (e) {
      console.error(`[${act.slug}] BŁĄD: ${e.message}`);
      failures.push({ slug: act.slug, eli: act.eli, error: e.message });
    }
  }
  const generatedAt = new Date().toISOString();
  await writeFile(path.join(OUT, 'index.json'), JSON.stringify({ generatedAt, source: 'api.sejm.gov.pl/eli', acts: index, failures }, null, 2), 'utf8');

  const chunks = [];
  for (const rec of index) {
    const full = JSON.parse(await readFile(path.join(OUT, 'acts', `${rec.slug}.json`), 'utf8'));
    for (const a of full.articles) {
      chunks.push({ id: a.id, act: rec.slug, actShort: rec.shortTitle, art: a.number, path: a.path, text: a.text, tokens: a.tokens });
    }
  }
  await writeFile(path.join(OUT, 'search.json'), JSON.stringify({ generatedAt, chunks }), 'utf8');
  console.log(`\nGotowe. Aktów: ${index.length}, artykułów: ${chunks.length}, błędy: ${failures.length}`);
  if (failures.length) console.log(JSON.stringify(failures, null, 2));
}

await main();
