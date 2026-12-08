/**
 * Czyste funkcje tekstowe dla ingestu korpusu.
 * Bez importów z CLI, bez sieci — dzięki temu test nie uruchamia `main()`.
 */

const NAMED = {
  nbsp: ' ',
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  oacute: 'ó',
  lstrok: 'ł',
  sacute: 'ś',
  zacute: 'ź',
  zdot: 'ż',
  cacute: 'ć',
  nacute: 'ń',
  eogon: 'ę',
  aogon: 'ą',
  Oacute: 'Ó',
  Lstrok: 'Ł',
  Sacute: 'Ś',
  Zacute: 'Ź',
  Zdot: 'Ż',
  Cacute: 'Ć',
  Nacute: 'Ń',
  Eogon: 'Ę',
  Aogon: 'Ą'
};

/** Jednoprzebiegowe dekodowanie encji; `&amp;lt;` zostaje `&lt;`, nie `<`. */
export function decodeEntities(input) {
  return String(input ?? '').replace(/&(#x[0-9a-f]+|#\d+|[a-zA-Z]+);/gi, (match, code) => {
    if (code[0] === '#') {
      const hex = code[1].toLowerCase() === 'x';
      const cp = hex ? Number.parseInt(code.slice(2), 16) : Number.parseInt(code.slice(1), 10);
      if (!Number.isFinite(cp) || cp < 1 || cp > 0x10ffff) return match;
      try {
        return String.fromCodePoint(cp);
      } catch {
        return match;
      }
    }
    return NAMED[code] ?? NAMED[code.toLowerCase()] ?? match;
  });
}

/**
 * Bezpieczne wycinanie tagów bez regexu.
 * - `>` w atrybucie nie kończy tagu, jeśli jest w cudzysłowie.
 * - komentarz bez `-->` nie ucina reszty tekstu.
 * - `<` bez zamykającego `>` zostaje jako tekst, zamiast cicho gubić ogon.
 */
export function stripTags(input) {
  const s = String(input ?? '');
  let out = '';
  let inTag = false;
  let quote = '';
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inTag) {
      if (quote) {
        if (ch === quote) quote = '';
        continue;
      }
      if (ch === '"' || ch === "'") {
        quote = ch;
        continue;
      }
      if (ch === '>') {
        inTag = false;
        out += ' ';
      }
      continue;
    }
    if (ch === '<') {
      if (s.startsWith('<!--', i)) {
        const end = s.indexOf('-->', i + 4);
        if (end === -1) {
          out += '<!--';
          i += 3;
          continue;
        }
        i = end + 2;
        continue;
      }
      if (s.indexOf('>', i + 1) === -1) {
        out += s.slice(i);
        break;
      }
      inTag = true;
      continue;
    }
    out += ch;
  }
  return out;
}
