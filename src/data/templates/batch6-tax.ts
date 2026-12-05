import type { LetterTemplate, TemplateField } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 6 (sesja 6, 2026-12-05): Ordynacja podatkowa i Prawo przedsiębiorców.
 *
 * Zasady partii:
 * - każda podstawa prawna wskazuje artykuł obecny w public/corpus/acts — bez indeksów górnych;
 * - terminy i skutki przepisane z treści artykułów, nie z pamięci;
 * - brak kwot: szablony opisują czynność, a nie wyliczenie podatku;
 * - pomijamy wzory już istniejące: raty i umorzenie zaległości (art. 67a), odroczenie terminu
 *   (art. 48), wstrzymanie wykonania przy przywróceniu terminu (art. 164) oraz przy skardze
 *   do sądu administracyjnego (art. 239f).
 */

const BATCH = '2026-12-05-s6';

const OP = 'https://api.sejm.gov.pl/eli/acts/DU/2026/622/text.pdf?type=T';
const OP_LABEL = 'Ordynacja podatkowa — tekst jednolity Dz.U. 2026 poz. 622 (API Sejmu)';
const PP = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1484/text.pdf?type=T';
const PP_LABEL = 'Prawo przedsiębiorców — tekst jednolity Dz.U. 2026 poz. 1484 (API Sejmu)';

const op = (article: string) => ({ actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article });
const pp = (article: string) => ({ actSlug: 'prawo-przedsiebiorcow', actShort: 'Prawo przedsiębiorców', article });

function f(id: string, label: string, hint: string, type: TemplateField['type'] = 'textarea', options?: string[]): TemplateField {
  return { id, label, hint, type, required: true, ...(options ? { options } : {}) };
}

