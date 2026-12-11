/**
 * Wspólny skaner PII dla serwera Fleet i bramki IVR.
 *
 * Zasady:
 * - e-mail, IBAN, telefon (także +48 i 9 cyfr bez separatorów),
 * - każdy ciąg 9/10/11/26 cyfr z dowolnymi separatorami (spacja, kropka, myślnik, ukośnik,
 *   podkreślenie i ich powtórzenia) jest maskowany bez sprawdzania sumy kontrolnej,
 * - każdy inny ciąg co najmniej 9 cyfr jest maskowany jako [NUMER],
 * - daty i kwoty zostają bez zmian (8-cyfrowe daty, liczby z częścią dziesiętną, kwoty z walutą).
 *
 * To nie jest walidacja dokumentów - to redukcja ryzyka przed wysłaniem tekstu do modelu.
 */

const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const IBAN = /\b[A-Z]{2}[ .\-/_]?\d{2}(?:[ .\-/_]*[A-Z0-9]){11,30}\b/gi;
const DIGIT_RUN = /\+?\d(?:[ .\-/_]*\d)*/g;

const PII_MARKERS = {
  email: '[e-mail]',
  iban: '[IBAN]',
  phone: '[telefon]',
  pesel: '[PESEL]',
  nip: '[NIP]',
  account: '[konto]',
  number: '[NUMER]',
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

function markerForDigitCount(count: number): string | undefined {
  switch (count) {
    case 9:
      return PII_MARKERS.phone;
    case 10:
      return PII_MARKERS.nip;
    case 11:
      return PII_MARKERS.pesel;
    case 26:
      return PII_MARKERS.account;
    default:
      return count >= 9 ? PII_MARKERS.number : undefined;
  }
}

/**
 * Zwraca tekst z maskami. Nie zmienia długości w miejscach, których nie uznaje za PII.
 * Funkcja jest celowo zachłanna: fałszywa maska jest bezpieczniejsza niż wyciek.
 */
export function maskPii(input: string): string {
  let text = String(input ?? '');

  text = text.replace(EMAIL, PII_MARKERS.email);
  text = text.replace(IBAN, PII_MARKERS.iban);

  text = text.replace(DIGIT_RUN, (match, offset: number) => {
    const digits = digitsOnly(match);
    const count = digits.length;
    if (count < 9) return match;
    if (isAmountLike(text, match, offset)) return match;
    if (match.startsWith('+')) return PII_MARKERS.phone;
    return markerForDigitCount(count) ?? match;
  });

  return text;
}

export { PII_MARKERS };
