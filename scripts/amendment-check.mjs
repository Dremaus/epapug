#!/usr/bin/env node
/**
 * Które nowelizacje dotykają artykułów cytowanych we wzorach i procedurach ePapug?
 *
 * TYLKO RAPORT. Nie zmienia public/corpus ani danych wzorów. Wynik: docs/AMENDMENT_CHECK.json i .md.
 *
 * 1. Dla każdego aktu z korpusu bierze z ISAP „Akty zmieniające” z datą późniejszą niż data stanu tekstu jednolitego w korpusie.
 * 2. Pobiera tekst każdej ustawy zmieniającej (PDF → pdftotext -enc UTF-8 -raw; cache w katalogu tymczasowym systemu).
 * 3. Parserem (scripts/amendment-parse.mjs) znajduje artykuły „W ustawie z dnia … – <akt> (Dz. U. …)” i wskazane w nich artykuły.
 * 4. Porównuje z artykułami cytowanymi we wzorach (legalBasis) i procedurach (citations, steps).
 *
 * Wynik to wskazówka do ręcznej weryfikacji, nie ustalenie prawa. Parser nie rozumie przepisów — czyta polecenia zmian.
 *
 * Użycie: node scripts/amendment-check.mjs [--offline]   (--offline: tylko cache, bez sieci)
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { createServer } from 'vite';
import { splitTopArticles, targetName, matchTarget, touchedArticles, resolveBase, instructionLine } from './amendment-parse.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const API = 'https://api.sejm.gov.pl/eli/acts';
const UA = 'ePapug/0.1 (corpus diff report)';
const OFFLINE = process.argv.includes('--offline');
const CACHE = path.join(os.tmpdir(), 'epapug-amendment-cache');
const TODAY = new Date().toISOString().slice(0, 10);
mkdirSync(CACHE, { recursive: true });

const day = (s) => (s ? String(s).slice(0, 10) : null);
const safe = (eli) => eli.replace(/\//g, '_');

async function fetchWithRetry(url, asJson) {
  let last;
  for (let i = 0; i < 3; i += 1) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return asJson ? await res.json() : Buffer.from(await res.arrayBuffer());
    } catch (e) {
      last = e;
      await new Promise((r) => setTimeout(r, 600 * (i + 1)));
    }
  }
  throw last;
}

async function cachedJson(eli) {
  const file = path.join(CACHE, `${safe(eli)}.json`);
  if (existsSync(file)) return JSON.parse(readFileSync(file, 'utf8'));
  if (OFFLINE) throw new Error('brak w cache (tryb offline)');
  const data = await fetchWithRetry(`${API}/${eli}`, true);
  writeFileSync(file, JSON.stringify(data));
  return data;
}

async function cachedText(eli) {
  const txt = path.join(CACHE, `${safe(eli)}.txt`);
  if (existsSync(txt)) return readFileSync(txt, 'utf8');
  if (OFFLINE) throw new Error('brak w cache (tryb offline)');
  const pdf = path.join(CACHE, `${safe(eli)}.pdf`);
  writeFileSync(pdf, await fetchWithRetry(`${API}/${eli}/text.pdf`, false));
  const text = execFileSync('pdftotext', ['-enc', 'UTF-8', '-raw', '-nopgbrk', pdf, '-'], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
  writeFileSync(txt, text);
  return text;
}

/** „Ustawa z dnia 30 maja 2014 r. o prawach konsumenta.” → „o prawach konsumenta”; „… r. - Kodeks cywilny.” → „Kodeks cywilny”. */
function amendName(fullTitle) {
  // „r.” bywa bez kropki w tytule z API (np. KPKW: „2001 r - Kodeks …”).
  const m = /\d{4}\s*r\.?\s*[-–]?\s*(.+?)\.?\s*$/.exec(fullTitle.replace(/\s+/g, ' '));
  return m ? m[1] : fullTitle;
}

function citationKey(article) {
  const m = /^(\d+)\s*([a-z]*)$/i.exec(String(article).trim());
  return m ? `${Number(m[1])}${m[2].toLowerCase()}` : String(article).trim();
}

