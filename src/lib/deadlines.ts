export type DeadlineMode = 'cywilny' | 'administracyjny' | 'robocze';
export type DeadlineUnit = 'dni' | 'tygodnie' | 'miesiace';

export interface DeadlineInput {
  startDate: string;
  amount: number;
  unit: DeadlineUnit;
  mode: DeadlineMode;
}

export interface DeadlineResult {
  dueDate: Date;
  dueDateIso: string;
  assumptions: string[];
  warnings: string[];
  legalBasis: { label: string; actSlug: string; article: string }[];
}

function atNoon(d: Date): Date {
  const x = new Date(d);
  x.setHours(12, 0, 0, 0);
  return x;
}

export function easterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return atNoon(new Date(year, month - 1, day));
}

function addDays(d: Date, n: number): Date {
  const x = atNoon(d);
  x.setDate(x.getDate() + n);
  return x;
}

export function polishHolidays(year: number): { date: Date; name: string }[] {
  const easter = easterSunday(year);
  return [
    { date: atNoon(new Date(year, 0, 1)), name: 'Nowy Rok' },
    { date: atNoon(new Date(year, 0, 6)), name: 'Święto Trzech Króli' },
    { date: addDays(easter, 1), name: 'Poniedziałek Wielkanocny' },
    { date: atNoon(new Date(year, 4, 1)), name: 'Święto Pracy' },
    { date: atNoon(new Date(year, 4, 3)), name: 'Święto Konstytucji 3 Maja' },
    { date: addDays(easter, 49), name: 'Zielone Świątki' },
    { date: addDays(easter, 60), name: 'Boże Ciało' },
    { date: atNoon(new Date(year, 7, 15)), name: 'Wniebowzięcie NMP' },
    { date: atNoon(new Date(year, 10, 1)), name: 'Wszystkich Świętych' },
    { date: atNoon(new Date(year, 10, 11)), name: 'Narodowe Święto Niepodległości' },
    // Dz.U. 2024 poz. 1965, w życie od 1 lutego 2025 r.
    ...(year >= 2025 ? [{ date: atNoon(new Date(year, 11, 24)), name: 'Wigilia Bożego Narodzenia' }] : []),
    { date: atNoon(new Date(year, 11, 25)), name: 'Boże Narodzenie' },
    { date: atNoon(new Date(year, 11, 26)), name: 'Drugi dzień Bożego Narodzenia' }
  ];
}

export function holidayName(d: Date): string | null {
  const day = atNoon(d);
  const found = polishHolidays(day.getFullYear()).find((h) => h.date.getTime() === day.getTime());
  return found?.name ?? null;
}

export function isBusinessDay(d: Date): boolean {
  const day = atNoon(d).getDay();
  return day !== 0 && day !== 6 && !holidayName(d);
}

export function nextBusinessDay(d: Date): Date {
  let x = atNoon(d);
  while (!isBusinessDay(x)) x = addDays(x, 1);
  return x;
}

function addMonths(original: Date, months: number): Date {
  const d = atNoon(original);
  const targetDay = d.getDate();
  const target = new Date(d.getFullYear(), d.getMonth() + months, 1, 12, 0, 0, 0);
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  target.setDate(Math.min(targetDay, lastDay));
  return target;
}

function addBusinessDays(start: Date, amount: number): Date {
  let x = atNoon(start);
  let left = amount;
  while (left > 0) {
    x = addDays(x, 1);
    if (isBusinessDay(x)) left--;
  }
  return x;
}

const ISO = (d: Date) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

export function calculateDeadline(input: DeadlineInput): DeadlineResult {
  const start = atNoon(new Date(`${input.startDate}T12:00:00`));
  if (Number.isNaN(start.getTime())) throw new Error('Nieprawidłowa data początkowa.');
  if (!Number.isFinite(input.amount) || input.amount <= 0 || input.amount > 3650) {
    throw new Error('Liczba dni musi być dodatnia i nie większa niż 3650.');
  }
  const assumptions: string[] = [];
  const warnings: string[] = [];
  const legalBasis: DeadlineResult['legalBasis'] = [];
  let due: Date;

  if (input.mode === 'robocze') {
    if (input.unit !== 'dni') throw new Error('Dni robocze można liczyć tylko w dniach.');
    due = addBusinessDays(start, input.amount);
    assumptions.push('Liczba dni roboczych liczona bez dnia początkowego; pominięto soboty, niedziele i dni ustawowo wolne od pracy.');
    warnings.push('Tryb „dni robocze” nie jest uniwersalnym terminem ustawowym. Sprawdź, czy właściwy przepis liczy dni kalendarzowe, czy robocze.');
    legalBasis.push({ label: 'Zasady obliczania terminów w prawie cywilnym', actSlug: 'kc', article: '110–116' });
  } else {
    if (input.unit === 'dni') {
      due = addDays(start, input.amount);
      assumptions.push('Dzień początkowy (np. doręczenie) nie jest wliczany do terminu; termin upływa z końcem ostatniego dnia.');
    } else if (input.unit === 'tygodnie') {
      due = addDays(start, input.amount * 7);
      assumptions.push('Termin w tygodniach liczony jest jako 7 dni za każdy tydzień.');
    } else {
      due = addMonths(start, input.amount);
      assumptions.push('Termin w miesiącach kończy się w dniu odpowiadającym dniu początkowemu; jeśli taki dzień nie istnieje, w ostatnim dniu miesiąca.');
    }

    if (input.mode === 'cywilny') {
      legalBasis.push({ label: 'Obliczanie terminów w Kodeksie cywilnym', actSlug: 'kc', article: '110–116' });
      assumptions.push('Zastosowano zasady z art. 110–116 Kodeksu cywilnego: przy terminie oznaczonym w dniach nie uwzględnia się dnia początkowego, a koniec terminu przypadający na dzień ustawowo wolny od pracy przesuwa się na następny dzień roboczy (art. 115 KC).');
    } else {
      legalBasis.push({ label: 'Obliczanie terminów w Kodeksie postępowania administracyjnego', actSlug: 'kpa', article: '57' });
      assumptions.push('Zastosowano zasady z art. 57 KPA: termin oznaczony w dniach kończy się z upływem ostatniego dnia, a jeżeli koniec terminu przypada na dzień ustawowo wolny od pracy, termin upływa następnego dnia roboczego.');
      warnings.push('KPA przewiduje odrębne skutki nadania pisma w placówce pocztowej (art. 57 § 5). Kalkulator nie ocenia, czy termin został zachowany.');
    }

    if (!isBusinessDay(due)) {
      const shifted = nextBusinessDay(due);
      assumptions.push(`Koniec terminu wypada w dzień niebędący dniem roboczym (${holidayName(due) ?? 'weekend'}); przesunięto na ${ISO(shifted)}.`);
      due = shifted;
    }
  }

  warnings.push('Wynik jest wyłącznie pomocniczy. Nie uwzględnia przerw w biegu terminu, zawieszenia, przywrócenia terminu ani skutków doręczenia elektronicznego.');
  warnings.push('Termin zawity i termin przedawnienia mogą mieć inne skutki prawne. Skonsultuj się z prawnikiem.');

  return { dueDate: due, dueDateIso: ISO(due), assumptions, warnings, legalBasis };
}

export function formatPlDate(d: Date): string {
  return new Intl.DateTimeFormat('pl-PL', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' }).format(d);
}
