import { describe, expect, it } from 'vitest';
import { splitTopArticles, targetName, touchedArticles, matchTarget, stripQuoted, resolveBase, instructionLine } from './amendment-parse.mjs';

// Fragment ustawy z dnia 4 września 2026 r. (Dz.U. 2026 poz. 1440), tekst z pdftotext -enc UTF-8 -raw.
const SAMPLE = `Art. 1. W ustawie z dnia 15 września 2000 r. – Kodeks spółek handlowych (Dz. U. z 2024 r. poz. 18 i 96 oraz z 2026 r.
poz. 176, 187 i 644) wprowadza się następujące zmiany:
1) w art. 238 § 1 otrzymuje brzmienie:
„§ 1. Zgromadzenie wspólników zwołuje się za pomocą listów poleconych. Zob. art. 999 § 1.”;
2) w art. 243 w § 2 zdanie pierwsze otrzymuje brzmienie:
„Pełnomocnictwo powinno być udzielone w formie dokumentowej.”;
3) w art. 300[95] § 2 otrzymuje brzmienie:
„§ 2. Pełnomocnictwo wymaga formy dokumentowej.”.
Art. 2. W ustawie z dnia 23 stycznia 2026 r. o zmianie ustawy – Kodeks spółek handlowych oraz niektórych innych
ustaw (Dz. U. poz. 176) w art. 1 w pkt 27 wprowadza się następujące zmiany:
1) w lit. a, w art. 476 w § 1[1] w pkt 2 wyrazy „art. 32813 § 1” zastępuje się wyrazami „art. 328[5] § 3”;
Art. 3. 1. Do zgód, o których mowa w art. 238 § 1 ustawy zmienianej w art. 1, stosuje się przepisy dotychczasowe.
Art. 4. Ustawa wchodzi w życie po upływie 30 dni od dnia ogłoszenia.`;

const ACTS = [
  { slug: 'ksh', title: 'Kodeks spółek handlowych' },
  { slug: 'kk', title: 'Kodeks karny' },
  { slug: 'kkw', title: 'Kodeks karny wykonawczy' },
  { slug: 'prawa-konsumenta', title: 'o prawach konsumenta' },
  { slug: 'ordynacja-podatkowa', title: 'Ordynacja podatkowa' }
];

describe('parser ustaw zmieniających', () => {
  it('dzieli tekst na artykuły najwyższego poziomu, nie na cytowane nowe brzmienia', () => {
    const arts = splitTopArticles(SAMPLE);
    expect(arts.map((a) => a.number)).toEqual(['1', '2', '3', '4']);
  });

  it('wyciąga nazwę ustawy zmienianej z „W ustawie z dnia … (Dz. U.”', () => {
    const [a1, a2] = splitTopArticles(SAMPLE);
    expect(targetName(a1.text)).toBe('Kodeks spółek handlowych');
    expect(targetName(a2.text)).toBe('o zmianie ustawy – Kodeks spółek handlowych oraz niektórych innych ustaw');
  });

  it('dopasowuje nazwę dokładnie: Kodeks karny ≠ Kodeks karny wykonawczy ≠ Kodeks karny skarbowy', () => {
    expect(matchTarget('Kodeks karny', ACTS)).toEqual({ slug: 'kk', indirect: false });
    expect(matchTarget('Kodeks karny wykonawczy', ACTS)).toEqual({ slug: 'kkw', indirect: false });
    expect(matchTarget('Kodeks karny skarbowy', ACTS)).toBeNull();
    expect(matchTarget('o prawach konsumenta', ACTS)).toEqual({ slug: 'prawa-konsumenta', indirect: false });
    expect(matchTarget('o zmianie ustawy – Kodeks spółek handlowych oraz niektórych innych ustaw', ACTS)).toEqual({ slug: 'ksh', indirect: true });
  });

  it('pomija treść w cudzysłowach (nowe brzmienie), żeby nie liczyć cytowanych tam artykułów', () => {
    expect(stripQuoted('w art. 1 wyrazy „art. 5” zastępuje się wyrazami „art. 6”')).toBe('w art. 1 wyrazy „…” zastępuje się wyrazami „…”');
  });

  it('wyciąga zmieniane artykuły; indeks górny rzutuje na artykuł bazowy i oznacza', () => {
    const [a1] = splitTopArticles(SAMPLE);
    expect(touchedArticles(a1.text)).toEqual([
      { base: 238, suffix: '', sup: null, raw: 'art. 238' },
      { base: 243, suffix: '', sup: null, raw: 'art. 243' },
      { base: 300, suffix: '', sup: '95', raw: 'art. 300[95]' }
    ]);
  });

  it('obsługuje sufiksy literowe, zakresy i „po art.”', () => {
    expect(touchedArticles('w art. 43la ust. 2 otrzymuje brzmienie; uchyla się art. 14–16; po art. 212 dodaje się art. 212a').map((t) => `${t.base}${t.suffix}`)).toEqual(['43la', '14', '15', '16', '212', '212a']);
  });

  it('nie wyciąga artykułów z nagłówka „Dz. U.” ani z odesłań w przepisach przejściowych (artykuł bez „W ustawie”)', () => {
    const [, , a3] = splitTopArticles(SAMPLE);
    expect(targetName(a3.text)).toBeNull();
  });

  it('indeks górny bez nawiasów: nieistniejący numer rzutuje na najdłuższy istniejący prefiks (oznaczony jako wywnioskowany)', () => {
    const bases = new Set([1, 17, 47, 300, 328, 421, 477]);
    expect(resolveBase({ base: 4778, suffix: '', sup: null }, bases)).toEqual({ base: 477, suffix: '', sup: '8', inferred: true });
    expect(resolveBase({ base: 30032, suffix: '', sup: null }, bases)).toEqual({ base: 300, suffix: '', sup: '32', inferred: true });
    expect(resolveBase({ base: 17, suffix: '', sup: null }, bases)).toEqual({ base: 17, suffix: '', sup: null, inferred: false });
    expect(resolveBase({ base: 300, suffix: '', sup: '95' }, bases)).toEqual({ base: 300, suffix: '', sup: '95', inferred: false });
    expect(resolveBase({ base: 9999, suffix: '', sup: null }, bases)).toEqual({ base: 9999, suffix: '', sup: null, inferred: false });
  });

  it('zwraca dosłowną linię polecenia zmiany dla artykułu (do ręcznej oceny)', () => {
    const [a1] = splitTopArticles(SAMPLE);
    expect(instructionLine(a1.text, 'art. 243')).toBe('2) w art. 243 w § 2 zdanie pierwsze otrzymuje brzmienie:');
    expect(instructionLine(a1.text, 'art. 300[95]')).toBe('3) w art. 300[95] § 2 otrzymuje brzmienie:');
  });
});
