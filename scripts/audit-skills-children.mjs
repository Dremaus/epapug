#!/usr/bin/env node
/**
 * Audyt skilli zastosowanych w obszarze „prawa rodzicielskie + dziecko
 * z niepełnosprawnością”. Zaliczamy tylko wpisy z istniejącym plikiem dowodowym
 * i dopasowanym wzorcem. Bez pliku i wzorca nie ma zaliczenia.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');

const ENTRIES = [
  {
    skill: 'council',
    phase: 'F0',
    evidence: ['docs/COUNCIL.md'],
    pattern: 'Council #10[^]*Council #11[^]*Council #12',
    artifact: 'docs/COUNCIL.md — rady #10 (start), #11 (kryteria źródeł), #12 (granica wzorów), #13 (ship/no-go)',
    changed: true,
    description: 'Cztery rady z świeżymi głosami; #11 odrzuciła „1000 źródeł” jako bazę, #12 wymusiła blokadę eksportu trzech wzorów.'
  },
  {
    skill: 'unslop-anything',
    phase: 'F5',
    evidence: ['docs/UNSLOP.md', 'scripts/unslop-detector.mjs'],
    pattern: '0 findings',
    artifact: 'docs/UNSLOP.md + scripts/unslop-detector.mjs',
    changed: true,
    description: 'Detektor własny i skilla: 0 findings; audit:unslop w bramkach.'
  },
  {
    skill: 'research-ops',
    phase: 'F1',
    evidence: ['docs/CHILDREN.md', 'scripts/research-children.mjs'],
    pattern: 'Metoda źródeł',
    artifact: 'docs/CHILDREN.md — metoda SAOS, URL, status, hash, cytat',
    changed: true,
    description: 'Źródła z bieżącego API, nie z pamięci; każdy rekord z identyfikatorem i cytatem.'
  },
  {
    skill: 'verification-loop',
    phase: 'F6',
    evidence: ['docs/VERIFICATION_CHILDREN.md'],
    pattern: '241/241',
    artifact: 'docs/VERIFICATION_CHILDREN.md — bramki typu, testów, builda, audytów i E2E',
    changed: true,
    description: 'Pełny przebieg bramek z wynikami i jawnymi ograniczeniami.'
  },
  {
    skill: 'accessibility',
    phase: 'F5',
    evidence: ['e2e/catalog.spec.ts'],
    pattern: 'kolekcja dziecko i niepełnosprawność',
    artifact: 'e2e/catalog.spec.ts — axe dla kolekcji dziecka',
    changed: true,
    description: 'WCAG 2.2 AA: axe dla nowej kolekcji, brak violations; istniejące axe bez regresji.'
  },
  {
    skill: 'frontend-a11y',
    phase: 'F5',
    evidence: ['e2e/catalog.spec.ts', 'src/pages/TemplateDetailPage.tsx'],
    pattern: 'role="alert"',
    artifact: 'e2e/catalog.spec.ts + TemplateDetailPage.tsx — banner blokady jako alert',
    changed: true,
    description: 'Komunikaty krytyczne przez role="alert", etykiety pól i klawiatura bez zmian.'
  },
  {
    skill: 'e2e-testing',
    phase: 'F5',
    evidence: ['e2e/catalog.spec.ts'],
    pattern: 'wzór o nieodwracalnych skutkach',
    artifact: 'e2e/catalog.spec.ts — kolekcja, wyszukiwanie i blokada eksportu',
    changed: true,
    description: 'Playwright: nowa kolekcja, wyszukiwanie i twarda blokada eksportu wzoru wysokiego ryzyka.'
  },
  {
    skill: 'typescript-patterns',
    phase: 'F2',
    evidence: ['src/data/templates/children.ts', 'src/lib/types.ts'],
    pattern: 'requiresLegalReviewBeforeExport',
    artifact: 'src/lib/types.ts + src/data/templates/children.ts',
    changed: true,
    description: 'Opcjonalna flaga typowana w interfejsie; brak any; dane z jawnym kontraktem.'
  },
  {
    skill: 'tdd-workflow',
    phase: 'F2',
    evidence: ['src/data/children-content.test.ts'],
    pattern: 'describe',
    artifact: 'src/data/children-content.test.ts — cytaty, język, blokada eksportu',
    changed: true,
    description: 'Testy niezmienników obszaru; blokada eksportu i brak statusu przeglądu są sprawdzane maszynowo.'
  },
  {
    skill: 'test-collaboration',
    phase: 'F2',
    evidence: ['src/data/children-sources.test.ts'],
    pattern: 'expect',
    artifact: 'src/data/children-sources.test.ts — próg 1000 i schemat rekordu',
    changed: true,
    description: 'Rejestr źródeł jako wspólny artefakt: schemat, próg, unikalność i obecność cytatu.'
  },
  {
    skill: 'content-hash-cache-pattern',
    phase: 'F1',
    evidence: ['docs/CHILDREN_SOURCES.json', 'scripts/audit-children-sources.mjs'],
    pattern: 'sha256',
    artifact: 'docs/CHILDREN_SOURCES.json + scripts/audit-children-sources.mjs',
    changed: true,
    description: 'SHA-256 znormalizowanego tekstu jako klucz integralności; audyt porównuje hash i cytat.'
  },
  {
    skill: 'api-design',
    phase: 'F1',
    evidence: ['scripts/research-children.mjs'],
    pattern: 'saos',
    artifact: 'scripts/research-children.mjs — klient publicznego API SAOS',
    changed: true,
    description: 'Jawne endpointy, paginacja, status HTTP i oddzielenie API URL od URL prezentacji.'
  },
  {
    skill: 'error-handling',
    phase: 'F1',
    evidence: ['scripts/research-children.mjs'],
    pattern: 'httpStatus',
    artifact: 'scripts/research-children.mjs',
    changed: true,
    description: 'Błędy HTTP i puste treści są odrzucane i raportowane, nie zamieniane na rekord.'
  },
  {
    skill: 'change-impact',
    phase: 'F2',
    evidence: ['scripts/fetch-corpus.mjs', 'docs/CHILDREN.md'],
    pattern: 'piecza-zastepcza',
    artifact: 'scripts/fetch-corpus.mjs + docs/CHILDREN.md',
    changed: true,
    description: 'Dodanie aktów przeanalizowane względem cytatów, grafu, komentarzy i liczby wzorów.'
  },
  {
    skill: 'documentation',
    phase: 'F6',
    evidence: ['docs/CHILDREN.md'],
    pattern: '# Prawa rodzicielskie',
    artifact: 'docs/CHILDREN.md — zakres, liczby, metoda, luki, utrzymanie',
    changed: true,
    description: 'Dokument obszaru z prawdziwymi liczbami i jawnymi ograniczeniami.'
  },
  {
    skill: 'docs-governance',
    phase: 'F6',
    evidence: ['README.md'],
    pattern: 'docs/CHILDREN.md',
    artifact: 'README.md — link do dokumentu obszaru i rejestru źródeł',
    changed: true,
    description: 'Nowy dokument w indeksie; linki sprawdzone przez audit:docs-links.'
  },
  {
    skill: 'article-writing',
    phase: 'F5',
    evidence: ['docs/CHILDREN.md'],
    pattern: 'To nie jest porada prawna',
    artifact: 'docs/CHILDREN.md — prosty język i stałe zastrzeżenie',
    changed: true,
    description: 'Krótkie zdania, jasne granice, żadnych obietnic wyniku.'
  },
  {
    skill: 'healthcare-phi-compliance',
    phase: 'F2',
    evidence: ['docs/PRIVACY.md', 'src/data/templates/children.ts'],
    pattern: 'art. 9',
    artifact: 'docs/PRIVACY.md — dane zdrowotne i RODO art. 9; wzory bez diagnozy',
    changed: true,
    description: 'Minimalizacja danych o zdrowiu; zakaz pól diagnozy/ICD; sejf lokalny i szyfrowany.'
  },
  {
    skill: 'privacy',
    phase: 'F2',
    evidence: ['docs/PRIVACY.md'],
    pattern: 'szyfrowan',
    artifact: 'docs/PRIVACY.md',
    changed: true,
    description: 'Granice danych lokalnych, szyfrowanie sejfu i brak telemetrii.'
  },
  {
    skill: 'systematic-debugging',
    phase: 'F4',
    evidence: ['scripts/lib/graph-core.mjs'],
    pattern: 'const kept',
    artifact: 'scripts/lib/graph-core.mjs — deterministyczne sortowanie i deduplikacja wspomnień',
    changed: true,
    description: 'Naprawa niedeterministycznego grafu po odwróceniu kolejności wejścia; przyczyna, nie objaw.'
  },
  {
    skill: 'git-workflow',
    phase: 'F6',
    evidence: ['docs/VERIFICATION_CHILDREN.md'],
    pattern: 'Conventional Commits',
    artifact: 'docs/VERIFICATION_CHILDREN.md — gałąź i zasady commitów',
    changed: true,
    description: 'Osobna gałąź funkcji, małe commity, brak merge do master bez zgody.'
  },
  {
    skill: 'conventional-commit-review',
    phase: 'F6',
    evidence: ['docs/VERIFICATION_CHILDREN.md'],
    pattern: 'prawa-rodzicielskie',
    artifact: 'docs/VERIFICATION_CHILDREN.md — proponowany komunikat commita',
    changed: true,
    description: 'Komunikat w formacie Conventional Commits z zakresem i bez fałszywego „reviewed”.'
  },
  {
    skill: 'agent-self-evaluation',
    phase: 'F6',
    evidence: ['docs/SELF_EVALUATION.md'],
    pattern: 'Accuracy',
    artifact: 'docs/SELF_EVALUATION.md — osie i dowody',
    changed: true,
    description: 'Samoocena 5 osi; ograniczenia źródeł i brak przeglądu prawnego wskazane wprost.'
  },
  {
    skill: 'growth-log',
    phase: 'F6',
    evidence: ['docs/GROWTH_LOG.md'],
    pattern: 'Wpis 13',
    artifact: 'docs/GROWTH_LOG.md — wpis o kodowaniu i fałszywej kompletności',
    changed: true,
    description: 'Wzorzec, nie dziennik: przyczyna, reguła i sygnał rozpoznawczy.'
  },
  {
    skill: 'product-lens',
    phase: 'F0',
    evidence: ['docs/CHILDREN.md'],
    pattern: 'Czego rejestr nie dowodzi',
    artifact: 'docs/CHILDREN.md — granice produktu i obietnicy',
    changed: true,
    description: 'Walidacja „po co” przed rozbudową; jawny brak kompletności i brak porady prawnej.'
  },
  {
    skill: 'intent-driven-development',
    phase: 'F0',
    evidence: ['docs/CHILDREN.md', 'src/data/children-content.test.ts'],
    pattern: 'Test blokujący',
    artifact: 'docs/CHILDREN.md + children-content.test.ts',
    changed: true,
    description: 'Kryteria akceptacji (cytat, język, próg źródeł, blokada eksportu) przed treścią.'
  }
];

const results = ENTRIES.map((entry) => {
  const checks = entry.evidence.map((file) => {
    const abs = path.join(ROOT, file);
    if (!existsSync(abs)) return { file, exists: false, patternFound: false, error: 'brak pliku' };
    const text = readFileSync(abs, 'utf8');
    const patternFound = new RegExp(entry.pattern, 'i').test(text);
    return { file, exists: true, patternFound, error: patternFound ? null : 'wzorzec nie znaleziony' };
  });
  const ok = checks.every((c) => c.exists) && checks.some((c) => c.patternFound);
  return { ...entry, checks, status: ok ? 'applied' : 'failed' };
});

const applied = results.filter((r) => r.status === 'applied');
const failed = results.filter((r) => r.status !== 'applied');
const unique = new Set(applied.map((r) => r.skill));

/** Bezpieczna komórka tabeli Markdown: backslash, pipe i nowa linia. */
function mdCell(value) {
  return String(value ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/\|/g, '\\|')
    .replace(/\r?\n/g, ' ');
}

