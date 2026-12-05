export interface Collection {
  id: string;
  title: string;
  lead: string;
  description: string;
  /** Dziedziny procedur w kolekcji. */
  guideDomains: string[];
  templateCategories: string[];
  actSlugs: string[];
  risk: 'standard' | 'elevated' | 'high';
  /** Pytania, z którymi warto pójść do prawnika. Nie są poradą — porządkują rozmowę. */
  lawyerQuestions: string[];
  /** Kolejne kroki po przeczytaniu kolekcji. */
  nextSteps: string[];
  /** Komunikat, gdy w kolekcji brakuje wzorów albo procedur. */
  emptyMessage: string;
}

const EMPTY = 'Brak treści w tej części kolekcji — to luka, nie atrapa. Skorzystaj z wyszukiwania przepisów albo skonsultuj się z prawnikiem.';

export const COLLECTIONS: Collection[] = [
  {
    id: 'sprawy-karne',
    title: 'Sprawy karne',
    lead: 'Zawiadomienie, dowody, środki zapobiegawcze, obrońca, apelacja, wykonanie kary, mandat.',
    description:
      'Sprawy karne i wykroczeniowe są wysokiego ryzyka. Kolekcja porządkuje pisma procesowe i źródła według etapu sprawy. Nie zastępuje obrońcy.',
    guideDomains: ['karne'],
    templateCategories: ['Karne'],
    actSlugs: ['kpk', 'kk', 'kkw', 'kw', 'kpk-wykroczenia'],
    risk: 'high',
    lawyerQuestions: [
      'Czy moja sprawa jest sprawą karną, wykroczeniową czy cywilną?',
      'Jaki organ prowadzi postępowanie i na jakim jest etapie?',
      'Czy jestem pokrzywdzonym, podejrzanym, oskarżonym, świadkiem czy skazanym?',
      'Jaki termin mnie obowiązuje i czy jest zawity?',
      'Czy potrzebuję obrońcy lub pełnomocnika, także z urzędu?'
    ],
    nextSteps: [
      'Ustal etap sprawy i swoją rolę procesową.',
      'Wybierz procedurę dla tego etapu i sprawdź termin w przepisie.',
      'Wypełnij wzór, przeczytaj checklistę i skonsultuj pismo z obrońcą lub pełnomocnikiem.'
    ],
    emptyMessage: EMPTY
  },
  {
    id: 'rodzina',
    title: 'Rodzina, spadek i sprawy cywilne',
    lead: 'Alimenty, rozwód, kontakty z dzieckiem, spadek, zachowek, zapłata i nakaz zapłaty.',
    description:
      'Sprawy rodzinne, spadkowe i spory o zapłatę. Sprawy rodzinne są wysokiego ryzyka — dotyczą dzieci i majątku. Wzory porządkują pismo, nie oceniają szans.',
    guideDomains: ['rodzinne', 'cywilne'],
    templateCategories: ['Rodzinne', 'Cywilne', 'Najem'],
    actSlugs: ['kro', 'kpc', 'kc'],
    risk: 'high',
    lawyerQuestions: [
      'Który sąd jest właściwy i czy obowiązuje mnie przymus adwokacki?',
      'Czy roszczenie nie jest przedawnione?',
      'Jakie dowody powinienem zgłosić w pierwszym piśmie?',
      'Czy warto wnieść o zabezpieczenie albo spróbować mediacji?',
      'Czy przysługuje mi zwolnienie od kosztów lub pełnomocnik z urzędu?'
    ],
    nextSteps: [
      'Ustal, czy sprawa jest rodzinna, spadkowa czy o zapłatę.',
      'Przeczytaj procedurę i sprawdź właściwość sądu oraz opłatę w aktualnych przepisach.',
      'Wypełnij wzór i skonsultuj go z prawnikiem przed złożeniem.'
    ],
    emptyMessage: EMPTY
  },
  {
    id: 'administracja',
    title: 'Urząd i administracja',
    lead: 'Decyzje, bezczynność, wznowienie, nieważność, dostęp do akt i skargi do WSA.',
    description: 'Sprawy administracyjne: terminy, właściwe organy, odwołania i skargi.',
    guideDomains: ['administracyjne'],
    templateCategories: ['Administracja'],
    actSlugs: ['kpa', 'ppsa', 'dostep-do-informacji-publicznej'],
    risk: 'elevated',
    lawyerQuestions: [
      'Czy decyzja jest już ostateczna lub prawomocna?',
      'Który środek przysługuje: odwołanie, wznowienie, nieważność czy skarga do WSA?',
      'Od kiedy liczy się termin i czy doręczenie było prawidłowe?'
    ],
    nextSteps: [
      'Sprawdź pouczenie w decyzji: organ, termin, środek.',
      'Wybierz procedurę i wzór; zachowaj dowód złożenia.',
      'Jeżeli organ milczy — rozważ ponaglenie, a potem skargę na bezczynność.'
    ],
    emptyMessage: EMPTY
  },
  {
    id: 'praca',
    title: 'Praca i ubezpieczenia',
    lead: 'Wypowiedzenia, wynagrodzenie, zasiłki, wypadki i odwołania od decyzji ZUS.',
    description: 'Sprawy pracownicze i ubezpieczeniowe z terminami i właściwymi organami.',
    guideDomains: ['praca'],
    templateCategories: ['Praca'],
    actSlugs: ['kp', 'system-ubezpieczen-spolecznych'],
    risk: 'elevated',
    lawyerQuestions: [
      'Czy termin do sądu pracy już biegnie?',
      'Jakich roszczeń mogę dochodzić i czy nie są przedawnione?',
      'Czy sprawę zgłosić także do PIP?'
    ],
    nextSteps: [
      'Zapisz datę doręczenia wypowiedzenia lub decyzji ZUS.',
      'Przeczytaj procedurę i wypełnij wzór.',
      'W sprawach o przywrócenie do pracy skonsultuj się z prawnikiem.'
    ],
    emptyMessage: EMPTY
  },
  {
    id: 'konsument',
    title: 'Konsument',
    lead: 'Reklamacje, odstąpienie od umowy, rękojmia i spory ze sprzedawcą.',
    description: 'Prawa konsumenta w praktyce: reklamacja, odstąpienie, dowody i dalsze kroki.',
    guideDomains: ['konsumenckie'],
    templateCategories: ['Konsument'],
    actSlugs: ['prawa-konsumenta', 'kc'],
    risk: 'elevated',
    lawyerQuestions: [
      'Czy umowa była zawarta na odległość, poza lokalem, czy w sklepie?',
      'Czy reklamuję na podstawie przepisów o niezgodności towaru z umową, czy gwarancji?',
      'Co zrobić, gdy sprzedawca nie odpowiada?'
    ],
    nextSteps: [
      'Zachowaj paragon, umowę i korespondencję.',
      'Wyślij reklamację lub oświadczenie o odstąpieniu w sposób, który da się udowodnić.',
      'Brak odpowiedzi — rozważ rzecznika konsumentów albo pozew o zapłatę.'
    ],
    emptyMessage: EMPTY
  },
  {
    id: 'firma',
    title: 'Firma, podatki i RODO',
    lead: 'Spółka, KRS, CEIDG, interpretacje podatkowe, raty i nadpłaty, wnioski RODO.',
    description: 'Sprawy gospodarcze, podatkowe i ochrony danych dla przedsiębiorców i obywateli.',
    guideDomains: ['gospodarcze', 'podatkowe', 'rodo'],
    templateCategories: ['Gospodarcze', 'Podatki', 'RODO'],
    actSlugs: ['ksh', 'ordynacja-podatkowa', 'uodo', 'prawo-przedsiebiorcow'],
    risk: 'elevated',
    lawyerQuestions: [
      'Czy ta sprawa wymaga doradcy podatkowego lub radcy prawnego?',
      'Jaki jest termin złożenia i czy wniosek podlega opłacie?',
      'Jakie dane osobowe ujawniam w piśmie i czy to konieczne?'
    ],
    nextSteps: [
      'Sprawdź właściwy rejestr lub organ podatkowy.',
      'Wypełnij wzór i zweryfikuj opłatę w aktualnych przepisach.',
      'Zachowaj UPO lub potwierdzenie złożenia.'
    ],
    emptyMessage: EMPTY
  }
];

export function getCollection(id: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.id === id);
}

export function collectionPath(id: string): string {
  return id === 'sprawy-karne' ? '/sprawy-karne' : `/kolekcje/${id}`;
}
