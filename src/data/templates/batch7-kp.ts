import type { LetterTemplate } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 7 (sesja 7, 2026-12-05): Kodeks pracy — kary porządkowe, przestój,
 * czas pracy i praca zdalna oraz urlopy związane z rodzicielstwem.
 *
 * Zasady partii:
 * - podstawą są wyłącznie artykuły obecne w public/corpus/acts/kp.json;
 * - korpus scala artykuły z indeksem górnym z artykułem bazowym, dlatego
 *   w `legalBasis` podajemy numer bazowy (np. „67”, „92”, „101”, „112”, „182”, „188”),
 *   a w treści pisma — numer w nawiasie (np. „art. 67[19]”), zgodnie z redakcją korpusu;
 * - nie podajemy kwot pieniężnych; wysokość roszczenia i stawki ustala składający;
 * - wzory nie zastępują porady prawnej i nie przesądzają wyniku sprawy.
 */

const BATCH = '2026-12-05-s7';
const KP = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1245/text.pdf?type=T';
const KP_LABEL = 'Kodeks pracy — tekst jednolity Dz.U. 2026 poz. 1245 (API Sejmu)';

const kp = (article: string) => ({ actSlug: 'kp', actShort: 'Kodeks pracy', article });
const SEND =
  'Wyślij listem poleconym za potwierdzeniem odbioru albo złóż osobiście za potwierdzeniem; zachowaj kopię. ePapug niczego nie wysyła.';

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

