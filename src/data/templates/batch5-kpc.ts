import type { LetterTemplate } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 5 (sesja 5, 2026-12-05): Kodeks postępowania cywilnego.
 *
 * Zasady partii:
 * - cytujemy wyłącznie artykuły obecne w public/corpus/acts/kpc.json (weryfikacja skryptem);
 * - nie używamy numerów z indeksem górnym — artykuły scalone w korpusie opisujemy słownie;
 * - opłat nie podajemy: ustawy o kosztach sądowych w sprawach cywilnych nie ma w korpusie;
 * - „wniosek o zwolnienie od kosztów sądowych” pominięto, bo jego materialna podstawa jest
 *   w ustawie o kosztach sądowych (poza korpusem); wzór pełnomocnika z urzędu już istnieje
 *   jako cyw-pelnomocnik-z-urzedu, więc go nie duplikujemy.
 */

const BATCH = '2026-12-05-s5';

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

const COSTS = 'Opłatę sprawdź w aktualnej ustawie o kosztach sądowych w sprawach cywilnych (poza korpusem ePapug). Nie podajemy kwot bez źródła.';
const SEND = 'Wyślij listem poleconym za potwierdzeniem odbioru albo złóż osobiście za potwierdzeniem; zachowaj kopię. ePapug niczego nie wysyła.';
const LAWYER = 'Sprawa wysokiego ryzyka — skonsultuj pismo z adwokatem lub radcą prawnym.';

