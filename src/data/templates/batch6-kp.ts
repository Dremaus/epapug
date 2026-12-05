import type { LetterTemplate } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 6 (sesja 6, 2026-12-05): Kodeks pracy — roszczenia wynagrodzeniowe
 * i wnioski pracownicze z zakresu warunków pracy, BHP i podnoszenia kwalifikacji.
 *
 * Zasady partii:
 * - podstawą są wyłącznie artykuły obecne w public/corpus/acts/kp.json;
 * - korpus scala artykuły z indeksem górnym z artykułem bazowym, dlatego
 *   w `legalBasis` podajemy numer bazowy (np. „11”, „18”, „77”, „103”, „151”, „237”),
 *   a w treści pisma — numer w nawiasie (np. „art. 151[8]”), zgodnie z redakcją korpusu;
 * - nie podajemy kwot w złotych; wysokość roszczenia i stawki ustala składający;
 * - wzory nie zastępują porady prawnej i nie przesądzają wyniku sprawy.
 */

const BATCH = '2026-12-05-s6';
const KP = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1245/text.pdf?type=T';
const KP_LABEL = 'Kodeks pracy — tekst jednolity Dz.U. 2026 poz. 1245 (API Sejmu)';

const kp = (article: string) => ({ actSlug: 'kp', actShort: 'Kodeks pracy', article });
const SEND =
  'Wyślij listem poleconym za potwierdzeniem odbioru albo złóż osobiście za potwierdzeniem; zachowaj kopię. ePapug niczego nie wysyła.';
const LAWYER = 'Sprawa wysokiego ryzyka — skonsultuj pismo z adwokatem lub radcą prawnym.';

type FieldType = 'text' | 'textarea' | 'date' | 'select';

function f(
  id: string,
  label: string,
  hint: string,
  type: FieldType = 'textarea',
  options?: string[]
) {
  return { id, label, hint, type, required: true as const, ...(options ? { options } : {}) };
}

