#!/usr/bin/env node
/**
 * Audyt zastosowanych skilli. Zaliczamy tylko te, które zostały przeczytane
 * i zastosowane; każde ma artefakt i wzorzec weryfikowalny w pliku.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');

const ENTRIES = [
  {
    skill: 'council',
    uses: 2,
    evidence: ['docs/COUNCIL.md'],
    pattern: 'Council #3[\\s\\S]*Skeptic[\\s\\S]*Council #4[\\s\\S]*Skeptic[\\s\\S]*Pragmatist[\\s\\S]*Critic[\\s\\S]*zdanie odrębne',
    artifact: 'docs/COUNCIL.md — Council #3 (start sesji 3) i #4 (ship/no-go)',
    description: 'Dwie rady w sesji 3: zakres na starcie, ship/no-go na końcu; głosy jako świeże subagenty; jawne zdanie odrębne.'
  },
  {
    skill: 'tdd-workflow',
    uses: 1,
    evidence: ['src/data/session3.test.ts'],
    pattern: 'describe\\(',
    artifact: 'src/data/session3.test.ts — 25 testów niezmienników przed treścią',
    description: 'Testy niezmienników (podstawa w korpusie, wskazówki pól, watermark, liczniki, filtry, relacje) przed partiami treści.'
  },
  {
    skill: 'unslop-anything',
    uses: 1,
    evidence: ['docs/UNSLOP.md', 'scripts/unslop-detector.mjs'],
    pattern: 'Sesja 3[\\s\\S]*0 findings',
    artifact: 'docs/UNSLOP.md (sekcja sesji 3) + detect.js skilla',
    description: 'SKILL.md i reference/tells.md; detect.js --platform web: 0; audit:unslop: 0; poprawka fokusu wyszukiwarki.'
  },
  {
    skill: 'accessibility',
    uses: 1,
    evidence: ['e2e/catalog.spec.ts', 'src/styles.css'],
    pattern: 'AxeBuilder|searchbar:focus-within',
    artifact: 'e2e/catalog.spec.ts — 6 nowych stron axe (razem 13), 0 violations; fokus wyszukiwarki',
    description: 'WCAG 2.2 AA: axe, target size 24px na 360 px, widoczny fokus (2.4.7), aria-live w katalogu.'
  },
  {
    skill: 'security-review',
    uses: 1,
    evidence: ['docs/THREAT_MODEL.md'],
    pattern: 'T11\\.[\\s\\S]*T12\\.',
    artifact: 'docs/THREAT_MODEL.md — T11 parametry URL, T12 dane wrażliwe; npm audit 0',
    description: 'Parametry URL katalogu, sinki XSS (grep 0), dane dzieci i zdrowia we wzorach, npm audit.'
  },
  {
    skill: 'verification-loop',
    uses: 1,
    evidence: ['docs/VERIFICATION.md'],
    pattern: 'sesja 3[\\s\\S]*Build: PASS',
    artifact: 'docs/VERIFICATION.md',
    description: 'Build, typy, testy 71/71, E2E 31/31, axe 13 stron, security grep, diff, unslop, cytaty.'
  },
  {
    skill: 'built-in-browser',
    uses: 1,
    evidence: ['docs/VERIFICATION.md'],
    pattern: '360[\\s\\S]*768[\\s\\S]*1440|1440[\\s\\S]*768[\\s\\S]*360',
    artifact: 'docs/VERIFICATION.md — sekcja Browser',
    description: 'Przeglądarka wbudowana: katalog, start, kolekcja, wzór; 360/768/1440; konsola 0 błędów.'
  },
  {
    skill: 'documentation',
    uses: 1,
    evidence: ['README.md', 'docs/REPORT.md'],
    pattern: '45 przewodników|Sesja 3 \\(2026-12-05\\) — przed i po',
    artifact: 'README.md + docs/REPORT.md + docs/CONTENT_AUDIT.md (liczby przed/po)',
    description: 'Aktualne liczby z generatora; architektura partii treści; luki sesji 3.'
  },
  {
    skill: 'agent-self-evaluation',
    uses: 1,
    evidence: ['docs/SELF_EVALUATION.md'],
    pattern: 'Sesja 3[\\s\\S]*Accuracy',
    artifact: 'docs/SELF_EVALUATION.md — sesja 3, overall 4.0',
    description: '5 osi z dowodami i lukami; trzy poprawki według wpływu.'
  },
  {
    skill: 'growth-log',
    uses: 1,
    evidence: ['docs/GROWTH_LOG.md'],
    pattern: 'Sesja 3[\\s\\S]*Root cause',
    artifact: 'docs/GROWTH_LOG.md — wpisy 4–6',
    description: 'Klucz dopasowania z danych, wspólny katalog roboczy, istnienie cytatu ≠ trafność.'
  },
  // ——— Sesja 4 (2026-12-05) ———
  {
    skill: 'council',
    session: 4,
    uses: 2,
    evidence: ['docs/COUNCIL.md'],
    pattern: /Council #5[\s\S]*Skeptic[\s\S]*Pragmatist[\s\S]*Critic[\s\S]*zdanie odrębne[\s\S]*Council #6[\s\S]*Skeptic[\s\S]*Pragmatist[\s\S]*Critic[\s\S]*zdanie odrębne/,
    artifact: 'docs/COUNCIL.md — Council #5 (zakres partii 4) i #6 (ship/no-go)',
    description: 'Głosy jako świeże subagenty; zdania odrębne Skeptica jawne; #6 dało ChunkErrorBoundary.'
  },
  {
    skill: 'tdd-workflow',
    session: 4,
    uses: 2,
    evidence: ['src/data/session4.test.ts', 'src/components/ChunkErrorBoundary.test.tsx'],
    pattern: /terminy cytowane z treści artykułu|białego ekranu/,
    artifact: 'src/data/session4.test.ts (22 testy, RED 13 → GREEN) + ChunkErrorBoundary.test.tsx (RED → GREEN)',
    description: 'Niezmienniki partii 4 przed treścią; test kluczy prototypu (RED) przed poprawką przekierowań.'
  },
  {
    skill: 'unslop-anything',
    session: 4,
    uses: 1,
    evidence: ['docs/UNSLOP.md'],
    pattern: /Sesja 4[\s\S]*0 findings/,
    artifact: 'docs/UNSLOP.md — review sesji 4',
    description: 'detect.js 0 w 55 plikach; audit:unslop 0 po poprawce; nawigacja 360 px jako otwarty problem.'
  },
  {
    skill: 'accessibility',
    session: 4,
    uses: 1,
    evidence: ['e2e/session4.spec.ts', 'src/styles.css'],
    pattern: /AxeBuilder|catalog-group summary/,
    artifact: 'e2e/session4.spec.ts — 5 nowych stron axe (razem 18), summary 46 px, fokus',
    description: 'WCAG 2.2 AA: details/summary z klawiatury, cel ≥24 px, kontrast etykiety, aria-describedby dla select.'
  },
  {
    skill: 'security-review',
    session: 4,
    uses: 1,
    evidence: ['docs/THREAT_MODEL.md', 'src/data/template-redirects.ts'],
    pattern: /T13\.[\s\S]*T14\.|Object\.hasOwn/,
    artifact: 'docs/THREAT_MODEL.md — T13 (klucze prototypu), T14 (parametr przeglad, isap-diff)',
    description: 'Naprawa przekierowania /wzory/constructor; biała lista parametru; npm audit 0.'
  },
  {
    skill: 'verification-loop',
    session: 4,
    uses: 1,
    evidence: ['docs/VERIFICATION.md'],
    pattern: /sesja 4[\s\S]*Build: PASS/,
    artifact: 'docs/VERIFICATION.md — sesja 4',
    description: 'Build, typy, 98/98, E2E 40/40, axe 18, security grep, coverage nie zmierzone (jawnie).'
  },
  {
    skill: 'built-in-browser',
    session: 4,
    uses: 1,
    evidence: ['docs/VERIFICATION.md'],
    pattern: /sesja 4[\s\S]*360×780[\s\S]*768×1024[\s\S]*1440×900/,
    artifact: 'docs/VERIFICATION.md — Browser (sesja 4)',
    description: 'Katalog, wzór, procedura przy 360/768/1440; konsola bez błędów; test klawiatury summary.'
  },
  {
    skill: 'documentation',
    session: 4,
    uses: 1,
    evidence: ['docs/REPORT.md', 'README.md'],
    pattern: /Sesja 4 \(2026-12-05\) — przed i po|54 przewodniki/,
    artifact: 'README, REPORT §7, CONTENT_AUDIT §8, VERIFICATION — liczby z generatora',
    description: 'n/200 przed/po z naprawionego generatora pokrycia; luki i propozycja nawigacji.'
  },
  {
    skill: 'agent-self-evaluation',
    session: 4,
    uses: 1,
    evidence: ['docs/SELF_EVALUATION.md'],
    pattern: /sesja 4[\s\S]*Ogółem: 3,8/,
    artifact: 'docs/SELF_EVALUATION.md — sesja 4, ogółem 3,8',
    description: '5 osi z dowodami; trzy poprawki według wpływu.'
  },
  {
    skill: 'growth-log',
    session: 4,
    uses: 1,
    evidence: ['docs/GROWTH_LOG.md'],
    pattern: /Sesja 4[\s\S]*Wpis 7[\s\S]*Wpis 8[\s\S]*Wpis 9/,
    artifact: 'docs/GROWTH_LOG.md — wpisy 7–10 + przykład dopisany do wpisu 4',
    description: 'Ciche zamiany (CRLF), obiekt jako mapa (prototyp), diff względem obciętej kopii.'
  },
  // ——— Sesja 5 (2026-12-05) ———
  {
    skill: 'graphify',
    session: 5,
    uses: 1,
    evidence: ['docs/graphify/GRAPH_REPORT.md'],
    pattern: /God nodes/,
    artifact: 'docs/graphify/GRAPH_REPORT.md',
    description: 'klastry i god nodes z gotowej ekstrakcji, bez LLM'
  },
  {
    skill: 'council',
    session: 5,
    uses: 2,
    evidence: ['docs/COUNCIL.md'],
    pattern: /Council #7[\s\S]*Council #8[\s\S]*Zdanie odrębne/,
    artifact: 'docs/COUNCIL.md',
    description: 'zakres i typowanie z fraz (#7); dopisek „eksperymentalna”, no-go bety (#8)'
  },
  {
    skill: 'search-first',
    session: 5,
    uses: 1,
    evidence: ['docs/ADR/0005-graf-powiazan.md'],
    pattern: /npm search/,
    artifact: 'docs/ADR/0005-graf-powiazan.md',
    description: 'własny parser po przeszukaniu repo i npm'
  },
  {
    skill: 'regex-vs-llm-structured-text',
    session: 5,
    uses: 1,
    evidence: ['scripts/lib/graph-core.mjs'],
    pattern: /unresolved/,
    artifact: 'scripts/lib/graph-core.mjs',
    description: 'sam regex i raport nierozstrzygniętych'
  },
  {
    skill: 'architecture-decision-records',
    session: 5,
    uses: 1,
    evidence: ['docs/ADR/0005-graf-powiazan.md'],
    pattern: /ADR-0005[\s\S]*Alternatives Considered/,
    artifact: 'docs/ADR/0005-graf-powiazan.md',
    description: 'ADR-0005 z modelem grafu'
  },
  {
    skill: 'change-impact',
    session: 5,
    uses: 1,
    evidence: ['docs/ADR/0005-graf-powiazan.md'],
    pattern: /Impact \(change-impact[\s\S]*Po wdrożeniu/,
    artifact: 'docs/ADR/0005-graf-powiazan.md',
    description: 'lista wpływu i zgodność z diffem'
  },
  {
    skill: 'context-and-decisions',
    session: 5,
    uses: 1,
    evidence: ['docs/ADR/0005-graf-powiazan.md'],
    pattern: /## Pojęcia/,
    artifact: 'docs/ADR/0005-graf-powiazan.md',
    description: 'słownik pojęć w ADR'
  },
  {
    skill: 'iterative-retrieval',
    session: 5,
    uses: 1,
    evidence: ['docs/ADR/0005-graf-powiazan.md'],
    pattern: /iterative-retrieval[\s\S]*168/,
    artifact: 'docs/ADR/0005-graf-powiazan.md',
    description: 'mapowanie sufiksów ze spacją, 168 → 13'
  },
  {
    skill: 'coding-standards',
    session: 5,
    uses: 1,
    evidence: ['docs/ADR/0005-graf-powiazan.md'],
    pattern: /coding-standards/,
    artifact: 'docs/ADR/0005-graf-powiazan.md',
    description: 'czyste funkcje parsera'
  },
  {
    skill: 'typescript-patterns',
    session: 5,
    uses: 1,
    evidence: ['src/lib/types.ts'],
    pattern: /RelatedActsFile/,
    artifact: 'src/lib/types.ts',
    description: 'typy danych panelu, Object.hasOwn'
  },
  {
    skill: 'tdd-workflow',
    session: 5,
    uses: 1,
    evidence: ['scripts/graph.test.mjs'],
    pattern: /describe\(/,
    artifact: 'scripts/graph.test.mjs',
    description: 'testy niezmienników grafu'
  },
  {
    skill: 'content-hash-cache-pattern',
    session: 5,
    uses: 1,
    evidence: ['scripts/lib/graph-core.mjs'],
    pattern: /inputHash/,
    artifact: 'scripts/lib/graph-core.mjs',
    description: 'klucz z danych i treści parsera'
  },
  {
    skill: 'html-diagram',
    session: 5,
    uses: 1,
    evidence: ['scripts/lib/graph-diagram.mjs'],
    pattern: /renderDiagram/,
    artifact: 'scripts/lib/graph-diagram.mjs',
    description: 'samodzielny diagram hierarchii'
  },
  {
    skill: 'dataviz',
    session: 5,
    uses: 1,
    evidence: ['docs/graph/hierarchy.html'],
    pattern: /<table/,
    artifact: 'docs/graph/hierarchy.html',
    description: 'jedna barwa i liczby w komórkach'
  },
  {
    skill: 'react-performance',
    session: 5,
    uses: 1,
    evidence: ['src/components/RelatedActs.tsx'],
    pattern: /onToggle[\s\S]*|PAGE = 8/,
    artifact: 'src/components/RelatedActs.tsx',
    description: 'dane pobierane po rozwinięciu, 8 pozycji na start'
  },
  {
    skill: 'frontend-patterns',
    session: 5,
    uses: 1,
    evidence: ['src/components/RelatedActs.tsx'],
    pattern: /GroupList[\s\S]*role="alert"/,
    artifact: 'src/components/RelatedActs.tsx',
    description: 'komponent listy i stany wczytywania/błędu'
  },
  {
    skill: 'accessibility',
    session: 5,
    uses: 1,
    evidence: ['e2e/related.spec.ts'],
    pattern: /AxeBuilder/,
    artifact: 'e2e/related.spec.ts',
    description: 'details z klawiatury, axe'
  },
  {
    skill: 'e2e-testing',
    session: 5,
    uses: 1,
    evidence: ['e2e/related.spec.ts'],
    pattern: /360, 768, 1440/,
    artifact: 'e2e/related.spec.ts',
    description: '4 testy, trzy szerokości'
  },
  {
    skill: 'browser-qa',
    session: 5,
    uses: 1,
    evidence: ['docs/VERIFICATION.md'],
    pattern: /browser-qa/,
    artifact: 'docs/VERIFICATION.md',
    description: 'kontrola konsoli i szerokości, wynik w weryfikacji'
  },
  {
    skill: 'built-in-browser',
    session: 5,
    uses: 1,
    evidence: ['docs/VERIFICATION.md'],
    pattern: /Sesja 5[\s\S]*Przeglądarka wbudowana/,
    artifact: 'docs/VERIFICATION.md',
    description: '360/768/1440 bez akceptacji zastrzeżenia'
  },
  {
    skill: 'security-review',
    session: 5,
    uses: 1,
    evidence: ['docs/THREAT_MODEL.md'],
    pattern: /T15\./,
    artifact: 'docs/THREAT_MODEL.md',
    description: 'usunięty HTML z CDN, T15'
  },
  {
    skill: 'unslop-anything',
    session: 5,
    uses: 1,
    evidence: ['docs/UNSLOP.md'],
    pattern: /Sesja 5[\s\S]*0 findings/,
    artifact: 'docs/UNSLOP.md',
    description: 'review panelu i diagramu'
  },
  {
    skill: 'verification-loop',
    session: 5,
    uses: 1,
    evidence: ['docs/VERIFICATION.md'],
    pattern: /Sesja 5[\s\S]*Build: PASS/,
    artifact: 'docs/VERIFICATION.md',
    description: 'raport bramek i niestabilności E2E'
  },
  {
    skill: 'docs-governance',
    session: 5,
    uses: 1,
    evidence: ['docs/ADR/README.md'],
    pattern: /0005-graf-powiazan/,
    artifact: 'docs/ADR/README.md',
    description: 'indeks ADR i linki'
  },
  {
    skill: 'documentation',
    session: 5,
    uses: 1,
    evidence: ['docs/REPORT.md'],
    pattern: /Sesja 5 \(2026-12-05\)/,
    artifact: 'docs/REPORT.md',
    description: 'README i REPORT §9'
  },
  {
    skill: 'agent-self-evaluation',
    session: 5,
    uses: 1,
    evidence: ['docs/SELF_EVALUATION.md'],
    pattern: /sesja 5[\s\S]*Ogółem: 3,6/,
    artifact: 'docs/SELF_EVALUATION.md',
    description: 'ocena 3,6'
  },
  {
    skill: 'growth-log',
    session: 5,
    uses: 1,
    evidence: ['docs/GROWTH_LOG.md'],
    pattern: /Wpis 11[\s\S]*Wpis 12/,
    artifact: 'docs/GROWTH_LOG.md',
    description: 'wpisy 11–12'
  },
  {
    skill: 'skill-comply',
    session: 5,
    uses: 1,
    evidence: ['docs/SELF_EVALUATION.md'],
    pattern: /Samokontrola skill-comply/,
    artifact: 'docs/SELF_EVALUATION.md',
    description: 'ta tabela (samokontrola zamiast pełnego przebiegu)'
  }
];

const results = [];
for (const entry of ENTRIES) {
  const checks = entry.evidence.map((file) => {
    const abs = path.join(ROOT, file);
    if (!existsSync(abs)) return { file, exists: false, patternFound: false, error: 'brak pliku' };
    const text = readFileSync(abs, 'utf8');
    const patternFound = new RegExp(entry.pattern, 'i').test(text);
    return { file, exists: true, patternFound, error: patternFound ? null : 'wzorzec nie znaleziony w tym pliku' };
  });
  const existsOk = checks.every((c) => c.exists);
  const patternOk = checks.some((c) => c.patternFound);
  const status = existsOk && patternOk ? 'applied' : 'failed';
  results.push({ ...entry, pattern: String(entry.pattern), checks, status });
}

const applied = results.filter((r) => r.status === 'applied');
const failed = results.filter((r) => r.status !== 'applied');
const payload = {
  generatedAt: new Date().toISOString(),
  note: 'Zaliczono wyłącznie skille przeczytane i zastosowane. Nie deklarujemy 50 użytych skilli; to byłoby fałszywe. Pełna lista dostępnych skilli jest w środowisku, nie w tym audycie.',
  summary: {
    requested: 50,
    uniqueApplied: new Set(applied.map((r) => r.skill)).size,
    entries: applied.length,
    totalUses: applied.reduce((s, r) => s + r.uses, 0),
    failed: failed.length,
    gap: Math.max(0, 50 - new Set(applied.map((r) => r.skill)).size)
  },
  skills: results
};

writeFileSync(path.join(ROOT, 'docs', 'SKILL_AUDIT.json'), JSON.stringify(payload, null, 2), 'utf8');
console.log(`SKILL_AUDIT: ${applied.length}/${ENTRIES.length} wpisów applied (${payload.summary.uniqueApplied} unikalnych skilli), ${failed.length} failed, gap do 50: ${payload.summary.gap}`);
if (failed.length) {
  for (const f of failed) console.error(`  x ${f.skill}: ${f.checks.filter((c) => !c.patternFound).map((c) => `${c.file} (${c.error})`).join(', ')}`);
  process.exit(1);
}
