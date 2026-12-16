import { describe, expect, it } from 'vitest';
import { calculateDeadline, easterSunday, holidayName, isBusinessDay, nextBusinessDay, polishHolidays } from '../lib/deadlines';

describe('święta i dni robocze', () => {
  it('wyznacza Wielkanoc 2026 na 5 kwietnia', () => {
    const e = easterSunday(2026);
    expect(e.getFullYear()).toBe(2026);
    expect(e.getMonth()).toBe(3);
    expect(e.getDate()).toBe(5);
  });

  it('rozpoznaje dzień ustawowo wolny', () => {
    expect(holidayName(new Date(2026, 10, 11))).toBe('Narodowe Święto Niepodległości');
  });

  it('Wigilia jest dniem wolnym od 2025 r.', () => {
    expect(holidayName(new Date(2024, 11, 24))).toBeNull();
    expect(holidayName(new Date(2025, 11, 24))).toBe('Wigilia Bożego Narodzenia');
    expect(holidayName(new Date(2026, 11, 24))).toBe('Wigilia Bożego Narodzenia');
  });

  it('przesuwa weekend na poniedziałek', () => {
    const saturday = new Date(2026, 11, 19);
    expect(isBusinessDay(saturday)).toBe(false);
    expect(nextBusinessDay(saturday).getDate()).toBe(21);
  });

  it('lista świąt zawiera Boże Ciało', () => {
    const names = polishHolidays(2026).map((h) => h.name);
    expect(names).toContain('Boże Ciało');
    expect(names).toContain('Zielone Świątki');
  });
});

describe('kalkulator terminów', () => {
  it('liczy 14 dni administracyjnych i przesuwa sobotę', () => {
    const r = calculateDeadline({ startDate: '2026-12-05', amount: 14, unit: 'dni', mode: 'administracyjny' });
    expect(r.dueDateIso).toBe('2026-12-21');
    expect(r.assumptions.some((a) => a.includes('przesunięto'))).toBe(true);
    expect(r.warnings.length).toBeGreaterThan(0);
  });

  it('liczy termin cywilny w miesiącach i przesuwa sobotę', () => {
    const r = calculateDeadline({ startDate: '2026-01-31', amount: 1, unit: 'miesiace', mode: 'cywilny' });
    // 28 lutego 2026 wypada w sobotę — termin przesuwa się na poniedziałek 2 marca.
    expect(r.dueDateIso).toBe('2026-03-02');
  });

  it('przesuwa termin z Wigilii na pierwszy dzień roboczy po świętach', () => {
    const r = calculateDeadline({ startDate: '2026-12-10', amount: 14, unit: 'dni', mode: 'administracyjny' });
    expect(r.dueDateIso).toBe('2026-12-28');
  });

  it('nie liczy tygodni ani miesięcy jako dni roboczych', () => {
    expect(() => calculateDeadline({ startDate: '2026-12-04', amount: 2, unit: 'miesiace', mode: 'robocze' })).toThrow(/tylko w dniach/);
  });

  it('liczy dni robocze bez weekendu', () => {
    const r = calculateDeadline({ startDate: '2026-12-04', amount: 1, unit: 'dni', mode: 'robocze' });
    expect(r.dueDateIso).toBe('2026-12-07');
  });

  it('odrzuca nieprawidłową liczbę', () => {
    expect(() => calculateDeadline({ startDate: '2026-01-01', amount: 0, unit: 'dni', mode: 'cywilny' })).toThrow();
  });

  it('zawsze dodaje ostrzeżenie o braku gwarancji', () => {
    const r = calculateDeadline({ startDate: '2026-03-02', amount: 7, unit: 'dni', mode: 'administracyjny' });
    expect(r.warnings.some((w) => w.toLowerCase().includes('nie gwarantuje') || w.includes('pomocniczy'))).toBe(true);
  });
});
