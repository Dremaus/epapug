import type { LetterTemplate, TemplateField } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Wzory dla obszaru „prawa rodzicielskie i dziecko z niepełnosprawnością”.
 * Wszystkie mają status „nieprzejrzany przez prawnika” (brak pola review).
 * Nie zbierają diagnozy ani danych medycznych ponad to, co potrzebne organowi.
 */

const BATCH = '2026-12-07-children';
const CATEGORY = 'Dziecko i niepełnosprawność';

const REH = 'https://api.sejm.gov.pl/eli/acts/DU/2026/884/text.pdf?type=U';
const REH_LABEL = 'Ustawa o rehabilitacji zawodowej i społecznej oraz zatrudnianiu osób niepełnosprawnych — tekst jednolity (API Sejmu)';
const SR = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1240/text.pdf?type=U';
const SR_LABEL = 'Ustawa o świadczeniach rodzinnych — tekst jednolity (API Sejmu)';
const SW = 'https://api.sejm.gov.pl/eli/acts/DU/2026/873/text.pdf?type=U';
const SW_LABEL = 'Ustawa o świadczeniu wspierającym — tekst jednolity (API Sejmu)';
const PO = 'https://api.sejm.gov.pl/eli/acts/DU/2026/820/text.pdf?type=U';
const PO_LABEL = 'Prawo oświatowe — tekst jednolity (API Sejmu)';
const KRO = 'https://api.sejm.gov.pl/eli/acts/DU/2026/236/text.pdf?type=U';
const KRO_LABEL = 'Kodeks rodzinny i opiekuńczy — tekst jednolity (API Sejmu)';
const FA = 'https://api.sejm.gov.pl/eli/acts/DU/2026/79/text.pdf?type=U';
const FA_LABEL = 'Ustawa o pomocy osobom uprawnionym do alimentów — tekst jednolity (API Sejmu)';
const KP = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1245/text.pdf?type=U';
const KP_LABEL = 'Kodeks pracy — tekst jednolity (API Sejmu)';
const PRZEMOC = 'https://api.sejm.gov.pl/eli/acts/DU/2024/1673/text.pdf?type=U';
const PRZEMOC_LABEL = 'Ustawa o przeciwdziałaniu przemocy domowej — tekst jednolity (API Sejmu)';

const c = (actSlug: string, actShort: string, article: string) => ({ actSlug, actShort, article });
const reh = (a: string) => c('rehabilitacja-niepelnosprawnych', 'Ustawa o rehabilitacji', a);
const sr = (a: string) => c('swiadczenia-rodzinne', 'Ustawa o świadczeniach rodzinnych', a);
const sw = (a: string) => c('swiadczenie-wspierajace', 'Ustawa o świadczeniu wspierającym', a);
const po = (a: string) => c('prawo-oswiatowe', 'Prawo oświatowe', a);
const kro = (a: string) => c('kro', 'KRO', a);
const fa = (a: string) => c('fundusz-alimentacyjny', 'Ustawa o funduszu alimentacyjnym', a);
const kp = (a: string) => c('kp', 'Kodeks pracy', a);
const kpa = (a: string) => c('kpa', 'KPA', a);

function f(id: string, label: string, hint: string, type: TemplateField['type'] = 'textarea', required = true): TemplateField {
  return { id, label, hint, type, required };
}

const NOTE = 'Sprawa wysokiego ryzyka — skonsultuj pismo z adwokatem lub radcą prawnym. To wzór redakcyjny, nie porada prawna.';
const DOCS_ONLY = 'Dołącz tylko dokumenty potrzebne organowi. Nie opisuj całej historii choroby ani nie wpisuj danych innych osób bez podstawy.';

