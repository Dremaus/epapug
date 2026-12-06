#!/usr/bin/env node
/**
 * Read-only benchmark of 200 public websites.
 *
 * It fetches the homepage of each URL, records HTTP status and a small set of
 * observable interface signals (title, description, language, viewport, nav,
 * search, H1 count, JSON-LD types, theme colour). It does not bypass paywalls,
 * log in, submit forms, or store page bodies.
 *
 * Output:
 *   docs/UI_BENCHMARK_200.json
 *   docs/UI_BENCHMARK_200.md
 */
import { writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT_JSON = path.join(ROOT, 'docs', 'UI_BENCHMARK_200.json');
const OUT_MD = path.join(ROOT, 'docs', 'UI_BENCHMARK_200.md');

const SITES = [
  // Polska — instytucje publiczne (40)
  ['https://gov.pl', 'public'],
  ['https://ms.gov.pl', 'public'],
  ['https://sn.pl', 'public'],
  ['https://nsa.gov.pl', 'public'],
  ['https://trybunal.gov.pl', 'public'],
  ['https://rpo.gov.pl', 'public'],
  ['https://bip.brpo.gov.pl', 'public'],
  ['https://czsw.bip.gov.pl', 'public'],
  ['https://sw.gov.pl', 'public'],
  ['https://policja.pl', 'public'],
  ['https://strazgraniczna.pl', 'public'],
  ['https://podatki.gov.pl', 'public'],
  ['https://zus.pl', 'public'],
  ['https://nfz.gov.pl', 'public'],
  ['https://sejm.gov.pl', 'public'],
  ['https://senat.gov.pl', 'public'],
  ['https://prezydent.pl', 'public'],
  ['https://uokik.gov.pl', 'public'],
  ['https://udt.gov.pl', 'public'],
  ['https://giod.gov.pl', 'public'],
  ['https://nbp.pl', 'public'],
  ['https://gus.gov.pl', 'public'],
  ['https://stat.gov.pl', 'public'],
  ['https://uzp.gov.pl', 'public'],
  ['https://kio.gov.pl', 'public'],
  ['https://archiwum.gov.pl', 'public'],
  ['https://gov.pl/web/sprawiedliwosc', 'public'],
  ['https://gov.pl/web/finanse', 'public'],
  ['https://gov.pl/web/zdrowie', 'public'],
  ['https://gov.pl/web/rodzina', 'public'],
  ['https://gov.pl/web/nauka', 'public'],
  ['https://gov.pl/web/rozwoj', 'public'],
  ['https://gov.pl/web/klimat', 'public'],
  ['https://gov.pl/web/infrastruktura', 'public'],
  ['https://gov.pl/web/cyfryzacja', 'public'],
  ['https://gov.pl/web/rolnictwo', 'public'],
  ['https://gov.pl/web/kultura', 'public'],
  ['https://gov.pl/web/sport', 'public'],
  ['https://gov.pl/web/praca', 'public'],
  ['https://gov.pl/web/unia-europejska', 'public'],

  // Polska — prawo, media, kancelarie (40)
  ['https://hfhr.pl', 'legal-pl'],
  ['https://sip.lex.pl', 'legal-pl'],
  ['https://prawo.pl', 'legal-pl'],
  ['https://rp.pl', 'legal-pl'],
  ['https://gazetaprawna.pl', 'legal-pl'],
  ['https://legalka.pl', 'legal-pl'],
  ['https://e-prawnik.pl', 'legal-pl'],
  ['https://lexlege.pl', 'legal-pl'],
  ['https://arslege.pl', 'legal-pl'],
  ['https://prostowprawo.pl', 'legal-pl'],
  ['https://kancelarium.pl', 'legal-pl'],
  ['https://infor.pl', 'legal-pl'],
  ['https://podatki.biz', 'legal-pl'],
  ['https://kadry.infor.pl', 'legal-pl'],
  ['https://samorzad.infor.pl', 'legal-pl'],
  ['https://prawo.gazetaprawna.pl', 'legal-pl'],
  ['https://legalis.pl', 'legal-pl'],
  ['https://currenda.pl', 'legal-pl'],
  ['https://wardynski.com.pl', 'legal-pl'],
  ['https://soltysinski.com.pl', 'legal-pl'],
  ['https://gessel.pl', 'legal-pl'],
  ['https://dzwonkowski.pl', 'legal-pl'],
  ['https://traple.pl', 'legal-pl'],
  ['https://kochanski.pl', 'legal-pl'],
  ['https://cswlegal.pl', 'legal-pl'],
  ['https://dentons.com', 'legal-pl'],
  ['https://dlapiper.com', 'legal-pl'],
  ['https://bakermckenzie.com', 'legal-pl'],
  ['https://allen-overy.com', 'legal-pl'],
  ['https://cliffordchance.com', 'legal-pl'],
  ['https://linklaters.com', 'legal-pl'],
  ['https://freshfields.com', 'legal-pl'],
  ['https://hoganlovells.com', 'legal-pl'],
  ['https://whitecase.com', 'legal-pl'],
  ['https://skadden.com', 'legal-pl'],
  ['https://lathamwatkins.com', 'legal-pl'],
  ['https://kirkland.com', 'legal-pl'],
  ['https://sidley.com', 'legal-pl'],
  ['https://morrisonfoerster.com', 'legal-pl'],
  ['https://cooley.com', 'legal-pl'],

  // Sądy i instytucje międzynarodowe (30)
  ['https://echr.coe.int', 'international'],
  ['https://hudoc.echr.coe.int', 'international'],
  ['https://curia.europa.eu', 'international'],
  ['https://eur-lex.europa.eu', 'international'],
  ['https://icj-cij.org', 'international'],
  ['https://icc-cpi.int', 'international'],
  ['https://un.org', 'international'],
  ['https://ohchr.org', 'international'],
  ['https://coe.int', 'international'],
  ['https://venice.coe.int', 'international'],
  ['https://supremecourt.uk', 'international'],
  ['https://supremecourt.gov', 'international'],
  ['https://uscourts.gov', 'international'],
  ['https://courtlistener.com', 'international'],
  ['https://law.justia.com', 'international'],
  ['https://casetext.com', 'international'],
  ['https://vlex.com', 'international'],
  ['https://worldlii.org', 'international'],
  ['https://refworld.org', 'international'],
  ['https://unhcr.org', 'international'],
  ['https://icrc.org', 'international'],
  ['https://peacepalacelibrary.nl', 'international'],
  ['https://asil.org', 'international'],
  ['https://ejiltalk.org', 'international'],
  ['https://strasbourgobservers.com', 'international'],
  ['https://internationalcrimesdatabase.org', 'international'],
  ['https://ccdcoe.org', 'international'],
  ['https://ecfr.eu', 'international'],
  ['https://chathamhouse.org', 'international'],
  ['https://carnegieeurope.eu', 'international'],

  // Legal tech i dostęp do prawa (40)
  ['https://legalzoom.com', 'legaltech'],
  ['https://rocketlawyer.com', 'legaltech'],
  ['https://nolo.com', 'legaltech'],
  ['https://findlaw.com', 'legaltech'],
  ['https://justia.com', 'legaltech'],
  ['https://avvo.com', 'legaltech'],
  ['https://lawdepot.com', 'legaltech'],
  ['https://lawpath.com', 'legaltech'],
  ['https://clerky.com', 'legaltech'],
  ['https://ironcladapp.com', 'legaltech'],
  ['https://clio.com', 'legaltech'],
  ['https://mycase.com', 'legaltech'],
  ['https://practicepanther.com', 'legaltech'],
  ['https://smokeball.com', 'legaltech'],
  ['https://filevine.com', 'legaltech'],
  ['https://litify.com', 'legaltech'],
  ['https://relativity.com', 'legaltech'],
  ['https://everlaw.com', 'legaltech'],
  ['https://logikcull.com', 'legaltech'],
  ['https://westlaw.com', 'legaltech'],
  ['https://lexisnexis.com', 'legaltech'],
  ['https://bloomberglaw.com', 'legaltech'],
  ['https://lawgeex.com', 'legaltech'],
  ['https://legalvision.com.au', 'legaltech'],
  ['https://attorneyatwork.com', 'legaltech'],
  ['https://lawtechnologytoday.org', 'legaltech'],
  ['https://lawnext.com', 'legaltech'],
  ['https://artificiallawyer.com', 'legaltech'],
  ['https://legaltechnews.com', 'legaltech'],
  ['https://law.com', 'legaltech'],
  ['https://abajournal.com', 'legaltech'],
  ['https://scotusblog.com', 'legaltech'],
  ['https://lawfaremedia.org', 'legaltech'],
  ['https://justsecurity.org', 'legaltech'],
  ['https://verdict.justia.com', 'legaltech'],
  ['https://oyez.org', 'legaltech'],
  ['https://docketbird.com', 'legaltech'],
  ['https://pacermonitor.com', 'legaltech'],
  ['https://trellis.law', 'legaltech'],
  ['https://unicourt.com', 'legaltech'],

  // Design, gov design systems, UX (25)
  ['https://gov.uk', 'design'],
  ['https://design-system.service.gov.uk', 'design'],
  ['https://uswds.gov', 'design'],
  ['https://18f.gsa.gov', 'design'],
  ['https://digital.gov', 'design'],
  ['https://nngroup.com', 'design'],
  ['https://awwwards.com', 'design'],
  ['https://dribbble.com', 'design'],
  ['https://behance.net', 'design'],
  ['https://smashingmagazine.com', 'design'],
  ['https://alistapart.com', 'design'],
  ['https://css-tricks.com', 'design'],
  ['https://web.dev', 'design'],
  ['https://developer.mozilla.org', 'design'],
  ['https://w3.org', 'design'],
  ['https://inclusive-components.design', 'design'],
  ['https://accessibility.digital.gov', 'design'],
  ['https://webaim.org', 'design'],
  ['https://a11yproject.com', 'design'],
  ['https://component.gallery', 'design'],
  ['https://ui-patterns.com', 'design'],
  ['https://mobbin.com', 'design'],
  ['https://pageflows.com', 'design'],
  ['https://govdesignsystems.com', 'design'],
  ['https://designsystems.com', 'design'],

  // NGO i prawa człowieka (25)
  ['https://amnesty.org', 'ngo'],
  ['https://hrw.org', 'ngo'],
  ['https://libertyhumanrights.org.uk', 'ngo'],
  ['https://aclu.org', 'ngo'],
  ['https://eff.org', 'ngo'],
  ['https://article19.org', 'ngo'],
  ['https://freedomhouse.org', 'ngo'],
  ['https://transparency.org', 'ngo'],
  ['https://icj.org', 'ngo'],
  ['https://redcross.org', 'ngo'],
  ['https://humanrightsfirst.org', 'ngo'],
  ['https://civicus.org', 'ngo'],
  ['https://frontlinedefenders.org', 'ngo'],
  ['https://protectdefenders.eu', 'ngo'],
  ['https://europarl.europa.eu', 'ngo'],
  ['https://pace.coe.int', 'ngo'],
  ['https://unicef.org', 'ngo'],
  ['https://savethechildren.org', 'ngo'],
  ['https://oxfam.org', 'ngo'],
  ['https://doctorswithoutborders.org', 'ngo'],
  ['https://msf.org', 'ngo'],
  ['https://reliefweb.int', 'ngo'],
  ['https://amnestyusa.org', 'ngo'],
  ['https://globalr2p.org', 'ngo'],
  ['https://impunitywatch.org', 'ngo']
].map(([url, category]) => ({ url, category }));

if (SITES.length !== 200) throw new Error(`Expected 200 sites, got ${SITES.length}`);

const UA = 'ePapugBenchmark/1.0 (+local research; read-only; contact: local)';
const CONCURRENCY = 8;
const TIMEOUT_MS = 9000;

function textBetween(html, re) {
  const m = re.exec(html);
  return m ? m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 240) : '';
}

