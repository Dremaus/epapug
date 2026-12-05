import type { LetterTemplate } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 6 (sesja 6, 2026-12-05): Kodeks postępowania cywilnego — pisma procesowe,
 * obsada sądu, dowody, zabezpieczenie i klauzula wykonalności.
 *
 * Zasady partii:
 * - cytujemy wyłącznie artykuły obecne w public/corpus/acts/kpc.json (weryfikacja skryptem);
 * - nie używamy numerów z indeksem górnym — artykuły scalone w korpusie
 *   opisujemy słownie i nie cytujemy ich jako odrębnych jednostek;
 * - opłat nie podajemy: ustawy o kosztach sądowych w sprawach cywilnych nie ma w korpusie;
 * - nie duplikujemy wzorów z partii 5: ogólne przywrócenie terminu, ogólne dopuszczenie dowodu,
 *   zabezpieczenie dowodu i zażalenie na postanowienie mają już swoje wzory. Tutaj
 *   przywrócenie terminu dotyczy wyłącznie apelacji, a zabezpieczenie — roszczenia
 *   pieniężnego przed wszczęciem postępowania.
 */

const BATCH = '2026-12-05-s6';

const KPC = 'https://api.sejm.gov.pl/eli/acts/DU/2026/468/text.pdf?type=T';
const KPC_LABEL = 'Kodeks postępowania cywilnego — tekst jednolity Dz.U. 2026 poz. 468 (API Sejmu)';

const kpc = (article: string) => ({ actSlug: 'kpc', actShort: 'KPC', article });

function f(
  id: string,
  label: string,
  hint: string,
  type: LetterTemplate['fields'][number]['type'] = 'textarea',
  options?: string[]
): LetterTemplate['fields'][number] {
  return { id, label, hint, type, required: true, ...(options ? { options } : {}) };
}

const SEND = 'Wyślij listem poleconym za potwierdzeniem odbioru albo złóż osobiście za potwierdzeniem; zachowaj kopię. ePapug niczego nie wysyła.';
const LAWYER = 'Sprawa wysokiego ryzyka — skonsultuj pismo z adwokatem lub radcą prawnym.';
const NO_COSTS = 'Opłatę sprawdź w aktualnej ustawie o kosztach sądowych w sprawach cywilnych (poza korpusem ePapug). Nie podajemy kwot bez źródła.';

