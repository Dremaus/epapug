/**
 * Parser ustaw zmieniających (tekst z `pdftotext -enc UTF-8 -raw`). Deterministyczny, bez LLM.
 *
 * Ustawa zmieniająca ma artykuły typu:
 *   „Art. 1. W ustawie z dnia 15 września 2000 r. – Kodeks spółek handlowych (Dz. U. …) wprowadza się następujące zmiany:
 *    1) w art. 238 § 1 otrzymuje brzmienie: „…nowe brzmienie…”;”
 * Wynik parsera to WSKAZÓWKA dla człowieka („te artykuły mogą być zmienione”), nie ustalenie prawa.
 */

/** Artykuły najwyższego poziomu: „Art. N.” na początku linii (nowe brzmienia w cudzysłowie zaczynają się od „). */
export function splitTopArticles(text) {
  const re = /^Art\.\s+(\d+[a-z]*)\.\s/gm;
  const starts = [];
  for (const m of text.matchAll(re)) starts.push({ number: m[1], index: m.index });
  return starts.map((s, i) => ({ number: s.number, text: text.slice(s.index, i + 1 < starts.length ? starts[i + 1].index : text.length) }));
}

const squash = (s) => s.replace(/\s+/g, ' ').trim();

/** Nazwa ustawy zmienianej z pierwszego zdania artykułu albo null, gdy artykuł niczego nie zmienia. */
export function targetName(articleText) {
  const m = /^Art\.\s+\d+[a-z]*\.\s+(?:\d+\.\s+)?W ustawie z dnia \d{1,2}\s+\S+\s+\d{4}\s*r\.\s*([\s\S]+?)\s*\(Dz\.\s*U\./.exec(articleText);
  if (!m) return null;
  return squash(m[1]).replace(/^[–-]\s*/, '').replace(/\s-\s/g, ' – ');
}

const norm = (s) => squash(s.toLowerCase().replace(/\s[-–]\s/g, ' – ').replace(/^[-–]\s*/, ''));

/**
 * Dopasowanie dokładne (najdłuższy tytuł wygrywa): „Kodeks karny” ≠ „Kodeks karny wykonawczy” ≠ „Kodeks karny skarbowy”.
 * „o zmianie ustawy – X oraz …” to zmiana pośrednia (zmienia ustawę zmieniającą X).
 */
export function matchTarget(name, acts) {
  if (!name) return null;
  const n = norm(name);
  const sorted = [...acts].sort((a, b) => b.title.length - a.title.length);
  for (const act of sorted) {
    const t = norm(act.title);
    if (n === t) return { slug: act.slug, indirect: false };
  }
  const prefix = 'o zmianie ustawy – ';
  if (n.startsWith(prefix)) {
    const rest = n.slice(prefix.length);
    for (const act of sorted) {
      const t = norm(act.title);
      if (!rest.startsWith(t)) continue;
      const tail = rest.slice(t.length);
      if (tail === '' || /^\s+(oraz|i)\s/.test(tail)) return { slug: act.slug, indirect: true };
    }
  }
  return null;
}

/** Usuwa treść w cudzysłowach „…” (nowe brzmienia, cytowane wyrazy), zostawiając znacznik „…”. */
export function stripQuoted(text) {
  return text.replace(/„[^”]*”/g, '„…”');
}

/** Artykuły wskazane w poleceniach zmian (bez nowych brzmień i bez nawiasu „(Dz. U. …)”). */
export function touchedArticles(articleText) {
  const t = stripQuoted(articleText).replace(/\(Dz\.\s*U\.[^)]*\)/g, ' ').replace(/^Art\.\s+\d+[a-z]*\.\s/, ' ');
  const re = /art\.\s*(\d+)(?:\[(\d+)\])?([a-z]{0,3})(?![a-z\d[])(?:\s*[–-]\s*(\d+)(?:\[(\d+)\])?([a-z]{0,3})(?![a-z\d[]))?/g;
  const out = [];
  const seen = new Set();
  const push = (base, suffix, sup, raw) => {
    const key = `${base}|${suffix}|${sup ?? ''}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push({ base, suffix, sup, raw });
  };
  for (const m of t.matchAll(re)) {
    const [, b1, s1, x1, b2, s2, x2] = m;
    if (b2 && !s1 && !x1 && !s2 && !x2 && Number(b2) > Number(b1) && Number(b2) - Number(b1) <= 50) {
      for (let b = Number(b1); b <= Number(b2); b += 1) push(b, '', null, m[0]);
      continue;
    }
    push(Number(b1), x1 ?? '', s1 ?? null, `art. ${b1}${s1 ? `[${s1}]` : ''}${x1 ?? ''}`);
    if (b2) push(Number(b2), x2 ?? '', s2 ?? null, `art. ${b2}${s2 ? `[${s2}]` : ''}${x2 ?? ''}`);
  }
  return out;
}

/**
 * Indeks górny bez nawiasów (np. „art. 4778” = art. 477⁸): gdy numeru nie ma w akcie, rzutuj na najdłuższy
 * istniejący prefiks i oznacz jako wywnioskowany. Numery istniejące zostają bez zmian (nie da się ich rozstrzygnąć).
 */
export function resolveBase(t, existingBases) {
  if (t.sup || existingBases.has(t.base) || t.suffix) return { base: t.base, suffix: t.suffix, sup: t.sup, inferred: false };
  const digits = String(t.base);
  for (let k = digits.length - 1; k >= 1; k -= 1) {
    const prefix = Number(digits.slice(0, k));
    if (existingBases.has(prefix)) return { base: prefix, suffix: '', sup: digits.slice(k), inferred: true };
  }
  return { base: t.base, suffix: t.suffix, sup: t.sup, inferred: false };
}

/**
 * Dosłowna linia polecenia zmiany, w której pada dany artykuł. Cytaty (także wielolinijkowe) są usuwane z całego
 * tekstu przed podziałem na linie, więc linia nowego brzmienia nigdy nie zostanie wzięta za polecenie.
 */
export function instructionLine(articleText, raw) {
  const esc = raw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`${esc}(?![\\d\\[a-z])`);
  for (const line of stripQuoted(articleText).split(/\r?\n/)) {
    const l = line.trim();
    if (l && re.test(l)) return l;
  }
  return null;
}
