import type { LetterTemplate, TemplateField } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 7 (sesja 7, 2026-12-05): Ordynacja podatkowa i Prawo przedsiębiorców.
 *
 * Zasady partii:
 * - każda podstawa prawna wskazuje artykuł obecny w public/corpus/acts — bez indeksów górnych;
 * - terminy i skutki przepisane z treści artykułów, nie z pamięci;
 * - brak kwot: szablony opisują czynność, a nie wyliczenie podatku lub kary;
 * - pomijamy wzory już istniejące: ulgi w zapłacie (art. 67a), odroczenie terminu (art. 48),
 *   wstrzymanie wykonania (art. 164, 239f, 246), nadpłatę (art. 75–80), wznowienie (art. 240),
 *   nieważność (art. 247), uchylenie decyzji na podstawie art. 253, interpretacje (art. 14a, 14b),
 *   karę porządkową (art. 262), potrącenie (art. 64) oraz informację z art. 15 Prawa przedsiębiorców.
 */

const BATCH = '2026-12-05-s7';

const OP = 'https://api.sejm.gov.pl/eli/acts/DU/2026/622/text.pdf?type=T';
const OP_LABEL = 'Ordynacja podatkowa — tekst jednolity Dz.U. 2026 poz. 622 (API Sejmu)';
const PP = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1484/text.pdf?type=T';
const PP_LABEL = 'Prawo przedsiębiorców — tekst jednolity Dz.U. 2026 poz. 1484 (API Sejmu)';

const op = (article: string) => ({ actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article });
const pp = (article: string) => ({ actSlug: 'prawo-przedsiebiorcow', actShort: 'Prawo przedsiębiorców', article });

function f(id: string, label: string, hint: string, type: TemplateField['type'] = 'textarea', options?: string[]): TemplateField {
  return { id, label, hint, type, required: true, ...(options ? { options } : {}) };
}