export const BATCH6_TAX: LetterTemplate[] = [
  // ——— Ordynacja podatkowa: nadpłata ———
  buildTemplate({
    id: 'pod6-zwrot-nadplaty-77',
    category: 'Podatki',
    title: 'Wniosek o zwrot stwierdzonej nadpłaty podatku',
    description:
      'Nadpłata stwierdzona decyzją podlega zwrotowi co do zasady w terminie 30 dni od wydania decyzji i jest oprocentowana. Wniosek służy wskazaniu rachunku oraz trybu rozliczenia, gdy organ nie dokonał zwrotu z urzędu. Podstawa: art. 77 § 1 pkt 2, art. 76 § 1 i art. 78 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('77'), op('76'), op('78'), op('80')],
    authority: 'Organ podatkowy, który wydał decyzję stwierdzającą nadpłatę albo określającą jej wysokość.',
    deadline:
      'Zwrot następuje w terminie 30 dni od dnia wydania decyzji stwierdzającej nadpłatę lub określającej jej wysokość (art. 77 § 1 pkt 2 Ordynacji podatkowej). Prawo do zwrotu wygasa po upływie 5 lat od końca roku kalendarzowego, w którym upłynął termin zwrotu (art. 80 § 1). Sprawdź datę wydania decyzji i treść pouczenia.',
    risk: 'elevated',
    attachments: [
      'Kopia decyzji stwierdzającej nadpłatę albo określającej jej wysokość',
      'Potwierdzenie numeru rachunku bankowego wskazanego do zwrotu',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Sprawdź, czy decyzja stwierdzająca nadpłatę jest już ostateczna i czy nie wskazano w niej innego trybu zwrotu.',
      'Ustal, czy organ nie zaliczył nadpłaty z urzędu na poczet zaległości, odsetek albo kosztów upomnienia (art. 76 § 1).',
      'Wskaż rachunek bankowy, na który ma nastąpić zwrot; nie podawaj danych zbędnych do rozliczenia.',
      'Policz 30 dni od wydania decyzji, a nie od jej doręczenia — termin liczony jest od daty wydania (art. 77 § 1 pkt 2).',
      'Jeżeli nadpłata nie została zwrócona w terminie, wskaż to we wniosku i żądaj odsetek na podstawie art. 78.'
    ],
    heading: 'WNIOSEK O ZWROT STWIERDZONEJ NADPŁATY',
    intro:
      'Na podstawie art. 77 § 1 pkt 2 w związku z art. 76 § 1 Ordynacji podatkowej wnoszę o zwrot nadpłaty stwierdzonej decyzją wskazaną niżej.',
    sections: [
      { field: f('decyzja', 'Decyzja stwierdzająca nadpłatę', 'Organ, data wydania, numer i okres, którego dotyczy nadpłata.'), heading: 'Decyzja' },
      { field: f('dataDecyzji', 'Data wydania decyzji', 'Od tej daty biegnie termin 30 dni na zwrot.', 'date') },
      { field: f('rachunek', 'Rachunek bankowy do zwrotu', 'Numer rachunku, na który ma nastąpić zwrot.') },
      {
        field: f('sposob', 'Sposób rozliczenia', 'Wybierz, czy chcesz zwrotu na rachunek, czy zaliczenia na poczet wskazanego zobowiązania.', 'select', [
          'zwrot na rachunek bankowy',
          'zaliczenie na poczet wskazanego zobowiązania podatkowego'
        ])
      }
    ],
    requests: [
      'zwrot nadpłaty stwierdzonej decyzją wskazaną wyżej',
      'wypłatę odsetek należnych od nadpłaty zgodnie z art. 78 Ordynacji podatkowej',
      'potwierdzenie dokonania zwrotu albo zaliczenia'
    ],
    note: 'Organ zalicza nadpłatę z urzędu na poczet zaległości, odsetek i kosztów upomnienia, a w razie ich braku zwraca ją z urzędu (art. 76 § 1). Wniosek nie tworzy nowego prawa do nadpłaty — służy jej rozliczeniu.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'pod6-stwierdzenie-nadplaty-75',
    category: 'Podatki',
    title: 'Wniosek o stwierdzenie nadpłaty podatku pobranego przez płatnika',
    description:
      'Podatnik, który kwestionuje zasadność pobrania podatku przez płatnika albo wysokość pobranego podatku, może złożyć wniosek o stwierdzenie nadpłaty. Jeżeli z przepisów wynika obowiązek złożenia zeznania lub deklaracji, składa się je równocześnie z wnioskiem. Podstawa: art. 75 § 1 i § 3 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('75'), op('79'), op('72'), op('78')],
    authority: 'Organ podatkowy właściwy w sprawie stwierdzenia nadpłaty — sprawdź rozporządzenie wydane na podstawie art. 75 § 7 Ordynacji podatkowej.',
    deadline:
      'Wniosek możesz złożyć do upływu terminu przedawnienia zobowiązania podatkowego (art. 79 § 2 Ordynacji podatkowej). Skorygowane zeznanie lub deklarację złóż równocześnie z wnioskiem (art. 75 § 3). Sprawdź termin przedawnienia dla swojego podatku i roku.',
    risk: 'elevated',
    attachments: [
      'Skorygowane zeznanie albo deklaracja za okres objęty wnioskiem',
      'Informacja od płatnika o pobranym podatku, jeżeli ją otrzymałeś',
      'Dowód pobrania podatku, np. wyciąg albo potwierdzenie przelewu',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Wskaż, czy kwestionujesz zasadność pobrania podatku, czy wysokość pobranego podatku (art. 75 § 1).',
      'Ustal, kto jest płatnikiem i za jaki okres pobrał podatek.',
      'Sprawdź, czy jesteś obowiązany złożyć zeznanie lub deklarację — bez skorygowania dokumentu wniosek będzie niekompletny (art. 75 § 3).',
      'Pamiętaj, że jeżeli prawidłowość skorygowanego zeznania nie budzi wątpliwości, organ zwraca nadpłatę bez wydawania decyzji (art. 75 § 4).',
      'Złóż wniosek przed upływem terminu przedawnienia; po jego upływie prawo do złożenia wniosku wygasa (art. 79 § 2).'
    ],
    heading: 'WNIOSEK O STWIERDZENIE NADPŁATY',
    intro:
      'Na podstawie art. 75 § 1 i § 3 Ordynacji podatkowej wnoszę o stwierdzenie nadpłaty podatku pobranego przez płatnika wskazanego niżej.',
    sections: [
      { field: f('podatek', 'Rodzaj podatku i okres', 'Wskaż podatek oraz rok albo okres rozliczeniowy, którego dotyczy pobranie.'), heading: 'Podatek' },
      { field: f('platnik', 'Płatnik', 'Nazwa płatnika, NIP i adres, jeżeli są znane.'), heading: 'Płatnik' },
      { field: f('pobranie', 'Kwestionowane pobranie', 'Wyjaśnij, dlaczego podatek pobrano nienależnie albo w wysokości wyższej od należnej.'), heading: 'Uzasadnienie' },
      { field: f('deklaracja', 'Skorygowane zeznanie albo deklaracja', 'Rodzaj dokumentu, data złożenia i zakres korekty.') }
    ],
    requests: [
      'stwierdzenie nadpłaty podatku wskazanego wyżej',
      'zwrot nadpłaty wraz z oprocentowaniem przewidzianym w art. 78 Ordynacji podatkowej'
    ],
    note: 'Wniosek o stwierdzenie nadpłaty nie może zostać wszczęty w czasie trwania postępowania podatkowego, kontroli podatkowej lub kontroli celno-skarbowej w zakresie objętym tym postępowaniem lub kontrolą (art. 79 § 1).',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Ordynacja podatkowa: zaliczenie wpłaty i zabezpieczenie ———
  buildTemplate({
    id: 'pod6-zaliczenie-wplaty-62',
    category: 'Podatki',
    title: 'Wniosek o zaliczenie wpłaty na poczet wskazanej zaległości podatkowej',
    description:
      'Organ zalicza wpłatę zgodnie ze wskazaniem podatnika, a w sprawie zaliczenia na poczet zaległości podatkowych, odsetek za zwłokę i kosztów upomnienia wydaje na wniosek postanowienie, na które służy zażalenie. Podstawa: art. 62 § 1 i § 4 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('62'), op('236')],
    authority: 'Organ podatkowy, do którego dokonano wpłaty.',
    deadline:
      'Brak terminu na złożenie wniosku — złóż go niezwłocznie po wpłacie. Na postanowienie w sprawie zaliczenia wpłaty służy zażalenie w terminie 7 dni od dnia doręczenia (art. 62 § 4 w związku z art. 236 § 2 Ordynacji podatkowej). Sprawdź pouczenie.',
    risk: 'standard',
    attachments: [
      'Dowód dokonania wpłaty z datą i tytułem przelewu',
      'Kopia deklaracji albo decyzji, której dotyczy zaległość',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Wskaż dokładnie wpłatę: datę, tytuł przelewu i numer dokumentu.',
      'Wskaż zaległość, na której poczet wpłata ma zostać zaliczona: podatek i okres.',
      'Sprawdź, czy nie zachodzi wyłączenie z art. 62 § 6 — nie dotyczy ono jednak zwykłej zaległości w podatku dochodowym.',
      'Pamiętaj, że koszty doręczonego upomnienia są pokrywane w pierwszej kolejności (art. 62 § 1a).',
      'Złóż wniosek, zanim organ zaliczy wpłatę według własnego wyboru albo przedawni zaległość.'
    ],
    heading: 'WNIOSEK O ZALICZENIE WPŁATY',
    intro:
      'Na podstawie art. 62 § 1 i § 4 Ordynacji podatkowej wnoszę o zaliczenie dokonanej wpłaty na poczet zaległości podatkowej wskazanej niżej.',
    sections: [
      { field: f('wplata', 'Wpłata', 'Data wpłaty, tytuł przelewu, numer dokumentu i organ, do którego wpłacono.'), heading: 'Wpłata' },
      { field: f('zaleglosc', 'Zaległość podatkowa', 'Rodzaj podatku, okres i organ właściwy w sprawie zaległości.'), heading: 'Zaległość' },
      { field: f('uzasadnienie', 'Uzasadnienie wskazania', 'Dlaczego wpłata ma zostać zaliczona właśnie na tę zaległość.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'zaliczenie wpłaty wskazanej wyżej na poczet zaległości podatkowej wskazanej wyżej',
      'wydanie postanowienia o zaliczeniu wpłaty na podstawie art. 62 § 4 Ordynacji podatkowej'
    ],
    note: 'Zaliczenie wpłaty na poczet zaległości nie zwalnia z odsetek za zwłokę naliczonych do dnia zapłaty. Sprawdź, czy wpłata nie została już zaliczona na inny tytuł.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'pod6-zabezpieczenie-33d',
    category: 'Podatki',
    title: 'Wniosek o przyjęcie zabezpieczenia wykonania zobowiązania podatkowego',
    description:
      'Strona może złożyć wniosek o przyjęcie zabezpieczenia wykonania zobowiązania w formie gwarancji bankowej lub ubezpieczeniowej, poręczenia banku, weksla, czeku, zastawu rejestrowego, uznania kwoty na rachunku depozytowym albo upoważnienia do rachunku lokaty. Podstawa: art. 33d § 2 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('33d'), op('33'), op('70')],
    authority: 'Organ podatkowy, który wydał decyzję nakładającą obowiązek albo decyzję o zabezpieczeniu.',
    deadline:
      'Brak terminu na złożenie wniosku — złóż go przed podjęciem egzekucji. Jeżeli zabezpieczenie w trybie egzekucyjnym już ustanowiono, przyjęcie zabezpieczenia w formie z art. 33d § 2 powoduje uchylenie lub zmianę zabezpieczenia w zakresie objętym wnioskiem (art. 33d § 4). Sprawdź stan sprawy.',
    risk: 'standard',
    attachments: [
      'Dokument gwarancji, poręczenia albo inny dokument zabezpieczenia',
      'Kopia decyzji, której wykonanie ma być zabezpieczone',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Sprawdź, czy zobowiązanie jest już wymagalne, czy zabezpieczenie dotyczy zobowiązania przed terminem płatności (art. 33 § 1).',
      'Wybierz formę zabezpieczenia spośród wymienionych w art. 33d § 2 — inna forma wymaga odrębnej podstawy.',
      'Wskaż podmiot udzielający zabezpieczenia i opisz dokument, który zostanie złożony.',
      'Pamiętaj, że doręczenie postanowienia o przyjęciu zabezpieczenia zawiesza bieg terminu przedawnienia (art. 70 § 6 pkt 4).',
      'Jeżeli egzekucja już się rozpoczęła, wskaż we wniosku zakres, w jakim zabezpieczenie ma zastąpić ustanowione wcześniej.'
    ],
    heading: 'WNIOSEK O PRZYJĘCIE ZABEZPIECZENIA',
    intro:
      'Na podstawie art. 33d § 2 Ordynacji podatkowej wnoszę o przyjęcie zabezpieczenia wykonania zobowiązania podatkowego w formie wskazanej niżej.',
    sections: [
      { field: f('decyzja', 'Decyzja albo zobowiązanie', 'Organ, data, numer decyzji i rodzaj zobowiązania.'), heading: 'Zobowiązanie' },
      {
        field: f('forma', 'Forma zabezpieczenia', 'Wybierz formę przewidzianą w art. 33d § 2.', 'select', [
          'gwarancja bankowa lub ubezpieczeniowa',
          'poręczenie banku',
          'weksel z poręczeniem wekslowym banku',
          'czek potwierdzony przez krajowy bank wystawcy',
          'zastaw rejestrowy na papierach wartościowych Skarbu Państwa lub NBP',
          'uznanie kwoty na rachunku depozytowym organu podatkowego',
          'upoważnienie do wyłącznego dysponowania środkami na rachunku lokaty terminowej'
        ])
      },
      { field: f('gwarant', 'Podmiot udzielający zabezpieczenia', 'Nazwa banku, ubezpieczyciela albo innego podmiotu oraz dane dokumentu.') },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego proponowana forma zabezpieczenia odpowiada zobowiązaniu.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'przyjęcie zabezpieczenia wykonania zobowiązania w formie wskazanej wyżej',
      'wydanie postanowienia w sprawie przyjęcia zabezpieczenia'
    ],
    note: 'Przyjęcie zabezpieczenia nie oznacza umorzenia ani odroczenia zobowiązania. Jeżeli wniosek zostanie odrzucony, organ może prowadzić zabezpieczenie w trybie przepisów o postępowaniu egzekucyjnym (art. 33d § 3).',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Ordynacja podatkowa: nadzwyczajne wzruszenie decyzji ———
  buildTemplate({
    id: 'pod6-uchylenie-253',
    category: 'Podatki',
    title: 'Wniosek o uchylenie ostatecznej decyzji podatkowej',
    description:
      'Decyzja ostateczna, na mocy której strona nie nabyła prawa, może być uchylona lub zmieniona przez organ, który ją wydał, jeżeli przemawia za tym interes publiczny lub ważny interes podatnika. Podstawa: art. 253 § 1 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('253'), op('256')],
    authority: 'Organ podatkowy, który wydał decyzję ostateczną.',
    deadline:
      'Brak terminu na złożenie wniosku, jednak organ odmawia wszczęcia postępowania, jeżeli żądanie wniesiono po upływie 5 lat od doręczenia decyzji (art. 256 § 1 Ordynacji podatkowej). Sprawdź datę doręczenia i czy nie upłynął ten okres.',
    risk: 'elevated',
    attachments: [
      'Kopia decyzji ostatecznej',
      'Dowód doręczenia decyzji',
      'Dokumenty potwierdzające interes publiczny albo ważny interes podatnika',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Sprawdź, czy decyzja jest ostateczna i czy na jej mocy nie nabyłeś prawa — art. 253 § 1 dotyczy tylko decyzji, na mocy której strona nie nabyła prawa.',
      'Wskaż, czy powołujesz się na interes publiczny, czy na ważny interes podatnika; możesz wskazać oba.',
      'Policz 5 lat od doręczenia decyzji — po tym terminie organ odmawia wszczęcia postępowania (art. 256 § 1).',
      'Opisz konkretne fakty i dokumenty, a nie ogólne przekonanie o niesprawiedliwości rozstrzygnięcia.',
      'Pamiętaj, że uchylenie decyzji nie jest automatyczne — organ bada przesłanki z art. 253 § 1.'
    ],
    heading: 'WNIOSEK O UCHYLENIE OSTATECZNEJ DECYZJI PODATKOWEJ',
    intro:
      'Na podstawie art. 253 § 1 Ordynacji podatkowej wnoszę o uchylenie ostatecznej decyzji podatkowej wskazanej niżej, ponieważ przemawia za tym interes publiczny albo mój ważny interes podatnika.',
    sections: [
      { field: f('decyzja', 'Decyzja ostateczna', 'Organ, data wydania, numer i przedmiot rozstrzygnięcia.'), heading: 'Decyzja' },
      { field: f('dataDoreczenia', 'Data doręczenia decyzji', 'Od tej daty liczony jest 5-letni okres z art. 256 § 1.', 'date') },
      {
        field: f('interes', 'Podstawa wniosku', 'Wybierz interes, na który się powołujesz.', 'select', [
          'interes publiczny',
          'ważny interes podatnika',
          'interes publiczny i ważny interes podatnika'
        ])
      },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Fakty i dokumenty wskazujące na interes oraz potrzebę uchylenia decyzji.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'uchylenie ostatecznej decyzji podatkowej wskazanej wyżej',
      'rozpatrzenie sprawy co do istoty po uchyleniu decyzji'
    ],
    note: 'Uchylenie decyzji na podstawie art. 253 § 1 nie jest wznowieniem postępowania ani stwierdzeniem nieważności. Jeżeli podstawą jest wada decyzji, rozważ wniosek o stwierdzenie nieważności (art. 247) albo o wznowienie postępowania (art. 240).',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'pod6-niewaznosc-247',
    category: 'Podatki',
    title: 'Wniosek o stwierdzenie nieważności decyzji podatkowej',
    description:
      'Organ stwierdza nieważność decyzji ostatecznej dotkniętej jedną z wad z art. 247 § 1, m.in. wydaniem bez podstawy prawnej, z rażącym naruszeniem prawa, z naruszeniem przepisów o właściwości albo skierowaniem do osoby niebędącej stroną. Podstawa: art. 247 § 1 i art. 248 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('247'), op('248'), op('249'), op('252')],
    authority: 'Organ wyższego stopnia; jeżeli decyzję wydał Szef Krajowej Administracji Skarbowej, dyrektor izby administracji skarbowej albo samorządowe kolegium odwoławcze — ten organ (art. 248 § 2 Ordynacji podatkowej).',
    deadline:
      'Brak terminu na złożenie żądania, ale po upływie 5 lat od doręczenia decyzji organ odmawia wszczęcia postępowania (art. 249 § 1 pkt 1 Ordynacji podatkowej). Organ odmawia także, gdy sąd administracyjny oddalił skargę na tę decyzję, chyba że żądanie opiera się na art. 247 § 1 pkt 4 (art. 249 § 1 pkt 2). Sprawdź daty.',
    risk: 'elevated',
    attachments: [
      'Kopia decyzji, której dotyczy wniosek',
      'Dowód doręczenia decyzji',
      'Dokumenty wykazujące wadę wskazaną w art. 247 § 1',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Wskaż jedną lub więcej wad z art. 247 § 1 — bez konkretnej wady wniosek nie ma podstawy.',
      'Sprawdź, czy decyzja jest ostateczna; stwierdzenie nieważności dotyczy decyzji ostatecznej (art. 247 § 1).',
      'Policz 5 lat od doręczenia decyzji — po tym terminie organ odmawia wszczęcia postępowania (art. 249 § 1 pkt 1).',
      'Ustal, czy sąd administracyjny nie oddalił już skargi na tę decyzję (art. 249 § 1 pkt 2).',
      'Rozważ równoczesne żądanie wstrzymania wykonania decyzji na podstawie art. 252 § 1.'
    ],
    heading: 'WNIOSEK O STWIERDZENIE NIEWAŻNOŚCI DECYZJI',
    intro:
      'Na podstawie art. 247 § 1 i art. 248 § 1 Ordynacji podatkowej wnoszę o stwierdzenie nieważności decyzji podatkowej wskazanej niżej.',
    sections: [
      { field: f('decyzja', 'Decyzja ostateczna', 'Organ, data wydania, numer i przedmiot rozstrzygnięcia.'), heading: 'Decyzja' },
      { field: f('dataDoreczenia', 'Data doręczenia decyzji', 'Od tej daty liczony jest 5-letni okres z art. 249 § 1 pkt 1.', 'date') },
      {
        field: f('wada', 'Wada decyzji', 'Wybierz wadę z art. 247 § 1.', 'select', [
          'wydanie z naruszeniem przepisów o właściwości',
          'wydanie bez podstawy prawnej',
          'wydanie z rażącym naruszeniem prawa',
          'rozstrzygnięcie sprawy już rozstrzygniętej inną decyzją ostateczną',
          'skierowanie do osoby niebędącej stroną w sprawie',
          'trwała niewykonalność w dniu wydania',
          'wada powodująca nieważność na mocy wyraźnego przepisu prawa',
          'wykonanie wywołałoby czyn zagrożony karą'
        ])
      },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Fakty i dokumenty wykazujące wskazaną wadę.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'stwierdzenie nieważności decyzji wskazanej wyżej',
      'wstrzymanie wykonania decyzji do czasu rozstrzygnięcia sprawy na podstawie art. 252 § 1 Ordynacji podatkowej'
    ],
    note: 'Stwierdzenie nieważności nie zawsze prowadzi do ponownego rozstrzygnięcia co do istoty — organ może odmówić, jeżeli nowa decyzja nie mogłaby zapaść z powodu upływu terminów z art. 68, 70 lub 118 (art. 247 § 2).',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'pod6-wznowienie-240',
    category: 'Podatki',
    title: 'Wniosek o wznowienie postępowania podatkowego',
    description:
      'Postępowanie zakończone decyzją ostateczną wznawia się m.in. wtedy, gdy wyjdą na jaw nowe okoliczności lub dowody, strona bez własnej winy nie brała udziału w postępowaniu albo decyzja została wydana w wyniku przestępstwa. Podstawa: art. 240 § 1 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('240'), op('241'), op('243'), op('244'), op('245')],
    authority: 'Organ, który wydał decyzję w ostatniej instancji (art. 244 § 1 Ordynacji podatkowej).',
    deadline:
      'Co do zasady brak terminu na złożenie wniosku. Przy przesłance z art. 240 § 1 pkt 4 wniosek składa się w terminie miesiąca od powzięcia wiadomości o wydaniu decyzji, a przy pkt 8 lub 11 — w terminie miesiąca od wejścia w życie orzeczenia Trybunału Konstytucyjnego albo publikacji sentencji orzeczenia Trybunału Sprawiedliwości Unii Europejskiej (art. 241 § 2). Sprawdź przesłankę.',
    risk: 'elevated',
    attachments: [
      'Kopia decyzji ostatecznej',
      'Dowody nowych okoliczności lub nowych dowodów',
      'Dokument potwierdzający datę powzięcia wiadomości albo publikacji orzeczenia',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Wskaż konkretną przesłankę z art. 240 § 1 — bez niej wniosek zostanie rozpoznany jako bezpodstawny.',
      'Pamiętaj, że nowe dowody musiały istnieć w dniu wydania decyzji i być nieznane organowi (art. 240 § 1 pkt 5).',
      'Przy przesłance z pkt 4 wykaż, że nie brałeś udziału w postępowaniu bez własnej winy.',
      'Policz miesięczny termin, jeżeli powołujesz się na pkt 4, 8 lub 11 (art. 241 § 2).',
      'Rozważ żądanie wstrzymania wykonania decyzji na podstawie art. 246 § 1.'
    ],
    heading: 'WNIOSEK O WZNOWIENIE POSTĘPOWANIA',
    intro:
      'Na podstawie art. 240 § 1 i art. 241 § 1 Ordynacji podatkowej wnoszę o wznowienie postępowania zakończonego decyzją ostateczną wskazaną niżej.',
    sections: [
      { field: f('decyzja', 'Decyzja ostateczna', 'Organ, data wydania, numer i przedmiot rozstrzygnięcia.'), heading: 'Decyzja' },
      {
        field: f('przeslanka', 'Przesłanka wznowienia', 'Wybierz przesłankę z art. 240 § 1.', 'select', [
          'dowody okazały się fałszywe',
          'decyzja wydana w wyniku przestępstwa',
          'decyzja wydana przez pracownika lub organ podlegający wyłączeniu',
          'strona bez własnej winy nie brała udziału w postępowaniu',
          'nowe okoliczności lub nowe dowody nieznane organowi',
          'uchylenie, zmiana lub stwierdzenie nieważności decyzji stanowiącej podstawę',
          'orzeczenie Trybunału Konstytucyjnego o niezgodności przepisu',
          'orzeczenie Trybunału Sprawiedliwości Unii Europejskiej mające wpływ na decyzję',
          'inna przesłanka z art. 240 § 1'
        ])
      },
      { field: f('okolicznosci', 'Okoliczności uzasadniające wznowienie', 'Opisz fakty i dowody odpowiadające wybranej przesłance z art. 240 § 1.'), heading: 'Uzasadnienie' },
      { field: f('termin', 'Data powzięcia wiadomości', 'Data powzięcia wiadomości o decyzji albo publikacji orzeczenia — jeżeli termin miesięczny ma zastosowanie.', 'date') }
    ],
    requests: [
      'wznowienie postępowania zakończonego decyzją wskazaną wyżej',
      'uchylenie decyzji w zakresie objętym wskazaną przesłanką i rozstrzygnięcie co do istoty'
    ],
    note: 'Wznowienie następuje w drodze postanowienia, a odmowa wznowienia — w drodze decyzji (art. 243 § 1 i § 3). Samo złożenie wniosku nie wstrzymuje wykonania decyzji; wstrzymanie wymaga odrębnego żądania (art. 246 § 1).',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'pod6-wstrzymanie-246',
    category: 'Podatki',
    title: 'Wniosek o wstrzymanie wykonania decyzji podatkowej w postępowaniu nadzwyczajnym',
    description:
      'Organ właściwy w sprawie wznowienia postępowania albo stwierdzenia nieważności wstrzymuje wykonanie decyzji z urzędu lub na żądanie strony, jeżeli zachodzi prawdopodobieństwo jej uchylenia albo stwierdzenia nieważności. Podstawa: art. 246 § 1 i art. 252 § 1 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('246'), op('252')],
    authority: 'Organ właściwy w sprawie wznowienia postępowania (art. 244) albo stwierdzenia nieważności decyzji (art. 248).',
    deadline:
      'Brak odrębnego terminu — złóż żądanie razem z wnioskiem o wznowienie postępowania albo o stwierdzenie nieważności. Wstrzymanie jest fakultatywne: organ wstrzymuje wykonanie, jeżeli okoliczności wskazują na prawdopodobieństwo uchylenia decyzji (art. 246 § 1) albo na prawdopodobieństwo wystąpienia wady z art. 247 § 1 (art. 252 § 1). Sprawdź, czy wniosek główny został już złożony.',
    risk: 'elevated',
    attachments: [
      'Kopia decyzji, której wykonanie ma zostać wstrzymane',
      'Kopia wniosku o wznowienie postępowania albo o stwierdzenie nieważności',
      'Dokumenty wskazujące na prawdopodobieństwo uchylenia decyzji',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Wskaż, w jakim postępowaniu składasz żądanie: o wznowienie postępowania czy o stwierdzenie nieważności.',
      'Dołącz kopię wniosku głównego — żądanie wstrzymania bez niego jest oderwane od sprawy.',
      'Opisz okoliczności wskazujące na prawdopodobieństwo uchylenia decyzji albo wystąpienia wady z art. 247 § 1.',
      'Pamiętaj, że wstrzymanie nie jest automatyczne i nie oznacza uchylenia decyzji.',
      'Sprawdź, czy organ nie prowadzi już egzekucji; wstrzymanie wykonania decyzji nie zawsze wstrzymuje czynności egzekucyjne.'
    ],
    heading: 'WNIOSEK O WSTRZYMANIE WYKONANIA DECYZJI',
    intro:
      'Na podstawie art. 246 § 1 albo art. 252 § 1 Ordynacji podatkowej wnoszę o wstrzymanie wykonania decyzji wskazanej niżej do czasu rozstrzygnięcia sprawy.',
    sections: [
      { field: f('decyzja', 'Decyzja', 'Organ, data wydania, numer i przedmiot rozstrzygnięcia.'), heading: 'Decyzja' },
      {
        field: f('postepowanie', 'Postępowanie', 'Wskaż, w jakim postępowaniu składasz żądanie.', 'select', [
          'wznowienie postępowania',
          'stwierdzenie nieważności decyzji'
        ])
      },
      { field: f('prawdopodobienstwo', 'Prawdopodobieństwo uchylenia albo stwierdzenia nieważności', 'Okoliczności i dowody wskazujące, że decyzja zostanie uchylona albo uznana za nieważną.'), heading: 'Uzasadnienie' },
      { field: f('skutki', 'Skutki wykonania decyzji', 'Co się stanie, jeżeli decyzja zostanie wykonana przed rozstrzygnięciem.'), heading: 'Skutki' }
    ],
    requests: [
      'wstrzymanie wykonania decyzji wskazanej wyżej do czasu rozstrzygnięcia postępowania',
      'wydanie postanowienia w sprawie wstrzymania wykonania decyzji'
    ],
    note: 'Na postanowienie w sprawie wstrzymania wykonania decyzji służy zażalenie, chyba że postanowienie wydał Szef Krajowej Administracji Skarbowej, dyrektor izby administracji skarbowej, naczelnik urzędu celno-skarbowego albo samorządowe kolegium odwoławcze (art. 246 § 2, art. 252 § 2).',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Ordynacja podatkowa: interpretacja ogólna ———
  buildTemplate({
    id: 'pod6-interpretacja-ogolna-14a',
    category: 'Podatki',
    title: 'Wniosek o wydanie interpretacji ogólnej przepisów prawa podatkowego',
    description:
      'Minister właściwy do spraw finansów publicznych wydaje interpretację ogólną z urzędu lub na wniosek, jeżeli przepisy prawa podatkowego są stosowane niejednolicie w decyzjach, postanowieniach i interpretacjach indywidualnych w takich samych stanach faktycznych lub prawnych. Podstawa: art. 14a § 1 pkt 1 i § 2 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('14a')],
    authority: 'Minister właściwy do spraw finansów publicznych.',
    deadline:
      'Brak terminu na złożenie wniosku. Minister pozostawia wniosek bez rozpatrzenia, jeżeli nie są spełnione warunki z art. 14a § 2 i § 3 albo zagadnienie jest już przedmiotem interpretacji ogólnej i stan prawny się nie zmienił (art. 14a § 4). Na postanowienie o pozostawieniu wniosku bez rozpatrzenia służy zażalenie (art. 14a § 5). Sprawdź aktualne interpretacje ogólne.',
    risk: 'standard',
    attachments: [
      'Kopie decyzji, postanowień albo interpretacji indywidualnych o niejednolitym stosowaniu przepisów',
      'Zestawienie sygnatur i dat rozstrzygnięć',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Wskaż przepisy prawa podatkowego wymagające interpretacji ogólnej (art. 14a § 2 pkt 1).',
      'Wskaż co najmniej dwa rozstrzygnięcia w takich samych stanach faktycznych lub prawnych, w których przepisy zastosowano niejednolicie (art. 14a § 2 pkt 2).',
      'Sprawdź, czy w sprawach wskazanych we wniosku nie toczy się postępowanie podatkowe, kontrola podatkowa albo kontrola celno-skarbowa i czy nie wniesiono odwołania lub zażalenia (art. 14a § 3).',
      'Uzasadnij, dlaczego wydanie interpretacji ogólnej jest konieczne dla jednolitego stosowania prawa.',
      'Pamiętaj, że z wnioskiem nie może wystąpić organ administracji publicznej (art. 14a § 1b).'
    ],
    heading: 'WNIOSEK O WYDANIE INTERPRETACJI OGÓLNEJ',
    intro:
      'Na podstawie art. 14a § 1 pkt 1 i § 2 Ordynacji podatkowej wnoszę o wydanie interpretacji ogólnej przepisów prawa podatkowego wskazanych niżej.',
    sections: [
      { field: f('zagadnienie', 'Zagadnienie', 'Opisz zagadnienie, którego dotyczy wniosek.'), heading: 'Zagadnienie' },
      { field: f('przepisy', 'Przepisy wymagające interpretacji', 'Wskaż ustawę, artykuły i paragrafy.'), heading: 'Przepisy' },
      { field: f('niejednolitosc', 'Niejednolite stosowanie', 'Wskaż decyzje, postanowienia i interpretacje indywidualne oraz różne sposoby zastosowania przepisów.'), heading: 'Niejednolite stosowanie' },
      { field: f('uzasadnienie', 'Uzasadnienie konieczności interpretacji ogólnej', 'Wyjaśnij, dlaczego sprawa wymaga rozstrzygnięcia o charakterze ogólnym.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'wydanie interpretacji ogólnej wskazanych przepisów prawa podatkowego',
      'opublikowanie interpretacji ogólnej w trybie przewidzianym w Ordynacji podatkowej'
    ],
    note: 'Interpretacja ogólna nie rozstrzyga indywidualnej sprawy i nie zastępuje interpretacji indywidualnej z art. 14b. Jeżeli potrzebujesz wiążącej odpowiedzi dla swojej sprawy, rozważ odrębny wniosek o interpretację indywidualną.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Prawo przedsiębiorców ———
  buildTemplate({
    id: 'biz6-pp-objaśnienia-33',
    category: 'Podatki',
    title: 'Wniosek do Rzecznika MŚP o wystąpienie z wnioskiem o objaśnienia prawne',
    description:
      'Rzecznik Małych i Średnich Przedsiębiorców może wystąpić do właściwego ministra o wydanie objaśnień prawnych dotyczących praktycznego stosowania przepisów regulujących podejmowanie, wykonywanie lub zakończenie działalności gospodarczej. Podstawa: art. 33 ust. 1 Prawa przedsiębiorców; art. 16.',
    sourceUrl: PP,
    sourceLabel: PP_LABEL,
    legalBasis: [pp('33'), pp('16')],
    authority: 'Rzecznik Małych i Średnich Przedsiębiorców.',
    deadline:
      'Brak ustawowego terminu na złożenie wniosku do Rzecznika. Art. 33 Prawa przedsiębiorców nie określa terminu rozpatrzenia wystąpienia przez ministra — sprawdź informacje Rzecznika oraz przepisy o jego działaniu.',
    risk: 'standard',
    attachments: [
      'Opis działalności gospodarczej i stanu faktycznego',
      'Zestawienie rozbieżnych interpretacji albo praktyki organów',
      'Kopie pism organów, jeżeli je posiadasz'
    ],
    checklist: [
      'Wskaż przepisy regulujące podejmowanie, wykonywanie albo zakończenie działalności gospodarczej, które wymagają objaśnienia.',
      'Opisz rozbieżności w praktyce stosowania przepisów i wskaż konkretne przykłady.',
      'Wyjaśnij, dlaczego sprawa ma znaczenie dla grupy przedsiębiorców, a nie tylko dla Twojej indywidualnej sprawy.',
      'Pamiętaj, że objaśnienia prawne wydaje właściwy minister, a Rzecznik występuje z wnioskiem — nie rozstrzyga sprawy samodzielnie (art. 33 ust. 1).',
      'Nie traktuj objaśnień prawnych jak interpretacji indywidualnej; nie wiążą one organu w Twojej sprawie.'
    ],
    heading: 'WNIOSEK O WYSTĄPIENIE O OBJAŚNIENIA PRAWNE',
    intro:
      'Na podstawie art. 33 ust. 1 w związku z art. 16 Prawa przedsiębiorców wnoszę o wystąpienie do właściwego ministra z wnioskiem o wydanie objaśnień prawnych wskazanych niżej.',
    sections: [
      { field: f('dzialalnosc', 'Działalność gospodarcza', 'Opisz przedmiot i etap działalności oraz miejsce wykonywania.'), heading: 'Działalność' },
      { field: f('przepisy', 'Przepisy wymagające objaśnienia', 'Wskaż ustawę, artykuły i praktyczny problem.'), heading: 'Przepisy' },
      { field: f('rozbieznosci', 'Rozbieżności w stosowaniu', 'Wskaż różne stanowiska organów albo interpretacje tych samych przepisów.'), heading: 'Rozbieżności' },
      { field: f('uzasadnienie', 'Znaczenie dla przedsiębiorców', 'Wyjaśnij, jakiej pewności prawa oczekujesz i dlaczego problem jest powtarzalny.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'wystąpienie do właściwego ministra z wnioskiem o wydanie objaśnień prawnych wskazanych przepisów',
      'poinformowanie mnie o sposobie rozpatrzenia wystąpienia'
    ],
    note: 'Objaśnienia prawne są zamieszczane w Biuletynie Informacji Publicznej (art. 33 ust. 3 Prawa przedsiębiorców), ale nie stanowią interpretacji indywidualnej i nie rozstrzygają Twojej sprawy.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),

  // ——— Ordynacja podatkowa: kary porządkowe i potrącenie ———
  buildTemplate({
    id: 'pod6-kara-porzadkowa-262',
    category: 'Podatki',
    title: 'Wniosek o uchylenie kary porządkowej w postępowaniu podatkowym',
    description:
      'Ukarany może w terminie 7 dni od doręczenia postanowienia o nałożeniu kary porządkowej złożyć wniosek o uznanie niestawiennictwa lub niewykonania obowiązku za usprawiedliwione i uchylenie postanowienia. Podstawa: art. 262 § 6 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('262'), op('263')],
    authority: 'Organ podatkowy, który nałożył karę porządkową.',
    deadline:
      'Wniosek składa się w terminie 7 dni od dnia doręczenia postanowienia o nałożeniu kary porządkowej (art. 262 § 6 Ordynacji podatkowej). Termin płatności kary wynosi 7 dni od doręczenia tego postanowienia (art. 262 § 5a). Sprawdź datę doręczenia i pouczenie.',
    risk: 'elevated',
    attachments: [
      'Kopia postanowienia o nałożeniu kary porządkowej',
      'Dowód doręczenia postanowienia',
      'Dokumenty potwierdzające przyczynę niestawiennictwa lub niewykonania obowiązku'
    ],
    checklist: [
      'Sprawdź, czy wniosek dotyczy kary porządkowej z art. 262 § 1, a nie innej sankcji.',
      'Policz 7 dni od doręczenia postanowienia — po tym terminie wniosek nie zostanie rozpatrzony w tym trybie.',
      'Opisz konkretną przyczynę niestawiennictwa albo niewykonania obowiązku, z datami.',
      'Dołącz dokumenty potwierdzające przyczynę, np. zaświadczenie lekarskie albo dowód awarii systemu.',
      'Pamiętaj, że na postanowienie o odmowie uchylenia kary służy zażalenie (art. 263 § 2).'
    ],
    heading: 'WNIOSEK O UCHYLENIE KARY PORZĄDKOWEJ',
    intro:
      'Na podstawie art. 262 § 6 Ordynacji podatkowej wnoszę o uznanie niestawiennictwa lub niewykonania obowiązku za usprawiedliwione i uchylenie postanowienia o nałożeniu kary porządkowej.',
    sections: [
      { field: f('postanowienie', 'Postanowienie o nałożeniu kary', 'Organ, data wydania i numer postanowienia.'), heading: 'Postanowienie' },
      { field: f('dataDoreczenia', 'Data doręczenia postanowienia', 'Od tej daty biegnie termin 7 dni.', 'date') },
      { field: f('przyczyna', 'Przyczyna niestawiennictwa lub niewykonania', 'Opisz, co uniemożliwiło stawiennictwo albo wykonanie obowiązku.'), heading: 'Uzasadnienie' },
      { field: f('dowody', 'Dowody', 'Wskaż dokumenty potwierdzające przyczynę.'), heading: 'Dowody' }
    ],
    requests: [
      'uznanie niestawiennictwa lub niewykonania obowiązku za usprawiedliwione',
      'uchylenie postanowienia o nałożeniu kary porządkowej'
    ],
    note: 'Wniosek nie wstrzymuje automatycznie wykonania postanowienia o nałożeniu kary. Sprawdź, czy organ odroczył termin płatności albo czy kara została już wyegzekwowana.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'pod6-potracenie-64',
    category: 'Podatki',
    title: 'Wniosek o potrącenie zobowiązania podatkowego z wierzytelnością wobec Skarbu Państwa',
    description:
      'Na wniosek podatnika zobowiązania i zaległości podatkowe wraz z odsetkami za zwłokę w podatkach stanowiących dochód budżetu państwa podlegają potrąceniu z wzajemną, bezsporną i wymagalną wierzytelnością podatnika wobec Skarbu Państwa z tytułów wskazanych w art. 64 § 1. Podstawa: art. 64 § 1 i § 4 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('64')],
    authority: 'Organ podatkowy właściwy w sprawie zobowiązania podatkowego.',
    deadline:
      'Brak terminu na złożenie wniosku — złóż go, gdy wierzytelność jest bezsporna i wymagalna. Potrącenie następuje z dniem złożenia wniosku, który został uwzględniony (art. 64 § 5 pkt 1). Odmowa potrącenia następuje w drodze decyzji (art. 64 § 6), a samo potrącenie — w drodze postanowienia, na które służy zażalenie (art. 64 § 6a). Sprawdź tytuł wierzytelności.',
    risk: 'standard',
    attachments: [
      'Dokument potwierdzający wierzytelność, np. prawomocny wyrok, ugoda albo umowa',
      'Dowód bezsporności i wymagalności wierzytelności',
      'Kopia decyzji albo deklaracji dotyczącej zobowiązania podatkowego',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Sprawdź, czy wierzytelność należy do zamkniętego katalogu tytułów z art. 64 § 1 lub § 2.',
      'Wykaż, że wierzytelność jest wzajemna, bezsporna i wymagalna.',
      'Wskaż zobowiązanie podatkowe albo zaległość, która ma zostać potrącona.',
      'Pamiętaj, że potrącenie obejmuje podatki stanowiące dochód budżetu państwa — nie wszystkie zobowiązania podatkowe.',
      'Jeżeli chcesz zaliczyć wierzytelność na poczet przyszłych zobowiązań, wskaż to wprost (art. 64 § 4).'
    ],
    heading: 'WNIOSEK O POTRĄCENIE',
    intro:
      'Na podstawie art. 64 § 1 i § 4 Ordynacji podatkowej wnoszę o potrącenie zobowiązania podatkowego wskazanego niżej z przysługującą mi wierzytelnością wobec Skarbu Państwa.',
    sections: [
      { field: f('zobowiazanie', 'Zobowiązanie podatkowe', 'Rodzaj podatku, okres, organ właściwy i podstawa powstania zobowiązania.'), heading: 'Zobowiązanie' },
      { field: f('wierzytelnosc', 'Wierzytelność wobec Skarbu Państwa', 'Wskaż tytuł z art. 64 § 1 lub § 2 oraz dokument, z którego wynika wierzytelność.'), heading: 'Wierzytelność' },
      {
        field: f('zakres', 'Zakres potrącenia', 'Wybierz sposób rozliczenia.', 'select', [
          'potrącenie z zaległością podatkową',
          'potrącenie z bieżącym zobowiązaniem podatkowym',
          'zaliczenie na poczet przyszłych zobowiązań podatkowych'
        ])
      },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Wyjaśnij, dlaczego wierzytelność jest bezsporna i wymagalna oraz dlaczego potrącenie jest zasadne.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'potrącenie zobowiązania podatkowego wskazanego wyżej z wierzytelnością wskazaną wyżej',
      'wydanie postanowienia o potrąceniu na podstawie art. 64 § 6a Ordynacji podatkowej'
    ],
    note: 'Potrącenie nie obejmuje wszystkich wierzytelności — sprawdź zamknięty katalog tytułów w art. 64 § 1 i § 2. Jeżeli organ odmówi potrącenia, wydaje decyzję (art. 64 § 6); sprawdź pouczenie o środkach zaskarżenia.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  })
];