export const BATCH6_KP: LetterTemplate[] = [
  // ——— Roszczenia wynagrodzeniowe ———
  buildTemplate({
    id: 'praca6-pozew-ustalenie-wynagrodzenia',
    category: 'Praca',
    title: 'Pozew o ustalenie wysokości wynagrodzenia za pracę',
    description:
      'Pozew pracownika, któremu pracodawca wypłaca wynagrodzenie niższe niż wynikające z umowy o pracę, regulaminu wynagradzania lub układu zbiorowego. Sąd ustala wysokość wynagrodzenia należnego za wskazany okres (art. 78 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('13'), kp('29'), kp('78'), kp('80'), kp('291')],
    authority: 'Sąd rejonowy — sąd pracy właściwy ze względu na miejsce pracy.',
    deadline:
      'Brak odrębnego terminu na wniesienie pozwu. Roszczenie o wynagrodzenie przedawnia się z upływem 3 lat od dnia wymagalności (art. 291 § 1 Kodeksu pracy) — sprawdź, czy najstarsze okresy nie są przedawnione.',
    risk: 'elevated',
    attachments: [
      'Umowa o pracę wraz z ewentualnymi aneksami',
      'Regulamin wynagradzania, układ zbiorowy lub inne postanowienia o wynagrodzeniu',
      'Listy płac i dowody wypłat za sporny okres',
      'Własne wyliczenie stawki i różnicy',
      'Korespondencja z pracodawcą w sprawie wynagrodzenia',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wskaż dokument, z którego wynika sporna stawka: umowę, aneks, regulamin wynagradzania lub układ zbiorowy (art. 29 § 1 pkt 3 Kodeksu pracy).',
      'Porównaj stawkę wynikającą z dokumentu ze stawką faktycznie stosowaną w listach płac.',
      'Ustal okres, którego dotyczy roszczenie, i sprawdź przedawnienie (art. 291 § 1 Kodeksu pracy).',
      'Przygotuj wyliczenie różnicy na podstawie dokumentów, a nie z pamięci.',
      'Zażądaj udostępnienia dokumentów, na których podstawie obliczono wynagrodzenie (art. 85 § 5 Kodeksu pracy).',
      SEND
    ],
    heading: 'POZEW O USTALENIE WYSOKOŚCI WYNAGRODZENIA ZA PRACĘ',
    intro:
      'Na podstawie art. 78 § 1 i § 2 w związku z art. 29 § 1 pkt 3 oraz art. 13 Kodeksu pracy wnoszę o ustalenie wysokości wynagrodzenia przysługującego mi za wskazany okres.',
    sections: [
      {
        field: f('okres', 'Okres sporny', 'Podaj miesiące lub zakres dat, których dotyczy roszczenie.', 'text'),
        heading: 'Okres'
      },
      {
        field: f(
          'podstawaUstalenia',
          'Podstawa ustalenia wynagrodzenia',
          'Wskaż umowę, aneks, regulamin wynagradzania lub układ zbiorowy oraz konkretne postanowienie o wynagrodzeniu.'
        ),
        heading: 'Podstawa ustalenia'
      },
      {
        field: f(
          'stawkaNalezna',
          'Wynagrodzenie wynikające z dokumentów',
          'Stawka miesięczna lub godzinowa oraz składniki. Podaj wartość wynikającą z dokumentu, nie z pamięci.',
          'text'
        )
      },
      {
        field: f(
          'stawkaStosowana',
          'Wynagrodzenie faktycznie wypłacane',
          'Stawka i składniki przyjęte przez pracodawcę w listach płac za sporny okres.',
          'text'
        )
      },
      {
        field: f(
          'wyliczenie',
          'Wyliczenie różnicy',
          'Wskaż sposób obliczenia różnicy za poszczególne miesiące i dokumenty, na których się opierasz.'
        ),
        heading: 'Wyliczenie'
      },
      {
        field: f('dowody', 'Dowody', 'Dokumenty, świadkowie i korespondencja — wskaż, co każdy dowód ma wykazać.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'ustalenie, że za okres wskazany wyżej przysługuje mi wynagrodzenie w wysokości wynikającej z dokumentów wskazanych w pozwie',
      'zasądzenie od pozwanego różnicy między wynagrodzeniem należnym a wypłaconym za wskazany okres',
      'zasądzenie odsetek ustawowych za opóźnienie od dnia wymagalności do dnia zapłaty',
      'przeprowadzenie dowodów wskazanych w pozwie',
      'zasądzenie od pozwanego kosztów postępowania według norm przepisanych'
    ],
    note:
      'Sąd nie ustala wynagrodzenia według własnego uznania — związany jest treścią umowy, regulaminu wynagradzania lub układu zbiorowego (art. 78 § 2 Kodeksu pracy). Jeżeli pracodawca jednostronnie obniżył stawkę, sprawdź, czy doszło do wypowiedzenia warunków pracy i płacy w trybie art. 42 Kodeksu pracy. ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'praca6-pozew-dodatek-nocny',
    category: 'Praca',
    title: 'Pozew o dodatek za pracę w porze nocnej',
    description:
      'Pozew o zapłatę dodatku za każdą godzinę pracy w porze nocnej. Dodatek wynosi 20% stawki godzinowej wynikającej z minimalnego wynagrodzenia za pracę (art. 151[8] § 1 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('80'), kp('85'), kp('149'), kp('151'), kp('291')],
    authority: 'Sąd rejonowy — sąd pracy właściwy ze względu na miejsce pracy.',
    deadline:
      'Brak odrębnego terminu na wniesienie pozwu. Roszczenie o dodatek przedawnia się z upływem 3 lat od dnia wymagalności (art. 291 § 1 Kodeksu pracy) — sprawdź, czy najstarsze okresy nie są przedawnione.',
    risk: 'elevated',
    attachments: [
      'Ewidencja czasu pracy lub jej kopia',
      'Grafiki zmianowe i polecenia pracy w nocy',
      'Listy płac i dowody wypłat',
      'Własne zestawienie godzin pracy w porze nocnej',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Ustal, czy Twój rozkład czasu pracy obejmował porę nocną w rozumieniu art. 151[7] § 1 Kodeksu pracy.',
      'Wypisz z grafiku i ewidencji każdą godzinę pracy w porze nocnej.',
      'Sprawdź, czy pracodawca wypłacił dodatek, ryczałt albo pominął to świadczenie (art. 151[8] § 1 i § 2 Kodeksu pracy).',
      'Zażądaj udostępnienia ewidencji czasu pracy (art. 149 § 1 Kodeksu pracy).',
      'Sprawdź przedawnienie roszczenia (art. 291 § 1 Kodeksu pracy).',
      SEND
    ],
    heading: 'POZEW O DODATEK ZA PRACĘ W PORZE NOCNEJ',
    intro:
      'Na podstawie art. 151[8] § 1 w związku z art. 151[7] § 1 oraz art. 80 i art. 85 Kodeksu pracy wnoszę o zasądzenie dodatku za pracę w porze nocnej.',
    sections: [
      { field: f('okres', 'Okres', 'Podaj miesiące lub zakres dat, których dotyczy roszczenie.', 'text') },
      {
        field: f('godzinyNocne', 'Liczba godzin pracy w porze nocnej', 'Łączna liczba godzin w podanym okresie.', 'text'),
        heading: 'Godziny pracy w nocy'
      },
      {
        field: f(
          'poraNocna',
          'Ustalenie pory nocnej u pracodawcy',
          'Wskaż, jakie godziny obejmuje pora nocna w regulaminie pracy albo w rozkładzie czasu pracy.',
          'text'
        )
      },
      {
        field: f(
          'wyplataDodatku',
          'Dotychczasowa wypłata dodatku',
          'Czy dodatek był wypłacany, w jakiej formie i za jakie okresy. Jeżeli nie był — napisz to.'
        ),
        heading: 'Dotychczasowa wypłata'
      },
      {
        field: f(
          'wyliczenie',
          'Wyliczenie roszczenia',
          'Wskaż stawkę godzinową wynikającą z minimalnego wynagrodzenia i sposób obliczenia. Nie przepisuj kwot z pamięci.'
        ),
        heading: 'Wyliczenie'
      },
      {
        field: f('dowody', 'Dowody', 'Świadkowie, grafiki, korespondencja — wskaż, co każdy dowód ma wykazać.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'zasądzenie od pozwanego dodatku za pracę w porze nocnej za godziny i okres wskazane w pozwie',
      'zasądzenie odsetek ustawowych za opóźnienie od dnia wymagalności do dnia zapłaty',
      'przeprowadzenie dowodów wskazanych w pozwie',
      'zasądzenie od pozwanego kosztów postępowania według norm przepisanych'
    ],
    note:
      'Dodatek za pracę w porze nocnej jest odrębny od dodatku za pracę w godzinach nadliczbowych. Jeżeli praca w nocy była jednocześnie pracą nadliczbową, sprawdź, który dodatek przysługuje (art. 151[1] § 1 pkt 1 lit. a Kodeksu pracy) — nie zakładaj, że oba świadczenia się sumują. ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'praca6-pozew-dodatek-niedziela',
    category: 'Praca',
    title: 'Pozew o dodatek za pracę w niedzielę lub święto',
    description:
      'Pozew o zapłatę dodatku za pracę w niedzielę lub święto, jeżeli pracodawca nie udzielił w zamian innego dnia wolnego. Dodatek wynosi 100% wynagrodzenia za każdą godzinę pracy (art. 151[11] § 2 i § 3 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('80'), kp('85'), kp('149'), kp('151'), kp('291')],
    authority: 'Sąd rejonowy — sąd pracy właściwy ze względu na miejsce pracy.',
    deadline:
      'Brak odrębnego terminu na wniesienie pozwu. Roszczenie o dodatek przedawnia się z upływem 3 lat od dnia wymagalności (art. 291 § 1 Kodeksu pracy) — sprawdź najstarsze okresy.',
    risk: 'elevated',
    attachments: [
      'Grafik i ewidencja czasu pracy',
      'Polecenia pracy w niedzielę lub święto',
      'Dowody udzielenia albo nieudzielenia dnia wolnego',
      'Listy płac i dowody wypłat',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Ustal, czy praca w niedzielę lub święto była dopuszczalna w Twoim przypadku (art. 151[10] Kodeksu pracy).',
      'Sprawdź, czy pracodawca udzielił innego dnia wolnego w terminie z art. 151[11] § 1 Kodeksu pracy.',
      'Jeżeli dnia wolnego nie udzielono, wskaż, dlaczego jego udzielenie w ustawowym terminie nie było możliwe.',
      'Policz godziny pracy w niedzielę i święto oraz wynikający z nich dodatek.',
      'Sprawdź przedawnienie roszczenia (art. 291 § 1 Kodeksu pracy).',
      SEND
    ],
    heading: 'POZEW O DODATEK ZA PRACĘ W NIEDZIELĘ LUB ŚWIĘTO',
    intro:
      'Na podstawie art. 151[11] § 2 i § 3 w związku z art. 151[10] oraz art. 80 i art. 85 Kodeksu pracy wnoszę o zasądzenie dodatku za pracę w niedzielę i święta.',
    sections: [
      { field: f('okres', 'Okres', 'Podaj miesiące lub zakres dat, których dotyczy roszczenie.', 'text') },
      {
        field: f(
          'dniPracy',
          'Dni pracy w niedzielę lub święto',
          'Wymień daty i wskaż, czy dzień był dla Ciebie dniem pracy zgodnie z obowiązującym rozkładem.'
        ),
        heading: 'Dni pracy'
      },
      {
        field: f('liczbaGodzin', 'Liczba godzin', 'Łączna liczba godzin pracy w niedziele i święta w podanym okresie.', 'text')
      },
      {
        field: f(
          'dzienWolny',
          'Udzielenie dnia wolnego',
          'Kiedy i za jakie dni udzielono dnia wolnego. Jeżeli nie udzielono — napisz to.'
        ),
        heading: 'Dzień wolny'
      },
      {
        field: f('wyliczenie', 'Wyliczenie roszczenia', 'Wskaż podstawę obliczenia dodatku i sposób wyliczenia za poszczególne dni.'),
        heading: 'Wyliczenie'
      },
      {
        field: f('dowody', 'Dowody', 'Grafiki, polecenia, korespondencja, świadkowie — wskaż, co każdy dowód ma wykazać.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'zasądzenie od pozwanego dodatku za pracę w niedzielę i święta za dni i godziny wskazane w pozwie',
      'zasądzenie odsetek ustawowych za opóźnienie od dnia wymagalności do dnia zapłaty',
      'przeprowadzenie dowodów wskazanych w pozwie',
      'zasądzenie od pozwanego kosztów postępowania według norm przepisanych'
    ],
    note:
      'Zasadą jest udzielenie innego dnia wolnego; dodatek pieniężny przysługuje, gdy udzielenie dnia wolnego w ustawowym terminie nie było możliwe (art. 151[11] § 2 i § 3 Kodeksu pracy). Dlatego w pozwie wskaż, dlaczego dnia wolnego nie udzielono. ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'praca6-pozew-rowne-wynagradzanie',
    category: 'Praca',
    title: 'Pozew o odszkodowanie za naruszenie zasady równego wynagradzania',
    description:
      'Pozew pracownika, który za jednakową pracę lub pracę o jednakowej wartości otrzymuje niższe wynagrodzenie niż inny pracownik. Przepisy przewidują zadośćuczynienie albo odszkodowanie (art. 18[3c] i art. 18[3d] Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('11'), kp('18'), kp('94'), kp('291')],
    authority:
      'Sąd rejonowy — sąd pracy właściwy ze względu na miejsce pracy. Sprawdź aktualne przepisy o właściwości w Kodeksie postępowania cywilnego.',
    deadline:
      'Brak odrębnego terminu na wniesienie pozwu. Roszczenie przedawnia się co do zasady z upływem 3 lat od dnia wymagalności (art. 291 § 1 Kodeksu pracy) — sprawdź aktualny stan prawny.',
    risk: 'high',
    attachments: [
      'Opis stanowiska i zakresu obowiązków powoda oraz pracownika porównawczego',
      'Listy płac, umowy o pracę lub inne dokumenty o wynagrodzeniu',
      'Regulamin wynagradzania, układ zbiorowy albo tabele płac',
      'Korespondencja w sprawie wynagrodzenia',
      'Dane świadków',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wskaż pracownika porównawczego i wykaż, że wykonuje jednakową pracę lub pracę o jednakowej wartości (art. 18[3c] § 3 Kodeksu pracy).',
      'Porównaj wszystkie składniki wynagrodzenia, a nie tylko wynagrodzenie zasadnicze (art. 18[3c] § 2 Kodeksu pracy).',
      'Uprawdopodobnij naruszenie — od tego momentu pracodawca musi wykazać, że do niego nie doszło (art. 18[3f] Kodeksu pracy).',
      'Sprawdź, czy różnica wynika z obiektywnych kryteriów, np. stażu pracy lub kwalifikacji (art. 18[3b] § 2 Kodeksu pracy).',
      'Ustal, czy żądasz zadośćuczynienia, czy odszkodowania (art. 18[3d] § 1 Kodeksu pracy).',
      LAWYER
    ],
    heading: 'POZEW O ODSZKODOWANIE ZA NARUSZENIE ZASADY RÓWNEGO WYNAGRADZANIA',
    intro:
      'Na podstawie art. 18[3c] i art. 18[3d] w związku z art. 11[2] Kodeksu pracy wnoszę o zasądzenie zadośćuczynienia lub odszkodowania za naruszenie zasady równego wynagradzania.',
    sections: [
      {
        field: f(
          'stanowisko',
          'Stanowisko i zakres obowiązków',
          'Opisz własne stanowisko, wykonywane czynności, odpowiedzialność i wymagane kwalifikacje.'
        ),
        heading: 'Stanowisko powoda'
      },
      {
        field: f(
          'porownawczy',
          'Pracownik porównawczy',
          'Wskaż stanowisko, zakres obowiązków i wynagrodzenie osoby porównywanej. Podaj tylko dane potrzebne do sprawy.'
        ),
        heading: 'Pracownik porównawczy'
      },
      {
        field: f(
          'roznica',
          'Różnica w wynagrodzeniu',
          'Wskaż składniki wynagrodzenia i różnice między powodem a pracownikiem porównawczym.'
        ),
        heading: 'Różnica'
      },
      {
        field: f(
          'uzasadnienie',
          'Uzasadnienie naruszenia',
          'Wyjaśnij, dlaczego różnica nie wynika z obiektywnych kryteriów, takich jak staż, kwalifikacje czy zakres odpowiedzialności.'
        ),
        heading: 'Uzasadnienie'
      },
      {
        field: f(
          'wysokoscRoszczenia',
          'Wysokość roszczenia',
          'Podaj kwotę zadośćuczynienia albo odszkodowania i sposób jej ustalenia. Sprawdź ustawowe minimum.',
          'text'
        )
      },
      {
        field: f('dowody', 'Dowody', 'Dokumenty płacowe, regulaminy, świadkowie — wskaż, co każdy dowód ma wykazać.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'zasądzenie od pozwanego zadośćuczynienia albo odszkodowania w wysokości wskazanej wyżej',
      'przeprowadzenie dowodów wskazanych w pozwie',
      'zasądzenie od pozwanego kosztów postępowania według norm przepisanych'
    ],
    note:
      'Zasada równego wynagradzania obejmuje wszystkie składniki wynagrodzenia (art. 18[3c] § 2 Kodeksu pracy). Różnica może być usprawiedliwiona obiektywnymi kryteriami, dlatego porównaj kwalifikacje, odpowiedzialność i wysiłek związany z pracą. ' +
      LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'praca6-pozew-dobra-osobiste',
    category: 'Praca',
    title: 'Pozew o zadośćuczynienie za naruszenie dóbr osobistych pracownika',
    description:
      'Pozew pracownika, którego godność, dobre imię lub inne dobra osobiste naruszył pracodawca albo osoby działające w jego imieniu. Pracodawca ma obowiązek szanować godność i inne dobra osobiste pracownika (art. 11[1] Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('11'), kp('94'), kp('291'), kp('300')],
    authority: 'Sąd rejonowy — sąd pracy właściwy ze względu na miejsce pracy.',
    deadline:
      'Brak odrębnego terminu na wniesienie pozwu. Roszczenie przedawnia się co do zasady z upływem 3 lat (art. 291 § 1 Kodeksu pracy) — sprawdź aktualny stan prawny.',
    risk: 'high',
    attachments: [
      'Opis zdarzeń z datami, miejscami i osobami',
      'Korespondencja, nagrania lub zrzuty ekranu, jeżeli istnieją',
      'Dokumentacja medyczna, jeżeli naruszenie wywołało rozstrój zdrowia',
      'Zgłoszenia do pracodawcy lub Państwowej Inspekcji Pracy',
      'Dane świadków',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wskaż konkretne dobro osobiste: godność, dobre imię, wizerunek, prywatność albo zdrowie (art. 11[1] Kodeksu pracy).',
      'Opisz zachowanie pracodawcy lub osób działających w jego imieniu — konkretne fakty, daty i osoby.',
      'Wykaż bezprawność naruszenia; pracodawca może bronić się, że działał w granicach prawa.',
      'Udokumentuj krzywdę i jej rozmiar: leczenie, absencje, reakcje otoczenia, pogorszenie sytuacji w pracy.',
      'Sprawdź, czy to samo zachowanie nie jest już objęte sprawą o mobbing lub dyskryminację — nie duplikuj roszczeń.',
      LAWYER
    ],
    heading: 'POZEW O ZADOŚĆUCZYNIENIE ZA NARUSZENIE DÓBR OSOBISTYCH PRACOWNIKA',
    intro:
      'Na podstawie art. 11[1] w związku z art. 94 pkt 2c Kodeksu pracy oraz art. 300 Kodeksu pracy wnoszę o zadośćuczynienie za naruszenie moich dóbr osobistych.',
    sections: [
      {
        field: f(
          'dobro',
          'Naruszone dobro osobiste',
          'Wskaż dobro i opisz, na czym polegało naruszenie. Nie używaj ogólnych ocen bez wskazania faktów.',
          'text'
        )
      },
      {
        field: f('zdarzenia', 'Opis zdarzeń', 'Daty, miejsca, osoby i przebieg zdarzeń. Wskaż, które zachowania powtarzały się.'),
        heading: 'Zdarzenia'
      },
      {
        field: f(
          'sprawca',
          'Osoby odpowiedzialne',
          'Kto podejmował zachowania i jaką pełnił funkcję wobec powoda. Wskaż, czy działał w imieniu pracodawcy.',
          'text'
        )
      },
      {
        field: f('krzywda', 'Krzywda i jej skutki', 'Jak naruszenie wpłynęło na zdrowie, pracę, relacje i reputację powoda.'),
        heading: 'Krzywda'
      },
      {
        field: f(
          'wysokoscRoszczenia',
          'Wysokość roszczenia',
          'Podaj kwotę zadośćuczynienia i sposób jej ustalenia. Sprawdź orzecznictwo w podobnych sprawach.',
          'text'
        )
      },
      {
        field: f('dowody', 'Dowody', 'Dokumenty, świadkowie, nagrania, dokumentacja medyczna — wskaż, co każdy dowód ma wykazać.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'zasądzenie od pozwanego zadośćuczynienia pieniężnego za doznaną krzywdę w wysokości wskazanej wyżej',
      'przeprowadzenie dowodów wskazanych w pozwie',
      'zasądzenie od pozwanego kosztów postępowania według norm przepisanych'
    ],
    note:
      'Przepisy Kodeksu pracy chronią godność i inne dobra osobiste pracownika (art. 11[1] Kodeksu pracy), a pracodawca ma obowiązek przeciwdziałać ich naruszaniu (art. 94 pkt 2c Kodeksu pracy). W sprawach nieunormowanych przepisami prawa pracy stosuje się odpowiednio przepisy Kodeksu cywilnego (art. 300 Kodeksu pracy). ' +
      LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Wnioski o zmianę warunków pracy ———
  buildTemplate({
    id: 'praca6-wniosek-przeniesienie-zdrowie',
    category: 'Praca',
    title: 'Wniosek o przeniesienie do innej pracy ze względu na stan zdrowia',
    description:
      'Wniosek pracownika o przeniesienie do pracy odpowiedniej ze względu na stan zdrowia i kwalifikacje. Podstawą jest orzeczenie lekarskie oraz obowiązki pracodawcy z zakresu bezpieczeństwa i higieny pracy.',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('55'), kp('179'), kp('207'), kp('229'), kp('230')],
    authority: 'Pracodawca',
    deadline:
      'Brak ustawowego terminu na złożenie wniosku. Termin przeniesienia wynika z orzeczenia lekarskiego — sprawdź datę wskazaną przez lekarza i art. 230 § 1 Kodeksu pracy.',
    risk: 'elevated',
    attachments: [
      'Orzeczenie lekarskie wskazujące przeciwwskazania',
      'Opis dotychczasowego stanowiska i występujących czynników szkodliwych',
      'Propozycja stanowiska lub zakresu pracy odpowiedniego dla stanu zdrowia',
      'Potwierdzenie złożenia wniosku'
    ],
    checklist: [
      'Dołącz orzeczenie lekarskie i wskaż wynikające z niego przeciwwskazania oraz termin.',
      'Wskaż podstawę: objawy choroby zawodowej (art. 230 Kodeksu pracy), ciąża lub karmienie piersią (art. 179 Kodeksu pracy) albo inne przeciwwskazania zdrowotne (art. 55 § 1 Kodeksu pracy).',
      'Opisz stanowiska, które odpowiadają Twoim kwalifikacjom i stanowi zdrowia.',
      'Sprawdź, czy przeniesienie obniży wynagrodzenie i czy przysługuje dodatek wyrównawczy (art. 230 § 2 Kodeksu pracy).',
      'Zachowaj potwierdzenie złożenia wniosku i kopię orzeczenia.',
      SEND
    ],
    heading: 'WNIOSEK O PRZENIESIENIE DO INNEJ PRACY',
    intro:
      'Na podstawie art. 55 § 1, art. 179 i art. 230 Kodeksu pracy wnoszę o przeniesienie mnie do pracy odpowiedniej ze względu na stan zdrowia i posiadane kwalifikacje.',
    sections: [
      {
        field: f(
          'podstawaMedyczna',
          'Podstawa medyczna',
          'Wskaż orzeczenie lekarskie, datę jego wydania, wynikające z niego przeciwwskazania i wskazany termin przeniesienia.'
        ),
        heading: 'Podstawa medyczna'
      },
      {
        field: f(
          'stanowiskoObecne',
          'Dotychczasowe stanowisko i czynniki szkodliwe',
          'Opisz wykonywaną pracę oraz czynniki, które są przeciwwskazane ze względu na stan zdrowia.'
        ),
        heading: 'Dotychczasowe stanowisko'
      },
      {
        field: f(
          'stanowiskoProponowane',
          'Proponowane stanowisko',
          'Wskaż stanowisko lub zakres pracy odpowiedni dla stanu zdrowia i kwalifikacji. Jeżeli nie znasz takiego stanowiska — opisz oczekiwania.'
        ),
        heading: 'Proponowane stanowisko'
      },
      { field: f('dataOd', 'Data przeniesienia', 'Data wskazana w orzeczeniu lekarskim albo uzgodniona z pracodawcą.', 'date') },
      {
        field: f(
          'wynagrodzenie',
          'Skutki dla wynagrodzenia',
          'Czy przeniesienie obniży wynagrodzenie. Jeżeli tak — wskaż, czy wnosisz o dodatek wyrównawczy.'
        ),
        heading: 'Wynagrodzenie'
      }
    ],
    requests: [
      'przeniesienie do pracy wskazanej wyżej, odpowiedniej ze względu na stan zdrowia i kwalifikacje',
      'zachowanie dotychczasowego wynagrodzenia albo przyznanie dodatku wyrównawczego, jeżeli przeniesienie powoduje jego obniżenie',
      'potwierdzenie na piśmie nowego stanowiska i warunków pracy'
    ],
    note:
      'Pracodawca nie może dopuścić pracownika do pracy bez aktualnego orzeczenia o braku przeciwwskazań (art. 229 Kodeksu pracy). Jeżeli przeniesienie nie jest możliwe, pracownik może rozwiązać umowę bez wypowiedzenia w trybie art. 55 § 1 Kodeksu pracy — skutki takiego kroku skonsultuj z prawnikiem. ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'praca6-wniosek-zmiana-stanowiska',
    category: 'Praca',
    title: 'Wniosek o zmianę stanowiska pracy',
    description:
      'Wniosek pracownika o zmianę stanowiska, zakresu obowiązków lub warunków pracy w drodze porozumienia stron. Zmiana warunków umowy wymaga zgodnego oświadczenia woli pracodawcy i pracownika (art. 11 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('11'), kp('29'), kp('42'), kp('78'), kp('94')],
    authority: 'Pracodawca',
    deadline:
      'Brak ustawowego terminu na złożenie wniosku. Zmiana wchodzi w życie w dacie uzgodnionej przez strony — sprawdź, czy potrzebny jest aneks na piśmie (art. 29 § 1 Kodeksu pracy).',
    risk: 'standard',
    attachments: [
      'Dotychczasowa umowa o pracę i aneksy',
      'Opis nowego stanowiska i zakresu obowiązków',
      'Dokumenty potwierdzające kwalifikacje',
      'Potwierdzenie złożenia wniosku'
    ],
    checklist: [
      'Wskaż obecne stanowisko, proponowane stanowisko i zakres obowiązków.',
      'Ustal, czy zmiana wymaga porozumienia stron, czy może nastąpić w trybie czasowego powierzenia innej pracy (art. 42 § 4 Kodeksu pracy).',
      'Sprawdź skutki dla wynagrodzenia i wskaż, czy oczekujesz jego zmiany (art. 78 Kodeksu pracy).',
      'Poproś o aneks na piśmie, jeżeli zmieniają się warunki umowy (art. 29 § 1 Kodeksu pracy).',
      'Zachowaj potwierdzenie złożenia wniosku.',
      SEND
    ],
    heading: 'WNIOSEK O ZMIANĘ STANOWISKA PRACY',
    intro:
      'Na podstawie art. 11 i art. 29 § 1 Kodeksu pracy wnoszę o zmianę mojego stanowiska pracy w drodze porozumienia stron.',
    sections: [
      {
        field: f('stanowiskoObecne', 'Obecne stanowisko', 'Stanowisko zgodne z umową o pracę oraz krótki opis wykonywanych obowiązków.', 'text')
      },
      {
        field: f(
          'stanowiskoNowe',
          'Proponowane stanowisko',
          'Nazwa stanowiska i zakres obowiązków, których zmiany oczekujesz.'
        ),
        heading: 'Proponowane stanowisko'
      },
      {
        field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego wnosisz o zmianę: kwalifikacje, doświadczenie, sytuacja organizacyjna. Konkretne fakty.'),
        heading: 'Uzasadnienie'
      },
      { field: f('dataOd', 'Data zmiany', 'Data, od której zmiana miałaby obowiązywać.', 'date') },
      {
        field: f(
          'wynagrodzenie',
          'Oczekiwania co do wynagrodzenia',
          'Wskaż, czy zmiana ma wpływ na wynagrodzenie i jakie warunki proponujesz.'
        ),
        heading: 'Wynagrodzenie'
      }
    ],
    requests: [
      'zmiana stanowiska na wskazane wyżej od wskazanej daty',
      'określenie nowego zakresu obowiązków i warunków wynagrodzenia',
      'podpisanie aneksu do umowy o pracę'
    ],
    note:
      'Pracodawca nie ma obowiązku uwzględnić wniosku o zmianę stanowiska — zmiana wymaga porozumienia stron (art. 11 Kodeksu pracy). Inaczej jest przy czasowym powierzeniu innej pracy, które pracodawca może nakazać w granicach art. 42 § 4 Kodeksu pracy. ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— BHP i wyposażenie ———
  buildTemplate({
    id: 'praca6-wniosek-szkolenie-bhp',
    category: 'Praca',
    title: 'Wniosek o szkolenie w dziedzinie bezpieczeństwa i higieny pracy',
    description:
      'Wniosek pracownika o przeprowadzenie szkolenia BHP przed dopuszczeniem do pracy lub szkolenia okresowego. Szkolenie odbywa się w czasie pracy i na koszt pracodawcy (art. 237[3] § 3 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('94'), kp('207'), kp('237')],
    authority: 'Pracodawca',
    deadline:
      'Brak ustawowego terminu na złożenie wniosku. Szkolenie przed dopuszczeniem do pracy jest obowiązkowe, a szkolenie okresowe — powtarzane; sprawdź terminy w art. 237[3] § 2 Kodeksu pracy.',
    risk: 'standard',
    attachments: [
      'Kopia umowy o pracę lub zakres obowiązków',
      'Dotychczasowe zaświadczenia o szkoleniach BHP',
      'Opis stanowiska i występujących zagrożeń',
      'Potwierdzenie złożenia wniosku'
    ],
    checklist: [
      'Wskaż, czy chodzi o szkolenie przed dopuszczeniem do pracy, czy o szkolenie okresowe (art. 237[3] § 2 Kodeksu pracy).',
      'Opisz stanowisko oraz czynniki szkodliwe lub uciążliwe występujące na stanowisku.',
      'Sprawdź, czy pracodawca zapewnił szkolenie w czasie pracy i na swój koszt (art. 237[3] § 3 Kodeksu pracy).',
      'Ustal, czy należysz do pracowników administracyjno-biurowych objętych wyjątkiem z art. 237[3] § 2[2] Kodeksu pracy.',
      'Zachowaj potwierdzenie złożenia wniosku i dokumentację ukończonych szkoleń.',
      SEND
    ],
    heading: 'WNIOSEK O SZKOLENIE W DZIEDZINIE BEZPIECZEŃSTWA I HIGIENY PRACY',
    intro:
      'Na podstawie art. 237[3] § 2 i § 3 w związku z art. 94 pkt 4 i art. 207 Kodeksu pracy wnoszę o przeprowadzenie szkolenia w dziedzinie bezpieczeństwa i higieny pracy.',
    sections: [
      {
        field: f(
          'rodzajSzkolenia',
          'Rodzaj szkolenia',
          'Wybierz szkolenie, którego dotyczy wniosek.',
          'select',
          ['szkolenie wstępne (instruktaż ogólny i stanowiskowy)', 'szkolenie okresowe']
        )
      },
      {
        field: f('stanowisko', 'Stanowisko pracy', 'Stanowisko zgodne z umową o pracę i krótki opis wykonywanych prac.', 'text')
      },
      {
        field: f(
          'zagrozenia',
          'Zagrożenia na stanowisku',
          'Opisz czynniki szkodliwe, uciążliwe lub niebezpieczne oraz sytuacje, w których występują.'
        ),
        heading: 'Zagrożenia'
      },
      {
        field: f(
          'dotychczasoweSzkolenia',
          'Dotychczasowe szkolenia',
          'Kiedy odbyłeś ostatnie szkolenie BHP i jaki miało zakres. Jeżeli nie odbyłeś żadnego — napisz to.'
        ),
        heading: 'Dotychczasowe szkolenia'
      },
      {
        field: f('termin', 'Proponowany termin', 'Wskaż termin lub okres, w którym szkolenie powinno się odbyć.', 'text')
      }
    ],
    requests: [
      'przeprowadzenie szkolenia w dziedzinie bezpieczeństwa i higieny pracy wskazanego wyżej',
      'przeprowadzenie szkolenia w czasie pracy i na koszt pracodawcy',
      'wydanie zaświadczenia o ukończeniu szkolenia'
    ],
    note:
      'Pracodawca nie może dopuścić do pracy osoby bez dostatecznej znajomości przepisów i zasad bezpieczeństwa i higieny pracy (art. 237[3] § 1 Kodeksu pracy). Szkolenie jest bezpłatne i odbywa się w czasie pracy (art. 237[3] § 3 Kodeksu pracy). ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'praca6-wniosek-odziez-robocza',
    category: 'Praca',
    title: 'Wniosek o wydanie odzieży i obuwia roboczego',
    description:
      'Wniosek pracownika, którego odzież własna może ulec zniszczeniu lub znacznemu zabrudzeniu albo którego stanowisko wymaga odzieży roboczej. Pracodawca dostarcza ją nieodpłatnie (art. 237[7] § 1 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('94'), kp('104'), kp('237')],
    authority: 'Pracodawca',
    deadline:
      'Brak ustawowego terminu na złożenie wniosku. Pracodawca ustala rodzaje odzieży i przewidywane okresy użytkowania — sprawdź regulamin pracy i art. 237[8] § 1 Kodeksu pracy.',
    risk: 'standard',
    attachments: [
      'Opis stanowiska i wykonywanych prac',
      'Regulamin pracy lub wykaz odzieży roboczej',
      'Dowody zużycia lub zniszczenia odzieży własnej',
      'Potwierdzenie złożenia wniosku'
    ],
    checklist: [
      'Wskaż, dlaczego odzież własna ulega zniszczeniu lub zabrudzeniu albo dlaczego wymagania technologiczne lub sanitarne wymagają odzieży roboczej (art. 237[7] § 1 Kodeksu pracy).',
      'Sprawdź, czy pracodawca ustalił rodzaje odzieży i okresy użytkowania (art. 237[8] § 1 Kodeksu pracy).',
      'Ustal, czy używasz własnej odzieży za zgodą pracodawcy — wtedy przysługuje ekwiwalent (art. 237[7] § 4 Kodeksu pracy).',
      'Wskaż, czy pracodawca zapewnia pranie, konserwację i naprawę odzieży (art. 237[9] § 2 Kodeksu pracy).',
      'Zachowaj potwierdzenie złożenia wniosku.',
      SEND
    ],
    heading: 'WNIOSEK O WYDANIE ODZIEŻY I OBUWIA ROBOCZEGO',
    intro:
      'Na podstawie art. 237[7] § 1 i art. 237[8] Kodeksu pracy wnoszę o nieodpłatne wydanie odzieży i obuwia roboczego odpowiedniego do wykonywanej pracy.',
    sections: [
      {
        field: f('stanowisko', 'Stanowisko pracy', 'Stanowisko zgodne z umową o pracę i krótki opis wykonywanych prac.', 'text')
      },
      {
        field: f(
          'rodzajOdziezy',
          'Potrzebna odzież i obuwie',
          'Wskaż rodzaj odzieży i obuwia, rozmiar oraz przewidywany okres użytkowania.'
        ),
        heading: 'Zakres wniosku'
      },
      {
        field: f(
          'uzasadnienie',
          'Uzasadnienie',
          'Opisz, jak praca niszczy lub brudzi odzież albo jakie wymagania technologiczne lub sanitarne wymagają odzieży roboczej.'
        ),
        heading: 'Uzasadnienie'
      },
      {
        field: f(
          'dotychczasoweWyposazenie',
          'Dotychczasowe wyposażenie',
          'Co pracodawca wydał dotychczas i kiedy. Jeżeli nic nie wydano — napisz to.'
        ),
        heading: 'Dotychczasowe wyposażenie'
      },
      {
        field: f(
          'ekwiwalent',
          'Własna odzież i ekwiwalent',
          'Czy używasz własnej odzieży za zgodą pracodawcy i czy otrzymujesz z tego tytułu ekwiwalent.'
        ),
        heading: 'Ekwiwalent'
      }
    ],
    requests: [
      'nieodpłatne wydanie odzieży i obuwia roboczego wskazanych wyżej',
      'zapewnienie prania, konserwacji i naprawy odzieży roboczej',
      'wypłata ekwiwalentu, jeżeli używam własnej odzieży za zgodą pracodawcy'
    ],
    note:
      'Odzież i obuwie robocze stanowią własność pracodawcy (art. 237[8] § 2 Kodeksu pracy). Pracodawca nie może dopuścić do pracy bez przewidzianych środków ochrony indywidualnej oraz odzieży i obuwia roboczego (art. 237[9] § 1 Kodeksu pracy). ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Należności i kwalifikacje ———
  buildTemplate({
    id: 'praca6-wniosek-koszty-podrozy',
    category: 'Praca',
    title: 'Wniosek o zwrot kosztów podróży służbowej',
    description:
      'Wniosek pracownika o wypłatę należności za podróż służbową: diet, kosztów przejazdów, noclegów i innych wydatków. Należności przysługują za zadanie służbowe poza miejscowością siedziby pracodawcy lub stałym miejscem pracy (art. 77[5] § 1 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('77'), kp('80'), kp('85'), kp('291')],
    authority: 'Pracodawca',
    deadline:
      'Brak ustawowego terminu na złożenie wniosku. Roszczenie o zwrot należności przedawnia się z upływem 3 lat (art. 291 § 1 Kodeksu pracy) — sprawdź też termin rozliczenia przyjęty w regulaminie wynagradzania.',
    risk: 'elevated',
    attachments: [
      'Polecenie wyjazdu służbowego',
      'Bilety, faktury i rachunki za przejazd oraz nocleg',
      'Rozliczenie kosztów podróży',
      'Potwierdzenie odbycia podróży',
      'Potwierdzenie złożenia wniosku'
    ],
    checklist: [
      'Wskaż miejsce docelowe, daty i cel podróży oraz kto wydał polecenie (art. 77[5] § 1 Kodeksu pracy).',
      'Sprawdź, czy podróż odbywała się poza miejscowością siedziby pracodawcy lub stałym miejscem pracy.',
      'Zbierz dokumenty potwierdzające wydatki: bilety, faktury, rachunki.',
      'Ustal, jakie stawki i warunki rozliczenia obowiązują u pracodawcy (art. 77[5] § 3 Kodeksu pracy).',
      'Sprawdź, czy pracodawca nie wypłacił już części należności.',
      SEND
    ],
    heading: 'WNIOSEK O ZWROT KOSZTÓW PODRÓŻY SŁUŻBOWEJ',
    intro:
      'Na podstawie art. 77[5] § 1 i § 3 Kodeksu pracy wnoszę o zwrot kosztów podróży służbowej odbytej na polecenie pracodawcy.',
    sections: [
      {
        field: f('polecenie', 'Polecenie wyjazdu', 'Kto wydał polecenie, kiedy i w jakiej formie. Załącz dokument, jeżeli istnieje.', 'text')
      },
      {
        field: f('celPodrozy', 'Cel i miejsce podróży', 'Dokąd i w jakim celu odbyłeś podróż oraz jakie zadanie służbowe wykonałeś.'),
        heading: 'Cel i miejsce'
      },
      { field: f('okresPodrozy', 'Okres podróży', 'Data wyjazdu i powrotu. Jeżeli podróż trwała kilka dni — podaj zakres.', 'text') },
      {
        field: f(
          'koszty',
          'Zestawienie kosztów',
          'Wymień poszczególne wydatki i dokumenty, które je potwierdzają. Nie wpisuj kwot z pamięci.'
        ),
        heading: 'Koszty'
      },
      {
        field: f(
          'wyplata',
          'Dotychczasowa wypłata',
          'Jaką część należności pracodawca już wypłacił i kiedy. Jeżeli nie wypłacił nic — napisz to.'
        ),
        heading: 'Dotychczasowa wypłata'
      },
      {
        field: f('dowody', 'Dowody', 'Bilety, faktury, rachunki, korespondencja — wskaż, co każdy dowód ma wykazać.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'zwrot kosztów podróży służbowej w wysokości wynikającej z przedstawionych dokumentów',
      'wypłatę odsetek ustawowych za opóźnienie od dnia wymagalności do dnia zapłaty',
      'potwierdzenie rozliczenia podróży służbowej'
    ],
    note:
      'Wysokość diet i warunki zwrotu kosztów określa rozporządzenie wydane na podstawie art. 77[5] § 2 Kodeksu pracy, a u pracodawcy nieobjętego tym przepisem — układ zbiorowy, regulamin wynagradzania lub umowa o pracę (art. 77[5] § 3 Kodeksu pracy). Postanowienia te nie mogą ustalać diety niższej niż dieta ustawowa (art. 77[5] § 4 Kodeksu pracy). ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'praca6-wniosek-urlop-szkoleniowy',
    category: 'Praca',
    title: 'Wniosek o urlop szkoleniowy',
    description:
      'Wniosek pracownika podnoszącego kwalifikacje zawodowe o urlop szkoleniowy. Wymiar zależy od rodzaju egzaminu, a za czas urlopu pracownik zachowuje prawo do wynagrodzenia (art. 103[1] i art. 103[2] Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('94'), kp('103')],
    authority: 'Pracodawca',
    deadline:
      'Brak ustawowego terminu na złożenie wniosku, ale urlop trzeba zaplanować przed egzaminem — sprawdź wymiar w art. 103[2] § 1 Kodeksu pracy i złóż wniosek z wyprzedzeniem.',
    risk: 'standard',
    attachments: [
      'Zaświadczenie o przyjęciu na naukę lub szkolenie',
      'Zawiadomienie o terminie egzaminu',
      'Zgoda pracodawcy na podnoszenie kwalifikacji, jeżeli była wymagana',
      'Potwierdzenie złożenia wniosku'
    ],
    checklist: [
      'Wskaż, jaki egzamin zdajesz: eksternistyczny, maturalny, zawodowy, potwierdzający kwalifikacje w zawodzie albo dyplomowy (art. 103[2] § 1 Kodeksu pracy).',
      'Ustal przysługujący wymiar: 6 dni albo 21 dni w ostatnim roku studiów (art. 103[2] § 1 Kodeksu pracy).',
      'Sprawdź, czy urlop przypada w dni, które są dla Ciebie dniami pracy (art. 103[2] § 2 Kodeksu pracy).',
      'Wskaż, czy podnosisz kwalifikacje z inicjatywy pracodawcy, czy za jego zgodą (art. 103[1] § 1 Kodeksu pracy).',
      'Zachowaj potwierdzenie złożenia wniosku.',
      SEND
    ],
    heading: 'WNIOSEK O URLOP SZKOLENIOWY',
    intro:
      'Na podstawie art. 103[1] § 2 pkt 1 i art. 103[2] § 1 Kodeksu pracy wnoszę o udzielenie urlopu szkoleniowego w związku z podnoszeniem kwalifikacji zawodowych.',
    sections: [
      {
        field: f(
          'cel',
          'Cel szkolenia lub egzaminu',
          'Opisz naukę, szkolenie albo egzamin, do którego się przygotowujesz, oraz ich termin.'
        ),
        heading: 'Cel'
      },
      {
        field: f(
          'podstawa',
          'Podstawa podnoszenia kwalifikacji',
          'Wybierz, czy podnoszenie kwalifikacji odbywa się z inicjatywy pracodawcy, czy za jego zgodą.',
          'select',
          ['inicjatywa pracodawcy', 'zgoda pracodawcy']
        )
      },
      {
        field: f('wymiar', 'Wymiar urlopu', 'Podaj liczbę dni i wskaż przepis, z którego wynika wymiar.', 'text')
      },
      {
        field: f('termin', 'Termin urlopu', 'Podaj daty od–do. Wskaż, że przypadają w dni pracy zgodnie z Twoim rozkładem.', 'text')
      },
      { field: f('egzamin', 'Termin egzaminu', 'Data egzaminu, do którego się przygotowujesz.', 'date') }
    ],
    requests: [
      'udzielenie urlopu szkoleniowego w wymiarze i terminie wskazanych wyżej',
      'zachowanie prawa do wynagrodzenia za czas urlopu szkoleniowego',
      'zwolnienie z całości lub części dnia pracy na czas dojazdu i trwania obowiązkowych zajęć'
    ],
    note:
      'Urlop szkoleniowy przysługuje pracownikowi podnoszącemu kwalifikacje z inicjatywy pracodawcy albo za jego zgodą (art. 103[1] § 1 Kodeksu pracy). Za czas urlopu oraz zwolnienia z części dnia pracy pracownik zachowuje prawo do wynagrodzenia (art. 103[1] § 3 Kodeksu pracy). ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'praca6-wniosek-potwierdzenie-warunkow',
    category: 'Praca',
    title: 'Wniosek o potwierdzenie warunków umowy o pracę na piśmie',
    description:
      'Wniosek pracownika, z którym nie zawarto umowy o pracę na piśmie albo który nie otrzymał informacji o warunkach zatrudnienia. Pracodawca potwierdza ustalenia na piśmie przed dopuszczeniem do pracy (art. 29 § 2 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('29'), kp('94')],
    authority: 'Pracodawca',
    deadline:
      'Brak ustawowego terminu na złożenie wniosku. Pracodawca powinien potwierdzić warunki przed dopuszczeniem do pracy (art. 29 § 2 Kodeksu pracy), a informacje z art. 29 § 3 przekazać w ciągu 7 dni — sprawdź ten termin.',
    risk: 'standard',
    attachments: [
      'Dotychczasowa korespondencja z pracodawcą',
      'Dokumenty potwierdzające rozpoczęcie pracy',
      'Opis uzgodnionych warunków',
      'Potwierdzenie złożenia wniosku'
    ],
    checklist: [
      'Wskaż datę rozpoczęcia pracy i ustalenia, które strony przyjęły.',
      'Wymień warunki, których potwierdzenia oczekujesz: rodzaj pracy, miejsce pracy, wynagrodzenie i jego składniki oraz wymiar czasu pracy (art. 29 § 1 Kodeksu pracy).',
      'Sprawdź, czy otrzymałeś informacje z art. 29 § 3 Kodeksu pracy w ciągu 7 dni od dopuszczenia do pracy.',
      'Wskaż, czy umowa została zawarta ustnie, czy tylko nie wydano Ci jej egzemplarza.',
      'Zachowaj potwierdzenie złożenia wniosku.',
      SEND
    ],
    heading: 'WNIOSEK O POTWIERDZENIE WARUNKÓW UMOWY O PRACĘ NA PIŚMIE',
    intro:
      'Na podstawie art. 29 § 2 i § 3 Kodeksu pracy wnoszę o potwierdzenie na piśmie ustaleń dotyczących mojej umowy o pracę i warunków zatrudnienia.',
    sections: [
      { field: f('dataRozpoczecia', 'Data rozpoczęcia pracy', 'Data, w której faktycznie rozpocząłeś pracę.', 'date') },
      {
        field: f(
          'formaUmowy',
          'Forma zawarcia umowy',
          'Wybierz stan, który odpowiada Twojej sytuacji.',
          'select',
          ['umowa ustna', 'umowa pisemna, ale nie otrzymałem egzemplarza', 'brak jakiejkolwiek umowy']
        )
      },
      {
        field: f(
          'warunki',
          'Warunki do potwierdzenia',
          'Wymień uzgodnione warunki: rodzaj pracy, miejsce pracy, wynagrodzenie i składniki, wymiar czasu pracy, dzień rozpoczęcia.'
        ),
        heading: 'Warunki'
      },
      {
        field: f(
          'otrzymaneInformacje',
          'Otrzymane informacje',
          'Jakie dokumenty lub informacje o warunkach zatrudnienia otrzymałeś dotychczas i kiedy.'
        ),
        heading: 'Otrzymane informacje'
      },
      {
        field: f('dowody', 'Dowody', 'Korespondencja, świadkowie, dokumenty płacowe — wskaż, co każdy dowód ma wykazać.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'potwierdzenie na piśmie ustaleń dotyczących mojej umowy o pracę',
      'wydanie egzemplarza umowy o pracę albo pisemnego potwierdzenia jej warunków',
      'przekazanie informacji o warunkach zatrudnienia, o których mowa w art. 29 § 3 Kodeksu pracy'
    ],
    note:
      'Umowę o pracę zawiera się na piśmie (art. 29 § 2 Kodeksu pracy). Brak pisemnego potwierdzenia utrudnia dowodzenie warunków zatrudnienia, dlatego zachowaj korespondencję, listy płac i dane świadków. ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  })
];
