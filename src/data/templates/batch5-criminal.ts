import type { LetterTemplate } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 5 (sesja 5, 2026-12-05): Kodeks karny, Kodeks wykroczeń, Kodeks karny skarbowy.
 *
 * Zasady partii:
 * - wyłącznie artykuły z public/corpus/acts/{kk,kw,kks}.json;
 * - brak kwot i opłat — pisma nie wyliczają należności ani grzywien;
 * - terminy tylko wtedy, gdy wynikają z treści cytowanego artykułu; inaczej „sprawdź”;
 * - brak duplikatów z criminal.ts i criminal-s3.ts (zawiadomienie, akta, zażalenia,
 *   obrońca, zatrzymanie, apelacja, warunkowe zwolnienie, przerwa, raty, zatarcie skazania,
 *   widzenie, mandat).
 */

const BATCH = '2026-12-05-s5';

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

export const BATCH5_CRIMINAL: LetterTemplate[] = [
  // ——— Kodeks karny ———
  buildTemplate({
    id: 'karne5-kk-warunkowe-umorzenie',
    category: 'Karne',
    title: 'Wniosek o warunkowe umorzenie postępowania karnego',
    description:
      'Wniosek oskarżonego o warunkowe umorzenie postępowania, gdy wina i społeczna szkodliwość czynu nie są znaczne (art. 66 § 1 KK).',
    sourceUrl: KK,
    sourceLabel: KK_LABEL,
    legalBasis: [kk('66'), kk('67'), kk('68')],
    authority: 'Sąd rozpoznający sprawę karną',
    deadline:
      'Brak ustawowego terminu na wniosek; sąd może warunkowo umorzyć postępowanie przed wydaniem wyroku — sprawdź etap sprawy.',
    risk: 'high',
    attachments: [
      'Informacja z Krajowego Rejestru Karnego, jeżeli ją masz',
      'Dowody naprawienia szkody lub pojednania z pokrzywdzonym',
      'Dokumenty o sytuacji osobistej i zawodowej'
    ],
    checklist: [
      'Sprawdź, czy zarzucany czyn jest zagrożony karą nieprzekraczającą 5 lat pozbawienia wolności (art. 66 § 2 KK).',
      'Opisz, dlaczego wina i społeczna szkodliwość czynu nie są znaczne.',
      'Wykaż niekaralność za przestępstwo umyślne oraz dotychczasowy sposób życia.',
      'Wskaż, czy naprawiłeś szkodę lub możesz to zrobić w okresie próby (art. 67 § 3 KK).',
      'Pamiętaj, że okres próby wynosi od roku do 3 lat (art. 67 § 1 KK).'
    ],
    heading: 'WNIOSEK O WARUNKOWE UMORZENIE POSTĘPOWANIA KARNEGO',
    intro:
      'Na podstawie art. 66 § 1 Kodeksu karnego wnoszę o warunkowe umorzenie postępowania karnego na okres próby określony przez sąd.',
    sections: [
      {
        field: f('czyn', 'Zarzucany czyn', 'Opis czynu i kwalifikacja z aktu oskarżenia, zawiadomienia albo postanowienia o przedstawieniu zarzutów.'),
        heading: 'Zarzucany czyn'
      },
      {
        field: f(
          'przeslanki',
          'Przesłanki warunkowego umorzenia',
          'Fakty wskazujące na nieznaczną winę i społeczną szkodliwość oraz brak wątpliwości co do okoliczności czynu.'
        ),
        heading: 'Przesłanki z art. 66 § 1 KK'
      },
      {
        field: f(
          'postawa',
          'Dotychczasowa postawa i sposób życia',
          'Praca, rodzina, niekaralność, starania o naprawienie szkody i zachowanie po popełnieniu czynu.'
        ),
        heading: 'Postawa sprawcy'
      },
      {
        field: f(
          'obowiazki',
          'Proponowane obowiązki lub nawiązka',
          'Np. naprawienie szkody, zadośćuczynienie, dozór kuratora. Nie wpisuj kwot, których nie potrafisz uzasadnić.'
        ),
        heading: 'Proponowane rozstrzygnięcie'
      }
    ],
    requests: [
      'warunkowe umorzenie postępowania karnego',
      'nałożenie obowiązku naprawienia szkody lub zadośćuczynienia, jeżeli sąd uzna to za zasadne'
    ],
    note:
      'warunkowe umorzenie nie jest uniewinnieniem; w okresie próby obowiązują nałożone obowiązki, a ich naruszenie może spowodować podjęcie postępowania (art. 68 KK). ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne5-kk-nadzwyczajne-zlagodzenie-kary',
    category: 'Karne',
    title: 'Wniosek o nadzwyczajne złagodzenie kary',
    description:
      'Wniosek o zastosowanie art. 60 § 2 KK, gdy nawet najniższa kara przewidziana za przestępstwo byłaby niewspółmiernie surowa.',
    sourceUrl: KK,
    sourceLabel: KK_LABEL,
    legalBasis: [kk('60')],
    authority: 'Sąd rozpoznający sprawę karną',
    deadline:
      'Brak ustawowego terminu; wniosek składa się przed wydaniem wyroku — sprawdź etap sprawy i terminy z wezwania.',
    risk: 'high',
    attachments: [
      'Dowody naprawienia szkody lub pojednania z pokrzywdzonym',
      'Dokumenty o sytuacji osobistej, zdrowotnej i zawodowej',
      'Opinie lub zaświadczenia potwierdzające starania sprawcy'
    ],
    checklist: [
      'Wskaż szczególnie uzasadniony wypadek z art. 60 § 2 KK.',
      'Opisz pojednanie z pokrzywdzonym, naprawienie szkody albo starania o jej naprawienie.',
      'Nie proponuj kary, której sąd nie może orzec w granicach art. 60 § 6 KK.',
      'Dołącz dowody naprawienia szkody, opinie i dokumenty o sytuacji osobistej.',
      'Skonsultuj propozycję kary z obrońcą.'
    ],
    heading: 'WNIOSEK O NADZWYCZAJNE ZŁAGODZENIE KARY',
    intro:
      'Na podstawie art. 60 § 2 Kodeksu karnego wnoszę o zastosowanie nadzwyczajnego złagodzenia kary.',
    sections: [
      {
        field: f('czyn', 'Zarzucany czyn i grożąca kara', 'Opis czynu oraz ustawowe zagrożenie karą.'),
        heading: 'Zarzucany czyn'
      },
      {
        field: f(
          'podstawy',
          'Szczególnie uzasadniony wypadek',
          'Fakty z art. 60 § 2 KK: pojednanie, naprawienie szkody, postawa sprawcy, uszczerbek po stronie sprawcy lub osoby najbliższej.'
        ),
        heading: 'Uzasadnienie'
      },
      {
        field: f(
          'propozycja',
          'Proponowany wymiar kary',
          'Rodzaj i wymiar kary w granicach art. 60 § 6 KK. Uzgodnij propozycję z obrońcą.'
        ),
        heading: 'Proponowane rozstrzygnięcie'
      }
    ],
    requests: [
      'zastosowanie nadzwyczajnego złagodzenia kary',
      'wymierzenie kary w granicach art. 60 § 6 Kodeksu karnego'
    ],
    note: 'sąd nie jest związany propozycją kary. ' + LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne5-kk-zmiana-obowiazkow-proby',
    category: 'Karne',
    title: 'Wniosek o zmianę obowiązków lub zwolnienie z obowiązków w okresie próby',
    description:
      'Wniosek skazanego o ustanowienie, rozszerzenie, zmianę albo zwolnienie z obowiązków z art. 72 § 1 KK w okresie próby (art. 74 § 2 KK).',
    sourceUrl: KK,
    sourceLabel: KK_LABEL,
    legalBasis: [kk('74'), kk('72')],
    authority: 'Sąd, który orzekł karę z warunkowym zawieszeniem jej wykonania',
    deadline:
      'Brak ustawowego terminu; wniosek można złożyć w każdym czasie w okresie próby — sprawdź sygnaturę i etap wykonania kary.',
    risk: 'elevated',
    attachments: [
      'Odpis wyroku z warunkowym zawieszeniem wykonania kary',
      'Dowody nowej sytuacji osobistej, zdrowotnej lub zawodowej',
      'Zaświadczenie o przebiegu dozoru, jeżeli dozór już trwa'
    ],
    checklist: [
      'Wskaż obowiązek, którego dotyczy wniosek, i numer punktu art. 72 § 1 KK.',
      'Opisz zmianę okoliczności od chwili orzeczenia kary.',
      'Pamiętaj, że sąd wysłuchuje skazanego przed określeniem czasu i sposobu wykonania obowiązków (art. 74 § 1 KK).',
      'Nie wnoś o zwolnienie z obowiązku naprawienia szkody z art. 72 § 2 KK — art. 74 § 2 go wyłącza.',
      'Dołącz dowody nowej sytuacji, a nie tylko opis własnej oceny.'
    ],
    heading: 'WNIOSEK O ZMIANĘ OBOWIĄZKÓW W OKRESIE PRÓBY',
    intro:
      'Na podstawie art. 74 § 2 Kodeksu karnego wnoszę o zmianę obowiązków nałożonych na podstawie art. 72 § 1 Kodeksu karnego albo o zwolnienie mnie z ich wykonania.',
    sections: [
      {
        field: f('wyrok', 'Wyrok i okres próby', 'Sąd, sygnatura, data wyroku, wymiar kary i długość okresu próby.'),
        heading: 'Wyrok'
      },
      {
        field: f(
          'obowiazek',
          'Obowiązek, którego dotyczy wniosek',
          'Np. informowanie kuratora, terapia, zakaz kontaktu, praca zarobkowa. Wskaż numer punktu art. 72 § 1 KK.'
        ),
        heading: 'Obowiązek'
      },
      {
        field: f(
          'okolicznosci',
          'Zmiana okoliczności',
          'Co się zmieniło od wyroku: praca, zdrowie, sytuacja rodzinna, wykonanie obowiązków.'
        ),
        heading: 'Uzasadnienie'
      },
      {
        field: f(
          'zadanie',
          'Czego żądasz',
          'Wybierz żądanie.',
          'select',
          ['ustanowienie nowego obowiązku', 'rozszerzenie obowiązku', 'zmiana sposobu wykonania', 'zwolnienie z obowiązku', 'zwolnienie z dozoru']
        ),
        heading: 'Żądanie'
      }
    ],
    requests: ['uwzględnienie wniosku w zakresie wskazanym powyżej'],
    note:
      'sąd rozstrzyga, kierując się względami wychowawczymi; wniosek nie wiąże sądu. ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne5-kk-uznanie-srodka-karnego-za-wykonany',
    category: 'Karne',
    title: 'Wniosek o uznanie środka karnego za wykonany',
    description:
      'Wniosek o uznanie za wykonany środka karnego z art. 39 pkt 1–3 KK po upływie połowy okresu, na który go orzeczono (art. 84 § 1 KK).',
    sourceUrl: KK,
    sourceLabel: KK_LABEL,
    legalBasis: [kk('84'), kk('39')],
    authority: 'Sąd, który orzekł środek karny',
    deadline:
      'Po upływie połowy okresu orzeczonego środka i po co najmniej roku jego wykonywania (art. 84 § 1 KK); sprawdź datę uprawomocnienia wyroku.',
    risk: 'elevated',
    attachments: [
      'Odpis wyroku, w którym orzeczono środek karny',
      'Zaświadczenie lub dowód wykonywania środka',
      'Dowody przestrzegania porządku prawnego'
    ],
    checklist: [
      'Sprawdź, czy środek należy do art. 39 pkt 1–3 KK.',
      'Policz połowę okresu, na który orzeczono środek, i co najmniej rok jego wykonywania.',
      'Sprawdź wyłączenia z art. 84 § 2 KK.',
      'Opisz przestrzeganie porządku prawnego w czasie wykonywania środka.',
      'Przy środku orzeczonym dożywotnio sprawdź art. 84 § 2a KK.'
    ],
    heading: 'WNIOSEK O UZNANIE ŚRODKA KARNEGO ZA WYKONANY',
    intro:
      'Na podstawie art. 84 § 1 Kodeksu karnego wnoszę o uznanie za wykonany środka karnego wskazanego poniżej.',
    sections: [
      {
        field: f('wyrok', 'Wyrok', 'Sąd, sygnatura, data i rozstrzygnięcie o środku karnym.'),
        heading: 'Wyrok'
      },
      {
        field: f(
          'srodek',
          'Środek karny',
          'Nazwa środka i podstawa z art. 39 pkt 1–3 KK. Wskaż okres, na który go orzeczono.'
        ),
        heading: 'Środek karny'
      },
      {
        field: f('okres', 'Okres wykonywania', 'Od kiedy środek jest wykonywany i ile czasu już upłynęło.', 'text'),
        heading: 'Okres wykonywania'
      },
      {
        field: f(
          'uzasadnienie',
          'Przestrzeganie porządku prawnego',
          'Fakty: brak nowych skazań, praca, stabilna sytuacja, wykonanie nałożonych obowiązków.'
        ),
        heading: 'Uzasadnienie'
      }
    ],
    requests: ['uznanie wskazanego środka karnego za wykonany'],
    note:
      'sąd ocenia przesłanki samodzielnie; wniosek nie powoduje automatycznego zakończenia środka. ' +
      LAWYER,
    addedIn: BATCH
  }),

  // ——— Kodeks wykroczeń ———
  buildTemplate({
    id: 'karne5-kw-pouczenie',
    category: 'Karne',
    title: 'Wniosek o poprzestanie na pouczeniu',
    description:
      'Wniosek o zastosowanie art. 41 Kodeksu wykroczeń zamiast kary — pouczenie, zwrócenie uwagi albo inny środek oddziaływania wychowawczego.',
    sourceUrl: KW,
    sourceLabel: KW_LABEL,
    legalBasis: [kw('41'), kw('33')],
    authority: 'Sąd albo organ prowadzący postępowanie w sprawie o wykroczenie',
    deadline:
      'Brak ustawowego terminu; złóż wniosek przed rozstrzygnięciem sprawy — sprawdź etap postępowania.',
    risk: 'high',
    attachments: [
      'Dokumenty o sytuacji osobistej, rodzinnej i zawodowej',
      'Dowody okoliczności łagodzących',
      'Kopia pisma lub wezwania, w którym wskazano zarzucany czyn'
    ],
    checklist: [
      'Opisz charakter i okoliczności czynu.',
      'Wskaż okoliczności łagodzące z art. 33 § 3 KW.',
      'Wykaż, że pouczenie wystarczy do osiągnięcia celów kary.',
      'Nie składaj tego wniosku, jeśli negujesz popełnienie czynu — wtedy kwestionuj ustalenia organu.',
      'Dołącz dokumenty o sytuacji osobistej, a nie tylko zapewnienia.'
    ],
    heading: 'WNIOSEK O POPRZESTANIE NA POUCZENIU',
    intro:
      'Na podstawie art. 41 Kodeksu wykroczeń wnoszę o poprzestanie na pouczeniu, zwróceniu uwagi lub innym środku oddziaływania wychowawczego.',
    sections: [
      {
        field: f('czyn', 'Zarzucany czyn', 'Opis czynu z pisma lub wezwania. Same fakty.'),
        heading: 'Zarzucany czyn'
      },
      {
        field: f(
          'okolicznosci',
          'Okoliczności czynu',
          'Jak doszło do czynu, jaki był jego przebieg i skutek.'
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
          'uzasadnienie',
          'Dlaczego pouczenie wystarczy',
          'Wyjaśnij, dlaczego kara nie jest potrzebna do osiągnięcia celów wychowawczych.'
        ),
        heading: 'Uzasadnienie'
      }
    ],
    requests: ['poprzestanie na pouczeniu, zwróceniu uwagi lub innym środku oddziaływania wychowawczego'],
    note:
      'art. 41 KW pozostawia organowi wybór; wniosek nie gwarantuje pouczenia. ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne5-kw-warunkowe-zawieszenie-aresztu',
    category: 'Karne',
    title: 'Wniosek o warunkowe zawieszenie wykonania kary aresztu',
    description:
      'Wniosek o warunkowe zawieszenie kary aresztu na okres próby od 6 miesięcy do roku (art. 42 KW).',
    sourceUrl: KW,
    sourceLabel: KW_LABEL,
    legalBasis: [kw('42'), kw('43')],
    authority: 'Sąd, który orzekł karę aresztu',
    deadline:
      'Brak terminu na wniosek; sprawdź, czy wyrok się uprawomocnił i czy nie zachodzą przeszkody z art. 43 KW.',
    risk: 'high',
    attachments: [
      'Odpis wyroku, w którym orzeczono karę aresztu',
      'Dowód naprawienia szkody w mieniu, jeżeli została wyrządzona',
      'Dokumenty o sytuacji osobistej i zawodowej'
    ],
    checklist: [
      'Sprawdź, czy orzeczono karę aresztu, a nie grzywnę lub naganę.',
      'Opisz okoliczności czynu, właściwości i warunki osobiste oraz zachowanie po czynie.',
      'Jeżeli szkoda w mieniu nie została w całości naprawiona, zawieszenie co do zasady nie jest możliwe (art. 42 § 3 KW).',
      'Sprawdź wyłączenia z art. 43 KW.',
      'Okres próby wynosi od 6 miesięcy do roku (art. 42 § 2 KW).'
    ],
    heading: 'WNIOSEK O WARUNKOWE ZAWIESZENIE WYKONANIA KARY ARESZTU',
    intro:
      'Na podstawie art. 42 § 1 Kodeksu wykroczeń wnoszę o warunkowe zawieszenie wykonania kary aresztu.',
    sections: [
      {
        field: f('wyrok', 'Wyrok i orzeczona kara', 'Sąd, sygnatura, data wyroku i wymiar kary aresztu.'),
        heading: 'Wyrok'
      },
      {
        field: f(
          'okolicznosci',
          'Okoliczności czynu',
          'Fakty, które przemawiają za tym, że sprawca nie popełni ponownie podobnego czynu.'
        ),
        heading: 'Okoliczności czynu'
      },
      {
        field: f(
          'postawa',
          'Właściwości i warunki osobiste',
          'Praca, rodzina, stabilna sytuacja, zachowanie po popełnieniu wykroczenia.'
        ),
        heading: 'Postawa sprawcy'
      },
      {
        field: f(
          'naprawienie',
          'Naprawienie szkody',
          'Czy szkoda w mieniu została naprawiona w całości. Jeżeli nie — wyjaśnij dlaczego.'
        ),
        heading: 'Naprawienie szkody'
      }
    ],
    requests: ['warunkowe zawieszenie wykonania kary aresztu na okres próby'],
    note: 'sąd może odmówić zawieszenia, zwłaszcza gdy zachodzą przeszkody z art. 43 KW. ' + LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne5-kw-zatarcie-ukarania',
    category: 'Karne',
    title: 'Wniosek o stwierdzenie zatarcia ukarania',
    description:
      'Wniosek o potwierdzenie, że ukaranie za wykroczenie uważa się za niebyłe po upływie 2 lat (art. 46 § 1 KW).',
    sourceUrl: KW,
    sourceLabel: KW_LABEL,
    legalBasis: [kw('46')],
    authority: 'Sąd, który orzekł karę za wykroczenie',
    deadline:
      'Brak terminu na wniosek; zatarcie następuje po 2 latach od wykonania, darowania lub przedawnienia wykonania kary (art. 46 § 1 KW).',
    risk: 'elevated',
    attachments: [
      'Odpis wyroku lub rozstrzygnięcia o ukaraniu',
      'Dowód wykonania, darowania albo przedawnienia wykonania kary',
      'Korespondencja z organem wykonującym karę, jeżeli ją masz'
    ],
    checklist: [
      'Policz 2 lata od wykonania, darowania lub przedawnienia wykonania kary.',
      'Sprawdź, czy w tym okresie nie popełniono nowego wykroczenia objętego art. 46 § 2 KW.',
      'Jeżeli orzeczono środek karny, zatarcie nie następuje przed jego wykonaniem, darowaniem lub przedawnieniem (art. 46 § 3 KW).',
      'Dołącz odpis wyroku i dowód wykonania kary.',
      'Pamiętaj, że zatarcie następuje z mocy prawa — pismo ma potwierdzić stan, nie go tworzyć.'
    ],
    heading: 'WNIOSEK O STWIERDZENIE ZATARCIA UKARANIA',
    intro:
      'Na podstawie art. 46 § 1 Kodeksu wykroczeń wnoszę o stwierdzenie, że ukaranie wskazane poniżej uważa się za niebyłe.',
    sections: [
      {
        field: f('wyrok', 'Wyrok lub rozstrzygnięcie', 'Sąd lub organ, sygnatura, data i orzeczona kara.'),
        heading: 'Orzeczenie'
      },
      {
        field: f('wykonanie', 'Data wykonania kary', 'Data wykonania, darowania albo przedawnienia wykonania kary.', 'date'),
        heading: 'Wykonanie kary'
      },
      {
        field: f(
          'przebieg',
          'Przebieg okresu po ukaraniu',
          'Czy w ciągu 2 lat popełniono nowe wykroczenie; jakie kary orzeczono.'
        ),
        heading: 'Przebieg okresu'
      }
    ],
    requests: ['stwierdzenie, że ukaranie uważa się za niebyłe'],
    note:
      'jeżeli w okresie 2 lat orzeczono karę za nowe wykroczenie, termin zatarcia może biec od nowej kary (art. 46 § 2 KW). ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne5-kw-przedawnienie-wykonania-kary',
    category: 'Karne',
    title: 'Wniosek o stwierdzenie przedawnienia wykonania kary',
    description:
      'Wniosek o stwierdzenie, że orzeczona kara lub środek karny nie podlegają wykonaniu po upływie 3 lat od uprawomocnienia rozstrzygnięcia (art. 45 § 3 KW).',
    sourceUrl: KW,
    sourceLabel: KW_LABEL,
    legalBasis: [kw('45'), kw('46')],
    authority: 'Sąd, który orzekł karę lub środek karny',
    deadline: '3 lata od uprawomocnienia się rozstrzygnięcia (art. 45 § 3 KW).',
    risk: 'elevated',
    attachments: [
      'Odpis rozstrzygnięcia o ukaraniu',
      'Dowód daty uprawomocnienia się rozstrzygnięcia',
      'Korespondencja dotycząca wykonania kary, jeżeli ją masz'
    ],
    checklist: [
      'Ustal datę uprawomocnienia się rozstrzygnięcia.',
      'Sprawdź, czy nie doszło do przerwania lub zawieszenia biegu przedawnienia.',
      'Wskaż, czy kara lub środek karny były już wykonywane.',
      'Nie mieszaj tego wniosku z przedawnieniem karalności z art. 45 § 1 KW.',
      'Dołącz odpis rozstrzygnięcia i dowód jego uprawomocnienia.'
    ],
    heading: 'WNIOSEK O STWIERDZENIE PRZEDAWNIENIA WYKONANIA KARY',
    intro:
      'Na podstawie art. 45 § 3 Kodeksu wykroczeń wnoszę o stwierdzenie, że orzeczona kara lub środek karny nie podlegają wykonaniu.',
    sections: [
      {
        field: f('rozstrzygniecie', 'Rozstrzygnięcie', 'Sąd lub organ, sygnatura, data i rodzaj orzeczonej kary lub środka.'),
        heading: 'Rozstrzygnięcie'
      },
      {
        field: f('dataUprawomocnienia', 'Data uprawomocnienia', 'Data, od której liczy się 3 lata.', 'date'),
        heading: 'Uprawomocnienie'
      },
      {
        field: f(
          'wykonanie',
          'Dotychczasowe wykonanie',
          'Czy karę lub środek wykonano, w jakiej części i jakie czynności podjął organ.'
        ),
        heading: 'Wykonanie kary'
      }
    ],
    requests: ['stwierdzenie, że orzeczona kara lub środek karny nie podlegają wykonaniu'],
    note:
      'przedawnienie wykonania nie uchyla samego ukarania; skutki dla zatarcia sprawdź w art. 46 KW. ' +
      LAWYER,
    addedIn: BATCH
  }),

  // ——— Kodeks karny skarbowy ———
  buildTemplate({
    id: 'pod5-kks-czynny-zal',
    category: 'Podatki',
    title: 'Zawiadomienie o popełnieniu czynu zabronionego skarbowego i czynny żal',
    description:
      'Zawiadomienie organu ścigania i wniosek o zastosowanie czynnego żalu z art. 16 KKS. Wymaga ujawnienia istotnych okoliczności i uiszczenia należności.',
    sourceUrl: KKS,
    sourceLabel: KKS_LABEL,
    legalBasis: [kks('16')],
    authority: 'Finansowy organ postępowania przygotowawczego albo prokurator',
    deadline:
      'Brak terminu na złożenie; zawiadomienie jest bezskuteczne po rozpoczęciu czynności służbowej lub gdy organ miał już wiadomość o czynie (art. 16 § 5 KKS) — działaj niezwłocznie.',
    risk: 'high',
    attachments: [
      'Dowód uiszczenia należności publicznoprawnej',
      'Dokumenty księgowe i podatkowe dotyczące czynu',
      'Wskazanie osób współdziałających, jeżeli są znane'
    ],
    checklist: [
      'Złóż zawiadomienie, zanim organ rozpocznie kontrolę, czynność sprawdzającą lub przeszukanie (art. 16 § 5 KKS).',
      'Ujawnij istotne okoliczności czynu i osoby współdziałające (art. 16 § 1 KKS).',
      'Uiszcz całą wymagalną należność publicznoprawną w terminie wyznaczonym przez organ (art. 16 § 2 KKS).',
      'Sprawdź wyłączenia z art. 16 § 6 KKS — m.in. kierowanie wykonaniem czynu.',
      'Zachowaj dowód złożenia zawiadomienia i uiszczenia należności.'
    ],
    heading: 'ZAWIADOMIENIE O POPEŁNIENIU CZYNU ZABRONIONEGO SKARBOWEGO I CZYNNY ŻAL',
    intro:
      'Na podstawie art. 16 § 1 Kodeksu karnego skarbowego zawiadamiam o popełnieniu czynu zabronionego skarbowego i wnoszę o zastosowanie czynnego żalu.',
    sections: [
      {
        field: f('czyn', 'Czyn zabroniony', 'Opis czynu: czas, miejsce, sposób działania i jego skutek.'),
        heading: 'Czyn'
      },
      {
        field: f(
          'okolicznosci',
          'Istotne okoliczności czynu',
          'Wszystko, co pozwala organowi wyjaśnić sprawę: mechanizm, dokumenty, okres.'
        ),
        heading: 'Ujawnione okoliczności'
      },
      {
        field: f(
          'osoby',
          'Osoby współdziałające',
          'Wskaż osoby, jeżeli brały udział w czynie. Nie podawaj danych, których nie jesteś pewien.'
        ),
        heading: 'Osoby współdziałające'
      },
      {
        field: f(
          'naleznosc',
          'Uszczuplona należność',
          'Opisz należność i sposób jej uiszczenia. Nie wpisuj kwot, których nie potrafisz udokumentować.'
        ),
        heading: 'Należność publicznoprawna'
      },
      {
        field: f('dowody', 'Dowody', 'Lista dokumentów i dowodów uiszczenia należności.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'przyjęcie zawiadomienia',
      'zastosowanie czynnego żalu z art. 16 § 1 Kodeksu karnego skarbowego',
      'wyznaczenie terminu do uiszczenia wymagalnej należności, jeżeli nie została jeszcze uiszczona'
    ],
    note:
      'czynny żal nie obejmuje sprawcy, który kierował wykonaniem czynu, polecił jego wykonanie osobie zależnej, kierował grupą lub nakłaniał do czynu (art. 16 § 6 KKS). ' +
      LAWYER,
    withSygnatura: false,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'pod5-kks-dobrowolne-poddanie-sie-odpowiedzialnosci',
    category: 'Podatki',
    title: 'Wniosek o dobrowolne poddanie się odpowiedzialności',
    description:
      'Wniosek o zezwolenie na dobrowolne poddanie się odpowiedzialności w sprawie o przestępstwo lub wykroczenie skarbowe (art. 17 i art. 142 KKS).',
    sourceUrl: KKS,
    sourceLabel: KKS_LABEL,
    legalBasis: [kks('17'), kks('142'), kks('143'), kks('18')],
    authority: 'Finansowy organ postępowania przygotowawczego, a następnie sąd',
    deadline:
      'Brak terminu na wniosek; złóż go przed wniesieniem aktu oskarżenia (art. 142 § 1 KKS). Po cofnięciu ponowne złożenie jest niedopuszczalne (art. 144 § 2 KKS).',
    risk: 'high',
    attachments: [
      'Dowody uiszczenia należności publicznoprawnej',
      'Dowody uiszczenia kwoty odpowiadającej najniższej karze grzywny i kosztów',
      'Dokumenty dotyczące przedmiotów objętych przepadkiem'
    ],
    checklist: [
      'Sprawdź, czy czyn nie jest wyłączony z dobrowolnego poddania się odpowiedzialności (art. 17 § 2 KKS).',
      'Uiszcz całą wymagalną należność publicznoprawną, jeżeli doszło do uszczuplenia (art. 17 § 1 pkt 1 KKS).',
      'Przygotuj uiszczenie kwoty odpowiadającej co najmniej najniższej karze grzywny (art. 17 § 1 pkt 2 KKS).',
      'Wyraź zgodę na przepadek przedmiotów w wymaganym zakresie (art. 17 § 1 pkt 3 KKS).',
      'Sprawdź, czy nie złożono interwencji (art. 17 § 2 pkt 3 KKS).'
    ],
    heading: 'WNIOSEK O DOBROWOLNE PODDANIE SIĘ ODPOWIEDZIALNOŚCI',
    intro:
      'Na podstawie art. 142 § 1 w związku z art. 17 § 1 Kodeksu karnego skarbowego wnoszę o zezwolenie na dobrowolne poddanie się odpowiedzialności.',
    sections: [
      {
        field: f('czyn', 'Czyn zabroniony', 'Opis czynu i okoliczności jego popełnienia.'),
        heading: 'Czyn'
      },
      {
        field: f(
          'kwalifikacja',
          'Kwalifikacja prawna',
          'Przepis Kodeksu karnego skarbowego, pod który podpada czyn, oraz informacja, czy to przestępstwo, czy wykroczenie skarbowe.'
        ),
        heading: 'Kwalifikacja'
      },
      {
        field: f(
          'obowiazki',
          'Wykonane obowiązki',
          'Wskaż uiszczenie należności, kwoty tytułem grzywny i kosztów oraz sposób ich udokumentowania.'
        ),
        heading: 'Wykonane obowiązki'
      },
      {
        field: f(
          'przepadek',
          'Przedmioty i zgoda na przepadek',
          'Jakie przedmioty podlegają przepadkowi i w jakim zakresie wyrażasz zgodę.'
        ),
        heading: 'Przepadek'
      },
      {
        field: f(
          'uzasadnienie',
          'Uzasadnienie',
          'Dlaczego wina i okoliczności czynu nie budzą wątpliwości oraz dlaczego wniosek zasługuje na uwzględnienie.'
        ),
        heading: 'Uzasadnienie'
      }
    ],
    requests: [
      'udzielenie zezwolenia na dobrowolne poddanie się odpowiedzialności',
      'orzeczenie kary grzywny w wysokości uiszczonej kwoty',
      'orzeczenie przepadku w zakresie objętym zgodą'
    ],
    note:
      'warunkiem jest uiszczenie należności i innych kwot przed złożeniem wniosku; sprawdź art. 143 KKS. Prawomocny wyrok nie podlega wpisowi do Krajowego Rejestru Karnego (art. 18 § 2 KKS). ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'pod5-kks-odstapienie-od-wymierzenia-kary',
    category: 'Podatki',
    title: 'Wniosek o odstąpienie od wymierzenia kary',
    description:
      'Wniosek o zastosowanie art. 19 KKS — odstąpienie od kary przy spełnieniu przesłanek i uiszczeniu należności.',
    sourceUrl: KKS,
    sourceLabel: KKS_LABEL,
    legalBasis: [kks('19')],
    authority: 'Sąd rozpoznający sprawę o przestępstwo lub wykroczenie skarbowe',
    deadline:
      'Brak terminu; wniosek składa się przed wydaniem wyroku. Jeżeli doszło do uszczuplenia, należność musi być uiszczona w całości przed wyrokiem (art. 19 § 2 KKS).',
    risk: 'high',
    attachments: [
      'Dowód uiszczenia wymagalnej należności publicznoprawnej',
      'Dokumenty o sytuacji osobistej i majątkowej',
      'Dowody okoliczności wskazanych w uzasadnieniu'
    ],
    checklist: [
      'Wskaż, czy sprawa dotyczy przestępstwa, czy wykroczenia skarbowego — przesłanki różnią się (art. 19 § 1 KKS).',
      'Dla przestępstwa: stopień społecznej szkodliwości nie jest znaczny, a czyn jest zagrożony karą do 3 lat lub łagodniejszą.',
      'Dla wykroczenia: szczególne uwzględnienie charakteru czynu i osoby sprawcy.',
      'Uiszcz całą wymagalną należność przed wyrokiem (art. 19 § 2 KKS).',
      'Wskaż, jaki środek karny ma zastąpić karę.'
    ],
    heading: 'WNIOSEK O ODSTĄPIENIE OD WYMIERZENIA KARY',
    intro:
      'Na podstawie art. 19 § 1 Kodeksu karnego skarbowego wnoszę o odstąpienie od wymierzenia kary.',
    sections: [
      {
        field: f('czyn', 'Czyn zabroniony', 'Opis czynu i jego kwalifikacja.'),
        heading: 'Czyn'
      },
      {
        field: f(
          'rodzaj',
          'Rodzaj sprawy',
          'Wybierz właściwy rodzaj.',
          'select',
          ['przestępstwo skarbowe', 'wykroczenie skarbowe']
        ),
        heading: 'Rodzaj sprawy'
      },
      {
        field: f(
          'przeslanki',
          'Przesłanki odstąpienia',
          'Fakty odpowiadające przesłankom z art. 19 § 1 KKS dla wybranego rodzaju sprawy.'
        ),
        heading: 'Uzasadnienie'
      },
      {
        field: f(
          'srodek',
          'Wnioskowany środek karny',
          'Wskaż środek z art. 22 § 2 pkt 2–6 KKS, który ma zastąpić karę.',
          'select',
          [
            'przepadek przedmiotów',
            'ściągnięcie równowartości pieniężnej przepadku przedmiotów',
            'przepadek korzyści majątkowej',
            'zakaz prowadzenia działalności, wykonywania zawodu lub zajmowania stanowiska',
            'podanie wyroku do publicznej wiadomości'
          ]
        ),
        heading: 'Wnioskowany środek'
      },
      {
        field: f(
          'naleznosc',
          'Uiszczenie należności',
          'Wskaż, czy wymagalna należność została uiszczona w całości i czym to udokumentowano.'
        ),
        heading: 'Należność publicznoprawna'
      }
    ],
    requests: [
      'odstąpienie od wymierzenia kary',
      'orzeczenie środka karnego wskazanego we wniosku, jeżeli sąd uzna to za uzasadnione'
    ],
    note:
      'odstąpienie od kary nie oznacza, że czyn nie istnieje; sąd może orzec środek karny. ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'pod5-kks-zazalenie-odmowa-wniosku',
    category: 'Podatki',
    title: 'Zażalenie na odmowę wniesienia wniosku o dobrowolne poddanie się odpowiedzialności',
    description:
      'Zażalenie do organu nadrzędnego na postanowienie finansowego organu postępowania przygotowawczego odmawiające wniesienia wniosku o dobrowolne poddanie się odpowiedzialności (art. 147 KKS).',
    sourceUrl: KKS,
    sourceLabel: KKS_LABEL,
    legalBasis: [kks('147'), kks('17'), kks('143'), kks('144')],
    authority: 'Organ nadrzędny nad finansowym organem postępowania przygotowawczego',
    deadline:
      'Brak terminu w art. 147 KKS; złóż zażalenie niezwłocznie od doręczenia postanowienia — sprawdź pouczenie.',
    risk: 'elevated',
    attachments: [
      'Kopia zaskarżonego postanowienia',
      'Dowód doręczenia postanowienia',
      'Kopia wniosku o dobrowolne poddanie się odpowiedzialności i dowody uiszczenia należności'
    ],
    checklist: [
      'Dołącz kopię postanowienia i dowód doręczenia.',
      'Wskaż, czy odmowa dotyczy spełnienia warunków z art. 17 KKS, czy uiszczenia należności z art. 143 KKS.',
      'Nie używaj tego zażalenia do kwestionowania samej winy — to odrębny tryb.',
      'Sprawdź, czy organ pouczył o zażaleniu; brak pouczenia może mieć skutki dla terminu.',
      'Zachowaj kopię zażalenia i potwierdzenie złożenia.'
    ],
    heading: 'ZAŻALENIE NA POSTANOWIENIE ODMAWIAJĄCE WNIESIENIA WNIOSKU',
    intro:
      'Na podstawie art. 147 Kodeksu karnego skarbowego wnoszę zażalenie na postanowienie odmawiające wniesienia wniosku o udzielenie zezwolenia na dobrowolne poddanie się odpowiedzialności.',
    sections: [
      {
        field: f('postanowienie', 'Zaskarżone postanowienie', 'Organ, data, sygnatura i treść rozstrzygnięcia.'),
        heading: 'Zaskarżone postanowienie'
      },
      {
        field: f('dataDoreczenia', 'Data doręczenia', 'Data, od której liczysz termin wskazany w pouczeniu.', 'date'),
        heading: 'Doręczenie'
      },
      {
        field: f(
          'zarzuty',
          'Zarzuty',
          'Dlaczego odmowa jest niezgodna z art. 17 lub art. 143 KKS. Wskaż fakty i dowody.'
        ),
        heading: 'Zarzuty'
      },
      {
        field: f(
          'wnioski',
          'Wnioski',
          'Czego żądasz od organu nadrzędnego.'
        ),
        heading: 'Wnioski'
      }
    ],
    requests: [
      'uchylenie zaskarżonego postanowienia',
      'przekazanie sprawy do ponownego rozpatrzenia'
    ],
    note:
      'w razie nieuwzględnienia zażalenia stosuje się odpowiednio art. 144 § 3 KKS. ' +
      LAWYER,
    addedIn: BATCH
  })
];
