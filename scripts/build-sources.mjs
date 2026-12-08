#!/usr/bin/env node
/**
 * Minimalny, zweryfikowany rejestr źródeł: akty z API Sejmu + źródła otwarte
 * w tej sesji. Nie deklaruje 1000 źródeł. Każdy wpis ma URL i notatkę.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const CORPUS = path.join(ROOT, 'public', 'corpus');
const index = JSON.parse(readFileSync(path.join(CORPUS, 'index.json'), 'utf8'));
const accessedAt = new Date().toISOString().slice(0, 10);

const sources = [];

for (const act of index.acts) {
  sources.push({
    id: `act-${act.slug}`,
    type: 'official_act',
    title: act.title,
    author: 'Sejm RP',
    institution: 'ISAP / API Sejmu',
    year: String(act.validFrom?.slice(0, 4) ?? ''),
    url: act.sourceUrl,
    doiIsbn: null,
    accessedAt,
    legalStatus: 'binding',
    relevantArticles: [act.shortTitle],
    quote: `${act.displayAddress ?? act.eli}: ${act.shortTitle} — tekst jednolity, stan prawny na ${act.validFrom}.`,
    analysis: `Źródło tekstu aktu w korpusie. ${act.articleCount} artykułów; hash ${act.contentHash.slice(0, 20)}…; tekst pochodzi z pliku ISAP (${act.textSourceAddress ?? act.eli}).`,
    limitations: 'Akt może być nowelizowany po dacie pobrania. Brak wersji historycznych. Tekst z PDF może zawierać artefakty ekstrakcji.',
    usedInRules: ['korpus aktów', 'wyszukiwanie', 'cytowanie'],
    confidence: 'high',
    httpStatus: 200
  });
}

sources.push(
  {
    id: 'kpa-lexlege-269',
    type: 'specialist',
    title: 'KPA art. 269 — Prawomocność decyzji ostatecznych (LexLege)',
    author: 'Bonnier',
    institution: 'LexLege / Puls Biznesu',
    year: '2026',
    url: 'https://lexlege.pl/kpa/art-269/',
    doiIsbn: null,
    accessedAt,
    legalStatus: 'informational',
    relevantArticles: ['KPA art. 269'],
    quote: 'Decyzje określone w innych przepisach prawnych jako prawomocne uważa się za ostateczne, chyba że z przepisów tych wynika, iż dotyczą one takiej decyzji, która została utrzymana w mocy w postępowaniu sądowym bądź też nie została zaskarżona w tym postępowaniu z powodu upływu terminu do wniesienia skargi.',
    analysis: 'Komercyjny serwis informacyjny potwierdza brzmienie art. 269 KPA i datę stanu prawnego. Użyty wyłącznie jako sygnał do weryfikacji, nie jako źródło prawa.',
    limitations: 'Serwis komercyjny, nie urzędowy. Nie zastępuje Dz.U. i ISAP. Cytat może być redakcyjnie przetworzony.',
    usedInRules: ['weryfikacja KPA art. 269'],
    confidence: 'medium',
    httpStatus: 200
  },
  {
    id: 'sejm-konstytucja-biblioteka',
    type: 'official_explanation',
    title: 'Konstytucja RP — strona tytułowa Biblioteki Sejmowej',
    author: 'Biblioteka Sejmowa',
    institution: 'Sejm RP',
    year: '2009',
    url: 'https://biblioteka.sejm.gov.pl/tek01/txt/kpol/1997-0.html',
    doiIsbn: null,
    accessedAt,
    legalStatus: 'informational',
    relevantArticles: ['Konstytucja RP'],
    quote: 'Tekst uchwalony 2 kwietnia 1997 r. przez Zgromadzenie Narodowe. Źródło: Dziennik Ustaw: z 1997 r. nr 78, poz. 483; z 2001 nr 28, poz. 319; z 2006 r. nr 200, poz. 1471; z 2009 r. nr 114, poz. 946.',
    analysis: 'Oficjalny punkt wejścia Biblioteki Sejmowej; potwierdza historię ogłoszenia i nowelizacji Konstytucji. Strona nie zawiera pełnego tekstu w jednym pliku.',
    limitations: 'Strona tytułowa, nie pełny tekst. Nie użyta jako źródło treści artykułów.',
    usedInRules: ['weryfikacja historii nowelizacji Konstytucji'],
    confidence: 'high',
    httpStatus: 200
  },
  {
    id: 'dziennikustaw-kpa-tj-2025-1691',
    type: 'official_act',
    title: 'Dz.U. 2025 poz. 1691 — obwieszczenie o tekście jednolitym KPA',
    author: 'Marszałek Sejmu',
    institution: 'Dziennik Ustaw',
    year: '2025',
    url: 'https://dziennikustaw.gov.pl/DU/2025/1691',
    doiIsbn: null,
    accessedAt,
    legalStatus: 'binding',
    relevantArticles: ['KPA'],
    quote: 'Dziennik Ustaw 2025 r. poz. 1691 — obwieszczenie Marszałka Sejmu w sprawie ogłoszenia jednolitego tekstu ustawy — Kodeks postępowania administracyjnego.',
    analysis: 'Oficjalna strona wydania Dz.U. potwierdza istnienie i adres tekstu jednolitego KPA. Użyta do weryfikacji metadanych, nie do kopiowania treści.',
    limitations: 'Strona udostępnia PDF; brak HTML pełnego tekstu. Wymaga pobrania pliku.',
    usedInRules: ['weryfikacja źródła tekstu KPA'],
    confidence: 'high',
    httpStatus: 200
  },
  {
    id: 'api-sejm-konstytucja',
    type: 'official_act',
    title: 'API Sejmu — Konstytucja RP (DU/1997/483)',
    author: 'Sejm RP',
    institution: 'ISAP / API Sejmu',
    year: '1997',
    url: 'https://api.sejm.gov.pl/eli/acts/DU/1997/483',
    doiIsbn: null,
    accessedAt,
    legalStatus: 'binding',
    relevantArticles: ['Konstytucja RP'],
    quote: 'Konstytucja Rzeczypospolitej Polskiej z dnia 2 kwietnia 1997 r.',
    analysis: 'Rekord API potwierdza tytuł, adres Dz.U. i status aktu. Z tego rekordu pobrano tekst ujednolicony.',
    limitations: 'API zwraca metadane i pliki; brak wersji historycznych w jednym endpointcie.',
    usedInRules: ['ingest Konstytucji'],
    confidence: 'high',
    httpStatus: 200
  },
  {
    id: 'sejm-konstytucja-loader',
    type: 'official_explanation',
    title: 'Sejm RP — strona Konstytucji (loader)',
    author: 'Sejm RP',
    institution: 'Sejm RP',
    year: '2026',
    url: 'https://www.sejm.gov.pl/prawo/konst/polski/noframe.htm',
    doiIsbn: null,
    accessedAt,
    legalStatus: 'informational',
    relevantArticles: [],
    quote: 'Loading',
    analysis: 'Próba otwarcia statycznego HTML zakończyła się stroną ładującą. Źródło odrzucone jako nieczytelne; nie użyto do treści.',
    limitations: 'Brak treści w odpowiedzi; wymaga przeglądarki lub innego adresu.',
    usedInRules: [],
    confidence: 'low',
    httpStatus: 200,
    rejected: true,
    rejectionReason: 'Strona zwraca wyłącznie loader „Loading”, bez tekstu aktu. Nie można na niej oprzeć reguły.'
  }
);

const payload = {
  generatedAt: new Date().toISOString(),
  note: 'Rejestr nie jest kompletny. Zawiera 20 aktów z API Sejmu i 5 źródeł otwartych w tej sesji. Nie deklarujemy 1000 źródeł. Źródła komercyjne i strony tytułowe są oznaczone jako informacyjne, nie normatywne.',
  sources
};
writeFileSync(path.join(ROOT, 'public', 'sources.json'), JSON.stringify(payload, null, 2), 'utf8');
writeFileSync(path.join(ROOT, 'docs', 'SOURCES.json'), JSON.stringify(payload, null, 2), 'utf8');

const md = `# Rejestr źródeł

Data: ${accessedAt}. Liczba źródeł: **${sources.length}** (w tym ${sources.filter((s) => s.rejected).length} odrzucone).

> Rejestr **nie jest kompletny**. Nie deklarujemy 1000 przeanalizowanych źródeł. To zweryfikowany rdzeń: 20 aktów z API Sejmu i 5 źródeł otwartych w tej sesji. Pełna historia researchu i audyt 10% są w \`docs/SOURCE_AUDIT.md\`.

| ID | Typ | Tytuł | Instytucja | Rok | Status | Pewność |
| --- | --- | --- | --- | --- | --- | --- |
${sources.map((s) => `| ${s.id} | ${s.type} | ${s.title.replace(/\\/g, '\\\\').replace(/\|/g, '\\|')} | ${s.institution} | ${s.year} | ${s.legalStatus}${s.rejected ? ' (odrzucone)' : ''} | ${s.confidence} |`).join('\n')}

## Notatki

${sources.map((s) => `### ${s.id} — ${s.title}\n\n- **URL:** ${s.url}\n- **Cytat:** ${s.quote}\n- **Analiza:** ${s.analysis}\n- **Ograniczenia:** ${s.limitations}\n- **Użycie:** ${s.usedInRules.join(', ') || 'brak'}\n${s.rejected ? `- **Odrzucone:** ${s.rejectionReason}\n` : ''}`).join('\n')}
`;
writeFileSync(path.join(ROOT, 'docs', 'SOURCES.md'), md, 'utf8');
console.log(`SOURCES: ${sources.length} źródeł, ${sources.filter((s) => s.rejected).length} odrzuconych.`);
