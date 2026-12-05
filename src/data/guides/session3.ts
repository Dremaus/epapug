import type { Citation, Guide } from '../../lib/types';

/**
 * Procedury dodane w sesji 3. Każdy cytat sprawdzony w korpusie; terminy przepisane z treści artykułów.
 * Opłat sądowych nie podajemy — ustawy o kosztach sądowych nie ma w korpusie.
 */

const c = (actSlug: string, actShort: string, article: string): Citation => ({ actSlug, actShort, article });
const kpk = (a: string) => c('kpk', 'KPK', a);
const kk = (a: string) => c('kk', 'KK', a);
const kkw = (a: string) => c('kkw', 'KKW', a);
const kpkw = (a: string) => c('kpk-wykroczenia', 'KPKW', a);
const kw = (a: string) => c('kw', 'KW', a);
const kro = (a: string) => c('kro', 'KRO', a);
const kc = (a: string) => c('kc', 'KC', a);
const kpc = (a: string) => c('kpc', 'KPC', a);
const kpa = (a: string) => c('kpa', 'KPA', a);
const ppsa = (a: string) => c('ppsa', 'PPSA', a);
const kp = (a: string) => c('kp', 'KP', a);
const sus = (a: string) => c('system-ubezpieczen-spolecznych', 'Ustawa o systemie ubezpieczeń społecznych', a);

const D = '2026-12-05';
const COURT_FEE = 'Opłatę sprawdź w aktualnej ustawie o kosztach sądowych (poza korpusem ePapug). Nie podajemy kwot bez źródła.';