export const BATCH5_KPC: LetterTemplate[] = [
  buildTemplate({
    id: 'cyw5-kpc-przywrocenie-terminu',
    category: 'Cywilne',
    title: 'Wniosek o przywrócenie terminu w sprawie cywilnej',
    description:
      'Przywrócenie terminu, gdy strona nie dokonała czynności procesowej bez swojej winy (art. 168 § 1 KPC). Wniosek składa się razem z czynnością, której termin minął.',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('167'), kpc('168'), kpc('169'), kpc('171')],
    authority: 'Sąd, w którym czynność miała być dokonana (art. 169 § 1 KPC).',
    deadline:
      'Wniosek wnosi się w ciągu tygodnia od ustania przyczyny uchybienia terminu; równocześnie trzeba dokonać czynności procesowej (art. 169 § 1 i 3 KPC). Po roku od uchybionego terminu przywrócenie jest dopuszczalne tylko w wypadkach wyjątkowych (art. 169 § 4 KPC).',
    risk: 'elevated',
    attachments: [
      'Dowody braku winy (np. zaświadczenie lekarskie, dokumenty zdarzenia losowego)',
      'Pismo, którego termin minął (np. apelacja, odpowiedź na pozew)',
      'Dowód nadania albo złożenia wniosku'
    ],
    checklist: [
      'Wykaż brak winy — uchybienie musi nastąpić bez Twojej winy (art. 168 § 1 KPC).',
      'Termin tygodnia licz od ustania przyczyny, a nie od pierwotnego terminu (art. 169 § 1 KPC).',
      'Złóż wniosek razem z czynnością procesową, której termin minął (art. 169 § 3 KPC).',
      'Sprawdź, czy uchybienie terminu rzeczywiście wywołuje ujemne skutki procesowe (art. 168 § 2 KPC).',
      'Pamiętaj, że po roku od uchybionego terminu przywrócenie jest możliwe tylko wyjątkowo (art. 169 § 4 KPC).',
      SEND
    ],
    heading: 'WNIOSEK O PRZYWRÓCENIE TERMINU',
    intro:
      'Na podstawie art. 168 § 1 w związku z art. 169 Kodeksu postępowania cywilnego wnoszę o przywrócenie terminu wskazanego niżej.',
    sections: [
      { field: f('uchybionyTermin', 'Uchybiony termin i czynność', 'Jaki termin minął i jakiej czynności dotyczył — z datą i sygnaturą pisma.', 'text'), heading: 'Uchybiony termin' },
      { field: f('przyczyna', 'Przyczyna uchybienia i brak winy', 'Opisz okoliczności, które uniemożliwiły dochowanie terminu, i dlaczego nie ponosisz winy.'), heading: 'Brak winy' },
      { field: f('dataUstania', 'Data ustania przyczyny', 'Dzień, w którym przyczyna uchybienia ustała — od niego biegnie tydzień.', 'date') },
      { field: f('czynnosc', 'Czynność dokonywana z wnioskiem', 'Jakie pismo składasz równocześnie z wnioskiem i czego ono dotyczy.'), heading: 'Dokonana czynność' },
      { field: f('dowody', 'Dowody', 'Wymień dowody braku winy i wskaż, co każdy z nich wykazuje.'), heading: 'Dowody' }
    ],
    requests: [
      'przywrócenie terminu wskazanego wyżej',
      'przyjęcie załączonego pisma jako złożonego w terminie'
    ],
    note: 'Wniosek bez równoczesnego złożenia pisma, którego termin minął, jest zwykle niekompletny.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw5-kpc-zabezpieczenie-dowodu',
    category: 'Cywilne',
    title: 'Wniosek o zabezpieczenie dowodu',
    description:
      'Zabezpieczenie dowodu, gdy zachodzi obawa, że jego przeprowadzenie stanie się niewykonalne lub zbyt utrudnione (art. 310 KPC). Wniosek można złożyć przed wszczęciem postępowania albo w jego toku.',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('310'), kpc('311'), kpc('312'), kpc('313')],
    authority:
      'Sąd właściwy do rozpoznania sprawy; w wypadkach niecierpiących zwłoki lub gdy postępowanie nie zostało jeszcze wszczęte — sąd rejonowy, w którego okręgu dowód ma być przeprowadzony (art. 311 KPC).',
    deadline:
      'Brak ustawowego terminu. Wniosek składa się, gdy zachodzi obawa, że przeprowadzenie dowodu stanie się niewykonalne lub zbyt utrudnione, albo gdy trzeba stwierdzić istniejący stan rzeczy (art. 310 KPC).',
    risk: 'elevated',
    attachments: [
      'Dowód, który ma zostać zabezpieczony, albo jego opis i lokalizacja',
      'Dokumenty wskazujące na obawę utraty dowodu (np. pismo o zniszczeniu, informacja o wyjeździe)',
      'Odpis wniosku dla przeciwnika, jeżeli jest znany'
    ],
    checklist: [
      'Wskaż fakty i dowody oraz przyczyny uzasadniające potrzebę zabezpieczenia (art. 312 KPC).',
      'Opisz konkretną obawę: zniszczenie, ukrycie, wyjazd świadka, zmiana stanu rzeczy.',
      'Bez wezwania przeciwnika zabezpieczenie jest możliwe tylko w wypadkach niecierpiących zwłoki, gdy przeciwnik nie może być wskazany albo jego miejsce pobytu nie jest znane (art. 313 KPC).',
      'Przed wszczęciem sprawy wskaż sąd rejonowy miejsca przeprowadzenia dowodu (art. 311 KPC).',
      'Zabezpieczenie dowodu nie rozstrzyga sprawy — pamiętaj o późniejszym pozwie.'
    ],
    heading: 'WNIOSEK O ZABEZPIECZENIE DOWODU',
    intro:
      'Na podstawie art. 310 w związku z art. 312 Kodeksu postępowania cywilnego wnoszę o zabezpieczenie dowodu wskazanego niżej.',
    sections: [
      { field: f('przeciwnik', 'Przeciwnik i inne osoby zainteresowane', 'Imiona, nazwiska i adresy, jeżeli są znane. Jeżeli nie — wpisz „nieznany”.'), heading: 'Uczestnicy' },
      { field: f('fakty', 'Fakty do wykazania', 'Jakie fakty istotne dla przyszłej sprawy ma wykazać dowód.'), heading: 'Fakty' },
      { field: f('dowod', 'Dowód do zabezpieczenia', 'Rodzaj dowodu, jego dane i miejsce, w którym się znajduje.'), heading: 'Dowód' },
      { field: f('przyczyna', 'Przyczyna zabezpieczenia', 'Dlaczego bez zabezpieczenia dowód może zostać utracony albo jego przeprowadzenie stanie się zbyt trudne.'), heading: 'Przyczyna' }
    ],
    requests: [
      'zabezpieczenie dowodu wskazanego wyżej',
      'przeprowadzenie zabezpieczonego dowodu w trybie wnioskowanym'
    ],
    note: 'Zabezpieczenie dowodu nie zastępuje pozwu ani nie przesądza wyniku sprawy.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw5-kpc-dopuszczenie-dowodu',
    category: 'Cywilne',
    title: 'Wniosek o dopuszczenie dowodu w sprawie cywilnej',
    description:
      'Wniosek o dopuszczenie dowodu na fakty istotne dla rozstrzygnięcia (art. 227 KPC), ze wskazaniem środka dowodowego i faktów, które mają zostać wykazane (art. 236 § 1 KPC).',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('227'), kpc('236'), kpc('248'), kpc('250')],
    authority: 'Sąd rozpoznający sprawę.',
    deadline:
      'Brak odrębnego terminu ustawowego. Dowody zgłaszaj w miarę potrzeby, nie później niż do zamknięcia rozprawy; sąd może pominąć spóźnione twierdzenia i dowody — sprawdź aktualny przepis.',
    risk: 'elevated',
    attachments: [
      'Dokument, którego dotyczy wniosek, albo jego opis',
      'Lista świadków z adresami, jeżeli wnosisz o przesłuchanie',
      'Odpis wniosku dla strony przeciwnej'
    ],
    checklist: [
      'Wskaż fakt istotny dla rozstrzygnięcia — przedmiotem dowodu są fakty mające znaczenie dla sprawy (art. 227 KPC).',
      'Określ środek dowodowy i fakty, które mają nim zostać wykazane (art. 236 § 1 KPC).',
      'Jeżeli dokument ma osoba trzecia, wskaż ją i żądaj zobowiązania do przedstawienia dokumentu (art. 248 § 1 KPC).',
      'Dokument urzędowy możesz zastąpić urzędowo poświadczonym odpisem lub wyciągiem (art. 250 § 1 KPC).',
      'Nie zgłaszaj dowodu na okoliczności nieistotne — sąd może go pominąć.'
    ],
    heading: 'WNIOSEK O DOPUSZCZENIE DOWODU',
    intro:
      'Na podstawie art. 227 i art. 236 § 1 Kodeksu postępowania cywilnego wnoszę o dopuszczenie dowodu wskazanego niżej.',
    sections: [
      { field: f('fakt', 'Fakt, który ma być wykazany', 'Sformułuj fakt konkretnie, z datą i osobami — bez ocen prawnych.'), heading: 'Fakt' },
      {
        field: f('srodek', 'Środek dowodowy', 'Wybierz rodzaj dowodu.', 'select', [
          'dokument',
          'zeznania świadka',
          'opinia biegłego',
          'oględziny',
          'przesłuchanie strony'
        ])
      },
      { field: f('dowod', 'Dane dowodu', 'Np. nazwa i data dokumentu, imię i adres świadka, zakres opinii.'), heading: 'Dowód' },
      { field: f('zasadnosc', 'Znaczenie dla rozstrzygnięcia', 'Dlaczego ten dowód jest potrzebny i czego nie wykazują już inne dowody.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'dopuszczenie dowodu wskazanego wyżej na fakt wskazany wyżej',
      'przeprowadzenie tego dowodu na rozprawie'
    ],
    note: 'Wniosek dowodowy składa się wtedy, gdy dowód jest jeszcze potrzebny — nie po to, by przedłużyć sprawę.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw5-kpc-odroczenie-rozprawy',
    category: 'Cywilne',
    title: 'Wniosek o odroczenie rozprawy w sprawie cywilnej',
    description:
      'Odroczenie rozprawy z ważnej przyczyny (art. 156 KPC) albo gdy nieobecność strony wywołało nadzwyczajne wydarzenie lub inna znana sądowi przeszkoda (art. 214 § 1 KPC).',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('156'), kpc('214'), kpc('215')],
    authority: 'Sąd, przed którym toczy się rozprawa.',
    deadline:
      'Brak sztywnego terminu — złóż wniosek przed rozprawą, a najpóźniej na rozprawie. Sąd odroczy posiedzenie tylko z ważnej przyczyny (art. 156 KPC) albo gdy zachodzi przeszkoda z art. 214 § 1 KPC. Sprawdź termin rozprawy w wezwaniu.',
    risk: 'elevated',
    attachments: [
      'Zaświadczenie lekarskie albo inny dowód przeszkody',
      'Dowód doręczenia wniosku stronie przeciwnej',
      'Korespondencja potwierdzająca przyczynę odroczenia'
    ],
    checklist: [
      'Wskaż ważną przyczynę — sąd może odroczyć posiedzenie nawet na zgodny wniosek stron tylko z ważnej przyczyny (art. 156 KPC).',
      'Przy chorobie dołącz zaświadczenie lekarza sądowego, jeżeli przepisy tego wymagają.',
      'Opisz przeszkodę, której nie można przezwyciężyć (art. 214 § 1 KPC).',
      'Nie powołuj się na nieprawdziwe okoliczności — grozi za to grzywna (art. 214 § 2 KPC).',
      'Wskaż nowy termin, który nie koliduje z innymi czynnościami sądu.',
      SEND
    ],
    heading: 'WNIOSEK O ODROCZENIE ROZPRAWY',
    intro:
      'Na podstawie art. 156 i art. 214 § 1 Kodeksu postępowania cywilnego wnoszę o odroczenie rozprawy wskazanej niżej.',
    sections: [
      { field: f('rozprawa', 'Termin rozprawy', 'Data i godzina rozprawy z wezwania.', 'text'), heading: 'Rozprawa' },
      { field: f('przeszkoda', 'Przeszkoda', 'Co uniemożliwia stawiennictwo lub udział w rozprawie i dlaczego jest nie do przezwyciężenia.'), heading: 'Przeszkoda' },
      { field: f('nowyTermin', 'Proponowany nowy termin', 'Konkretna data albo okres, w którym możesz stawić się w sądzie.', 'text') },
      { field: f('dowody', 'Dowody', 'Zaświadczenia, dokumenty, korespondencja — z wskazaniem, co każdy dowód wykazuje.'), heading: 'Dowody' }
    ],
    requests: [
      'odroczenie rozprawy wskazanej wyżej',
      'wyznaczenie nowego terminu rozprawy'
    ],
    note: 'Odroczenie nie jest automatyczne — sąd ocenia przyczynę i może wniosek oddalić.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw5-kpc-sprostowanie-protokolu',
    category: 'Cywilne',
    title: 'Wniosek o sprostowanie lub uzupełnienie protokołu rozprawy (sprawa cywilna)',
    description:
      'Żądanie sprostowania lub uzupełnienia protokołu posiedzenia (art. 160 § 1 KPC), gdy protokół nie oddaje przebiegu czynności albo pomija istotne oświadczenia.',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('158'), kpc('160'), kpc('162')],
    authority: 'Sąd, przed którym odbyło się posiedzenie.',
    deadline:
      'Żądanie zgłoś nie później niż na następnym posiedzeniu; co do protokołu rozprawy, po której zamknięciu wydano wyrok — dopóki akta sprawy znajdują się w sądzie (art. 160 § 1 KPC). Od zarządzenia przewodniczącego przysługuje odwołanie w terminie tygodniowym od doręczenia (art. 160 § 1 KPC).',
    risk: 'elevated',
    attachments: [
      'Kopia protokołu albo wskazanie numeru karty akt',
      'Notatki własne z przebiegu posiedzenia',
      'Zapis dźwięku, jeżeli został wykonany zgodnie z przepisami'
    ],
    checklist: [
      'Wskaż konkretne miejsce w protokole — numer karty, punkt i zdanie.',
      'Napisz, jakie było rzeczywiste brzmienie oświadczenia, zeznania albo czynności.',
      'Pamiętaj, że zapis dźwięku albo obrazu i dźwięku nie podlega sprostowaniu (art. 160 § 2 KPC).',
      'Zgłoś żądanie najpóźniej na następnym posiedzeniu (art. 160 § 1 KPC).',
      'Jeżeli chcesz zachować zarzut proceduralny, rozważ zastrzeżenie do protokołu (art. 162 § 1 KPC).'
    ],
    heading: 'WNIOSEK O SPROSTOWANIE LUB UZUPEŁNIENIE PROTOKOŁU',
    intro:
      'Na podstawie art. 160 § 1 Kodeksu postępowania cywilnego wnoszę o sprostowanie lub uzupełnienie protokołu wskazanego niżej.',
    sections: [
      { field: f('posiedzenie', 'Posiedzenie i protokół', 'Data posiedzenia, rodzaj czynności i numer karty protokołu.', 'text'), heading: 'Protokół' },
      { field: f('blad', 'Czego brakuje albo co jest błędne', 'Wskaż pominięte oświadczenie, błędne słowa albo niepełny zapis.'), heading: 'Uchybienie' },
      { field: f('poprawne', 'Poprawne brzmienie', 'Zaproponuj treść, która powinna znaleźć się w protokole.'), heading: 'Poprawne brzmienie' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego sprostowanie ma znaczenie dla sprawy i dlaczego żądanie jest zgłoszone w terminie.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'sprostowanie protokołu w zakresie wskazanym wyżej',
      'uzupełnienie protokołu o treść wskazaną wyżej'
    ],
    note: 'Sprostowanie protokołu nie zmienia treści zapisu dźwięku — służy poprawnemu oddaniu przebiegu posiedzenia.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw5-kpc-zazalenie-postanowienie',
    category: 'Cywilne',
    title: 'Zażalenie na postanowienie sądu pierwszej instancji (sprawa cywilna)',
    description:
      'Zażalenie do sądu drugiej instancji na postanowienie kończące postępowanie albo inne postanowienie wymienione w art. 394 § 1 KPC. Termin: tydzień od doręczenia z uzasadnieniem.',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('394'), kpc('395'), kpc('397')],
    authority:
      'Sąd drugiej instancji. Zażalenie wnosi się do sądu, który wydał zaskarżone postanowienie (art. 394 § 1 i art. 395 § 1 KPC).',
    deadline:
      'Termin wynosi tydzień od doręczenia postanowienia z uzasadnieniem (art. 394 § 2 KPC). Sprawdź, czy postanowienie podlega zaskarżeniu — katalog z art. 394 § 1 KPC nie obejmuje wszystkich postanowień.',
    risk: 'high',
    attachments: [
      'Kopia zaskarżonego postanowienia z uzasadnieniem',
      'Dowód doręczenia postanowienia',
      'Odpis zażalenia dla strony przeciwnej'
    ],
    checklist: [
      'Sprawdź, czy postanowienie jest wymienione w art. 394 § 1 KPC albo kończy postępowanie w sprawie.',
      'Policz tydzień od doręczenia postanowienia z uzasadnieniem (art. 394 § 2 KPC).',
      'Wskaż zakres zaskarżenia i każde rozstrzygnięcie, które kwestionujesz.',
      'Sformułuj zarzuty i uzasadnienie — samo „nie zgadzam się” nie wystarczy.',
      'Określ, czy żądasz zmiany, czy uchylenia postanowienia.',
      COSTS
    ],
    heading: 'ZAŻALENIE NA POSTANOWIENIE',
    intro:
      'Na podstawie art. 394 § 1 Kodeksu postępowania cywilnego wnoszę zażalenie na postanowienie wskazane niżej.',
    sections: [
      { field: f('postanowienie', 'Zaskarżone postanowienie', 'Data, sąd, sygnatura i przedmiot postanowienia.'), heading: 'Zaskarżone postanowienie' },
      { field: f('dataDoreczenia', 'Data doręczenia z uzasadnieniem', 'Od tej daty biegnie tydzień na zażalenie.', 'date') },
      { field: f('zarzuty', 'Zarzuty', 'Konkretne błędy: naruszenie przepisów, błędne ustalenia, pominięte dowody.'), heading: 'Zarzuty' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Rozwiń każdy zarzut i wskaż dowody.'), heading: 'Uzasadnienie' },
      { field: f('zadanie', 'Żądanie', 'Czy żądasz zmiany postanowienia, uchylenia, przekazania do ponownego rozpoznania.'), heading: 'Żądanie' }
    ],
    requests: [
      'zmianę zaskarżonego postanowienia w sposób wskazany wyżej',
      'ewentualnie uchylenie postanowienia i przekazanie sprawy do ponownego rozpoznania',
      'zasądzenie kosztów postępowania zażaleniowego według norm przepisanych'
    ],
    note: LAWYER,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw5-kpc-sprzeciw-wyrok-zaoczny',
    category: 'Cywilne',
    title: 'Sprzeciw od wyroku zaocznego',
    description:
      'Sprzeciw pozwanego od wyroku zaocznego (art. 344 § 1 KPC). W sprzeciwie trzeba przytoczyć wszystkie zarzuty, twierdzenia i dowody, pod rygorem ich utraty.',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('339'), kpc('343'), kpc('344'), kpc('345')],
    authority: 'Sąd, który wydał wyrok zaoczny (art. 344 § 1 KPC).',
    deadline:
      'Sprzeciw składa się w ciągu dwóch tygodni od doręczenia wyroku zaocznego (art. 344 § 1 KPC). Spóźniony sprzeciw sąd odrzuca (art. 344 § 3 KPC).',
    risk: 'high',
    attachments: [
      'Kopia wyroku zaocznego z pouczeniem',
      'Dowód doręczenia wyroku',
      'Dowody na poparcie twierdzeń i zarzutów'
    ],
    checklist: [
      'Policz dwa tygodnie od doręczenia wyroku zaocznego (art. 344 § 1 KPC).',
      'Przytocz wszystkie zarzuty, twierdzenia i dowody — później możesz ich nie móc zgłosić (art. 344 § 2 KPC).',
      'Zgłoś zarzuty formalne, które należy podnieść przed wdaniem się w spór co do istoty.',
      'Nie ograniczaj się do zaprzeczenia — wskaż własną wersję faktów i dowody.',
      'Sprawdź pouczenie dołączone do wyroku zaocznego (art. 343 § 1 KPC).',
      COSTS
    ],
    heading: 'SPRZECIW OD WYROKU ZAOCZNEGO',
    intro:
      'Na podstawie art. 344 § 1 Kodeksu postępowania cywilnego wnoszę sprzeciw od wyroku zaocznego wskazanego niżej.',
    sections: [
      { field: f('wyrok', 'Wyrok zaoczny', 'Data, sąd, sygnatura i sentencja wyroku.'), heading: 'Zaskarżony wyrok' },
      { field: f('dataDoreczenia', 'Data doręczenia wyroku', 'Od tej daty biegnie termin dwóch tygodni.', 'date') },
      { field: f('zarzuty', 'Zarzuty', 'Zarzuty formalne i merytoryczne — każdy osobno.'), heading: 'Zarzuty' },
      { field: f('twierdzenia', 'Twierdzenia i dowody', 'Twoja wersja faktów oraz dowody na jej poparcie.'), heading: 'Twierdzenia i dowody' },
      { field: f('wniosek', 'Wniosek', 'Czy żądasz uchylenia wyroku i oddalenia powództwa, czy innego rozstrzygnięcia.'), heading: 'Wniosek' }
    ],
    requests: [
      'uchylenie wyroku zaocznego w całości',
      'rozpoznanie sprawy na nowo i oddalenie powództwa',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: LAWYER,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw5-kpc-wniosek-uzasadnienie-wyroku',
    category: 'Cywilne',
    title: 'Wniosek o doręczenie wyroku z uzasadnieniem (sprawa cywilna)',
    description:
      'Wniosek o sporządzenie i doręczenie pisemnego uzasadnienia wyroku (art. 328 KPC). Bez uzasadnienia nie da się rzetelnie przygotować apelacji.',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('327'), kpc('328'), kpc('331'), kpc('342')],
    authority: 'Sąd, który wydał wyrok.',
    deadline:
      'Wniosek zgłasza się w terminie tygodnia od ogłoszenia wyroku; gdy wyrok doręcza się z urzędu — od dnia doręczenia (art. 328 § 1–2 KPC). Wniosek spóźniony sąd odrzuca (art. 328 § 4 KPC).',
    risk: 'elevated',
    attachments: [
      'Kopia wyroku albo dane do jego identyfikacji',
      'Dowód daty ogłoszenia lub doręczenia wyroku'
    ],
    checklist: [
      'Policz tydzień od ogłoszenia wyroku albo od jego doręczenia, gdy doręczenie następuje z urzędu (art. 328 § 1–2 KPC).',
      'Wskaż, czy uzasadnienie ma dotyczyć całości wyroku, czy jego części (art. 328 § 3 KPC).',
      'Pamiętaj, że wniosek o uzasadnienie nie jest apelacją i nie zawiesza jej terminu.',
      'Przy wyroku zaocznym oddalającym powództwo sprawdź termin z art. 342 KPC.',
      'Zachowaj dowód złożenia wniosku — od doręczenia uzasadnienia biegnie termin apelacji.'
    ],
    heading: 'WNIOSEK O DORĘCZENIE WYROKU Z UZASADNIENIEM',
    intro:
      'Na podstawie art. 328 § 1 Kodeksu postępowania cywilnego wnoszę o doręczenie wyroku wraz z pisemnym uzasadnieniem.',
    sections: [
      { field: f('wyrok', 'Wyrok', 'Data, sąd, sygnatura i sentencja wyroku.', 'text'), heading: 'Wyrok' },
      { field: f('dataOgloszenia', 'Data ogłoszenia albo doręczenia', 'Data, od której biegnie tydzień na wniosek.', 'date') },
      {
        field: f('zakres', 'Zakres uzasadnienia', 'Wybierz, czy uzasadnienie ma obejmować całość, czy część wyroku.', 'select', [
          'całość wyroku',
          'część wyroku'
        ])
      },
      { field: f('czesc', 'Które rozstrzygnięcie', 'Jeżeli żądasz uzasadnienia części — wskaż konkretne rozstrzygnięcie. Jeżeli całości — wpisz „całość”.'), heading: 'Zakres szczegółowy' }
    ],
    requests: [
      'doręczenie wyroku z pisemnym uzasadnieniem w zakresie wskazanym wyżej',
      'sporządzenie uzasadnienia zgodnie z art. 328 KPC'
    ],
    note: 'Termin apelacji liczy się od doręczenia wyroku z uzasadnieniem — nie odkładaj wniosku.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw5-kpc-apelacja',
    category: 'Cywilne',
    title: 'Apelacja od wyroku sądu pierwszej instancji (sprawa cywilna)',
    description:
      'Apelacja do sądu drugiej instancji (art. 367 KPC). Musi zawierać oznaczenie wyroku, zarzuty, uzasadnienie zarzutów i wniosek o zmianę lub uchylenie (art. 368 § 1 KPC).',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('367'), kpc('368'), kpc('369'), kpc('385'), kpc('386')],
    authority:
      'Sąd drugiej instancji: od wyroku sądu rejonowego — sąd okręgowy, od wyroku sądu okręgowego — sąd apelacyjny (art. 367 § 2 KPC). Apelację wnosi się do sądu, który wydał wyrok (art. 369 § 1 KPC).',
    deadline:
      'Dwa tygodnie od doręczenia stronie skarżącej wyroku z uzasadnieniem; gdy termin sporządzenia uzasadnienia przedłużono — trzy tygodnie (art. 369 § 1 KPC). Sprawdź datę doręczenia wyroku z uzasadnieniem.',
    risk: 'high',
    attachments: [
      'Kopia wyroku z uzasadnieniem',
      'Dowód doręczenia wyroku z uzasadnieniem',
      'Odpis apelacji dla strony przeciwnej',
      'Nowe dowody, jeżeli są powoływane'
    ],
    checklist: [
      'Policz dwa tygodnie od doręczenia wyroku z uzasadnieniem (art. 369 § 1 KPC).',
      'Wskaż, czy zaskarżasz wyrok w całości, czy w części (art. 368 § 1 pkt 1 KPC).',
      'Sformułuj zwięzłe zarzuty i ich uzasadnienie (art. 368 § 1 pkt 2–3 KPC).',
      'Jeżeli powołujesz nowe fakty lub dowody, uprawdopodobnij, że nie mogłeś ich powołać wcześniej (art. 368 § 1 KPC).',
      'Określ wniosek o zmianę albo uchylenie wyroku i zakres żądanej zmiany (art. 368 § 1 pkt 5 KPC).',
      COSTS
    ],
    heading: 'APELACJA',
    intro:
      'Na podstawie art. 367 § 1 w związku z art. 368 Kodeksu postępowania cywilnego wnoszę apelację od wyroku wskazanego niżej.',
    sections: [
      { field: f('wyrok', 'Zaskarżony wyrok', 'Data, sąd, sygnatura, sentencja oraz czy zaskarżasz całość czy część.'), heading: 'Zaskarżony wyrok' },
      { field: f('dataDoreczenia', 'Data doręczenia wyroku z uzasadnieniem', 'Od tej daty biegnie termin apelacji.', 'date') },
      { field: f('zarzuty', 'Zarzuty', 'Naruszenie prawa materialnego, przepisów postępowania, błędne ustalenia faktyczne — każdy osobno.'), heading: 'Zarzuty' },
      { field: f('uzasadnienie', 'Uzasadnienie zarzutów', 'Rozwiń każdy zarzut, wskaż dowody i błędy w rozumowaniu sądu.'), heading: 'Uzasadnienie' },
      { field: f('wniosek', 'Wniosek', 'Zmiana wyroku, uchylenie i przekazanie do ponownego rozpoznania, zakres żądania.'), heading: 'Wniosek' }
    ],
    requests: [
      'zmianę zaskarżonego wyroku przez zmianę rozstrzygnięcia w sposób wskazany wyżej',
      'ewentualnie uchylenie wyroku i przekazanie sprawy sądowi pierwszej instancji do ponownego rozpoznania',
      'zasądzenie kosztów postępowania apelacyjnego według norm przepisanych'
    ],
    note: LAWYER,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw5-kpc-wniosek-odpis-akt',
    category: 'Cywilne',
    title: 'Wniosek o wydanie odpisu, kopii lub wyciągu z akt sprawy',
    description:
      'Strona lub uczestnik ma prawo przeglądać akta i otrzymywać odpisy, kopie lub wyciągi (art. 9 § 1 KPC). Wniosek wskazuje dokument i żądaną formę.',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('9'), kpc('140')],
    authority: 'Sąd, w którym toczy się lub toczyła się sprawa.',
    deadline:
      'Brak ustawowego terminu — wniosek możesz złożyć w każdym czasie, gdy masz status strony lub uczestnika (art. 9 § 1 KPC). Odpłatność i tryb wydania sprawdź w aktualnych przepisach.',
    risk: 'standard',
    attachments: [
      'Dowód statusu strony (np. kopia pisma z sygnaturą)',
      'Pełnomocnictwo, jeżeli działasz przez pełnomocnika'
    ],
    checklist: [
      'Wskaż dokładnie dokument: datę, autora, numer karty akt, jeżeli go znasz.',
      'Wybierz formę: odpis zwykły, odpis poświadczony, kopia albo wyciąg.',
      'Sprawdź, czy sąd udostępnia dokumenty także przez portal informacyjny (art. 9 § 1 KPC).',
      'Pamiętaj, że pisma i orzeczenia doręcza się w odpisach (art. 140 § 1 KPC).',
      'Jeżeli działasz przez pełnomocnika, dołącz pełnomocnictwo.'
    ],
    heading: 'WNIOSEK O WYDANIE ODPISU, KOPII LUB WYCIĄGU Z AKT',
    intro:
      'Na podstawie art. 9 § 1 Kodeksu postępowania cywilnego wnoszę o wydanie dokumentu wskazanego niżej z akt sprawy.',
    sections: [
      { field: f('dokument', 'Dokument', 'Czego dotyczy dokument: pismo, protokół, postanowienie, wyrok — z datą i numerem karty, jeżeli znasz.'), heading: 'Dokument' },
      {
        field: f('forma', 'Forma wydania', 'Wybierz, czego potrzebujesz.', 'select', [
          'odpis zwykły',
          'odpis poświadczony',
          'kopia',
          'wyciąg z akt'
        ])
      },
      { field: f('cel', 'Cel', 'Do czego dokument jest potrzebny (np. apelacja, ubezpieczyciel, archiwum).', 'text') },
      {
        field: f('odbior', 'Sposób odbioru', 'Jak chcesz otrzymać dokument.', 'select', [
          'osobiście w sądzie',
          'pocztą na adres wskazany w piśmie',
          'przez portal informacyjny'
        ])
      }
    ],
    requests: [
      'wydanie wskazanego wyżej dokumentu w wybranej formie',
      'poświadczenie zgodności odpisu z aktami, jeżeli wybrano odpis poświadczony'
    ],
    note: 'Wniosek o odpis nie wymaga uzasadnienia — wystarczy wskazanie dokumentu i formy.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw5-kpc-zawieszenie-postepowania',
    category: 'Cywilne',
    title: 'Wniosek o zawieszenie postępowania na zgodny wniosek stron',
    description:
      'Sąd może zawiesić postępowanie na zgodny wniosek stron (art. 178 KPC). Zawieszenie pozwala odroczyć rozpoznanie sprawy, ale wiąże się z ryzykiem umorzenia po sześciu miesiącach.',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('178'), kpc('181'), kpc('182')],
    authority: 'Sąd, przed którym toczy się postępowanie.',
    deadline:
      'Brak terminu na złożenie wniosku. Sąd umarza postępowanie zawieszone na zgodny wniosek, jeżeli wniosek o podjęcie nie zostanie zgłoszony w ciągu sześciu miesięcy od zawieszenia (art. 182 § 1 pkt 2 KPC).',
    risk: 'elevated',
    attachments: [
      'Wniosek drugiej strony albo jej pisemna zgoda',
      'Odpis wniosku dla strony przeciwnej'
    ],
    checklist: [
      'Zgoda obu stron musi być wyraźna — dołącz wniosek albo oświadczenie drugiej strony.',
      'Jeżeli chcecie zawieszenia dłuższego niż trzy miesiące, wskażcie ten termin we wniosku (art. 181 § 1 pkt 2 KPC).',
      'Pamiętaj, że sąd umarza postępowanie po sześciu miesiącach bez wniosku o podjęcie (art. 182 § 1 pkt 2 KPC).',
      'Wskaż, kiedy planujecie złożyć wniosek o podjęcie postępowania.',
      'Zawieszenie nie rozstrzyga sprawy — termin przedawnienia może biec dalej.'
    ],
    heading: 'WNIOSEK O ZAWIESZENIE POSTĘPOWANIA',
    intro:
      'Na podstawie art. 178 Kodeksu postępowania cywilnego wnoszę o zawieszenie postępowania na zgodny wniosek stron.',
    sections: [
      { field: f('stronaPrzeciwna', 'Strona przeciwna', 'Imię i nazwisko albo nazwa oraz adres strony przeciwnej.', 'text'), heading: 'Strona przeciwna' },
      { field: f('zgoda', 'Zgoda strony przeciwnej', 'Kiedy i w jakiej formie strona przeciwna wyraziła zgodę; załącz dowód.'), heading: 'Zgoda' },
      { field: f('okres', 'Okres zawieszenia', 'Proponowany okres albo wskazanie, że strony wniosą o podjęcie w oznaczonym terminie.', 'text') },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego zawieszenie jest celowe — np. negocjacje ugodowe, oczekiwanie na dokumenty.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'zawieszenie postępowania na zgodny wniosek stron na okres wskazany wyżej'
    ],
    note: 'Nie zapomnij o wniosku o podjęcie — inaczej sąd umorzy postępowanie po sześciu miesiącach.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw5-kpc-uzupelnienie-wyroku',
    category: 'Cywilne',
    title: 'Wniosek o uzupełnienie wyroku',
    description:
      'Uzupełnienie wyroku, gdy sąd nie orzekł o całości żądania, o natychmiastowej wykonalności albo nie zamieścił dodatkowego orzeczenia, które powinien był zamieścić (art. 351 § 1 KPC).',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('350'), kpc('351')],
    authority: 'Sąd, który wydał wyrok.',
    deadline:
      'Wniosek zgłasza się w ciągu dwóch tygodni od ogłoszenia wyroku, a gdy doręczenie następuje z urzędu — od jego doręczenia (art. 351 § 1 KPC). Sprawdź datę ogłoszenia albo doręczenia.',
    risk: 'elevated',
    attachments: [
      'Kopia wyroku',
      'Dowód ogłoszenia albo doręczenia wyroku',
      'Pismo, z którego wynika pominięte żądanie'
    ],
    checklist: [
      'Sprawdź, czy sąd rzeczywiście pominął część żądania, natychmiastową wykonalność albo dodatkowe orzeczenie (art. 351 § 1 KPC).',
      'Policz dwa tygodnie od ogłoszenia albo doręczenia wyroku (art. 351 § 1 KPC).',
      'Wskaż konkretne pominięte rozstrzygnięcie i sposób, w jaki ma zostać uzupełnione.',
      'Nie używaj tego wniosku do poprawiania błędów merytorycznych — od tego jest apelacja.',
      'Odrębnie od uzupełnienia sąd może z urzędu sprostować oczywiste omyłki (art. 350 § 1 KPC).'
    ],
    heading: 'WNIOSEK O UZUPEŁNIENIE WYROKU',
    intro:
      'Na podstawie art. 351 § 1 Kodeksu postępowania cywilnego wnoszę o uzupełnienie wyroku wskazanego niżej.',
    sections: [
      { field: f('wyrok', 'Wyrok', 'Data, sąd, sygnatura i sentencja wyroku.', 'text'), heading: 'Wyrok' },
      { field: f('brak', 'Czego brakuje', 'Wskaż pominięte żądanie, brak rozstrzygnięcia o natychmiastowej wykonalności albo inne brakujące orzeczenie.'), heading: 'Pominięte rozstrzygnięcie' },
      { field: f('zadanie', 'Żądanie uzupełnienia', 'Jakie rozstrzygnięcie ma zostać dodane i w jakim brzmieniu.'), heading: 'Żądanie' }
    ],
    requests: [
      'uzupełnienie wyroku przez dodanie rozstrzygnięcia wskazanego wyżej',
      'doręczenie wyroku uzupełnionego'
    ],
    note: 'Uzupełnienie wyroku nie służy zmianie rozstrzygnięcia merytorycznego — to zadanie apelacji.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  })
];
