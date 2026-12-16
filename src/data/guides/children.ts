import type { Citation, Guide } from '../../lib/types';

/**
 * Obszar: prawa rodzicielskie i dziecko z niepełnosprawnością.
 * Każdy krok ma cytat z aktu obecnego w korpusie. Terminy i kwoty są
 * wskazówkami — użytkownik sprawdza aktualny tekst i pouczenie organu.
 */

const c = (actSlug: string, actShort: string, article: string): Citation => ({ actSlug, actShort, article });
const kro = (a: string) => c('kro', 'KRO', a);
const kpa = (a: string) => c('kpa', 'KPA', a);
const kp = (a: string) => c('kp', 'Kodeks pracy', a);
const reh = (a: string) => c('rehabilitacja-niepelnosprawnych', 'Ustawa o rehabilitacji', a);
const sr = (a: string) => c('swiadczenia-rodzinne', 'Ustawa o świadczeniach rodzinnych', a);
const sw = (a: string) => c('swiadczenie-wspierajace', 'Ustawa o świadczeniu wspierającym', a);
const po = (a: string) => c('prawo-oswiatowe', 'Prawo oświatowe', a);
const pz = (a: string) => c('piecza-zastepcza', 'Ustawa o pieczy zastępczej', a);
const fa = (a: string) => c('fundusz-alimentacyjny', 'Ustawa o funduszu alimentacyjnym', a);
const pd = (a: string) => c('przemoc-domowa', 'Ustawa o przeciwdziałaniu przemocy domowej', a);

const D = '2026-12-07';