export const SESSION3_GUIDES: Guide[] = [
  // ——— Karne ———
  {
    id: 'karne-wniosek-dowodowy',
    audience: 'obywatel',
    domain: 'karne',
    title: 'Wniosek dowodowy w sprawie karnej',
    problem: 'Chcesz, żeby sąd lub prokurator przeprowadził dowód: przesłuchał świadka, powołał biegłego, zabezpieczył nagranie.',
    authority: 'Sąd albo prokurator prowadzący postępowanie.',
    deadline: 'Brak jednego terminu. Po doręczeniu aktu oskarżenia sąd wzywa do składania wniosków dowodowych w terminie 7 dni (art. 338 § 1 KPK).',
    fee: 'Złożenie wniosku nie wymaga opłaty; koszty dowodu (np. opinii biegłego) mogą obciążyć stronę w wyroku — sprawdź aktualne przepisy.',
    form: 'Pisemnie albo ustnie do protokołu. Wniosek wskazuje dowód i okoliczności, które mają zostać udowodnione (art. 169 § 1 KPK).',
    appeal: 'Postanowienie oddalające wniosek dowodowy zwykle nie podlega osobnemu zaskarżeniu; zarzut można podnieść w środku odwoławczym od wyroku — zapytaj obrońcę.',
    risks: [
      'Wniosek bez tezy dowodowej może zostać oddalony (art. 170 § 1 KPK).',
      'Nagrania monitoringu bywają kasowane po krótkim czasie — działaj szybko.',
      'Zgłaszanie dowodów może ujawnić Twoją strategię; skonsultuj kolejność z obrońcą.'
    ],
    steps: [
      { title: 'Ustal etap sprawy', detail: 'Postępowanie przygotowawcze (prokurator/Policja) czy sądowe. Od etapu zależy adresat.', citation: kpk('315') },
      { title: 'Oznacz dowód i tezę', detail: 'Wskaż, co ma być przeprowadzone i jaki fakt ma potwierdzić.', citation: kpk('169') },
      { title: 'Sprawdź przesłanki oddalenia', detail: 'Dowód niedopuszczalny, bez znaczenia, nieprzydatny albo zmierzający do przedłużenia postępowania.', citation: kpk('170') },
      { title: 'Złóż wniosek i pilnuj terminu z wezwania', detail: 'Po doręczeniu aktu oskarżenia sprawdź termin 7 dni z wezwania.', citation: kpk('338') }
    ],
    citations: [kpk('167'), kpk('169'), kpk('170'), kpk('315'), kpk('338'), kpk('193')],
    risk: 'elevated',
    updatedAt: D,
    templateIds: ['karne-wniosek-dowodowy', 'karne-wniosek-przesluchanie-swiadka', 'karne-wniosek-opinia-bieglego', 'karne-wniosek-konfrontacja-okazanie', 'karne-wniosek-czynnosci-sledztwa']
  },
  {
    id: 'karne-srodki-zapobiegawcze',
    audience: 'obywatel',
    domain: 'karne',
    title: 'Środki zapobiegawcze: areszt, dozór, poręczenie',
    problem: 'Wobec Ciebie lub bliskiej osoby zastosowano tymczasowe aresztowanie albo inny środek zapobiegawczy.',
    authority: 'Prokurator w postępowaniu przygotowawczym; po wniesieniu aktu oskarżenia — sąd.',
    deadline: 'Zażalenie: 7 dni od ogłoszenia lub doręczenia postanowienia (art. 460 KPK). Wniosek o uchylenie lub zmianę: w każdym czasie; rozstrzygnięcie najpóźniej w 3 dni (art. 254 § 1 KPK).',
    fee: 'Zażalenie i wniosek nie wymagają opłaty w treści cytowanych przepisów; sprawdź aktualne przepisy o kosztach.',
    form: 'Pisemnie. Najczęściej przez obrońcę.',
    appeal: 'Na postanowienie w przedmiocie środka zapobiegawczego przysługuje zażalenie na zasadach ogólnych (art. 252 § 1 KPK).',
    risks: [
      'Sprawa wysokiego ryzyka — wolność osobista. Działaj z obrońcą.',
      'Areszt nie jest stosowany, gdy wystarcza inny środek (art. 257 § 1 KPK) — to argument, nie gwarancja.',
      'Przedmiot poręczenia majątkowego nie może pochodzić z przestępstwa (art. 266 § 1a KPK).'
    ],
    steps: [
      { title: 'Ustal podstawę środka', detail: 'Środki stosuje się, by zabezpieczyć prawidłowy tok postępowania (art. 249 § 1 KPK). Przeczytaj uzasadnienie postanowienia.', citation: kpk('249') },
      { title: 'Zażalenie w 7 dni', detail: 'Policz termin od ogłoszenia lub doręczenia postanowienia.', citation: kpk('460') },
      { title: 'Wniosek o uchylenie lub zmianę', detail: 'Gdy przyczyny ustały lub powstały nowe okoliczności — w każdym czasie.', citation: kpk('254') },
      { title: 'Zaproponuj łagodniejszy środek', detail: 'Np. dozór, poręczenie majątkowe — z dokumentami o pracy, rodzinie, miejscu zamieszkania.', citation: kpk('257') }
    ],
    citations: [kpk('249'), kpk('252'), kpk('253'), kpk('254'), kpk('257'), kpk('266'), kpk('460')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['karne-uchylenie-zmiana-srodka', 'karne-zazalenie-srodek-zapobiegawczy', 'karne-poreczenie-majatkowe', 'karne-widzenie-areszt']
  },
  {
    id: 'karne-pokrzywdzony-w-procesie',
    audience: 'obywatel',
    domain: 'karne',
    title: 'Pokrzywdzony w procesie: oskarżyciel posiłkowy i naprawienie szkody',
    problem: 'Jesteś pokrzywdzonym, prokurator wniósł akt oskarżenia i chcesz aktywnie uczestniczyć w sprawie oraz odzyskać szkodę.',
    authority: 'Sąd, do którego wniesiono akt oskarżenia.',
    deadline:
      'Oświadczenie o działaniu jako oskarżyciel posiłkowy — do rozpoczęcia przewodu sądowego na rozprawie głównej (art. 54 § 1 KPK). Wniosek o naprawienie szkody — do zamknięcia przewodu sądowego (art. 49a KPK).',
    fee: 'Sprawdź aktualne przepisy o kosztach; jako strona możesz ponosić koszty w razie niekorzystnego wyniku.',
    form: 'Pisemnie albo ustnie na rozprawie.',
    appeal: 'Jako strona możesz wnieść apelację od wyroku (art. 444 § 1 KPK).',
    risks: [
      'Status strony to także obowiązki: stawiennictwo i ryzyko kosztów.',
      'Obowiązek naprawienia szkody sąd orzeka tylko w razie skazania (art. 46 § 1 KK).',
      'Spóźnione oświadczenie zamyka drogę do roli oskarżyciela posiłkowego w tej instancji.'
    ],
    steps: [
      { title: 'Sprawdź status pokrzywdzonego', detail: 'Pokrzywdzony to osoba, której dobro prawne zostało bezpośrednio naruszone lub zagrożone.', citation: kpk('49') },
      { title: 'Złóż oświadczenie w terminie', detail: 'Do rozpoczęcia przewodu sądowego.', citation: kpk('54') },
      { title: 'Zgłoś wniosek o naprawienie szkody', detail: 'Z kwotą i dowodami — do zamknięcia przewodu.', citation: kpk('49a') },
      { title: 'Rozważ pełnomocnika', detail: 'Także z urzędu, jeżeli nie możesz ponieść kosztów.', citation: kpk('88') }
    ],
    citations: [kpk('49'), kpk('53'), kpk('54'), kpk('49a'), kk('46'), kpk('87'), kpk('88')],
    risk: 'elevated',
    updatedAt: D,
    templateIds: ['karne-oskarzyciel-posilkowy', 'karne-naprawienie-szkody', 'karne-pelnomocnik-z-urzedu']
  },
  {
    id: 'karne-zakonczenie-bez-rozprawy',
    audience: 'obywatel',
    domain: 'karne',
    title: 'Skazanie bez postępowania dowodowego i umorzenie',
    problem: 'Rozważasz dobrowolne poddanie się karze albo uważasz, że postępowanie powinno zostać umorzone.',
    authority: 'Sąd rozpoznający sprawę; w postępowaniu przygotowawczym — prokurator.',
    deadline: 'Art. 338a KPK — przed doręczeniem zawiadomienia o terminie rozprawy. Art. 387 KPK — do zakończenia pierwszego przesłuchania wszystkich oskarżonych na rozprawie.',
    fee: 'Wyrok skazujący wiąże się z kosztami postępowania — sprawdź aktualne przepisy.',
    form: 'Pisemny wniosek (art. 338a) albo wniosek na rozprawie (art. 387).',
    appeal: 'Zakres apelacji od wyroku wydanego na wniosek oskarżonego jest ograniczony — zapytaj obrońcę przed złożeniem wniosku.',
    risks: [
      'To zgoda na skazanie — skutki są trwałe (m.in. wpis do rejestru karnego).',
      'Wniosek dotyczy przestępstw zagrożonych karą nieprzekraczającą 15 lat.',
      'Wniosek o umorzenie nie wiąże organu; przesłanki ocenia organ.'
    ],
    steps: [
      { title: 'Oceń przesłanki umorzenia', detail: 'Np. czynu nie popełniono, przedawnienie karalności.', citation: kpk('17') },
      { title: 'Rozważ wniosek przed rozprawą', detail: 'Przed doręczeniem zawiadomienia o terminie rozprawy.', citation: kpk('338a') },
      { title: 'Albo na rozprawie', detail: 'Do zakończenia pierwszego przesłuchania wszystkich oskarżonych.', citation: kpk('387') }
    ],
    citations: [kpk('17'), kpk('338a'), kpk('387'), kpk('335')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['karne-wniosek-338a', 'karne-wniosek-387', 'karne-wniosek-umorzenie']
  },
  {
    id: 'karne-wykonanie-kary',
    audience: 'obywatel',
    domain: 'karne',
    title: 'Wykonanie kary: odroczenie, przerwa, dozór, warunkowe zwolnienie',
    problem: 'Zapadł prawomocny wyrok i chcesz wiedzieć, jakie wnioski możesz złożyć w postępowaniu wykonawczym.',
    authority: 'Sąd właściwy w postępowaniu wykonawczym; sąd penitencjarny (przerwa, dozór, warunkowe zwolnienie).',
    deadline:
      'Warunkowe zwolnienie: po odbyciu części kary z art. 78 KK; po odmowie — kolejny wniosek nie wcześniej niż po 6 miesiącach albo roku (art. 161 § 3–4 KKW). Odroczenie i przerwa: przepisy w korpusie nie wskazują terminu złożenia — sprawdź.',
    fee: 'Sprawdź aktualne przepisy o kosztach postępowania wykonawczego.',
    form: 'Pisemny wniosek skazanego lub obrońcy (art. 6 § 1 KKW).',
    appeal: 'Na postanowienia w postępowaniu wykonawczym zażalenie przysługuje w wypadkach wskazanych w ustawie (art. 6 § 1 KKW) — sprawdź pouczenie.',
    risks: [
      'Złożenie wniosku nie zwalnia z obowiązku stawienia się do zakładu, dopóki sąd nie rozstrzygnie.',
      'Dozór elektroniczny wymaga zgody pełnoletnich domowników (art. 43h § 3 KKW, przywołany w art. 43ld).',
      'Grzywnę można rozłożyć na raty, ale zaległości mają skutki — sprawdź przepisy.'
    ],
    steps: [
      { title: 'Odroczenie', detail: 'Choroba (art. 150) albo zbyt ciężkie skutki dla skazanego lub rodziny (art. 151) — do roku, w szczególnych wypadkach dłużej.', citation: kkw('151') },
      { title: 'Przerwa', detail: 'W razie choroby albo z ważnych względów rodzinnych lub osobistych.', citation: kkw('153') },
      { title: 'Dozór elektroniczny', detail: 'Wniosek pisemny z uzasadnieniem i zgodą domowników.', citation: kkw('43ld') },
      { title: 'Warunkowe zwolnienie', detail: 'Postawa, zachowanie, warunki osobiste; po odbyciu wymaganej części kary.', citation: kk('77') },
      { title: 'Grzywna na raty', detail: 'Do roku, w wypadkach szczególnych do 3 lat.', citation: kkw('49') }
    ],
    citations: [kkw('6'), kkw('49'), kkw('150'), kkw('151'), kkw('153'), kkw('161'), kkw('43la'), kkw('43lc'), kkw('43ld'), kk('77'), kk('78'), kk('107')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['karne-odroczenie-kary', 'karne-przerwa-w-karze', 'karne-dozor-elektroniczny', 'karne-warunkowe-zwolnienie', 'karne-raty-grzywny', 'karne-zatarcie-skazania']
  },
  {
    id: 'karne-wykroczenia-po-mandacie',
    audience: 'obywatel',
    domain: 'karne',
    title: 'Wykroczenia: uchylenie mandatu, apelacja, przedawnienie',
    problem: 'Przyjąłeś mandat i uważasz, że nałożono go niezgodnie z prawem, albo zapadł wyrok w sprawie o wykroczenie.',
    authority: 'Sąd właściwy w sprawach o wykroczenia; apelację rozpoznaje sąd odwoławczy.',
    deadline: 'Uchylenie mandatu: 7 dni od uprawomocnienia (art. 101 § 1 KPKW). Apelacja: 7 dni od otrzymania wyroku z uzasadnieniem (art. 105 § 1 KPKW).',
    fee: 'Sprawdź aktualne przepisy o kosztach w sprawach o wykroczenia.',
    form: 'Pisemnie.',
    appeal: 'Od wyroku sądu pierwszej instancji stronom służy apelacja (art. 103 § 2 KPKW).',
    risks: [
      'Uchylenie mandatu przysługuje tylko z przyczyn z art. 101 KPKW — to nie jest ogólne odwołanie.',
      'Terminy w sprawach o wykroczenia są krótsze niż w sprawach karnych.',
      'Nie mieszaj: odmowa przyjęcia mandatu (art. 99 KPKW) ≠ sprzeciw od wyroku nakazowego ≠ wniosek o uchylenie mandatu.'
    ],
    steps: [
      { title: 'Sprawdź, czy mandat przyjęto', detail: 'Przed przyjęciem — możesz odmówić (art. 99). Po uprawomocnieniu — tylko wniosek z art. 101.', citation: kpkw('99') },
      { title: 'Wniosek o uchylenie w 7 dni', detail: 'Czyn niebędący wykroczeniem, osoba poniżej 17 lat, naruszenie art. 96.', citation: kpkw('101') },
      { title: 'Apelacja od wyroku', detail: '7 dni od otrzymania wyroku z uzasadnieniem.', citation: kpkw('105') },
      { title: 'Sprawdź przedawnienie', detail: 'Rok od czynu; 2 lata od końca tego okresu, gdy wszczęto postępowanie.', citation: kw('45') }
    ],
    citations: [kpkw('99'), kpkw('101'), kpkw('96'), kpkw('103'), kpkw('105'), kpkw('5'), kw('45')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['karne-uchylenie-mandatu', 'karne-apelacja-wykroczenia', 'karne-umorzenie-przedawnienie-wykroczenia', 'odmowa-przyjecia-mandatu']
  },
  {
    id: 'karne-przebieg-postepowania',
    audience: 'obywatel',
    domain: 'karne',
    title: 'Przebieg postępowania: wyłączenie, protokół, rzeczy, zażalenia',
    problem: 'Masz wątpliwość co do bezstronności sędziego lub prokuratora, protokół zawiera błędy albo zatrzymano Twoje rzeczy.',
    authority: 'Sąd albo prokurator prowadzący postępowanie; w postępowaniu przygotowawczym zażalenie na przeszukanie rozpoznaje sąd rejonowy (art. 236 § 1 KPK).',
    deadline: 'Zażalenia: 7 dni (art. 460 KPK). Wyłączenie sędziego z art. 41 § 1 KPK — przed rozpoczęciem przewodu sądowego, chyba że przyczyna powstała później (art. 41 § 2 KPK).',
    fee: 'Cytowane przepisy nie przewidują opłaty — sprawdź aktualne przepisy o kosztach.',
    form: 'Pisemnie albo ustnie do protokołu.',
    appeal: 'Na postanowienia dotyczące przeszukania, zatrzymania rzeczy i dowodów rzeczowych przysługuje zażalenie (art. 236 § 1 KPK).',
    risks: [
      'Wniosek o wyłączenie oparty na niezadowoleniu z rozstrzygnięć bywa pozostawiany bez rozpoznania.',
      'Spór o własność rzeczy organ może odesłać do sądu cywilnego (art. 230 § 2 KPK).',
      'Sprostowanie protokołu wymaga wskazania konkretnych nieścisłości.'
    ],
    steps: [
      { title: 'Wyłączenie sędziego lub prokuratora', detail: 'Okoliczność wywołująca uzasadnioną wątpliwość co do bezstronności.', citation: kpk('41') },
      { title: 'Sprostowanie protokołu', detail: 'Wskaż nieścisłości i opuszczenia.', citation: kpk('152') },
      { title: 'Zwrot rzeczy', detail: 'Po stwierdzeniu zbędności dla postępowania — niezwłocznie.', citation: kpk('230') },
      { title: 'Zażalenie', detail: 'Na przeszukanie lub zatrzymanie rzeczy oraz inne postanowienia — 7 dni.', citation: kpk('236') }
    ],
    citations: [kpk('40'), kpk('41'), kpk('42'), kpk('47'), kpk('152'), kpk('230'), kpk('236'), kpk('459'), kpk('460')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['karne-wylaczenie-sedziego', 'karne-wylaczenie-prokuratora', 'karne-sprostowanie-protokolu', 'karne-zwrot-rzeczy', 'karne-zazalenie-przeszukanie', 'karne-zazalenie-postanowienie']
  },
  // ——— Rodzinne ———
  {
    id: 'rod-rozwod',
    audience: 'obywatel',
    domain: 'rodzinne',
    title: 'Rozwód',
    problem: 'Chcesz rozwiązać małżeństwo i uregulować sprawy dzieci.',
    authority: 'Sąd okręgowy (sprawy o prawa niemajątkowe — art. 17 pkt 1 KPC).',
    deadline: 'Brak terminu. Sąd bada przesłanki negatywne (art. 56 § 2–3 KRO).',
    fee: COURT_FEE,
    form: 'Pozew na piśmie z odpisem dla drugiego małżonka.',
    appeal: 'Od wyroku przysługuje apelacja — termin i tryb sprawdź w pouczeniu.',
    risks: [
      'Sprawa wysokiego ryzyka: dzieci, mieszkanie, majątek, alimenty.',
      'Rozwód bez orzekania o winie wymaga zgodnego żądania obojga małżonków (art. 57 § 2 KRO).',
      'Rozwód nie jest dopuszczalny, gdy ucierpiałoby dobro wspólnych małoletnich dzieci (art. 56 § 2 KRO).'
    ],
    steps: [
      { title: 'Oceń rozkład pożycia', detail: 'Rozkład musi być zupełny i trwały.', citation: kro('56') },
      { title: 'Zdecyduj o winie', detail: 'Z orzekaniem o winie albo — zgodnie — bez.', citation: kro('57') },
      { title: 'Przygotuj propozycje co do dzieci', detail: 'Władza rodzicielska, kontakty, alimenty — sąd orzeka o nich w wyroku.', citation: kro('58') },
      { title: 'Złóż pozew w sądzie okręgowym', detail: 'Z aktami stanu cywilnego i odpisem pozwu.', citation: kpc('17') }
    ],
    citations: [kro('56'), kro('57'), kro('58'), kpc('17')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['rod-pozew-rozwod', 'rod-zabezpieczenie-alimentow']
  },
  {
    id: 'rod-dziecko-kontakty-sprawy',
    audience: 'obywatel',
    domain: 'rodzinne',
    title: 'Kontakty z dzieckiem i istotne sprawy dziecka',
    problem: 'Rodzice nie mogą porozumieć się co do kontaktów albo istotnej sprawy dziecka (szkoła, leczenie, wyjazd).',
    authority: 'Sąd opiekuńczy (sąd rejonowy — wydział rodzinny).',
    deadline: 'Brak terminu w cytowanych przepisach; przy pilnych sprawach napisz o terminach we wniosku.',
    fee: COURT_FEE,
    form: 'Wniosek na piśmie.',
    appeal: 'Od postanowienia przysługuje apelacja — sprawdź pouczenie.',
    risks: ['Sąd kieruje się dobrem dziecka, nie interesem rodzica.', 'Konflikt rodziców może wymagać pomocy psychologa lub mediatora.', 'Sprawa wysokiego ryzyka — skonsultuj się z prawnikiem.'],
    steps: [
      { title: 'Kontakty to prawo i obowiązek', detail: 'Niezależnie od władzy rodzicielskiej.', citation: kro('113') },
      { title: 'Istotne sprawy — wspólnie', detail: 'Brak porozumienia rozstrzyga sąd opiekuńczy.', citation: kro('97') },
      { title: 'Zaproponuj konkretne rozwiązanie', detail: 'Harmonogram kontaktów albo konkretną decyzję w sprawie dziecka, z uzasadnieniem.', citation: kro('113') }
    ],
    citations: [kro('97'), kro('113')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['rod-kontakty-z-dzieckiem', 'rod-istotne-sprawy-dziecka']
  },
  {
    id: 'rod-zmiana-alimentow',
    audience: 'obywatel',
    domain: 'rodzinne',
    title: 'Zmiana wysokości alimentów',
    problem: 'Potrzeby dziecka albo możliwości zobowiązanego zmieniły się od poprzedniego wyroku lub ugody.',
    authority: 'Sąd rejonowy (wydział rodzinny); właściwość miejscową sprawdź (art. 27 i 32 KPC).',
    deadline: 'Brak terminu. Roszczenia o świadczenia alimentacyjne przedawniają się z upływem 3 lat (art. 137 § 1 KRO).',
    fee: COURT_FEE,
    form: 'Pozew na piśmie.',
    appeal: 'Od wyroku przysługuje apelacja — sprawdź pouczenie.',
    risks: ['Zmiana wymaga wykazania zmiany stosunków od poprzedniego orzeczenia.', 'Sprawa wysokiego ryzyka.', 'Zabezpieczenie na czas procesu wymaga osobnego wniosku.'],
    steps: [
      { title: 'Porównaj stan „wtedy” i „teraz”', detail: 'Potrzeby uprawnionego i możliwości zobowiązanego.', citation: kro('135') },
      { title: 'Wykaż zmianę stosunków', detail: 'Dokumenty: rachunki, zaświadczenia o dochodach.', citation: kro('138') },
      { title: 'Złóż pozew', detail: 'Z dokładnie określonym żądaniem.', citation: kpc('187') }
    ],
    citations: [kro('135'), kro('137'), kro('138'), kpc('32'), kpc('187')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['rod-zmiana-alimentow', 'rod-pozew-alimenty']
  },
  // ——— Cywilne ———
  {
    id: 'cyw-zaplata',
    audience: 'oba',
    domain: 'cywilne',
    title: 'Dochodzenie zapłaty: wezwanie i pozew',
    problem: 'Ktoś nie zapłacił należności z umowy lub faktury.',
    authority: 'Najpierw dłużnik (wezwanie); potem sąd rejonowy albo okręgowy — zależnie od wartości (art. 16–17 KPC), co do zasady miejsca zamieszkania pozwanego (art. 27 KPC).',
    deadline: 'Przedawnienie: co do zasady 6 lat; dla świadczeń okresowych i związanych z działalnością gospodarczą 3 lata (art. 118 KC).',
    fee: COURT_FEE,
    form: 'Wezwanie — pismo do dłużnika. Pozew — wymogi z art. 187 KPC.',
    appeal: 'Od wyroku przysługuje apelacja — sprawdź pouczenie.',
    risks: ['Przedawnione roszczenie dłużnik może odmówić spełnić (art. 117 § 2 KC).', 'Pozew bez informacji o próbie pozasądowego rozwiązania sporu jest niekompletny.', 'Koszty procesu ponosi co do zasady strona przegrywająca.'],
    steps: [
      { title: 'Wezwij do zapłaty', detail: 'Świadczenie bez terminu powinno być spełnione niezwłocznie po wezwaniu.', citation: kc('455') },
      { title: 'Policz odsetki', detail: 'Za opóźnienie należą się odsetki.', citation: kc('481') },
      { title: 'Sprawdź przedawnienie', detail: '6 albo 3 lata.', citation: kc('118') },
      { title: 'Złóż pozew', detail: 'Żądanie, data wymagalności, fakty, informacja o próbie pozasądowej.', citation: kpc('187') }
    ],
    citations: [kc('455'), kc('476'), kc('481'), kc('117'), kc('118'), kpc('27'), kpc('187')],
    risk: 'elevated',
    updatedAt: D,
    templateIds: ['cyw-wezwanie-do-zaplaty', 'cyw-pozew-o-zaplate', 'cyw-zabezpieczenie-roszczenia']
  },
  {
    id: 'cyw-nakaz-zaplaty',
    audience: 'oba',
    domain: 'cywilne',
    title: 'Dostałem nakaz zapłaty: sprzeciw albo zarzuty',
    problem: 'Sąd doręczył Ci nakaz zapłaty i chcesz się bronić.',
    authority: 'Sąd, który wydał nakaz.',
    deadline: 'Termin jest w nakazie i w pouczeniu — w postępowaniu upominawczym co do zasady dwa tygodnie od doręczenia (przepis o terminie w korpusie scalony z art. 480 KPC). Sprawdź pouczenie.',
    fee: 'Sprzeciw w postępowaniu upominawczym i zarzuty w postępowaniu nakazowym mają różne zasady opłat — sprawdź aktualną ustawę o kosztach sądowych.',
    form: 'Pismo w formie wskazanej w pouczeniu (np. elektronicznie w EPU).',
    appeal: 'Nakaz traci moc w części zaskarżonej sprzeciwem (art. 505 § 2 KPC); sprawa toczy się dalej.',
    risks: ['Brak reakcji w terminie oznacza, że nakaz się uprawomocni.', 'Upominawczy (sprzeciw) ≠ nakazowy (zarzuty) — sprawdź nazwę postępowania w nakazie.', 'Zarzuty zgłasza się przed wdaniem się w spór co do istoty sprawy.'],
    steps: [
      { title: 'Ustal rodzaj nakazu', detail: 'Postępowanie upominawcze albo nakazowe.', citation: kpc('499') },
      { title: 'Upominawczy — sprzeciw', detail: 'Wskaż zakres zaskarżenia i zarzuty.', citation: kpc('505') },
      { title: 'Nakazowy — zarzuty', detail: 'Fakty i dowody na każdy z nich.', citation: kpc('493') },
      { title: 'Pamiętaj o zabezpieczeniu', detail: 'Nakaz nakazowy jest tytułem zabezpieczenia od wydania.', citation: kpc('492') }
    ],
    citations: [kpc('499'), kpc('505'), kpc('485'), kpc('492'), kpc('493')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['cyw-sprzeciw-nakaz-zaplaty', 'cyw-zarzuty-nakaz-nakazowy', 'cyw-pelnomocnik-z-urzedu']
  },
  {
    id: 'cyw-spadek-przyjecie-odrzucenie-dzial',
    audience: 'obywatel',
    domain: 'cywilne',
    title: 'Spadek: przyjęcie, odrzucenie i dział',
    problem: 'Zmarł bliski i musisz zdecydować, czy przyjąć spadek, oraz jak podzielić majątek.',
    authority: 'Oświadczenie: notariusz albo sąd rejonowy miejsca zamieszkania (art. 640 § 1 KPC). Dział: sąd spadku albo umowa spadkobierców.',
    deadline: 'Oświadczenie o przyjęciu lub odrzuceniu — 6 miesięcy od dowiedzenia się o tytule powołania; brak oświadczenia = przyjęcie z dobrodziejstwem inwentarza (art. 1015 KC).',
    fee: COURT_FEE,
    form: 'Oświadczenie z danymi spadkodawcy i tytułem powołania (art. 641 KPC). Wniosek o dział — z postanowieniem o nabyciu spadku (art. 680 KPC).',
    appeal: 'Od postanowień sądu spadku przysługuje apelacja — sprawdź pouczenie.',
    risks: ['Spadek może obejmować długi.', 'Odrzucenie może powołać do spadku Twoich zstępnych.', 'Umowny dział nieruchomości wymaga aktu notarialnego (art. 1037 § 2 KC).'],
    steps: [
      { title: 'Ustal tytuł powołania i datę', detail: 'Od tej daty biegnie 6 miesięcy.', citation: kc('1015') },
      { title: 'Wybierz: przyjęcie albo odrzucenie', detail: 'Przyjęcie proste, z dobrodziejstwem inwentarza albo odrzucenie.', citation: kc('1012') },
      { title: 'Stwierdzenie nabycia spadku', detail: 'Sąd albo notariusz.', citation: kc('1025') },
      { title: 'Dział spadku', detail: 'Umową albo orzeczeniem sądu.', citation: kc('1037') }
    ],
    citations: [kc('1012'), kc('1015'), kc('1025'), kc('1035'), kc('1037'), kpc('640'), kpc('641'), kpc('680')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['cyw-odrzucenie-spadku', 'cyw-stwierdzenie-nabycia-spadku', 'cyw-dzial-spadku']
  },
  {
    id: 'cyw-zachowek',
    audience: 'obywatel',
    domain: 'cywilne',
    title: 'Zachowek',
    problem: 'Spadkodawca pominął Cię w testamencie albo rozdysponował majątek darowiznami.',
    authority: 'Sąd rejonowy albo okręgowy — zależnie od wartości przedmiotu sporu (art. 16–17 KPC).',
    deadline: 'Roszczenia z tytułu zachowku przedawniają się z upływem 5 lat od ogłoszenia testamentu (art. 1007 § 1 KC).',
    fee: COURT_FEE,
    form: 'Pozew o zapłatę (art. 187 KPC).',
    appeal: 'Od wyroku przysługuje apelacja — sprawdź pouczenie.',
    risks: ['Wyliczenie substratu zachowku jest złożone.', 'Sprawa wysokiego ryzyka — konflikt rodzinny i koszty.', 'Termin 5 lat liczy się od ogłoszenia testamentu.'],
    steps: [
      { title: 'Sprawdź uprawnienie', detail: 'Zstępni, małżonek, rodzice — powołani z ustawy.', citation: kc('991') },
      { title: 'Policz termin', detail: '5 lat od ogłoszenia testamentu.', citation: kc('1007') },
      { title: 'Złóż pozew', detail: 'Z wyliczeniem i dowodami.', citation: kpc('187') }
    ],
    citations: [kc('991'), kc('1007'), kpc('187')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['cyw-pozew-zachowek']
  },
  // ——— Administracyjne ———
  {
    id: 'adm-wznowienie',
    audience: 'oba',
    domain: 'administracyjne',
    title: 'Wznowienie postępowania administracyjnego',
    problem: 'Decyzja jest ostateczna, ale ujawniły się okoliczności z art. 145 KPA (np. fałszywe dowody, nowe fakty).',
    authority: 'Organ, który wydał decyzję w pierwszej instancji (art. 148 § 1 KPA).',
    deadline: 'Miesiąc od dnia, w którym strona dowiedziała się o okoliczności stanowiącej podstawę wznowienia (art. 148 § 1 KPA).',
    fee: 'Cytowane przepisy nie przewidują opłaty — sprawdź przepisy szczególne.',
    form: 'Podanie o wznowienie postępowania.',
    appeal: 'Od decyzji w sprawie wznowienia przysługuje odwołanie na zasadach ogólnych — sprawdź pouczenie.',
    risks: ['Podstawy wznowienia są zamknięte (art. 145 § 1 KPA).', 'Termin miesięczny jest krótki.', 'Wznowienie nie wstrzymuje automatycznie wykonania decyzji.'],
    steps: [
      { title: 'Ustal podstawę', detail: 'Wybierz przesłankę z art. 145 § 1 KPA.', citation: kpa('145') },
      { title: 'Policz miesiąc', detail: 'Od dnia, w którym dowiedziałeś się o okoliczności.', citation: kpa('148') },
      { title: 'Złóż podanie do organu I instancji', detail: 'Wznowienie następuje z urzędu lub na żądanie strony.', citation: kpa('147') }
    ],
    citations: [kpa('145'), kpa('147'), kpa('148')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['adm-wznowienie-postepowania']
  },
  {
    id: 'adm-niewaznosc',
    audience: 'oba',
    domain: 'administracyjne',
    title: 'Stwierdzenie nieważności decyzji',
    problem: 'Decyzja ma kwalifikowaną wadę z art. 156 § 1 KPA (np. bez podstawy prawnej, z naruszeniem właściwości).',
    authority: 'Organ wyższego stopnia; gdy decyzję wydał minister lub SKO — ten organ (art. 157 § 1 KPA).',
    deadline: 'Nie stwierdza się nieważności, jeżeli od doręczenia lub ogłoszenia decyzji upłynęło 10 lat albo decyzja wywołała nieodwracalne skutki prawne (art. 156 § 2 KPA).',
    fee: 'Cytowane przepisy nie przewidują opłaty — sprawdź przepisy szczególne.',
    form: 'Wniosek o stwierdzenie nieważności decyzji.',
    appeal: 'Rozstrzygnięcie następuje w drodze decyzji (art. 158 § 1 KPA) — sprawdź pouczenie o środkach.',
    risks: ['Katalog wad jest zamknięty.', 'Upływ 10 lat lub nieodwracalne skutki wyłączają stwierdzenie nieważności.', 'Postępowanie nie służy ponownej ocenie sprawy co do istoty.'],
    steps: [
      { title: 'Wskaż wadę', detail: 'Przesłanka z art. 156 § 1 KPA.', citation: kpa('156') },
      { title: 'Ustal organ', detail: 'Organ wyższego stopnia albo organ z art. 157.', citation: kpa('157') },
      { title: 'Złóż wniosek', detail: 'Rozstrzygnięcie w formie decyzji.', citation: kpa('158') }
    ],
    citations: [kpa('156'), kpa('157'), kpa('158')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['adm-stwierdzenie-niewaznosci']
  },
  {
    id: 'adm-skarga-wsa',
    audience: 'oba',
    domain: 'administracyjne',
    title: 'Skarga do wojewódzkiego sądu administracyjnego',
    problem: 'Organ II instancji utrzymał decyzję, z którą się nie zgadzasz.',
    authority: 'WSA, za pośrednictwem organu, którego działanie jest zaskarżane (art. 54 § 1 PPSA).',
    deadline: '30 dni od doręczenia rozstrzygnięcia w sprawie (art. 53 § 1 PPSA).',
    fee: 'Wpis sądowy — sprawdź aktualne przepisy wykonawcze (poza korpusem).',
    form: 'Skarga z elementami z art. 57 § 1 PPSA.',
    appeal: 'Od wyroku WSA przysługuje skarga kasacyjna do NSA — przymus adwokacko-radcowski, sprawdź pouczenie.',
    risks: ['Skarga wymaga wyczerpania środków zaskarżenia (art. 52 § 1 PPSA).', 'Skargę wnosi się przez organ, nie bezpośrednio do sądu.', 'Brak wpisu skutkuje odrzuceniem.'],
    steps: [
      { title: 'Wyczerpaj środki zaskarżenia', detail: 'Najpierw odwołanie lub zażalenie.', citation: ppsa('52') },
      { title: 'Policz 30 dni', detail: 'Od doręczenia rozstrzygnięcia.', citation: ppsa('53') },
      { title: 'Złóż skargę przez organ', detail: 'Za pośrednictwem organu.', citation: ppsa('54') },
      { title: 'Sprawdź elementy skargi', detail: 'Wskazanie aktu, organu, zarzutów.', citation: ppsa('57') }
    ],
    citations: [ppsa('3'), ppsa('50'), ppsa('52'), ppsa('53'), ppsa('54'), ppsa('57')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['adm-skarga-do-wsa', 'adm-wstrzymanie-wykonania']
  },
  {
    id: 'adm-bezczynnosc-wsa',
    audience: 'oba',
    domain: 'administracyjne',
    title: 'Bezczynność organu: od ponaglenia do skargi do WSA',
    problem: 'Organ nie załatwia sprawy w terminie albo prowadzi ją przewlekle.',
    authority: 'Ponaglenie — organ wyższego stopnia za pośrednictwem organu prowadzącego (art. 37 KPA). Skarga — WSA.',
    deadline: 'Skargę na bezczynność lub przewlekłość można wnieść w każdym czasie po wniesieniu ponaglenia (art. 53 § 2b PPSA).',
    fee: 'Wpis od skargi — sprawdź aktualne przepisy (poza korpusem).',
    form: 'Ponaglenie z uzasadnieniem; skarga do WSA.',
    appeal: 'Od wyroku WSA — skarga kasacyjna do NSA.',
    risks: ['Bez ponaglenia skarga na bezczynność jest przedwczesna.', 'Skarga nie zastępuje rozstrzygnięcia sprawy przez organ.', 'Sprawdź terminy załatwienia sprawy (art. 35 KPA).'],
    steps: [
      { title: 'Wnieś ponaglenie', detail: 'Gdy nie załatwiono sprawy w terminie lub postępowanie jest przewlekłe.', citation: kpa('37') },
      { title: 'Skarga do WSA', detail: 'W każdym czasie po ponagleniu.', citation: ppsa('53') },
      { title: 'Złóż przez organ', detail: 'Za pośrednictwem organu, którego bezczynność skarżysz.', citation: ppsa('54') }
    ],
    citations: [kpa('37'), ppsa('3'), ppsa('53'), ppsa('54')],
    risk: 'elevated',
    updatedAt: D,
    templateIds: ['adm-ponaglenie', 'adm-skarga-na-bezczynnosc']
  },
  // ——— Praca ———
  {
    id: 'praca-odwolanie-wypowiedzenie',
    audience: 'obywatel',
    domain: 'praca',
    title: 'Odwołanie od wypowiedzenia do sądu pracy',
    problem: 'Pracodawca wypowiedział Ci umowę o pracę i uważasz, że wypowiedzenie jest nieuzasadnione lub narusza przepisy.',
    authority: 'Sąd pracy (art. 44 KP).',
    deadline: '21 dni od doręczenia pisma wypowiadającego umowę o pracę (art. 264 § 1 KP).',
    fee: COURT_FEE,
    form: 'Pozew (odwołanie) do sądu pracy.',
    appeal: 'Od wyroku przysługuje apelacja — sprawdź pouczenie.',
    risks: ['Termin 21 dni jest krótki.', 'Roszczenia: przywrócenie do pracy albo odszkodowanie (art. 45 § 1 KP) — wybór ma znaczenie.', 'Rozwiązanie bez wypowiedzenia to inny tryb (art. 56 KP).'],
    steps: [
      { title: 'Zapisz datę doręczenia', detail: 'Od niej liczysz 21 dni.', citation: kp('264') },
      { title: 'Wybierz roszczenie', detail: 'Uznanie wypowiedzenia za bezskuteczne, przywrócenie albo odszkodowanie.', citation: kp('45') },
      { title: 'Złóż odwołanie do sądu pracy', detail: 'Z kopią wypowiedzenia i umowy.', citation: kp('44') }
    ],
    citations: [kp('30'), kp('44'), kp('45'), kp('56'), kp('264')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['praca-odwolanie-wypowiedzenie', 'praca-pozew-odszkodowanie']
  },
  {
    id: 'praca-zalegle-wynagrodzenie',
    audience: 'obywatel',
    domain: 'praca',
    title: 'Zaległe wynagrodzenie',
    problem: 'Pracodawca nie wypłaca wynagrodzenia w terminie.',
    authority: 'Pracodawca (wezwanie), Państwowa Inspekcja Pracy (skarga), sąd pracy (pozew).',
    deadline: 'Wynagrodzenie płatne co najmniej raz w miesiącu (art. 85 § 1 KP). Roszczenia przedawniają się z upływem 3 lat od wymagalności (art. 291 § 1 KP).',
    fee: COURT_FEE,
    form: 'Wezwanie do wypłaty, skarga do PIP, pozew.',
    appeal: 'Od wyroku przysługuje apelacja — sprawdź pouczenie.',
    risks: ['Niewypłacanie wynagrodzenia jest wykroczeniem przeciwko prawom pracownika (art. 282 § 1 KP).', 'Zachowaj dowody pracy i ustaleń płacowych.', 'Pilnuj przedawnienia.'],
    steps: [
      { title: 'Sprawdź termin wypłaty', detail: 'Stały, ustalony z góry termin.', citation: kp('85') },
      { title: 'Wezwij pracodawcę', detail: 'Na piśmie, z kwotą i okresem.', citation: kp('86') },
      { title: 'Zgłoś do PIP lub sądu', detail: 'Pilnuj przedawnienia 3 lat.', citation: kp('291') }
    ],
    citations: [kp('85'), kp('86'), kp('282'), kp('291')],
    risk: 'elevated',
    updatedAt: D,
    templateIds: ['praca-wniosek-zalegle-wynagrodzenie', 'praca-skarga-pip']
  },
  {
    id: 'praca-odwolanie-zus',
    audience: 'oba',
    domain: 'praca',
    title: 'Odwołanie od decyzji ZUS',
    problem: 'ZUS wydał decyzję, z którą się nie zgadzasz, albo nie wydał jej w terminie.',
    authority: 'Właściwy sąd (ubezpieczeń społecznych), za pośrednictwem ZUS — sprawdź pouczenie w decyzji.',
    deadline:
      'W terminie i według zasad KPC (art. 83 ust. 2 ustawy o systemie ubezpieczeń społecznych) — sprawdź pouczenie. Odwołanie przysługuje też, gdy ZUS nie wyda decyzji w ciągu 2 miesięcy od wniosku (art. 83 ust. 3).',
    fee: 'Sprawdź aktualne przepisy o kosztach w sprawach z zakresu ubezpieczeń społecznych.',
    form: 'Odwołanie na piśmie.',
    appeal: 'Od wyroku sądu przysługuje apelacja — sprawdź pouczenie.',
    risks: ['Termin wynika z KPC (w korpusie scalony z art. 477 KPC) — sprawdź pouczenie w decyzji.', 'Opisz, z czym się nie zgadzasz, i dołącz dokumenty.', 'Sprawy o świadczenia bywają złożone dowodowo.'],
    steps: [
      { title: 'Przeczytaj pouczenie', detail: 'Termin i adresat odwołania.', citation: sus('83') },
      { title: 'Zbierz dokumenty', detail: 'Świadectwa pracy, zaświadczenia, dokumentację medyczną.', citation: sus('83') },
      { title: 'Złóż odwołanie', detail: 'Za pośrednictwem ZUS, w terminie z pouczenia.', citation: sus('83') }
    ],
    citations: [sus('83')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['praca-odwolanie-decyzja-zus']
  }
];
