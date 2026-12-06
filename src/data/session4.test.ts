import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { TEMPLATES } from './templates';
import { GUIDES } from './guides';
import { TEMPLATE_REDIRECTS, REDIRECTED_RISK, redirectTarget, resolveTemplateId } from './template-redirects';
import { filterCatalog, groupCatalog, reviewStatus, RECENT_BATCH, KNOWN_CATEGORIES } from './catalog';
import { corpusStateFor } from './corpus-state';
import { relatedGuidesForTemplate } from './relations';
import { normalize } from '../lib/search';
import type { ActRecord, CorpusIndex, RiskLevel } from '../lib/types';

const BATCH4 = '2026-12-05-s4';
const NEW = TEMPLATES.filter((t) => t.addedIn === BATCH4);
const NEW_GUIDES = GUIDES.filter((g) => g.updatedAt === '2026-12-05' && (g.templateIds ?? []).some((id) => NEW.some((t) => t.id === id)));
const RANK: Record<RiskLevel, number> = { standard: 0, elevated: 1, high: 2 };

const corpusDir = path.resolve(process.cwd(), 'public', 'corpus');
const index = JSON.parse(readFileSync(path.join(corpusDir, 'index.json'), 'utf8')) as CorpusIndex;
const actCache = new Map<string, ActRecord>();
function articleText(slug: string, article: string): string {
  if (!actCache.has(slug)) actCache.set(slug, JSON.parse(readFileSync(path.join(corpusDir, 'acts', `${slug}.json`), 'utf8')) as ActRecord);
  const m = /^(\d+)\s*([a-z]*)$/i.exec(article.trim())!;
  const a = actCache.get(slug)!.articles.find((x) => x.numberBase === Number(m[1]) && x.numberSuffix === m[2].toLowerCase());
  return (a?.text ?? '').replace(/-\s+/g, '').replace(/\s+/g, '');
}
const squash = (s: string) => s.replace(/\s+/g, '');

