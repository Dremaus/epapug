#!/usr/bin/env node
/**
 * Macierz pokrycia treści. Czyta pliki danych (nie importuje TS), liczy
 * kategorie wzorów, dziedziny procedur i cytowania aktów. Nie twierdzi, że
 * cel 200/akt został osiągnięty — pokazuje rzeczywiste liczby.
 */
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

const ROOT = path.resolve(import.meta.dirname, '..');

// Sesja 4: liczby z prawdziwych danych (moduły TS ładowane przez Vite SSR), nie z regexów po źródle.
// Regexy nie widziały wzorów budowanych helperami (np. kc(...) w buildTemplate) i zaniżały liczby.
const server = await createServer({ root: ROOT, logLevel: 'error', server: { middlewareMode: true, hmr: false }, appType: 'custom' });
const { TEMPLATES } = await server.ssrLoadModule('/src/data/templates.ts');
const { GUIDES } = await server.ssrLoadModule('/src/data/guides.ts');
const { reviewStatus } = await server.ssrLoadModule('/src/data/catalog.ts');
await server.close();

const categories = {};
for (const t of TEMPLATES) categories[t.category] = (categories[t.category] ?? 0) + 1;
const domains = {};
for (const g of GUIDES) domains[g.domain] = (domains[g.domain] ?? 0) + 1;

const templateCount = TEMPLATES.length;
const guideCount = GUIDES.length;
const reviewedCount = TEMPLATES.filter((t) => reviewStatus(t) === 'przejrzany').length;

/** Wzory na akt: ile wzorów cytuje dany akt (każdy wzór liczony raz na akt) — ta sama miara co „n/200” w katalogu. */
const templatesPerAct = {};
let externalOnly = 0;
for (const t of TEMPLATES) {
  const slugs = new Set(t.legalBasis.map((c) => c.actSlug).filter(Boolean));
  if (!slugs.size) externalOnly += 1;
  for (const slug of slugs) templatesPerAct[slug] = (templatesPerAct[slug] ?? 0) + 1;
}
const actCitations = templatesPerAct;

const actLabels = {
  kc: 'Kodeks cywilny',
  kpc: 'Kodeks postępowania cywilnego',
  kk: 'Kodeks karny',
  kpk: 'Kodeks postępowania karnego',
  kkw: 'Kodeks karny wykonawczy',
  kp: 'Kodeks pracy',
  kpa: 'Kodeks postępowania administracyjnego',
  ksh: 'Kodeks spółek handlowych',
  kro: 'Kodeks rodzinny i opiekuńczy',
  'ordynacja-podatkowa': 'Ordynacja podatkowa',
  kw: 'Kodeks wykroczeń',
  'kpk-wykroczenia': 'Kodeks postępowania w sprawach o wykroczenia',
  'prawa-konsumenta': 'Ustawa o prawach konsumenta',
  uodo: 'Ustawa o ochronie danych osobowych',
  'prawo-przedsiebiorcow': 'Prawo przedsiębiorców',
  'dostep-do-informacji-publicznej': 'Ustawa o dostępie do informacji publicznej',
  ppsa: 'Prawo o postępowaniu przed sądami administracyjnymi',
  'system-ubezpieczen-spolecznych': 'Ustawa o systemie ubezpieczeń społecznych',
  'prawo-o-ruchu-drogowym': 'Prawo o ruchu drogowym',
  konstytucja: 'Konstytucja RP'
};

const actRows = [...new Set([...Object.keys(actLabels), ...Object.keys(actCitations)])]
  .map((slug) => [slug, actCitations[slug] ?? 0])
  .sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0])))
  .map(([slug, count]) => `| ${actLabels[slug] ?? slug} | \`${slug}\` | ${count} | ${count}/200 |`)
  .join('\n');

const categoryRows = Object.entries(categories)
  .sort((a, b) => b[1] - a[1])
  .map(([name, count]) => `| ${name} | ${count} |`)
  .join('\n');

const domainRows = Object.entries(domains)
  .sort((a, b) => b[1] - a[1])
  .map(([name, count]) => `| ${name} | ${count} |`)
  .join('\n');

const md = `# Macierz pokrycia treści

Wygenerowano: ${new Date().toISOString().slice(0, 10)}. Liczby pochodzą z plików danych, nie z deklaracji.

## Podsumowanie

- Wzory pism: **${templateCount}**
- Procedury: **${guideCount}**
- Kategorie wzorów: **${Object.keys(categories).length}**
- Dziedziny procedur: **${Object.keys(domains).length}**
- Wzory przejrzane przez prawnika: **${reviewedCount} z ${templateCount}**

## Wzory według kategorii

| Kategoria | Liczba |
| --- | ---: |
${categoryRows || '| — | 0 |'}

## Procedury według dziedziny

| Dziedzina | Liczba |
| --- | ---: |
${domainRows || '| — | 0 |'}

## Wzory na akt (n/200)

Liczba wzorów, których podstawa prawna cytuje dany akt. Jeden wzór może cytować kilka aktów, więc suma jest większa od liczby wzorów. Wzory oparte wyłącznie na źródłach spoza korpusu (RODO z EUR-Lex): **${externalOnly}**.

| Akt | Slug | Wzory | Cel 200 |
| --- | --- | ---: | ---: |
${actRows || '| — | — | 0 |'}

## Wymóg 200 na akt — stan jawny

Cel „co najmniej 200 wniosków na każdy akt” wymagałby **${20 * 200}** dokumentów dla 20 aktów. Obecna liczba wzorów to **${templateCount}**. Nie deklarujemy osiągnięcia celu.

Powody:
- każdy wzór wymaga podstawy prawnej z istniejącego artykułu, organu, terminu, załączników i checklisty;
- 4 000 dokumentów bez przeglądu prawnego to fabryka podobnych lub fałszywych pism;
- projekt przyjmuje zasadę „brak źródła = brak odpowiedzi”, więc nie uzupełniamy liczby atrapami.

## Model rozbudowy

Partie po 20–30 wzorów na akt, każda z:
1. podstawą prawną zweryfikowaną testem,
2. źródłem ISAP,
3. polami i załącznikami,
4. checklistą i ryzykiem,
5. przeglądem prawnym (docelowo).

Priorytet: KPK, KPA, KP, KC/KRO, KSH/Ordynacja. Do czasu przeglądu wzory są oznaczone jako redakcyjne i mają watermark.
`;

writeFileSync(path.join(ROOT, 'docs', 'TEMPLATE_COVERAGE.md'), md, 'utf8');
writeFileSync(
  path.join(ROOT, 'docs', 'CONTENT_COVERAGE.json'),
  JSON.stringify({ generatedAt: new Date().toISOString(), templateCount, guideCount, reviewedCount, categories, domains, templatesPerAct: actCitations, externalOnly }, null, 2),
  'utf8'
);
console.log(`Pokrycie: ${templateCount} wzorów, ${guideCount} procedur, ${Object.keys(categories).length} kategorii.`);
