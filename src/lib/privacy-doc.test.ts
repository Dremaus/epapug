import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { AUDIT_KEY, CASES_KEY, CONSENT_KEY } from './disclaimer';

describe('dokument prywatności', () => {
  const doc = readFileSync('docs/PRIVACY.md', 'utf8');

  it('wymienia rzeczywiste klucze localStorage', () => {
    expect(doc).toContain(CONSENT_KEY);
    expect(doc).toContain(AUDIT_KEY);
    expect(doc).toContain(CASES_KEY);
  });

  it('podaje limit wyciągu tekstu zgodny z kodem', () => {
    const source = readFileSync('src/lib/case-file-analysis.ts', 'utf8');
    const match = source.match(/MAX_TEXT_TO_STORE\s*=\s*([\d_]+)/);
    expect(match).toBeTruthy();
    const value = Number((match?.[1] ?? '').replace(/_/g, ''));
    expect(value).toBe(20_000);
    expect(doc).toContain('20 000 znaków');
  });

  it('nie twierdzi, że dane są wysyłane na serwer', () => {
    expect(doc).not.toMatch(/wysyłamy (pliki|dane|notatki)/i);
  });
});