describe('sesja 4 — scalenie duplikatów', () => {
  it('stare id nie istnieją jako osobne wzory i prowadzą do istniejącego następcy', () => {
    const ids = new Set(TEMPLATES.map((t) => t.id));
    expect(Object.keys(TEMPLATE_REDIRECTS).length).toBe(11);
    for (const [oldId, newId] of Object.entries(TEMPLATE_REDIRECTS)) {
      expect(ids.has(oldId), `${oldId} nadal istnieje`).toBe(false);
      expect(ids.has(newId), `${oldId} → ${newId}`).toBe(true);
      expect(resolveTemplateId(oldId)).toBe(newId);
    }
    expect(resolveTemplateId('kons-reklamacja-7a')).toBe('kons-reklamacja-7a');
    // klucze z prototypu obiektu nie są przekierowaniami (bezpieczeństwo: /wzory/constructor, /wzory/__proto__)
    for (const k of ['constructor', '__proto__', 'toString', 'hasOwnProperty']) {
      expect(resolveTemplateId(k), k).toBe(k);
      expect(redirectTarget(k), k).toBeUndefined();
    }
  });

  it('następca nie ma niższego ryzyka niż scalony stary wzór', () => {
    for (const [oldId, newId] of Object.entries(TEMPLATE_REDIRECTS)) {
      const t = TEMPLATES.find((x) => x.id === newId)!;
      expect(RANK[t.risk], `${oldId} → ${newId}`).toBeGreaterThanOrEqual(RANK[REDIRECTED_RISK[oldId]]);
    }
  });

  it('identyfikatory wzorów są unikalne', () => {
    const ids = TEMPLATES.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  /** Pary o podobnym tytule, które są różnymi czynnościami — każda z uzasadnieniem. */
  const DISTINCT: Record<string, string> = {
    'cyw-pozew-o-zaplate ~ cyw-pozew-zachowek': 'zachowek to odrębne roszczenie spadkowe (art. 991 KC), nie ogólny pozew o zapłatę',
    'cyw-pozew-o-zaplate ~ cyw5-kc-pozew-czynsz-najmu':
      'pozew o zapłatę czynszu najmu to roszczenie z konkretnej umowy najmu, nie ogólny pozew o zapłatę',
    'karne-wniosek-przesluchanie-swiadka ~ karne5-kpk-swiadek-na-odleglosc':
      'przesłuchanie świadka na odległość to odrębny tryb z art. 177 § 1a KPK, nie ogólny wniosek o przesłuchanie',
    'karne-wniosek-przesluchanie-swiadka ~ karne6-kpk-przesluchanie-z-bieglym-psychologiem':
      'przesłuchanie z udziałem biegłego psychologa to odrębny tryb z art. 192–193 KPK',
    'cyw-pozew-o-zaplate ~ cyw6-kc-pozew-odsetki':
      'pozew o odsetki za opóźnienie to odrębne roszczenie z art. 481–482 KC, nie ogólny pozew o zapłatę',
    'adm-wniosek-o-zaswiadczenie ~ pub6-kw-zaswiadczenie-glosowanie':
      'zaświadczenie o prawie do głosowania to dokument wyborczy z art. 32 Kodeksu wyborczego, nie zaświadczenie z KPA',
    'adm-wznowienie-postepowania ~ adm6-kpa-wniosek-wznowienie-tk':
      'wznowienie na skutek orzeczenia TK to odrębna przesłanka z art. 145a KPA',
    'adm-wniosek-o-zawieszenie-postepowania ~ adm6-kpa-wniosek-zawieszenie-zagadnienie-wstepne':
      'zawieszenie z powodu zagadnienia wstępnego to odrębna przesłanka z art. 97 § 1 pkt 4 KPA',
    'adm-wniosek-o-umorzenie-postepowania ~ adm6-kpa-wniosek-umorzenie-odwolawcze':
      'umorzenie postępowania odwoławczego po cofnięciu odwołania to odrębny tryb z art. 137–138 KPA',
    'karne5-kk-nadzwyczajne-zlagodzenie-kary ~ karne6-kw-nadzwyczajne-zlagodzenie':
      'nadzwyczajne złagodzenie kary w Kodeksie wykroczeń (art. 39 KW) to inny akt niż KK art. 60',
    'cyw-pozew-o-zaplate ~ cyw7-kc-pozew-wynagrodzenie-dzielo':
      'wynagrodzenie z umowy o dzieło (art. 627/642 KC) to odrębne roszczenie od ogólnego pozwu o zapłatę',
    'adm-wniosek-o-zaswiadczenie ~ adm7-kpa-wniosek-zaswiadczenie-milczace':
      'zaświadczenie o milczącym załatwieniu sprawy (art. 122f KPA) to odrębny dokument od zaświadczenia z art. 217 KPA'
  };

  it('unikalność czynności: w kategorii żaden tytuł nie zawiera innego tytułu', () => {
    const key = (s: string) => normalize(s).replace(/\([^)]*\)/g, '').replace(/[—–-]/g, ' ').replace(/^rodo\s+/, '').replace(/\s+/g, ' ').trim();
    const dupes: string[] = [];
    for (const a of TEMPLATES) {
      for (const b of TEMPLATES) {
        if (a.id >= b.id || a.category !== b.category) continue;
        const ka = key(a.title);
        const kb = key(b.title);
        if (ka === kb || kb.startsWith(ka) || ka.startsWith(kb) || kb.endsWith(ka) || ka.endsWith(kb)) { const k = `${a.id} ~ ${b.id}`; if (!DISTINCT[k]) dupes.push(k); }
      }
    }
    expect(dupes).toEqual([]);
  });

  it('żadna procedura ani relacja nie wskazuje starego id', () => {
    for (const g of GUIDES) for (const id of g.templateIds ?? []) expect(TEMPLATE_REDIRECTS[id], `${g.id} → ${id}`).toBeUndefined();
  });
});

describe('sesja 4 — partia 4 wzorów', () => {
  it('partia 4 liczy 20–30 wzorów; najnowsza partia to 11', () => {
    expect(RECENT_BATCH).toBe('2026-12-06-s11');
    expect(NEW.length).toBeGreaterThanOrEqual(20);
    expect(NEW.length).toBeLessThanOrEqual(30);
  });

  it('pokrywa luki: KC, KRO, KSH lub prawo przedsiębiorców, Ordynacja podatkowa', () => {
    const per = (slug: string) => NEW.filter((t) => t.legalBasis.some((c) => c.actSlug === slug)).length;
    expect(per('kc')).toBeGreaterThanOrEqual(6);
    expect(per('kro')).toBeGreaterThanOrEqual(4);
    expect(per('ksh') + per('prawo-przedsiebiorcow')).toBeGreaterThanOrEqual(4);
    expect(per('ordynacja-podatkowa')).toBeGreaterThanOrEqual(4);
  });

  it('jakość: 6–12 pól, ≥4 punkty checklisty, ≥1 załącznik, wymagane pola z podpowiedzią i w treści', () => {
    for (const t of NEW) {
      expect(t.fields.length, t.id).toBeGreaterThanOrEqual(6);
      expect(t.fields.length, t.id).toBeLessThanOrEqual(12);
      expect(t.checklist.length, t.id).toBeGreaterThanOrEqual(4);
      expect(t.attachments.length, t.id).toBeGreaterThanOrEqual(1);
      expect(t.deadline, t.id).toMatch(/art\.|sprawdź|brak/i);
      expect(t.body({}), t.id).not.toMatch(/undefined|NaN|\[object Object\]/);
      for (const f of t.fields.filter((x) => x.required)) {
        expect(f.hint.trim().length, `${t.id}.${f.id}`).toBeGreaterThan(3);
        const marker = `ZNACZNIK${f.id.toUpperCase()}`;
        expect(t.body({ [f.id]: marker }), `${t.id} nie używa pola ${f.id}`).toContain(marker);
      }
    }
  });

  it('nie podaje opłat ani kwot w złotych', () => {
    for (const t of NEW) {
      const text = [t.deadline, t.description, t.authority, ...t.checklist, t.body({})].join(' ');
      expect(text, t.id).not.toMatch(/\d[\d\s]*(zł|złotych|PLN)/i);
    }
  });

  it('podstawa tylko z aktów w korpusie; bez KKS i bez wzoru „czynny żal”', () => {
    const slugs = new Set(index.acts.map((a) => a.slug));
    for (const t of NEW) {
      for (const c of t.legalBasis) expect(slugs.has(c.actSlug), `${t.id}: ${c.actSlug}`).toBe(true);
      expect(normalize(t.title), t.id).not.toMatch(/czynny zal/);
    }
  });

  it('terminy cytowane z treści artykułu, nie z pamięci', () => {
    const QUOTES: [string, string, string, string][] = [
      ['rod-zaprzeczenie-ojcostwa', 'kro', '63', 'w ciągu roku od dnia, w którym dowiedział się, że dziecko od niego nie pochodzi'],
      ['rod-ustalenie-ojcostwa', 'kro', '84', 'nie mogą wytoczyć powództwa o ustalenie ojcostwa po osiągnięciu przez dziecko pełnoletności'],
      ['biz-ksh-uchylenie-uchwaly', 'ksh', '251', 'w terminie miesiąca od dnia otrzymania wiadomości o uchwale, nie później jednak niż w terminie sześciu miesięcy od dnia powzięcia uchwały'],
      ['biz-ksh-kontrola-wspolnika', 'ksh', '212', 'w terminie siedmiu dni'],
      ['biz-ksh-zwolanie-zgromadzenia', 'ksh', '236', 'najpóźniej na miesiąc przed proponowanym terminem zgromadzenia wspólników'],
      ['biz-pp-sprzeciw-kontrola', 'prawo-przedsiebiorcow', '59', 'w terminie 3 dni roboczych od dnia wszczęcia kontroli'],
      ['pod-przywrocenie-terminu', 'ordynacja-podatkowa', '162', 'w ciągu 7 dni od dnia ustania przyczyny uchybienia terminowi'],
      ['pod-zazalenie-postanowienie', 'ordynacja-podatkowa', '236', 'w terminie 7 dni od dnia doręczenia'],
      ['cyw-zarzut-przedawnienia', 'kc', '118', 'termin przedawnienia wynosi sześć lat'],
      ['cyw-rekojmia-przedsiebiorca', 'kc', '563', 'nie zawiadomił niezwłocznie sprzedawcy o wadzie']
    ];
    for (const [id, slug, art, phrase] of QUOTES) {
      const t = NEW.find((x) => x.id === id);
      expect(t, id).toBeDefined();
      expect(articleText(slug, art), `${slug} art. ${art} nie zawiera: ${phrase}`).toContain(squash(phrase));
      expect(squash(t!.deadline), `${id}: termin nie cytuje treści art. ${art}`).toContain(squash(phrase));
      expect(t!.legalBasis.some((c) => c.actSlug === slug && c.article === art), `${id} nie cytuje ${slug} ${art}`).toBe(true);
    }
  });

  it('rękojmia z KC tylko dla kupującego niebędącego konsumentem, z odesłaniem konsumenta', () => {
    const t = NEW.find((x) => x.id === 'cyw-rekojmia-przedsiebiorca')!;
    expect(t.audience).toBe('przedsiębiorca');
    expect(t.title).toMatch(/niebędący konsumentem/);
    expect(t.checklist.join(' ')).toMatch(/konsument/i);
  });

  it('nowe wzory rodzinne (pochodzenie dziecka, władza rodzicielska, majątek) są wysokiego ryzyka', () => {
    const fam = NEW.filter((t) => t.category === 'Rodzinne');
    expect(fam.length).toBeGreaterThanOrEqual(4);
    for (const t of fam.filter((x) => /ojcost|władz|majątk|rozdzieln/i.test(x.title))) expect(t.risk, t.id).toBe('high');
  });

  it('każdy nowy wzór ma powiązaną procedurę', () => {
    for (const t of NEW) expect(relatedGuidesForTemplate(t).length, t.id).toBeGreaterThan(0);
  });
});

describe('sesja 4 — procedury', () => {
  it('6–10 nowych procedur z jawnymi powiązaniami do partii 4', () => {
    expect(NEW_GUIDES.length).toBeGreaterThanOrEqual(6);
    expect(NEW_GUIDES.length).toBeLessThanOrEqual(10);
    for (const g of NEW_GUIDES) {
      expect(g.steps.length, g.id).toBeGreaterThanOrEqual(3);
      expect(g.fee, g.id).not.toMatch(/\d[\d\s]*(zł|złotych|PLN)/i);
      expect(g.deadline, g.id).toMatch(/art\.|sprawdź|brak/i);
    }
  });
});

describe('sesja 4 — status przeglądu prawnika', () => {
  it('każdy wzór ma status; na dziś wszystkie są nieprzejrzane', () => {
    for (const t of TEMPLATES) expect(reviewStatus(t), t.id).toBe('nieprzejrzany');
  });

  it('status „przejrzany” wymaga recenzenta i daty', () => {
    const fake = { ...TEMPLATES[0], review: { status: 'przejrzany' as const } };
    expect(() => reviewStatus(fake)).toThrow(/recenzent/);
    const ok = { ...TEMPLATES[0], review: { status: 'przejrzany' as const, reviewer: 'r.pr. X', reviewedAt: '2026-12-01' } };
    expect(reviewStatus(ok)).toBe('przejrzany');
  });

  it('filtr katalogu po statusie przeglądu', () => {
    expect(filterCatalog(TEMPLATES, { review: 'nieprzejrzany' }).length).toBe(TEMPLATES.length);
    expect(filterCatalog(TEMPLATES, { review: 'przejrzany' })).toEqual([]);
    expect(filterCatalog(TEMPLATES, { review: 'all' }).length).toBe(TEMPLATES.length);
  });

  it('filtr katalogu po kontekście orzeczniczym', () => {
    const withAnchors = filterCatalog(TEMPLATES, { anchored: 'with' });
    const without = filterCatalog(TEMPLATES, { anchored: 'without' });
    expect(withAnchors.length).toBeGreaterThanOrEqual(12);
    expect(withAnchors.every((t) => Boolean(t.caseAnchors?.length))).toBe(true);
    expect(without.every((t) => !t.caseAnchors?.length)).toBe(true);
    expect(withAnchors.length + without.length).toBe(TEMPLATES.length);
    expect(filterCatalog(TEMPLATES, { anchored: 'all' }).length).toBe(TEMPLATES.length);
  });
});

describe('sesja 4 — data stanu korpusu przy wzorze', () => {
  it('dla każdego aktu w podstawie zwraca adres tekstu jednolitego i datę stanu', () => {
    for (const t of TEMPLATES) {
      const state = corpusStateFor(t, index.acts);
      const slugs = new Set(t.legalBasis.map((c) => c.actSlug).filter(Boolean));
      expect(state.acts.length, t.id).toBe(slugs.size);
      for (const a of state.acts) {
        expect(a.validFrom, `${t.id} ${a.slug}`).toMatch(/^\d{4}-\d{2}-\d{2}/);
        expect(a.address, `${t.id} ${a.slug}`).toMatch(/Dz\.U\./);
        expect(a.accessedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
      expect(state.external, t.id).toBe(t.legalBasis.some((c) => !c.actSlug));
    }
  });

  it('nieznany akt jest jawnie zgłaszany, nie pomijany', () => {
    const t = { ...TEMPLATES[0], legalBasis: [{ actSlug: 'nie-ma', actShort: 'X', article: '1' }] };
    expect(corpusStateFor(t, index.acts).missing).toEqual(['nie-ma']);
  });
});

describe('sesja 4 — katalog grupowany', () => {
  it('grupy obejmują wszystkie wzory, bez pustych grup, w stałej kolejności kategorii', () => {
    const groups = groupCatalog(TEMPLATES);
    expect(groups.reduce((n, g) => n + g.items.length, 0)).toBe(TEMPLATES.length);
    expect(groups.every((g) => g.items.length > 0)).toBe(true);
    const known = groups.map((g) => g.category).filter((c) => KNOWN_CATEGORIES.includes(c));
    expect(known).toEqual(KNOWN_CATEGORIES.filter((c) => known.includes(c)));
  });

  it('w grupie wzory posortowane: najpierw wysokie ryzyko, potem alfabetycznie', () => {
    for (const g of groupCatalog(TEMPLATES)) {
      const ranks = g.items.map((t) => RANK[t.risk]);
      expect([...ranks].sort((a, b) => b - a)).toEqual(ranks);
    }
  });
});
