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
    pattern: 'Skeptic[\\s\\S]*Pragmatist[\\s\\S]*Critic',
    artifact: 'docs/COUNCIL.md — council #1 i #2',
    description: 'Dwie rady: zakres na początku i ship/no-go na końcu, z jawnym dissentem.'
  },
  {
    skill: 'unslop-anything',
    uses: 1,
    evidence: ['docs/UNSLOP.md', 'scripts/unslop-detector.mjs'],
    pattern: '0 findings',
    artifact: 'docs/UNSLOP.md + detektor własny i skilla',
    description: 'Pełny SKILL.md i tells.md; detektor na src/public; 0 findings; poprawki uppercase i kropki.'
  },
  {
    skill: 'accessibility',
    uses: 1,
    evidence: ['e2e/smoke.spec.ts', 'src/styles.css'],
    pattern: 'AxeBuilder|wcag22aa',
    artifact: 'e2e/smoke.spec.ts — 6 testów axe, 0 violations',
    description: 'Semantyczne role, focus trap, aria-live, kontrast, target size; weryfikacja axe.'
  },
  {
    skill: 'security-review',
    uses: 1,
    evidence: ['docs/THREAT_MODEL.md'],
    pattern: 'XSS[\\s\\S]*CSP|CSP[\\s\\S]*XSS',
    artifact: 'docs/THREAT_MODEL.md + npm audit 0',
    description: 'Model zagrożeń, XSS, CSP, sekrety, supply chain, PII w logach.'
  },
  {
    skill: 'verification-loop',
    uses: 1,
    evidence: ['docs/VERIFICATION.md'],
    pattern: 'Build: PASS',
    artifact: 'docs/VERIFICATION.md',
    description: 'Build, typy, testy, E2E, axe, audit, unslop, korpus — raport PASS/N/A.'
  },
  {
    skill: 'documentation',
    uses: 1,
    evidence: ['README.md', 'docs/CORPUS.md'],
    pattern: '# ePapug',
    artifact: 'README.md + docs/CORPUS.md + docs/COVERAGE.md',
    description: 'Quick start, architektura, zasady, linki do dokumentów; dokumenty generowane z danych.'
  },
  {
    skill: 'agent-self-evaluation',
    uses: 1,
    evidence: ['docs/SELF_EVALUATION.md'],
    pattern: 'Accuracy',
    artifact: 'docs/SELF_EVALUATION.md',
    description: '5 osi z dowodami i lukami; overall 3.8; poprawki wskazane.'
  },
  {
    skill: 'growth-log',
    uses: 1,
    evidence: ['docs/GROWTH_LOG.md'],
    pattern: 'Root cause',
    artifact: 'docs/GROWTH_LOG.md',
    description: 'Trzy wpisy: metryka, infrastruktura, odmowa. Root cause, rule, signal.'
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