export const BATCH7_TAX: LetterTemplate[] = [
  // ——— Ordynacja podatkowa: koszty postępowania ———
  buildTemplate({
    id: 'pod7-koszty-zwrot-266',
    category: 'Podatki',
    title: 'Wniosek o zwrot kosztów postępowania podatkowego',
    description:
      'Organ zwraca na żądanie koszty postępowania wymienione w art. 265 § 1 pkt 1–2b, a żądanie zwrotu kosztów podróży trzeba zgłosić przed wydaniem decyzji pod rygorem utraty roszczenia. Podstawa: art. 266 § 1 i § 2 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('266'), op('265'), op('270a')],
    authority: 'Organ podatkowy prowadzący postępowanie, w którym powstały koszty.',
    deadline:
      'Żądanie zwrotu poniesionych kosztów podróży zgłoś przed wydaniem decyzji w sprawie — po tym terminie roszczenie wygasa (art. 266 § 2 Ordynacji podatkowej). Sprawdź w aktach, jakie koszty zostały już udokumentowane.',
    risk: 'elevated',
    attachments: [
      'Dowody poniesienia kosztów, np. bilety, rachunki i potwierdzenia opłat',
      'Kopie wezwań, na których podstawie poniesiono koszty',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Wypisz tylko koszty wymienione w art. 265 § 1 pkt 1–2b — inne wydatki nie podlegają zwrotowi w tym trybie.',
      'Zgłoś żądanie zwrotu kosztów podróży przed wydaniem decyzji; później roszczenie wygasa (art. 266 § 2).',
      'Dołącz dowody poniesienia każdego kosztu: bilet, rachunek albo potwierdzenie opłaty.',
      'Sprawdź, czy koszt nie obciąża Cię na podstawie art. 267 — wtedy organ go nie zwróci.',
      'Pamiętaj, że w sprawie kosztów organ wydaje postanowienie, na które służy zażalenie (art. 270a).'
    ],
    heading: 'WNIOSEK O ZWROT KOSZTÓW POSTĘPOWANIA',
    intro:
      'Na podstawie art. 266 § 1 Ordynacji podatkowej wnoszę o zwrot kosztów postępowania poniesionych w sprawie wskazanej niżej.',
    sections: [
      { field: f('postepowanie', 'Postępowanie', 'Organ, sygnatura i etap sprawy, w której powstały koszty.'), heading: 'Postępowanie' },
      { field: f('koszty', 'Koszty podlegające zwrotowi', 'Wypisz koszty z art. 265 § 1 pkt 1–2b i podaj datę ich poniesienia.'), heading: 'Koszty' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego koszty były niezbędne i nie obciążają strony na podstawie art. 267.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'zwrot kosztów postępowania wskazanych wyżej',
      'wydanie postanowienia w sprawie kosztów postępowania'
    ],
    note: 'Zwrotowi podlegają tylko koszty wymienione w art. 265 § 1 pkt 1–2b; koszty poniesione w interesie strony obciążają ją na podstawie art. 267. Na postanowienie w sprawie kosztów służy zażalenie (art. 270a).',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'pod7-koszty-raty-270',
    category: 'Podatki',
    title: 'Wniosek o rozłożenie kosztów postępowania na raty albo umorzenie kosztów',
    description:
      'Organ może na wniosek osoby obowiązanej rozłożyć koszty postępowania na raty albo umorzyć je w całości lub w części, jeżeli uzasadnia to ważny interes wnioskodawcy lub interes publiczny. Podstawa: art. 270 § 1 Ordynacji podatkowej; art. 67b § 1 pkt 1 i 2 stosuje się odpowiednio.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('270'), op('67b'), op('270a')],
    authority: 'Organ podatkowy, który ustalił koszty postępowania.',
    deadline:
      'Brak odrębnego terminu — wniosek złóż przed wszczęciem egzekucji kosztów. Sprawdź treść postanowienia ustalającego koszty i termin ich uiszczenia.',
    risk: 'standard',
    attachments: [
      'Kopia postanowienia ustalającego koszty postępowania',
      'Dokumenty opisujące sytuację majątkową, rodzinną lub zdrowotną wnioskodawcy',
      'Dowody potwierdzające ważny interes albo interes publiczny'
    ],
    checklist: [
      'Wskaż, czy wnosisz o rozłożenie kosztów na raty, czy o ich umorzenie w całości albo w części.',
      'Uzasadnij ważny interes wnioskodawcy lub interes publiczny — bez tego organ nie ma podstawy z art. 270 § 1.',
      'Dołącz dokumenty o dochodach, wydatkach i zobowiązaniach; nie opisuj sytuacji tylko ogólnie.',
      'Sprawdź, czy nie zachodzą przesłanki z art. 67b § 1 pkt 1 i 2, do których odsyła art. 270 § 2.',
      'Pamiętaj, że rozstrzygnięcie następuje w drodze postanowienia, na które służy zażalenie (art. 270a).'
    ],
    heading: 'WNIOSEK O ROZŁOŻENIE KOSZTÓW POSTĘPOWANIA NA RATY ALBO UMORZENIE KOSZTÓW',
    intro:
      'Na podstawie art. 270 § 1 Ordynacji podatkowej wnoszę o rozłożenie kosztów postępowania na raty albo o umorzenie ich w całości lub w części.',
    sections: [
      { field: f('postanowienie', 'Postanowienie o kosztach', 'Organ, data wydania i numer postanowienia ustalającego koszty.'), heading: 'Postanowienie' },
      {
        field: f('sposob', 'Sposób rozliczenia', 'Wybierz, czego dotyczy wniosek.', 'select', [
          'rozłożenie kosztów na raty',
          'umorzenie kosztów w całości',
          'umorzenie kosztów w części'
        ])
      },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Opisz ważny interes wnioskodawcy albo interes publiczny i wskaż dowody.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'rozłożenie kosztów postępowania na raty albo umorzenie ich w całości lub w części',
      'wydanie postanowienia w sprawie kosztów postępowania'
    ],
    note: 'Rozłożenie na raty i umorzenie są fakultatywne — organ bada ważny interes wnioskodawcy lub interes publiczny (art. 270 § 1). Na postanowienie w sprawie kosztów służy zażalenie (art. 270a).',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Ordynacja podatkowa: wygaśnięcie i zmiana decyzji ostatecznej ———
  buildTemplate({
    id: 'pod7-wygasniecie-258',
    category: 'Podatki',
    title: 'Wniosek o stwierdzenie wygaśnięcia decyzji podatkowej',
    description:
      'Organ, który wydał decyzję, stwierdza jej wygaśnięcie m.in. wtedy, gdy decyzja stała się bezprzedmiotowa, strona nie dopełniła warunku albo nie spełniła warunków korzystania z ulgi lub ryczałtu. Podstawa: art. 258 § 1 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('258')],
    authority: 'Organ podatkowy, który wydał decyzję.',
    deadline:
      'Brak terminu na złożenie wniosku — sprawdź, czy decyzja nadal wywołuje skutki i czy nie upłynął okres, którego dotyczy.',
    risk: 'standard',
    attachments: [
      'Kopia decyzji, której dotyczy wniosek',
      'Dowód doręczenia decyzji',
      'Dokumenty wykazujące przesłankę wygaśnięcia wskazaną we wniosku'
    ],
    checklist: [
      'Wskaż konkretną przesłankę z art. 258 § 1 — bez niej wniosek nie ma podstawy.',
      'Sprawdź, czy decyzja stała się bezprzedmiotowa, czy chodzi o niedopełniony warunek albo niespełnienie warunków ulgi lub ryczałtu.',
      'Pamiętaj, że wygaśnięcie stwierdza się w drodze decyzji, a nie postanowienia (art. 258 § 2).',
      'Uwzględnij skutki czasowe z art. 258 § 3 — w części przypadków skutki powstają od doręczenia decyzji stwierdzającej wygaśnięcie.',
      'Nie używaj tego wniosku do podważania merytorycznej oceny decyzji; do tego służą odwołanie albo tryby nadzwyczajne.'
    ],
    heading: 'WNIOSEK O STWIERDZENIE WYGAŚNIĘCIA DECYZJI',
    intro:
      'Na podstawie art. 258 § 1 Ordynacji podatkowej wnoszę o stwierdzenie wygaśnięcia decyzji podatkowej wskazanej niżej.',
    sections: [
      { field: f('decyzja', 'Decyzja', 'Organ, data wydania, numer i przedmiot rozstrzygnięcia.'), heading: 'Decyzja' },
      {
        field: f('podstawa', 'Przesłanka wygaśnięcia', 'Wybierz przesłankę z art. 258 § 1.', 'select', [
          'decyzja stała się bezprzedmiotowa',
          'strona nie dopełniła warunku wskazanego w decyzji',
          'strona nie spełniła warunków korzystania z ulgi',
          'strona nie spełniła warunków korzystania z ryczałtu',
          'inna przesłanka z art. 258 § 1'
        ])
      },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Fakty i dokumenty wykazujące wybraną przesłankę.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'stwierdzenie wygaśnięcia decyzji wskazanej wyżej',
      'wydanie decyzji stwierdzającej wygaśnięcie'
    ],
    note: 'Wygaśnięcie stwierdza się w drodze decyzji (art. 258 § 2). W przypadkach z art. 258 § 1 pkt 3 i 4 skutki prawne powstają od doręczenia decyzji, której wygaśnięcie się stwierdza (§ 3).',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'pod7-zgoda-253a',
    category: 'Podatki',
    title: 'Wniosek o uchylenie lub zmianę decyzji ostatecznej za zgodą strony',
    description:
      'Decyzja ostateczna, na mocy której strona nabyła prawo, może być za jej zgodą uchylona lub zmieniona przez organ, który ją wydał, jeżeli nie sprzeciwiają się temu przepisy szczególne i przemawia za tym interes publiczny lub ważny interes strony. Podstawa: art. 253a § 1 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('253a'), op('253'), op('256')],
    authority: 'Organ podatkowy, który wydał decyzję ostateczną.',
    deadline:
      'Brak terminu, jednak organ odmawia wszczęcia postępowania, jeżeli żądanie wniesiono po upływie 5 lat od doręczenia decyzji (art. 256 § 1 w związku z art. 253a Ordynacji podatkowej). Sprawdź datę doręczenia.',
    risk: 'elevated',
    attachments: [
      'Kopia decyzji ostatecznej',
      'Dowód doręczenia decyzji',
      'Dokumenty potwierdzające interes publiczny albo ważny interes strony',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Sprawdź, czy decyzja jest ostateczna i czy nabyłeś na jej mocy prawo — art. 253a § 1 dotyczy właśnie takiej decyzji.',
      'Wyraź zgodę na uchylenie lub zmianę decyzji; bez zgody strony ten tryb nie ma zastosowania.',
      'Sprawdź, czy przepisy szczególne nie sprzeciwiają się uchyleniu lub zmianie decyzji.',
      'Wskaż interes publiczny albo ważny interes strony i opisz go konkretnymi faktami, a nie ogólnym przekonaniem.',
      'Policz 5 lat od doręczenia decyzji — po tym terminie organ odmawia wszczęcia postępowania (art. 256 § 1).'
    ],
    heading: 'WNIOSEK O UCHYLENIE LUB ZMIANĘ DECYZJI OSTATECZNEJ ZA ZGODĄ STRONY',
    intro:
      'Na podstawie art. 253a § 1 Ordynacji podatkowej, za moją zgodą, wnoszę o uchylenie albo zmianę decyzji ostatecznej wskazanej niżej.',
    sections: [
      { field: f('decyzja', 'Decyzja ostateczna', 'Organ, data wydania, numer i przedmiot rozstrzygnięcia.'), heading: 'Decyzja' },
      { field: f('dataDoreczenia', 'Data doręczenia decyzji', 'Od tej daty liczony jest 5-letni okres z art. 256 § 1.', 'date') },
      {
        field: f('interes', 'Podstawa wniosku', 'Wybierz interes, na który się powołujesz.', 'select', [
          'interes publiczny',
          'ważny interes strony',
          'interes publiczny i ważny interes strony'
        ])
      },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Fakty i dokumenty wskazujące na interes oraz potrzebę uchylenia lub zmiany decyzji.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'uchylenie albo zmianę decyzji ostatecznej wskazanej wyżej',
      'rozpatrzenie sprawy co do istoty po uchyleniu albo zmianie decyzji'
    ],
    note: 'Zgoda strony jest warunkiem zastosowania art. 253a § 1, a organ nie może wydać decyzji na niekorzyść strony (art. 253a § 3). Przepisy art. 253 § 3 i 4 stosuje się odpowiednio (art. 253a § 2).',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Ordynacja podatkowa: doręczenia i organizacja postępowania ———
  buildTemplate({
    id: 'pod7-skrytka-150a',
    category: 'Podatki',
    title: 'Wniosek o doręczanie pism na adres skrytki pocztowej',
    description:
      'Na wniosek strony doręczenie może być dokonane na wskazany przez nią adres skrytki pocztowej; pismo składa się w placówce operatora, a zawiadomienie o pozostawieniu pisma umieszcza się w skrytce. Podstawa: art. 150a Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('150a'), op('150'), op('146')],
    authority: 'Organ podatkowy prowadzący sprawę.',
    deadline:
      'Brak terminu — wniosek możesz złożyć w toku postępowania. Sprawdź, czy skrytka pocztowa jest aktywna i czy jej adres jest aktualny.',
    risk: 'standard',
    attachments: [
      'Dokument potwierdzający posiadanie skrytki pocztowej',
      'Kopia pisma, w którym wskazano sygnaturę sprawy'
    ],
    checklist: [
      'Podaj dokładny adres skrytki pocztowej, w tym kod pocztowy i nazwę placówki.',
      'Sprawdź, czy skrytkę obsługuje operator pocztowy w rozumieniu Prawa pocztowego.',
      'Pamiętaj, że pismo będzie składane w placówce, a zawiadomienie o jego pozostawieniu trafi do skrytki (art. 150a).',
      'Uwzględnij odpowiednie stosowanie art. 150 § 2–4 do trybu odbioru pisma.',
      'Zawiadom organ o zmianie adresu skrytki; obowiązek z art. 146 nadal obowiązuje.'
    ],
    heading: 'WNIOSEK O DORĘCZANIE PISM NA ADRES SKRYTKI POCZTOWEJ',
    intro:
      'Na podstawie art. 150a Ordynacji podatkowej wnoszę o doręczanie pism w sprawie wskazanej niżej na adres skrytki pocztowej.',
    sections: [
      { field: f('sprawa', 'Sprawa', 'Przedmiot sprawy i sygnatura, jeżeli została nadana.'), heading: 'Sprawa' },
      { field: f('adresSkrytki', 'Adres skrytki pocztowej', 'Pełny adres skrytki wraz z nazwą placówki operatora.'), heading: 'Adres skrytki' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego chcesz otrzymywać pisma na adres skrytki.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'doręczanie pism w sprawie wskazanej wyżej na adres skrytki pocztowej',
      'potwierdzenie przyjęcia wniosku'
    ],
    note: 'Doręczenie na adres skrytki nie zwalnia z obowiązku zawiadomienia organu o zmianie adresu (art. 146). Sprawdź, czy operator pocztowy obsługuje skrytki i czy podany adres jest prawidłowy.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'pod7-polaczenie-166',
    category: 'Podatki',
    title: 'Wniosek o połączenie postępowań podatkowych',
    description:
      'W sprawach, w których prawa i obowiązki stron wynikają z tego samego stanu faktycznego i tej samej podstawy prawnej, a właściwy jest ten sam organ, można prowadzić jedno postępowanie dotyczące więcej niż jednej strony. Podstawa: art. 166 § 1 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('166'), op('236')],
    authority: 'Organ podatkowy właściwy dla łączonych spraw.',
    deadline:
      'Brak terminu — wniosek złóż przed wydaniem decyzji w którejkolwiek ze spraw. Sprawdź sygnatury i etap każdego postępowania.',
    risk: 'standard',
    attachments: [
      'Kopie podań albo decyzji w sprawach, które mają zostać połączone',
      'Wykaz sygnatur i organów prowadzących sprawy',
      'Dokumenty wykazujące wspólny stan faktyczny i podstawę prawną'
    ],
    checklist: [
      'Wykaż, że sprawy dotyczą tego samego stanu faktycznego i tej samej podstawy prawnej (art. 166 § 1).',
      'Sprawdź, czy we wszystkich sprawach właściwy jest ten sam organ podatkowy.',
      'Wymień wszystkie sprawy, które mają zostać połączone, i podaj ich sygnatury.',
      'Pamiętaj, że o połączeniu organ wydaje postanowienie, na które służy zażalenie (art. 166 § 2).',
      'Oceń, czy połączenie rzeczywiście przyspieszy sprawę — nie zawsze jest korzystne.'
    ],
    heading: 'WNIOSEK O POŁĄCZENIE POSTĘPOWAŃ',
    intro:
      'Na podstawie art. 166 § 1 Ordynacji podatkowej wnoszę o połączenie postępowań wskazanych niżej i prowadzenie ich w jednym postępowaniu.',
    sections: [
      { field: f('sprawy', 'Sprawy do połączenia', 'Wymień sygnatury, przedmiot i etap każdej sprawy.'), heading: 'Sprawy' },
      { field: f('wspolnaPodstawa', 'Wspólny stan faktyczny i podstawa prawna', 'Wyjaśnij, co łączy sprawy i dlaczego właściwy jest ten sam organ.'), heading: 'Wspólna podstawa' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego połączenie jest celowe i nie opóźni rozstrzygnięcia.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'połączenie postępowań wskazanych wyżej i prowadzenie ich w jednym postępowaniu',
      'wydanie postanowienia w sprawie połączenia postępowań'
    ],
    note: 'O połączeniu postępowań organ wydaje postanowienie, na które służy zażalenie (art. 166 § 2). Połączenie nie zmienia właściwości organu ani zakresu poszczególnych spraw.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Ordynacja podatkowa: kontrola podatkowa ———
  buildTemplate({
    id: 'pod7-zastrzezenia-291',
    category: 'Podatki',
    title: 'Zastrzeżenia do protokołu kontroli podatkowej',
    description:
      'Kontrolowany, który nie zgadza się z ustaleniami protokołu kontroli, może w terminie 14 dni od jego doręczenia przedstawić zastrzeżenia lub wyjaśnienia wraz z wnioskami dowodowymi. Podstawa: art. 291 § 1 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('291'), op('290')],
    authority: 'Organ podatkowy, który przeprowadził kontrolę.',
    deadline:
      '14 dni od dnia doręczenia protokołu kontroli (art. 291 § 1 Ordynacji podatkowej). Po tym terminie przyjmuje się, że kontrolowany nie kwestionuje ustaleń kontroli (art. 291 § 3). Sprawdź datę doręczenia.',
    risk: 'elevated',
    attachments: [
      'Kopia protokołu kontroli',
      'Dowody na poparcie zastrzeżeń',
      'Wnioski dowodowe wskazane w zastrzeżeniach',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Policz 14 dni od doręczenia protokołu, a nie od jego sporządzenia (art. 291 § 1).',
      'Wskaż konkretne ustalenia protokołu, z którymi się nie zgadzasz — nie kwestionuj całego dokumentu ogólnie.',
      'Do każdego zarzutu dołącz dowód albo wniosek dowodowy; art. 291 § 1 wymaga wskazania wniosków dowodowych.',
      'Pamiętaj, że kontrolujący ma 14 dni od otrzymania zastrzeżeń na zawiadomienie o sposobie ich załatwienia (art. 291 § 2).',
      'Nie odkładaj pisma na ostatni dzień — brak zastrzeżeń w terminie oznacza, że nie kwestionujesz ustaleń (art. 291 § 3).'
    ],
    heading: 'ZASTRZEŻENIA DO PROTOKOŁU KONTROLI PODATKOWEJ',
    intro:
      'Na podstawie art. 291 § 1 Ordynacji podatkowej przedstawiam zastrzeżenia do ustaleń protokołu kontroli podatkowej wskazanego niżej.',
    sections: [
      { field: f('protokol', 'Protokół kontroli', 'Organ, data doręczenia i numer protokołu.'), heading: 'Protokół' },
      { field: f('zastrzezenia', 'Zastrzeżenia', 'Wskaż kolejno zakwestionowane ustalenia i podaj, dlaczego są nieprawidłowe.'), heading: 'Zastrzeżenia' },
      { field: f('wnioskiDowodowe', 'Wnioski dowodowe', 'Wymień dowody, które mają potwierdzić zastrzeżenia.'), heading: 'Wnioski dowodowe' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Opisz stan faktyczny i podstawę prawną swojego stanowiska.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'uwzględnienie zastrzeżeń wskazanych wyżej',
      'rozpatrzenie zastrzeżeń i zawiadomienie o sposobie ich załatwienia (art. 291 § 2 Ordynacji podatkowej)'
    ],
    note: 'Zastrzeżenia nie zastępują odwołania od późniejszej decyzji. Kontrola zostaje zakończona w dniu doręczenia protokołu kontroli (art. 291 § 4).',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'pod7-rezygnacja-kontrola-285',
    category: 'Podatki',
    title: 'Oświadczenie o rezygnacji z prawa uczestniczenia w czynnościach kontrolnych',
    description:
      'Kontrolowany może zrezygnować z prawa uczestniczenia w czynnościach kontrolnych; oświadczenie o rezygnacji składa się na piśmie. Podstawa: art. 285 § 1 i § 2 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('285')],
    authority: 'Organ podatkowy przeprowadzający kontrolę.',
    deadline:
      'Brak terminu — oświadczenie złóż przed czynnościami, których ma dotyczyć. Sprawdź harmonogram kontroli i zakres upoważnienia.',
    risk: 'standard',
    attachments: [
      'Kopia upoważnienia do przeprowadzenia kontroli',
      'Kopia protokołu albo notatki z przebiegu czynności'
    ],
    checklist: [
      'Złóż oświadczenie na piśmie — art. 285 § 2 wymaga formy pisemnej.',
      'Wskaż, których czynności kontrolnych dotyczy rezygnacja; nie musi obejmować całej kontroli.',
      'Pamiętaj, że rezygnacja nie oznacza odmowy poddania się kontroli.',
      'Uwzględnij, że organ może wykonywać czynności w obecności innych osób, jeżeli nie zrezygnujesz, a będziesz nieobecny (art. 285 § 3).',
      'Zachowaj kopię oświadczenia i potwierdzenie jego złożenia.'
    ],
    heading: 'OŚWIADCZENIE O REZYGNACJI Z PRAWA UCZESTNICZENIA W CZYNNOŚCIACH KONTROLNYCH',
    intro:
      'Na podstawie art. 285 § 2 Ordynacji podatkowej oświadczam, że rezygnuję z prawa uczestniczenia w czynnościach kontrolnych wskazanych niżej.',
    sections: [
      { field: f('kontrola', 'Kontrola', 'Organ, numer upoważnienia i data wszczęcia kontroli.'), heading: 'Kontrola' },
      { field: f('zakres', 'Zakres rezygnacji', 'Wskaż czynności albo etap kontroli, których dotyczy rezygnacja.'), heading: 'Zakres' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Krótko wyjaśnij powód rezygnacji, jeżeli chcesz go podać.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'przyjęcie oświadczenia o rezygnacji',
      'przeprowadzenie czynności kontrolnych bez mojego udziału'
    ],
    note: 'Rezygnacja nie zwalnia z obowiązku współdziałania z organem. Jeżeli nie zrezygnujesz, a będziesz nieobecny, czynności mogą być wykonane w obecności innych osób (art. 285 § 3).',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Ordynacja podatkowa: dowody ———
  buildTemplate({
    id: 'pod7-przesluchanie-199',
    category: 'Podatki',
    title: 'Wniosek o przesłuchanie strony w postępowaniu podatkowym',
    description:
      'Organ może przesłuchać stronę po wyrażeniu przez nią zgody; do przesłuchania stosuje się przepisy o świadkach, z wyłączeniem środków przymusu. Podstawa: art. 199 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('199'), op('190')],
    authority: 'Organ podatkowy prowadzący postępowanie.',
    deadline:
      'Brak terminu — wniosek złóż w toku postępowania, przed wydaniem decyzji. Sprawdź, czy przesłuchanie nie zostało już zaplanowane.',
    risk: 'standard',
    attachments: [
      'Zestawienie okoliczności, które mają być wyjaśnione',
      'Dokumenty, do których odnosi się przesłuchanie'
    ],
    checklist: [
      'Wyraź zgodę na przesłuchanie — bez zgody strony organ nie może jej przesłuchać (art. 199).',
      'Wskaż konkretne okoliczności, które chcesz wyjaśnić, a nie ogólne „wszystko”.',
      'Pamiętaj, że przesłuchanie strony nie jest tym samym co zeznanie świadka i nie obejmuje środków przymusu.',
      'Dołącz dokumenty, które mają być omówione podczas przesłuchania.',
      'Poproś o zawiadomienie o terminie, jeżeli chcesz w nim uczestniczyć osobiście.'
    ],
    heading: 'WNIOSEK O PRZESŁUCHANIE STRONY',
    intro:
      'Na podstawie art. 199 Ordynacji podatkowej, wyrażając zgodę, wnoszę o przesłuchanie mnie jako strony w sprawie wskazanej niżej.',
    sections: [
      { field: f('postepowanie', 'Postępowanie', 'Przedmiot sprawy, organ i sygnatura.'), heading: 'Postępowanie' },
      { field: f('okolicznosci', 'Okoliczności do wyjaśnienia', 'Wypisz fakty, które chcesz przedstawić lub wyjaśnić.'), heading: 'Okoliczności' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego przesłuchanie jest potrzebne i czego nie wyjaśniają dotychczasowe dowody.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'przesłuchanie mnie jako strony postępowania',
      'zawiadomienie o terminie przesłuchania'
    ],
    note: 'Przesłuchanie strony wymaga jej zgody i nie może być przeprowadzone pod przymusem. Organ może odmówić, jeżeli okoliczności są już wystarczająco wyjaśnione.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Prawo przedsiębiorców: kontrola działalności gospodarczej ———
  buildTemplate({
    id: 'biz7-pp-osoba-upowazniona-50',
    category: 'Podatki',
    title: 'Wskazanie osoby upoważnionej do udziału w kontroli działalności gospodarczej',
    description:
      'Czynności kontrolne wykonuje się w obecności przedsiębiorcy lub osoby przez niego upoważnionej, a przedsiębiorca wskazuje tę osobę na piśmie. Podstawa: art. 50 ust. 1 i ust. 3 Prawa przedsiębiorców.',
    sourceUrl: PP,
    sourceLabel: PP_LABEL,
    legalBasis: [pp('50')],
    authority: 'Organ kontroli przeprowadzający kontrolę.',
    deadline:
      'Brak terminu — wskaż osobę przed rozpoczęciem czynności kontrolnych albo niezwłocznie po otrzymaniu zawiadomienia. Sprawdź art. 50 ust. 4 i 5 Prawa przedsiębiorców.',
    risk: 'standard',
    attachments: [
      'Upoważnienie dla osoby wskazanej, jeżeli nie jest pracownikiem',
      'Dane kontaktowe osoby wskazanej',
      'Kopia zawiadomienia o kontroli'
    ],
    checklist: [
      'Wskaż osobę na piśmie — art. 50 ust. 3 Prawa przedsiębiorców wymaga formy pisemnej.',
      'Podaj imię, nazwisko i dane kontaktowe osoby upoważnionej.',
      'Określ zakres upoważnienia i okres, na jaki ma obowiązywać.',
      'Pamiętaj, że czas nieobecności przedsiębiorcy lub osoby upoważnionej nie wlicza się do czasu kontroli, jeżeli stanowi przeszkodę w czynnościach (art. 50 ust. 4).',
      'Sprawdź, czy nie zachodzi wyjątek z art. 50 ust. 2, w którym czynności wykonuje się bez obecności przedsiębiorcy.'
    ],
    heading: 'WSKAZANIE OSOBY UPOWAŻNIONEJ DO UDZIAŁU W KONTROLI',
    intro:
      'Na podstawie art. 50 ust. 3 Prawa przedsiębiorców wskazuję na piśmie osobę upoważnioną do udziału w czynnościach kontrolnych w mojej sprawie.',
    sections: [
      { field: f('kontrola', 'Kontrola', 'Organ kontroli, numer upoważnienia i data zawiadomienia.'), heading: 'Kontrola' },
      { field: f('osoba', 'Osoba upoważniona', 'Imię, nazwisko, stanowisko i dane kontaktowe.'), heading: 'Osoba upoważniona' },
      { field: f('zakres', 'Zakres upoważnienia', 'Wskaż czynności i okres, których dotyczy upoważnienie.'), heading: 'Zakres' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego wskazujesz tę osobę i jak zapewni udział w kontroli.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'przyjęcie wskazania osoby upoważnionej',
      'przeprowadzenie czynności kontrolnych w obecności wskazanej osoby'
    ],
    note: 'Wskazanie osoby nie wstrzymuje kontroli. Jeżeli nie wskażesz osoby, a będziesz nieobecny, czynności mogą być wykonane w obecności innego pracownika lub przywołanego świadka (art. 50 ust. 5).',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz7-pp-wczesniejsze-wszczecie-48',
    category: 'Podatki',
    title: 'Wniosek o wszczęcie kontroli przed upływem 7 dni od zawiadomienia',
    description:
      'Kontrolę wszczyna się nie wcześniej niż po upływie 7 dni od doręczenia zawiadomienia, chyba że przedsiębiorca wniesie o wcześniejsze wszczęcie. Podstawa: art. 48 ust. 2 i ust. 4 Prawa przedsiębiorców.',
    sourceUrl: PP,
    sourceLabel: PP_LABEL,
    legalBasis: [pp('48')],
    authority: 'Organ kontroli, który doręczył zawiadomienie o zamiarze wszczęcia kontroli.',
    deadline:
      'Kontrolę wszczyna się nie wcześniej niż po upływie 7 dni i nie później niż przed upływem 30 dni od doręczenia zawiadomienia (art. 48 ust. 2 Prawa przedsiębiorców). Wniosek złóż przed upływem 7 dni; sprawdź datę doręczenia zawiadomienia.',
    risk: 'standard',
    attachments: [
      'Kopia zawiadomienia o zamiarze wszczęcia kontroli',
      'Uzasadnienie wniosku',
      'Dokumenty potwierdzające gotowość do udziału w kontroli'
    ],
    checklist: [
      'Złóż wniosek przed upływem 7 dni od doręczenia zawiadomienia — po tym terminie kontrola i tak może się rozpocząć.',
      'Pamiętaj, że wcześniejsze wszczęcie wymaga wniosku przedsiębiorcy, a organ wyraża na nie zgodę (art. 48 ust. 4).',
      'Wskaż zakres przedmiotowy kontroli zgodnie z zawiadomieniem.',
      'Sprawdź, czy kontrola nie dotyczy czynności z art. 48 ust. 5, dla których termin 7 dni nie obowiązuje.',
      'Uwzględnij, że jeżeli kontrola nie zostanie wszczęta w ciągu 30 dni, potrzebne będzie ponowne zawiadomienie (art. 48 ust. 2).'
    ],
    heading: 'WNIOSEK O WSZCZĘCIE KONTROLI PRZED UPŁYWEM 7 DNI',
    intro:
      'Na podstawie art. 48 ust. 4 Prawa przedsiębiorców wnoszę o wszczęcie kontroli przed upływem 7 dni od doręczenia zawiadomienia o zamiarze jej wszczęcia.',
    sections: [
      { field: f('kontrola', 'Kontrola', 'Organ kontroli, data doręczenia zawiadomienia i zakres przedmiotowy.'), heading: 'Kontrola' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego zależy Ci na wcześniejszym wszczęciu kontroli.'), heading: 'Uzasadnienie' },
      { field: f('zakres', 'Zakres i gotowość', 'Wskaż dokumenty i osoby, które będą dostępne wcześniej.'), heading: 'Zakres' }
    ],
    requests: [
      'wszczęcie kontroli przed upływem 7 dni od doręczenia zawiadomienia',
      'potwierdzenie terminu wszczęcia kontroli'
    ],
    note: 'Zgoda na wcześniejsze wszczęcie kontroli jest fakultatywna. Wniosek nie zmienia zakresu kontroli wskazanego w zawiadomieniu.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  })
];