export const BATCH6_KPC: LetterTemplate[] = [
  buildTemplate({
    id: 'cyw6-kpc-wezwanie-uzupelnienie-pisma',
    category: 'Cywilne',
    title: 'Wniosek o wezwanie strony przeciwnej do uzupełnienia pisma procesowego',
    description:
      'Wniosek, aby przewodniczący wezwał stronę przeciwną do poprawienia lub uzupełnienia pisma, które nie może otrzymać prawidłowego biegu (art. 130 § 1 KPC). Wskazuje konkretne braki i ich znaczenie dla sprawy.',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('126'), kpc('128'), kpc('130')],
    authority:
      'Sąd, w którym sprawa się toczy; czynności wzywania dokonuje przewodniczący (art. 130 § 1 KPC).',
    deadline:
      'Brak odrębnego terminu na złożenie wniosku — złóż go po doręczeniu wadliwego pisma, zanim sąd nada mu bieg. Przewodniczący wyznacza stronie tygodniowy termin do uzupełnienia (art. 130 § 1 KPC).',
    risk: 'elevated',
    attachments: [
      'Kopia wadliwego pisma albo wskazanie daty jego doręczenia',
      'Wykaz braków formalnych z odwołaniem do art. 126 KPC',
      'Dowód doręczenia wniosku stronie przeciwnej'
    ],
    checklist: [
      'Wskaż konkretne braki: brak podpisu, żądania, wartości przedmiotu sporu, odpisów lub załączników (art. 126 i art. 128 KPC).',
      'Wyjaśnij, dlaczego braki uniemożliwiają nadanie pismu prawidłowego biegu (art. 130 § 1 KPC).',
      'Pamiętaj, że mylne oznaczenie pisma lub oczywiste niedokładności nie są przeszkodą do nadania mu biegu (art. 130 § 1 KPC).',
      'Nie żądaj od razu zwrotu pisma — najpierw wskaż braki i wnieś o wezwanie do ich usunięcia.',
      'Sprawdź, czy sąd nie wezwał już strony do uzupełnienia; wtedy wskaż, czego nie usunięto.',
      SEND
    ],
    heading: 'WNIOSEK O WEZWANIE DO UZUPEŁNIENIA PISMA',
    intro:
      'Na podstawie art. 130 § 1 w związku z art. 126 Kodeksu postępowania cywilnego wnoszę o wezwanie strony przeciwnej do uzupełnienia pisma wskazanego niżej.',
    sections: [
      {
        field: f(
          'pismo',
          'Pismo strony przeciwnej',
          'Rodzaj pisma, data złożenia i data doręczenia; jeżeli znasz — numer karty akt.',
          'text'
        ),
        heading: 'Pismo'
      },
      {
        field: f(
          'braki',
          'Braki formalne',
          'Wymień każdy brak osobno i wskaż, którego wymogu z art. 126 lub art. 128 KPC dotyczy.'
        ),
        heading: 'Braki'
      },
      {
        field: f(
          'znaczenie',
          'Znaczenie braków dla sprawy',
          'Dlaczego bez uzupełnienia pismo nie może otrzymać biegu i jak wpływa to na Twoją obronę.'
        ),
        heading: 'Uzasadnienie'
      },
      {
        field: f(
          'dotychczasowe',
          'Dotychczasowe wezwania',
          'Czy sąd wzywał już do uzupełnienia i czego strona nie usunęła. Jeżeli nie — wpisz „brak”.'
        ),
        heading: 'Dotychczasowe wezwania'
      }
    ],
    requests: [
      'wezwanie strony przeciwnej do poprawienia lub uzupełnienia pisma wskazanego wyżej w terminie tygodniowym pod rygorem zwrotu (art. 130 § 1 KPC)',
      'doręczenie mi odpisu uzupełnionego pisma'
    ],
    note:
      'Sąd wzywa do uzupełnienia z urzędu; wniosek służy zwróceniu uwagi na braki, których sąd nie zauważył.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw6-kpc-zwrot-pisma',
    category: 'Cywilne',
    title: 'Wniosek o zwrot pisma procesowego złożonego omyłkowo',
    description:
      'Wniosek o zwrot pisma, które zostało złożone przez omyłkę — w niewłaściwej sprawie, z niewłaściwym załącznikiem albo przed uzupełnieniem wymogów formalnych. Celem jest niedopuszczenie do wywołania skutków, których składający nie zamierzał.',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('125'), kpc('126'), kpc('130'), kpc('203')],
    authority: 'Sąd, w którym pismo zostało złożone.',
    deadline:
      'Brak terminu — złóż wniosek niezwłocznie, zanim sąd rozpozna pismo. Jeżeli pismem jest pozew, cofnięcie po rozpoczęciu rozprawy może wymagać zgody pozwanego (art. 203 § 1 KPC).',
    risk: 'elevated',
    attachments: [
      'Kopia pisma, którego dotyczy wniosek',
      'Dowód złożenia pisma (potwierdzenie nadania albo prezentata)',
      'Oświadczenie, na czym polegała omyłka'
    ],
    checklist: [
      'Wskaż dokładnie pismo: rodzaj, datę, sygnaturę sprawy, w której je złożono, i numer karty akt.',
      'Opisz omyłkę konkretnie — niewłaściwa sprawa, sąd, strona albo załącznik.',
      'Wyjaśnij, jakie skutki prawne może wywołać pismo i dlaczego nie były zamierzone (art. 125 KPC).',
      'Jeżeli to pozew, sprawdź, czy cofnięcie wymaga zgody pozwanego (art. 203 § 1 KPC).',
      'Poproś o zwrot oryginałów załączników, jeżeli zostały złożone — sąd może zatrzymać kopie w aktach.',
      SEND
    ],
    heading: 'WNIOSEK O ZWROT PISMA PROCESOWEGO',
    intro:
      'Na podstawie art. 125 i art. 130 Kodeksu postępowania cywilnego wnoszę o zwrot pisma procesowego wskazanego niżej, złożonego omyłkowo.',
    sections: [
      {
        field: f(
          'pismo',
          'Pismo',
          'Rodzaj pisma, data złożenia, sygnatura sprawy i numer karty akt, jeżeli go znasz.',
          'text'
        ),
        heading: 'Pismo'
      },
      {
        field: f(
          'omylka',
          'Na czym polegała omyłka',
          'Np. pismo dotyczy innej sprawy, zostało złożone w niewłaściwym sądzie albo dołączono niewłaściwy załącznik.'
        ),
        heading: 'Omyłka'
      },
      {
        field: f(
          'skutki',
          'Skutki, którym należy zapobiec',
          'Jakie skutki procesowe może wywołać pismo i dlaczego nie były zamierzone.'
        ),
        heading: 'Skutki'
      },
      {
        field: f(
          'dotychczasowe',
          'Dotychczasowy bieg pisma',
          'Czy sąd nadał pismu bieg, doręczył je stronie albo wyznaczył termin. Jeżeli nie — wpisz „brak”.'
        ),
        heading: 'Bieg pisma'
      }
    ],
    requests: [
      'zwrot pisma wskazanego wyżej bez nadawania mu biegu',
      'zwrot złożonych w oryginale załączników, jeżeli nie są potrzebne w aktach',
      'nieuwzględnianie pisma przy rozpoznawaniu sprawy'
    ],
    note:
      'Sąd może potraktować wniosek jako cofnięcie pisma; zwrot oryginałów zależy od decyzji sądu i stanu akt.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw6-kpc-przywrocenie-terminu-apelacja',
    category: 'Cywilne',
    title: 'Wniosek o przywrócenie terminu do wniesienia apelacji',
    description:
      'Przywrócenie terminu do apelacji, gdy strona nie wniosła jej w terminie bez swojej winy (art. 168 § 1 KPC). Wniosek składa się razem z apelacją, której termin minął (art. 169 § 3 KPC).',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('168'), kpc('169'), kpc('172'), kpc('368'), kpc('369')],
    authority:
      'Sąd, który wydał zaskarżony wyrok — tam wnosi się apelację (art. 169 § 1 w związku z art. 369 § 1 KPC).',
    deadline:
      'Tydzień od ustania przyczyny uchybienia; równocześnie trzeba złożyć apelację (art. 169 § 1 i 3 KPC). Sprawdź dwutygodniowy termin apelacji z art. 369 § 1 KPC — przywrócenie nie przedłuża go automatycznie.',
    risk: 'high',
    attachments: [
      'Apelacja wraz z odpisem dla strony przeciwnej',
      'Dowody braku winy (np. zaświadczenie lekarskie, dokument zdarzenia losowego)',
      'Dowód doręczenia wyroku z uzasadnieniem',
      'Dowód złożenia wniosku i apelacji'
    ],
    checklist: [
      'Wykaż brak winy — uchybienie musi nastąpić bez Twojej winy (art. 168 § 1 KPC).',
      'Policz tydzień od ustania przyczyny, a nie od pierwotnego terminu apelacji (art. 169 § 1 KPC).',
      'Złóż apelację równocześnie z wnioskiem; bez niej wniosek jest zwykle bezskuteczny (art. 169 § 3 KPC).',
      'Pamiętaj, że po roku od uchybionego terminu przywrócenie jest dopuszczalne tylko w wypadkach wyjątkowych (art. 169 § 4 KPC).',
      'Sprawdź, czy apelacja spełnia wymogi z art. 368 § 1 KPC — wniosek nie zastępuje apelacji.',
      LAWYER
    ],
    heading: 'WNIOSEK O PRZYWRÓCENIE TERMINU DO WNIESIENIA APELACJI',
    intro:
      'Na podstawie art. 168 § 1 w związku z art. 169 Kodeksu postępowania cywilnego wnoszę o przywrócenie terminu do wniesienia apelacji od wyroku wskazanego niżej.',
    sections: [
      {
        field: f(
          'wyrok',
          'Zaskarżony wyrok',
          'Sąd, data wyroku, sygnatura i data doręczenia wyroku z uzasadnieniem.',
          'text'
        ),
        heading: 'Wyrok'
      },
      {
        field: f(
          'przyczyna',
          'Przyczyna uchybienia i brak winy',
          'Opisz okoliczności, które uniemożliwiły wniesienie apelacji w terminie, i dlaczego nie ponosisz winy.'
        ),
        heading: 'Brak winy'
      },
      {
        field: f(
          'dataUstania',
          'Data ustania przyczyny',
          'Dzień, w którym przyczyna uchybienia ustała — od niego biegnie tydzień.',
          'date'
        )
      },
      {
        field: f(
          'apelacja',
          'Apelacja składana równocześnie',
          'Wskaż, że apelacja jest załączona, oraz krótko opisz jej zarzuty i żądanie.'
        ),
        heading: 'Apelacja'
      }
    ],
    requests: [
      'przywrócenie terminu do wniesienia apelacji od wyroku wskazanego wyżej',
      'przyjęcie załączonej apelacji jako złożonej w terminie',
      'rozpoznanie apelacji przez sąd drugiej instancji'
    ],
    note:
      'Wniosek bez równocześnie złożonej apelacji jest zwykle odrzucany. ' + LAWYER,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw6-kpc-ustanowienie-kuratora',
    category: 'Cywilne',
    title: 'Wniosek o ustanowienie kuratora dla strony o nieznanym miejscu pobytu',
    description:
      'Ustanowienie kuratora, gdy miejsce pobytu strony nie jest znane, a trzeba jej doręczyć pozew lub inne pismo wywołujące potrzebę podjęcia obrony praw (art. 143 i art. 144 KPC).',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('143'), kpc('144'), kpc('145'), kpc('146')],
    authority:
      'Sąd orzekający (art. 143 KPC); w toku sprawy kuratora ustanawia przewodniczący (art. 144 § 1 KPC).',
    deadline:
      'Brak terminu — wniosek składa osoba zainteresowana, gdy miejsce pobytu strony nie jest znane i trzeba doręczyć pozew lub pismo wywołujące potrzebę obrony praw (art. 143 KPC). Sprawdź, czy nie wystarczy doręczenie przez wywieszenie (art. 145 KPC).',
    risk: 'elevated',
    attachments: [
      'Dowody nieznanego miejsca pobytu (zwroty korespondencji, informacja z ewidencji, wpisy w rejestrach)',
      'Odpis pisma, które ma być doręczone',
      'Kopia pozwu albo pisma wszczynającego postępowanie'
    ],
    checklist: [
      'Uprawdopodobnij, że miejsce pobytu strony nie jest znane — nie wystarczy samo twierdzenie (art. 144 § 1 KPC).',
      'Wskaż ostatni znany adres i podejmowane próby ustalenia nowego miejsca pobytu.',
      'Sprawdź, czy zachodzi potrzeba doręczenia pozwu lub pisma wywołującego obronę praw (art. 143 KPC).',
      'W sprawach alimentacyjnych i o ustalenie pochodzenia dziecka przewodniczący przeprowadza dochodzenie w celu ustalenia miejsca zamieszkania lub pobytu pozwanego (art. 144 § 1 KPC).',
      'Pamiętaj, że doręczenie kuratorowi staje się skuteczne z chwilą doręczenia mu pisma (art. 144 § 3 KPC).',
      SEND
    ],
    heading: 'WNIOSEK O USTANOWIENIE KURATORA',
    intro:
      'Na podstawie art. 143 i art. 144 Kodeksu postępowania cywilnego wnoszę o ustanowienie kuratora dla strony, której miejsce pobytu nie jest znane.',
    sections: [
      {
        field: f(
          'strona',
          'Strona, dla której ma być ustanowiony kurator',
          'Imię i nazwisko (nazwa), ostatni znany adres oraz podstawa udziału w sprawie.',
          'text'
        ),
        heading: 'Strona'
      },
      {
        field: f(
          'pismo',
          'Pismo do doręczenia',
          'Rodzaj pisma, data i sygnatura; wyjaśnij, dlaczego wymaga ono podjęcia obrony praw.',
          'text'
        ),
        heading: 'Pismo'
      },
      {
        field: f(
          'poszukiwania',
          'Próby ustalenia miejsca pobytu',
          'Jakie czynności podjąłeś i z jakim skutkiem — korespondencja, ewidencja, rejestry, rozmowy.'
        ),
        heading: 'Poszukiwania'
      },
      {
        field: f(
          'dowody',
          'Dowody',
          'Wymień dowody i wskaż, co każdy z nich wykazuje.'
        ),
        heading: 'Dowody'
      }
    ],
    requests: [
      'ustanowienie kuratora dla strony wskazanej wyżej',
      'doręczenie kuratorowi pisma wskazanego wyżej',
      'zawiadomienie mnie o ustanowieniu kuratora'
    ],
    note:
      'Kurator nie zastępuje strony w czynnościach wymagających jej osobistej woli; jego zadaniem jest umożliwienie doręczenia i obrony praw.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw6-kpc-wylaczenie-sedziego',
    category: 'Cywilne',
    title: 'Wniosek o wyłączenie sędziego w sprawie cywilnej',
    description:
      'Wyłączenie sędziego z mocy ustawy (art. 48 KPC) albo z powodu okoliczności mogącej wywołać uzasadnioną wątpliwość co do jego bezstronności (art. 49 KPC). Wniosek wymaga uprawdopodobnienia przyczyn.',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('48'), kpc('49'), kpc('50'), kpc('52')],
    authority:
      'Sąd, w którym sprawa się toczy (art. 50 § 1 i art. 52 § 1 KPC).',
    deadline:
      'Brak sztywnego terminu — wniosek zgłasza się na piśmie lub ustnie do protokołu (art. 50 § 1 KPC). Po przystąpieniu do rozprawy uprawdopodobnij, że przyczyna wyłączenia powstała później lub wcześniej nie była Ci znana (art. 50 § 2 KPC).',
    risk: 'elevated',
    attachments: [
      'Dowody okoliczności uzasadniających wyłączenie (dokumenty, korespondencja, wpisy)',
      'Kopia pisma albo wezwania, z którego wynika udział sędziego w sprawie',
      'Oświadczenie, kiedy dowiedziałeś się o przyczynie wyłączenia'
    ],
    checklist: [
      'Wskaż podstawę: wyłączenie z mocy ustawy z art. 48 § 1 KPC albo okoliczność z art. 49 § 1 KPC.',
      'Uprawdopodobnij przyczyny wyłączenia — samo niezadowolenie z przebiegu sprawy nie wystarczy (art. 50 § 1 KPC).',
      'Jeżeli przystąpiłeś już do rozprawy, wyjaśnij, że przyczyna powstała później lub wcześniej nie była znana (art. 50 § 2 KPC).',
      'Pamiętaj, że do czasu rozstrzygnięcia wniosku nie może zostać wydane orzeczenie kończące postępowanie (art. 50 § 3 pkt 2 KPC).',
      'Nie opieraj wniosku wyłącznie na sposobie rozstrzygnięcia o dowodach — takie okoliczności co do zasady nie uzasadniają wyłączenia.',
      SEND
    ],
    heading: 'WNIOSEK O WYŁĄCZENIE SĘDZIEGO',
    intro:
      'Na podstawie art. 48 i art. 49 w związku z art. 50 Kodeksu postępowania cywilnego wnoszę o wyłączenie sędziego wskazanego niżej.',
    sections: [
      {
        field: f(
          'sedzia',
          'Sędzia',
          'Imię i nazwisko sędziego oraz skład, w którym rozpoznaje sprawę — jeżeli są znane.',
          'text'
        ),
        heading: 'Sędzia'
      },
      {
        field: f(
          'podstawa',
          'Podstawa wyłączenia',
          'Wskaż konkretny punkt art. 48 § 1 KPC albo opisz okoliczność z art. 49 § 1 KPC.',
          'select',
          ['art. 48 § 1 KPC — wyłączenie z mocy ustawy', 'art. 49 § 1 KPC — uzasadniona wątpliwość co do bezstronności']
        )
      },
      {
        field: f(
          'okolicznosci',
          'Okoliczności',
          'Opisz fakty: stosunek do strony, wcześniejszy udział w sprawie, inne powiązania. Bez ocen i domysłów.'
        ),
        heading: 'Okoliczności'
      },
      {
        field: f(
          'dowody',
          'Dowody i moment powzięcia wiadomości',
          'Wskaż dowody oraz kiedy dowiedziałeś się o okolicznościach — to istotne po przystąpieniu do rozprawy.'
        ),
        heading: 'Dowody'
      }
    ],
    requests: [
      'wyłączenie sędziego wskazanego wyżej od rozpoznawania sprawy',
      'rozpoznanie wniosku po złożeniu wyjaśnienia przez sędziego (art. 52 § 2 KPC)',
      'wstrzymanie wydania orzeczenia kończącego postępowanie do czasu rozstrzygnięcia wniosku (art. 50 § 3 pkt 2 KPC)'
    ],
    note:
      'Wniosek składa się w sądzie, w którym sprawa się toczy; ponowne żądanie co do tego samego sędziego z tych samych przyczyn jest niedopuszczalne.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw6-kpc-wylaczenie-bieglego',
    category: 'Cywilne',
    title: 'Wniosek o wyłączenie biegłego',
    description:
      'Wyłączenie biegłego z przyczyn, z jakich można żądać wyłączenia sędziego (art. 281 § 1 KPC). Wniosek można zgłosić aż do ukończenia czynności biegłego.',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('278'), kpc('280'), kpc('281')],
    authority: 'Sąd prowadzący sprawę; o wyłączeniu rozstrzyga po wysłuchaniu stron i biegłego (art. 281 § 2 KPC).',
    deadline:
      'Brak terminu — wniosek można zgłosić aż do ukończenia czynności biegłego (art. 281 § 1 KPC). Po rozpoczęciu czynności uprawdopodobnij, że przyczyna wyłączenia powstała później lub wcześniej nie była Ci znana (art. 281 § 1 KPC).',
    risk: 'elevated',
    attachments: [
      'Kopia opinii, zlecenia albo protokołu czynności biegłego',
      'Dowody okoliczności uzasadniających wyłączenie',
      'Korespondencja z biegłym, jeżeli istnieje'
    ],
    checklist: [
      'Wskaż przyczynę odpowiadającą podstawom wyłączenia sędziego z art. 48 lub art. 49 KPC (art. 281 § 1 KPC).',
      'Jeżeli biegły rozpoczął już czynności, uprawdopodobnij, że przyczyna powstała później lub wcześniej nie była znana (art. 281 § 1 KPC).',
      'Nie opieraj wniosku wyłącznie na treści opinii — niezadowolenie z wniosków biegłego to nie powód wyłączenia.',
      'Pamiętaj, że sąd wysłuchuje stron i biegłego, chyba że prowadziłoby to do nadmiernej zwłoki (art. 281 § 2 KPC).',
      'Wskaż, czy wnosisz o powołanie innego biegłego, czy tylko o wyłączenie obecnego.',
      SEND
    ],
    heading: 'WNIOSEK O WYŁĄCZENIE BIEGŁEGO',
    intro:
      'Na podstawie art. 281 § 1 Kodeksu postępowania cywilnego wnoszę o wyłączenie biegłego wskazanego niżej.',
    sections: [
      {
        field: f(
          'biegly',
          'Biegły i opinia',
          'Imię i nazwisko biegłego, dziedzina, przedmiot opinii i etap, na którym jest sprawa.',
          'text'
        ),
        heading: 'Biegły'
      },
      {
        field: f(
          'podstawa',
          'Podstawa wyłączenia',
          'Opisz okoliczność, która odpowiada przyczynom wyłączenia sędziego — powiązanie ze stroną, wcześniejszy udział, inna zależność.'
        ),
        heading: 'Podstawa'
      },
      {
        field: f(
          'moment',
          'Kiedy dowiedziałeś się o przyczynie',
          'Data i okoliczności powzięcia wiadomości — istotne, jeżeli biegły rozpoczął już czynności.',
          'text'
        ),
        heading: 'Moment powzięcia wiadomości'
      },
      {
        field: f(
          'dowody',
          'Dowody',
          'Wskaż dokumenty, wpisy, korespondencję i inne dowody oraz co każdy z nich wykazuje.'
        ),
        heading: 'Dowody'
      }
    ],
    requests: [
      'wyłączenie biegłego wskazanego wyżej',
      'powołanie innego biegłego do sporządzenia opinii',
      'wstrzymanie czynności biegłego do czasu rozstrzygnięcia wniosku'
    ],
    note:
      'Wyłączenie biegłego nie oznacza automatycznego unieważnienia już wykonanych czynności — sąd ocenia ich przydatność.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw6-kpc-dowod-z-dokumentu',
    category: 'Cywilne',
    title: 'Wniosek o przeprowadzenie dowodu z dokumentu',
    description:
      'Wniosek o dopuszczenie i przeprowadzenie dowodu z konkretnego dokumentu na fakt istotny dla rozstrzygnięcia (art. 227 KPC). Wskazuje, czy dokument jest urzędowy, czy prywatny, i co ma udowodnić.',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('129'), kpc('227'), kpc('244'), kpc('245'), kpc('250'), kpc('256')],
    authority: 'Sąd rozpoznający sprawę.',
    deadline:
      'Brak odrębnego terminu — zgłoś dowód przed zamknięciem rozprawy. Sąd może pominąć spóźnione twierdzenia i dowody, więc sprawdź aktualny przepis i termin rozprawy.',
    risk: 'elevated',
    attachments: [
      'Dokument albo jego czytelna kopia',
      'Odpis dokumentu dla strony przeciwnej',
      'Tłumaczenie przysięgłe, jeżeli dokument jest w języku obcym'
    ],
    checklist: [
      'Wskaż fakt istotny dla rozstrzygnięcia — przedmiotem dowodu są fakty mające znaczenie dla sprawy (art. 227 KPC).',
      'Określ, czy dokument jest urzędowy (art. 244 KPC), czy prywatny (art. 245 KPC) — ma to wpływ na zakres dowodu.',
      'Złóż oryginał albo odpis poświadczony zgodnie z wymogami; sąd może zażądać oryginału (art. 129 § 1 i 4 KPC).',
      'Jeżeli dokument jest w języku obcym, sąd może zażądać tłumaczenia przez tłumacza przysięgłego (art. 256 KPC).',
      'Sprawdź, czy dokument nie znajduje się już w aktach sprawy — wtedy nie trzeba go ponownie składać.',
      SEND
    ],
    heading: 'WNIOSEK O PRZEPROWADZENIE DOWODU Z DOKUMENTU',
    intro:
      'Na podstawie art. 227 w związku z art. 244 i art. 245 Kodeksu postępowania cywilnego wnoszę o dopuszczenie dowodu z dokumentu wskazanego niżej.',
    sections: [
      {
        field: f(
          'fakt',
          'Fakt, który ma być wykazany',
          'Sformułuj fakt konkretnie, z datą i osobami — bez ocen prawnych.',
          'text'
        ),
        heading: 'Fakt'
      },
      {
        field: f(
          'dokument',
          'Dokument',
          'Nazwa, data, wystawca, numer i treść dokumentu; wskaż, gdzie znajduje się oryginał.'
        ),
        heading: 'Dokument'
      },
      {
        field: f(
          'rodzaj',
          'Rodzaj dokumentu',
          'Wybierz rodzaj — od niego zależy zakres dowodu.',
          'select',
          ['dokument urzędowy', 'dokument prywatny']
        )
      },
      {
        field: f(
          'znaczenie',
          'Znaczenie dla rozstrzygnięcia',
          'Dlaczego dokument jest potrzebny i czego nie wykazują już inne dowody.'
        ),
        heading: 'Uzasadnienie'
      }
    ],
    requests: [
      'dopuszczenie dowodu z dokumentu wskazanego wyżej na fakt wskazany wyżej',
      'przeprowadzenie dowodu przez włączenie dokumentu do akt sprawy',
      'zobowiązanie do przedłożenia oryginału, jeżeli sąd uzna to za konieczne (art. 129 § 4 KPC)'
    ],
    note:
      'Dowód z dokumentu nie zastępuje dowodu z opinii biegłego, gdy rozstrzygnięcie wymaga wiadomości specjalnych.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw6-kpc-zobowiazanie-wydanie-dokumentu',
    category: 'Cywilne',
    title: 'Wniosek o zobowiązanie do wydania dokumentu',
    description:
      'Wniosek o zobowiązanie osoby trzeciej albo strony przeciwnej do przedstawienia dokumentu znajdującego się w jej posiadaniu, który stanowi dowód faktu istotnego dla rozstrzygnięcia (art. 248 § 1 KPC).',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('248'), kpc('249'), kpc('250'), kpc('251')],
    authority: 'Sąd rozpoznający sprawę.',
    deadline:
      'Termin wyznacza sąd w zarządzeniu (art. 248 § 1 KPC). Wniosek złóż, gdy dokument jest w posiadaniu osoby trzeciej lub strony przeciwnej i stanowi dowód istotnego faktu — sprawdź aktualny etap sprawy.',
    risk: 'elevated',
    attachments: [
      'Opis dokumentu: nazwa, data, wystawca, numer i treść',
      'Dowód, że dokument znajduje się w posiadaniu wskazanej osoby',
      'Dowód próby uzyskania dokumentu samodzielnie',
      'Odpis wniosku dla strony przeciwnej'
    ],
    checklist: [
      'Opisz dokument precyzyjnie — sąd musi wiedzieć, którego dokumentu dotyczy zarządzenie (art. 248 § 1 KPC).',
      'Wykaż, że dokument stanowi dowód faktu istotnego dla rozstrzygnięcia (art. 227 i art. 248 § 1 KPC).',
      'Wskaż posiadacza dokumentu: osobę trzecią, stronę przeciwną albo podmiot publiczny.',
      'Sprawdź wyjątki z art. 248 § 2 KPC — m.in. prawo odmowy zeznań i dokumenty osób trzecich.',
      'Pamiętaj, że za nieuzasadnioną odmowę osoba trzecia może zostać ukarana grzywną (art. 251 KPC).',
      'Jeżeli dokument znajduje się w aktach organu publicznego, wystarczy urzędowo poświadczony odpis lub wyciąg (art. 250 § 1 KPC).'
    ],
    heading: 'WNIOSEK O ZOBOWIĄZANIE DO WYDANIA DOKUMENTU',
    intro:
      'Na podstawie art. 248 § 1 Kodeksu postępowania cywilnego wnoszę o zobowiązanie wskazanej osoby do przedstawienia dokumentu opisanego niżej.',
    sections: [
      {
        field: f(
          'dokument',
          'Dokument',
          'Nazwa, data, wystawca, numer, treść i format; jeżeli znasz — numer karty w innych aktach.'
        ),
        heading: 'Dokument'
      },
      {
        field: f(
          'posiadacz',
          'Posiadacz dokumentu',
          'Imię i nazwisko (nazwa) oraz adres osoby, która ma dokument, i podstawa jej udziału w sprawie.',
          'text'
        ),
        heading: 'Posiadacz'
      },
      {
        field: f(
          'fakt',
          'Fakt, który dokument ma wykazać',
          'Wskaż fakt istotny dla rozstrzygnięcia i związek dokumentu z tym faktem.'
        ),
        heading: 'Fakt'
      },
      {
        field: f(
          'proba',
          'Próba uzyskania dokumentu',
          'Czy zwracałeś się o dokument bezpośrednio i z jakim skutkiem. Jeżeli nie — wyjaśnij dlaczego.'
        ),
        heading: 'Próba uzyskania'
      }
    ],
    requests: [
      'zobowiązanie posiadacza do przedstawienia dokumentu wskazanego wyżej w terminie i miejscu oznaczonym przez sąd (art. 248 § 1 KPC)',
      'wezwanie posiadacza do wskazania przyczyn odmowy, jeżeli dokumentu nie wyda',
      'ukaranie grzywną osoby trzeciej w razie nieuzasadnionej odmowy (art. 251 KPC)'
    ],
    note:
      'Jeżeli dokument znajduje się w aktach organu publicznego, wystarczy urzędowo poświadczony odpis lub wyciąg; sąd może jednak zarządzić przedstawienie oryginału (art. 250 KPC).',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw6-kpc-przesluchanie-strony',
    category: 'Cywilne',
    title: 'Wniosek o dopuszczenie dowodu z przesłuchania strony',
    description:
      'Wniosek o przesłuchanie strony, gdy po wyczerpaniu innych środków dowodowych pozostały niewyjaśnione fakty istotne dla rozstrzygnięcia (art. 299 KPC). Dowód ma charakter pomocniczy i subsydiarny.',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('299'), kpc('300'), kpc('302'), kpc('303'), kpc('304')],
    authority: 'Sąd rozpoznający sprawę.',
    deadline:
      'Brak odrębnego terminu — dowód dopuszcza się po wyczerpaniu innych środków dowodowych lub w ich braku (art. 299 KPC). Zgłoś wniosek przed zamknięciem rozprawy.',
    risk: 'elevated',
    attachments: [
      'Lista faktów, które pozostają niewyjaśnione',
      'Wskazanie dowodów już przeprowadzonych albo przyczyn ich braku',
      'Propozycja pytań do strony'
    ],
    checklist: [
      'Wykaż, że inne środki dowodowe zostały wyczerpane albo ich nie ma (art. 299 KPC).',
      'Wskaż konkretne fakty, które pozostają niewyjaśnione i mają znaczenie dla rozstrzygnięcia.',
      'Określ, kogo należy przesłuchać — stronę osobiście, a w przypadku osoby prawnej osoby z organu reprezentacji (art. 300 KPC).',
      'Pamiętaj, że sąd przesłuchuje najpierw bez odbierania przyrzeczenia i może poprzestać na tym przesłuchaniu (art. 303 KPC).',
      'Nie traktuj tego dowodu jako sposobu na obejście innych dowodów — ma charakter subsydiarny.',
      SEND
    ],
    heading: 'WNIOSEK O DOPUSZCZENIE DOWODU Z PRZESŁUCHANIA STRONY',
    intro:
      'Na podstawie art. 299 Kodeksu postępowania cywilnego wnoszę o dopuszczenie dowodu z przesłuchania strony wskazanej niżej.',
    sections: [
      {
        field: f(
          'fakty',
          'Fakty pozostające niewyjaśnione',
          'Wymień fakty, których nie wyjaśniły dotychczasowe dowody, i wyjaśnij ich znaczenie dla sprawy.'
        ),
        heading: 'Fakty'
      },
      {
        field: f(
          'wyczerpanie',
          'Wyczerpanie innych środków dowodowych',
          'Wskaż przeprowadzone dowody albo przyczyny, dla których innych dowodów nie ma.'
        ),
        heading: 'Inne dowody'
      },
      {
        field: f(
          'strona',
          'Strona do przesłuchania',
          'Imię i nazwisko oraz rola w sprawie; przy osobie prawnej — osoba z organu reprezentacji.',
          'text'
        ),
        heading: 'Strona'
      },
      {
        field: f(
          'pytania',
          'Proponowane pytania',
          'Sformułuj pytania numerowo; każde powinno dotyczyć jednego faktu.'
        ),
        heading: 'Pytania'
      }
    ],
    requests: [
      'dopuszczenie dowodu z przesłuchania strony wskazanej wyżej',
      'przeprowadzenie przesłuchania na rozprawie',
      'przesłuchanie strony co do faktów wskazanych wyżej'
    ],
    note:
      'Sąd może odmówić przesłuchania strony, jeżeli uzna, że pozostałe dowody wystarczają do rozstrzygnięcia.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw6-kpc-zabezpieczenie-roszczenia-pienieznego',
    category: 'Cywilne',
    title: 'Wniosek o zabezpieczenie roszczenia pieniężnego przed wszczęciem postępowania',
    description:
      'Zabezpieczenie roszczenia pieniężnego przed wniesieniem pozwu (art. 730 § 2 KPC). Wniosek musi wskazywać sposób zabezpieczenia i sumę zabezpieczenia (art. 736 § 1 KPC); po jego uwzględnieniu sąd wyznacza termin na wniesienie pisma wszczynającego postępowanie.',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('730'), kpc('731'), kpc('733'), kpc('734'), kpc('736'), kpc('737')],
    authority:
      'Sąd właściwy do rozpoznania sprawy w pierwszej instancji (art. 734 KPC).',
    deadline:
      'Sąd wyznacza termin na wniesienie pisma wszczynającego postępowanie, nie dłuższy niż dwa tygodnie, pod rygorem upadku zabezpieczenia (art. 733 § 1 KPC). Sprawdź pouczenie i nie przegap tego terminu.',
    risk: 'high',
    attachments: [
      'Dowody uprawdopodobniające roszczenie',
      'Dowody interesu prawnego w zabezpieczeniu',
      'Wskazanie majątku obowiązanego, który ma być zajęty',
      'Odpis wniosku dla obowiązanego, jeżeli jest znany'
    ],
    checklist: [
      'Uprawdopodobnij roszczenie oraz interes prawny w zabezpieczeniu; wniosek musi zawierać uprawdopodobnienie okoliczności uzasadniających (art. 736 § 1 pkt 2 KPC).',
      'Wskaż sposób zabezpieczenia, a przy roszczeniu pieniężnym także sumę zabezpieczenia (art. 736 § 1 pkt 1 KPC).',
      'Pamiętaj, że suma zabezpieczenia nie może być wyższa od dochodzonego roszczenia wraz z odsetkami i kosztami wykonania (art. 736 § 3 KPC).',
      'Zabezpieczenie nie może zmierzać do zaspokojenia roszczenia, chyba że ustawa stanowi inaczej (art. 731 KPC).',
      'Po uwzględnieniu wniosku wnieś pozew w terminie wyznaczonym przez sąd, inaczej zabezpieczenie upadnie (art. 733 § 1 KPC).',
      'Sąd rozpoznaje wniosek bezzwłocznie, nie później niż w terminie tygodnia od jego wpływu (art. 737 KPC).',
      LAWYER
    ],
    heading: 'WNIOSEK O ZABEZPIECZENIE ROSZCZENIA PIENIĘŻNEGO',
    intro:
      'Na podstawie art. 730 § 2 w związku z art. 736 § 1 Kodeksu postępowania cywilnego wnoszę o zabezpieczenie roszczenia pieniężnego przed wszczęciem postępowania.',
    sections: [
      {
        field: f(
          'roszczenie',
          'Roszczenie i suma zabezpieczenia',
          'Opisz roszczenie, jego podstawę i wskazaną sumę zabezpieczenia — bez kwot, których nie potrafisz uzasadnić.'
        ),
        heading: 'Roszczenie'
      },
      {
        field: f(
          'sposob',
          'Sposób zabezpieczenia',
          'Np. zajęcie rachunku bankowego, wynagrodzenia, wierzytelności albo ruchomości; wskaż konkretny majątek.',
          'text'
        ),
        heading: 'Sposób zabezpieczenia'
      },
      {
        field: f(
          'interes',
          'Interes prawny',
          'Wyjaśnij, dlaczego brak zabezpieczenia uniemożliwi lub poważnie utrudni wykonanie przyszłego orzeczenia.'
        ),
        heading: 'Interes prawny'
      },
      {
        field: f(
          'przedmiot',
          'Przedmiot przyszłej sprawy',
          'Zwięźle przedstaw przedmiot sprawy, którą zamierzasz wszcząć po zabezpieczeniu (art. 736 § 2 KPC).'
        ),
        heading: 'Przedmiot sprawy'
      }
    ],
    requests: [
      'udzielenie zabezpieczenia roszczenia pieniężnego w sposób wskazany wyżej',
      'wyznaczenie terminu na wniesienie pisma wszczynającego postępowanie pod rygorem upadku zabezpieczenia (art. 733 § 1 KPC)',
      'doręczenie postanowienia o udzieleniu zabezpieczenia'
    ],
    note:
      'Zabezpieczenie przed pozwem jest środkiem tymczasowym i nie rozstrzyga sprawy. ' + LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw6-kpc-uchylenie-zabezpieczenia',
    category: 'Cywilne',
    title: 'Wniosek o uchylenie zabezpieczenia roszczenia',
    description:
      'Wniosek obowiązanego o uchylenie lub zmianę prawomocnego postanowienia o zabezpieczeniu, gdy odpadła albo zmieniła się przyczyna zabezpieczenia (art. 742 § 1 KPC).',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('741'), kpc('742'), kpc('744')],
    authority: 'Sąd, który udzielił zabezpieczenia (art. 742 § 1 KPC).',
    deadline:
      'Obowiązany może żądać uchylenia w każdym czasie, gdy odpadnie lub zmieni się przyczyna zabezpieczenia (art. 742 § 1 KPC). Sprawdź, czy zabezpieczenie nie upadło już z mocy art. 744 KPC.',
    risk: 'elevated',
    attachments: [
      'Kopia postanowienia o udzieleniu zabezpieczenia',
      'Dowody odpadnięcia albo zmiany przyczyny zabezpieczenia',
      'Dowód złożenia sumy zabezpieczenia, jeżeli została wpłacona'
    ],
    checklist: [
      'Wykaż, że odpadła lub zmieniła się przyczyna zabezpieczenia — nie wystarczy samo twierdzenie (art. 742 § 1 KPC).',
      'Wskaż, czy żądasz uchylenia w całości, czy zmiany sposobu zabezpieczenia.',
      'Pamiętaj, że przed wydaniem postanowienia sąd wysłuchuje uprawnionego (art. 742 § 2 KPC).',
      'Sprawdź, czy złożenie sumy zabezpieczenia żądanej przez uprawnionego powoduje upadek zabezpieczenia (art. 742 § 1 KPC).',
      'Uwzględnij, że zabezpieczenie upada także w razie prawomocnego zwrotu, odrzucenia, oddalenia pozwu albo umorzenia postępowania (art. 744 KPC).',
      SEND
    ],
    heading: 'WNIOSEK O UCHYLENIE ZABEZPIECZENIA',
    intro:
      'Na podstawie art. 742 § 1 Kodeksu postępowania cywilnego wnoszę o uchylenie zabezpieczenia udzielonego postanowieniem wskazanym niżej.',
    sections: [
      {
        field: f(
          'postanowienie',
          'Postanowienie o zabezpieczeniu',
          'Sąd, data, sygnatura i sposób zabezpieczenia wskazany w postanowieniu.',
          'text'
        ),
        heading: 'Postanowienie'
      },
      {
        field: f(
          'przyczyna',
          'Przyczyna uchylenia',
          'Opisz, jaka przyczyna zabezpieczenia odpadła albo jak się zmieniła — z datami i dowodami.'
        ),
        heading: 'Przyczyna'
      },
      {
        field: f(
          'zmiana',
          'Zmiana okoliczności',
          'Co zmieniło się od wydania postanowienia i dlaczego dalsze zabezpieczenie jest nieuzasadnione.'
        ),
        heading: 'Zmiana okoliczności'
      },
      {
        field: f(
          'dowody',
          'Dowody',
          'Wskaż dokumenty, zaświadczenia i inne dowody oraz co każdy z nich wykazuje.'
        ),
        heading: 'Dowody'
      }
    ],
    requests: [
      'uchylenie zabezpieczenia udzielonego postanowieniem wskazanym wyżej',
      'ewentualnie zmianę sposobu zabezpieczenia na mniej uciążliwy',
      'wysłuchanie uprawnionego przed rozstrzygnięciem wniosku (art. 742 § 2 KPC)'
    ],
    note:
      'Uchylenie zabezpieczenia nie oznacza, że roszczenie nie istnieje — rozstrzyga o nim sąd w sprawie głównej.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw6-kpc-klauzula-wykonalnosci',
    category: 'Cywilne',
    title: 'Wniosek o nadanie klauzuli wykonalności',
    description:
      'Wniosek wierzyciela o nadanie klauzuli wykonalności tytułowi egzekucyjnemu (art. 782 § 1 KPC), aby uzyskać tytuł wykonawczy i wszcząć egzekucję (art. 776 KPC).',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('776'), kpc('777'), kpc('781'), kpc('782'), kpc('783'), kpc('786')],
    authority:
      'Sąd pierwszej instancji, w którym sprawa się toczyła lub toczy (art. 781 § 1 KPC).',
    deadline:
      'Brak terminu — klauzulę nadaje sąd na wniosek wierzyciela (art. 782 § 1 KPC). Sprawdź, czy roszczenie nie jest przedawnione i czy wykonanie nie zależy od dodatkowego dokumentu (art. 786 KPC).',
    risk: 'elevated',
    attachments: [
      'Tytuł egzekucyjny w oryginale albo odpis',
      'Dowód prawomocności albo natychmiastowej wykonalności',
      'Dokument stwierdzający zdarzenie, od którego zależy wykonanie (art. 786 KPC)',
      'Odpis wniosku dla dłużnika, jeżeli jest wymagany'
    ],
    checklist: [
      'Sprawdź, czy dokument jest tytułem egzekucyjnym w rozumieniu art. 777 § 1 KPC — nie każdy wyrok lub akt notarialny nim jest.',
      'Wskaż sąd pierwszej instancji, który sprawę rozpoznawał; tam składa się wniosek (art. 781 § 1 KPC).',
      'Wnieś wniosek jako wierzyciel — klauzulę nadaje się na wniosek (art. 782 § 1 KPC).',
      'Określ świadczenie podlegające egzekucji i wskaż, czy orzeczenie jest prawomocne, czy natychmiast wykonalne (art. 783 § 1 KPC).',
      'Jeżeli wykonanie zależy od zdarzenia, dołącz dokument urzędowy albo prywatny z podpisem urzędowo poświadczonym (art. 786 § 1 KPC).',
      'Sprawdź przedawnienie roszczenia — sąd może odmówić nadania klauzuli, jeżeli z okoliczności wynika, że roszczenie uległo przedawnieniu.',
      NO_COSTS
    ],
    heading: 'WNIOSEK O NADANIE KLAUZULI WYKONALNOŚCI',
    intro:
      'Na podstawie art. 782 § 1 w związku z art. 776 i art. 777 Kodeksu postępowania cywilnego wnoszę o nadanie klauzuli wykonalności tytułowi egzekucyjnemu wskazanemu niżej.',
    sections: [
      {
        field: f(
          'tytul',
          'Tytuł egzekucyjny',
          'Rodzaj tytułu, sąd lub notariusz, data, sygnatura i strony.',
          'text'
        ),
        heading: 'Tytuł egzekucyjny'
      },
      {
        field: f(
          'swiadczenie',
          'Świadczenie podlegające egzekucji',
          'Opisz świadczenie i zakres egzekucji; wskaż, czy orzeczenie jest prawomocne, czy natychmiast wykonalne.'
        ),
        heading: 'Świadczenie'
      },
      {
        field: f(
          'warunek',
          'Zdolność do wykonania',
          'Czy wykonanie zależy od zdarzenia, terminu albo świadczenia wzajemnego. Jeżeli nie — wpisz „brak”.'
        ),
        heading: 'Warunki wykonania'
      },
      {
        field: f(
          'dane',
          'Dane wierzyciela i dłużnika',
          'Imiona i nazwiska (nazwy), adresy oraz dane do doręczenia tytułu wykonawczego.',
          'text'
        ),
        heading: 'Strony'
      }
    ],
    requests: [
      'nadanie klauzuli wykonalności tytułowi egzekucyjnemu wskazanemu wyżej',
      'wydanie tytułu wykonawczego',
      'wskazanie w postanowieniu świadczenia i zakresu egzekucji (art. 783 § 1 KPC)'
    ],
    note:
      'Klauzula wykonalności nie jest badaniem zasadności roszczenia; sąd bada jednak przesłanki odmowy, w tym oczywistą sprzeczność z prawem i przedawnienie.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  })
];
