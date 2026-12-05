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
  results.push({ ...entry, checks, status });
}

const applied = results.filter((r) => r.status === 'applied');
const failed = results.filter((r) => r.status !== 'applied');
const payload = {
  generatedAt: new Date().toISOString(),
  note: 'Zaliczono wyłącznie skille przeczytane i zastosowane. Nie deklarujemy 50 użytych skilli; to byłoby fałszywe. Pełna lista dostępnych skilli jest w środowisku, nie w tym audycie.',
  summary: {
    requested: 50,
    uniqueApplied: applied.length,
    totalUses: applied.reduce((s, r) => s + r.uses, 0),
    failed: failed.length,
    gap: Math.max(0, 50 - applied.length)
  },
  skills: results
};

writeFileSync(path.join(ROOT, 'docs', 'SKILL_AUDIT.json'), JSON.stringify(payload, null, 2), 'utf8');
console.log(`SKILL_AUDIT: ${applied.length}/${ENTRIES.length} applied, ${failed.length} failed, gap do 50: ${payload.summary.gap}`);
if (failed.length) {
  for (const f of failed) console.error(`  x ${f.skill}: ${f.checks.filter((c) => !c.ok).map((c) => `${c.file} (${c.error})`).join(', ')}`);
  process.exit(1);
}
