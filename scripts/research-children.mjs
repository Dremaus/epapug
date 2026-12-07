#!/usr/bin/env node
/**
 * Rejestr źródeł dla obszaru „prawa rodzicielskie i dziecko z niepełnosprawnością”.
 *
 * Zasada: liczy się tylko dokument faktycznie otwarty w tej sesji i zapisany
 * z URL-em, statusem HTTP, hash-em treści i dosłownym cytatem. Korpus ePapug
 * jest skanowany osobno i NIE jest wliczany do rejestru zewnętrznego.
 *
 * Główne źródło: SAOS (System Analizy Orzeczeń Sądowych), API publiczne.
 * Rejestr nie twierdzi, że orzeczenie jest prawem ani że jest prawomocne.
 */
import { mkdirSync, writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT_JSON = path.join(ROOT, 'docs', 'CHILDREN_SOURCES.json');
const OUT_MD = path.join(ROOT, 'docs', 'CHILDREN_SOURCES.md');
const SAOS = 'https://www.saos.org.pl/api';
const ACCESSED = new Date().toISOString().slice(0, 10);
const TARGET = 1000;
const PER_TERM = 100;
const TERM_QUOTA = 40;
const MAX_TOTAL = 1200;
const CONCURRENCY = 6;

const TERMS = [
  { id: 'wladza-rodzicielska', label: 'władza rodzicielska', query: '"władza rodzicielska"', stems: ['wladz', 'rodziciel'] },
  { id: 'ograniczenie-wladzy', label: 'ograniczenie władzy rodzicielskiej', query: '"ograniczenie władzy rodzicielskiej"', stems: ['ogranicz', 'wladz', 'rodziciel'] },
  { id: 'pozbawienie-wladzy', label: 'pozbawienie władzy rodzicielskiej', query: '"pozbawienie władzy rodzicielskiej"', stems: ['pozbaw', 'wladz', 'rodziciel'] },
  { id: 'kontakty', label: 'kontakty z dzieckiem', query: '"kontakty z dzieckiem"', stems: ['kontakt', 'dzieck'] },
  { id: 'miejsce-pobytu', label: 'miejsce pobytu dziecka', query: '"miejsce pobytu dziecka"', stems: ['miejs', 'pobyt', 'dzieck'] },
  { id: 'piecza-naprzemienna', label: 'piecza naprzemienna', query: '"piecza naprzemienna"', stems: ['piecz', 'naprzemien'] },
  { id: 'alimenty', label: 'alimenty', query: '"alimenty"', stems: ['aliment'] },
  { id: 'niepelnosprawnosc', label: 'niepełnosprawność', query: '"niepełnosprawność"', stems: ['niepelnosprawn'] },
  { id: 'orzeczenie-niepelnosprawnosc', label: 'orzeczenie o niepełnosprawności', query: '"orzeczenie o niepełnosprawności"', stems: ['orzecz', 'niepelnosprawn'] },
  { id: 'ksztalcenie-specjalne', label: 'kształcenie specjalne', query: '"kształcenie specjalne"', stems: ['ksztalc', 'specjal'] },
  { id: 'swiadczenie-pielegnacyjne', label: 'świadczenie pielęgnacyjne', query: '"świadczenie pielęgnacyjne"', stems: ['swiadcz', 'pielegnacyj'] },
  { id: 'zasilek-pielegnacyjny', label: 'zasiłek pielęgnacyjny', query: '"zasiłek pielęgnacyjny"', stems: ['zasilek', 'pielegnacyj'] },
  { id: 'niebieska-karta', label: 'Niebieska Karta', query: '"Niebieska Karta"', stems: ['niebiesk', 'kart'] },
  { id: 'przemoc-domowa', label: 'przemoc domowa', query: '"przemoc domowa"', stems: ['przemoc', 'domow'] },
  { id: 'uprowadzenie', label: 'uprowadzenie dziecka', query: '"uprowadzenie dziecka"', stems: ['uprowadz', 'dzieck'] },
  { id: 'konwencja-haska', label: 'Konwencja haska', query: '"Konwencja haska"', stems: ['konwencj', 'hask'] },
  { id: 'kontakty-ojca', label: 'kontakty ojca z dzieckiem', query: '"kontakty ojca"', stems: ['kontakt', 'ojc'] },
  { id: 'kontakty-matki', label: 'kontakty matki z dzieckiem', query: '"kontakty matki"', stems: ['kontakt', 'matk'] },
  { id: 'zgoda-leczenie', label: 'zgoda na leczenie dziecka', query: '"zgoda na leczenie"', stems: ['zgod', 'lecz'] },
  { id: 'paszport-dziecka', label: 'paszport dziecka', query: '"paszport dziecka"', stems: ['paszport', 'dzieck'] },
  { id: 'kurator-rodzinny', label: 'kurator rodzinny', query: '"kurator rodzinny"', stems: ['kurator', 'rodzin'] },
  { id: 'wysluchanie-dziecka', label: 'wysłuchanie dziecka', query: '"wysłuchanie dziecka"', stems: ['wysluch', 'dzieck'] },
  { id: 'mediacja-rodzinna', label: 'mediacja rodzinna', query: '"mediacja rodzinna"', stems: ['mediac', 'rodzin'] },
  { id: 'adopcja', label: 'adopcja', query: '"adopcja"', stems: ['adopcj'] },
  { id: 'piecza-zastepcza', label: 'piecza zastępcza', query: '"piecza zastępcza"', stems: ['piecz', 'zastepcz'] },
  { id: 'rodzina-zastepcza', label: 'rodzina zastępcza', query: '"rodzina zastępcza"', stems: ['rodzin', 'zastepcz'] },
  { id: 'asystent-rodziny', label: 'asystent rodziny', query: '"asystent rodziny"', stems: ['asystent', 'rodzin'] },
  { id: 'przemoc-wobec-dziecka', label: 'przemoc wobec dziecka', query: '"przemoc wobec dziecka"', stems: ['przemoc', 'dzieck'] },
  { id: 'alkohol-rodzina', label: 'alkohol w rodzinie', query: '"alkohol"', stems: ['alkohol', 'rodzin'] },
  { id: 'ubezwlasnowolnienie', label: 'ubezwłasnowolnienie', query: '"ubezwłasnowolnienie"', stems: ['ubezwlasnowoln'] },
  { id: 'opiekun-prawny', label: 'opiekun prawny', query: '"opiekun prawny"', stems: ['opiekun', 'prawn'] },
  { id: 'pfron', label: 'PFRON', query: '"PFRON"', stems: ['pfron'] },
  { id: 'karta-parkingowa', label: 'karta parkingowa', query: '"karta parkingowa"', stems: ['kart', 'parking'] },
  { id: 'ulga-rehabilitacyjna', label: 'ulga rehabilitacyjna', query: '"ulga rehabilitacyjna"', stems: ['ulg', 'rehabilit'] },
  { id: 'turnus-rehabilitacyjny', label: 'turnus rehabilitacyjny', query: '"turnus rehabilitacyjny"', stems: ['turnus', 'rehabilit'] },
  { id: 'nfz', label: 'NFZ', query: '"NFZ"', stems: ['nfz'] },
  { id: 'dowoz-szkola', label: 'dowóz do szkoły', query: '"dowóz do szkoły"', stems: ['dowoz', 'szkol'] },
  { id: 'nauczanie-indywidualne', label: 'nauczanie indywidualne', query: '"nauczanie indywidualne"', stems: ['nauczan', 'indywidual'] },
  { id: 'ipet', label: 'IPET', query: '"IPET"', stems: ['ipet'] },
  { id: 'poradnia-psychologiczna', label: 'poradnia psychologiczno-pedagogiczna', query: '"poradnia psychologiczno-pedagogiczna"', stems: ['poradni', 'psychologicz'] },
  { id: 'orzeczenie-poradni', label: 'orzeczenie poradni', query: '"orzeczenie poradni"', stems: ['orzecz', 'poradni'] },
  { id: 'rewalidacja', label: 'rewalidacja', query: '"rewalidacja"', stems: ['rewalid'] },
  { id: 'zasilek-rodzinny', label: 'zasiłek rodzinny', query: '"zasiłek rodzinny"', stems: ['zasilek', 'rodzin'] },
  { id: 'swiadczenie-wychowawcze', label: 'świadczenie wychowawcze', query: '"świadczenie wychowawcze"', stems: ['swiadcz', 'wychowaw'] },
  { id: 'fundusz-alimentacyjny', label: 'fundusz alimentacyjny', query: '"fundusz alimentacyjny"', stems: ['fundusz', 'aliment'] },
  { id: 'egzekucja-alimentow', label: 'egzekucja alimentów', query: '"egzekucja alimentów"', stems: ['egzekucj', 'aliment'] },
  { id: 'odebranie-dziecka', label: 'odebranie dziecka', query: '"odebranie dziecka"', stems: ['odebran', 'dzieck'] },
  { id: 'zakaz-kontaktow', label: 'zakaz kontaktów', query: '"zakaz kontaktów"', stems: ['zakaz', 'kontakt'] }
];

const NAMED_ENTITIES = {
  nbsp: ' ',
  oacute: 'ó',
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'"
};

/** Jednoprzebiegowe dekodowanie encji; bez łańcuchowego „double unescape”. */
function decodeEntities(s) {
  return String(s ?? '').replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code) => {
    if (code[0] === '#') {
      const hex = code[1].toLowerCase() === 'x';
      const cp = hex ? Number.parseInt(code.slice(2), 16) : Number.parseInt(code.slice(1), 10);
      if (!Number.isFinite(cp) || cp < 1 || cp > 0x10ffff) return match;
      try {
        return String.fromCodePoint(cp);
      } catch {
        return match;
      }
    }
    return NAMED_ENTITIES[code.toLowerCase()] ?? match;
  });
}

