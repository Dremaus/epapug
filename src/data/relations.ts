import type { Guide, LetterTemplate } from '../lib/types';
import { GUIDES } from './guides';
import { TEMPLATES } from './templates';

/** Dziedzina procedury → kategorie wzorów. */
export const DOMAIN_CATEGORIES: Record<string, string[]> = {
  administracyjne: ['Administracja'],
  karne: ['Karne'],
  praca: ['Praca'],
  konsumenckie: ['Konsument'],
  cywilne: ['Cywilne', 'Najem'],
  rodzinne: ['Rodzinne'],
  podatkowe: ['Podatki'],
  rodo: ['RODO'],
  gospodarcze: ['Gospodarcze'],
  'dziecko-niepelnosprawnosc': ['Dziecko i niepełnosprawność']
};

export const CATEGORY_DOMAIN: Record<string, string> = Object.fromEntries(
  Object.entries(DOMAIN_CATEGORIES).flatMap(([domain, cats]) => cats.map((c) => [c, domain]))
);

/**
 * Jawne powiązania procedur sprzed sesji 3 (procedury z tej sesji mają pole `templateIds`).
 * Utrzymywane tu, a nie w danych, żeby nie przepisywać zweryfikowanych plików procedur.
 */
const LEGACY_LINKS: Record<string, string[]> = {
  'odwolanie-decyzja-administracyjna': ['adm-odwolanie-od-decyzji'],
  'zazalenie-postanowienie': ['adm-zazalenie-na-postanowienie'],
  'przywrocenie-terminu': ['adm-przywrocenie-terminu'],
  'ponaglenie-bezczynnosc': ['adm-ponaglenie'],
  'informacja-publiczna': ['adm-wniosek-o-informacje-publiczna', 'adm-odwolanie-odmowa-informacji'],
  'zaswiadczenie-kpa': ['adm-wniosek-o-zaswiadczenie'],
  'reklamacja-konsumencka': ['kons-reklamacja-7a', 'kons-naprawa-wymiana'],
  'odstapienie-umowa-odleglosc': ['kons-odstapienie-27'],
  'rozwiazanie-umowy-o-prace': ['praca-wypowiedzenie-pracownika', 'praca-odwolanie-wypowiedzenie'],
  'wypowiedzenie-najmu': ['wypowiedzenie-najmu'],
  'rodo-wniosek-dostep': ['rodo-dostep-15', 'rodo-skarga-77'],
  'wniosek-interpretacja-podatkowa': ['pod-interpretacja-14b'],
  'rejestracja-dzialalnosci': ['biz-ceidg-wniosek'],
  'powolanie-spolki-z-ograniczona-odpowiedzialnoscia': ['biz-spolka-zoo-rejestracja'],
  'zawiadomienie-o-przestepstwie': ['zawiadomienie-o-przestepstwie'],
  'dostep-do-akt-karnych': ['wniosek-o-dostep-do-akt-karnych'],
  'zazalenie-odmowa-umorzenie': ['zazalenie-odmowa-wszczecia', 'zazalenie-umorzenie'],
  'zatrzymanie-prawa': ['zazalenie-na-zatrzymanie', 'wniosek-o-obronce-z-urzedu'],
  'obronca-z-urzedu': ['wniosek-o-obronce-z-urzedu', 'oswiadczenie-o-ustanowieniu-obroncy'],
  'sprzeciw-wyrok-nakazowy': ['sprzeciw-od-wyroku-nakazowego', 'przywrocenie-terminu-karnego'],
  'odpis-wyroku-apelacja': ['wniosek-o-odpis-wyroku', 'karne-apelacja'],
  'sprzeciw-mandat': ['odmowa-przyjecia-mandatu', 'karne-uchylenie-mandatu'],
  'alimenty-pozew': ['rod-pozew-alimenty', 'rod-zabezpieczenie-alimentow'],
  'stwierdzenie-nabycia-spadku': ['cyw-stwierdzenie-nabycia-spadku']
};

const byId = new Map(TEMPLATES.map((t) => [t.id, t]));

export function explicitTemplateIds(guide: Guide): string[] {
  return [...new Set([...(guide.templateIds ?? []), ...(LEGACY_LINKS[guide.id] ?? [])])].filter((id) => byId.has(id));
}

/** Wzory dla procedury: najpierw jawne powiązania, potem wzory z tej samej dziedziny. */
export function relatedTemplatesForGuide(guide: Guide, limit = 6): LetterTemplate[] {
  const explicit = explicitTemplateIds(guide).map((id) => byId.get(id)!);
  const cats = DOMAIN_CATEGORIES[guide.domain] ?? [];
  const sameDomain = TEMPLATES.filter((t) => cats.includes(t.category) && !explicit.includes(t));
  return [...explicit, ...sameDomain].slice(0, Math.max(limit, explicit.length));
}

/** Procedury dla wzoru: najpierw te, które go jawnie wskazują, potem z tej samej dziedziny. */
export function relatedGuidesForTemplate(template: LetterTemplate, limit = 4): Guide[] {
  const explicit = GUIDES.filter((g) => explicitTemplateIds(g).includes(template.id));
  const domain = CATEGORY_DOMAIN[template.category];
  const sameDomain = GUIDES.filter((g) => g.domain === domain && !explicit.includes(g));
  return [...explicit, ...sameDomain].slice(0, Math.max(limit, explicit.length));
}

