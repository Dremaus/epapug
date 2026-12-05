import type { LetterTemplate } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 6 (sesja 6, 2026-12-05): Kodeks karny, Kodeks wykroczeń, Kodeks karny skarbowy.
 *
 * Zasady partii:
 * - wyłącznie artykuły z public/corpus/acts/{kk,kw,kks}.json;
 * - brak kwot i opłat — pisma nie wyliczają należności ani grzywien;
 * - terminy tylko wtedy, gdy wynikają z treści cytowanego artykułu; inaczej „sprawdź”;
 * - brak duplikatów z criminal.ts, criminal-s3.ts i batch5-criminal.ts (m.in. zawiadomienie,
 *   akta, zażalenia, obrońca, zatrzymanie, apelacja, warunkowe zwolnienie, przerwa, raty,
 *   zatarcie skazania z art. 107 § 2 KK, pouczenie, warunkowe zawieszenie aresztu,
 *   czynny żal i dobrowolne poddanie się odpowiedzialności).
 */

const BATCH = '2026-12-05-s6';

const KK = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1342/text.pdf?type=T';
const KK_LABEL = 'Kodeks karny — tekst jednolity Dz.U. 2026 poz. 1342 (API Sejmu)';
const KW = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1372/text.pdf?type=T';
const KW_LABEL = 'Kodeks wykroczeń — tekst jednolity Dz.U. 2026 poz. 1372 (API Sejmu)';
const KKS = 'https://api.sejm.gov.pl/eli/acts/DU/2025/633/text.pdf?type=T';
const KKS_LABEL = 'Kodeks karny skarbowy — tekst jednolity Dz.U. 2025 poz. 633 (API Sejmu)';

const kk = (article: string) => ({ actSlug: 'kk', actShort: 'KK', article });
const kw = (article: string) => ({ actSlug: 'kw', actShort: 'KW', article });
const kks = (article: string) => ({ actSlug: 'kks', actShort: 'KKS', article });

type Field = LetterTemplate['fields'][number];

function f(
  id: string,
  label: string,
  hint: string,
  type: Field['type'] = 'textarea',
  options?: string[]
): Field {
  return { id, label, hint, type, required: true, ...(options ? { options } : {}) };
}

const LAWYER = 'Sprawa wysokiego ryzyka — skonsultuj pismo z adwokatem lub radcą prawnym.';

