import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import {
  ERROR_CODES,
  CHARGE_TYPES,
  LEDGER_ACCOUNTS,
  CALL_STATES,
  SEGMENT_KINDS,
  RECONCILE_CLASSES,
  REFUND_REASONS,
  BILLING_ACTIONS,
  VERSUS_DECISIONS,
  VERSUS_REFUSAL_REASONS,
  VERSUS_AUTH_MODES,
} from '@contracts';

const yaml = readFileSync(path.resolve(process.cwd(), 'openapi/ivr.yaml'), 'utf8');
const versusYaml = readFileSync(path.resolve(process.cwd(), 'openapi/versus-booth.yaml'), 'utf8');

/** Contract-first: enumy w packages/provider-contracts NIE mogą dryfować od openapi/ivr.yaml. */
describe('Brak dryfu kontraktu: enumy TS ⊆ openapi/ivr.yaml', () => {
  const groups: Record<string, readonly string[]> = {
    ERROR_CODES,
    CHARGE_TYPES,
    LEDGER_ACCOUNTS,
    CALL_STATES,
    SEGMENT_KINDS,
    RECONCILE_CLASSES,
    REFUND_REASONS,
    BILLING_ACTIONS,
  };
  for (const [name, values] of Object.entries(groups)) {
    it(`${name}: każda wartość występuje w kontrakcie`, () => {
      const missing = values.filter((v) => !yaml.includes(v));
      expect(missing).toEqual([]);
    });
  }

  it('enumy Versus występują w openapi/versus-booth.yaml', () => {
    for (const values of [VERSUS_DECISIONS, VERSUS_REFUSAL_REASONS, VERSUS_AUTH_MODES]) {
      for (const value of values) expect(versusYaml).toContain(value);
    }
    for (const field of ['callId', 'language', 'menuState', 'transcript', 'answerText', 'citations', 'refusalReason', 'quotedFragment', 'stateDate', 'question', 'resolve-web']) {
      expect(versusYaml).toContain(field);
    }
  });

  // Strukturalny dowód: pola realnie produkowane przez services muszą być w kontrakcie.
  it('ReconcileReport.lines i schemat ReconcileLine są w kontrakcie', () => {
    expect(yaml).toContain('ReconcileLine');
    expect(yaml).toMatch(/ReconcileReport[\s\S]*lines:/);
    for (const f of ['operatorCallId', 'klass', 'cdrChargedMinor', 'ledgerGrossMinor', 'refundSuggestedMinor']) {
      expect(yaml).toContain(f);
    }
  });
});