function norm(s) {
  return decodeEntities(String(s ?? '').replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

/** Bezpieczna komórka tabeli Markdown: backslash, pipe i nowa linia. */
function mdCell(value) {
  return String(value ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/\|/g, '\\|')
    .replace(/\r?\n/g, ' ');
}

const lower = (s) => norm(s).toLowerCase();
const fold = (s) => lower(s).replace(/[ąćęłńóśźż]/g, (c) => ({
  ą: 'a', ć: 'c', ę: 'e', ł: 'l', ń: 'n', ó: 'o', ś: 's', ź: 'z', ż: 'z'
}[c]));
const hash = (s) => createHash('sha256').update(s).digest('hex');

function excerpt(text, stems, max = 300) {
  const hay = norm(text);
  const low = fold(hay);
  let idx = -1;
  for (const stem of stems) {
    idx = low.indexOf(stem);
    if (idx >= 0) break;
  }
  if (idx < 0) return null;
  const start = Math.max(0, idx - 120);
  let end = Math.min(hay.length, start + max);
  if (end - start > max) end = start + max;
  const q = hay.slice(start, end).trim();
  return q.length >= 40 ? q : null;
}

function relevant(text, stems) {
  const low = fold(text);
  return stems.every((stem) => low.includes(stem));
}

async function fetchJson(url, attempts = 3) {
  let last;
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'ePapug/0.1 (children-research; local)' } });
      if (!res.ok) throw new Error(`${res.status} ${url}`);
      return { json: await res.json(), status: res.status };
    } catch (e) {
      last = e;
      await new Promise((r) => setTimeout(r, 600 * (i + 1)));
    }
  }
  throw last;
}