export const BATCH6_CRIMINAL: LetterTemplate[] = [
  // ——— Kodeks karny ———
  buildTemplate({
    id: 'karne6-kk-warunkowe-zawieszenie-wykonania-kary',
    category: 'Karne',
    title: 'Wniosek o warunkowe zawieszenie wykonania kary pozbawienia wolności',
    description:
      'Wniosek oskarżonego o warunkowe zawieszenie kary pozbawienia wolności orzeczonej w wymiarze do roku (art. 69 § 1 KK).',
    sourceUrl: KK,
    sourceLabel: KK_LABEL,
    legalBasis: [kk('69'), kk('70'), kk('72'), kk('73')],
    authority: 'Sąd rozpoznający sprawę karną',
    deadline:
      'Brak ustawowego terminu na wniosek; składa się go przed wydaniem wyroku — sprawdź etap sprawy i terminy z wezwania.',
    risk: 'high',
    attachments: [
      'Dowody o dotychczasowym sposobie życia, pracy i sytuacji rodzinnej',
      'Dokumenty o braku wcześniejszego skazania na karę pozbawienia wolności, jeżeli je masz',
      'Dowody naprawienia szkody lub pojednania z pokrzywdzonym'
    ],
    checklist: [
      'Sprawdź, czy orzeczona kara pozbawienia wolności nie przekracza roku (art. 69 § 1 KK).',
      'Wykaż, że w czasie popełnienia czynu nie byłeś skazany na karę pozbawienia wolności.',
      'Opisz postawę, właściwości i warunki osobiste oraz zachowanie po popełnieniu czynu (art. 69 § 2 KK).',
      'Sprawdź ograniczenia z art. 69 § 4 KK — w tych wypadkach zawieszenie jest możliwe tylko w szczególnie uzasadnionych wypadkach (m.in. występek chuligański, art. 178a § 4 KK).',
      'Pamiętaj, że sąd musi nałożyć co najmniej jeden obowiązek z art. 72 § 1 KK, a okres próby wynosi od roku do 3 lat (art. 70 § 1 KK).'
    ],
    heading: 'WNIOSEK O WARUNKOWE ZAWIESZENIE WYKONANIA KARY POZBAWIENIA WOLNOŚCI',
    intro:
      'Na podstawie art. 69 § 1 Kodeksu karnego wnoszę o warunkowe zawieszenie wykonania kary pozbawienia wolności na okres próby określony przez sąd.',
    sections: [
      {
        field: f(
          'czyn',
          'Zarzucany czyn i kwalifikacja',
          'Opis czynu z aktu oskarżenia oraz przepis, pod który podpada.'
        ),
        heading: 'Zarzucany czyn'
      },
      {
        field: f(
          'przeslanki',
          'Przesłanki z art. 69 § 1 KK',
          'Fakty: wymiar grożącej kary do roku, brak wcześniejszego skazania na pozbawienie wolności, wystarczalność zawieszenia.'
        ),
        heading: 'Przesłanki'
      },
      {
        field: f(
          'postawa',
          'Postawa i warunki osobiste',
          'Dotychczasowy sposób życia, praca, rodzina, zdrowie i zachowanie po popełnieniu czynu.'
        ),
        heading: 'Postawa i warunki osobiste'
      },
      {
        field: f(
          'obowiazki',
          'Proponowane obowiązki i dozór',
          'Obowiązki z art. 72 § 1 KK i ewentualny dozór z art. 73 KK. Wskazuj obowiązki realne i wykonalne.'
        ),
        heading: 'Proponowane obowiązki'
      }
    ],
    requests: [
      'warunkowe zawieszenie wykonania kary pozbawienia wolności na okres próby',
      'nałożenie obowiązków z art. 72 § 1 Kodeksu karnego i oddanie pod dozór, jeżeli sąd uzna to za zasadne'
    ],
    note:
      'naruszenie obowiązków lub popełnienie przestępstwa w okresie próby może spowodować zarządzenie wykonania kary (art. 75 KK). ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne6-kk-kara-lagodniejszego-rodzaju',
    category: 'Karne',
    title: 'Wniosek o orzeczenie kary ograniczenia wolności albo grzywny zamiast pozbawienia wolności',
    description:
      'Wniosek o zastosowanie art. 37a § 1 KK, gdy przestępstwo jest zagrożone tylko karą pozbawienia wolności do 8 lat, a wymierzona kara nie byłaby surowsza od roku.',
    sourceUrl: KK,
    sourceLabel: KK_LABEL,
    legalBasis: [kk('37 a'), kk('58')],
    authority: 'Sąd rozpoznający sprawę karną',
    deadline:
      'Brak ustawowego terminu; wniosek składa się przed wydaniem wyroku — sprawdź etap sprawy i terminy z wezwania.',
    risk: 'high',
    attachments: [
      'Dokumenty o sytuacji osobistej, zdrowotnej i zawodowej',
      'Dowody naprawienia szkody lub pojednania z pokrzywdzonym',
      'Informacja z Krajowego Rejestru Karnego, jeżeli ją masz'
    ],
    checklist: [
      'Sprawdź, czy przestępstwo jest zagrożone tylko karą pozbawienia wolności nieprzekraczającą 8 lat (art. 37a § 1 KK).',
      'Wykaż, że wymierzona kara pozbawienia wolności nie byłaby surowsza od roku.',
      'Wskaż, czy równocześnie orzekany jest środek karny, kompensacyjny lub przepadek — to przemawia za karą łagodniejszego rodzaju.',
      'Sprawdź wyłączenia z art. 37a § 2 KK: recydywa z art. 64 § 1, zorganizowana grupa, terroryzm, art. 178a § 4 KK.',
      'Pamiętaj, że kara ograniczenia wolności wynosi co najmniej 4 miesiące, a grzywna co najmniej 150 stawek dziennych (art. 37a § 1 KK).'
    ],
    heading: 'WNIOSEK O ORZECZENIE KARY ŁAGODNIEJSZEGO RODZAJU',
    intro:
      'Na podstawie art. 37a § 1 Kodeksu karnego wnoszę o orzeczenie kary ograniczenia wolności albo grzywny zamiast kary pozbawienia wolności.',
    sections: [
      {
        field: f('czyn', 'Zarzucany czyn i kwalifikacja', 'Opis czynu oraz przepis, pod który podpada.'),
        heading: 'Zarzucany czyn'
      },
      {
        field: f(
          'grozi',
          'Grożąca kara',
          'Ustawowe zagrożenie karą i przewidywany wymiar kary pozbawienia wolności.'
        ),
        heading: 'Grożąca kara'
      },
      {
        field: f(
          'okolicznosci',
          'Okoliczności przemawiające za karą łagodniejszego rodzaju',
          'Fakty z art. 58 § 1 KK: cele kary można osiągnąć bez pozbawienia wolności. Wskaż dowody.'
        ),
        heading: 'Uzasadnienie'
      },
      {
        field: f(
          'propozycja',
          'Proponowane rozstrzygnięcie',
          'Rodzaj kary i ewentualne obowiązki. Nie wpisuj kwot, których nie potrafisz uzasadnić.'
        ),
        heading: 'Proponowane rozstrzygnięcie'
      }
    ],
    requests: [
      'orzeczenie kary ograniczenia wolności albo grzywny zamiast kary pozbawienia wolności',
      'orzeczenie wskazanych obowiązków lub środków, jeżeli sąd uzna to za uzasadnione'
    ],
    note:
      'sąd nie jest związany propozycją; art. 37a § 2 KK wyłącza zastosowanie przepisu w wskazanych wypadkach. ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne6-kk-zwolnienie-reszty-kary-ograniczenia-wolnosci',
    category: 'Karne',
    title: 'Wniosek o zwolnienie od reszty kary ograniczenia wolności',
    description:
      'Wniosek skazanego, który odbył co najmniej połowę kary ograniczenia wolności i wykonał nałożone obowiązki (art. 83 KK).',
    sourceUrl: KK,
    sourceLabel: KK_LABEL,
    legalBasis: [kk('83'), kk('34')],
    authority: 'Sąd, który orzekł karę ograniczenia wolności',
    deadline:
      'Brak terminu w art. 83 KK; wniosek można złożyć po odbyciu co najmniej połowy kary — sprawdź przebieg wykonania w sądzie lub u kuratora.',
    risk: 'elevated',
    attachments: [
      'Odpis wyroku, w którym orzeczono karę ograniczenia wolności',
      'Zaświadczenie o odbyciu kary i wykonaniu obowiązków',
      'Dowody przestrzegania porządku prawnego'
    ],
    checklist: [
      'Policz, czy odbyłeś co najmniej połowę orzeczonej kary (art. 83 KK).',
      'Wykaż, że przestrzegałeś porządku prawnego w czasie odbywania kary.',
      'Wykaż wykonanie nałożonych obowiązków, środków karnych, kompensacyjnych i przepadku.',
      'Dołącz zaświadczenie lub inny dowód przebiegu kary.',
      'Pamiętaj, że zwolnienie jest fakultatywne — sąd ocenia całokształt zachowania.'
    ],
    heading: 'WNIOSEK O ZWOLNIENIE OD RESZTY KARY OGRANICZENIA WOLNOŚCI',
    intro:
      'Na podstawie art. 83 Kodeksu karnego wnoszę o zwolnienie mnie od reszty kary ograniczenia wolności i uznanie jej za wykonaną.',
    sections: [
      {
        field: f('wyrok', 'Wyrok', 'Sąd, sygnatura, data i orzeczona kara ograniczenia wolności.'),
        heading: 'Wyrok'
      },
      {
        field: f(
          'odbycie',
          'Wymiar i odbyta część kary',
          'Wymiar kary, data rozpoczęcia odbywania i część już odbyta.',
          'text'
        ),
        heading: 'Odbyta część kary'
      },
      {
        field: f(
          'porzadek',
          'Przestrzeganie porządku prawnego',
          'Fakty: brak nowych postępowań, praca, stabilna sytuacja, zachowanie w okresie kary.'
        ),
        heading: 'Przestrzeganie porządku prawnego'
      },
      {
        field: f(
          'obowiazki',
          'Wykonane obowiązki i środki',
          'Jakie obowiązki, środki karne, kompensacyjne lub przepadek wykonano i czym to udokumentowano.'
        ),
        heading: 'Wykonanie obowiązków'
      }
    ],
    requests: ['zwolnienie od reszty kary ograniczenia wolności i uznanie kary za wykonaną'],
    note:
      'sąd może odmówić zwolnienia, jeżeli nie są spełnione wszystkie przesłanki z art. 83 KK. ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne6-kk-zatarcie-po-okresie-proby',
    category: 'Karne',
    title: 'Wniosek o stwierdzenie zatarcia skazania po zakończeniu okresu próby',
    description:
      'Wniosek o potwierdzenie, że skazanie z warunkowym zawieszeniem wykonania kary uległo zatarciu z mocy prawa po roku od zakończenia okresu próby (art. 76 § 1 KK).',
    sourceUrl: KK,
    sourceLabel: KK_LABEL,
    legalBasis: [kk('76'), kk('106')],
    authority: 'Sąd, który wydał wyrok w pierwszej instancji',
    deadline:
      'Zatarcie następuje z mocy prawa z upływem roku od zakończenia okresu próby (art. 76 § 1 KK); sprawdź datę zakończenia okresu próby i ewentualne przeszkody z art. 76 § 2 KK.',
    risk: 'elevated',
    attachments: [
      'Odpis wyroku z warunkowym zawieszeniem wykonania kary',
      'Dowód zakończenia okresu próby',
      'Informacja z Krajowego Rejestru Karnego, jeżeli ją masz'
    ],
    checklist: [
      'Ustal datę zakończenia okresu próby.',
      'Policz rok od zakończenia okresu próby (art. 76 § 1 KK).',
      'Sprawdź, czy nie orzeczono grzywny, środka karnego, przepadku lub środka kompensacyjnego, których nie wykonano (art. 76 § 2 KK).',
      'Sprawdź, czy nie zachodzi przypadek z art. 108 KK — równoczesne zatarcie wszystkich skazań.',
      'Dołącz odpis wyroku i dowód przebiegu okresu próby.'
    ],
    heading: 'WNIOSEK O STWIERDZENIE ZATARCIA SKAZANIA',
    intro:
      'Na podstawie art. 76 § 1 Kodeksu karnego wnoszę o stwierdzenie, że skazanie wskazane poniżej uległo zatarciu z mocy prawa.',
    sections: [
      {
        field: f('wyrok', 'Wyrok', 'Sąd, sygnatura, data wyroku i orzeczona kara z warunkowym zawieszeniem.'),
        heading: 'Wyrok'
      },
      {
        field: f(
          'okresProby',
          'Okres próby',
          'Wymiar okresu próby i data jego zakończenia.',
          'text'
        ),
        heading: 'Okres próby'
      },
      {
        field: f(
          'przebieg',
          'Przebieg okresu próby',
          'Czy wykonano obowiązki i czy nie zarządzono wykonania kary.'
        ),
        heading: 'Przebieg okresu próby'
      },
      {
        field: f(
          'srodki',
          'Grzywna, środki i przepadek',
          'Czy orzeczono grzywnę, środek karny, przepadek lub środek kompensacyjny i czy zostały wykonane.'
        ),
        heading: 'Inne rozstrzygnięcia'
      }
    ],
    requests: ['stwierdzenie zatarcia skazania z mocy prawa'],
    note:
      'zatarcie oznacza, że skazanie uważa się za niebyłe, a wpis usuwa się z rejestru (art. 106 KK). ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne6-kk-przedawnienie-wykonania-kary',
    category: 'Karne',
    title: 'Wniosek o stwierdzenie upływu terminu do wykonania kary',
    description:
      'Wniosek o stwierdzenie, że kary nie można wykonać po upływie terminów z art. 103 § 1 KK od uprawomocnienia się wyroku.',
    sourceUrl: KK,
    sourceLabel: KK_LABEL,
    legalBasis: [kk('103'), kk('104')],
    authority: 'Sąd, który wydał wyrok w pierwszej instancji',
    deadline:
      'Terminy wynoszą 30, 15 albo 10 lat od uprawomocnienia się wyroku, zależnie od rodzaju kary (art. 103 § 1 KK) — sprawdź datę uprawomocnienia i okoliczności z art. 104 KK.',
    risk: 'elevated',
    attachments: [
      'Odpis wyroku wraz z datą uprawomocnienia',
      'Korespondencja dotycząca wykonania kary, jeżeli ją masz',
      'Dowody dotyczące ewentualnego zawieszenia lub przerwy biegu terminu'
    ],
    checklist: [
      'Ustal datę uprawomocnienia się wyroku.',
      'Wskaż rodzaj kary i właściwy termin z art. 103 § 1 KK: 30, 15 albo 10 lat.',
      'Sprawdź, czy bieg przedawnienia nie został wstrzymany w rozumieniu art. 104 KK.',
      'Pamiętaj, że terminy stosuje się odpowiednio do środków karnych, kompensacyjnych i przepadku (art. 103 § 2 KK).',
      'Dołącz odpis wyroku i dowód daty uprawomocnienia.'
    ],
    heading: 'WNIOSEK O STWIERDZENIE UPŁYWU TERMINU DO WYKONANIA KARY',
    intro:
      'Na podstawie art. 103 § 1 Kodeksu karnego wnoszę o stwierdzenie, że orzeczonej kary nie można wykonać z powodu upływu ustawowego terminu.',
    sections: [
      {
        field: f('wyrok', 'Wyrok', 'Sąd, sygnatura, data i rodzaj orzeczonej kary.'),
        heading: 'Wyrok'
      },
      {
        field: f('uprawomocnienie', 'Data uprawomocnienia', 'Data, od której liczy się termin z art. 103 KK.', 'date'),
        heading: 'Uprawomocnienie'
      },
      {
        field: f(
          'kara',
          'Rodzaj i wymiar kary',
          'Kara pozbawienia wolności, ograniczenia wolności, grzywna albo inna kara — wskaż wymiar.'
        ),
        heading: 'Orzeczona kara'
      },
      {
        field: f(
          'bieg',
          'Bieg terminu',
          'Czy postępowanie wykonawcze było zawieszone, czy występowały okoliczności z art. 104 KK.'
        ),
        heading: 'Bieg terminu'
      }
    ],
    requests: ['stwierdzenie, że orzeczonej kary nie można wykonać'],
    note:
      'przedawnienie wykonania kary nie uchyla samego skazania; skutki dla zatarcia sprawdź w art. 107 KK. ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne6-kk-zaliczenie-pozbawienia-wolnosci',
    category: 'Karne',
    title: 'Wniosek o zaliczenie okresu pozbawienia wolności na poczet kary',
    description:
      'Wniosek o zaliczenie okresu rzeczywistego pozbawienia wolności w sprawie na poczet orzeczonej kary (art. 63 § 1 KK).',
    sourceUrl: KK,
    sourceLabel: KK_LABEL,
    legalBasis: [kk('63')],
    authority: 'Sąd, który orzekł karę',
    deadline:
      'Brak terminu w art. 63 KK; wniosek złóż przed wykonaniem kary lub niezwłocznie po doręczeniu wyroku — sprawdź sygnaturę i etap wykonania.',
    risk: 'elevated',
    attachments: [
      'Odpis wyroku',
      'Dokumenty potwierdzające zatrzymanie lub tymczasowe aresztowanie (protokoły, postanowienia)',
      'Zaświadczenie z aresztu śledczego lub zakładu karnego, jeżeli je masz'
    ],
    checklist: [
      'Wskaż okres rzeczywistego pozbawienia wolności w tej sprawie — daty i miejsca.',
      'Pamiętaj, że jeden dzień pozbawienia wolności odpowiada jednemu dniowi kary pozbawienia wolności, dwóm dniom ograniczenia wolności albo dwóm stawkom dziennym grzywny (art. 63 § 1 KK).',
      'Przy grzywnie kwotowej sprawdź przelicznik z art. 63 § 2 KK.',
      'Wskaż okresy stosowania środków zapobiegawczych odpowiadających środkom karnym (art. 63 § 3 KK).',
      'Dołącz dokumenty potwierdzające każdy dzień pozbawienia wolności.'
    ],
    heading: 'WNIOSEK O ZALICZENIE OKRESU POZBAWIENIA WOLNOŚCI NA POCZET KARY',
    intro:
      'Na podstawie art. 63 § 1 Kodeksu karnego wnoszę o zaliczenie okresu rzeczywistego pozbawienia wolności w tej sprawie na poczet orzeczonej kary.',
    sections: [
      {
        field: f('wyrok', 'Wyrok', 'Sąd, sygnatura, data i rodzaj oraz wymiar orzeczonej kary.'),
        heading: 'Wyrok'
      },
      {
        field: f(
          'okres',
          'Okres pozbawienia wolności',
          'Data początku i końca zatrzymania lub tymczasowego aresztowania oraz miejsce pobytu.'
        ),
        heading: 'Okres do zaliczenia'
      },
      {
        field: f(
          'dokumenty',
          'Dokumenty potwierdzające',
          'Protokoły zatrzymania, postanowienia o tymczasowym aresztowaniu, zaświadczenia.'
        ),
        heading: 'Dokumenty'
      },
      {
        field: f(
          'sposob',
          'Sposób zaliczenia',
          'Na poczet jakiej kary i w jakim przeliczeniu — zgodnie z art. 63 § 1–4 KK.'
        ),
        heading: 'Sposób zaliczenia'
      }
    ],
    requests: ['zaliczenie wskazanego okresu pozbawienia wolności na poczet orzeczonej kary'],
    note:
      'sąd zalicza okres pozbawienia wolności w wyroku; wniosek porządkuje dokumenty i pozwala uzupełnić pominięte okresy. ' +
      LAWYER,
    addedIn: BATCH
  }),

  // ——— Kodeks wykroczeń ———
  buildTemplate({
    id: 'karne6-kw-nadzwyczajne-zlagodzenie',
    category: 'Karne',
    title: 'Wniosek o nadzwyczajne złagodzenie kary lub odstąpienie od wymierzenia kary (wykroczenie)',
    description:
      'Wniosek o zastosowanie art. 39 § 1 KW w sprawie o wykroczenie zasługującą na szczególne uwzględnienie.',
    sourceUrl: KW,
    sourceLabel: KW_LABEL,
    legalBasis: [kw('39'), kw('33')],
    authority: 'Sąd albo organ prowadzący postępowanie w sprawie o wykroczenie',
    deadline:
      'Brak ustawowego terminu; złóż wniosek przed rozstrzygnięciem sprawy — sprawdź etap postępowania.',
    risk: 'high',
    attachments: [
      'Dokumenty o sytuacji osobistej, rodzinnej i zawodowej',
      'Dowody okoliczności łagodzących',
      'Dowody naprawienia szkody lub porozumienia z pokrzywdzonym'
    ],
    checklist: [
      'Opisz charakter i okoliczności czynu oraz właściwości i warunki osobiste sprawcy (art. 39 § 1 KW).',
      'Wykaż, że sprawa zasługuje na szczególne uwzględnienie.',
      'Wybierz żądanie: nadzwyczajne złagodzenie kary albo odstąpienie od wymierzenia kary lub środka karnego.',
      'Pamiętaj, że nadzwyczajne złagodzenie polega na wymierzeniu kary poniżej dolnej granicy albo kary łagodniejszego rodzaju (art. 39 § 2 KW).',
      'Przy odstąpieniu wskaż ewentualny środek oddziaływania społecznego z art. 39 § 4 KW.'
    ],
    heading: 'WNIOSEK O NADZWYCZAJNE ZŁAGODZENIE KARY LUB ODSTĄPIENIE OD WYMIERZENIA KARY',
    intro:
      'Na podstawie art. 39 § 1 Kodeksu wykroczeń wnoszę o nadzwyczajne złagodzenie kary albo odstąpienie od wymierzenia kary lub środka karnego.',
    sections: [
      {
        field: f('czyn', 'Zarzucany czyn', 'Opis czynu z pisma lub wezwania. Same fakty.'),
        heading: 'Zarzucany czyn'
      },
      {
        field: f(
          'okolicznosci',
          'Okoliczności zasługujące na szczególne uwzględnienie',
          'Fakty z art. 39 § 1 KW: charakter i okoliczności czynu oraz właściwości i warunki osobiste.'
        ),
        heading: 'Okoliczności'
      },
      {
        field: f(
          'postawa',
          'Postawa i sytuacja sprawcy',
          'Dotychczasowy sposób życia, praca, rodzina, starania o usunięcie skutków czynu.'
        ),
        heading: 'Postawa sprawcy'
      },
      {
        field: f(
          'zadanie',
          'Czego żądasz',
          'Wybierz żądanie.',
          'select',
          ['nadzwyczajne złagodzenie kary', 'odstąpienie od wymierzenia kary', 'odstąpienie od wymierzenia środka karnego']
        ),
        heading: 'Żądanie'
      }
    ],
    requests: ['uwzględnienie wniosku w zakresie wskazanym powyżej'],
    note:
      'organ nie jest związany wnioskiem; odstąpienie od kary nie oznacza, że czyn nie został popełniony. ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne6-kw-nagana',
    category: 'Karne',
    title: 'Wniosek o orzeczenie kary nagany',
    description:
      'Wniosek o orzeczenie nagany zamiast aresztu lub grzywny, gdy charakter czynu i osoba sprawcy pozwalają sądzić, że nagana wystarczy (art. 36 § 1 KW).',
    sourceUrl: KW,
    sourceLabel: KW_LABEL,
    legalBasis: [kw('36'), kw('33')],
    authority: 'Sąd albo organ prowadzący postępowanie w sprawie o wykroczenie',
    deadline:
      'Brak ustawowego terminu; złóż wniosek przed rozstrzygnięciem sprawy — sprawdź etap postępowania.',
    risk: 'high',
    attachments: [
      'Dokumenty o sytuacji osobistej, rodzinnej i zawodowej',
      'Dowody dotychczasowego przestrzegania prawa',
      'Dowody naprawienia skutków czynu, jeżeli są'
    ],
    checklist: [
      'Opisz charakter i okoliczności czynu oraz właściwości i warunki osobiste sprawcy (art. 36 § 1 KW).',
      'Wykaż, że nagana wystarczy do wdrożenia sprawcy do poszanowania prawa.',
      'Sprawdź, czy czyn nie ma charakteru chuligańskiego — wtedy nagany orzec nie można (art. 36 § 2 KW).',
      'Wskaż okoliczności łagodzące z art. 33 § 3 KW.',
      'Pamiętaj, że wybór kary należy do organu orzekającego.'
    ],
    heading: 'WNIOSEK O ORZECZENIE KARY NAGANY',
    intro:
      'Na podstawie art. 36 § 1 Kodeksu wykroczeń wnoszę o orzeczenie kary nagany.',
    sections: [
      {
        field: f('czyn', 'Zarzucany czyn', 'Opis czynu z pisma lub wezwania. Same fakty.'),
        heading: 'Zarzucany czyn'
      },
      {
        field: f(
          'okolicznosci',
          'Charakter i okoliczności czynu',
          'Jak doszło do czynu, jaki był przebieg i skutek, czy naprawiono szkodę.'
        ),
        heading: 'Okoliczności czynu'
      },
      {
        field: f(
          'postawa',
          'Właściwości i warunki osobiste',
          'Dotychczasowy sposób życia, praca, rodzina, stosunek do czynu.'
        ),
        heading: 'Postawa sprawcy'
      },
      {
        field: f(
          'uzasadnienie',
          'Dlaczego nagana wystarczy',
          'Wyjaśnij, dlaczego surowsza kara nie jest potrzebna do osiągnięcia celów kary.'
        ),
        heading: 'Uzasadnienie'
      }
    ],
    requests: ['orzeczenie kary nagany'],
    note:
      'nagana jest karą, więc wniosek wiąże się z przyjęciem odpowiedzialności za wykroczenie. ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne6-kw-zazalenie-zarzadzenie-aresztu',
    category: 'Karne',
    title: 'Zażalenie na postanowienie o zarządzeniu wykonania kary aresztu',
    description:
      'Zażalenie na postanowienie sądu o zarządzeniu wykonania warunkowo zawieszonej kary aresztu (art. 44 § 4 KW).',
    sourceUrl: KW,
    sourceLabel: KW_LABEL,
    legalBasis: [kw('44'), kw('42')],
    authority: 'Sąd odwoławczy — za pośrednictwem sądu, który wydał postanowienie; sprawdź pouczenie',
    deadline:
      'Brak terminu w art. 44 § 4 KW — sprawdź pouczenie o terminie i sposobie wniesienia zażalenia; działaj niezwłocznie od doręczenia postanowienia.',
    risk: 'elevated',
    attachments: [
      'Kopia zaskarżonego postanowienia',
      'Dowód doręczenia postanowienia',
      'Odpis wyroku z warunkowym zawieszeniem kary aresztu'
    ],
    checklist: [
      'Sprawdź, czy zaskarżone postanowienie dotyczy zarządzenia wykonania kary aresztu, a nie innego rozstrzygnięcia.',
      'Wskaż, czy podstawą było popełnienie podobnego czynu (art. 44 § 1 KW), czy innego (art. 44 § 2 KW).',
      'Zakwestionuj ustalenia faktyczne i wskaż dowody.',
      'Sprawdź w pouczeniu termin i sąd właściwy do rozpoznania zażalenia.',
      'Zachowaj kopię zażalenia i potwierdzenie złożenia.'
    ],
    heading: 'ZAŻALENIE NA POSTANOWIENIE O ZARZĄDZENIU WYKONANIA KARY ARESZTU',
    intro:
      'Na podstawie art. 44 § 4 Kodeksu wykroczeń wnoszę zażalenie na postanowienie o zarządzeniu wykonania kary aresztu.',
    sections: [
      {
        field: f('wyrok', 'Wyrok i orzeczona kara', 'Sąd, sygnatura, data wyroku i wymiar warunkowo zawieszonej kary aresztu.'),
        heading: 'Wyrok'
      },
      {
        field: f(
          'postanowienie',
          'Zaskarżone postanowienie',
          'Data, sygnatura i treść postanowienia o zarządzeniu wykonania kary.'
        ),
        heading: 'Zaskarżone postanowienie'
      },
      {
        field: f('dataDoreczenia', 'Data doręczenia', 'Data, od której liczysz termin wskazany w pouczeniu.', 'date'),
        heading: 'Doręczenie'
      },
      {
        field: f(
          'zarzuty',
          'Zarzuty i uzasadnienie',
          'Dlaczego nie zachodzą przesłanki z art. 44 § 1 lub § 2 KW. Wskaż fakty i dowody.'
        ),
        heading: 'Zarzuty i uzasadnienie'
      }
    ],
    requests: [
      'uchylenie zaskarżonego postanowienia',
      'stwierdzenie, że nie zachodzą podstawy do zarządzenia wykonania kary aresztu'
    ],
    note:
      'jeżeli w okresie próby i przez kolejne 2 miesiące nie zarządzono wykonania kary, ukaranie uważa się za niebyłe (art. 44 § 3 KW). ' +
      LAWYER,
    addedIn: BATCH
  }),

  // ——— Kodeks karny skarbowy ———
  buildTemplate({
    id: 'pod6-kks-warunkowe-umorzenie',
    category: 'Podatki',
    title: 'Wniosek o warunkowe umorzenie postępowania karnego skarbowego',
    description:
      'Wniosek o warunkowe umorzenie postępowania o przestępstwo skarbowe (art. 41 § 1 KKS) przy przesłankach z art. 66 § 1 KK stosowanych przez art. 20 § 2 KKS.',
    sourceUrl: KKS,
    sourceLabel: KKS_LABEL,
    legalBasis: [kks('41'), kks('20'), kk('66'), kk('67'), kk('68')],
    authority: 'Sąd rozpoznający sprawę o przestępstwo skarbowe',
    deadline:
      'Brak ustawowego terminu na wniosek; składa się go przed wydaniem wyroku — sprawdź etap postępowania i terminy z wezwania.',
    risk: 'high',
    attachments: [
      'Dowody uiszczenia wymagalnej należności publicznoprawnej',
      'Dokumenty księgowe i podatkowe dotyczące czynu',
      'Dokumenty o sytuacji osobistej i zawodowej'
    ],
    checklist: [
      'Sprawdź, czy czyn nie został popełniony w warunkach z art. 37 § 1 pkt 1–3, 5–7 lub art. 38 § 2 KKS, z zastrzeżeniem art. 37 § 2 i 3 oraz art. 38 § 3 (art. 41 § 1 KKS).',
      'Wykaż przesłanki z art. 66 § 1 KK: nieznaczna wina i społeczna szkodliwość oraz brak wątpliwości co do okoliczności czynu.',
      'Sprawdź, czy nie byłeś karany za przestępstwo umyślne i opisz dotychczasowy sposób życia.',
      'Jeżeli doszło do uszczuplenia należności, wskaż obowiązek jej uiszczenia w całości w terminie wyznaczonym przez sąd (art. 41 § 2 KKS).',
      'Pamiętaj, że okres próby wynosi od roku do 3 lat (art. 67 § 1 KK), a naruszenie obowiązków może spowodować podjęcie postępowania (art. 68 KK).'
    ],
    heading: 'WNIOSEK O WARUNKOWE UMORZENIE POSTĘPOWANIA KARNEGO SKARBOWEGO',
    intro:
      'Na podstawie art. 41 § 1 Kodeksu karnego skarbowego w związku z art. 20 § 2 tego kodeksu i art. 66 § 1 Kodeksu karnego wnoszę o warunkowe umorzenie postępowania karnego skarbowego.',
    sections: [
      {
        field: f('czyn', 'Czyn zabroniony i kwalifikacja', 'Opis czynu, okres, mechanizm i przepis Kodeksu karnego skarbowego.'),
        heading: 'Czyn zabroniony'
      },
      {
        field: f(
          'przeslanki',
          'Przesłanki z art. 66 § 1 KK',
          'Fakty wskazujące na nieznaczną winę i społeczną szkodliwość czynu oraz brak wątpliwości co do okoliczności.'
        ),
        heading: 'Przesłanki'
      },
      {
        field: f(
          'naleznosc',
          'Należność publicznoprawna',
          'Czy doszło do uszczuplenia, w jakim zakresie i czy należność została uiszczona. Nie wpisuj kwot, których nie potrafisz udokumentować.'
        ),
        heading: 'Należność publicznoprawna'
      },
      {
        field: f(
          'obowiazki',
          'Proponowane obowiązki',
          'Obowiązki z art. 67 § 3 KK, w tym naprawienie szkody lub uiszczenie należności. Wskaż realne obowiązki.'
        ),
        heading: 'Proponowane obowiązki'
      }
    ],
    requests: [
      'warunkowe umorzenie postępowania karnego skarbowego',
      'nałożenie obowiązku uiszczenia należności publicznoprawnej w całości, jeżeli nie została uiszczona'
    ],
    note:
      'warunkowe umorzenie nie jest uniewinnieniem; w okresie próby obowiązują nałożone obowiązki. ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'pod6-kks-ograniczenie-wolnosci',
    category: 'Podatki',
    title: 'Wniosek o orzeczenie kary ograniczenia wolności zamiast kary pozbawienia wolności (przestępstwo skarbowe)',
    description:
      'Wniosek o zastosowanie art. 26 § 1 KKS, gdy przestępstwo skarbowe jest zagrożone karą pozbawienia wolności.',
    sourceUrl: KKS,
    sourceLabel: KKS_LABEL,
    legalBasis: [kks('26'), kks('22')],
    authority: 'Sąd rozpoznający sprawę o przestępstwo skarbowe',
    deadline:
      'Brak ustawowego terminu; wniosek składa się przed wydaniem wyroku — sprawdź etap postępowania i terminy z wezwania.',
    risk: 'high',
    attachments: [
      'Dokumenty o sytuacji osobistej, rodzinnej i majątkowej',
      'Dowody uiszczenia wymagalnej należności publicznoprawnej',
      'Dowody okoliczności łagodzących'
    ],
    checklist: [
      'Sprawdź, czy przestępstwo skarbowe jest zagrożone karą pozbawienia wolności (art. 26 § 1 KKS).',
      'Wskaż, czy równocześnie orzekany jest środek karny z art. 22 § 2 pkt 2–6 KKS.',
      'Sprawdź wyłączenia z art. 26 § 3 KKS — sprawca z art. 37 § 1 lub art. 38 § 2 KKS, z zastrzeżeniem art. 37 § 2 i 3 oraz art. 38 § 3 KKS.',
      'Jeżeli doszło do uszczuplenia i należność nie została uiszczona, wskaż obowiązek jej uiszczenia (art. 26 § 2 KKS).',
      'Pamiętaj, że do wymiaru kary ograniczenia wolności stosuje się odpowiednio art. 34 i 35 KK (art. 26 § 4 KKS).'
    ],
    heading: 'WNIOSEK O ORZECZENIE KARY OGRANICZENIA WOLNOŚCI',
    intro:
      'Na podstawie art. 26 § 1 Kodeksu karnego skarbowego wnoszę o orzeczenie kary ograniczenia wolności zamiast kary pozbawienia wolności.',
    sections: [
      {
        field: f('czyn', 'Czyn zabroniony i kwalifikacja', 'Opis czynu, okres i przepis Kodeksu karnego skarbowego.'),
        heading: 'Czyn zabroniony'
      },
      {
        field: f(
          'grozi',
          'Grożąca kara',
          'Ustawowe zagrożenie karą pozbawienia wolności i przewidywany wymiar.'
        ),
        heading: 'Grożąca kara'
      },
      {
        field: f(
          'przeslanki',
          'Przesłanki zastosowania art. 26 KKS',
          'Fakty przemawiające za karą ograniczenia wolności oraz informacja o równocześnie orzekanych środkach.'
        ),
        heading: 'Uzasadnienie'
      },
      {
        field: f(
          'naleznosc',
          'Należność i propozycja',
          'Czy należność uiszczono; jaki wymiar kary i obowiązki proponujesz. Nie wpisuj nieudokumentowanych kwot.'
        ),
        heading: 'Należność i propozycja'
      }
    ],
    requests: [
      'orzeczenie kary ograniczenia wolności zamiast kary pozbawienia wolności',
      'orzeczenie obowiązku uiszczenia należności publicznoprawnej, jeżeli nie została uiszczona'
    ],
    note:
      'sąd może orzec karę ograniczenia wolności, ale nie musi; art. 26 § 3 KKS wyłącza zastosowanie w wskazanych wypadkach. ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'pod6-kks-nadzwyczajne-zlagodzenie',
    category: 'Podatki',
    title: 'Wniosek o nadzwyczajne złagodzenie kary w sprawie o przestępstwo skarbowe',
    description:
      'Wniosek o nadzwyczajne złagodzenie kary na podstawie art. 36 KKS, w tym o karę grzywny w obniżonych granicach po uiszczeniu należności (art. 36 § 2 KKS).',
    sourceUrl: KKS,
    sourceLabel: KKS_LABEL,
    legalBasis: [kks('36'), kks('20'), kk('60')],
    authority: 'Sąd rozpoznający sprawę o przestępstwo skarbowe',
    deadline:
      'Brak ustawowego terminu; wniosek składa się przed wydaniem wyroku — sprawdź etap postępowania i terminy z wezwania.',
    risk: 'high',
    attachments: [
      'Dowody uiszczenia wymagalnej należności publicznoprawnej',
      'Dowody współdziałania z organem i ujawnienia informacji, jeżeli powołujesz się na art. 36 § 3 KKS',
      'Dokumenty o sytuacji osobistej i majątkowej'
    ],
    checklist: [
      'Wskaż podstawę: szczególnie uzasadniony wypadek z art. 60 § 2 KK w związku z art. 20 § 2 KKS albo przesłanki z art. 36 § 1–3 KKS.',
      'Jeżeli należność została uiszczona w całości przed wyrokiem, rozważ żądanie wyłącznie kary grzywny w granicach art. 36 § 2 KKS.',
      'Przy powołaniu na art. 36 § 3 KKS wykaż ujawnienie wszystkich istotnych informacji przed organem postępowania przygotowawczego.',
      'Sprawdź wyłączenia z art. 36 § 4 KKS — m.in. kierowanie wykonaniem czynu lub nakłanianie innej osoby.',
      'Wskaż proponowany rodzaj i wymiar kary oraz ewentualne środki karne.'
    ],
    heading: 'WNIOSEK O NADZWYCZAJNE ZŁAGODZENIE KARY',
    intro:
      'Na podstawie art. 36 § 1 i § 2 Kodeksu karnego skarbowego w związku z art. 20 § 2 tego kodeksu wnoszę o nadzwyczajne złagodzenie kary.',
    sections: [
      {
        field: f('czyn', 'Czyn zabroniony i kwalifikacja', 'Opis czynu, okres i przepis Kodeksu karnego skarbowego.'),
        heading: 'Czyn zabroniony'
      },
      {
        field: f(
          'podstawa',
          'Podstawa złagodzenia',
          'Fakty odpowiadające art. 60 § 2 KK albo art. 36 § 1–3 KKS. Wskaż dowody.'
        ),
        heading: 'Podstawa złagodzenia'
      },
      {
        field: f(
          'naleznosc',
          'Uiszczenie należności',
          'Czy wymagalna należność została uiszczona w całości przed wyrokiem i czym to udokumentowano.'
        ),
        heading: 'Należność publicznoprawna'
      },
      {
        field: f(
          'propozycja',
          'Proponowane rozstrzygnięcie',
          'Rodzaj i wymiar kary oraz środki karne. Uzgodnij propozycję z prawnikiem.'
        ),
        heading: 'Proponowane rozstrzygnięcie'
      }
    ],
    requests: [
      'zastosowanie nadzwyczajnego złagodzenia kary',
      'orzeczenie kary grzywny w granicach art. 36 § 2 Kodeksu karnego skarbowego, jeżeli należność została uiszczona w całości'
    ],
    note:
      'sąd nie jest związany propozycją kary; art. 36 § 4 KKS wyłącza złagodzenie w wskazanych wypadkach. ' +
      LAWYER,
    addedIn: BATCH
  })
];