export const CHILDREN_GUIDES: Guide[] = [
  {
    id: 'dziecko-orzeczenie-niepelnosprawnosci',
    audience: 'obywatel',
    domain: 'dziecko-niepelnosprawnosc',
    title: 'Orzeczenie o niepełnosprawności dziecka do 16. roku życia',
    problem: 'Dziecko ma długotrwałą chorobę lub niepełnosprawność i potrzebujesz orzeczenia, które otwiera dostęp do świadczeń i uprawnień.',
    authority: 'Powiatowy zespół do spraw orzekania o niepełnosprawności (PZON) właściwy dla miejsca zamieszkania dziecka.',
    deadline: 'Wniosek można złożyć w każdym czasie; nie ma jednego terminu ustawowego. Kolejne orzeczenie można zwykle uzyskać nie wcześniej niż 2 miesiące przed końcem ważności obecnego (art. 6ba ustawy o rehabilitacji).',
    fee: 'Co do zasady brak opłaty za wniosek i wydanie orzeczenia; sprawdź aktualne przepisy i ewentualne opłaty za duplikat legitymacji.',
    form: 'Wniosek na formularzu PZON z dokumentacją medyczną i opisem funkcjonowania dziecka. Nie wpisuj diagnoz, które nie są potrzebne do sprawy.',
    appeal: 'Od orzeczenia przysługuje odwołanie do wojewódzkiego zespołu za pośrednictwem powiatowego. Termin i tryb sprawdź w pouczeniu; KPA art. 129 § 2 przewiduje 14 dni, jeżeli przepis szczególny nie stanowi inaczej.',
    risks: [
      'Orzeczenie ocenia stan dziecka, nie „wartość” rodziny. Nie musi obejmować wszystkich potrzeb, o które pytasz.',
      'Niepełnosprawność musi mieć przewidywany okres powyżej 12 miesięcy i powodować potrzebę opieki lub pomocy większą niż u dziecka w danym wieku (art. 4a ustawy o rehabilitacji).',
      'Nie ukrywaj dokumentacji i nie dopisuj objawów. Organ może wezwać na badanie; fałszywe dane są ryzykiem prawnym.'
    ],
    steps: [
      { title: 'Ustal właściwy PZON', detail: 'Sprawdź powiat właściwy ze względu na miejsce zamieszkania dziecka i aktualny formularz wniosku.', citation: reh('6 a') },
      { title: 'Zbierz dokumentację medyczną', detail: 'Przygotuj dokumenty o stanie zdrowia i funkcjonowaniu dziecka. Wskaż, czego dziecko nie może zrobić samodzielnie i jakiego wsparcia potrzebuje.', citation: reh('4 a') },
      { title: 'Złóż wniosek i opis funkcjonowania', detail: 'Wnioskodawcą może być przedstawiciel ustawowy. Opis powinien być konkretny: czynności, czas, pomoc innych osób.', citation: reh('6 b') },
      { title: 'Odbierz orzeczenie i sprawdź pouczenie', detail: 'Sprawdź symbole przyczyn, wskazania i termin odwołania. Zachowaj datę doręczenia.', citation: kpa('127') },
      { title: 'Złóż odwołanie, jeśli się nie zgadzasz', detail: 'Odwołanie składa się przez PZON do wojewódzkiego zespołu. Wskaż konkretne błędy i dołącz nowe dokumenty.', citation: reh('6') }
    ],
    citations: [reh('4 a'), reh('6'), reh('6 a'), reh('6 b'), reh('6 ba'), kpa('127'), kpa('129')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['dziecko-wniosek-orzeczenie-niepelnosprawnosc', 'dziecko-odwolanie-orzeczenie-niepelnosprawnosc']
  },
  {
    id: 'dziecko-odwolanie-orzeczenie-niepelnosprawnosci',
    audience: 'obywatel',
    domain: 'dziecko-niepelnosprawnosc',
    title: 'Odwołanie od orzeczenia o niepełnosprawności',
    problem: 'Orzeczenie PZON nie obejmuje potrzeb dziecka albo zawiera błąd. Chcesz je zaskarżyć.',
    authority: 'Wojewódzki zespół do spraw orzekania o niepełnosprawności — przez powiatowy zespół, który wydał orzeczenie.',
    deadline: 'Termin sprawdź w pouczeniu orzeczenia. KPA art. 129 § 2 przewiduje 14 dni od doręczenia, jeżeli przepis szczególny nie stanowi inaczej. Nie czekaj do ostatniego dnia.',
    fee: 'Brak opłaty za odwołanie w typowym trybie; sprawdź pouczenie i aktualne przepisy.',
    form: 'Pismo pisemne lub dokument elektroniczny. Wskaż orzeczenie, datę doręczenia i konkretne zarzuty. Dołącz nowe dokumenty, jeśli są.',
    appeal: 'Po orzeczeniu wojewódzkiego zespołu możliwa jest dalsza kontrola sądowa, jeżeli przepis na nią pozwala; sprawdź pouczenie.',
    risks: [
      'Odwołanie bez nowych dowodów często powtarza to, co już oceniono. Wskaż, czego organ nie uwzględnił.',
      'Nie składaj odwołania tylko dlatego, że „orzeczenie jest niekorzystne”. Potrzebny jest zarzut i dowód.',
      'Termin jest zawity. Zachowaj potwierdzenie złożenia lub nadania.'
    ],
    steps: [
      { title: 'Sprawdź datę i pouczenie', detail: 'Policz termin od doręczenia. Sprawdź, do kogo i przez jaki organ składasz odwołanie.', citation: kpa('127') },
      { title: 'Wskaż błąd orzeczenia', detail: 'Opisz, które ustalenia są sprzeczne z dokumentacją lub które potrzeby dziecka pominięto.', citation: reh('6 b') },
      { title: 'Dołącz nowe dowody', detail: 'Nowe zaświadczenia, opinie lub opis funkcjonowania mogą zmienić ocenę. Nie kopiuj całej historii choroby bez potrzeby.', citation: reh('6 b') },
      { title: 'Złóż przez PZON', detail: 'Zachowaj potwierdzenie. Organ przekazuje sprawę wojewódzkiemu zespołowi.', citation: reh('6') }
    ],
    citations: [reh('6'), reh('6 b'), kpa('127'), kpa('128'), kpa('129')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['dziecko-odwolanie-orzeczenie-niepelnosprawnosc']
  },
  {
    id: 'dziecko-ksztalcenie-specjalne',
    audience: 'obywatel',
    domain: 'dziecko-niepelnosprawnosc',
    title: 'Kształcenie specjalne, WWRD i IPET',
    problem: 'Dziecko potrzebuje kształcenia specjalnego, wczesnego wspomagania rozwoju albo indywidualnego programu edukacyjno-terapeutycznego.',
    authority: 'Publiczna poradnia psychologiczno-pedagogiczna wydaje orzeczenie lub opinię; dyrektor przedszkola/szkoły organizuje kształcenie i IPET; starosta/gmina zapewnia formę kształcenia.',
    deadline: 'Orzeczenie poradni jest potrzebne przed organizacją kształcenia specjalnego. Od orzeczenia można odwołać się w terminie 14 dni od otrzymania do kuratora oświaty (art. 127 ust. 12 Prawa oświatowego).',
    fee: 'Brak opłaty za wydanie orzeczenia/opinii przez publiczną poradnię; sprawdź inne opłaty szkolne.',
    form: 'Wniosek do poradni o badanie i wydanie orzeczenia/opinii. Dołącz dokumentację o funkcjonowaniu dziecka i dotychczasowym wsparciu.',
    appeal: 'Od orzeczenia/opinii o potrzebie kształcenia specjalnego, WWRD, indywidualnego nauczania lub zajęć rewalidacyjno-wychowawczych przysługuje odwołanie do kuratora oświaty w terminie 14 dni (art. 127 ust. 12).',
    risks: [
      'Orzeczenie nie jest „wyrokiem” o dziecku. Opisuje potrzeby i zalecenia; nie etykietuj dziecka w piśmie.',
      'IPET musi uwzględniać zalecenia z orzeczenia (art. 127 ust. 3). Sam dokument bez realizacji nie wystarcza.',
      'Nie żądaj z góry konkretnej szkoły, jeśli nie sprawdziłeś, jaka forma wynika z orzeczenia i możliwości organu.'
    ],
    steps: [
      { title: 'Uzyskaj opinię lub orzeczenie poradni', detail: 'Poradnia wydaje opinię o WWRD oraz orzeczenie o kształceniu specjalnym, indywidualnym nauczaniu lub zajęciach rewalidacyjno-wychowawczych.', citation: po('127') },
      { title: 'Sprawdź zalecenia i formę', detail: 'Orzeczenie określa zalecane formy kształcenia specjalnego i zalecenia do pracy z dzieckiem.', citation: po('127') },
      { title: 'Ustal, kto zapewnia miejsce', detail: 'Starosta zapewnia odpowiednią formę kształcenia na wniosek rodziców; gmina odpowiada za przedszkola i szkoły podstawowe w swoim zakresie.', citation: po('127') },
      { title: 'Dopilnuj IPET', detail: 'Dyrektor organizuje kształcenie specjalne; program ma uwzględniać zalecenia z orzeczenia.', citation: po('127') },
      { title: 'Odwołaj się w 14 dni, jeśli trzeba', detail: 'Od orzeczenia/opinii do kuratora oświaty. Zachowaj datę otrzymania.', citation: po('127') }
    ],
    citations: [po('10'), po('127'), po('39'), po('105')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['dziecko-wniosek-ksztalcenie-specjalne']
  },
  {
    id: 'dziecko-dowoz-szkola',
    audience: 'obywatel',
    domain: 'dziecko-niepelnosprawnosc',
    title: 'Dowóz dziecka z niepełnosprawnością do szkoły',
    problem: 'Dziecko ma orzeczenie o potrzebie kształcenia specjalnego, a dojazd do szkoły jest utrudniony. Chcesz wiedzieć, kto ma zapewnić transport.',
    authority: 'Gmina — dla uczniów, których kształcenie odbywa się na podstawie art. 127 Prawa oświatowego; w niektórych przypadkach starosta.',
    deadline: 'Nie ma jednego terminu ustawowego. Zgłoszenie złóż przed rozpoczęciem roku szkolnego albo od razu po zmianie szkoły.',
    fee: 'Transport i opieka w czasie przewozu są bezpłatne, jeżeli obowiązek wynika z art. 39 ust. 4 Prawa oświatowego. Nie płacisz za samo prawo do dowozu.',
    form: 'Wniosek do gminy (lub szkoły) z kopią orzeczenia o kształceniu specjalnym i wskazaniem szkoły oraz potrzeb dziecka.',
    appeal: 'Brak dowozu lub odmowa — żądaj decyzji na piśmie; od decyzji administracyjnej możesz się odwołać. Sprawdź pouczenie i właściwy organ.',
    risks: [
      'Dowóz nie jest „za dowolnie wybraną szkołę”. Sprawdź, czy szkoła jest najbliższą szkołą danego typu lub czy organ wskazał inną podstawę.',
      'Nie zakładaj, że opiekun zawsze jedzie bezpłatnie. Przepis wyraźnie wskazuje wiek i sytuacje; sprawdź aktualny tekst.',
      'Zachowaj koszty przejazdów i biletów, jeśli domagasz się zwrotu.'
    ],
    steps: [
      { title: 'Sprawdź podstawę dowozu', detail: 'Ustal, czy dziecko jest objęte kształceniem specjalnym z art. 127 i jaka forma kształcenia wynika z orzeczenia.', citation: po('127') },
      { title: 'Złóż wniosek do gminy', detail: 'Wskaż szkołę, odległość, potrzeby dziecka i sposób dotychczasowego dowozu. Dołącz orzeczenie.', citation: po('39') },
      { title: 'Uzyskaj decyzję lub umowę', detail: 'Jeżeli gmina odmawia, poproś o decyzję na piśmie z pouczeniem. Dopiero wtedy oceniaj odwołanie.', citation: kpa('127') },
      { title: 'Zachowaj dowody kosztów', detail: 'Bilety, rachunki i potwierdzenia przejazdów mogą być potrzebne do zwrotu kosztów.', citation: po('39') }
    ],
    citations: [po('39'), po('127'), po('105'), kpa('127'), kpa('129')],
    risk: 'elevated',
    updatedAt: D,
    templateIds: ['dziecko-wniosek-dowoz-szkola']
  },
  {
    id: 'dziecko-swiadczenie-pielegnacyjne',
    audience: 'obywatel',
    domain: 'dziecko-niepelnosprawnosc',
    title: 'Świadczenie pielęgnacyjne',
    problem: 'Opiekujesz się dzieckiem z orzeczeniem o znacznym stopniu niepełnosprawności (albo innym wskazaniem ustawowym) i chcesz ubiegać się o świadczenie pielęgnacyjne.',
    authority: 'Organ właściwy gminy (wójt, burmistrz, prezydent miasta) — ośrodek pomocy społecznej lub centrum usług społecznych.',
    deadline: 'Wniosek można złożyć w każdym czasie. Prawo ustala się od miesiąca złożenia prawidłowego wniosku, w granicach okresu zasiłkowego (art. 24 ustawy o świadczeniach rodzinnych).',
    fee: 'Brak opłaty za wniosek. Świadczenie jest wypłacane, jeżeli spełnione są warunki; nie jest „zwrotem kosztów”, które trzeba udokumentować co miesiąc.',
    form: 'Wniosek o świadczenia rodzinne wraz z dokumentami o niepełnosprawności, opiece i rezygnacji z zatrudnienia, jeżeli dotyczy.',
    appeal: 'Od decyzji odmownej przysługuje odwołanie do organu wyższego stopnia za pośrednictwem organu, który wydał decyzję. Termin sprawdź w pouczeniu; KPA art. 129 § 2 przewiduje 14 dni, jeżeli przepis szczególny nie stanowi inaczej.',
    risks: [
      'Świadczenie nie przysługuje automatycznie każdemu rodzicowi dziecka z niepełnosprawnością. Sprawdź przesłanki z art. 17 ustawy.',
      'Organ może przeprowadzić wywiad; odmowa współpracy może skutkować odmową lub wstrzymaniem wypłaty (art. 28).',
      'Nie zgadzaj się na formę rzeczową bez zrozumienia skutków; art. 17a przewiduje wyjątki.'
    ],
    steps: [
      { title: 'Sprawdź przesłanki', detail: 'Ustal, czy opiekujesz się osobą do 18. roku życia z orzeczeniem o znacznym stopniu niepełnosprawności lub innym wskazaniem z art. 17.', citation: sr('17') },
      { title: 'Złóż wniosek w gminie', detail: 'Wniosek składa się do organu właściwego; dołącz dokumenty o niepełnosprawności, opiece i dochodach, jeżeli są wymagane.', citation: sr('23') },
      { title: 'Współpracuj przy wywiadzie', detail: 'Wywiad rodzinny jest częścią postępowania. Odmowa może zablokować wypłatę.', citation: sr('28') },
      { title: 'Odbierz decyzję i sprawdź termin', detail: 'Jeżeli decyzja jest odmowna, sprawdź pouczenie i złóż odwołanie w terminie.', citation: kpa('127') }
    ],
    citations: [sr('16'), sr('17'), sr('17 a'), sr('23'), sr('24'), sr('28'), kpa('127'), kpa('129')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['dziecko-wniosek-swiadczenie-pielegnacyjne', 'dziecko-odwolanie-swiadczenie-pielegnacyjne']
  },
  {
    id: 'dziecko-swiadczenie-wspierajace',
    audience: 'obywatel',
    domain: 'dziecko-niepelnosprawnosc',
    title: 'Świadczenie wspierające z ZUS',
    problem: 'Osoba z niepełnosprawnością ma potrzebę wsparcia i chce ubiegać się o świadczenie wspierające.',
    authority: 'Zakład Ubezpieczeń Społecznych (ZUS).',
    deadline: 'Wniosek składa się nie wcześniej niż w miesiącu, w którym decyzja ustalająca poziom potrzeby wsparcia stała się ostateczna (art. 9 ustawy o świadczeniu wspierającym). Prawo ustala się od miesiąca wniosku, z wyjątkami z art. 26.',
    fee: 'Brak opłaty za wniosek.',
    form: 'Wniosek do ZUS przez profil informacyjny PUE ZUS, bankowość lub inne udostępnione kanały. Wymaga decyzji ustalającej poziom potrzeby wsparcia.',
    appeal: 'Przyznanie świadczenia nie wymaga decyzji (art. 13). Odmowa i inne rozstrzygnięcia mają tryb odwoławczy wskazany przez ZUS; sprawdź pouczenie.',
    risks: [
      'Świadczenie nie jest dla każdej osoby z orzeczeniem. Potrzebna jest decyzja o poziomie potrzeby wsparcia od 70 do 100 punktów (art. 3).',
      'Świadczenie nie przysługuje w sytuacjach z art. 5, m.in. przy pobycie w niektórych placówkach całodobowych.',
      'Nie składaj wniosku przed uzyskaniem ostatecznej decyzji o poziomie potrzeby wsparcia; system może odrzucić wniosek.'
    ],
    steps: [
      { title: 'Uzyskaj decyzję o poziomie potrzeby wsparcia', detail: 'Dotyczy osoby od 18. roku życia; decyzję wydaje właściwy organ na podstawie ustawy o rehabilitacji.', citation: sw('3') },
      { title: 'Sprawdź, czy decyzja jest ostateczna', detail: 'Wniosek o świadczenie można złożyć nie wcześniej niż w miesiącu, w którym decyzja stała się ostateczna.', citation: sw('9') },
      { title: 'Złóż wniosek do ZUS', detail: 'Wskaż dane, rachunek i informacje wymagane przez ZUS. Nie przesyłaj zbędnej dokumentacji medycznej.', citation: sw('9') },
      { title: 'Sprawdź profil i termin uzupełnienia', detail: 'ZUS może wezwać do uzupełnienia w 14 dni; brak odpowiedzi pozostawia wniosek bez rozpatrzenia.', citation: sw('24') }
    ],
    citations: [sw('1'), sw('3'), sw('5'), sw('7'), sw('9'), sw('13'), sw('24'), sw('26')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['dziecko-wniosek-swiadczenie-wspierajace']
  },
  {
    id: 'dziecko-zasilek-pielegnacyjny',
    audience: 'obywatel',
    domain: 'dziecko-niepelnosprawnosc',
    title: 'Zasiłek pielęgnacyjny i dodatki rodzinne',
    problem: 'Dziecko z niepełnosprawnością, a rodzina potrzebuje wsparcia finansowego z systemu świadczeń rodzinnych.',
    authority: 'Organ właściwy gminy (ośrodek pomocy społecznej / centrum usług społecznych).',
    deadline: 'Wniosek w każdym czasie; prawo ustala się od miesiąca prawidłowego wniosku, w granicach okresu zasiłkowego (art. 24 ustawy o świadczeniach rodzinnych).',
    fee: 'Brak opłaty za wniosek.',
    form: 'Wniosek o świadczenia rodzinne; dołącz orzeczenie o niepełnosprawności dziecka i dokumenty o dochodach, jeżeli są wymagane.',
    appeal: 'Od decyzji przysługuje odwołanie w trybie KPA; termin sprawdź w pouczeniu (KPA art. 129 § 2 — 14 dni, jeżeli przepis szczególny nie stanowi inaczej).',
    risks: [
      'Zasiłek pielęgnacyjny nie jest tym samym co świadczenie pielęgnacyjne. Sprawdź art. 16 i art. 17 ustawy.',
      'Dodatek z tytułu kształcenia i rehabilitacji ma własne warunki wieku i orzeczenia (art. 13).',
      'Nie zakładaj, że dochód jest jedynym kryterium; każdy dodatek ma odrębne przesłanki.'
    ],
    steps: [
      { title: 'Ustal, o które świadczenie chodzi', detail: 'Zasiłek pielęgnacyjny (art. 16), świadczenie pielęgnacyjne (art. 17), dodatki do zasiłku rodzinnego (art. 8–15).', citation: sr('16') },
      { title: 'Zbierz orzeczenie i dane o dochodach', detail: 'Orzeczenie o niepełnosprawności jest kluczowe; dochód sprawdź według definicji z art. 3.', citation: sr('3') },
      { title: 'Złóż wniosek w gminie', detail: 'Organ właściwy ustala prawo i wypłaca świadczenia. Zachowaj potwierdzenie złożenia.', citation: sr('23') },
      { title: 'Sprawdź decyzję i pouczenie', detail: 'Jeżeli decyzja pomija dodatek, wskaż konkretny przepis i złóż odwołanie.', citation: kpa('127') }
    ],
    citations: [sr('2'), sr('3'), sr('8'), sr('13'), sr('16'), sr('17'), sr('23'), kpa('127'), kpa('129')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['dziecko-wniosek-zasilek-pielegnacyjny']
  },
  {
    id: 'rodzina-wladza-rodzicielska',
    audience: 'obywatel',
    domain: 'dziecko-niepelnosprawnosc',
    title: 'Władza rodzicielska: ograniczenie, zawieszenie, pozbawienie, przywrócenie',
    problem: 'Sąd opiekuńczy rozważa zmianę władzy rodzicielskiej albo już wydał postanowienie, a Ty chcesz zrozumieć drogę i granice.',
    authority: 'Sąd opiekuńczy (wydział rodzinny) właściwy dla miejsca zamieszkania dziecka.',
    deadline: 'Nie ma jednego terminu na złożenie wniosku. Zażalenie na postanowienie sądu opiekuńczego ma termin wskazany w pouczeniu i KPC; sprawdź go przed złożeniem.',
    fee: 'Opłatę sądową sprawdź w aktualnej ustawie o kosztach sądowych w sprawach cywilnych (poza korpusem). Nie podajemy kwot bez źródła.',
    form: 'Wniosek do sądu opiekuńczego z opisem sytuacji dziecka, dotychczasowych działań i konkretnym żądaniem. Dołącz dokumenty i wskaż dowody.',
    appeal: 'Na postanowienie sądu opiekuńczego co do zasady przysługuje zażalenie; termin i zakres sprawdź w pouczeniu oraz KPC.',
    risks: [
      'Pozbawienie lub zawieszenie władzy rodzicielskiej to nie „kara” dla rodzica, lecz środek ochrony dobra dziecka (art. 109–111 KRO).',
      'Sąd może wydać zarządzenia tymczasowe i skierować rodzinę do pracy z asystentem; nie ignoruj wezwań.',
      'Nie opisuj drugiego rodzica obraźliwie. Pisz o faktach, potrzebach dziecka i dowodach.'
    ],
    steps: [
      { title: 'Ustal, czego dotyczy sprawa', detail: 'Ograniczenie, zawieszenie, pozbawienie czy przywrócenie władzy mają różne przesłanki. Przeczytaj postanowienie i pouczenie.', citation: kro('109') },
      { title: 'Zbierz dowody o dobru dziecka', detail: 'Opisz opiekę, bezpieczeństwo, edukację, leczenie i relacje. Wskaż świadków i dokumenty, nie diagnozy bez związku.', citation: kro('95') },
      { title: 'Złóż wniosek lub odpowiedź', detail: 'Sformułuj konkretne żądanie i wskaż, dlaczego jest zgodne z dobrem dziecka. Skorzystaj z pomocy prawnika, jeśli sprawa jest sporna.', citation: kro('107') },
      { title: 'Sprawdź postanowienie i termin', detail: 'Zażalenie lub dalsze kroki zależą od rodzaju postanowienia. Nie zgaduj terminu — sprawdź pouczenie.', citation: kro('111') }
    ],
    citations: [kro('95'), kro('97'), kro('107'), kro('109'), kro('110'), kro('111'), kro('112')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['rodzina-wniosek-wladza-rodzicielska']
  },
  {
    id: 'rodzina-kontakty',
    audience: 'obywatel',
    domain: 'dziecko-niepelnosprawnosc',
    title: 'Kontakty z dzieckiem: porozumienie, mediacja, sąd',
    problem: 'Rodzice nie mieszkają razem i nie potrafią ustalić kontaktów z dzieckiem. Chcesz przygotować porozumienie albo wniosek do sądu.',
    authority: 'Rodzice (porozumienie) albo sąd opiekuńczy (gdy brak porozumienia). Mediator może pomóc poza sądem.',
    deadline: 'Brak terminu na samo porozumienie. Wniosek do sądu można złożyć, gdy porozumienie jest niemożliwe. Terminy zażalenia sprawdź w pouczeniu.',
    fee: 'Mediacja może być płatna; opłatę sądową sprawdź w aktualnej ustawie o kosztach sądowych (poza korpusem).',
    form: 'Pisemne porozumienie rodziców albo wniosek do sądu opiekuńczego o określenie kontaktów. Wskaż konkretne dni, godziny, miejsce i sposób komunikacji.',
    appeal: 'Postanowienie o kontaktach zaskarża się zgodnie z pouczeniem; sprawdź termin i właściwy sąd.',
    risks: [
      'Kontakty mają służyć dziecku, nie „wygranej” rodzica. Nie uzależniaj ich od alimentów.',
      'Sąd może ograniczyć kontakt, jeżeli wymaga tego dobro dziecka (art. 113 i następne KRO).',
      'Nie przenoś konfliktu na dziecko i nie pytaj go, z kim chce mieszkać w sposób, który go obciąża.'
    ],
    steps: [
      { title: 'Sprawdź prawo do kontaktów', detail: 'Kontakty obejmują odwiedziny, spotkania, zabieranie dziecka i komunikację na odległość (art. 113 i następne KRO).', citation: kro('113') },
      { title: 'Napisz porozumienie', detail: 'Ustal konkretny harmonogram i zasady zmian. Porozumienie powinno być zgodne z dobrem dziecka.', citation: kro('113') },
      { title: 'Rozważ mediację', detail: 'Mediacja może pomóc wypracować plan bez postępowania. Sprawdź, czy mediator jest dostępny i jaki jest koszt.', citation: kro('113') },
      { title: 'Złóż wniosek do sądu', detail: 'Gdy porozumienie nie jest możliwe, sąd określa sposób kontaktów. Dołącz propozycję harmonogramu i dowody.', citation: kro('107') }
    ],
    citations: [kro('107'), kro('113'), kro('113'), kro('113')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['rodzina-wniosek-kontakty']
  },
  {
    id: 'rodzina-alimenty-fundusz',
    audience: 'obywatel',
    domain: 'dziecko-niepelnosprawnosc',
    title: 'Alimenty i świadczenia z funduszu alimentacyjnego',
    problem: 'Dziecko nie otrzymuje alimentów albo egzekucja jest bezskuteczna. Chcesz dochodzić alimentów lub świadczenia z funduszu.',
    authority: 'Sąd rodzinny (alimenty); organ właściwy wierzyciela w gminie (fundusz alimentacyjny).',
    deadline: 'Brak terminu na pozew o alimenty; roszczenia alimentacyjne przedawniają się po 3 latach (art. 137 KRO). Wniosek o fundusz złóż po uzyskaniu zaświadczenia o bezskuteczności egzekucji.',
    fee: 'Opłatę sądową sprawdź w ustawie o kosztach sądowych (poza korpusem). Wniosek o fundusz alimentacyjny nie wymaga opłaty.',
    form: 'Pozew o alimenty do sądu rodzinnego albo wniosek do gminy o świadczenia z funduszu. Dołącz orzeczenie/ugodę i zaświadczenie komornika.',
    appeal: 'Od decyzji w sprawie funduszu przysługuje odwołanie w trybie KPA. Termin sprawdź w pouczeniu.',
    risks: [
      'Fundusz nie zastępuje alimentów na stałe; dłużnik może być zobowiązany do zwrotu wypłaconych kwot (art. 27 ustawy o funduszu).',
      'Świadczenie z funduszu ma maksymalny limit ustawowy; nie zakładaj, że pokryje całe alimenty.',
      'Nie składaj wniosku bez zaświadczenia o bezskuteczności egzekucji, jeśli jest wymagane.'
    ],
    steps: [
      { title: 'Ustal wysokość i podstawę alimentów', detail: 'Zakres zależy od usprawiedliwionych potrzeb dziecka i możliwości zobowiązanego (art. 135 KRO).', citation: kro('135') },
      { title: 'Rozważ pozew lub zmianę orzeczenia', detail: 'Przy zmianie stosunków można żądać zmiany orzeczenia (art. 138 KRO).', citation: kro('138') },
      { title: 'Uzyskaj zaświadczenie o bezskuteczności egzekucji', detail: 'Dla funduszu potrzebne jest zaświadczenie organu egzekucyjnego; sprawdź jego aktualny wzór.', citation: fa('3') },
      { title: 'Złóż wniosek w gminie', detail: 'Wniosek składa osoba uprawniona lub przedstawiciel ustawowy. Dołącz dokumenty i zaświadczenie.', citation: fa('15') }
    ],
    citations: [kro('133'), kro('135'), kro('137'), kro('138'), fa('2'), fa('3'), fa('9'), fa('10'), fa('15')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['rod-pozew-alimenty', 'rodzina-wniosek-fundusz-alimentacyjny']
  },
  {
    id: 'rodzina-przemoc-niebieska-karta',
    audience: 'obywatel',
    domain: 'dziecko-niepelnosprawnosc',
    title: 'Przemoc domowa wobec dziecka i procedura Niebieska Karta',
    problem: 'Dziecko lub osoba w rodzinie doświadcza przemocy. Potrzebujesz bezpiecznej ścieżki pomocy i informacji o procedurze.',
    authority: 'Policja, prokurator, ośrodek pomocy społecznej, zespół interdyscyplinarny, placówki wsparcia. W zagrożeniu życia — 112.',
    deadline: 'W zagrożeniu życia dzwoń pod 112 natychmiast. Nie czekaj na dokumenty. Zawiadomienie o przestępstwie nie ma jednego terminu, ale dowody znikają szybko.',
    fee: 'Pomoc w ramach procedury jest bezpłatna; nie płacisz za zgłoszenie przemocy.',
    form: 'Zgłoszenie ustne lub pisemne do Policji/prokuratury, ośrodka pomocy społecznej lub szkoły. Procedura „Niebieskie Karty” jest wszczynana przez uprawnione podmioty, nie wymaga zgody osoby doznającej przemocy (art. 9d).',
    appeal: 'Brak „odwołania” od samego zgłoszenia. Jeżeli organ odmawia pomocy lub bezczynnie milczy, możesz złożyć skargę lub ponaglenie; sprawdź właściwy tryb.',
    risks: [
      'Nie konfrontuj osoby stosującej przemoc na podstawie poradnika. Bezpieczeństwo planuj z Policją lub specjalistą.',
      'Nie publikuj danych dziecka ani szczegółów sprawy. To dane wrażliwe.',
      'Nie obiecuj, że „sprawa na pewno skończy się odebraniem dziecka” — decyzje podejmuje sąd i organy.'
    ],
    steps: [
      { title: 'Zapewnij bezpieczeństwo', detail: 'W bezpośrednim zagrożeniu dzwoń pod 112. Zabezpiecz dziecko i siebie; nie zostawiaj dowodów bez kopii.', citation: pd('3') },
      { title: 'Zgłoś przemoc', detail: 'Zgłoszenie może przyjąć Policja, prokurator, ośrodek pomocy społecznej lub inny uprawniony podmiot. Osoby zawodowe mają obowiązek zawiadomienia w określonych przypadkach.', citation: pd('12') },
      { title: 'Poznaj procedurę', detail: 'Procedura „Niebieskie Karty” obejmuje działania zespołu interdyscyplinarnego i grup diagnostyczno-pomocowych; nie wymaga zgody osoby doznającej przemocy.', citation: pd('9 d') },
      { title: 'Uzyskaj wsparcie', detail: 'Pomoc obejmuje poradnictwo, interwencję kryzysową, schronienie i badanie lekarskie. Sprawdź lokalne placówki.', citation: pd('3') }
    ],
    citations: [pd('2'), pd('3'), pd('9 a'), pd('9 b'), pd('9 d'), pd('12')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['rodzina-zawiadomienie-przemoc']
  },
  {
    id: 'rodzina-piecza-zastepcza',
    audience: 'obywatel',
    domain: 'dziecko-niepelnosprawnosc',
    title: 'Piecza zastępcza: umieszczenie, kontakt i powrót do rodziny',
    problem: 'Dziecko może być umieszczone w pieczy zastępczej albo już tam przebywa. Chcesz zrozumieć decyzję i kontakty z rodziną.',
    authority: 'Sąd opiekuńczy decyduje o umieszczeniu; starosta i powiatowe centrum pomocy rodzinie organizują pieczę i finansowanie.',
    deadline: 'Umieszczenie zwykle następuje na podstawie orzeczenia sądu; w pilnych przypadkach ustawa przewiduje wyjątki (art. 35). Kontakty i powrót do rodziny planuje sąd i zespół.',
    fee: 'Brak opłaty za sam wniosek do sądu opiekuńczego; opłatę sądową sprawdź w aktualnej ustawie (poza korpusem).',
    form: 'Wniosek do sądu opiekuńczego lub pismo do powiatowego centrum pomocy rodzinie. Wskaż sytuację dziecka, krewnych i propozycję wsparcia.',
    appeal: 'Postanowienie sądu opiekuńczego zaskarża się zgodnie z pouczeniem; sprawdź termin.',
    risks: [
      'Piecza zastępcza ma charakter czasowy i służy powrotowi dziecka do rodziny, jeżeli jest to zgodne z dobrem dziecka (art. 4).',
      'Kontakty z rodziną są prawem i obowiązkiem, chyba że sąd je ograniczy lub zakazuje.',
      'Nie przedstawiaj siebie jako „gotowego rodzica zastępczego” bez spełnienia wymogów ustawowych; sprawdź art. 40 i następne.'
    ],
    steps: [
      { title: 'Sprawdź, czy jest orzeczenie sądu', detail: 'Umieszczenie w pieczy zwykle wymaga orzeczenia sądu; wyjątki z art. 35 sprawdź w konkretnej sprawie.', citation: pz('35') },
      { title: 'Poznaj prawa dziecka', detail: 'Dziecko ma prawo do wychowania w rodzinie, powrotu do rodziny i kontaktów, z wyjątkami ustawowymi.', citation: pz('4') },
      { title: 'Ustal plan pracy z rodziną', detail: 'Asystent rodziny i powiatowe centrum pomocy rodzinie przygotowują plan; pytaj o konkretne kroki i terminy.', citation: pz('15') },
      { title: 'Utrzymuj kontakt i dokumentuj', detail: 'Realizuj ustalenia sądu i dokumentuj kontakty. Nie utrudniaj pracy organów, jeśli chcesz powrotu dziecka.', citation: pz('4 a') }
    ],
    citations: [pz('4'), pz('4 a'), pz('15'), pz('35'), pz('38')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['rodzina-wniosek-piecza-kontakt']
  },
  {
    id: 'rodzina-pracujacy-rodzic',
    audience: 'oba',
    domain: 'dziecko-niepelnosprawnosc',
    title: 'Pracujący rodzic dziecka z niepełnosprawnością — wybrane uprawnienia',
    problem: 'Łączysz pracę z opieką nad dzieckiem z niepełnosprawnością i chcesz sprawdzić urlopy, zwolnienia i ochronę.',
    authority: 'Pracodawca; w sporze — Państwowa Inspekcja Pracy lub sąd pracy.',
    deadline: 'Wnioski urlopowe i o zwolnienie złóż zgodnie z przepisami i regulaminem pracy; nie odkładaj zgłoszenia, jeśli chcesz skorzystać z uprawnienia w danym roku.',
    fee: 'Brak opłaty za wniosek do pracodawcy.',
    form: 'Wniosek pisemny lub elektroniczny do pracodawcy. Wskaż podstawę, okres i wymiar; dołącz dokumenty tylko w zakresie wymaganym.',
    appeal: 'Odmowa pracodawcy — rozważ wystąpienie do PIP lub roszczenie do sądu pracy; sprawdź termin i stan faktyczny z prawnikiem.',
    risks: [
      'Uprawnienia zależą od stażu, wymiaru etatu i wieku dziecka. Nie zakładaj, że przysługują bez spełnienia warunków.',
      'Art. 188 daje 16 godzin albo 2 dni, ale nie jest to automatyczny urlop „na żądanie” bez zgłoszenia.',
      'Nie ujawniaj diagnozy dziecka szerszemu gronu, niż wymaga tego pracodawca. Dane o zdrowiu są szczególnie chronione.'
    ],
    steps: [
      { title: 'Sprawdź wymiar i warunki', detail: 'Urlop wychowawczy, zwolnienie 2 dni/16 godzin i ochrona przed nadgodzinami mają odrębne warunki.', citation: kp('188') },
      { title: 'Złóż wniosek', detail: 'Wskaż podstawę i okres. Pracodawca powinien potwierdzić przyjęcie wniosku.', citation: kp('186') },
      { title: 'Pamiętaj o ochronie', detail: 'Pracownika wychowującego dziecko do 8. roku życia nie wolno bez zgody zatrudniać w nadgodzinach, w porze nocnej ani delegować.', citation: kp('178') },
      { title: 'Zbierz dokumenty w razie sporu', detail: 'Zachowaj wniosek, odpowiedź i listy obecności. W sporze skontaktuj się z PIP lub prawnikiem.', citation: kp('189') }
    ],
    citations: [kp('148'), kp('178'), kp('186'), kp('188'), kp('189')],
    risk: 'elevated',
    updatedAt: D,
    templateIds: ['rodzina-wniosek-urlop-opieka']
  }
];