async function main() {
  const index = JSON.parse(readFileSync(path.join(ROOT, 'public', 'corpus', 'index.json'), 'utf8'));
  const acts = [];
  for (const entry of index.acts) {
    const act = JSON.parse(readFileSync(path.join(ROOT, 'public', 'corpus', 'acts', `${entry.slug}.json`), 'utf8'));
    acts.push({ slug: entry.slug, eli: entry.eli, short: entry.shortTitle, title: amendName(act.title), statusDate: day(act.textSourceStatusDate || act.validFrom), textAddress: act.textSourceAddress, bases: new Set(act.articles.map((a) => a.numberBase)) });
  }
  const matchable = acts.filter((a) => a.slug !== 'konstytucja');

  // Artykuły cytowane w danych aplikacji (te same moduły, co w aplikacji — przez Vite SSR).
  const server = await createServer({ root: ROOT, logLevel: 'error', server: { middlewareMode: true, hmr: false }, appType: 'custom' });
  const { TEMPLATES } = await server.ssrLoadModule('/src/data/templates.ts');
  const { GUIDES } = await server.ssrLoadModule('/src/data/guides.ts');
  await server.close();
  const cited = new Map(); // `${slug}|${key}` → Set(ids)
  const addCite = (c, who) => {
    if (!c?.actSlug) return;
    const k = `${c.actSlug}|${citationKey(c.article)}`;
    if (!cited.has(k)) cited.set(k, new Set());
    cited.get(k).add(who);
  };
  for (const t of TEMPLATES) for (const c of t.legalBasis) addCite(c, `wzór:${t.id}`);
  for (const g of GUIDES) {
    for (const c of g.citations) addCite(c, `procedura:${g.id}`);
    for (const s of g.steps) addCite(s.citation, `procedura:${g.id}`);
  }

  const report = { generatedAt: new Date().toISOString(), today: TODAY, note: 'Raport. Korpus i dane NIE zostały zmienione. Wynik parsera to wskazówka do ręcznej weryfikacji.', acts: [], hits: [], errors: [] };
  const amendCache = new Map();

  for (const act of acts) {
    let meta;
    try {
      meta = await cachedJson(act.eli);
    } catch (e) {
      report.errors.push({ act: act.slug, error: String(e.message || e) });
      continue;
    }
    const after = (meta.references?.['Akty zmieniające'] || []).filter((a) => a.date && act.statusDate && a.date > act.statusDate);
    const row = { slug: act.slug, act: act.short, statusDate: act.statusDate, textAddress: act.textAddress, amendments: [] };
    for (const ref of after) {
      const am = { eli: ref.id, dateForAct: ref.date, inForce: ref.date <= TODAY, title: null, address: null, segments: 0, touched: [], citedHits: [], status: 'ok' };
      try {
        if (!amendCache.has(ref.id)) {
          const m = await cachedJson(ref.id);
          const text = m.textPDF === false ? '' : await cachedText(ref.id);
          amendCache.set(ref.id, { meta: m, text });
        }
        const { meta: m, text } = amendCache.get(ref.id);
        am.title = m.title;
        am.address = m.displayAddress;
        if (act.slug === 'konstytucja') {
          am.status = 'konstytucja — zmiany Konstytucji mają inną formę; sprawdź ręcznie';
        } else if (!text) {
          am.status = 'brak tekstu PDF w API — sprawdź ręcznie';
        } else {
          for (const art of splitTopArticles(text)) {
            const match = matchTarget(targetName(art.text), matchable);
            if (!match || match.slug !== act.slug) continue;
            am.segments += 1;
            for (const t0 of touchedArticles(art.text)) {
              const t = resolveBase(t0, act.bases);
              const key = `${t.base}${t.suffix}`;
              const entry = { article: key, sup: t.sup, supInferred: t.inferred, raw: t0.raw, indirect: match.indirect, amendingArticle: art.number, instruction: instructionLine(art.text, t0.raw) };
              am.touched.push(entry);
              const who = cited.get(`${act.slug}|${key}`);
              if (who) {
                const hit = { ...entry, citedBy: [...who].sort(), kind: t.sup ? `indeks górny scalony z cytowanym artykułem bazowym${t.inferred ? ' (wywnioskowany)' : ''}` : match.indirect ? 'zmiana pośrednia (ustawa zmieniająca)' : 'bezpośrednio' };
                am.citedHits.push(hit);
                report.hits.push({ act: act.slug, actShort: act.short, amendment: ref.id, address: am.address, dateForAct: ref.date, inForce: am.inForce, ...hit });
              }
            }
          }
          if (am.segments === 0) {
            am.status = /WYROK\s+TRYBUNAŁU\s+KONSTYTUCYJNEGO/.test(text)
              ? 'wyrok Trybunału Konstytucyjnego (nie ustawa zmieniająca) — sprawdź zakres ręcznie'
              : 'nie znaleziono w tekście artykułu zmieniającego ten akt — sprawdź ręcznie';
          }
        }
      } catch (e) {
        am.status = `błąd: ${String(e.message || e)}`;
        report.errors.push({ act: act.slug, amendment: ref.id, error: String(e.message || e) });
      }
      row.amendments.push(am);
    }
    report.acts.push(row);
    process.stdout.write(`${act.slug}: ${after.length} nowelizacji po ${act.statusDate}, trafienia w cytowane: ${row.amendments.reduce((n, a) => n + a.citedHits.length, 0)}\n`);
  }

  report.summary = {
    amendments: report.acts.reduce((n, a) => n + a.amendments.length, 0),
    parsed: report.acts.reduce((n, a) => n + a.amendments.filter((x) => x.segments > 0).length, 0),
    manual: report.acts.reduce((n, a) => n + a.amendments.filter((x) => x.status !== 'ok').length, 0),
    hits: report.hits.length,
    hitsInForce: report.hits.filter((h) => h.inForce).length,
    affectedItems: [...new Set(report.hits.flatMap((h) => h.citedBy))].length,
    errors: report.errors.length
  };

  writeFileSync(path.join(ROOT, 'docs', 'AMENDMENT_CHECK.json'), JSON.stringify(report, null, 2) + '\n', 'utf8');

  const s = report.summary;
  const hitRows = [...report.hits]
    .sort((a, b) => a.actShort.localeCompare(b.actShort, 'pl') || Number.parseInt(a.article, 10) - Number.parseInt(b.article, 10))
    .map((h) => `| ${h.actShort} | art. ${h.article} | ${h.address ?? h.amendment} (art. ${h.amendingArticle}) | ${h.dateForAct}${h.inForce ? ' (już obowiązuje)' : ' (przyszła)'} | ${h.kind} | ${(h.instruction ?? h.raw).split('|').join('\\|')} | ${h.citedBy.join(', ')} |`);
  const manualRows = report.acts.flatMap((a) => a.amendments.filter((x) => x.status !== 'ok').map((x) => `| ${a.act} | ${x.address ?? x.eli} | ${x.dateForAct} | ${x.status} |`));
  const md = [
    '# Nowelizacje a artykuły cytowane we wzorach i procedurach',
    '',
    `Wygenerowano: ${report.generatedAt}. Dzień odniesienia: ${TODAY}.`,
    '',
    '> Plik generowany przez `node scripts/amendment-check.mjs`. Nie edytuj ręcznie. **Korpus i dane nie zostały zmienione.** Parser czyta polecenia zmian („w art. X … otrzymuje brzmienie”) — to wskazówka do ręcznej weryfikacji, nie ustalenie prawa.',
    '',
    `Nowelizacje po dacie stanu tekstu w korpusie: **${s.amendments}**; odczytane parserem: ${s.parsed}; do ręcznego sprawdzenia: ${s.manual}; błędy: ${s.errors}.`,
    `Trafienia w artykuły cytowane przez aplikację: **${s.hits}** (w tym już obowiązujące: **${s.hitsInForce}**), dotyczą **${s.affectedItems}** wzorów i procedur.`,
    '',
    '## Trafienia',
    '',
    '| Akt | Artykuł | Nowelizacja | Data zmiany dla aktu | Rodzaj | Polecenie zmiany (dosłownie) | Cytowany przez |',
    '| --- | --- | --- | --- | --- | --- | --- |',
    ...(hitRows.length ? hitRows : ['| — | — | — | — | — | — | — |']),
    '',
    '## Do ręcznego sprawdzenia',
    '',
    '| Akt | Nowelizacja | Data | Powód |',
    '| --- | --- | --- | --- |',
    ...(manualRows.length ? manualRows : ['| — | — | — | — |']),
    '',
    '## Jak czytać',
    '',
    '- **Już obowiązuje** — data zmiany (z metadanych ISAP dla danego aktu) nie jest późniejsza niż dzień odniesienia: tekst w korpusie może nie zawierać nowego brzmienia cytowanego artykułu. Wzór i procedurę trzeba sprawdzić z aktualnym tekstem w ISAP.',
    '- **Przyszła** — zmiana wejdzie w życie później; wzór jest dziś zgodny z korpusem, ale wymaga aktualizacji przed tą datą.',
    '- **Indeks górny scalony** — nowelizacja zmienia np. art. 300⁹⁵, który w korpusie jest częścią rekordu art. 300; cytowany art. 300 mógł się nie zmienić.',
    '- **Zmiana pośrednia** — nowelizacja zmienia wcześniejszą ustawę zmieniającą; dotyczy przyszłego brzmienia.',
    '- Ustawa może mieć wyjątki od daty wejścia w życie dla poszczególnych przepisów — sprawdź przepis o wejściu w życie w ustawie zmieniającej.',
    ''
  ].join('\n');
  writeFileSync(path.join(ROOT, 'docs', 'AMENDMENT_CHECK.md'), md, 'utf8');
  console.log(`\nRaport: docs/AMENDMENT_CHECK.md — ${s.hits} trafień (${s.hitsInForce} obowiązujących), ${s.manual} do ręcznego sprawdzenia, błędy ${s.errors}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