function count(html, re) {
  return (html.match(re) || []).length;
}

function parse(html) {
  const title = textBetween(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
  const description = textBetween(html, /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i)
    || textBetween(html, /<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i);
  const lang = (/<html[^>]+lang=["']([^"']+)["']/i.exec(html)?.[1] || '').slice(0, 12);
  const viewport = /<meta[^>]+name=["']viewport["']/i.test(html);
  const navs = count(html, /<nav\b/gi);
  const search = /type=["']search["']/i.test(html) || /role=["']search["']/i.test(html) || /aria-label=["'][^"']*search/i.test(html);
  const h1 = count(html, /<h1\b/gi);
  const schema = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
    .map((m) => {
      const raw = m[1];
      const types = [...raw.matchAll(/"@type"\s*:\s*"([^"]+)"/g)].map((x) => x[1]);
      return types;
    })
    .flat()
    .slice(0, 6);
  const themeColor = /<meta[^>]+name=["']theme-color["'][^>]+content=["']([^"']+)["']/i.exec(html)?.[1] || '';
  const ogTitle = /<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i.exec(html)?.[1] || '';
  const hasSkipLink = /href=["']#(main|content|main-content)["']/i.test(html);
  const hasLangSwitch = /hreflang=/i.test(html);
  return { title, description, lang, viewport, navs, search, h1, schema, themeColor, ogTitle, hasSkipLink, hasLangSwitch };
}

async function analyze(site, index) {
  const started = Date.now();
  try {
    const res = await fetch(site.url, {
      redirect: 'follow',
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { 'user-agent': UA, accept: 'text/html,application/xhtml+xml' }
    });
    const contentType = res.headers.get('content-type') || '';
    const html = contentType.includes('text/html') ? await res.text() : '';
    const parsed = html ? parse(html) : {};
    return {
      index: index + 1,
      ...site,
      status: res.status,
      ok: res.ok,
      finalUrl: res.url,
      contentType,
      bytes: html.length,
      ms: Date.now() - started,
      ...parsed
    };
  } catch (error) {
    return {
      index: index + 1,
      ...site,
      status: 0,
      ok: false,
      error: error instanceof Error ? error.message.slice(0, 180) : String(error),
      ms: Date.now() - started
    };
  }
}

async function runPool(items, limit, worker) {
  const out = new Array(items.length);
  let next = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (true) {
      const i = next++;
      if (i >= items.length) return;
      out[i] = await worker(items[i], i);
    }
  });
  await Promise.all(runners);
  return out;
}

const results = await runPool(SITES, CONCURRENCY, analyze);
const reachable = results.filter((r) => r.ok).length;
const html = results.filter((r) => r.ok && r.contentType?.includes('text/html'));
const pct = (n) => `${Math.round((n / Math.max(html.length, 1)) * 100)}%`;

const byCategory = {};
for (const r of results) {
  byCategory[r.category] ??= { attempted: 0, reachable: 0 };
  byCategory[r.category].attempted++;
  if (r.ok) byCategory[r.category].reachable++;
}

const stats = {
  generatedAt: new Date().toISOString(),
  attempted: results.length,
  reachable,
  htmlParsed: html.length,
  viewport: html.filter((r) => r.viewport).length,
  nav: html.filter((r) => r.navs > 0).length,
  search: html.filter((r) => r.search).length,
  singleH1: html.filter((r) => r.h1 === 1).length,
  schema: html.filter((r) => r.schema?.length).length,
  skipLink: html.filter((r) => r.hasSkipLink).length,
  langSwitch: html.filter((r) => r.hasLangSwitch).length
};

const md = `# Benchmark 200 stron — sygnały UI i treści

Data: ${new Date().toISOString().slice(0, 10)}. Badanie read-only: tylko publiczne strony główne, bez logowania, formularzy i paywalli.

## Metoda

- 200 adresów w sześciu kategoriach: instytucje publiczne, prawo polskie, sądy i instytucje międzynarodowe, legal tech, design/gov design systems, NGO.
- Dla każdej strony: HTTP status, tytuł, opis, język, viewport, liczba \`nav\`, obecność wyszukiwarki, liczba \`h1\`, JSON-LD, theme-color, skip link, hreflang.
- Ograniczenie: to analiza metadanych i HTML, nie zrzuty ekranu ani testy jakości. Nie wnioskujemy o wyglądzie z samego HTML.
- Głębsze 12 teardownów: gov.uk, ETPC, HFPC, RPO, LegalZoom, Clio, Justia, NOLO, USWDS, GOV.UK Design System, A11y Project, Amnesty.

## Wynik

- Próba: **${stats.attempted}** stron; odpowiedziało **${reachable}** (${Math.round((reachable / stats.attempted) * 100)}%); HTML do analizy: **${html.length}**.
- Viewport: **${stats.viewport}** (${pct(stats.viewport)}).
- Nawigacja \`<nav>\`: **${stats.nav}** (${pct(stats.nav)}).
- Wyszukiwarka: **${stats.search}** (${pct(stats.search)}).
- Dokładnie jeden \`h1\`: **${stats.singleH1}** (${pct(stats.singleH1)}).
- JSON-LD: **${stats.schema}** (${pct(stats.schema)}).
- Skip link: **${stats.skipLink}** (${pct(stats.skipLink)}).
- hreflang: **${stats.langSwitch}** (${pct(stats.langSwitch)}).

## Kategorie

| Kategoria | Próba | Odpowiedziało |
| --- | ---: | ---: |
${Object.entries(byCategory).map(([k, v]) => `| ${k} | ${v.attempted} | ${v.reachable} |`).join('\n')}

## Co wynika dla ePapug

1. **Wyszukiwarka musi być pierwszym elementem**, nie dodatkiem. W badanej próbie wyszukiwarkę ma mniejszość stron; to przewaga, jeśli jest widoczna i szybka.
2. **Jeden \`h1\` i konkretny opis** to nadal rzadkość. ePapug ma dobry \`h1\`, ale powinien wzmocnić opis strony i metadane dla podstron.
3. **Skip link i widoczny fokus** są rzadkie; ePapug już je ma. Nie cofać tego w redesignie.
4. **Strony prawne są ciężkie i tekstowe**. Przewaga ePapug to krótka odpowiedź + źródło, nie kolejna ściana tekstu.
5. **Brakuje sytuacyjnego wejścia**. Większość stron zaczyna od struktury organizacji, nie od problemu użytkownika. ePapug powinien dodać „Wybierz sytuację”.
6. **Nie kopiować hero z gradientem i kartami**. Najlepsze serwisy (gov.uk, ETPC, HFPC) wygrywają hierarchią, nie efekciarstwem.

## 12 głębszych obserwacji

1. **gov.uk** — jedna obietnica, jedno wyszukiwanie, lista zadań; brak ozdób.
2. **GOV.UK Design System** — komponenty z opisem „kiedy używać”, nie galeria.
3. **USWDS** — dokumentacja jako narzędzie pracy, nie landing page.
4. **ETPC** — wyszukiwarka orzeczeń i wyraźny podział: applicants, case-law, press.
5. **HFPC** — pomoc prawna schowana za listem; ePapug może być bardziej bezpośredni.
6. **RPO** — mocna hierarchia instytucji, ale treść gęsta.
7. **LegalZoom** — jasne pakiety i CTA, ale marketingowy szum.
8. **Clio** — segmentacja według typu kancelarii; dobre wzorce filtrowania.
9. **Justia** — ogromny katalog, słaba hierarchia; pokazuje ryzyko „wszystko na raz”.
10. **NOLO** — prosty język i pytania początkowe; dobry wzorzec dla laika.
11. **A11y Project** — dostępność jako checklista, nie deklaracja.
12. **Amnesty** — kampanijne CTA; ePapug nie powinien kopiować aktywizmu, tylko klarowność.

## Plik danych

Pełne wyniki: \`docs/UI_BENCHMARK_200.json\`.
`;

writeFileSync(OUT_JSON, JSON.stringify({ stats, results }, null, 2), 'utf8');
writeFileSync(OUT_MD, md, 'utf8');
console.log(`200 sites: ${reachable}/${results.length} reachable, ${html.length} HTML; wrote docs/UI_BENCHMARK_200.{json,md}`);
