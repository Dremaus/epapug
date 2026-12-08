/**
 * Skan danych osobowych w rejestrze źródeł.
 *
 * Zasada: publiczne funkcje zwracają tylko typy trafień. Funkcja `scanMatches`
 * zwraca zakresy na potrzeby redakcji, ale nie jest używana w raportach.
 */

const PESEL_WEIGHTS = [1, 3, 7, 9, 1, 3, 7, 9, 1, 3];

export function isValidPesel(value) {
  const digits = String(value ?? '').replace(/\D/g, '');
  if (digits.length !== 11) return false;
  const nums = [...digits].map(Number);
  const sum = PESEL_WEIGHTS.reduce((acc, weight, i) => acc + nums[i] * weight, 0);
  if ((10 - (sum % 10)) % 10 !== nums[10]) return false;

  const monthCode = nums[2] * 10 + nums[3];
  let month = monthCode;
  let year = 1900 + nums[0] * 10 + nums[1];
  if (monthCode >= 81 && monthCode <= 92) {
    month = monthCode - 80;
    year += 1800;
  } else if (monthCode >= 1 && monthCode <= 12) {
    // 1900–1999
  } else if (monthCode >= 21 && monthCode <= 32) {
    month = monthCode - 20;
    year += 2000;
  } else if (monthCode >= 41 && monthCode <= 52) {
    month = monthCode - 40;
    year += 2100;
  } else if (monthCode >= 61 && monthCode <= 72) {
    month = monthCode - 60;
    year += 2200;
  } else {
    return false;
  }
  const day = nums[4] * 10 + nums[5];
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

const FIRST_NAMES = new Set(
  `Adam Adrian Agata Agnieszka Aleksander Aleksandra Alicja Andrzej Anna Antoni Arkadiusz Artur Barbara Bartosz Beata Błażej Bogdan Bogumił Bożena Cezary Czesław Dagmara Damian Daniel Dariusz Dawid Dominik Dominika Dorota Edyta Edward Ewa Ewelina Filip Franciszek Grażyna Grzegorz Halina Hanna Henryk Hubert Igor Ilona Irena Iwona Izabela Jacek Jakub Jan Janina Janusz Jarosław Jerzy Joanna Jolanta Józef Julia Justyna Kacper Kamil Kamila Karol Karolina Katarzyna Kazimierz Klaudia Konrad Krystian Krystyna Krzysztof Leszek Lidia Lucyna Ludwik Łukasz Maciej Magdalena Maja Małgorzata Marcin Marek Maria Mariola Mariusz Marta Martyna Mateusz Michał Mieczysław Mikołaj Milena Mirosław Monika Natalia Norbert Oskar Patrycja Patryk Paulina Paweł Piotr Przemysław Rafał Radosław Renata Robert Roman Ryszard Sebastian Sergiusz Sławomir Stanisław Stefan Sylwia Szymon Tadeusz Tomasz Urszula Wacław Waldemar Wanda Wiktor Wiktoria Wioletta Wiesław Władysław Wojciech Zbigniew Zofia Zuzanna Zygmunt`.split(
    ' '
  )
);

const SURNAME_BLOCKLIST = new Set(
  `Sąd Rejonowy Okręgowy Apelacyjny Najwyższy Administracyjny Kodeks Ustawa Konstytucja Rzeczpospolita Unia Europejski Trybunał Prokuratura Policja Ministerstwo Urząd Gmina Powiat Województwo Spółka Bank Fundacja Stowarzyszenie Centrum Szkoła Przedszkole Szpital Zakład Instytut Uniwersytet Akademia Sędzia Sędziów Skład Przewodniczący Ławnik Protokolant`.split(
    ' '
  )
);

const NAME_TOKEN = '[A-ZĄĆĘŁŃÓŚŹŻ][a-ząćęłńóśźż]+';

function nearby(text, index, radius = 40) {
  return text.slice(Math.max(0, index - radius), index).toLowerCase();
}

function findNames(text) {
  const hits = [];
  const re = new RegExp(`\\b(${NAME_TOKEN})\\s+(${NAME_TOKEN})\\b`, 'g');
  for (const match of text.matchAll(re)) {
    const first = match[1];
    const second = match[2];
    if (!FIRST_NAMES.has(first) || SURNAME_BLOCKLIST.has(second)) continue;
    const before = nearby(text, match.index, 40);
    if (/(sędzi|przewodnicząc|ławnik|protokolant)/i.test(before)) continue;
    hits.push({ type: 'imię_i_nazwisko', start: match.index, end: match.index + match[0].length, value: match[0] });
  }
  return hits;
}

function findPesel(text) {
  const hits = [];
  for (const match of text.matchAll(/(?<!\d)\d{11}(?!\d)/g)) {
    if (isValidPesel(match[0])) {
      hits.push({ type: 'pesel', start: match.index, end: match.index + match[0].length, value: match[0] });
    }
  }
  return hits;
}

function findPhones(text) {
  const hits = [];
  const phone = /(?:\+48|0048)[\s-]?(?:\d[\s-]?){9}|\b(?:tel\.?|telefon|fax|kom\.?)\s*:?\s*(?:\d[\s-]?){9}\b/gi;
  for (const match of text.matchAll(phone)) {
    hits.push({ type: 'telefon', start: match.index, end: match.index + match[0].length, value: match[0] });
  }
  return hits;
}

function findAddresses(text) {
  const hits = [];
  const postal = /\b\d{2}-\d{3}\s+[A-ZĄĆĘŁŃÓŚŹŻ][a-ząćęłńóśźż]+(?=[,.;)]|$|\s+(?:ul|al|pl|os|rondo|aleja|plac|ulica)\.?)/g;
  for (const match of text.matchAll(postal)) {
    hits.push({ type: 'adres', start: match.index, end: match.index + match[0].length, value: match[0] });
  }
  const postalLabel = /(?:kod pocztowy|adres|zam\.)\s*:?\s*\d{2}-\d{3}/gi;
  for (const match of text.matchAll(postalLabel)) {
    hits.push({ type: 'adres', start: match.index, end: match.index + match[0].length, value: match[0] });
  }
  const street = /\b(?:ul|al|pl|os|rondo|aleja|plac|ulica)\.?\s+[A-ZĄĆĘŁŃÓŚŹŻ][\p{L}\s.-]{2,40}\s+\d+[a-zA-Z]?(?:\/\d+)?/gu;
  for (const match of text.matchAll(street)) {
    hits.push({ type: 'adres', start: match.index, end: match.index + match[0].length, value: match[0] });
  }
  return hits;
}