const rows = applied
  .map(
    (r, i) =>
      `| ${i + 1} | \`${mdCell(r.skill)}\` | ${mdCell(r.phase)} | \`${mdCell(r.evidence[0])}\` | \`${mdCell(r.pattern)}\` | ${r.changed ? 'tak' : 'nie*'} | ${mdCell(r.description)} | ✅ |`
  )
  .join('\n');

const md = `# SKILL_AUDIT_CHILDREN — dowody zastosowania skilli (obszar dziecko i niepełnosprawność)

_Generowane przez \`npm run audit:skills:children\` (${new Date().toISOString()}). Zaliczono tylko wpisy z istniejącym plikiem dowodowym i dopasowanym wzorcem._

**Unikalnych skilli applied: ${unique.size}** · wpisów: ${applied.length} · failed: ${failed.length}

Każdy wiersz: skill, faza, dowód (plik), wzorzec weryfikacyjny, czy zmienił wynik, opis.

| # | Skill | Faza | Dowód (plik) | Wzorzec | Zmienił wynik? | Co zastosowano | Status |
|---|---|---|---|---|---|---|---|
${rows}

\\* „nie” = skill zastosowany jako soczewka/dyscyplina, bez zmiany wyniku względem wariantu bez niego (uczciwe oznaczenie).

## Czego audyt nie dowodzi

- Nie jest certyfikatem jakości prawnej ani przeglądem prawnika; wzory pozostają **nieprzejrzane**.
- Nie twierdzi, że użyto „wszystkich” skilli; liczy tylko te z realnym artefaktem i wzorcem.
- Wzorce są dowodem użycia mechanizmu, nie dowodem trafności merytorycznej.

## Odrzucone bez dowodu

- \`deep-research\` — brak firecrawl/exa; użyto publicznego API SAOS i lokalnego korpusu.
- \`santa-method\` — audyt źródeł to niezależne otwarcie i porównanie hasha, nie dwa przeglądy merytoryczne.
- \`security-scan\`, \`docker-patterns\`, \`kubernetes-patterns\` — brak realnego artefaktu w tej zmianie.
`;

writeFileSync(path.join(ROOT, 'docs', 'SKILL_AUDIT_CHILDREN.md'), md, 'utf8');
writeFileSync(
  path.join(ROOT, 'docs', 'SKILL_AUDIT_CHILDREN.json'),
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      summary: { uniqueApplied: unique.size, entries: applied.length, failed: failed.length },
      skills: results
    },
    null,
    2
  ),
  'utf8'
);

console.log(`SKILL_AUDIT_CHILDREN: ${applied.length}/${results.length} applied (${unique.size} unikalnych), ${failed.length} failed`);
for (const f of failed) {
  console.error(`  x ${f.skill}: ${f.checks.filter((c) => !c.patternFound).map((c) => `${c.file} (${c.error})`).join(', ')}`);
}
if (failed.length) process.exit(1);