export const CHILDREN_TEMPLATES: LetterTemplate[] = [
  buildTemplate({
    id: 'dziecko-wniosek-orzeczenie-niepelnosprawnosc',
    category: CATEGORY,
    title: 'Wniosek o wydanie orzeczenia o niepełnosprawności dziecka',
    description: 'Wniosek do powiatowego zespołu o orzeczenie o niepełnosprawności osoby, która nie ukończyła 16 lat. Opisuje funkcjonowanie dziecka i potrzebne wsparcie.',
    sourceUrl: REH,
    sourceLabel: REH_LABEL,
    legalBasis: [reh('4 a'), reh('6'), reh('6 b')],
    authority: 'Powiatowy zespół do spraw orzekania o niepełnosprawności',
    deadline: 'Wniosek w dowolnym czasie; nie ma jednego terminu ustawowego.',
    risk: 'high',
    attachments: ['Dokumentacja medyczna wskazana przez PZON', 'Opis funkcjonowania dziecka', 'Ewentualne wcześniejsze orzeczenia'],
    checklist: [
      'Wskaż, czego dziecko nie może zrobić samodzielnie i jakiej pomocy potrzebuje.',
      'Nie dopisuj objawów ani diagnoz, których nie ma w dokumentacji.',
      DOCS_ONLY,
      NOTE
    ],
    heading: 'WNIOSEK O WYDANIE ORZECZENIA O NIEPEŁNOSPRAWNOŚCI',
    intro: 'Na podstawie art. 4a i art. 6b ustawy o rehabilitacji zawodowej i społecznej oraz zatrudnianiu osób niepełnosprawnych wnoszę o wydanie orzeczenia o niepełnosprawności małoletniego.',
    sections: [
      { field: f('dziecko', 'Dane dziecka', 'Imię, nazwisko, data urodzenia, PESEL — tylko dane wymagane we wniosku.', 'text'), heading: 'Dziecko' },
      { field: f('funkcjonowanie', 'Opis funkcjonowania', 'Konkretne czynności, czas trwania, pomoc innych osób. Bez etykiet i bez porównań.'), heading: 'Funkcjonowanie i potrzeba wsparcia' },
      { field: f('dokumentacja', 'Dokumentacja', 'Wymień załączniki i dokumenty, które pokazują stan dziecka. Nie kopiuj całej dokumentacji.'), heading: 'Dokumentacja' }
    ],
    requests: ['wydanie orzeczenia o niepełnosprawności dziecka', 'wskazanie, jeżeli przepis na to pozwala, potrzebnych ulg i uprawnień'],
    note: NOTE,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'dziecko-odwolanie-orzeczenie-niepelnosprawnosc',
    category: CATEGORY,
    title: 'Odwołanie od orzeczenia o niepełnosprawności',
    description: 'Odwołanie od orzeczenia powiatowego zespołu do wojewódzkiego zespołu. Wymaga konkretnych zarzutów i nowych dowodów.',
    sourceUrl: REH,
    sourceLabel: REH_LABEL,
    legalBasis: [reh('6'), reh('6 b'), kpa('127'), kpa('128'), kpa('129')],
    authority: 'Wojewódzki zespół do spraw orzekania o niepełnosprawności, przez powiatowy zespół',
    deadline: 'Termin z pouczenia; KPA art. 129 § 2 przewiduje 14 dni od doręczenia, jeżeli przepis szczególny nie stanowi inaczej.',
    risk: 'high',
    attachments: ['Kopia orzeczenia', 'Potwierdzenie daty doręczenia', 'Nowe dokumenty lub opinie'],
    checklist: [
      'Wskaż numer i datę orzeczenia oraz datę doręczenia.',
      'Napisz, które ustalenia są sprzeczne z dokumentacją i dlaczego.',
      'Dołącz tylko nowe dowody, które rzeczywiście dotyczą zarzutów.',
      NOTE
    ],
    heading: 'ODWOŁANIE OD ORZECZENIA O NIEPEŁNOSPRAWNOŚCI',
    intro: 'Na podstawie art. 127 KPA w związku z art. 6 ustawy o rehabilitacji wnoszę odwołanie od orzeczenia powiatowego zespołu.',
    sections: [
      { field: f('orzeczenie', 'Orzeczenie', 'Numer, data i organ, który wydał orzeczenie.', 'text') },
      { field: f('dataDoreczenia', 'Data doręczenia', 'Data, od której liczysz termin odwołania.', 'date') },
      { field: f('zarzuty', 'Zarzuty', 'Konkretne błędy: pominięte potrzeby, sprzeczność z dokumentem, błędna ocena funkcjonowania.') },
      { field: f('noweDokumenty', 'Nowe dokumenty', 'Wymień nowe załączniki. Nie powtarzaj dokumentów, które organ już ma.') }
    ],
    requests: ['uchylenie lub zmianę orzeczenia w zakresie wskazanym w zarzutach'],
    note: NOTE,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'dziecko-wniosek-ksztalcenie-specjalne',
    category: CATEGORY,
    title: 'Wniosek o wydanie orzeczenia o potrzebie kształcenia specjalnego',
    description: 'Wniosek do publicznej poradni psychologiczno-pedagogicznej o badanie i wydanie orzeczenia lub opinii. Nie zastępuje diagnozy medycznej.',
    sourceUrl: PO,
    sourceLabel: PO_LABEL,
    legalBasis: [po('127'), po('10')],
    authority: 'Publiczna poradnia psychologiczno-pedagogiczna, w tym poradnia specjalistyczna',
    deadline: 'Przed organizacją kształcenia specjalnego. Od orzeczenia/opinii odwołanie do kuratora oświaty w 14 dni (art. 127 ust. 12 Prawa oświatowego).',
    risk: 'high',
    attachments: ['Dokumentacja o funkcjonowaniu dziecka', 'Dotychczasowe opinie i orzeczenia', 'Informacja o wsparciu w przedszkolu lub szkole'],
    checklist: [
      'Opisz potrzeby edukacyjne i funkcjonowanie, nie etykietę dziecka.',
      'Wskaż, jakie wsparcie już działa, a jakie nie.',
      'Nie żądaj z góry konkretnej szkoły — forma wynika z orzeczenia.',
      NOTE
    ],
    heading: 'WNIOSEK O WYDANIE ORZECZENIA O POTRZEBIE KSZTAŁCENIA SPECJALNEGO',
    intro: 'Na podstawie art. 127 Prawa oświatowego wnoszę o przeprowadzenie badania i wydanie orzeczenia o potrzebie kształcenia specjalnego albo opinii o potrzebie wczesnego wspomagania rozwoju.',
    sections: [
      { field: f('dziecko', 'Dane dziecka', 'Imię, nazwisko, data urodzenia, placówka.', 'text') },
      { field: f('funkcjonowanie', 'Funkcjonowanie i potrzeby', 'Obserwacje rodziców i nauczycieli; bez diagnoz, których nie potwierdza dokumentacja.') },
      { field: f('wsparcie', 'Dotychczasowe wsparcie', 'Co już stosowano, jakie efekty i czego brakuje.') }
    ],
    requests: ['przeprowadzenie badania', 'wydanie orzeczenia lub opinii wraz z zaleceniami'],
    note: NOTE,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'dziecko-wniosek-dowoz-szkola',
    category: CATEGORY,
    title: 'Wniosek o zapewnienie dowozu dziecka do szkoły',
    description: 'Wniosek do gminy o bezpłatny transport i opiekę w czasie przewozu dla ucznia objętego kształceniem specjalnym.',
    sourceUrl: PO,
    sourceLabel: PO_LABEL,
    legalBasis: [po('39'), po('127')],
    authority: 'Gmina właściwa ze względu na miejsce zamieszkania dziecka albo szkołę',
    deadline: 'Złóż przed rozpoczęciem roku szkolnego lub od razu po zmianie szkoły; ustawowy termin nie jest jednolity.',
    risk: 'elevated',
    attachments: ['Kopia orzeczenia o potrzebie kształcenia specjalnego', 'Informacja o szkole i odległości', 'Ewentualne dotychczasowe ustalenia'],
    checklist: [
      'Wskaż szkołę i podstawę kształcenia specjalnego.',
      'Opisz trasę, odległość i potrzeby dziecka w czasie przewozu.',
      'Nie zakładaj bezpłatnej opieki dla opiekuna w każdym przypadku — sprawdź przepis.',
      'Zachowaj kopię wniosku i potwierdzenie złożenia.'
    ],
    heading: 'WNIOSEK O ZAPEWNIENIE BEZPŁATNEGO DOWOZU',
    intro: 'Na podstawie art. 39 ust. 4 w związku z art. 127 Prawa oświatowego wnoszę o zapewnienie dziecku bezpłatnego transportu i opieki w czasie przewozu do szkoły.',
    sections: [
      { field: f('dziecko', 'Dane dziecka', 'Imię, nazwisko, data urodzenia, klasa.', 'text') },
      { field: f('szkola', 'Szkoła', 'Nazwa i adres szkoły oraz podstawa kształcenia specjalnego.', 'text') },
      { field: f('trasa', 'Trasa i potrzeby', 'Miejsce zamieszkania, odległość, środek transportu, potrzeby dziecka.') }
    ],
    requests: ['zapewnienie bezpłatnego transportu i opieki w czasie przewozu', 'wskazanie sposobu realizacji i osoby odpowiedzialnej'],
    note: 'Jeżeli gmina odmawia, poproś o decyzję na piśmie z pouczeniem. Sprawdź aktualny tekst Prawa oświatowego.',
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'dziecko-wniosek-swiadczenie-pielegnacyjne',
    category: CATEGORY,
    title: 'Wniosek o świadczenie pielęgnacyjne',
    description: 'Wniosek o świadczenie pielęgnacyjne z systemu świadczeń rodzinnych. Wymaga orzeczenia i opisu sprawowanej opieki.',
    sourceUrl: SR,
    sourceLabel: SR_LABEL,
    legalBasis: [sr('17'), sr('23'), sr('24')],
    authority: 'Organ właściwy gminy (ośrodek pomocy społecznej / centrum usług społecznych)',
    deadline: 'Wniosek w każdym czasie; prawo ustala się od miesiąca prawidłowego wniosku (art. 24).',
    risk: 'high',
    attachments: ['Orzeczenie o znacznym stopniu niepełnosprawności albo inne wymagane orzeczenie', 'Dokumenty o sprawowanej opiece', 'Dokumenty o rezygnacji z zatrudnienia, jeżeli dotyczą'],
    checklist: [
      'Sprawdź, czy opieka dotyczy osoby do 18. roku życia i czy spełniasz przesłanki art. 17.',
      'Nie zakładaj, że świadczenie przysługuje każdemu rodzicowi.',
      'Przygotuj się na wywiad środowiskowy.',
      NOTE
    ],
    heading: 'WNIOSEK O USTALENIE PRAWA DO ŚWIADCZENIA PIELĘGNACYJNEGO',
    intro: 'Na podstawie art. 17 ustawy o świadczeniach rodzinnych wnoszę o ustalenie prawa do świadczenia pielęgnacyjnego.',
    sections: [
      { field: f('dziecko', 'Dane osoby wymagającej opieki', 'Imię, nazwisko, data urodzenia, stopień pokrewieństwa.', 'text') },
      { field: f('orzeczenie', 'Orzeczenie', 'Rodzaj, data i organ, który wydał orzeczenie. Nie wpisuj diagnozy.', 'text') },
      { field: f('opieka', 'Sprawowana opieka', 'Codzienne czynności, czas i zakres pomocy. Konkretnie, bez etykiet.') },
      { field: f('zatrudnienie', 'Sytuacja zawodowa', 'Informacja o rezygnacji z zatrudnienia lub jej braku — tylko w zakresie wymaganym.') }
    ],
    requests: ['ustalenie prawa do świadczenia pielęgnacyjnego', 'wypłatę od miesiąca złożenia prawidłowego wniosku'],
    note: NOTE,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'dziecko-odwolanie-swiadczenie-pielegnacyjne',
    category: CATEGORY,
    title: 'Odwołanie od decyzji o świadczeniu pielęgnacyjnym',
    description: 'Odwołanie od odmowy lub nieprawidłowego ustalenia świadczenia pielęgnacyjnego. Wskazuje konkretne błędy i dowody.',
    sourceUrl: SR,
    sourceLabel: SR_LABEL,
    legalBasis: [sr('17'), sr('28'), kpa('127'), kpa('128'), kpa('129')],
    authority: 'Organ wyższego stopnia, za pośrednictwem organu, który wydał decyzję',
    deadline: 'Termin z pouczenia; KPA art. 129 § 2 przewiduje 14 dni, jeżeli przepis szczególny nie stanowi inaczej.',
    risk: 'high',
    attachments: ['Kopia decyzji', 'Potwierdzenie daty doręczenia', 'Dokumenty, których organ nie uwzględnił'],
    checklist: [
      'Wskaż numer decyzji i datę doręczenia.',
      'Napisz, którego warunku z art. 17 organ nie uznał i dlaczego to błąd.',
      'Dołącz dokumenty, nie powtarzaj całej dokumentacji.',
      NOTE
    ],
    heading: 'ODWOŁANIE OD DECYZJI W SPRAWIE ŚWIADCZENIA PIELĘGNACYJNEGO',
    intro: 'Na podstawie art. 127 KPA wnoszę odwołanie od decyzji w sprawie świadczenia pielęgnacyjnego.',
    sections: [
      { field: f('decyzja', 'Decyzja', 'Numer, data i organ.', 'text') },
      { field: f('dataDoreczenia', 'Data doręczenia', 'Data, od której liczysz termin.', 'date') },
      { field: f('zarzuty', 'Zarzuty', 'Konkretne błędy w ustaleniach lub pominięte dowody.') },
      { field: f('dokumenty', 'Dokumenty', 'Nowe lub pominięte dokumenty, które dotyczą zarzutów.') }
    ],
    requests: ['uchylenie decyzji i ponowne ustalenie prawa do świadczenia', 'przyznanie świadczenia od właściwego miesiąca'],
    note: NOTE,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'dziecko-wniosek-swiadczenie-wspierajace',
    category: CATEGORY,
    title: 'Wniosek o świadczenie wspierające',
    description: 'Wniosek do ZUS o świadczenie wspierające. Wymaga ostatecznej decyzji ustalającej poziom potrzeby wsparcia.',
    sourceUrl: SW,
    sourceLabel: SW_LABEL,
    legalBasis: [sw('3'), sw('7'), sw('9'), sw('24')],
    authority: 'Zakład Ubezpieczeń Społecznych (ZUS)',
    deadline: 'Nie wcześniej niż w miesiącu, w którym decyzja o poziomie potrzeby wsparcia stała się ostateczna (art. 9).',
    risk: 'high',
    attachments: ['Decyzja ustalająca poziom potrzeby wsparcia', 'Dane rachunku do wypłaty', 'Inne dokumenty wymagane przez ZUS'],
    checklist: [
      'Sprawdź, czy decyzja o poziomie potrzeby wsparcia jest ostateczna.',
      'Nie składaj wniosku przed uzyskaniem tej decyzji.',
      'Nie przesyłaj zbędnej dokumentacji medycznej.',
      NOTE
    ],
    heading: 'WNIOSEK O USTALENIE PRAWA DO ŚWIADCZENIA WSPIERAJĄCEGO',
    intro: 'Na podstawie art. 9 ustawy o świadczeniu wspierającym wnoszę o ustalenie prawa do świadczenia wspierającego.',
    sections: [
      { field: f('osoba', 'Dane osoby uprawnionej', 'Imię, nazwisko, PESEL, adres — w zakresie wymaganym przez ZUS.', 'text') },
      { field: f('decyzja', 'Decyzja o poziomie potrzeby wsparcia', 'Data, organ i numer decyzji; informacja o ostateczności.', 'text') },
      { field: f('rachunek', 'Rachunek do wypłaty', 'Numer rachunku lub instrumentu płatniczego. Nie podawaj danych, które nie są wymagane.', 'text') }
    ],
    requests: ['ustalenie prawa do świadczenia wspierającego', 'wypłatę od miesiąca wskazanego w przepisach'],
    note: NOTE,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'dziecko-wniosek-zasilek-pielegnacyjny',
    category: CATEGORY,
    title: 'Wniosek o zasiłek pielęgnacyjny i dodatki rodzinne',
    description: 'Wniosek o zasiłek pielęgnacyjny oraz wskazanie dodatków, o które ubiega się rodzina. Każdy dodatek ma własne warunki.',
    sourceUrl: SR,
    sourceLabel: SR_LABEL,
    legalBasis: [sr('16'), sr('13'), sr('23')],
    authority: 'Organ właściwy gminy',
    deadline: 'Wniosek w każdym czasie; prawo od miesiąca prawidłowego wniosku (art. 24).',
    risk: 'high',
    attachments: ['Orzeczenie o niepełnosprawności dziecka', 'Dokumenty o dochodach, jeżeli są wymagane', 'Dokumenty do dodatku, jeżeli jest wskazany'],
    checklist: [
      'Wskaż, o który dodatek chodzi — nie zakładaj, że wszystkie przysługują.',
      'Sprawdź wiek i rodzaj orzeczenia dla dodatku z art. 13.',
      'Nie wpisuj dochodów, których nie potrafisz udokumentować.',
      NOTE
    ],
    heading: 'WNIOSEK O ZASIŁEK PIELĘGNACYJNY I DODATKI',
    intro: 'Na podstawie art. 16 i art. 23 ustawy o świadczeniach rodzinnych wnoszę o ustalenie prawa do zasiłku pielęgnacyjnego oraz wskazanych dodatków.',
    sections: [
      { field: f('dziecko', 'Dane dziecka', 'Imię, nazwisko, data urodzenia, PESEL.', 'text') },
      { field: f('orzeczenie', 'Orzeczenie', 'Rodzaj i data orzeczenia o niepełnosprawności.', 'text') },
      { field: f('dodatki', 'Wnioskowane dodatki', 'Wskaż konkretne dodatki i podstawę, np. kształcenie i rehabilitacja (art. 13).') }
    ],
    requests: ['ustalenie prawa do zasiłku pielęgnacyjnego', 'ustalenie prawa do wskazanych dodatków'],
    note: NOTE,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rodzina-wniosek-wladza-rodzicielska',
    category: CATEGORY,
    title: 'Wniosek do sądu opiekuńczego o zmianę władzy rodzicielskiej',
    description: 'Wniosek o ograniczenie, zawieszenie, pozbawienie albo przywrócenie władzy rodzicielskiej. Wymaga konkretnego żądania i dowodów o dobru dziecka.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('107'), kro('109'), kro('110'), kro('111')],
    authority: 'Sąd opiekuńczy (wydział rodzinny)',
    deadline: 'Brak jednego terminu na złożenie wniosku; zażalenie na postanowienie — termin z pouczenia.',
    risk: 'high',
    requiresLegalReviewBeforeExport: true,
    attachments: ['Odpis aktu urodzenia dziecka', 'Dotychczasowe postanowienia', 'Dokumenty o opiece, szkole i bezpieczeństwie dziecka'],
    checklist: [
      'Napisz, o jakie rozstrzygnięcie wnosisz: ograniczenie, zawieszenie, pozbawienie czy przywrócenie.',
      'Uzasadnij dobrem dziecka, nie konfliktem z drugim rodzicem.',
      'Nie używaj obraźliwych określeń; opisuj fakty i dowody.',
      NOTE
    ],
    heading: 'WNIOSEK DO SĄDU OPIEKUŃCZEGO',
    intro: 'Na podstawie art. 107 i art. 109–111 Kodeksu rodzinnego i opiekuńczego wnoszę o rozstrzygnięcie w sprawie władzy rodzicielskiej.',
    sections: [
      { field: f('dziecko', 'Dane dziecka', 'Imię, nazwisko, data urodzenia, miejsce zamieszkania.', 'text') },
      { field: f('sytuacja', 'Sytuacja dziecka', 'Opisz opiekę, bezpieczeństwo, szkołę, leczenie i relacje. Bez diagnoz, które nie są potrzebne.') },
      { field: f('zadanie', 'Żądanie', 'Konkretnie: ograniczenie, zawieszenie, pozbawienie, przywrócenie oraz zakres.') }
    ],
    requests: ['rozstrzygnięcie zgodnie z żądaniem', 'zabezpieczenie dobra dziecka w toku postępowania, jeżeli zachodzi potrzeba'],
    note: NOTE,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rodzina-wniosek-kontakty',
    category: CATEGORY,
    title: 'Wniosek o określenie kontaktów z dzieckiem',
    description: 'Wniosek do sądu opiekuńczego, gdy rodzice nie mogą ustalić kontaktów. Zawiera propozycję harmonogramu, nie ocenę drugiego rodzica.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('107'), kro('113'), kro('113'), kro('113')],
    authority: 'Sąd opiekuńczy',
    deadline: 'Brak terminu na złożenie wniosku; zażalenie na postanowienie — termin z pouczenia.',
    risk: 'high',
    attachments: ['Odpis aktu urodzenia dziecka', 'Dotychczasowa korespondencja lub porozumienie', 'Propozycja harmonogramu'],
    checklist: [
      'Wskaż konkretne dni, godziny, miejsce i sposób komunikacji.',
      'Uwzględnij szkołę, terapię i rytm dziecka.',
      'Nie uzależniaj kontaktów od alimentów.',
      NOTE
    ],
    heading: 'WNIOSEK O OKREŚLENIE KONTAKTÓW Z DZIECKIEM',
    intro: 'Na podstawie art. 107 i art. 113 Kodeksu rodzinnego i opiekuńczego wnoszę o określenie sposobu utrzymywania kontaktów z dzieckiem.',
    sections: [
      { field: f('dziecko', 'Dane dziecka', 'Imię, nazwisko, data urodzenia.', 'text') },
      { field: f('propozycja', 'Propozycja kontaktów', 'Harmonogram: dni, godziny, miejsce, święta, wakacje, komunikacja na odległość.') },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego propozycja jest zgodna z dobrem dziecka. Bez ocen drugiego rodzica.') }
    ],
    requests: ['określenie kontaktów zgodnie z propozycją', 'uregulowanie kontaktów w okresie świąt i wakacji'],
    note: NOTE,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rodzina-wniosek-fundusz-alimentacyjny',
    category: CATEGORY,
    title: 'Wniosek o świadczenia z funduszu alimentacyjnego',
    description: 'Wniosek do gminy po bezskutecznej egzekucji alimentów. Wymaga zaświadczenia organu egzekucyjnego.',
    sourceUrl: FA,
    sourceLabel: FA_LABEL,
    legalBasis: [fa('3'), fa('9'), fa('15')],
    authority: 'Organ właściwy wierzyciela w gminie',
    deadline: 'Po uzyskaniu zaświadczenia o bezskuteczności egzekucji; prawo od miesiąca wniosku (art. 18).',
    risk: 'high',
    attachments: ['Tytuł wykonawczy albo orzeczenie o alimentach', 'Zaświadczenie o bezskuteczności egzekucji', 'Dokumenty o dochodach rodziny'],
    checklist: [
      'Sprawdź, czy masz zaświadczenie o bezskuteczności egzekucji.',
      'Wskaż wysokość alimentów i okres, którego dotyczy wniosek.',
      'Nie zakładaj, że fundusz wypłaci całą kwotę — sprawdź limit ustawowy.',
      NOTE
    ],
    heading: 'WNIOSEK O ŚWIADCZENIA Z FUNDUSZU ALIMENTACYJNEGO',
    intro: 'Na podstawie art. 3 i art. 15 ustawy o pomocy osobom uprawnionym do alimentów wnoszę o ustalenie prawa do świadczeń z funduszu alimentacyjnego.',
    sections: [
      { field: f('dziecko', 'Dane osoby uprawnionej', 'Imię, nazwisko, data urodzenia, PESEL.', 'text') },
      { field: f('alimenty', 'Alimenty', 'Sygnatura orzeczenia, kwota i okres, za który alimenty nie zostały zapłacone.', 'text') },
      { field: f('egzekucja', 'Bezskuteczność egzekucji', 'Organ egzekucyjny, sygnatura i data zaświadczenia.', 'text') }
    ],
    requests: ['ustalenie prawa do świadczeń z funduszu alimentacyjnego', 'wypłatę od miesiąca złożenia wniosku'],
    note: NOTE,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rodzina-zawiadomienie-przemoc',
    category: CATEGORY,
    title: 'Zawiadomienie o podejrzeniu przemocy wobec dziecka',
    description: 'Pismo do Policji, prokuratury lub ośrodka pomocy o podejrzeniu przemocy domowej wobec dziecka. W zagrożeniu życia najpierw dzwoń pod 112.',
    sourceUrl: PRZEMOC,
    sourceLabel: PRZEMOC_LABEL,
    legalBasis: [c('przemoc-domowa', 'Ustawa o przeciwdziałaniu przemocy domowej', '2'), c('przemoc-domowa', 'Ustawa o przeciwdziałaniu przemocy domowej', '9 d'), c('przemoc-domowa', 'Ustawa o przeciwdziałaniu przemocy domowej', '12')],
    authority: 'Policja, prokuratura lub ośrodek pomocy społecznej; w zagrożeniu życia 112',
    deadline: 'W zagrożeniu życia działaj natychmiast. Nie czekaj na dokumenty; zachowaj bezpieczeństwo dziecka i własne.',
    risk: 'high',
    requiresLegalReviewBeforeExport: true,
    attachments: ['Opis zdarzeń z datami — bez zbędnych danych medycznych', 'Kopie dokumentów, jeśli są bezpieczne', 'Informacja o wcześniejszych zgłoszeniach'],
    checklist: [
      'W bezpośrednim zagrożeniu dzwoń pod 112, a nie czekaj na pismo.',
      'Opisz fakty, daty i osoby; nie publikuj danych dziecka.',
      'Nie konfrontuj osoby stosującej przemoc na podstawie tego wzoru.',
      'Nie obiecuj dziecku ani sobie konkretnego rozstrzygnięcia sądu.'
    ],
    heading: 'ZAWIADOMIENIE O PODEJRZENIU PRZEMOCY WOBEC DZIECKA',
    intro: 'Na podstawie art. 2 i art. 12 ustawy o przeciwdziałaniu przemocy domowej zawiadamiam o podejrzeniu przemocy domowej wobec dziecka i proszę o podjęcie działań ochronnych.',
    sections: [
      { field: f('dziecko', 'Dane dziecka', 'Imię, nazwisko, data urodzenia — tylko w zakresie potrzebnym do interwencji.', 'text') },
      { field: f('zdarzenia', 'Opis zdarzeń', 'Co się stało, kiedy, kto był obecny, jakie są obawy. Bez ocen i bez diagnoz.') },
      { field: f('bezpieczenstwo', 'Potrzeby bezpieczeństwa', 'Czy potrzebne jest schronienie, zakaz kontaktu, badanie, wsparcie psychologiczne.') }
    ],
    requests: ['podjęcie pilnych działań ochronnych', 'informację o dalszych krokach i punktach pomocy'],
    note: 'W zagrożeniu życia dzwoń pod 112. To wzór redakcyjny; nie zastępuje interwencji Policji ani pomocy prawnej.',
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rodzina-wniosek-piecza-kontakt',
    category: CATEGORY,
    title: 'Wniosek o uregulowanie kontaktów z dzieckiem w pieczy zastępczej',
    description: 'Pismo do sądu opiekuńczego lub powiatowego centrum pomocy rodzinie o uregulowanie kontaktów z dzieckiem przebywającym w pieczy.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('113'), c('piecza-zastepcza', 'Ustawa o pieczy zastępczej', '4'), c('piecza-zastepcza', 'Ustawa o pieczy zastępczej', '4 a')],
    authority: 'Sąd opiekuńczy; powiatowe centrum pomocy rodzinie',
    deadline: 'Brak terminu na wniosek; realizuj ustalenia sądu i plan pracy z rodziną.',
    risk: 'high',
    requiresLegalReviewBeforeExport: true,
    attachments: ['Postanowienie o umieszczeniu w pieczy', 'Propozycja kontaktów', 'Dokumenty o relacji z dzieckiem'],
    checklist: [
      'Wskaż, czy chcesz kontaktu osobistego, telefonicznego czy innego.',
      'Uwzględnij dobro dziecka i zalecenia specjalistów.',
      'Nie kwestionuj w piśmie opiekunów zastępczych bez dowodów.',
      NOTE
    ],
    heading: 'WNIOSEK O UREGULOWANIE KONTAKTÓW',
    intro: 'Na podstawie art. 113 Kodeksu rodzinnego i opiekuńczego oraz art. 4 ustawy o pieczy zastępczej wnoszę o uregulowanie kontaktów z dzieckiem.',
    sections: [
      { field: f('dziecko', 'Dane dziecka', 'Imię, nazwisko, data urodzenia.', 'text') },
      { field: f('piecza', 'Miejsce pobytu', 'Placówka lub rodzina zastępcza; sygnatura postanowienia.', 'text') },
      { field: f('propozycja', 'Propozycja kontaktów', 'Forma, częstotliwość i warunki kontaktów.') }
    ],
    requests: ['uregulowanie kontaktów w sposób zgodny z dobrem dziecka'],
    note: NOTE,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rodzina-wniosek-urlop-opieka',
    category: CATEGORY,
    title: 'Wniosek do pracodawcy o urlop lub zwolnienie na opiekę',
    description: 'Wniosek o wybrane uprawnienie pracownika wychowującego dziecko: urlop wychowawczy, zwolnienie 2 dni/16 godzin albo elastyczną organizację pracy.',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('186'), kp('188'), kp('189')],
    authority: 'Pracodawca',
    deadline: 'Złóż przed planowanym okresem; nie odkładaj, jeśli chcesz skorzystać z uprawnienia w danym roku.',
    risk: 'elevated',
    attachments: ['Wniosek o wybrane uprawnienie', 'Dokumenty wymagane przez pracodawcę — tylko konieczne'],
    checklist: [
      'Wskaż podstawę: urlop wychowawczy (art. 186) albo zwolnienie 2 dni/16 godzin (art. 188).',
      'Sprawdź staż i wymiar etatu, jeżeli ubiegasz się o urlop wychowawczy.',
      'Nie ujawniaj diagnozy dziecka szerszemu gronu, niż wymaga tego pracodawca.',
      'Zachowaj kopię wniosku i odpowiedź pracodawcy.'
    ],
    heading: 'WNIOSEK DO PRACODAWCY',
    intro: 'Na podstawie art. 186 i art. 188 Kodeksu pracy wnoszę o udzielenie wskazanego uprawnienia związanego z opieką nad dzieckiem.',
    sections: [
      { field: f('pracodawca', 'Pracodawca', 'Nazwa i adres pracodawcy.', 'text') },
      { field: f('uprawnienie', 'Uprawnienie', 'Wskaż urlop wychowawczy, zwolnienie 2 dni/16 godzin albo inne uprawnienie i podstawę.', 'text') },
      { field: f('okres', 'Okres', 'Daty lub wymiar godzin.') },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Krótko: opieka nad dzieckiem. Nie podawaj zbędnych danych o zdrowiu.') }
    ],
    requests: ['udzielenie wskazanego uprawnienia w podanym okresie', 'potwierdzenie przyjęcia wniosku'],
    note: 'Sprawdź aktualny tekst Kodeksu pracy i regulamin pracy. W sporze skontaktuj się z PIP lub prawnikiem.',
    addedIn: BATCH,
    audience: 'oba'
  })
];