async function collectTerm(term) {
  const candidates = [];
  const seen = new Set();
  for (let page = 0; page < 2 && candidates.length < PER_TERM; page++) {
    const url = `${SAOS}/search/judgments?all=${encodeURIComponent(term.query)}&pageSize=100&pageNumber=${page}&sortingField=JUDGMENT_DATE&sortingDirection=DESC&judgmentDateFrom=2010-01-01`;
    const { json } = await fetchJson(url);
    for (const item of json.items ?? []) {
      const id = String(item.id ?? '');
      if (!id || seen.has(id)) continue;
      seen.add(id);
      candidates.push(item);
      if (candidates.length >= PER_TERM) break;
    }
    if ((json.items ?? []).length < 100) break;
  }
  return candidates;
}

function courtName(d) {
  const type = d.courtType ?? '';
  if (type === 'SUPREME') return 'Sąd Najwyższy';
  if (type === 'CONSTITUTIONAL_TRIBUNAL') return 'Trybunał Konstytucyjny';
  if (type === 'NATIONAL_APPEAL_CHAMBER') return 'Krajowa Izba Odwoławcza';
  return d.division?.court?.name ?? d.division?.name ?? (type || 'sąd');
}

async function openJudgment(item, term) {
  const id = String(item.id);
  const { json, status } = await fetchJson(`${SAOS}/judgments/${id}`);
  const d = json.data ?? {};
  const text = norm(d.textContent);
  if (text.length < 500 || !relevant(text, term.stems)) return null;
  const quote = excerpt(text, term.stems);
  if (!quote) return null;
  const court = courtName(d);
  const division = d.courtType === 'COMMON' && d.division?.name && d.division.name !== court ? ` — ${d.division.name}` : '';
  const caseNumber = (d.courtCases ?? []).map((c) => c.caseNumber).filter(Boolean).join(', ') || `SAOS ${id}`;
  const date = d.judgmentDate ?? '';
  return {
    id: `saos-${id}`,
    type: 'orzeczenie',
    sourceClass: 'case_law',
    publisher: `${court}${division}`,
    courtType: d.courtType ?? '',
    judgmentType: d.judgmentType ?? '',
    judgmentResult: norm(d.judgmentResult),
    caseNumber,
    title: `Sygn. ${caseNumber} — ${court}`,
    documentDate: date,
    accessedAt: ACCESSED,
    url: `https://www.saos.org.pl/judgments/${id}`,
    apiUrl: `${SAOS}/judgments/${id}`,
    httpStatus: status,
    sha256: hash(text),
    quote,
    note: `Orzeczenie: ${court} z ${date}, sygn. ${caseNumber}; tekst zawiera termin „${term.label}”. To tło orzecznicze, nie źródło prawa.`,
    legalStatus: 'orzeczenie sądu — wiąże strony, nie jest prawem powszechnie obowiązującym',
    limitations: 'Nie sprawdzono prawomocności, aktualności ani pełnego kontekstu sprawy. Sygnatura i cytat służą do weryfikacji, nie do prognozy wyniku.',
    use: 'tło',
    termId: term.id,
    termLabel: term.label,
    verified: true
  };
}