export const BATCH7_KP: LetterTemplate[] = [
  // ——— Kary porządkowe ———
  buildTemplate({
    id: 'praca7-sprzeciw-kara-porzadkowa',
    category: 'Praca',
    title: 'Sprzeciw od kary porządkowej',
    description:
      'Sprzeciw pracownika od kary upomnienia, nagany albo kary pieniężnej zastosowanej z naruszeniem przepisów. Sprzeciw wnosi się w ciągu 7 dni od zawiadomienia o ukaraniu (art. 112 § 1 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('108'), kp('109'), kp('110'), kp('111'), kp('112'), kp('113')],
    authority: 'Pracodawca — kierownik zakładu pracy lub osoba upoważniona do stosowania kar porządkowych.',
    deadline:
      '7 dni od dnia zawiadomienia o ukaraniu (art. 112 § 1 Kodeksu pracy). Jeżeli pracodawca nie odrzuci sprzeciwu w ciągu 14 dni od jego wniesienia, sprzeciw uważa się za uwzględniony (art. 112 § 1 Kodeksu pracy) — sprawdź daty doręczeń.',
    risk: 'elevated',
    attachments: [
      'Kopia zawiadomienia o ukaraniu',
      'Dowód doręczenia zawiadomienia',
      'Dokumenty potwierdzające naruszenie przepisów przy ukaraniu',
      'Ewentualne stanowisko reprezentującej pracownika organizacji związkowej',
      'Potwierdzenie złożenia sprzeciwu'
    ],
    checklist: [
      'Sprawdź datę doręczenia zawiadomienia o ukaraniu i policz 7 dni (art. 112 § 1 Kodeksu pracy).',
      'Wskaż, jaki przepis naruszono: brak wysłuchania (art. 109 § 2), przekroczenie terminu (art. 109 § 1) albo błędny opis naruszenia (art. 110 Kodeksu pracy).',
      'Opisz fakty i dowody do każdego zarzutu — bez ogólnych ocen.',
      'Pamiętaj, że nieodrzucenie sprzeciwu w ciągu 14 dni oznacza jego uwzględnienie (art. 112 § 1 Kodeksu pracy).',
      'Zachowaj kopię sprzeciwu i potwierdzenie jego złożenia.'
    ],
    heading: 'SPRZECIW OD KARY PORZĄDKOWEJ',
    intro:
      'Na podstawie art. 112 § 1 Kodeksu pracy wnoszę sprzeciw od zastosowanej wobec mnie kary porządkowej, wskazując, że jej zastosowanie nastąpiło z naruszeniem przepisów prawa.',
    sections: [
      {
        field: f('dataZawiadomienia', 'Data zawiadomienia o ukaraniu', 'Data wskazana w zawiadomieniu. Od niej liczy się 7 dni na sprzeciw.', 'date')
      },
      {
        field: f(
          'rodzajKary',
          'Rodzaj kary',
          'Wybierz karę wskazaną w zawiadomieniu.',
          'select',
          ['upomnienie', 'nagana', 'kara pieniężna']
        )
      },
      {
        field: f(
          'naruszenie',
          'Naruszenie przepisów',
          'Wskaż konkretnie, dlaczego ukaranie było niezgodne z prawem: brak wysłuchania, przekroczony termin, brak wskazania naruszenia albo inna wada.'
        ),
        heading: 'Zarzuty'
      },
      {
        field: f(
          'okolicznosci',
          'Okoliczności zdarzenia',
          'Opisz, czego dotyczyło naruszenie obowiązków pracowniczych i w jakich okolicznościach doszło do zdarzenia.'
        ),
        heading: 'Okoliczności'
      },
      {
        field: f('dowody', 'Dowody', 'Dokumenty, świadkowie, korespondencja — wskaż, co każdy dowód ma wykazać.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'uchylenie zastosowanej wobec mnie kary porządkowej',
      'przeprowadzenie postępowania wyjaśniającego i rozpatrzenie stanowiska organizacji związkowej',
      'zwrot równowartości kary pieniężnej, jeżeli została nałożona (art. 112 § 3 Kodeksu pracy)',
      'potwierdzenie na piśmie rozstrzygnięcia sprzeciwu'
    ],
    note:
      'Sprzeciw składa się do pracodawcy, a nie do sądu. Jeżeli pracodawca odrzuci sprzeciw, w ciągu 14 dni od zawiadomienia o odrzuceniu można wystąpić do sądu pracy o uchylenie kary (art. 112 § 2 Kodeksu pracy). ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'praca7-pozew-uchylenie-kary',
    category: 'Praca',
    title: 'Pozew o uchylenie kary porządkowej',
    description:
      'Pozew pracownika o uchylenie kary porządkowej po odrzuceniu sprzeciwu przez pracodawcę. Pozew wnosi się w ciągu 14 dni od zawiadomienia o odrzuceniu sprzeciwu (art. 112 § 2 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('108'), kp('110'), kp('112'), kp('113')],
    authority: 'Sąd rejonowy — sąd pracy właściwy ze względu na miejsce pracy.',
    deadline:
      '14 dni od dnia zawiadomienia o odrzuceniu sprzeciwu (art. 112 § 2 Kodeksu pracy). Sprawdź datę doręczenia zawiadomienia i zachowaj dowód.',
    risk: 'elevated',
    attachments: [
      'Kopia zawiadomienia o ukaraniu',
      'Kopia złożonego sprzeciwu',
      'Zawiadomienie o odrzuceniu sprzeciwu',
      'Dowód doręczenia zawiadomienia o odrzuceniu',
      'Dokumenty potwierdzające zarzuty',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Sprawdź, czy sprzeciw został odrzucony i kiedy doręczono Ci zawiadomienie o odrzuceniu.',
      'Policz 14 dni od zawiadomienia o odrzuceniu sprzeciwu (art. 112 § 2 Kodeksu pracy).',
      'Wskaż wady postępowania przy ukaraniu: brak wysłuchania, przekroczenie terminu, błędny opis naruszenia.',
      'Opisz przebieg sprzeciwu i stanowisko organizacji związkowej, jeżeli było wymagane.',
      'Dołącz dokumenty i odpis pozwu dla pozwanego.'
    ],
    heading: 'POZEW O UCHYLENIE KARY PORZĄDKOWEJ',
    intro:
      'Na podstawie art. 112 § 2 Kodeksu pracy wnoszę o uchylenie zastosowanej wobec mnie kary porządkowej, ponieważ została nałożona z naruszeniem przepisów prawa.',
    sections: [
      { field: f('dataUkarania', 'Data ukarania', 'Data wskazana w zawiadomieniu o ukaraniu.', 'date') },
      {
        field: f(
          'rodzajKary',
          'Rodzaj kary',
          'Wybierz karę wskazaną w zawiadomieniu.',
          'select',
          ['upomnienie', 'nagana', 'kara pieniężna']
        )
      },
      { field: f('dataOdrzucenia', 'Data zawiadomienia o odrzuceniu sprzeciwu', 'Od tej daty liczy się 14 dni na pozew.', 'date') },
      {
        field: f(
          'zarzuty',
          'Zarzuty',
          'Wskaż naruszone przepisy i fakty. Nie ograniczaj się do stwierdzenia, że kara jest niesprawiedliwa.'
        ),
        heading: 'Zarzuty'
      },
      {
        field: f('dowody', 'Dowody', 'Dokumenty, świadkowie, korespondencja — wskaż, co każdy dowód ma wykazać.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'uchylenie zastosowanej wobec mnie kary porządkowej',
      'zwrot równowartości kary pieniężnej, jeżeli została nałożona (art. 112 § 3 Kodeksu pracy)',
      'usunięcie odpisu zawiadomienia o ukaraniu z akt osobowych (art. 113 Kodeksu pracy)',
      'zasądzenie od pozwanego kosztów postępowania według norm przepisanych'
    ],
    note:
      'Pozew dotyczy wyłącznie kary porządkowej, a nie roszczeń o wynagrodzenie lub odszkodowanie. Jeżeli kara pieniężna została już potrącona, w pozwie wskaż żądanie jej zwrotu (art. 112 § 3 Kodeksu pracy). ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Przestój ———
  buildTemplate({
    id: 'praca7-pozew-wynagrodzenie-przestoj',
    category: 'Praca',
    title: 'Pozew o wynagrodzenie za czas przestoju',
    description:
      'Pozew pracownika, który był gotów do pracy, ale doznał przeszkód z przyczyn dotyczących pracodawcy. Za czas niezawinionego przestoju przysługuje wynagrodzenie (art. 81 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('80'), kp('81'), kp('85'), kp('291')],
    authority: 'Sąd rejonowy — sąd pracy właściwy ze względu na miejsce pracy.',
    deadline:
      'Roszczenie o wynagrodzenie przedawnia się z upływem 3 lat od dnia, w którym stało się wymagalne (art. 291 § 1 Kodeksu pracy). Sprawdź, czy najstarsze okresy nie są przedawnione.',
    risk: 'elevated',
    attachments: [
      'Ewidencja czasu pracy lub własne zestawienie dni przestoju',
      'Polecenia, komunikaty lub korespondencja dotycząca przestoju',
      'Listy płac i dowody wypłat',
      'Własne wyliczenie wynagrodzenia za czas przestoju',
      'Dane świadków',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Ustal okres przestoju i wskaż, że był gotów do wykonywania pracy (art. 81 § 1 Kodeksu pracy).',
      'Opisz przyczynę przestoju i wykaż, że dotyczyła pracodawcy, a nie Ciebie (art. 81 § 2 Kodeksu pracy).',
      'Sprawdź, czy pracodawca powierzył Ci na czas przestoju inną pracę i jakie wynagrodzenie za nią wypłacił (art. 81 § 3 Kodeksu pracy).',
      'Przygotuj wyliczenie na podstawie dokumentów płacowych, a nie z pamięci.',
      'Sprawdź przedawnienie roszczenia (art. 291 § 1 Kodeksu pracy).',
      SEND
    ],
    heading: 'POZEW O WYNAGRODZENIE ZA CZAS PRZESTOJU',
    intro:
      'Na podstawie art. 81 § 1 i § 2 w związku z art. 80 i art. 85 Kodeksu pracy wnoszę o zasądzenie wynagrodzenia za czas przestoju, w którym byłem gotów do pracy, a przeszkody wynikały z przyczyn dotyczących pracodawcy.',
    sections: [
      { field: f('okresPrzestoju', 'Okres przestoju', 'Podaj daty lub miesiące objęte przestojem.', 'text') },
      {
        field: f(
          'przyczynaPrzestoju',
          'Przyczyna przestoju',
          'Opisz, co uniemożliwiało pracę: brak zleceń, awaria, decyzja pracodawcy. Wskaż dokumenty lub świadków.'
        ),
        heading: 'Przyczyna'
      },
      {
        field: f(
          'gotowoscPracy',
          'Gotowość do pracy',
          'Wskaż, że stawiłeś się do pracy i byłeś gotów ją wykonywać. Opisz, co polecił Ci pracodawca.'
        ),
        heading: 'Gotowość do pracy'
      },
      {
        field: f('stawka', 'Podstawa wynagrodzenia', 'Wskaż stawkę godzinową lub miesięczną oraz składniki wynagrodzenia przyjęte do wyliczenia.', 'text')
      },
      {
        field: f(
          'wyliczenie',
          'Wyliczenie roszczenia',
          'Wskaż sposób obliczenia wynagrodzenia za poszczególne dni lub miesiące. Nie przepisuj kwot z pamięci.'
        ),
        heading: 'Wyliczenie'
      },
      {
        field: f('dowody', 'Dowody', 'Grafiki, polecenia, korespondencja, świadkowie — wskaż, co każdy dowód ma wykazać.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'zasądzenie od pozwanego wynagrodzenia za czas przestoju za okres wskazany wyżej',
      'zasądzenie odsetek ustawowych za opóźnienie od dnia wymagalności do dnia zapłaty',
      'przeprowadzenie dowodów wskazanych w pozwie',
      'zasądzenie od pozwanego kosztów postępowania według norm przepisanych'
    ],
    note:
      'Przestój musi być niezawiniony przez pracownika (art. 81 § 2 Kodeksu pracy). Jeżeli pracodawca powierzył inną pracę, wynagrodzenie za jej wykonanie nie może być niższe od wynagrodzenia za pracę dotychczasową (art. 81 § 3 Kodeksu pracy). ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Zwolnienie na poszukiwanie pracy ———
  buildTemplate({
    id: 'praca7-wniosek-zwolnienie-poszukiwanie-pracy',
    category: 'Praca',
    title: 'Wniosek o zwolnienie na poszukiwanie pracy',
    description:
      'Wniosek pracownika w okresie wypowiedzenia o udzielenie zwolnienia na poszukiwanie pracy z zachowaniem prawa do wynagrodzenia. Wymiar wynosi 2 albo 3 dni robocze w zależności od długości wypowiedzenia (art. 37 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('37')],
    authority: 'Pracodawca',
    deadline:
      'Zwolnienie przysługuje w okresie co najmniej dwutygodniowego wypowiedzenia: 2 dni robocze przy wypowiedzeniu dwutygodniowym lub jednomiesięcznym, 3 dni robocze przy trzymiesięcznym (art. 37 § 2 Kodeksu pracy). Sprawdź wymiar odpowiadający Twojemu wypowiedzeniu.',
    risk: 'standard',
    attachments: [
      'Kopia pisma wypowiadającego umowę',
      'Potwierdzenie złożenia wniosku',
      'Ewentualny harmonogram dni wolnych'
    ],
    checklist: [
      'Sprawdź, czy wypowiedzenie zostało złożone przez pracodawcę i jaki ma okres (art. 37 § 1 Kodeksu pracy).',
      'Ustal wymiar zwolnienia: 2 albo 3 dni robocze (art. 37 § 2 Kodeksu pracy).',
      'Wskaż dni, w których chcesz skorzystać ze zwolnienia.',
      'Pamiętaj, że za czas zwolnienia zachowujesz prawo do wynagrodzenia (art. 37 § 1 Kodeksu pracy).',
      'Złóż wniosek w formie przyjętej u pracodawcy i zachowaj potwierdzenie.'
    ],
    heading: 'WNIOSEK O ZWOLNIENIE NA POSZUKIWANIE PRACY',
    intro:
      'Na podstawie art. 37 § 1 Kodeksu pracy wnoszę o udzielenie zwolnienia na poszukiwanie pracy w okresie wypowiedzenia, z zachowaniem prawa do wynagrodzenia.',
    sections: [
      { field: f('dataWypowiedzenia', 'Data wypowiedzenia', 'Data wskazana w piśmie pracodawcy.', 'date') },
      { field: f('okresWypowiedzenia', 'Okres wypowiedzenia', 'np. dwa tygodnie, jeden miesiąc, trzy miesiące.', 'text') },
      {
        field: f(
          'wymiarZwolnienia',
          'Wymiar zwolnienia',
          'Wybierz wymiar odpowiadający okresowi wypowiedzenia.',
          'select',
          ['2 dni robocze', '3 dni robocze']
        )
      },
      {
        field: f('proponowaneDni', 'Proponowane dni', 'Wskaż daty, w których chcesz skorzystać ze zwolnienia.', 'text')
      },
      {
        field: f(
          'sposobWykorzystania',
          'Sposób wykorzystania',
          'Krótko opisz, jak planujesz wykorzystać czas na poszukiwanie pracy. Nie podawaj zbędnych danych.'
        ),
        heading: 'Sposób wykorzystania'
      }
    ],
    requests: [
      'udzielenie zwolnienia na poszukiwanie pracy w wymiarze i terminie wskazanych wyżej',
      'zachowanie prawa do wynagrodzenia za czas zwolnienia',
      'potwierdzenie udzielenia zwolnienia'
    ],
    note:
      'Zwolnienie przysługuje tylko w okresie wypowiedzenia dokonanego przez pracodawcę i tylko przy wypowiedzeniu co najmniej dwutygodniowym (art. 37 § 1 Kodeksu pracy). Nie jest to dodatkowy urlop wypoczynkowy. ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Urlopy związane z rodzicielstwem ———
  buildTemplate({
    id: 'praca7-wniosek-urlop-macierzynski',
    category: 'Praca',
    title: 'Wniosek o udzielenie urlopu macierzyńskiego',
    description:
      'Wniosek pracownicy o udzielenie urlopu macierzyńskiego w wymiarze zależnym od liczby dzieci urodzonych przy jednym porodzie. Urlop jest udzielany na wniosek, a jego wymiar określa art. 180 Kodeksu pracy.',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('180')],
    authority: 'Pracodawca',
    deadline:
      'Urlop macierzyński jest udzielany na wniosek; jego wymiar zależy od liczby dzieci urodzonych przy jednym porodzie (art. 180 § 1 Kodeksu pracy). Sprawdź termin i dokumenty wymagane przepisami wydanymi na podstawie art. 186[8a] Kodeksu pracy.',
    risk: 'standard',
    attachments: [
      'Odpis aktu urodzenia dziecka',
      'Zaświadczenie lekarskie o przewidywanej dacie porodu, jeżeli urlop ma rozpocząć się przed porodem',
      'Dokumenty wymagane przepisami wydanymi na podstawie art. 186[8a] Kodeksu pracy — sprawdź aktualny wykaz',
      'Potwierdzenie złożenia wniosku'
    ],
    checklist: [
      'Ustal wymiar urlopu odpowiadający liczbie dzieci urodzonych przy jednym porodzie (art. 180 § 1 Kodeksu pracy).',
      'Sprawdź, ile tygodni urlopu chcesz wykorzystać przed przewidywaną datą porodu — nie więcej niż 6 tygodni (art. 180 § 2 Kodeksu pracy).',
      'Wskaż datę rozpoczęcia i zakończenia urlopu.',
      'Dołącz dokumenty wymagane przepisami wydanymi na podstawie art. 186[8a] Kodeksu pracy.',
      'Zachowaj potwierdzenie złożenia wniosku.'
    ],
    heading: 'WNIOSEK O UDZIELENIE URLOPU MACIERZYŃSKIEGO',
    intro:
      'Na podstawie art. 180 § 1 Kodeksu pracy wnoszę o udzielenie urlopu macierzyńskiego w wymiarze i terminie wskazanych niżej.',
    sections: [
      { field: f('dataPorodu', 'Przewidywana data porodu', 'Data wskazana przez lekarza albo data faktycznego porodu.', 'date') },
      {
        field: f(
          'wymiarUrlopu',
          'Wymiar urlopu',
          'Podaj wymiar w tygodniach, zgodny z liczbą dzieci urodzonych przy jednym porodzie (art. 180 § 1 Kodeksu pracy).',
          'text'
        )
      },
      {
        field: f(
          'czescPrzedPorodem',
          'Część urlopu przed porodem',
          'Podaj liczbę tygodni, które chcesz wykorzystać przed przewidywaną datą porodu. Jeżeli żadnej — wpisz „0”.',
          'text'
        )
      },
      { field: f('dataOd', 'Urlop od', 'Pierwszy dzień urlopu macierzyńskiego.', 'date') },
      { field: f('dataDo', 'Urlop do', 'Ostatni dzień urlopu macierzyńskiego.', 'date') },
      {
        field: f('dokumenty', 'Załączone dokumenty', 'Wymień dokumenty potwierdzające poród i uprawnienie do urlopu.'),
        heading: 'Dokumenty'
      }
    ],
    requests: [
      'udzielenie urlopu macierzyńskiego w wymiarze i terminie wskazanych wyżej',
      'potwierdzenie wymiaru i termin urlopu',
      'przekazanie informacji o dalszych uprawnieniach związanych z rodzicielstwem'
    ],
    note:
      'Urlop macierzyński jest urlopem obowiązkowym w części przypadającej po porodzie. Pracownica może zrezygnować z pozostałej części po wykorzystaniu co najmniej 14 tygodni, jeżeli spełnia warunki z art. 180 § 4 Kodeksu pracy — sprawdź skutki dla zasiłku. ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'praca7-wniosek-urlop-rodzicielski',
    category: 'Praca',
    title: 'Wniosek o udzielenie urlopu rodzicielskiego',
    description:
      'Wniosek pracownika – rodzica dziecka o udzielenie urlopu rodzicielskiego w celu sprawowania opieki nad dzieckiem. Wniosek składa się nie krócej niż 21 dni przed rozpoczęciem urlopu (art. 182[1d] § 1 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('180'), kp('182')],
    authority: 'Pracodawca',
    deadline:
      'Wniosek składa się nie krócej niż 21 dni przed rozpoczęciem korzystania z urlopu (art. 182[1d] § 1 Kodeksu pracy). Sprawdź wymiar urlopu i dokumenty wymagane przepisami wydanymi na podstawie art. 186[8a] Kodeksu pracy.',
    risk: 'standard',
    attachments: [
      'Odpis aktu urodzenia dziecka',
      'Dokumenty wymagane przepisami wydanymi na podstawie art. 186[8a] Kodeksu pracy — sprawdź aktualny wykaz',
      'Potwierdzenie złożenia wniosku'
    ],
    checklist: [
      'Ustal wymiar urlopu rodzicielskiego odpowiadający liczbie dzieci (art. 182[1a] § 1 Kodeksu pracy).',
      'Pamiętaj, że każdemu z rodziców przysługuje wyłączne prawo do 9 tygodni urlopu (art. 182[1a] § 4 Kodeksu pracy).',
      'Wskaż, czy urlop ma być udzielony jednorazowo, czy w częściach — nie więcej niż 5 części (art. 182[1c] Kodeksu pracy).',
      'Złóż wniosek co najmniej 21 dni przed rozpoczęciem urlopu (art. 182[1d] § 1 Kodeksu pracy).',
      'Dołącz wymagane dokumenty i zachowaj potwierdzenie złożenia.'
    ],
    heading: 'WNIOSEK O UDZIELENIE URLOPU RODZICIELSKIEGO',
    intro:
      'Na podstawie art. 182[1a] § 1 i art. 182[1d] § 1 Kodeksu pracy wnoszę o udzielenie urlopu rodzicielskiego w celu sprawowania opieki nad dzieckiem.',
    sections: [
      { field: f('dziecko', 'Dziecko', 'Imię, nazwisko i data urodzenia dziecka.', 'text') },
      {
        field: f(
          'wymiarUrlopu',
          'Wymiar urlopu',
          'Podaj wymiar w tygodniach, zgodny z liczbą dzieci i przepisem art. 182[1a] § 1 Kodeksu pracy.',
          'text'
        )
      },
      { field: f('dataOd', 'Urlop od', 'Pierwszy dzień urlopu rodzicielskiego.', 'date') },
      { field: f('dataDo', 'Urlop do', 'Ostatni dzień urlopu rodzicielskiego.', 'date') },
      {
        field: f(
          'liczbaCzesci',
          'Liczba części',
          'Podaj, w ilu częściach chcesz wykorzystać urlop. Łącznie nie więcej niż 5 części (art. 182[1c] Kodeksu pracy).',
          'text'
        )
      },
      {
        field: f('dokumenty', 'Załączone dokumenty', 'Wymień dokumenty potwierdzające urodzenie dziecka i uprawnienie do urlopu.'),
        heading: 'Dokumenty'
      }
    ],
    requests: [
      'udzielenie urlopu rodzicielskiego w wymiarze i terminie wskazanych wyżej',
      'potwierdzenie wymiaru i termin urlopu',
      'przekazanie informacji o możliwości łączenia urlopu z pracą w niepełnym wymiarze (art. 182[1e] Kodeksu pracy)'
    ],
    note:
      'Pracodawca jest obowiązany uwzględnić wniosek o urlop rodzicielski (art. 182[1d] § 1 Kodeksu pracy). Urlop może być łączony z pracą w niepełnym wymiarze, a jego wymiar ulega wtedy proporcjonalnemu wydłużeniu (art. 182[1e] i art. 182[1f] Kodeksu pracy) — sprawdź skutki dla zasiłku. ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'praca7-wniosek-urlop-ojcowski',
    category: 'Praca',
    title: 'Wniosek o udzielenie urlopu ojcowskiego',
    description:
      'Wniosek pracownika – ojca dziecka o udzielenie urlopu ojcowskiego w wymiarze do 2 tygodni. Wniosek składa się nie krócej niż 7 dni przed rozpoczęciem urlopu (art. 182[3] § 2 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('182')],
    authority: 'Pracodawca',
    deadline:
      'Wniosek składa się nie krócej niż 7 dni przed rozpoczęciem korzystania z urlopu (art. 182[3] § 2 Kodeksu pracy). Urlop musi zostać wykorzystany do ukończenia przez dziecko 12. miesiąca życia (art. 182[3] § 1 Kodeksu pracy) — sprawdź termin.',
    risk: 'standard',
    attachments: [
      'Odpis aktu urodzenia dziecka',
      'Dokumenty wymagane przepisami wydanymi na podstawie art. 186[8a] Kodeksu pracy — sprawdź aktualny wykaz',
      'Potwierdzenie złożenia wniosku'
    ],
    checklist: [
      'Sprawdź, czy przysługuje Ci urlop ojcowski i do kiedy trzeba go wykorzystać (art. 182[3] § 1 Kodeksu pracy).',
      'Ustal wymiar urlopu — do 2 tygodni (art. 182[3] § 1 Kodeksu pracy).',
      'Wskaż, czy urlop ma być wykorzystany jednorazowo, czy w dwóch częściach, z których żadna nie jest krótsza niż tydzień (art. 182[3] § 1[1] Kodeksu pracy).',
      'Złóż wniosek co najmniej 7 dni przed rozpoczęciem urlopu (art. 182[3] § 2 Kodeksu pracy).',
      'Dołącz wymagane dokumenty i zachowaj potwierdzenie złożenia.'
    ],
    heading: 'WNIOSEK O UDZIELENIE URLOPU OJCOWSKIEGO',
    intro:
      'Na podstawie art. 182[3] § 1 i § 2 Kodeksu pracy wnoszę o udzielenie urlopu ojcowskiego w wymiarze i terminie wskazanych niżej.',
    sections: [
      { field: f('dziecko', 'Dziecko', 'Imię, nazwisko i data urodzenia dziecka.', 'text') },
      { field: f('dataUrodzenia', 'Data urodzenia dziecka', 'Data z aktu urodzenia.', 'date') },
      { field: f('wymiarUrlopu', 'Wymiar urlopu', 'Podaj wymiar w tygodniach — do 2 tygodni (art. 182[3] § 1 Kodeksu pracy).', 'text') },
      { field: f('dataOd', 'Urlop od', 'Pierwszy dzień urlopu ojcowskiego.', 'date') },
      {
        field: f(
          'czescUrlopu',
          'Część urlopu',
          'Wskaż, czy wykorzystujesz urlop jednorazowo, czy w dwóch częściach (art. 182[3] § 1[1] Kodeksu pracy).',
          'text'
        )
      },
      {
        field: f('dokumenty', 'Załączone dokumenty', 'Wymień dokumenty potwierdzające urodzenie dziecka i uprawnienie do urlopu.'),
        heading: 'Dokumenty'
      }
    ],
    requests: [
      'udzielenie urlopu ojcowskiego w wymiarze i terminie wskazanych wyżej',
      'potwierdzenie wymiaru i termin urlopu',
      'przekazanie informacji o dokumentach wymaganych do wypłaty zasiłku'
    ],
    note:
      'Urlop ojcowski jest odrębnym uprawnieniem od urlopu rodzicielskiego i wychowawczego. Pracodawca jest obowiązany uwzględnić wniosek (art. 182[3] § 2 Kodeksu pracy). ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Zakaz konkurencji ———
  buildTemplate({
    id: 'praca7-pozew-odszkodowanie-zakaz-konkurencji',
    category: 'Praca',
    title: 'Pozew o zapłatę odszkodowania z tytułu zakazu konkurencji po ustaniu stosunku pracy',
    description:
      'Pozew pracownika o zapłatę odszkodowania należnego od pracodawcy z tytułu umowy o zakazie konkurencji po ustaniu stosunku pracy. Odszkodowanie nie może być niższe niż 25% wynagrodzenia otrzymanego przed ustaniem stosunku pracy (art. 101[2] § 3 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('101'), kp('291')],
    authority: 'Sąd rejonowy — sąd pracy właściwy ze względu na miejsce pracy.',
    deadline:
      'Roszczenie o odszkodowanie przedawnia się co do zasady z upływem 3 lat (art. 291 § 1 Kodeksu pracy). Sprawdź też postanowienia umowy o zakazie konkurencji i terminy wypłaty w niej przyjęte.',
    risk: 'elevated',
    attachments: [
      'Umowa o zakazie konkurencji po ustaniu stosunku pracy',
      'Dokument potwierdzający ustanie stosunku pracy',
      'Dokumenty potwierdzające wynagrodzenie przed ustaniem stosunku pracy',
      'Własne wyliczenie odszkodowania',
      'Korespondencja z pracodawcą w sprawie wypłaty',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Sprawdź, czy umowa o zakazie konkurencji została zawarta na piśmie (art. 101[3] Kodeksu pracy).',
      'Wskaż okres obowiązywania zakazu i ustaloną w umowie wysokość odszkodowania (art. 101[2] § 1 Kodeksu pracy).',
      'Porównaj ustaloną kwotę z ustawowym minimum 25% wynagrodzenia (art. 101[2] § 3 Kodeksu pracy).',
      'Ustal, czy pracodawca wypłacał odszkodowanie i za jakie okresy. Jeżeli nie — napisz to.',
      'Pamiętaj, że niewywiązywanie się pracodawcy z wypłaty odszkodowania powoduje ustanie zakazu (art. 101[2] § 2 Kodeksu pracy).',
      SEND
    ],
    heading: 'POZEW O ZAPŁATĘ ODSZKODOWANIA Z TYTUŁU ZAKAZU KONKURENCJI',
    intro:
      'Na podstawie art. 101[2] § 1 i § 3 Kodeksu pracy wnoszę o zasądzenie odszkodowania należnego mi od pracodawcy z tytułu obowiązywania zakazu konkurencji po ustaniu stosunku pracy.',
    sections: [
      { field: f('dataUmowy', 'Data umowy o zakazie konkurencji', 'Data zawarcia umowy, o której mowa w art. 101[2] § 1 Kodeksu pracy.', 'date') },
      {
        field: f('okresZakazu', 'Okres obowiązywania zakazu', 'Podaj datę początkową i końcową okresu wskazanego w umowie.', 'text')
      },
      {
        field: f(
          'ustaloneOdszkodowanie',
          'Odszkodowanie ustalone w umowie',
          'Wskaż sposób ustalenia odszkodowania przyjęty w umowie. Nie przepisuj kwot z pamięci.',
          'text'
        )
      },
      {
        field: f(
          'dotychczasoweWyplaty',
          'Dotychczasowe wypłaty',
          'Jakie kwoty i za jakie okresy pracodawca wypłacił. Jeżeli nie wypłacił nic — napisz to.'
        ),
        heading: 'Dotychczasowe wypłaty'
      },
      {
        field: f(
          'wyliczenie',
          'Wyliczenie roszczenia',
          'Wskaż wynagrodzenie przed ustaniem stosunku pracy, okres zakazu i sposób obliczenia odszkodowania.'
        ),
        heading: 'Wyliczenie'
      },
      {
        field: f('dowody', 'Dowody', 'Umowa, dokumenty płacowe, korespondencja, świadkowie — wskaż, co każdy dowód ma wykazać.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'zasądzenie od pozwanego odszkodowania z tytułu zakazu konkurencji za okres wskazany wyżej',
      'zasądzenie odsetek ustawowych za opóźnienie od dnia wymagalności do dnia zapłaty',
      'przeprowadzenie dowodów wskazanych w pozwie',
      'zasądzenie od pozwanego kosztów postępowania według norm przepisanych'
    ],
    note:
      'Odszkodowanie z art. 101[2] § 3 Kodeksu pracy nie może być niższe niż 25% wynagrodzenia otrzymanego przez pracownika przed ustaniem stosunku pracy przez okres odpowiadający okresowi obowiązywania zakazu. W razie sporu o odszkodowaniu orzeka sąd pracy. ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Praca zdalna ———
  buildTemplate({
    id: 'praca7-wniosek-praca-zdalna',
    category: 'Praca',
    title: 'Wniosek o wykonywanie pracy zdalnej',
    description:
      'Wniosek pracownika o uzgodnienie wykonywania pracy zdalnej w całości lub w części. Wniosek może być złożony przy zawieraniu umowy albo w trakcie zatrudnienia (art. 67[19] § 1 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('67')],
    authority: 'Pracodawca',
    deadline:
      'Pracodawca informuje o uwzględnieniu albo przyczynie odmowy wniosku w terminie 7 dni roboczych w przypadkach wskazanych w art. 67[19] § 6 Kodeksu pracy. Sprawdź, czy należysz do grupy, której wniosek pracodawca musi uwzględnić.',
    risk: 'standard',
    attachments: [
      'Wniosek o wykonywanie pracy zdalnej',
      'Opis stanowiska i zakresu obowiązków',
      'Oświadczenie o warunkach lokalowych i technicznych',
      'Dokumenty potwierdzające uprawnienie, jeżeli wniosek opiera się na art. 67[19] § 6 Kodeksu pracy',
      'Potwierdzenie złożenia wniosku'
    ],
    checklist: [
      'Wskaż, czy wniosek dotyczy pracy zdalnej całkowitej czy częściowej (art. 67[18] Kodeksu pracy).',
      'Opisz miejsce wykonywania pracy zdalnej i warunki lokalowe oraz techniczne.',
      'Sprawdź, czy należysz do grup, których wniosek pracodawca musi uwzględnić, chyba że nie jest to możliwe (art. 67[19] § 6 Kodeksu pracy).',
      'Wskaż okres, na jaki chcesz wykonywać pracę zdalną.',
      'Zachowaj potwierdzenie złożenia wniosku i odpowiedź pracodawcy.'
    ],
    heading: 'WNIOSEK O WYKONYWANIE PRACY ZDALNEJ',
    intro:
      'Na podstawie art. 67[19] § 1 Kodeksu pracy wnoszę o uzgodnienie wykonywania pracy zdalnej w wymiarze i miejscu wskazanych niżej.',
    sections: [
      {
        field: f('wymiar', 'Wymiar pracy zdalnej', 'Wskaż, czy chcesz wykonywać pracę zdalną całkowicie czy częściowo, oraz w jakim wymiarze.', 'text')
      },
      {
        field: f('miejsce', 'Miejsce wykonywania pracy', 'Wskaż adres lub opis miejsca wskazanego przez Ciebie i uzgodnionego z pracodawcą.', 'text')
      },
      {
        field: f('okres', 'Okres', 'Podaj datę początkową i końcową albo wskaż, że wniosek dotyczy czasu nieokreślonego.', 'text')
      },
      {
        field: f(
          'uzasadnienie',
          'Uzasadnienie',
          'Wyjaśnij, dlaczego wnosisz o pracę zdalną. Jeżeli powołujesz się na art. 67[19] § 6 Kodeksu pracy, wskaż podstawę.'
        ),
        heading: 'Uzasadnienie'
      },
      {
        field: f(
          'uprawnienie',
          'Podstawa wniosku',
          'Wybierz podstawę, jeżeli wniosek ma charakter obowiązkowy dla pracodawcy.',
          'select',
          ['wniosek zwykły', 'pracownica w ciąży', 'pracownik wychowujący dziecko do 4 lat', 'opiekun osoby z orzeczeniem o niepełnosprawności']
        )
      },
      {
        field: f('dokumenty', 'Załączone dokumenty', 'Wymień dokumenty potwierdzające uprawnienie lub warunki wykonywania pracy zdalnej.'),
        heading: 'Dokumenty'
      }
    ],
    requests: [
      'uzgodnienie wykonywania pracy zdalnej w wymiarze i miejscu wskazanych wyżej',
      'potwierdzenie warunków wykonywania pracy zdalnej, w tym sposobu kontroli i bezpieczeństwa informacji',
      'zapewnienie materiałów i narzędzi pracy albo ustalenie ekwiwalentu lub ryczałtu (art. 67[24] Kodeksu pracy)'
    ],
    note:
      'Praca zdalna wymaga uzgodnienia między stronami (art. 67[19] § 1 Kodeksu pracy). W przypadkach z art. 67[19] § 6 Kodeksu pracy pracodawca musi uwzględnić wniosek, chyba że nie jest to możliwe ze względu na organizację lub rodzaj pracy, i informuje o przyczynie odmowy w ciągu 7 dni roboczych. ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'praca7-wniosek-ekwiwalent-praca-zdalna',
    category: 'Praca',
    title: 'Wniosek o wypłatę ekwiwalentu lub ryczałtu za pracę zdalną',
    description:
      'Wniosek pracownika wykonującego pracę zdalną o wypłatę ekwiwalentu za używanie własnych materiałów i narzędzi albo ryczałtu odpowiadającego przewidywanym kosztom pracy zdalnej (art. 67[24] Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('67')],
    authority: 'Pracodawca',
    deadline:
      'Brak ustawowego terminu na złożenie wniosku. Sprawdź zasady wypłaty w porozumieniu, regulaminie albo poleceniu (art. 67[20] i art. 67[24] Kodeksu pracy).',
    risk: 'elevated',
    attachments: [
      'Porozumienie, regulamin albo polecenie dotyczące pracy zdalnej',
      'Wykaz materiałów i narzędzi używanych do pracy zdalnej',
      'Rachunki, faktury lub inne dowody poniesionych kosztów',
      'Własne wyliczenie ekwiwalentu albo ryczałtu',
      'Potwierdzenie złożenia wniosku'
    ],
    checklist: [
      'Wskaż podstawę wykonywania pracy zdalnej: umowę, porozumienie, regulamin albo polecenie.',
      'Opisz, jakie własne materiały i narzędzia wykorzystujesz do pracy.',
      'Wskaż koszty energii elektrycznej, usług telekomunikacyjnych lub inne koszty związane z pracą zdalną (art. 67[24] § 1 pkt 2 i 3 Kodeksu pracy).',
      'Sprawdź, czy strony ustaliły już ekwiwalent albo ryczałt (art. 67[24] § 3 i § 4 Kodeksu pracy).',
      'Przygotuj wyliczenie na podstawie dokumentów, a nie z pamięci.',
      SEND
    ],
    heading: 'WNIOSEK O WYPŁATĘ EKWIWALENTU LUB RYCZAŁTU ZA PRACĘ ZDALNĄ',
    intro:
      'Na podstawie art. 67[24] § 3 i § 4 w związku z art. 67[24] § 1 Kodeksu pracy wnoszę o wypłatę ekwiwalentu albo ryczałtu z tytułu wykonywania pracy zdalnej.',
    sections: [
      {
        field: f(
          'podstawa',
          'Podstawa wykonywania pracy zdalnej',
          'Wskaż umowę, porozumienie, regulamin albo polecenie, na podstawie którego wykonujesz pracę zdalną.',
          'text'
        )
      },
      {
        field: f(
          'narzedzia',
          'Materiały i narzędzia',
          'Wymień własne materiały i narzędzia pracy, w tym urządzenia techniczne, wykorzystywane do pracy zdalnej.'
        ),
        heading: 'Materiały i narzędzia'
      },
      {
        field: f(
          'koszty',
          'Poniesione koszty',
          'Wskaż koszty energii elektrycznej, usług telekomunikacyjnych i inne koszty bezpośrednio związane z pracą zdalną.'
        ),
        heading: 'Koszty'
      },
      {
        field: f(
          'dotychczasowaWyplata',
          'Dotychczasowa wypłata',
          'Jakie kwoty pracodawca wypłacił dotychczas i za jakie okresy. Jeżeli nie wypłacił nic — napisz to.'
        ),
        heading: 'Dotychczasowa wypłata'
      },
      {
        field: f(
          'wyliczenie',
          'Wyliczenie roszczenia',
          'Wskaż sposób ustalenia ekwiwalentu albo ryczałtu oraz dokumenty, na których się opierasz.'
        ),
        heading: 'Wyliczenie'
      },
      {
        field: f('dowody', 'Dowody', 'Rachunki, faktury, korespondencja, świadkowie — wskaż, co każdy dowód ma wykazać.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'wypłatę ekwiwalentu za używanie własnych materiałów i narzędzi pracy albo ryczałtu odpowiadającego przewidywanym kosztom pracy zdalnej',
      'wypłatę zaległego ekwiwalentu lub ryczałtu za okres wskazany wyżej',
      'potwierdzenie zasad rozliczania kosztów pracy zdalnej na piśmie'
    ],
    note:
      'Ekwiwalent przysługuje w wysokości ustalonej z pracodawcą, a ryczałt powinien odpowiadać przewidywanym kosztom ponoszonym przez pracownika (art. 67[24] § 3–5 Kodeksu pracy). Sposób ustalania ekwiwalentu lub ryczałtu określa się w porozumieniu, regulaminie albo poleceniu (art. 67[20] § 6 pkt 3 Kodeksu pracy). ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Elastyczna organizacja pracy ———
  buildTemplate({
    id: 'praca7-wniosek-elastyczna-organizacja-pracy',
    category: 'Praca',
    title: 'Wniosek o zastosowanie elastycznej organizacji pracy',
    description:
      'Wniosek pracownika wychowującego dziecko do ukończenia przez nie 8 roku życia o zastosowanie elastycznej organizacji pracy, np. pracy zdalnej, zmiany systemu lub rozkładu czasu pracy albo obniżenia wymiaru. Wniosek składa się nie krócej niż 21 dni przed planowanym rozpoczęciem (art. 188[1] § 1 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('188')],
    authority: 'Pracodawca',
    deadline:
      'Wniosek składa się nie krócej niż 21 dni przed planowanym rozpoczęciem korzystania z elastycznej organizacji pracy (art. 188[1] § 1 Kodeksu pracy). Pracodawca informuje o decyzji w terminie 7 dni od otrzymania wniosku (art. 188[1] § 5 Kodeksu pracy) — sprawdź termin.',
    risk: 'standard',
    attachments: [
      'Odpis aktu urodzenia dziecka',
      'Wniosek o elastyczną organizację pracy',
      'Dokumenty potwierdzające przyczynę konieczności skorzystania z elastycznej organizacji pracy',
      'Potwierdzenie złożenia wniosku'
    ],
    checklist: [
      'Sprawdź, czy dziecko nie ukończyło 8 roku życia (art. 188[1] § 1 Kodeksu pracy).',
      'Wskaż przyczynę konieczności skorzystania z elastycznej organizacji pracy.',
      'Wybierz rodzaj organizacji: praca zdalna, system czasu pracy, rozkład czasu pracy albo obniżenie wymiaru (art. 188[1] § 2 Kodeksu pracy).',
      'Podaj termin rozpoczęcia i zakończenia korzystania z elastycznej organizacji pracy.',
      'Złóż wniosek co najmniej 21 dni przed planowanym rozpoczęciem (art. 188[1] § 1 Kodeksu pracy).',
      'Zachowaj potwierdzenie złożenia i odpowiedź pracodawcy.'
    ],
    heading: 'WNIOSEK O ZASTOSOWANIE ELASTYCZNEJ ORGANIZACJI PRACY',
    intro:
      'Na podstawie art. 188[1] § 1 Kodeksu pracy wnoszę o zastosowanie wobec mnie elastycznej organizacji pracy w związku z wychowywaniem dziecka.',
    sections: [
      { field: f('dziecko', 'Dziecko', 'Imię, nazwisko i data urodzenia dziecka.', 'text') },
      { field: f('dataUrodzenia', 'Data urodzenia dziecka', 'Data z aktu urodzenia.', 'date') },
      {
        field: f(
          'przyczyna',
          'Przyczyna wniosku',
          'Opisz, dlaczego potrzebujesz elastycznej organizacji pracy. Konkretne fakty, bez zbędnych danych wrażliwych.'
        ),
        heading: 'Przyczyna'
      },
      {
        field: f(
          'rodzajOrganizacji',
          'Rodzaj elastycznej organizacji pracy',
          'Wybierz rozwiązanie, którego dotyczy wniosek.',
          'select',
          ['praca zdalna', 'system czasu pracy', 'rozkład czasu pracy', 'obniżenie wymiaru czasu pracy']
        )
      },
      { field: f('dataOd', 'Okres od', 'Pierwszy dzień korzystania z elastycznej organizacji pracy.', 'date') },
      { field: f('dataDo', 'Okres do', 'Ostatni dzień korzystania z elastycznej organizacji pracy.', 'date') }
    ],
    requests: [
      'zastosowanie elastycznej organizacji pracy wskazanej wyżej na okres wskazany wyżej',
      'potwierdzenie warunków organizacji pracy na piśmie',
      'informację o możliwości powrotu do poprzedniej organizacji pracy (art. 188[1] § 6 Kodeksu pracy)'
    ],
    note:
      'Pracodawca rozpatruje wniosek, uwzględniając potrzeby pracownika oraz potrzeby i możliwości pracodawcy (art. 188[1] § 4 Kodeksu pracy). Złożenie wniosku nie może być przyczyną wypowiedzenia lub rozwiązania umowy bez wypowiedzenia (art. 188[1] § 7 Kodeksu pracy). ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Odprawa emerytalna lub rentowa ———
  buildTemplate({
    id: 'praca7-wniosek-odprawa-emerytalna-rentowa',
    category: 'Praca',
    title: 'Wniosek o wypłatę odprawy emerytalnej lub rentowej',
    description:
      'Wniosek pracownika, którego stosunek pracy ustał w związku z przejściem na emeryturę lub rentę z tytułu niezdolności do pracy, o wypłatę odprawy pieniężnej w wysokości jednomiesięcznego wynagrodzenia (art. 92[1] § 1 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('92'), kp('85')],
    authority: 'Pracodawca',
    deadline:
      'Brak ustawowego terminu na złożenie wniosku. Odprawa przysługuje, jeżeli stosunek pracy ustał w związku z przejściem na rentę lub emeryturę (art. 92[1] § 1 Kodeksu pracy) — sprawdź dokumenty potwierdzające to przejście.',
    risk: 'elevated',
    attachments: [
      'Decyzja ZUS o przyznaniu emerytury lub renty',
      'Dokument potwierdzający ustanie stosunku pracy',
      'Dokumenty o wynagrodzeniu przyjętym do wyliczenia odprawy',
      'Potwierdzenie złożenia wniosku'
    ],
    checklist: [
      'Sprawdź, czy spełniasz warunki do renty lub emerytury i czy stosunek pracy ustał w związku z tym przejściem (art. 92[1] § 1 Kodeksu pracy).',
      'Wskaż datę ustania stosunku pracy i datę przyznania świadczenia.',
      'Ustal wysokość odprawy jako jednomiesięczne wynagrodzenie i wskaż dokumenty płacowe.',
      'Sprawdź, czy nie otrzymałeś już odprawy — drugi raz jej nie otrzymasz (art. 92[1] § 2 Kodeksu pracy).',
      'Zachowaj potwierdzenie złożenia wniosku i kopię decyzji ZUS.'
    ],
    heading: 'WNIOSEK O WYPŁATĘ ODPRAWY EMERYTALNEJ LUB RENTOWEJ',
    intro:
      'Na podstawie art. 92[1] § 1 Kodeksu pracy wnoszę o wypłatę odprawy pieniężnej w związku z ustaniem stosunku pracy i przejściem na emeryturę lub rentę.',
    sections: [
      { field: f('dataUstania', 'Data ustania stosunku pracy', 'Data rozwiązania lub wygaśnięcia stosunku pracy.', 'date') },
      {
        field: f(
          'podstawaSwiadczenia',
          'Podstawa przejścia na emeryturę lub rentę',
          'Wskaż rodzaj świadczenia i datę decyzji ZUS.',
          'text'
        )
      },
      {
        field: f(
          'wymiarOdprawy',
          'Wymiar odprawy',
          'Wskaż wynagrodzenie miesięczne przyjęte do obliczenia odprawy. Nie przepisuj kwot z pamięci.',
          'text'
        )
      },
      {
        field: f(
          'dotychczasowaWyplata',
          'Dotychczasowa wypłata',
          'Czy pracodawca wypłacił odprawę, w jakiej wysokości i kiedy. Jeżeli nie — napisz to.'
        ),
        heading: 'Dotychczasowa wypłata'
      },
      {
        field: f('dokumenty', 'Załączone dokumenty', 'Wymień decyzję ZUS, dokumenty płacowe i dokument potwierdzający ustanie stosunku pracy.'),
        heading: 'Dokumenty'
      }
    ],
    requests: [
      'wypłatę odprawy emerytalnej lub rentowej w wysokości jednomiesięcznego wynagrodzenia',
      'potwierdzenie rozliczenia odprawy na piśmie',
      'wskazanie terminu wypłaty zgodnego z zasadami wypłaty wynagrodzenia'
    ],
    note:
      'Odprawa przysługuje pracownikowi spełniającemu warunki do renty z tytułu niezdolności do pracy lub emerytury, którego stosunek pracy ustał w związku z przejściem na to świadczenie (art. 92[1] § 1 Kodeksu pracy). Pracownik, który otrzymał odprawę, nie może ponownie nabyć do niej prawa (art. 92[1] § 2 Kodeksu pracy). ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  })
];