function findBankAccounts(text) {
  const hits = [];
  for (const match of text.matchAll(/\bPL\s?\d{2}(?:[\s-]?\d{4}){6}\b/gi)) {
    hits.push({ type: 'rachunek_bankowy', start: match.index, end: match.index + match[0].length, value: match[0] });
  }
  const nrb = /(?<!\d)(?:\d[\s-]?){25}\d(?!\d)/g;
  for (const match of text.matchAll(nrb)) {
    const digits = match[0].replace(/\D/g, '');
    if (digits.length === 26) {
      hits.push({ type: 'rachunek_bankowy', start: match.index, end: match.index + match[0].length, value: match[0] });
    }
  }
  return hits;
}

/** Inicjały z nazwiskiem, np. „J. Kowalski” — metoda pomocnicza, nie pełne imię. */
export function scanInitials(text) {
  const re = /\b[A-ZĄĆĘŁŃÓŚŹŻ]\.\s*(?:[A-ZĄĆĘŁŃÓŚŹŻ]\.\s*)?[A-ZĄĆĘŁŃÓŚŹŻ][a-ząćęłńóśźż]{2,}/g;
  return [...String(text ?? '').matchAll(re)].map((match) => ({
    type: 'inicjały_z_nazwiskiem',
    start: match.index,
    end: match.index + match[0].length,
    value: match[0]
  }));
}

/** Adresy z kontekstem „zam.” — metoda pomocnicza. */
export function scanAddressContext(text) {
  const re = /\bzam\.?\s+[A-ZĄĆĘŁŃÓŚŹŻ][\p{L}\s.-]{2,50}\d+[a-zA-Z]?(?:\/\d+)?/gu;
  return [...String(text ?? '').matchAll(re)].map((match) => ({
    type: 'adres',
    start: match.index,
    end: match.index + match[0].length,
    value: match[0]
  }));
}

/** Zakresy trafień do redakcji. Nie loguj `value`. */
export function scanMatches(text) {
  const value = String(text ?? '');
  if (!value) return [];
  const all = [...findPesel(value), ...findPhones(value), ...findAddresses(value), ...findBankAccounts(value), ...findNames(value)];
  const sorted = all.sort((a, b) => a.start - b.start || b.end - a.end);
  const kept = [];
  for (const hit of sorted) {
    if (kept.some((p) => hit.start < p.end && hit.end > p.start)) continue;
    kept.push(hit);
  }
  return kept;
}

/** Zwraca listę typów trafień; nigdy nie zwraca dopasowanego tekstu. */
export function scanText(text) {
  return [...new Set(scanMatches(text).map((hit) => hit.type))];
}

export function scanValue(value) {
  return scanText(value);
}

export const PII_TYPES = ['pesel', 'imię_i_nazwisko', 'adres', 'telefon', 'rachunek_bankowy'];