async function mapLimit(items, limit, fn) {
  const out = [];
  let cursor = 0;
  async function worker() {
    while (cursor < items.length) {
      const i = cursor++;
      try {
        const v = await fn(items[i], i);
        if (v) out.push(v);
      } catch (e) {
        console.error(`skip: ${e.message}`);
      }
    }
  }
  await Promise.all(Array.from({ length: limit }, worker));
  return out;
}

function scanCorpus() {
  const dir = path.join(ROOT, 'public', 'corpus', 'acts');
  const files = readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
  const terms = TERMS.map((t) => ({ id: t.id, label: t.label, stems: t.stems }));
  const matches = [];
  let scanned = 0;
  for (const file of files) {
    const act = JSON.parse(readFileSync(path.join(dir, file), 'utf8'));
    for (const article of act.articles ?? []) {
      scanned++;
      const text = `${article.number} ${article.title ?? ''} ${article.text ?? ''}`.toLowerCase();
      for (const term of terms) {
        if (term.stems.every((s) => text.includes(s))) {
          matches.push({ act: act.slug, article: article.number, term: term.id, label: term.label });
        }
      }
    }
  }
  return { scannedArticles: scanned, matches };
}

function md(records, corpus) {
  const byTerm = new Map();
  for (const r of records) byTerm.set(r.termId, (byTerm.get(r.termId) ?? 0) + 1);
  const byCourt = new Map();
  for (const r of records) byCourt.set(r.publisher, (byCourt.get(r.publisher) ?? 0) + 1);
  const top = [...byCourt.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15);
  return `# Rejestr źródeł — prawa rodzicielskie i dziecko z niepełnosprawnością

Data: ${ACCESSED}. **To nie jest przegląd prawny.** Rejestr zawiera wyłącznie dokumenty otwarte przez \`scripts/research-children.mjs\` w tej sesji.

## Podsumowanie

- Zweryfikowane źródła zewnętrzne: **${records.length}**.
- Korpus ePapug przeskanowany osobno: **${corpus.scannedArticles}** artykułów; trafień terminów: **${corpus.matches.length}**. Te trafienia **nie są wliczane** do rejestru zewnętrznego.
- Typy: ${[...new Set(records.map((r) => r.type))].map((t) => `${t}: ${records.filter((r) => r.type === t).length}`).join(', ')}.
- Zakres dat orzeczeń: ${records.length ? `${records.map((r) => r.documentDate).filter(Boolean).sort()[0]} — ${records.map((r) => r.documentDate).filter(Boolean).sort().at(-1)}` : 'brak'}.

### Pokrycie terminów

| Termin | Liczba |
| --- | ---: |
${TERMS.map((t) => `| ${t.label} | ${byTerm.get(t.id) ?? 0} |`).join('\n')}

### Najczęstsze sądy w próbie

| Sąd | Liczba |
| --- | ---: |
${top.map(([court, n]) => `| ${mdCell(court)} | ${n} |`).join('\n')}

## Metoda

Dla każdego terminu zapytano publiczne API SAOS (\`api.saos.org.pl\`), otwarto pełny tekst każdego orzeczenia przez \`/api/judgments/{id}\`, sprawdzono status HTTP, obecność terminu w treści, zapisano SHA-256 znormalizowanego tekstu i dosłowny fragment ≤300 znaków. Duplikaty odrzucono po \`id\` i sygnaturze; rejestr nie zawiera stron błędów ani sklepów.

**Ograniczenia:** orzeczenia to tło, nie prawo; nie sprawdzono prawomocności ani aktualności. Rejestr nie jest przeglądem prawnym i nie dowodzi, że dany pogląd jest dominujący. Część spraw dotyczy innych stanów faktycznych niż sprawa użytkownika.

## Rejestr

| ID | Sygnatura | Sąd | Data | HTTP | SHA-256 | Termin | Cytat | Uwaga | URL |
| --- | --- | --- | --- | ---: | --- | --- | --- | --- | --- |
${records.map((r) => `| ${mdCell(r.id)} | ${mdCell(r.caseNumber)} | ${mdCell(r.publisher)} | ${mdCell(r.documentDate)} | ${r.httpStatus} | ${mdCell(r.sha256)} | ${mdCell(r.termLabel)} | ${mdCell(r.quote)} | ${mdCell(r.note)} | ${mdCell(r.url)} |`).join('\n')}

## Czego rejestr nie twierdzi

- Nie twierdzi, że 1000 orzeczeń tworzy pełny obraz prawa.
- Nie twierdzi, że któreś rozstrzygnięcie jest „korzystne” dla użytkownika.
- Nie twierdzi, że sprawa jest prawomocna albo że sąd związany jest tym poglądem.
- Nie zastępuje aktów prawnych z korpusu ani przeglądu prawnika.
`;
}