const LAWYER_QUESTIONS: Record<string, string[]> = {
  karne: [
    'Jaka jest moja rola procesowa: pokrzywdzony, podejrzany, oskarżony, świadek, skazany?',
    'Na jakim etapie jest sprawa i jaki organ ją prowadzi?',
    'Jaki termin mnie obowiązuje, od kiedy biegnie i czy jest zawity?',
    'Czy w tej sprawie obrona jest obowiązkowa albo czy przysługuje mi obrońca lub pełnomocnik z urzędu?',
    'Jakie skutki może mieć złożenie tego pisma, a jakie jego niezłożenie?'
  ],
  rodzinne: [
    'Który sąd jest właściwy i czy sprawa trafi do sądu rejonowego czy okręgowego?',
    'Jakie dowody kosztów utrzymania i możliwości zarobkowych powinienem zebrać?',
    'Czy warto wnieść o zabezpieczenie na czas trwania sprawy?',
    'Jak sprawa wpłynie na dzieci: władza rodzicielska, kontakty, miejsce zamieszkania?',
    'Czy przysługuje mi zwolnienie od kosztów albo pełnomocnik z urzędu?'
  ],
  cywilne: [
    'Czy roszczenie nie jest przedawnione i od kiedy liczyć termin?',
    'Który sąd jest właściwy miejscowo i rzeczowo?',
    'Jaka jest wartość przedmiotu sporu i jaka opłata sądowa?',
    'Jakie dowody muszę zgłosić od razu, żeby ich nie stracić?',
    'Czy przed pozwem warto spróbować wezwania do zapłaty lub mediacji?'
  ],
  administracyjne: [
    'Czy decyzja jest ostateczna, prawomocna, czy jeszcze nie?',
    'Jaki środek przysługuje: odwołanie, wznowienie, stwierdzenie nieważności, skarga do WSA?',
    'Od którego dnia liczyć termin i czy doręczenie było prawidłowe?',
    'Czy wniesienie środka wstrzymuje wykonanie decyzji?'
  ],
  praca: [
    'Czy termin do sądu pracy (np. 21 dni z art. 264 KP) już biegnie?',
    'Jakich roszczeń mogę dochodzić: przywrócenie, odszkodowanie, wynagrodzenie?',
    'Jakie dokumenty i świadków mam na potwierdzenie faktów?',
    'Czy warto równolegle zgłosić sprawę do PIP?'
  ],
  gospodarcze: [
    'Czy umowa spółki zmienia zasady wynikające z KSH w mojej sprawie?',
    'Jaki termin biegnie i od jakiego zdarzenia (doręczenie, wiadomość o uchwale, wszczęcie kontroli)?',
    'Który sąd jest właściwy: sąd rejestrowy czy sąd gospodarczy?',
    'Jakie skutki podatkowe i w ZUS ma ta czynność?'
  ],
  podatkowe: [
    'Czy postanowienie lub decyzja podlega zaskarżeniu i w jakim terminie?',
    'Czy w mojej sprawie toczy się postępowanie podatkowe lub kontrola, która ogranicza korektę?',
    'Czy grozi mi odpowiedzialność karna skarbowa i czy rozważyć czynny żal (poza korpusem ePapug)?',
    'Czy warto ustanowić pełnomocnika — doradcę podatkowego lub adwokata?'
  ],
  default: [
    'Czy ten wzór pasuje do mojego stanu faktycznego?',
    'Jaki termin mnie obowiązuje i od kiedy biegnie?',
    'Do jakiego organu lub sądu złożyć pismo?',
    'Jakie załączniki i dowody są potrzebne?'
  ]
};

const NEXT_STEPS: Record<string, string[]> = {
  karne: [
    'Sprawdź termin w pouczeniu i zapisz datę doręczenia.',
    'Złóż pismo osobiście za potwierdzeniem albo listem poleconym; zachowaj kopię.',
    'Skonsultuj się z adwokatem lub radcą prawnym; w sprawach z obroną obowiązkową — koniecznie.',
    'Obserwuj, czy organ wyda postanowienie i czy przysługuje na nie zażalenie.'
  ],
  rodzinne: [
    'Zbierz dokumenty: akty stanu cywilnego, rachunki, zaświadczenia o dochodach.',
    'Sprawdź właściwość sądu i wysokość opłaty w aktualnych przepisach.',
    'Rozważ wniosek o zabezpieczenie na czas trwania sprawy.',
    'Skonsultuj pismo z prawnikiem przed złożeniem.'
  ],
  default: [
    'Sprawdź termin i właściwy organ w treści przepisu.',
    'Wypełnij wzór, przeczytaj checklistę i zachowaj kopię pisma.',
    'Zachowaj dowód złożenia lub nadania.',
    'Jeżeli sprawa jest wysokiego ryzyka, skonsultuj się z prawnikiem.'
  ]
};

export function lawyerQuestionsFor(domain: string): string[] {
  return LAWYER_QUESTIONS[domain] ?? LAWYER_QUESTIONS.default;
}

export function nextStepsFor(domain: string): string[] {
  return NEXT_STEPS[domain] ?? NEXT_STEPS.default;
}
