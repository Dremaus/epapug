/**
 * Maskowanie PII przed wysłaniem tekstu do Versus.
 *
 * Zasady:
 * - e-mail, IBAN, telefon (także +48 i 9 cyfr bez separatorów),
 * - PESEL/NIP/konto jako ciągi 10/11/26 cyfr z separatorami (spacja, kropka, myślnik),
 *   bez sprawdzania sumy kontrolnej,
 * - daty i kwoty zostają bez zmian (8-cyfrowe daty, liczby z częścią dziesiętną, kwoty z walutą).
 *
 * To nie jest walidacja dokumentów - to redukcja ryzyka przed wysłaniem tekstu do modelu.
 */

const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const IBAN = /\b[A-Z]{2}[ ]?\d{2}(?:[ .-]?[A-Z0-9]){11,30}\b/gi;
const INTERNATIONAL_PHONE = /(?<!\d)(?:\+|00)48[ .-]?(?:\d[ .-]?){8}\d(?!\d)/g;
const DIGIT_SEQUENCE = /\b(?:\d[ .-]?){9,25}\d\b/g;
const PHONE_9 = /(?<!\d)(?:\d[ .-]?){8}\d(?!\d)/g;

const PII_MARKERS = {
  email: '[e-mail]',
  iban: '[IBAN]',
  phone: '[telefon]',
  pesel: '[PESEL]',
  nip: '[NIP]',
  account: '[konto]'
} as const;

function digitsOnly(value: string): string {
  return value.replace(/\D/g, '');
}

function isAmountLike(text: string, match: string, offset: number): boolean {
  const before = text.slice(Math.max(0, offset - 24), offset).toLowerCase();
  const after = text.slice(offset + match.length, offset + match.length + 16);

  if (/^\s*(zł|pln|eur|usd|%)\b/i.test(after)) return true;
  if (/^[.,]\d{2}\b/.test(after)) return true;
  if (/(kwota|wynagrodzenie|suma|płatność|faktura|rabat|cena)\s*[:=]?\s*$/i.test(before)) return true;

  return false;
}

/**
 * Zwraca tekst z maskami. Nie zmienia długości w miejscach, których nie uznaje za PII.
 * Funkcja jest celowo zachłanna dla 10/11/26 cyfr: fałszywa maska jest bezpieczniejsza niż wyciek.
 */
export function maskPii(input: string): string {
  let text = String(input ?? '');

  text = text.replace(EMAIL, PII_MARKERS.email);
  text = text.replace(IBAN, PII_MARKERS.iban);
  text = text.replace(INTERNATIONAL_PHONE, PII_MARKERS.phone);

  text = text.replace(DIGIT_SEQUENCE, (match, offset: number) => {
    const digits = digitsOnly(match);
    if (digits.length !== 10 && digits.length !== 11 && digits.length !== 26) return match;
    if (isAmountLike(text, match, offset)) return match;
    if (digits.length === 11) return PII_MARKERS.pesel;
    if (digits.length === 10) return PII_MARKERS.nip;
    return PII_MARKERS.account;
  });

  text = text.replace(PHONE_9, (match, offset: number) => {
    if (digitsOnly(match).length !== 9) return match;
    if (isAmountLike(text, match, offset)) return match;
    return PII_MARKERS.phone;
  });

  return text;
}

export { PII_MARKERS };
