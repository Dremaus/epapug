import { describe, expect, it } from 'vitest';
import {
  analyzeCaseText,
  CASE_ANALYSIS_DISCLAIMER,
  combineFileText,
  extractTextFromFile
} from './case-file-analysis';

describe('lokalna analiza plików w „Moich sprawach”', () => {
  it('rozpoznaje wezwanie do zapłaty i wyciąga datę oraz kwotę', () => {
    const analysis = analyzeCaseText(
      'Wezwanie do zapłaty kwoty 1 200 zł w terminie 7 dni od dnia doręczenia. Pismo z dnia 12.03.2026.'
    );
    expect(analysis.documentType).toBe('wezwanie-do-zaplaty');
    expect(analysis.label).toMatch(/Wezwanie do zapłaty/);
    expect(analysis.amounts.join(' ')).toContain('1 200 zł');
    expect(analysis.dates).toContain('12.03.2026');
    expect(analysis.steps.length).toBeGreaterThanOrEqual(4);
    expect(analysis.disclaimer).toBe(CASE_ANALYSIS_DISCLAIMER);
    expect(analysis.disclaimer).toMatch(/nie porada prawna/i);
  });

  it('rozpoznaje decyzję administracyjną i odwołanie', () => {
    const analysis = analyzeCaseText(
      'Decyzja nr 123/2026 organu administracji. Pouczenie: odwołanie od decyzji wnosi się w terminie 14 dni.'
    );
    expect(analysis.documentType).toBe('decyzja-administracyjna');
    expect(analysis.steps.some((step) => /termin/i.test(step.title))).toBe(true);
  });

  it('rozpoznaje reklamację konsumencką', () => {
    const analysis = analyzeCaseText('Reklamacja konsumenta dotycząca niezgodności towaru z umową. Sprzedawca odrzucił reklamację.');
    expect(analysis.documentType).toBe('reklamacja');
    expect(analysis.steps.some((step) => step.link?.includes('reklamacja'))).toBe(true);
  });

  it('rozpoznaje skargę RODO', () => {
    const analysis = analyzeCaseText('Skarga do UODO na przetwarzanie danych osobowych przez administratora danych.');
    expect(analysis.documentType).toBe('rodo');
  });

  it('nie zgaduje przy nieznanym tekście', () => {
    const analysis = analyzeCaseText('Notatka ze spotkania o pogodzie i zakupach.');
    expect(analysis.documentType).toBe('nieznany');
    expect(analysis.label).toMatch(/Nieznany/);
    expect(analysis.steps.length).toBeGreaterThanOrEqual(3);
  });

  it('czyta plik tekstowy bez wysyłania go na serwer', async () => {
    const file = new File(['Mandat karny. Pouczenie o prawie odmowy przyjęcia mandatu.'], 'mandat.txt', {
      type: 'text/plain'
    });
    const parsed = await extractTextFromFile(file);
    expect(parsed.kind).toBe('text');
    expect(parsed.text).toContain('Mandat karny');
    expect(parsed.warning).toBeUndefined();
  });

  it('łączy tekst plików i tekst wklejony ręcznie', () => {
    const combined = combineFileText(
      [
        {
          id: '1',
          name: 'a.txt',
          mime: 'text/plain',
          size: 10,
          kind: 'text',
          text: 'Wezwanie do zapłaty',
          addedAt: '2026-12-06T00:00:00.000Z'
        }
      ],
      'kwota 500 zł'
    );
    expect(combined).toContain('Wezwanie do zapłaty');
    expect(combined).toContain('kwota 500 zł');
  });
});
