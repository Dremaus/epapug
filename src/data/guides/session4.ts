import type { Citation, Guide } from '../../lib/types';

/**
 * Procedury partii 4 (sesja 4, 2026-12-05). Cytaty sprawdzone w korpusie; terminy przepisane z treści artykułów.
 * Opłat nie podajemy — ustawy o kosztach sądowych nie ma w korpusie. Czynnego żalu (KKS) nie opisujemy — KKS poza korpusem.
 */

const c = (actSlug: string, actShort: string, article: string): Citation => ({ actSlug, actShort, article });
const kc = (a: string) => c('kc', 'KC', a);
const kro = (a: string) => c('kro', 'KRO', a);
const kpc = (a: string) => c('kpc', 'KPC', a);
const ksh = (a: string) => c('ksh', 'KSH', a);
const pp = (a: string) => c('prawo-przedsiebiorcow', 'Prawo przedsiębiorców', a);
const op = (a: string) => c('ordynacja-podatkowa', 'Ordynacja podatkowa', a);

const D = '2026-12-05';
const COURT_FEE = 'Opłatę sądową sprawdź w aktualnej ustawie o kosztach sądowych w sprawach cywilnych (poza korpusem ePapug). Nie podajemy kwot bez źródła.';

export const SESSION4_GUIDES: Guide[] = [
  // ——— Cywilne ———
  {
    id: 'cyw-odszkodowanie-delikt',
    audience: 'oba',
    domain: 'cywilne',
    title: 'Odszkodowanie za szkodę wyrządzoną z winy innej osoby',
    problem: 'Ktoś z własnej winy wyrządził Ci szkodę (np. zalanie, zniszczenie rzeczy) i nie chce jej naprawić.',
    authority: 'Najpierw sprawca (wezwanie). Potem sąd: pozwanego (art. 27 KPC) albo miejsca zdarzenia (art. 35 KPC).',
    deadline: 'Wezwanie: brak terminu ustawowego; świadczenie powinno być spełnione niezwłocznie po wezwaniu (art. 455 KC). Przedawnienie roszczeń z czynu niedozwolonego — sprawdź aktualny przepis KC.',
    fee: `Wezwanie nie wymaga opłaty. ${COURT_FEE}`,
    form: 'Wezwanie pisemne, potem pozew spełniający wymogi art. 187 KPC.',
    appeal: 'Od wyroku sądu pierwszej instancji przysługuje apelacja — termin i tryb sprawdź w pouczeniu.',
    risks: [
      'Odszkodowanie z art. 415 KC wymaga winy sprawcy — bez dowodów winy roszczenie może przepaść.',
      'Przyczynienie się poszkodowanego zmniejsza odszkodowanie (art. 362 KC).',
      'Brak wyliczenia szkody to częsty powód oddalenia lub zwrotu pozwu.'
    ],
    steps: [
      { title: 'Udokumentuj szkodę', detail: 'Zdjęcia, rachunki, świadkowie, notatka policji. Odszkodowanie obejmuje straty i utracone korzyści.', citation: kc('361') },
      { title: 'Wybierz sposób naprawienia', detail: 'Przywrócenie stanu poprzedniego albo zapłata — według Twojego wyboru, z ograniczeniami.', citation: kc('363') },
      { title: 'Wyślij wezwanie', detail: 'Wskaż kwotę i termin; zachowaj dowód doręczenia.', citation: kc('455') },
      { title: 'Złóż pozew', detail: 'Gdy nie ma zapłaty: pozew z dokładnie określonym żądaniem, faktami i informacją o próbie mediacji.', citation: kpc('187') }
    ],
    citations: [kc('415'), kc('361'), kc('362'), kc('363'), kc('455'), kpc('27'), kpc('35'), kpc('187')],
    risk: 'elevated',
    updatedAt: D,
    templateIds: ['cyw-wezwanie-odszkodowanie', 'cyw-pozew-odszkodowanie']
  },
  {
    id: 'cyw-przedawnienie',
    audience: 'oba',
    domain: 'cywilne',
    title: 'Przedawnienie długu: kiedy można odmówić zapłaty',
    problem: 'Dostajesz wezwanie do zapłaty starego długu i nie wiesz, czy wierzyciel nadal może go dochodzić.',
    authority: 'Wierzyciel lub firma windykacyjna; w sprawie sądowej — sąd.',
    deadline:
      'Jeżeli przepis szczególny nie stanowi inaczej, termin przedawnienia wynosi sześć lat, a dla roszczeń o świadczenia okresowe oraz roszczeń związanych z prowadzeniem działalności gospodarczej – trzy lata (art. 118 KC). Bieg zaczyna się od dnia wymagalności (art. 120 § 1 KC).',
    fee: 'Odpowiedź na wezwanie nie wymaga opłaty.',
    form: 'Pisemna odpowiedź z zarzutem przedawnienia; w sądzie — zarzut w sprzeciwie lub odpowiedzi na pozew.',
    appeal: 'Nie dotyczy (to zarzut, nie środek zaskarżenia).',
    risks: [
      'Uznanie długu, nawet przez częściową wpłatę, przerywa bieg przedawnienia (art. 123 § 1 pkt 2 KC).',
      'Nakaz zapłaty bez sprzeciwu w terminie staje się prawomocny mimo przedawnienia — reaguj na pisma z sądu.',
      'Terminy szczególne (np. przy rękojmi, alimentach) mogą być krótsze — sprawdź przepis dla Twojego roszczenia.'
    ],
    steps: [
      { title: 'Ustal datę wymagalności', detail: 'Termin płatności z umowy, faktury albo wezwania.', citation: kc('120') },
      { title: 'Ustal termin', detail: 'Ogólny 6 lat albo 3 lata; koniec przypada na ostatni dzień roku kalendarzowego, chyba że termin jest krótszy niż dwa lata.', citation: kc('118') },
      { title: 'Sprawdź przerwanie biegu', detail: 'Sprawa w sądzie, egzekucja, uznanie roszczenia.', citation: kc('123') },
      { title: 'Podnieś zarzut', detail: 'Po upływie terminu możesz uchylić się od zaspokojenia roszczenia.', citation: kc('117') }
    ],
    citations: [kc('117'), kc('118'), kc('120'), kc('123')],
    risk: 'elevated',
    updatedAt: D,
    templateIds: ['cyw-zarzut-przedawnienia']
  },
  {
    id: 'cyw-umowa-niewykonanie',
    audience: 'oba',
    domain: 'cywilne',
    title: 'Umowa nie jest wykonywana: termin dodatkowy, odstąpienie, wady, zwrot',
    problem: 'Kontrahent spóźnia się, wykonuje dzieło źle, sprzedał rzecz z wadą albo musisz odzyskać zapłaconą kwotę.',
    authority: 'Druga strona umowy; w razie sporu — sąd.',
    deadline:
      'Termin dodatkowy wyznaczasz sam; ma być odpowiedni (art. 491 § 1 KC). Rękojmia między przedsiębiorcami: kupujący traci uprawnienia, jeżeli nie zawiadomił niezwłocznie sprzedawcy o wadzie (art. 563 § 1 KC).',
    fee: `Pisma do kontrahenta nie wymagają opłaty. ${COURT_FEE}`,
    form: 'Pisemne wezwanie lub oświadczenie, doręczone drugiej stronie.',
    appeal: 'Nie dotyczy etapu przedsądowego.',
    risks: [
      'Odstąpienie bez wcześniejszego terminu dodatkowego jest dopuszczalne tylko w przypadkach z art. 492 KC.',
      'Konsument korzysta z ustawy o prawach konsumenta, nie z rękojmi KC.',
      'Nie można żądać zwrotu świadczenia w sytuacjach z art. 411 KC.'
    ],
    steps: [
      { title: 'Wyznacz termin dodatkowy', detail: 'Z zagrożeniem odstąpienia od umowy wzajemnej.', citation: kc('491') },
      { title: 'Odstąp od umowy', detail: 'Po bezskutecznym upływie terminu; strony zwracają sobie świadczenia.', citation: kc('494') },
      { title: 'Wady dzieła', detail: 'Wezwij wykonawcę do zmiany sposobu wykonania i wyznacz termin.', citation: kc('636') },
      { title: 'Wady rzeczy (obrót niekonsumencki)', detail: 'Zbadaj rzecz i zawiadom sprzedawcę niezwłocznie.', citation: kc('563') },
      { title: 'Zwrot nienależnego', detail: 'Gdy świadczenie nie miało podstawy albo podstawa odpadła.', citation: kc('410') }
    ],
    citations: [kc('491'), kc('492'), kc('494'), kc('556'), kc('563'), kc('568'), kc('636'), kc('746'), kc('405'), kc('410'), kc('411')],
    risk: 'elevated',
    updatedAt: D,
    templateIds: [
      'cyw-wezwanie-termin-dodatkowy',
      'cyw-odstapienie-umowa-wzajemna',
      'cyw-rekojmia-przedsiebiorca',
      'cyw-dzielo-wezwanie-wady',
      'cyw-wypowiedzenie-zlecenia',
      'cyw-zwrot-nienaleznego'
    ]
  },

  // ——— Rodzinne ———
  {
    id: 'rod-pochodzenie-dziecka',
    audience: 'obywatel',
    domain: 'rodzinne',
    title: 'Ojcostwo: uznanie, ustalenie i zaprzeczenie',
    problem: 'Trzeba ustalić, kto jest ojcem dziecka, albo mąż matki nie jest ojcem biologicznym.',
    authority: 'Kierownik USC (uznanie) albo sąd rejonowy — sprawy o ustalenie i zaprzeczenie pochodzenia dziecka są wyłączone z właściwości sądów okręgowych (art. 17 pkt 1 KPC).',
    deadline:
      'Zaprzeczenie przez męża matki: w ciągu roku od dnia, w którym dowiedział się, że dziecko od niego nie pochodzi, nie później niż do pełnoletności dziecka (art. 63 KRO). Ustalenie przez matkę lub domniemanego ojca: nie po osiągnięciu przez dziecko pełnoletności (art. 84 § 2 KRO).',
    fee: COURT_FEE,
    form: 'Oświadczenia przed kierownikiem USC albo pozew do sądu.',
    appeal: 'Od wyroku przysługuje apelacja — termin w pouczeniu.',
    risks: [
      'Terminy na zaprzeczenie ojcostwa są krótkie i po ich upływie droga sądowa dla danej osoby się zamyka.',
      'W toku sprawy o ustalenie ojcostwa uznanie nie jest możliwe (art. 72 § 2 KRO).',
      'Sprawa dotyczy statusu dziecka — wysokie ryzyko, skonsultuj z prawnikiem.'
    ],
    steps: [
      { title: 'Sprawdź domniemanie', detail: 'Dziecko urodzone w małżeństwie lub do 300 dni po jego ustaniu — domniemanie pochodzenia od męża matki.', citation: kro('62') },
      { title: 'Uznanie ojcostwa', detail: 'Gdy mężczyzna i matka się zgadzają — przed kierownikiem USC.', citation: kro('73') },
      { title: 'Ustalenie przez sąd', detail: 'Pozew dziecka, matki albo domniemanego ojca.', citation: kro('84') },
      { title: 'Zaprzeczenie przez męża matki', detail: 'Pozew przeciwko dziecku i matce w terminie rocznym.', citation: kro('63') }
    ],
    citations: [kro('62'), kro('63'), kro('66'), kro('69'), kro('70'), kro('72'), kro('73'), kro('84'), kro('85'), kpc('17'), kpc('32')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['rod-ustalenie-ojcostwa', 'rod-zaprzeczenie-ojcostwa']
  },
  {
    id: 'rod-majatek-malzonkow',
    audience: 'obywatel',
    domain: 'rodzinne',
    title: 'Majątek małżonków: rozdzielność i podział majątku wspólnego',
    problem: 'Chcesz rozdzielić majątki małżonków albo podzielić majątek wspólny po rozwodzie lub separacji.',
    authority: 'Notariusz (umowa majątkowa) albo sąd. Podział majątku: sąd miejsca położenia majątku (art. 566 KPC).',
    deadline:
      'Rozdzielność powstaje z dniem oznaczonym w wyroku; wyjątkowo z dniem wcześniejszym niż dzień wytoczenia powództwa (art. 52 § 2 KRO). Na wniosek o podział majątku nie ma ustawowego terminu — sprawdź aktualny przepis dla roszczeń o nakłady.',
    fee: COURT_FEE,
    form: 'Pozew o rozdzielność; wniosek o podział majątku (postępowanie nieprocesowe).',
    appeal: 'Apelacja od wyroku lub postanowienia co do istoty — termin w pouczeniu.',
    risks: [
      'Uwaga: w korpusie ePapug brakuje art. 5–40 KRO (m.in. przepisów o składzie majątku wspólnego) — skład majątku ustal z prawnikiem.',
      'Nierówne udziały wymagają ważnych powodów (art. 43 § 2 KRO).',
      'Wycena nieruchomości i spłaty często wymagają opinii biegłego.'
    ],
    steps: [
      { title: 'Umowa czy sąd', detail: 'Za zgodą obojga — umowa majątkowa u notariusza.', citation: kro('47') },
      { title: 'Rozdzielność sądowa', detail: 'Z ważnych powodów na żądanie małżonka.', citation: kro('52') },
      { title: 'Udziały', detail: 'Równe udziały; nierówne tylko z ważnych powodów.', citation: kro('43') },
      { title: 'Podział i nakłady', detail: 'Sąd rozstrzyga też o nakładach i wydatkach między majątkami.', citation: kpc('567') }
    ],
    citations: [kro('43'), kro('46'), kro('47'), kro('52'), kpc('566'), kpc('567')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['rod-rozdzielnosc-majatkowa', 'rod-podzial-majatku']
  },
  {
    id: 'rod-wladza-rodzicielska',
    audience: 'obywatel',
    domain: 'rodzinne',
    title: 'Władza rodzicielska i majątek dziecka przed sądem opiekuńczym',
    problem: 'Trzeba zmienić rozstrzygnięcie o władzy rodzicielskiej albo uzyskać zgodę sądu na czynność dotyczącą majątku dziecka.',
    authority: 'Sąd opiekuńczy, czyli sąd rodzinny (art. 568 KPC), miejsca zamieszkania dziecka (art. 569 § 1 KPC).',
    deadline: 'Brak terminu: zmiana orzeczenia, jeżeli wymaga tego dobro dziecka (art. 106 KRO); zezwolenie przed dokonaniem czynności przekraczającej zwykły zarząd (art. 101 § 3 KRO).',
    fee: COURT_FEE,
    form: 'Wniosek do sądu opiekuńczego.',
    appeal: 'Apelacja od postanowienia co do istoty — termin w pouczeniu.',
    risks: [
      'Czynność dokonana bez wymaganego zezwolenia może być nieważna — nie podpisuj umowy przed postanowieniem sądu.',
      'Sąd ocenia dobro dziecka, nie interes rodzica.',
      'Gdy dziecku grozi niebezpieczeństwo: 112.'
    ],
    steps: [
      { title: 'Ustal zakres władzy rodzicielskiej', detail: 'Piecza nad osobą i majątkiem dziecka, wychowanie.', citation: kro('95') },
      { title: 'Zarząd majątkiem dziecka', detail: 'Czynności przekraczające zwykły zarząd wymagają zezwolenia sądu.', citation: kro('101') },
      { title: 'Reprezentacja', detail: 'Rodzic nie reprezentuje dziecka przy czynnościach z samym sobą.', citation: kro('98') },
      { title: 'Zmiana orzeczenia', detail: 'Gdy wymaga tego dobro dziecka.', citation: kro('106') }
    ],
    citations: [kro('95'), kro('98'), kro('101'), kro('106'), kro('107'), kpc('568'), kpc('569')],
    risk: 'high',
    updatedAt: D,
    templateIds: ['rod-wladza-rodzicielska-zmiana', 'rod-zezwolenie-majatek-dziecka']
  },

  // ——— Gospodarcze ———
  {
    id: 'gosp-wspolnik-spzoo',
    audience: 'przedsiębiorca',
    domain: 'gospodarcze',
    title: 'Prawa wspólnika sp. z o.o.: kontrola, zwołanie zgromadzenia, zaskarżenie uchwały',
    problem: 'Jako wspólnik nie masz dostępu do informacji o spółce, chcesz zwołać zgromadzenie albo kwestionujesz uchwałę.',
    authority: 'Zarząd spółki; sąd rejestrowy (art. 212 § 4, art. 237 KSH); sąd w sprawie o uchylenie uchwały.',
    deadline:
      'Wniosek do sądu rejestrowego o udostępnienie: w terminie siedmiu dni (art. 212 § 4 KSH). Powództwo o uchylenie uchwały: w terminie miesiąca od dnia otrzymania wiadomości o uchwale, nie później niż sześć miesięcy od jej powzięcia (art. 251 KSH).',
    fee: COURT_FEE,
    form: 'Pisemne żądania do zarządu; wniosek do sądu rejestrowego; pozew.',
    appeal: 'Od orzeczeń sądu przysługują środki według KPC — termin w pouczeniu.',
    risks: [
      'Uchylenie uchwały wymaga legitymacji z art. 250 KSH — np. sprzeciwu zaprotokołowanego na zgromadzeniu.',
      'Uchwała sprzeczna z ustawą to powództwo o nieważność z innymi terminami (art. 252 KSH).',
      'Spory korporacyjne są wysokiego ryzyka — skonsultuj z prawnikiem.'
    ],
    steps: [
      { title: 'Prawo kontroli', detail: 'Wgląd w księgi i dokumenty oraz wyjaśnienia zarządu — w każdym czasie.', citation: ksh('212') },
      { title: 'Zwołanie zgromadzenia', detail: 'Przy co najmniej 1/10 kapitału — żądanie na piśmie do zarządu.', citation: ksh('236') },
      { title: 'Upoważnienie przez sąd', detail: 'Gdy zarząd nie zwoła zgromadzenia w ciągu dwóch tygodni.', citation: ksh('237') },
      { title: 'Zaskarżenie uchwały', detail: 'Pozew przeciwko spółce w terminie z art. 251 KSH.', citation: ksh('249') }
    ],
    citations: [ksh('212'), ksh('235'), ksh('236'), ksh('237'), ksh('249'), ksh('250'), ksh('251'), ksh('252')],
    risk: 'elevated',
    updatedAt: D,
    templateIds: ['biz-ksh-kontrola-wspolnika', 'biz-ksh-zwolanie-zgromadzenia', 'biz-ksh-uchylenie-uchwaly']
  },
  {
    id: 'gosp-kontrola-zawieszenie',
    audience: 'przedsiębiorca',
    domain: 'gospodarcze',
    title: 'Kontrola przedsiębiorcy i zawieszenie działalności',
    problem: 'Organ wszczyna kontrolę z naruszeniem przepisów albo chcesz czasowo zawiesić działalność.',
    authority: 'Organ kontroli (sprzeciw); CEIDG albo sąd rejestrowy (zawieszenie).',
    deadline:
      'Sprzeciw wobec kontroli: w terminie 3 dni roboczych od dnia wszczęcia kontroli lub wystąpienia przesłanki (art. 59 ust. 4 Prawa przedsiębiorców). Zawieszenie w CEIDG: nie krócej niż 30 dni (art. 23 ust. 1).',
    fee: 'Sprzeciw nie wymaga opłaty w treści cytowanych przepisów; opłaty w rejestrach sprawdź w aktualnych przepisach.',
    form: 'Sprzeciw na piśmie do organu kontroli; wniosek do CEIDG lub KRS na urzędowym formularzu.',
    appeal: 'Postanowienie w sprawie sprzeciwu i jego zaskarżenie — sprawdź aktualny przepis Prawa przedsiębiorców.',
    risks: [
      'Sprzeciw nie wstrzymuje kontroli w przypadkach z art. 59 ust. 5a.',
      'W czasie zawieszenia nie można wykonywać działalności ani osiągać bieżących przychodów (art. 25 ust. 1).',
      'Skutki zawieszenia w ZUS i podatkach wynikają z innych ustaw — sprawdź je osobno.'
    ],
    steps: [
      { title: 'Sprawdź zawiadomienie o kontroli', detail: 'Kontrolę wszczyna się nie wcześniej niż po 7 i nie później niż przed upływem 30 dni od doręczenia zawiadomienia.', citation: pp('48') },
      { title: 'Wnieś sprzeciw', detail: 'Na piśmie, z uzasadnieniem, w terminie 3 dni roboczych; zawiadom kontrolującego.', citation: pp('59') },
      { title: 'Zawieszenie działalności', detail: 'Na wniosek przedsiębiorcy; okres od dnia wskazanego we wniosku.', citation: pp('24') },
      { title: 'Ograniczenia w okresie zawieszenia', detail: 'Dozwolone są czynności niezbędne do zachowania źródła przychodów.', citation: pp('25') }
    ],
    citations: [pp('22'), pp('23'), pp('24'), pp('25'), pp('48'), pp('54'), pp('59')],
    risk: 'elevated',
    updatedAt: D,
    templateIds: ['biz-pp-sprzeciw-kontrola', 'biz-pp-zawieszenie']
  },

  // ——— Podatkowe ———
  {
    id: 'pod-postepowanie-srodki',
    audience: 'oba',
    domain: 'podatkowe',
    title: 'Postępowanie podatkowe: przywrócenie terminu, zażalenie, akta, ponaglenie',
    problem: 'W sprawie podatkowej minął termin, dostałeś postanowienie, chcesz zobaczyć akta albo organ zwleka.',
    authority: 'Organ podatkowy prowadzący sprawę; organ wyższego stopnia (zażalenie, ponaglenie).',
    deadline:
      'Przywrócenie terminu: w ciągu 7 dni od dnia ustania przyczyny uchybienia terminowi (art. 162 § 2). Zażalenie: w terminie 7 dni od dnia doręczenia postanowienia (art. 236 § 2). Akta: także po zakończeniu postępowania (art. 178 § 1 Ordynacji podatkowej).',
    fee: 'Cytowane przepisy Ordynacji podatkowej nie przewidują opłaty za te pisma; opłatę za uwierzytelnione odpisy sprawdź w aktualnych przepisach.',
    form: 'Pisemnie do organu podatkowego, także elektronicznie — sprawdź dostępne kanały.',
    appeal: 'Na postanowienie w sprawie przywrócenia terminu służy zażalenie (art. 163 § 3); odmowę udostępnienia akt zaskarżysz zażaleniem (art. 179 § 3).',
    risks: [
      'Czynny żal (Kodeks karny skarbowy) jest poza korpusem ePapug — nie opisujemy go; skonsultuj z doradcą podatkowym.',
      'Wniosek o przywrócenie terminu musi zawierać dokonaną czynność.',
      'Nie każde postanowienie podlega zażaleniu (art. 236 § 1, art. 237).'
    ],
    steps: [
      { title: 'Przywrócenie terminu', detail: 'Uprawdopodobnij brak winy i dołącz spóźnione pismo.', citation: op('162') },
      { title: 'Zażalenie', detail: 'Sprawdź pouczenie i złóż w 7 dni.', citation: op('236') },
      { title: 'Wgląd w akta', detail: 'Notatki, odpisy, kopie — również własnym urządzeniem.', citation: op('178') },
      { title: 'Ponaglenie', detail: 'Po upływie terminu z art. 139 albo z zawiadomienia z art. 140.', citation: op('141') },
      { title: 'Odroczenie terminu', detail: 'Z ważnego interesu, z wyjątkiem terminów wymienionych w przepisie.', citation: op('48') }
    ],
    citations: [op('48'), op('139'), op('140'), op('141'), op('162'), op('163'), op('178'), op('179'), op('236'), op('237')],
    risk: 'elevated',
    updatedAt: D,
    templateIds: ['pod-przywrocenie-terminu', 'pod-zazalenie-postanowienie', 'pod-wglad-akta', 'pod-ponaglenie', 'pod-odroczenie-terminu-48']
  }
];
