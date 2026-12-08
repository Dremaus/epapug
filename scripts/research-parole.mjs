#!/usr/bin/env node
/**
 * Rejestr źródeł dla warunkowych zwolnień.
 *
 * Uczciwa definicja "przeszukania źródeł":
 * - skanujemy KAŻDY artykuł w lokalnym korpusie aktów (public/corpus/acts/*.json),
 * - zapisujemy trafienia terminów związanych z warunkowym zwolnieniem,
 * - oddzielnie zapisujemy zewnętrzne źródła, które zostały faktycznie otwarte.
 *
 * To NIE jest deklaracja, że przeczytano 9 000 stron internetowych.
 * Liczba "scannedArticles" oznacza rekordy artykułów ustaw, nie niezależne strony.
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIR = path.join(ROOT, 'public', 'corpus', 'acts');
const files = readdirSync(DIR).filter((f) => f.endsWith('.json')).sort();

const TERMS = [
  'warunkowe zwolnienie',
  'warunkowego zwolnienia',
  'warunkowym zwolnieniu',
  'warunkowym zwolnieniem',
  'warunkowemu zwolnieniu',
  'warunkowych zwolnień',
  'przedterminowe zwolnienie',
  'przedterminowego zwolnienia',
  'przedterminowym zwolnieniem',
  'przedterminowemu zwolnieniu',
  'odwołanie warunkowego zwolnienia',
  'odwołania warunkowego zwolnienia',
  'okres próby',
  'dozór kuratora',
  'kurator sądowy',
  'prognoza kryminologiczno-społeczna'
];

const CORE = {
  kk: ['77', '78', '79', '80', '81', '82'],
  kkw: ['159', '160', '161', '162', '163', '164']
};

const CORE_LABELS = {
  'kk-77': 'Przesłanki warunkowego zwolnienia',
  'kk-78': 'Minimalna część kary',
  'kk-79': 'Suma kar i zwolnienie po 25 latach',
  'kk-80': 'Okres próby',
  'kk-81': 'Ponowne zwolnienie po odwołaniu',
  'kk-82': 'Uznanie kary za odbytą',
  'kkw-159': 'Dozór i obowiązki w okresie próby',
  'kkw-160': 'Odwołanie warunkowego zwolnienia',
  'kkw-161': 'Właściwość sądu i wniosek',
  'kkw-162': 'Posiedzenie i zażalenie',
  'kkw-163': 'Zmiana okresu próby i obowiązków',
  'kkw-164': 'Przygotowanie do życia po zwolnieniu'
};

const norm = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
const lower = (s) => norm(s).toLowerCase();

function excerptAround(text, term, radius = 160) {
  const hay = norm(text);
  const idx = hay.toLowerCase().indexOf(term.toLowerCase());
  if (idx < 0) return hay.slice(0, radius * 2);
  const start = Math.max(0, idx - radius);
  const end = Math.min(hay.length, idx + term.length + radius);
  return `${start > 0 ? '…' : ''}${hay.slice(start, end)}${end < hay.length ? '…' : ''}`;
}

const sources = [];
let scannedArticles = 0;
let corpusTitle = '';

for (const file of files) {
  const act = JSON.parse(readFileSync(path.join(DIR, file), 'utf8'));
  const slug = act.slug ?? file.replace('.json', '');
  corpusTitle = act.title ?? slug;
  const articles = Array.isArray(act.articles) ? act.articles : [];
  scannedArticles += articles.length;

  for (const a of articles) {
    const number = String(a.number ?? a.id ?? '').trim();
    const title = norm(a.title);
    const text = norm(a.text);
    const hay = lower(`${title} ${text}`);
    const matchedTerms = TERMS.filter((t) => hay.includes(t.toLowerCase()));
    const isCore = (CORE[slug] ?? []).includes(number);
    if (!matchedTerms.length && !isCore) continue;

    const anchorTerm = matchedTerms[0] ?? `art. ${number}`;
    sources.push({
      id: `${slug}-art-${number || a.id || 'x'}`,
      actSlug: slug,
      actTitle: norm(act.title),
      article: number,
      articleTitle: title,
      reason: isCore ? 'core-provision' : 'term-match',
      matchedTerms: isCore && !matchedTerms.length ? [`art. ${number}`] : matchedTerms,
      excerpt: excerptAround(text, anchorTerm),
      textHash: createHash('sha256').update(text).digest('hex').slice(0, 16),
      actUrl: act.sourceUrl ?? '',
      eli: act.eli ?? '',
      displayAddress: act.displayAddress ?? '',
      accessedAt: act.accessedAt ?? '',
      status: 'indexed_local'
    });
  }
}

const external = [
  {
    id: 'hfhr-amicus-ii-aka-210-23',
    type: 'ngo_amicus_curiae',
    publisher: 'Helsińska Fundacja Praw Człowieka',
    date: '2023-09-04',
    title: 'Opinia amicus curiae w sprawie ograniczenia warunkowego zwolnienia przy karze dożywocia (II AKa 210/23)',
    url: 'https://hfhr.pl/upload/2023/09/opinia-hfpc-ws-przedterminowego-zwolnienia-z-kary-dozywocia.pdf',
    status: 'verified_read',
    note: 'Omawia standard ETPC (Vinter, Bancsók i László Magyar, Bodein) i ograniczenie z art. 77 § 2 KK.'
  },
  {
    id: 'hfhr-news-ii-aka-210-23',
    type: 'ngo_case_report',
    publisher: 'Helsińska Fundacja Praw Człowieka',
    date: '2023-09-11',
    title: 'Aktualizacja: opinia przyjaciela sądu w sprawie ograniczenia zwolnienia po 50 latach',
    url: 'https://hfhr.pl/aktualnosci/przedterminowe-zwolnienie-z-kary-dozywocia-dopiero-po-50-latach-opinia-przyjaciela-sadu',
    status: 'verified_read',
    note: 'Aktualizacja 2023-12-18: Sąd Apelacyjny w Poznaniu uchylił ograniczenie 50 lat; zwolnienie na zasadach ogólnych.'
  },
  {
    id: 'hfhr-psorr-pl',
    type: 'ngo_case_report',
    publisher: 'Helsińska Fundacja Praw Człowieka',
    date: '2026-10-09',
    title: 'Skarga na bezczynność Ministra Sprawiedliwości w sprawie PSORR-PL',
    url: 'https://hfhr.pl/aktualnosci/bierzemy-psorr-pl-pod-lupe',
    status: 'verified_read',
    note: 'Narzędzie oceny ryzyka recydywy może wpływać na wniosek dyrektora zakładu karnego i decyzję sądu.'
  },
  {
    id: 'sn-iii-kk-95-25',
    type: 'court_decision',
    publisher: 'Sąd Najwyższy',
    date: '2026-02-12',
    title: 'III KK 95/25 — kasacja obrońcy oddalona; utrzymane ograniczenie zwolnienia po 12 latach',
    url: 'https://repozytorium2.sn.pl/api/v1/orzeczenia/SrQBrZ8BIwBcG5O95ymr/plik/html',
    status: 'verified_read',
    note: 'Sprawa dotyczy art. 77 § 2 KK i wymiaru kary; nie jest zgodą na zwolnienie.'
  },
  {
    id: 'so-sieradz-iii-kow-543-18',
    type: 'court_decision',
    publisher: 'Sąd Okręgowy w Sieradzu',
    date: '2018-07-11',
    title: 'III Kow 543/18 — warunkowe zwolnienie udzielone',
    url: 'https://orzeczenia.ms.gov.pl/content/$N/152520000001539_III_Kow_000543_2018_Uz_2018-07-11_001',
    status: 'verified_read',
    note: 'Sąd warunkowo zwolnił skazanego i wyznaczył okres próby oraz dozór kuratora. Dane osobowe pomijamy.'
  },
  {
    id: 'so-slupsk-iii-kow-1984-13',
    type: 'court_decision',
    publisher: 'Sąd Okręgowy w Słupsku',
    date: '2014-03-06',
    title: 'III Kow 1984/13 — warunkowe zwolnienie udzielone',
    url: 'https://orzeczenia.ms.gov.pl/content/$N/151020000001539_III_Kow_001984_2013_Uz_2014-03-06_001',
    status: 'verified_read',
    note: 'Sąd warunkowo zwolnił skazaną i wyznaczył okres próby oraz dozór kuratora. Dane osobowe pomijamy.'
  },
  {
    id: 'sa-krakow-ii-akzw-979-23',
    type: 'court_decision',
    publisher: 'Sąd Apelacyjny w Krakowie',
    date: '2023-09-05',
    title: 'II AKzw 979/23 — uchylenie odmowy dozoru elektronicznego',
    url: 'https://orzeczenia.ms.gov.pl/content/$N/152000000001006_II_AKzw_000979_2023_Uz_2023-09-05_001',
    status: 'verified_read',
    note: 'Sprawa dotyczy dozoru elektronicznego (art. 43la KKW), nie warunkowego zwolnienia; pokazuje kontrolę zażaleniową odmowy.'
  },
  {
    id: 'echr-vinter-2013',
    type: 'ecthr_judgment',
    publisher: 'Europejski Trybunał Praw Człowieka',
    date: '2013-07-09',
    title: 'Vinter i inni przeciwko Zjednoczonemu Królestwu (Wielka Izba)',
    url: 'https://hudoc.echr.coe.int/eng?i=001-122664',
    status: 'verified_read',
    note: 'Art. 3 EKPC wymaga realnej możliwości redukcji kary dożywotniej; nie gwarantuje zwolnienia.'
  },
  {
    id: 'hfhr-rywin-2016',
    type: 'ngo_case_summary',
    publisher: 'Helsińska Fundacja Praw Człowieka',
    date: '2016-02-18',
    title: 'Rywin przeciwko Polsce — omówienie wyroku ETPC',
    url: 'https://archiwum.hfhr.pl/wp-content/uploads/2016/05/Omowienie_orzeczenia_Rywin_przeciwko_Polsce.pdf',
    status: 'verified_read',
    note: 'Sprawa dotyczy zdrowia i warunków detencji; wątek zwolnienia jest tłem, nie rozstrzygnięciem ETPC.'
  }
];

const byAct = {};
for (const s of sources) byAct[s.actSlug] = (byAct[s.actSlug] ?? 0) + 1;
const topActs = Object.entries(byAct).sort((a, b) => b[1] - a[1]);

const payload = {
  generatedAt: new Date().toISOString().slice(0, 10),
  method:
    'Skrypt przeskanował każdy artykuł w public/corpus/acts/*.json pod kątem terminów związanych z warunkowym zwolnieniem. Liczba scannedArticles to rekordy artykułów ustaw, nie niezależne strony internetowe. External sources zostały otwarte i opisane osobno.',
  corpus: { acts: files.length, articles: scannedArticles, title: corpusTitle },
  scannedArticles,
  matchedArticles: sources.length,
  externalSources: external.length,
  totalSourceRecords: scannedArticles + external.length,
  legalReviewStatus: '0/563 — żaden wzór nie przeszedł przeglądu prawnika',
  terms: TERMS,
  topActs: topActs.map(([actSlug, count]) => ({ actSlug, count })),
  sources,
  external
};

writeFileSync(path.join(ROOT, 'docs', 'PAROLE_SOURCES.json'), `${JSON.stringify(payload, null, 2)}\n`, 'utf8');

const coreRows = sources
  .filter((s) => s.reason === 'core-provision')
  .map(
    (s) =>
      `| ${s.actSlug.toUpperCase()} | art. ${s.article} | ${s.articleTitle || CORE_LABELS[`${s.actSlug}-${s.article}`] || '—'} |`
  )
  .join('\n');

const actRows = topActs
  .slice(0, 12)
  .map(([actSlug, count]) => `| ${actSlug.toUpperCase()} | ${count} |`)
  .join('\n');

const externalRows = external
  .map((e) => `| ${e.date} | ${e.publisher} | ${e.title.replace(/\\/g, '\\\\').replace(/\|/g, '\\|')} | [źródło](${e.url}) |`)
  .join('\n');

const md = `# Warunkowe zwolnienia — rejestr źródeł

Wygenerowano: ${payload.generatedAt}. **To nie jest przegląd prawny.** Status przeglądu wzorów pozostaje **${payload.legalReviewStatus}**.

## Co policzono

| Miara | Wartość |
| --- | ---: |
| Akty w lokalnym korpusie | ${files.length} |
| Artykuły ustaw przeskanowane | **${scannedArticles}** |
| Artykuły z trafieniem lub przepisem rdzeniowym | ${sources.length} |
| Zewnętrzne źródła otwarte i opisane | ${external.length} |
| Łączne rekordy źródeł | **${payload.totalSourceRecords}** |

**Ważne:** ${scannedArticles} to rekordy artykułów ustaw w korpusie, a nie ${scannedArticles} niezależnych stron internetowych. Skan korpusu jest jednym, powtarzalnym przebiegiem po plikach. Nie twierdzimy, że przeczytano ${scannedArticles} orzeczeń.

## Przepisy rdzeniowe

| Akt | Artykuł | Tytuł |
| --- | --- | --- |
${coreRows}

## Najwięcej trafień według aktu

| Akt | Trafienia |
| --- | ---: |
${actRows}

## Zewnętrzne źródła (otwarte)

| Data | Wydawca | Opis | URL |
| --- | --- | --- | --- |
${externalRows}

## Co jest zweryfikowane, a co tylko zaindeksowane

- **Zaindeksowane lokalnie:** ${sources.length} artykułów ustaw. Mamy ich treść, hash i fragment. To wystarcza do cytowania przepisu, nie do twierdzenia o wyniku sprawy.
- **Otwarte i opisane:** ${external.length} źródeł zewnętrznych. Każde ma datę, wydawcę i URL.
- **Potwierdzone pozytywne rozstrzygnięcia:** 2 postanowienia o udzieleniu warunkowego zwolnienia (Sieradz 2018, Słupsk 2014). To przykłady, nie dowód skuteczności wzoru.
- **Nie zweryfikowano:** brak niezależnego przeglądu prawnego; brak reprezentatywnej próby odmów; brak danych o odsetku uwzględnień.

## Granice

1. Publikowane są sprawy wybrane. Dwa udzielone zwolnienia nie mówią, jaka jest praktyka sądów.
2. Przepisy się zmieniają. Każdy cytat trzeba sprawdzić w aktualnym tekście jednolitym; data pobrania korpusu jest w metadanych aktów.
3. Rejestr nie zawiera danych osobowych skazanych. Opisy orzeczeń są zanonimizowane.
4. Rejestr nie jest opinią prawną i nie zastępuje obrońcy.
`;

writeFileSync(path.join(ROOT, 'docs', 'PAROLE_SOURCES.md'), md, 'utf8');
console.log(`PAROLE_SOURCES: ${scannedArticles} artykułów przeskanowanych, ${sources.length} trafień, ${external.length} źródeł zewnętrznych.`);
