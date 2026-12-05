import type { LetterTemplate } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 7 (sesja 7, 2026-12-05): Kodeks postępowania cywilnego — udział osób
 * trzecich, obrona pozwanego, zmiana powództwa, dowody, orzeczenia i egzekucja.
 *
 * Zasady partii:
 * - cytujemy wyłącznie artykuły obecne w public/corpus/acts/kpc.json (weryfikacja skryptem);
 * - nie używamy numerów z indeksem górnym — przepisy scalone w korpusie opisujemy słownie;
 * - opłat nie podajemy: ustawy o kosztach sądowych w sprawach cywilnych nie ma w korpusie;
 * - nie duplikujemy partii 5 i 6: ogólne dopuszczenie dowodu, dowód z dokumentu,
 *   przesłuchanie strony, zabezpieczenie roszczenia, zażalenie i apelacja mają już wzory;
 * - pomijamy zabezpieczenie roszczenia niepieniężnego, bo ogólny wzór
 *   cyw-zabezpieczenie-roszczenia obejmuje już ten instrument.
 */

const BATCH = '2026-12-05-s7';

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

export const BATCH7_KPC: LetterTemplate[] = [
  buildTemplate({
    id: 'cyw7-kpc-interwencja-uboczna',
    category: 'Cywilne',
    title: 'Oświadczenie o wstąpieniu do sprawy w charakterze interwenienta ubocznego',
    description:
      'Oświadczenie osoby mającej interes prawny w rozstrzygnięciu sprawy na korzyść jednej ze stron (art. 76 KPC). Pismo wskazuje interes prawny i stronę, do której interwenient przystępuje (art. 77 § 1 KPC).',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('76'), kpc('77'), kpc('78')],
    authority: 'Sąd, w którym sprawa się toczy — pismo składa się w sądzie rozpoznającym sprawę (art. 77 § 1 KPC).',
    deadline:
      'Brak terminu — przystąpić można w każdym stanie sprawy aż do zamknięcia rozprawy w drugiej instancji (art. 76 KPC). Sprawdź aktualny etap sprawy, bo po zamknięciu rozprawy w drugiej instancji wstąpienie nie jest już możliwe.',
    risk: 'elevated',
    attachments: [
      'Dowody wykazujące interes prawny (umowa, orzeczenie, dokumenty stosunku prawnego)',
      'Odpis pisma dla stron postępowania',
      'Pełnomocnictwo, jeżeli interwenient działa przez pełnomocnika'
    ],
    checklist: [
      'Wykaż interes prawny — sprawa musi zostać rozstrzygnięta na korzyść jednej ze stron (art. 76 KPC).',
      'Wskaż w piśmie, do której strony przystępujesz i na czym polega Twój interes prawny (art. 77 § 1 KPC).',
      'Pismo doręcza się stronom (art. 77 § 1 KPC), więc dołącz odpis dla każdej z nich.',
      'Licz się z opozycją: strona może ją zgłosić w terminie dwóch tygodni od doręczenia pisma, nie później niż przy rozpoczęciu najbliższego posiedzenia z jej udziałem (art. 78 § 1 KPC).',
      'Nie utożsamiaj interwencji ubocznej z wstąpieniem w miejsce strony — interwenient działa obok strony, nie zamiast niej.',
      SEND
    ],
    heading: 'OŚWIADCZENIE O WSTĄPIENIU INTERWENIENTA UBOCZNEGO',
    intro:
      'Na podstawie art. 76 i art. 77 § 1 Kodeksu postępowania cywilnego oświadczam, że przystępuję do sprawy w charakterze interwenienta ubocznego.',
    sections: [
      {
        field: f(
          'strona',
          'Strona, do której przystępuję',
          'Wybierz stronę, na której korzyść ma zostać rozstrzygnięta sprawa.',
          'select',
          ['strona powodowa', 'strona pozwana']
        )
      },
      {
        field: f(
          'interes',
          'Interes prawny',
          'Opisz, w czym wyraża się Twój interes prawny — jakie prawo lub obowiązek zależy od rozstrzygnięcia.'
        ),
        heading: 'Interes prawny'
      },
      {
        field: f(
          'zwiazek',
          'Związek ze sprawą',
          'Wyjaśnij, dlaczego rozstrzygnięcie wpłynie na Twoją sytuację prawną i dlaczego przystępujesz właśnie teraz.'
        ),
        heading: 'Związek ze sprawą'
      },
      {
        field: f(
          'dowody',
          'Dowody',
          'Wskaż dokumenty i inne dowody oraz co każdy z nich wykazuje.'
        ),
        heading: 'Dowody'
      }
    ],
    requests: [
      'dopuszczenie mnie do udziału w sprawie w charakterze interwenienta ubocznego po stronie wskazanej wyżej',
      'doręczenie pisma stronom postępowania',
      'rozpoznanie sprawy z moim udziałem'
    ],
    note:
      'Interwenient uboczny nie jest stroną w pełnym zakresie — nie może rozporządzać przedmiotem sporu ani cofnąć pozwu.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw7-kpc-przypozwanie',
    category: 'Cywilne',
    title: 'Wniosek o przypozwanie osoby trzeciej do sprawy cywilnej',
    description:
      'Zawiadomienie osoby trzeciej o toczącym się procesie i wezwanie jej do wzięcia udziału (art. 84 § 1 KPC), gdy stronie przysługiwałoby wobec niej roszczenie regresowe albo gdy osoba trzecia mogłaby wystąpić z roszczeniem.',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('84')],
    authority:
      'Sąd, w którym toczy się sprawa — pismo wnosi się do sądu, który doręcza je osobie trzeciej (art. 84 § 2 KPC).',
    deadline:
      'Brak terminu — przypozwanie zgłoś przed zamknięciem rozprawy, gdy tylko pojawi się ryzyko roszczenia regresowego (art. 84 KPC). Sprawdź aktualny etap sprawy.',
    risk: 'elevated',
    attachments: [
      'Pismo wskazujące przyczynę wezwania i stan sprawy',
      'Odpis pisma dla osoby trzeciej',
      'Dokumenty potwierdzające związek osoby trzeciej ze sprawą'
    ],
    checklist: [
      'Wykaż, że w razie niekorzystnego rozstrzygnięcia przysługiwałoby Ci roszczenie względem osoby trzeciej albo że osoba trzecia mogłaby wystąpić z roszczeniem (art. 84 § 1 KPC).',
      'Wskaż przyczynę wezwania i stan sprawy (art. 84 § 2 KPC).',
      'Pamiętaj, że osoba trzecia przystępuje do sprawy jako interwenient uboczny — nie staje się automatycznie stroną pozwaną.',
      'Zgłoś przypozwanie odpowiednio wcześnie, aby osoba trzecia mogła przygotować obronę.',
      SEND
    ],
    heading: 'WNIOSEK O PRZYPOZWANIE OSOBY TRZECIEJ',
    intro:
      'Na podstawie art. 84 Kodeksu postępowania cywilnego wnoszę o zawiadomienie osoby trzeciej o toczącym się procesie i wezwanie jej do wzięcia w nim udziału.',
    sections: [
      {
        field: f(
          'osobaTrzecia',
          'Osoba trzecia',
          'Imię i nazwisko (nazwa) oraz adres osoby, która ma zostać zawiadomiona.',
          'text'
        ),
        heading: 'Osoba trzecia'
      },
      {
        field: f(
          'przyczyna',
          'Przyczyna wezwania',
          'Wyjaśnij, jakie roszczenie regresowe przysługuje Ci wobec osoby trzeciej albo jakie roszczenie ona może zgłosić.'
        ),
        heading: 'Przyczyna wezwania'
      },
      {
        field: f(
          'stanSprawy',
          'Stan sprawy',
          'Krótko opisz przedmiot sprawy, dotychczasowy przebieg i etap, na którym się znajduje.'
        ),
        heading: 'Stan sprawy'
      },
      {
        field: f(
          'dowody',
          'Dowody',
          'Wskaż dokumenty potwierdzające związek osoby trzeciej ze sprawą i co każdy z nich wykazuje.'
        ),
        heading: 'Dowody'
      }
    ],
    requests: [
      'zawiadomienie osoby trzeciej wskazanej wyżej o toczącym się procesie',
      'wezwanie jej do wzięcia udziału w sprawie',
      'doręczenie jej odpisu pisma'
    ],
    note:
      'Przypozwanie nie gwarantuje, że osoba trzecia przystąpi do sprawy; nie zastępuje pozwu przeciwko niej.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw7-kpc-odrzucenie-pozwu',
    category: 'Cywilne',
    title: 'Wniosek pozwanego o odrzucenie pozwu',
    description:
      'Wniosek o odrzucenie pozwu, gdy droga sądowa jest niedopuszczalna, sprawa jest zawisła albo prawomocnie osądzona, albo zachodzi brak zdolności sądowej lub procesowej (art. 199 § 1 KPC).',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('199'), kpc('202'), kpc('366')],
    authority: 'Sąd, przed którym sprawa się toczy (art. 199 § 1 KPC).',
    deadline:
      'Brak sztywnego terminu — sąd bada przesłanki odrzucenia pozwu z urzędu w każdym stanie sprawy (art. 202 KPC). Sprawdź, czy przeszkoda istniała już w chwili wniesienia pozwu.',
    risk: 'high',
    attachments: [
      'Kopia pozwu',
      'Dowody zawisłości albo prawomocnego osądzenia (sygnatury, orzeczenia)',
      'Dokumenty wykazujące niedopuszczalność drogi sądowej',
      'Odpis wniosku dla powoda'
    ],
    checklist: [
      'Wskaż konkretną przesłankę z art. 199 § 1 KPC — nie wystarczy ogólne twierdzenie, że sprawa nie powinna trafić do sądu.',
      'Przy zawisłości lub powadze rzeczy osądzonej podaj sygnaturę i sąd drugiej sprawy.',
      'Pamiętaj, że sąd bada te przesłanki z urzędu w każdym stanie sprawy (art. 202 KPC).',
      'Powaga rzeczy osądzonej obejmuje tylko to, co w związku z podstawą sporu stanowiło przedmiot rozstrzygnięcia, i tylko między tymi samymi stronami (art. 366 KPC).',
      'Nie myl odrzucenia pozwu z oddaleniem powództwa — odrzucenie kończy sprawę bez rozpoznania istoty.',
      LAWYER
    ],
    heading: 'WNIOSEK O ODRZUCENIE POZWU',
    intro:
      'Na podstawie art. 199 § 1 w związku z art. 202 Kodeksu postępowania cywilnego wnoszę o odrzucenie pozwu.',
    sections: [
      {
        field: f('pozew', 'Pozew', 'Data wniesienia, powód, żądanie i sygnatura sprawy.', 'text'),
        heading: 'Pozew'
      },
      {
        field: f(
          'podstawa',
          'Podstawa odrzucenia',
          'Wybierz przesłankę, na której opierasz wniosek.',
          'select',
          [
            'droga sądowa niedopuszczalna',
            'sprawa zawisła albo prawomocnie osądzona',
            'brak zdolności sądowej lub procesowej'
          ]
        )
      },
      {
        field: f(
          'okolicznosci',
          'Okoliczności',
          'Opisz fakty uzasadniające wybraną podstawę — z datami, sygnaturami i oznaczeniem stron.'
        ),
        heading: 'Okoliczności'
      },
      {
        field: f(
          'dowody',
          'Dowody',
          'Wskaż orzeczenia, akta innych spraw, dokumenty i co każdy dowód wykazuje.'
        ),
        heading: 'Dowody'
      }
    ],
    requests: [
      'odrzucenie pozwu w całości',
      'rozstrzygnięcie o kosztach postępowania według norm przepisanych'
    ],
    note: LAWYER,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw7-kpc-zmiana-powodztwa',
    category: 'Cywilne',
    title: 'Wniosek o zmianę powództwa w sprawie cywilnej',
    description:
      'Zmiana powództwa przez wystąpienie z nowym roszczeniem zamiast lub obok pierwotnego (art. 193 KPC). Dopuszczalna, jeżeli nie wpływa na właściwość sądu; poza sprawami alimentacyjnymi wymaga pisma procesowego.',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('193'), kpc('187')],
    authority: 'Sąd rozpoznający sprawę.',
    deadline:
      'Brak terminu — zmiany można dokonać do zamknięcia rozprawy, jeśli nie wpływa na właściwość sądu (art. 193 § 1 KPC). Skutki wobec pozwanego rozpoczynają się z chwilą doręczenia mu pisma (art. 193 § 3 KPC). Sprawdź, czy zachowano wymogi pozwu.',
    risk: 'elevated',
    attachments: [
      'Pismo zawierające zmienione powództwo',
      'Odpis pisma dla pozwanego',
      'Dowody na poparcie nowego roszczenia'
    ],
    checklist: [
      'Sprawdź, czy zmiana nie wpływa na właściwość sądu — w przeciwnym razie sąd może rozpoznać nowe roszczenie jako sprawę oddzielną albo przekazać sprawę (art. 193 § 1–2 KPC).',
      'Złóż zmianę w piśmie procesowym, chyba że sprawa dotyczy roszczeń alimentacyjnych — sprawdź art. 193 KPC.',
      'Zachowaj wymogi pozwu z art. 187 KPC — zmiana powództwa musi im odpowiadać.',
      'Pamiętaj, że skutki zmiany wobec pozwanego zaczynają się z chwilą doręczenia mu pisma (art. 193 § 3 KPC).',
      'Nie traktuj zmiany jako sposobu na obejście terminu przedawnienia — sprawdź, od kiedy liczą się skutki.',
      SEND
    ],
    heading: 'WNIOSEK O ZMIANĘ POWÓDZTWA',
    intro:
      'Na podstawie art. 193 Kodeksu postępowania cywilnego wnoszę o dopuszczenie zmiany powództwa wskazanej niżej.',
    sections: [
      {
        field: f(
          'dotychczasowe',
          'Dotychczasowe powództwo',
          'Opisz pierwotne żądanie, jego podstawę i dotychczasowy przebieg sprawy.',
          'text'
        ),
        heading: 'Dotychczasowe powództwo'
      },
      {
        field: f(
          'nowe',
          'Nowe roszczenie',
          'Wskaż nowe roszczenie oraz czy występujesz z nim zamiast, czy obok roszczenia pierwotnego.'
        ),
        heading: 'Nowe roszczenie'
      },
      {
        field: f(
          'wlasciwosc',
          'Wpływ na właściwość sądu',
          'Wyjaśnij, dlaczego zmiana nie wpływa na właściwość sądu; jeżeli wpływa — wskaż sąd właściwy.'
        ),
        heading: 'Właściwość'
      },
      {
        field: f(
          'dowody',
          'Dowody',
          'Wskaż dowody na poparcie nowego roszczenia i co każdy z nich wykazuje.'
        ),
        heading: 'Dowody'
      }
    ],
    requests: [
      'dopuszczenie zmiany powództwa przez wystąpienie z roszczeniem wskazanym wyżej',
      'doręczenie pozwanemu pisma zawierającego zmianę',
      'rozpoznanie sprawy w zmienionym zakresie'
    ],
    note:
      'Zmiana powództwa nie jest nowym pozwem; sąd rozpoznaje sprawę dalej, chyba że zmiana wpływa na właściwość.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw7-kpc-dowod-opinia-bieglego',
    category: 'Cywilne',
    title: 'Wniosek o dopuszczenie dowodu z opinii biegłego w sprawie cywilnej',
    description:
      'Wniosek o dopuszczenie dowodu z opinii biegłego, gdy rozstrzygnięcie wymaga wiadomości specjalnych (art. 278 § 1 KPC). Wskazuje dziedzinę, pytania i materiał do opinii.',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('278'), kpc('282')],
    authority: 'Sąd rozpoznający sprawę.',
    deadline:
      'Brak odrębnego terminu — wniosek zgłoś przed zamknięciem rozprawy, najlepiej przed wyznaczeniem terminu opinii (art. 278 KPC). Sprawdź aktualny etap sprawy.',
    risk: 'elevated',
    attachments: [
      'Dokumentacja medyczna, techniczna albo inna podstawa opinii',
      'Lista pytań do biegłego',
      'Odpis wniosku dla strony przeciwnej'
    ],
    checklist: [
      'Wykaż, że rozstrzygnięcie wymaga wiadomości specjalnych, których nie mają strony ani sąd (art. 278 § 1 KPC).',
      'Sformułuj pytania konkretnie — każde powinno dotyczyć jednej kwestii.',
      'Wskaż dziedzinę i proponowanego biegłego, jeżeli go znasz; sąd wysłuchuje wniosków stron co do liczby i wyboru biegłych (art. 278 § 1 KPC).',
      'Określ, czy opinia ma być ustna, czy pisemna (art. 278 § 3 KPC).',
      'Dołącz materiał, na którym biegły ma pracować — bez niego opinia może być niepełna.',
      'Pamiętaj, że biegły co do zasady składa przyrzeczenie przed rozpoczęciem czynności (art. 282 § 1 KPC).',
      SEND
    ],
    heading: 'WNIOSEK O DOPUSZCZENIE DOWODU Z OPINII BIEGŁEGO',
    intro:
      'Na podstawie art. 278 § 1 Kodeksu postępowania cywilnego wnoszę o dopuszczenie dowodu z opinii biegłego w dziedzinie wskazanej niżej.',
    sections: [
      {
        field: f(
          'fakt',
          'Fakt wymagający wiadomości specjalnych',
          'Sformułuj fakt lub kwestię, której wyjaśnienie wymaga wiadomości specjalnych.',
          'text'
        ),
        heading: 'Fakt'
      },
      {
        field: f(
          'dziedzina',
          'Dziedzina i biegły',
          'Wskaż dziedzinę wiedzy oraz proponowanego biegłego, jeżeli go znasz.',
          'text'
        ),
        heading: 'Dziedzina'
      },
      {
        field: f(
          'pytania',
          'Pytania do biegłego',
          'Wypisz pytania numerowo; każde powinno dotyczyć jednej kwestii.'
        ),
        heading: 'Pytania'
      },
      {
        field: f(
          'material',
          'Materiał do opinii',
          'Wskaż dokumenty, przedmioty lub inne materiały, które biegły ma zbadać, i gdzie się znajdują.'
        ),
        heading: 'Materiał'
      }
    ],
    requests: [
      'dopuszczenie dowodu z opinii biegłego w dziedzinie wskazanej wyżej',
      'przeprowadzenie dowodu w formie ustalonej przez sąd',
      'zobowiązanie biegłego do odniesienia się do pytań wskazanych wyżej'
    ],
    note:
      'Opinia biegłego nie wiąże sądu — sąd ocenia ją swobodnie, ale musi uzasadnić odmienne ustalenia.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw7-kpc-dowod-zeznania-swiadka',
    category: 'Cywilne',
    title: 'Wniosek o dopuszczenie dowodu z zeznań świadka w sprawie cywilnej',
    description:
      'Wniosek o przesłuchanie świadka na fakty istotne dla rozstrzygnięcia (art. 259 i art. 266 KPC). Wskazuje dane świadka, fakty i pytania.',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('259'), kpc('261'), kpc('266')],
    authority: 'Sąd rozpoznający sprawę.',
    deadline:
      'Brak odrębnego terminu — wniosek złóż przed zamknięciem rozprawy. Sprawdź, czy świadek nie podlega wyłączeniu (art. 259 KPC) i czy nie zachodzi prawo odmowy zeznań (art. 261 KPC).',
    risk: 'elevated',
    attachments: [
      'Lista świadków z adresami',
      'Wskazanie faktów, które mają wykazać zeznania',
      'Odpis wniosku dla strony przeciwnej'
    ],
    checklist: [
      'Wskaż świadka z imienia, nazwiska i adresu — sąd musi mieć możliwość wezwania.',
      'Określ fakty, które mają zostać wykazane; nie zgłaszaj świadka „na całość sprawy”.',
      'Sprawdź, czy świadek nie jest osobą wyłączoną z art. 259 KPC.',
      'Uwzględnij prawo odmowy zeznań osób bliskich (art. 261 § 1 KPC).',
      'Pamiętaj, że przed przesłuchaniem świadek jest pouczany o odpowiedzialności karnej za fałszywe zeznania (art. 266 § 1 KPC).',
      SEND
    ],
    heading: 'WNIOSEK O DOPUSZCZENIE DOWODU Z ZEZNAŃ ŚWIADKA',
    intro:
      'Na podstawie art. 259 i art. 266 Kodeksu postępowania cywilnego wnoszę o dopuszczenie dowodu z zeznań świadka wskazanego niżej.',
    sections: [
      {
        field: f(
          'swiadek',
          'Świadek',
          'Imię i nazwisko, adres oraz stosunek do stron — jeżeli jest znany.',
          'text'
        ),
        heading: 'Świadek'
      },
      {
        field: f(
          'fakty',
          'Fakty do wykazania',
          'Wymień fakty, które mają zostać wykazane zeznaniami, i ich znaczenie dla sprawy.'
        ),
        heading: 'Fakty'
      },
      {
        field: f(
          'pytania',
          'Proponowane pytania',
          'Sformułuj pytania numerowo; każde powinno dotyczyć jednego faktu.'
        ),
        heading: 'Pytania'
      },
      {
        field: f(
          'okolicznosci',
          'Okoliczności wpływające na przesłuchanie',
          'Wskaż, czy zachodzi prawo odmowy zeznań, czy świadek potrzebuje pomocy tłumacza albo czy przesłuchanie ma odbyć się na odległość.'
        ),
        heading: 'Okoliczności'
      }
    ],
    requests: [
      'dopuszczenie dowodu z zeznań świadka wskazanego wyżej',
      'wezwanie świadka na rozprawę',
      'przeprowadzenie przesłuchania na fakty wskazane wyżej'
    ],
    note:
      'Świadek może odmówić zeznań w wypadkach z art. 261 KPC; sąd oceni, czy odmowa jest uzasadniona.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw7-kpc-wyrok-wstepny',
    category: 'Cywilne',
    title: 'Wniosek o wydanie wyroku wstępnego',
    description:
      'Wniosek o wydanie wyroku wstępnego tylko co do samej zasady, gdy roszczenie jest usprawiedliwione w zasadzie, a sporna pozostaje wysokość (art. 318 § 1 KPC).',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('318')],
    authority: 'Sąd rozpoznający sprawę.',
    deadline:
      'Brak terminu — wniosek złóż, gdy zasada roszczenia jest już dostatecznie wyjaśniona, a sporna jest tylko wysokość (art. 318 § 1 KPC). Sprawdź aktualny etap sprawy.',
    risk: 'elevated',
    attachments: [
      'Zestawienie faktów bezspornych i spornych',
      'Dowody dotyczące samej zasady roszczenia',
      'Odpis wniosku dla strony przeciwnej'
    ],
    checklist: [
      'Wykaż, że roszczenie jest usprawiedliwione w zasadzie (art. 318 § 1 KPC).',
      'Oddziel kwestię zasady od wysokości — wyrok wstępny rozstrzyga tylko zasadę.',
      'Pamiętaj, że po wydaniu wyroku wstępnego sąd może zarządzić dalszą rozprawę albo ją odroczyć (art. 318 § 1 KPC).',
      'Uwzględnij, że rozstrzygnięcie o wysokości i kosztach może zapaść dopiero po uprawomocnieniu się wyroku wstępnego (art. 318 § 2 KPC).',
      'Nie wnoś o wyrok wstępny, gdy sporna jest także zasada — wtedy sąd oddali wniosek.'
    ],
    heading: 'WNIOSEK O WYDANIE WYROKU WSTĘPNEGO',
    intro:
      'Na podstawie art. 318 § 1 Kodeksu postępowania cywilnego wnoszę o wydanie wyroku wstępnego co do samej zasady roszczenia.',
    sections: [
      {
        field: f(
          'roszczenie',
          'Roszczenie',
          'Opisz żądanie i jego podstawę prawną oraz wskaż, jaka część jest sporna.'
        ),
        heading: 'Roszczenie'
      },
      {
        field: f(
          'bezsporne',
          'Fakty bezsporne',
          'Wymień fakty, które są już bezsporne albo dostatecznie wykazane.'
        ),
        heading: 'Fakty bezsporne'
      },
      {
        field: f(
          'sporne',
          'Sporna wysokość',
          'Wyjaśnij, dlaczego sporna pozostaje wyłącznie wysokość roszczenia, a nie jego zasada.'
        ),
        heading: 'Sporna wysokość'
      },
      {
        field: f(
          'dowody',
          'Dowody',
          'Wskaż dowody dotyczące zasady roszczenia i co każdy z nich wykazuje.'
        ),
        heading: 'Dowody'
      }
    ],
    requests: [
      'wydanie wyroku wstępnego co do samej zasady roszczenia',
      'zarządzenie dalszej rozprawy co do wysokości żądania'
    ],
    note:
      'Wyrok wstępny nie kończy sprawy; odrębne rozstrzygnięcie o wysokości zapada później.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw7-kpc-sprostowanie-wyroku',
    category: 'Cywilne',
    title: 'Wniosek o sprostowanie wyroku',
    description:
      'Wniosek o sprostowanie niedokładności, błędów pisarskich, rachunkowych lub innych oczywistych omyłek w wyroku (art. 350 § 1 KPC).',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('350')],
    authority:
      'Sąd, który wydał wyrok; w sprawie toczącej się przed sądem drugiej instancji — także ten sąd (art. 350 § 3 KPC).',
    deadline:
      'Brak terminu ustawowego — sąd może sprostować wyrok z urzędu (art. 350 § 1 KPC). Sprawdź przepis o wnioskach składanych jedynie dla zwłoki, bo kolejny wniosek co do tego samego wyroku może zostać pozostawiony bez biegu.',
    risk: 'elevated',
    attachments: [
      'Kopia wyroku',
      'Wskazanie miejsca i treści omyłki',
      'Odpis wniosku dla strony przeciwnej'
    ],
    checklist: [
      'Wskaż konkretną omyłkę: stronę, datę, nazwę albo numer — z miejscem w sentencji lub uzasadnieniu.',
      'Pamiętaj, że sprostowanie dotyczy oczywistych omyłek, a nie zmiany rozstrzygnięcia merytorycznego (art. 350 § 1 KPC).',
      'Sprawdź, czy sąd nie sprostował już wyroku z urzędu.',
      'Nie składaj kolejnego wniosku co do tego samego wyroku bez nowej, konkretnej omyłki — może zostać pozostawiony bez biegu.',
      'Po sprostowaniu żądaj wydania poprawionego odpisu (art. 350 § 2 KPC).'
    ],
    heading: 'WNIOSEK O SPROSTOWANIE WYROKU',
    intro:
      'Na podstawie art. 350 § 1 Kodeksu postępowania cywilnego wnoszę o sprostowanie wyroku wskazanego niżej.',
    sections: [
      {
        field: f('wyrok', 'Wyrok', 'Sąd, data, sygnatura i sentencja wyroku.', 'text'),
        heading: 'Wyrok'
      },
      {
        field: f(
          'omylka',
          'Omyłka',
          'Wskaż dokładnie, co jest błędne i gdzie znajduje się błąd — w sentencji, uzasadnieniu czy na stronie.'
        ),
        heading: 'Omyłka'
      },
      {
        field: f(
          'poprawne',
          'Poprawne brzmienie',
          'Zaproponuj treść, która powinna znaleźć się w wyroku po sprostowaniu.'
        ),
        heading: 'Poprawne brzmienie'
      },
      {
        field: f(
          'uzasadnienie',
          'Uzasadnienie',
          'Wyjaśnij, dlaczego błąd ma charakter oczywisty i dlaczego wniosek nie jest składany dla zwłoki.'
        ),
        heading: 'Uzasadnienie'
      }
    ],
    requests: [
      'sprostowanie wyroku w zakresie wskazanym wyżej',
      'wydanie poprawionego odpisu wyroku'
    ],
    note:
      'Sprostowanie nie zmienia treści rozstrzygnięcia; do zmiany merytorycznej służy apelacja.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw7-kpc-stwierdzenie-prawomocnosci',
    category: 'Cywilne',
    title: 'Wniosek o stwierdzenie prawomocności orzeczenia',
    description:
      'Wniosek o stwierdzenie, że orzeczenie stało się prawomocne (art. 364 § 1 KPC). Stwierdzenie wydaje sąd pierwszej instancji, a dopóki akta znajdują się w sądzie drugiej instancji — ten sąd.',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('364'), kpc('365'), kpc('366')],
    authority:
      'Sąd pierwszej instancji; dopóki akta sprawy znajdują się w sądzie drugiej instancji — ten sąd (art. 364 § 1 KPC).',
    deadline:
      'Brak terminu — o stwierdzenie prawomocności można wystąpić w każdym czasie po uprawomocnieniu się orzeczenia (art. 364 § 1 KPC). Sprawdź, czy akta są jeszcze w sądzie drugiej instancji.',
    risk: 'elevated',
    attachments: [
      'Kopia orzeczenia',
      'Dowód doręczenia orzeczenia stronom',
      'Wskazanie celu, do którego stwierdzenie jest potrzebne'
    ],
    checklist: [
      'Wskaż orzeczenie i datę jego uprawomocnienia się.',
      'Pamiętaj, że prawomocność stwierdza sąd pierwszej instancji, a gdy akta są w sądzie drugiej instancji — ten sąd (art. 364 § 1 KPC).',
      'Wyjaśnij, do czego potrzebne jest stwierdzenie — np. do egzekucji, ubezpieczyciela albo innego organu.',
      'Sprawdź, czy orzeczenie jest prawomocne — środek odwoławczy może jeszcze być rozpoznawany.',
      'Uwzględnij, że orzeczenie prawomocne wiąże strony, sąd i inne organy (art. 365 § 1 KPC), a powaga rzeczy osądzonej ma zakres z art. 366 KPC.',
      SEND
    ],
    heading: 'WNIOSEK O STWIERDZENIE PRAWOMOCNOŚCI ORZECZENIA',
    intro:
      'Na podstawie art. 364 § 1 Kodeksu postępowania cywilnego wnoszę o stwierdzenie prawomocności orzeczenia wskazanego niżej.',
    sections: [
      {
        field: f(
          'orzeczenie',
          'Orzeczenie',
          'Rodzaj, sąd, data, sygnatura i strony orzeczenia.',
          'text'
        ),
        heading: 'Orzeczenie'
      },
      {
        field: f(
          'dataUprawomocnienia',
          'Data uprawomocnienia',
          'Data, w której upłynął termin do zaskarżenia albo odrzucono środek odwoławczy.',
          'date'
        )
      },
      {
        field: f(
          'cel',
          'Cel stwierdzenia',
          'Do czego potrzebne jest stwierdzenie prawomocności — np. do egzekucji, ubezpieczyciela, innego organu.',
          'text'
        ),
        heading: 'Cel'
      },
      {
        field: f(
          'dowody',
          'Dowody',
          'Wskaż dowody doręczenia orzeczenia i zakończenia postępowania odwoławczego.'
        ),
        heading: 'Dowody'
      }
    ],
    requests: [
      'stwierdzenie prawomocności orzeczenia wskazanego wyżej',
      'wydanie postanowienia o stwierdzeniu prawomocności'
    ],
    note:
      'Stwierdzenie prawomocności nie zmienia orzeczenia; potwierdza jedynie, że stało się prawomocne.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw7-kpc-podjecie-postepowania',
    category: 'Cywilne',
    title: 'Wniosek o podjęcie postępowania zawieszonego w sprawie cywilnej',
    description:
      'Wniosek o podjęcie postępowania zawieszonego na wniosek stron albo wskutek niestawiennictwa, gdy ustała przyczyna zawieszenia (art. 180 i art. 181 KPC).',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('180'), kpc('181'), kpc('182')],
    authority: 'Sąd, który zawiesił postępowanie.',
    deadline:
      'Wniosek złóż, gdy ustanie przyczyna zawieszenia. Przy zawieszeniu na zgodny wniosek stron sąd podejmie postępowanie nie wcześniej niż po trzech miesiącach (art. 181 § 1 pkt 2 KPC). Sprawdź, czy nie upłynęło sześć miesięcy — po tym terminie sąd umarza postępowanie (art. 182 § 1 pkt 2 KPC).',
    risk: 'elevated',
    attachments: [
      'Kopia postanowienia o zawieszeniu',
      'Dowody ustania przyczyny zawieszenia',
      'Odpis wniosku dla strony przeciwnej'
    ],
    checklist: [
      'Wskaż przyczynę zawieszenia i wykaż, że ustała (art. 180 § 1 KPC).',
      'Przy zawieszeniu na zgodny wniosek stron odczekaj trzy miesiące, chyba że strony oznaczyły dłuższy termin (art. 181 § 1 pkt 2 KPC).',
      'Nie zwlekaj — po sześciu miesiącach sąd umarza postępowanie zawieszone na zgodny wniosek (art. 182 § 1 pkt 2 KPC).',
      'Jeżeli przyczyną była śmierć strony, wskaż następców prawnych albo kuratora spadku (art. 180 § 1 pkt 1 KPC).',
      SEND
    ],
    heading: 'WNIOSEK O PODJĘCIE POSTĘPOWANIA',
    intro:
      'Na podstawie art. 180 i art. 181 Kodeksu postępowania cywilnego wnoszę o podjęcie zawieszonego postępowania.',
    sections: [
      {
        field: f(
          'postanowienie',
          'Postanowienie o zawieszeniu',
          'Sąd, data, sygnatura i wskazana przyczyna zawieszenia.',
          'text'
        ),
        heading: 'Postanowienie'
      },
      {
        field: f(
          'przyczyna',
          'Przyczyna zawieszenia',
          'Opisz, dlaczego postępowanie zostało zawieszone i na jakiej podstawie.'
        ),
        heading: 'Przyczyna'
      },
      {
        field: f(
          'ustanie',
          'Ustanie przyczyny',
          'Wyjaśnij, co się zmieniło i dlaczego przyczyna zawieszenia już nie istnieje.'
        ),
        heading: 'Ustanie przyczyny'
      },
      {
        field: f(
          'dowody',
          'Dowody',
          'Wskaż dokumenty potwierdzające ustanie przyczyny i co każdy z nich wykazuje.'
        ),
        heading: 'Dowody'
      }
    ],
    requests: [
      'podjęcie zawieszonego postępowania',
      'wyznaczenie terminu rozprawy'
    ],
    note:
      'Podjęcie postępowania nie przywraca terminów, które upłynęły w czasie zawieszenia — sprawdź je odrębnie.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw7-kpc-skarga-komornik',
    category: 'Cywilne',
    title: 'Skarga na czynność komornika',
    description:
      'Skarga do sądu rejonowego na czynność lub zaniechanie komornika (art. 767 § 1 KPC). Wnosi się ją do komornika, który dokonał czynności (art. 767 § 5 KPC), w terminie tygodniowym (art. 767 § 4 KPC).',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('767')],
    authority:
      'Sąd rejonowy właściwy ze względu na siedzibę kancelarii komornika (art. 767 § 1 KPC); skargę wnosi się do komornika, który dokonał czynności (art. 767 § 5 KPC).',
    deadline:
      'Tydzień od dnia dokonania czynności, jeżeli byłaś lub byłeś przy niej obecny albo była o jej terminie zawiadomiona; w innych wypadkach — od zawiadomienia o dokonaniu czynności, a w braku zawiadomienia — od powzięcia wiadomości (art. 767 § 4 KPC). Skargę na zaniechanie wnosi się w tygodniu od dowiedzenia się, że czynność miała być dokonana.',
    risk: 'elevated',
    attachments: [
      'Kopia zaskarżonej czynności albo pisma komornika',
      'Dowód zawiadomienia o terminie czynności',
      'Odpis skargi',
      'Potwierdzenie wniesienia skargi do komornika'
    ],
    checklist: [
      'Wskaż zaskarżoną czynność albo zaniechanie i żądanie zmiany, uchylenia lub dokonania czynności (art. 767 § 3 KPC).',
      'Policz tydzień od zdarzenia wskazanego w art. 767 § 4 KPC — termin jest krótki.',
      'Złóż skargę do komornika, który dokonał czynności; on przekazuje ją do sądu (art. 767 § 5 KPC).',
      'Pamiętaj, że skarga nie wstrzymuje egzekucji, chyba że sąd zawiesi postępowanie albo wstrzyma czynność.',
      'Sprawdź, czy komornik doręczył urzędowy formularz skargi — skarga może być wniesiona na formularzu (art. 767 KPC).',
      SEND
    ],
    heading: 'SKARGA NA CZYNNOŚĆ KOMORNIKA',
    intro:
      'Na podstawie art. 767 § 1 Kodeksu postępowania cywilnego wnoszę skargę na czynność komornika wskazaną niżej.',
    sections: [
      {
        field: f(
          'komornik',
          'Komornik',
          'Imię i nazwisko komornika oraz siedziba kancelarii.',
          'text'
        ),
        heading: 'Komornik'
      },
      {
        field: f(
          'czynnosc',
          'Zaskarżona czynność',
          'Data, rodzaj czynności i jej skutek; jeżeli skarżysz zaniechanie — wskaż, jakiej czynności komornik nie dokonał.'
        ),
        heading: 'Zaskarżona czynność'
      },
      {
        field: f(
          'zarzuty',
          'Zarzuty',
          'Opisz naruszenie prawa lub błąd czynności; wskaż, jakie przepisy zostały naruszone.'
        ),
        heading: 'Zarzuty'
      },
      {
        field: f(
          'zadanie',
          'Żądanie',
          'Wskaż, czy żądasz zmiany, uchylenia, czy dokonania czynności, oraz czego ma dotyczyć.'
        ),
        heading: 'Żądanie'
      }
    ],
    requests: [
      'zmianę, uchylenie albo dokonanie zaskarżonej czynności',
      'wstrzymanie wykonania zaskarżonej czynności do czasu rozstrzygnięcia skargi'
    ],
    note:
      'Skarga nie zastępuje powództwa przeciwegzekucyjnego; w zależności od zarzutu może być potrzebne odrębne powództwo.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'cyw7-kpc-powodztwo-przeciwegzekucyjne',
    category: 'Cywilne',
    title: 'Pozew o pozbawienie tytułu wykonawczego wykonalności',
    description:
      'Powództwo dłużnika o pozbawienie tytułu wykonawczego wykonalności w całości lub części albo ograniczenie egzekucji (art. 840 § 1 KPC).',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('840'), kpc('843')],
    authority:
      'Sąd rzeczowo właściwy, w którego okręgu prowadzi się egzekucję; jeżeli egzekucji nie wszczęto — sąd według właściwości ogólnej (art. 843 § 1–2 KPC).',
    deadline:
      'Brak ustawowego terminu na wytoczenie powództwa — sprawdź jednak, czy egzekucja jeszcze się toczy i czy nie upłynął termin z odrębnego przepisu. W pozwie przytocz wszystkie zarzuty, jakie w tym czasie możesz zgłosić (art. 843 § 3 KPC).',
    risk: 'high',
    attachments: [
      'Tytuł wykonawczy i postanowienie o nadaniu klauzuli wykonalności',
      'Dowody zdarzeń, które wygasiły lub ograniczyły zobowiązanie',
      'Odpis pozwu dla wierzyciela',
      'Dowód uiszczenia opłaty, jeżeli jest wymagana'
    ],
    checklist: [
      'Wskaż podstawę z art. 840 § 1 KPC: przeczenie zdarzeniom z klauzuli, zdarzenie wygasające po powstaniu tytułu albo zarzut małżonka.',
      'Przytocz wszystkie zarzuty, jakie w tym czasie możesz zgłosić — później możesz ich nie móc podnieść (art. 843 § 3 KPC).',
      'Wskaż sąd według miejsca prowadzenia egzekucji; jeżeli egzekucji nie wszczęto — według właściwości ogólnej (art. 843 § 1–2 KPC).',
      'Dołącz tytuł wykonawczy i dowody zdarzeń, na których opierasz powództwo.',
      'Pamiętaj, że powództwo nie wstrzymuje egzekucji; osobno rozważ wniosek o zabezpieczenie.',
      LAWYER
    ],
    heading: 'POZEW O POZBAWIENIE TYTUŁU WYKONAWCZEGO WYKONALNOŚCI',
    intro:
      'Na podstawie art. 840 § 1 w związku z art. 843 Kodeksu postępowania cywilnego wnoszę o pozbawienie tytułu wykonawczego wykonalności.',
    sections: [
      {
        field: f(
          'tytul',
          'Tytuł wykonawczy',
          'Rodzaj tytułu, sąd lub notariusz, data, sygnatura, strony i zakres klauzuli wykonalności.'
        ),
        heading: 'Tytuł wykonawczy'
      },
      {
        field: f(
          'pozwany',
          'Wierzyciel (pozwany)',
          'Imię i nazwisko (nazwa) oraz adres wierzyciela; wskaż też sygnaturę sprawy egzekucyjnej, jeżeli jest znana.',
          'text'
        ),
        heading: 'Wierzyciel'
      },
      {
        field: f(
          'podstawa',
          'Podstawa powództwa',
          'Wybierz podstawę z art. 840 § 1 KPC.',
          'select',
          [
            'przeczenie zdarzeniom, na których oparto klauzulę',
            'zdarzenie wygasające po powstaniu tytułu',
            'zarzut małżonka'
          ]
        )
      },
      {
        field: f(
          'zdarzenia',
          'Zdarzenia i zakres żądania',
          'Opisz zdarzenia, które wygasiły lub ograniczyły zobowiązanie, oraz wskaż, czy żądasz pozbawienia wykonalności w całości, w części, czy ograniczenia egzekucji.'
        ),
        heading: 'Zdarzenia i zakres'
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
      'pozbawienie tytułu wykonawczego wykonalności w całości',
      'ewentualnie ograniczenie wykonalności w zakresie wskazanym wyżej',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: LAWYER,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  })
];
