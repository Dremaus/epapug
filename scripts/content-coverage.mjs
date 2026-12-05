#!/usr/bin/env node
/**
 * Macierz pokrycia treści. Czyta pliki danych (nie importuje TS), liczy
 * kategorie wzorów, dziedziny procedur i cytowania aktów. Nie twierdzi, że
 * cel 200/akt został osiągnięty — pokazuje rzeczywiste liczby.
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DATA = path.join(ROOT, 'src', 'data');

function readAll(base, dir) {
  const files = [path.join(DATA, base)];
  const sub = path.join(DATA, dir);
  if (existsSync(sub)) {
    for (const f of readdirSync(sub)) {
      if (f.endsWith('.ts') && !f.endsWith('helpers.ts')) files.push(path.join(sub, f));
    }
  }
  return files.filter((f) => existsSync(f)).map((f) => ({ file: path.relative(ROOT, f), text: readFileSync(f, 'utf8') }));
}

const templateFiles = readAll('templates.ts', 'templates');
const guideFiles = readAll('guides.ts', 'guides');
const templateText = templateFiles.map((f) => f.text).join('\n');
const guideText = guideFiles.map((f) => f.text).join('\n');

const categories = {};
for (const m of templateText.matchAll(/^\s+category: '([^']+)'/gm)) categories[m[1]] = (categories[m[1]] ?? 0) + 1;
const domains = {};
for (const m of guideText.matchAll(/^\s+domain: '([^']+)'/gm)) domains[m[1]] = (domains[m[1]] ?? 0) + 1;

const templateCount = Object.values(categories).reduce((a, b) => a + b, 0);
const guideCount = Object.values(domains).reduce((a, b) => a + b, 0);

const actCitations = {};
for (const m of templateText.matchAll(/actSlug: '([^']+)'/g)) {
  if (!m[1]) continue;
  actCitations[m[1]] = (actCitations[m[1]] ?? 0) + 1;
}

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

const actRows = Object.entries(actCitations)
  .sort((a, b) => b[1] - a[1])
  .map(([slug, count]) => `| ${actLabels[slug] ?? slug} | \`${slug}\` | ${count} |`)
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

## Wzory według kategorii

| Kategoria | Liczba |
| --- | ---: |
${categoryRows || '| — | 0 |'}

## Procedury według dziedziny

| Dziedzina | Liczba |
| --- | ---: |
${domainRows || '| — | 0 |'}

## Cytowania aktów w wzorach

Jedna pozycja może cytować kilka aktów, więc suma jest większa od liczby wzorów.

| Akt | Slug | Cytowania |
| --- | --- | ---: |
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
  JSON.stringify({ generatedAt: new Date().toISOString(), templateCount, guideCount, categories, domains, actCitations }, null, 2),
  'utf8'
);
console.log(`Pokrycie: ${templateCount} wzorów, ${guideCount} procedur, ${Object.keys(categories).length} kategorii.`);
