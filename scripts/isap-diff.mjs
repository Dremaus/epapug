#!/usr/bin/env node
/**
 * Raport różnic między korpusem ePapug a bieżącymi metadanymi ISAP (api.sejm.gov.pl/eli).
 *
 * TYLKO RAPORT. Skrypt niczego nie zmienia w public/corpus ani w public/sources.json.
 * Aktualizacja korpusu to osobna, ręczna decyzja: `npm run corpus` + przegląd + testy.
 *
 * Dla każdego aktu z public/corpus/index.json sprawdza:
 *  1. czy w ISAP jest nowszy tekst jednolity niż ten, z którego zbudowano korpus;
 *  2. czy zmieniła się data ostatniej zmiany metadanych (changeDate);
 *  3. akty zmieniające, których nie było w korpusie (nowe nowelizacje);
 *  4. akty zmieniające z datą późniejszą niż data stanu prawnego tekstu jednolitego w korpusie
 *     (zmiany, których tekst w korpusie może jeszcze nie zawierać).
 *
 * Wynik: docs/ISAP_DIFF.json i docs/ISAP_DIFF.md. Kod wyjścia 0 także przy różnicach (to raport, nie bramka);
 * kod 2 tylko wtedy, gdy nie udało się sprawdzić żadnego aktu.
 *
 * Użycie: npm run isap:diff  [-- --offline]   (--offline: raport z samych danych lokalnych, bez sieci)
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const API = 'https://api.sejm.gov.pl/eli/acts';
const OFFLINE = process.argv.includes('--offline');
const UA = 'ePapug/0.1 (corpus diff report)';

async function fetchJson(url, attempts = 3) {
  let last;
  for (let i = 0; i < attempts; i += 1) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (e) {
      last = e;
      await new Promise((r) => setTimeout(r, 500 * (i + 1)));
    }
  }
  throw last;
}

function latestTextEli(meta) {
  const list = meta.references?.['Inf. o tekście jednolitym'] || [];
  if (!list.length) return null;
  const sorted = [...list].sort((a, b) => {
    const pa = a.id.split('/');
    const pb = b.id.split('/');
    return Number(pb[1]) - Number(pa[1]) || Number(pb[2]) - Number(pa[2]);
  });
  return sorted[0].id;
}

function amendmentsOf(meta) {
  return (meta.references?.['Akty zmieniające'] || []).map((x) => ({ eli: x.id, date: x.date || null }));
}

const day = (s) => (s ? String(s).slice(0, 10) : null);

async function main() {
  const index = JSON.parse(await readFile(path.join(ROOT, 'public', 'corpus', 'index.json'), 'utf8'));
  const report = {
    generatedAt: new Date().toISOString(),
    mode: OFFLINE ? 'offline' : 'online',
    corpusGeneratedAt: index.generatedAt,
    note: 'Raport. Korpus NIE został zmieniony. Decyzję o aktualizacji podejmuje człowiek.',
    acts: []
  };

  for (const entry of index.acts) {
    const act = JSON.parse(await readFile(path.join(ROOT, 'public', 'corpus', 'acts', `${entry.slug}.json`), 'utf8'));
    const statusDate = day(act.textSourceStatusDate || act.validFrom);
    const known = new Set((act.amendments || []).map((a) => a.eli));
    // fetch-corpus.mjs zapisuje najwyżej 400 powiązań — przy obciętej liście różnica zbiorów dawałaby fałszywe „nowe”.
    const truncated = (act.amendments || []).length >= 400;
    const row = {
      slug: entry.slug,
      act: entry.shortTitle,
      eli: entry.eli,
      corpusText: act.textSourceEli,
      corpusTextAddress: act.textSourceAddress,
      corpusStatusDate: statusDate,
      corpusChangeDate: act.changeDate,
      accessedAt: act.accessedAt,
      isapText: null,
      isapChangeDate: null,
      newerText: false,
      changeDateMoved: false,
      amendmentListTruncated: truncated,
      newAmendments: [],
      amendmentsAfterStatusDate: [],
      error: null
    };

    // Zmiany późniejsze niż data stanu tekstu jednolitego — da się policzyć z danych lokalnych.
    row.amendmentsAfterStatusDate = (act.amendments || [])
      .filter((a) => a.group === 'Akty zmieniające' && a.date && statusDate && a.date > statusDate)
      .map((a) => ({ eli: a.eli, date: a.date }));

    if (!OFFLINE) {
      try {
        const meta = await fetchJson(`${API}/${entry.eli}`);
        row.isapText = latestTextEli(meta);
        row.isapChangeDate = meta.changeDate || null;
        row.newerText = Boolean(row.isapText && row.isapText !== act.textSourceEli);
        row.changeDateMoved = Boolean(row.isapChangeDate && row.isapChangeDate !== act.changeDate);
        row.newAmendments = truncated ? [] : amendmentsOf(meta).filter((a) => !known.has(a.eli));
        const after = amendmentsOf(meta).filter((a) => a.date && statusDate && a.date > statusDate);
        row.amendmentsAfterStatusDate = after;
      } catch (e) {
        row.error = String(e?.message || e);
      }
    }
    report.acts.push(row);
    process.stdout.write(`${row.slug}: ${row.error ? `błąd (${row.error})` : row.newerText ? 'NOWSZY TEKST JEDNOLITY' : row.newAmendments.length ? `${row.newAmendments.length} nowych nowelizacji` : 'bez zmian'}\n`);
  }

  const checked = report.acts.filter((a) => !a.error).length;
  report.summary = {
    acts: report.acts.length,
    checked,
    errors: report.acts.length - checked,
    newerText: report.acts.filter((a) => a.newerText).length,
    withNewAmendments: report.acts.filter((a) => a.newAmendments.length).length,
    withAmendmentsAfterStatusDate: report.acts.filter((a) => a.amendmentsAfterStatusDate.length).length
  };

  await writeFile(path.join(ROOT, 'docs', 'ISAP_DIFF.json'), JSON.stringify(report, null, 2) + '\n', 'utf8');

  const lines = [
    '# Raport różnic korpus ↔ ISAP',
    '',
    `Wygenerowano: ${report.generatedAt} (tryb: ${report.mode}). Korpus z: ${report.corpusGeneratedAt}.`,
    '',
    '> Plik generowany przez `npm run isap:diff`. Nie edytuj ręcznie. **Korpus nie został zmieniony** — to raport do decyzji człowieka.',
    '',
    `Sprawdzono ${checked} z ${report.acts.length} aktów; błędy: ${report.summary.errors}. Nowszy tekst jednolity: ${report.summary.newerText}. Nowe nowelizacje: ${report.summary.withNewAmendments}. Nowelizacje późniejsze niż data stanu tekstu w korpusie: ${report.summary.withAmendmentsAfterStatusDate}.`,
    '',
    '| Akt | Tekst w korpusie | Stan prawny | Tekst w ISAP | Nowszy tekst | Nowe nowelizacje | Nowelizacje po dacie stanu |',
    '| --- | --- | --- | --- | --- | ---: | ---: |',
    ...report.acts.map(
      (a) =>
        `| ${a.act} | ${a.corpusTextAddress ?? a.corpusText} | ${a.corpusStatusDate ?? '—'} | ${a.error ? `błąd: ${a.error}` : a.isapText ?? '—'} | ${a.error ? '?' : a.newerText ? '**tak**' : 'nie'} | ${a.error ? '?' : a.amendmentListTruncated ? 'n/d (lista w korpusie obcięta)' : a.newAmendments.length} | ${a.amendmentsAfterStatusDate.length} |`
    ),
    '',
    '## Jak czytać',
    '',
    '- **Nowszy tekst jednolity** — ISAP ma obwieszczenie nowsze niż to, z którego zbudowano korpus. Cytaty mogą być nieaktualne.',
    '- **n/d (lista obcięta)** — korpus przechowuje najwyżej 400 powiązań aktu, więc „nowych” nowelizacji nie da się wyznaczyć różnicą zbiorów; miarodajna jest kolumna „po dacie stanu”.',
    '- **Nowelizacje po dacie stanu** — akty zmieniające z datą późniejszą niż data stanu prawnego tekstu jednolitego. Tekst w korpusie może ich nie zawierać, nawet jeśli nie ma nowszego obwieszczenia.',
    '- Data przy nowelizacji pochodzi z metadanych ISAP (pole `date`); znaczenie daty (ogłoszenie czy wejście w życie) sprawdź w ISAP.',
    '- Decyzja o aktualizacji: `npm run corpus`, potem `npm test` i przegląd cytatów wzorów (testy terminów w `src/data/session4.test.ts`).',
    ''
  ];
  await writeFile(path.join(ROOT, 'docs', 'ISAP_DIFF.md'), lines.join('\n'), 'utf8');
  console.log(`\nRaport: docs/ISAP_DIFF.md (${checked}/${report.acts.length} sprawdzonych)`);
  if (!OFFLINE && checked === 0) process.exit(2);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
