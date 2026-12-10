import { describe, expect, it } from 'vitest';
import { maskPii } from '../../../deploy/fleet/mask-pii.js';

describe('maskPii - dane osobowe przed wysłaniem do Versus', () => {
  it('maskuje e-mail, telefon i IBAN', () => {
    expect(maskPii('Kontakt: jan.kowalski@example.com')).toBe('Kontakt: [e-mail]');
    expect(maskPii('Tel. +48 123 456 789')).toBe('Tel. [telefon]');
    expect(maskPii('Tel. 123456789')).toBe('Tel. [telefon]');
    expect(maskPii('IBAN PL61 1090 1014 0000 0712 1981 2874')).toBe('IBAN [IBAN]');
    expect(maskPii('IBAN PL 61 1090 1014 0000 0712 1981 2874')).toBe('IBAN [IBAN]');
  });

  it('maskuje PESEL, NIP i konto w wariantach separatorów', () => {
    expect(maskPii('PESEL 44051401359')).toBe('PESEL [PESEL]');
    expect(maskPii('PESEL 440-514-013-59')).toBe('PESEL [PESEL]');
    expect(maskPii('PESEL 440.514.013.59')).toBe('PESEL [PESEL]');
    expect(maskPii('NIP 1234567890')).toBe('NIP [NIP]');
    expect(maskPii('NIP 123-456-32-18')).toBe('NIP [NIP]');
    expect(maskPii('NIP 123.456.32.18')).toBe('NIP [NIP]');
    expect(maskPii('konto 12 3456 7890 1234 5678 9012 3456')).toBe('konto [konto]');
    expect(maskPii('konto 12-3456-7890-1234-5678-9012-3456')).toBe('konto [konto]');
    expect(maskPii('konto 12345678901234567890123456')).toBe('konto [konto]');
  });

  it('maskuje również liczby bez poprawnej sumy kontrolnej', () => {
    expect(maskPii('PESEL 00000000000')).toBe('PESEL [PESEL]');
    expect(maskPii('NIP 0000000000')).toBe('NIP [NIP]');
  });

  it('nie psuje dat i kwot', () => {
    const input = 'Data 10.12.2026, termin 2026-12-10, kwota 1 200,00 zł, 1234567890,00 zł.';
    expect(maskPii(input)).toBe(input);
    expect(maskPii('kwota 123456789,00 zł')).toBe('kwota 123456789,00 zł');
  });

  it('zachowuje tekst wokół masek', () => {
    const input = 'Jan (jan@example.com), tel. 123 456 789, PESEL 44051401359.';
    expect(maskPii(input)).toBe('Jan ([e-mail]), tel. [telefon], PESEL [PESEL].');
  });
});