if (process.argv.includes('--render-only')) {
  const existing = JSON.parse(readFileSync(OUT_JSON, 'utf8'));
  const corpus = scanCorpus();
  writeFileSync(OUT_MD, md(existing.records, corpus));
  console.log(`RENDER: ${existing.records.length} rekordów, ${corpus.scannedArticles} artykułów.`);
  process.exit(0);
}

async function main() {
  const all = [];
  const seenIds = new Set();
  const seenCases = new Set();
  const seenHashes = new Set();
  for (const term of TERMS) {
    if (all.length >= MAX_TOTAL) break;
    console.log(`\n[${term.id}] szukam…`);
    const candidates = await collectTerm(term);
    console.log(`[${term.id}] kandydatów: ${candidates.length}`);
    let addedTerm = 0;
    for (let i = 0; i < candidates.length && addedTerm < TERM_QUOTA && all.length < MAX_TOTAL; i += CONCURRENCY) {
      const batch = candidates.slice(i, i + CONCURRENCY);
      const opened = (await Promise.allSettled(batch.map((item) => openJudgment(item, term))))
        .filter((x) => x.status === 'fulfilled' && x.value)
        .map((x) => x.value);
      for (const r of opened) {
        if (addedTerm >= TERM_QUOTA || all.length >= MAX_TOTAL) break;
        if (seenIds.has(r.id) || seenHashes.has(r.sha256)) continue;
        const key = `${r.caseNumber}|${r.publisher}`;
        if (seenCases.has(key)) continue;
        seenIds.add(r.id);
        seenCases.add(key);
        seenHashes.add(r.sha256);
        all.push(r);
        addedTerm++;
      }
    }
    console.log(`[${term.id}] dodano ${addedTerm}; razem ${all.length}`);
  }
  const corpus = scanCorpus();
  const records = all.slice(0, Math.max(TARGET, Math.min(all.length, MAX_TOTAL)));
  mkdirSync(path.dirname(OUT_JSON), { recursive: true });
  writeFileSync(OUT_JSON, JSON.stringify({
    generatedAt: ACCESSED,
    method: 'SAOS API: search + full judgment; status, term match, SHA-256 and quote',
    target: TARGET,
    verifiedCount: records.length,
    corpusScan: { scannedArticles: corpus.scannedArticles, matches: corpus.matches.length },
    records
  }, null, 2));
  writeFileSync(OUT_MD, md(records, corpus));
  console.log(`\nZapisano ${records.length} źródeł. Korpus: ${corpus.scannedArticles} artykułów, ${corpus.matches.length} trafień.`);
  if (records.length < TARGET) {
    console.error(`UWAGA: zweryfikowano ${records.length}/${TARGET}; nie deklaruję 1000.`);
  }
}

await main();
