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
    expect(analysis.documentType).toBe('skarga-do-uodo');
    expect(analysis.proceeding).toBe('rodo');
  });

  it('rozpoznaje pozew cywilny i sprawę gospodarczą', () => {
    const analysis = analyzeCaseText('Pozew o zapłatę kwoty 5 000 zł. Sąd Rejonowy w Warszawie, sygn. I C 123/26.');
    expect(analysis.documentType).toBe('pozew-o-zaplate');
    expect(analysis.proceeding).toBe('cywilne');
  });

  it('rozpoznaje uchylenie uchwały spółki', () => {
    const analysis = analyzeCaseText('Pozew o uchylenie uchwały walnego zgromadzenia wspólników spółki z o.o.');
    expect(analysis.documentType).toBe('uchylenie-uchwaly');
    expect(analysis.proceeding).toBe('gospodarcze');
  });

  it('rozpoznaje pismo wykonawcze o warunkowe zwolnienie', () => {
    const analysis = analyzeCaseText('Wniosek o warunkowe zwolnienie z odbycia reszty kary. Podstawa: art. 77 i art. 78 KK.');
    expect(analysis.documentType).toBe('wniosek-o-warunkowe-zwolnienie');
    expect(analysis.proceeding).toBe('karne');
  });

  it('rozpoznaje dokument użytkownika: pełnomocnictwo', () => {
    const analysis = analyzeCaseText('Pełnomocnictwo. Ja, niżej podpisany mocodawca, ustanawiam pełnomocnika.');
    expect(analysis.documentType).toBe('pelnomocnictwo');
    expect(analysis.proceeding).toBe('dokumenty');
  });

  it('rozpoznaje dokument finansowy: fakturę', () => {
    const analysis = analyzeCaseText('Faktura VAT nr 123/2026. Sprzedawca: Sp. z o.o., NIP 1234567890. Kwota 2 400 zł.');
    expect(analysis.documentType).toBe('faktura');
    expect(analysis.proceeding).toBe('dokumenty');
  });

  it('pozwala ręcznie wymusić typ pisma, gdy automat się myli', () => {
    const analysis = analyzeCaseText('Dowolny tekst bez słów kluczowych.', 'skarga-do-uodo');
    expect(analysis.documentType).toBe('skarga-do-uodo');
    expect(analysis.proceeding).toBe('rodo');
    expect(analysis.confidence).toBe('high');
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
