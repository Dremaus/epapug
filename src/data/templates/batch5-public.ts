import type { LetterTemplate } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 5 (sesja 5, 2026-12-05): prawo publiczne.
 *
 * Zasady partii:
 * - cytujemy wyłącznie artykuły obecne w public/corpus/acts/*.json (weryfikacja skryptem);
 * - nie używamy numerów z indeksem górnym — artykuły z literą (np. 135a) zapisujemy bez indeksu;
 * - nie podajemy kwot ani opłat: ustawy o kosztach i rozporządzeń taryfowych nie ma w korpusie;
 * - świadomie pomijamy tematy już pokryte: ogólne KPA, WSA, dostęp do informacji publicznej,
 *   RODO (dostęp, usunięcie, sprzeciw, skarga), KKW (warunkowe zwolnienie, przerwa), KPKW (mandat, apelacja).
 */

const BATCH = '2026-12-05-s5';

const KONSTYTUCJA = 'https://api.sejm.gov.pl/eli/acts/DU/1997/483/text.pdf?type=U';
const KONSTYTUCJA_LABEL = 'Konstytucja Rzeczypospolitej Polskiej — Dz.U. 1997 nr 78 poz. 483 (API Sejmu)';

const PORD = 'https://api.sejm.gov.pl/eli/acts/DU/2024/1251/text.pdf?type=T';
const PORD_LABEL = 'Prawo o ruchu drogowym — tekst jednolity Dz.U. 2024 poz. 1251 (API Sejmu)';

const UODO = 'https://api.sejm.gov.pl/eli/acts/DU/2019/1781/text.pdf?type=T';
const UODO_LABEL = 'Ustawa o ochronie danych osobowych — tekst jednolity Dz.U. 2019 poz. 1781 (API Sejmu)';

const DIP = 'https://api.sejm.gov.pl/eli/acts/DU/2022/902/text.pdf?type=T';
const DIP_LABEL = 'Ustawa o dostępie do informacji publicznej — tekst jednolity Dz.U. 2022 poz. 902 (API Sejmu)';

const PPSA = 'https://api.sejm.gov.pl/eli/acts/DU/2026/143/text.pdf?type=T';
const PPSA_LABEL = 'Prawo o postępowaniu przed sądami administracyjnymi — tekst jednolity Dz.U. 2026 poz. 143 (API Sejmu)';

const KPKW = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1336/text.pdf?type=T';
const KPKW_LABEL = 'Kodeks postępowania w sprawach o wykroczenia — tekst jednolity Dz.U. 2026 poz. 1336 (API Sejmu)';

const KKW = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1307/text.pdf?type=T';
const KKW_LABEL = 'Kodeks karny wykonawczy — tekst jednolity Dz.U. 2026 poz. 1307 (API Sejmu)';

const KM = 'https://api.sejm.gov.pl/eli/acts/DU/2023/1309/text.pdf?type=T';
const KM_LABEL = 'Kodeks morski — tekst jednolity Dz.U. 2023 poz. 1309 (API Sejmu)';

const KW = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1261/text.pdf?type=T';
const KW_LABEL = 'Kodeks wyborczy — tekst jednolity Dz.U. 2026 poz. 1261 (API Sejmu)';

const PL = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1407/text.pdf?type=T';
const PL_LABEL = 'Prawo lotnicze — tekst jednolity Dz.U. 2026 poz. 1407 (API Sejmu)';

const kon = (article: string) => ({ actSlug: 'konstytucja', actShort: 'Konstytucja RP', article });
const pord = (article: string) => ({ actSlug: 'prawo-o-ruchu-drogowym', actShort: 'PORD', article });
const uodo = (article: string) => ({ actSlug: 'uodo', actShort: 'UODO', article });
const dip = (article: string) => ({ actSlug: 'dostep-do-informacji-publicznej', actShort: 'Ustawa o dostępie do informacji publicznej', article });
const ppsa = (article: string) => ({ actSlug: 'ppsa', actShort: 'PPSA', article });
const kpkw = (article: string) => ({ actSlug: 'kpk-wykroczenia', actShort: 'KPKW', article });
const kkw = (article: string) => ({ actSlug: 'kkw', actShort: 'KKW', article });
const km = (article: string) => ({ actSlug: 'kodeks-morski', actShort: 'Kodeks morski', article });
const kw = (article: string) => ({ actSlug: 'kodeks-wyborczy', actShort: 'Kodeks wyborczy', article });
const pl = (article: string) => ({ actSlug: 'prawo-lotnicze', actShort: 'Prawo lotnicze', article });

function f(
  id: string,
  label: string,
  hint: string,
  type: LetterTemplate['fields'][number]['type'] = 'textarea',
  options?: string[]
): LetterTemplate['fields'][number] {
  return { id, label, hint, type, required: true, ...(options ? { options } : {}) };
}

const LAWYER = 'Sprawa wysokiego ryzyka — skonsultuj pismo z adwokatem lub radcą prawnym.';

export const BATCH5_PUBLIC: LetterTemplate[] = [
  // ——— Konstytucja ———
  buildTemplate({
    id: 'pub5-konst-wniosek-rpo',
    category: 'Administracja',
    title: 'Wniosek do Rzecznika Praw Obywatelskich o pomoc w ochronie praw',
    description:
      'Wniosek do RPO o pomoc w ochronie wolności lub praw naruszonych przez organ władzy publicznej. RPO sam decyduje, czy podejmie sprawę; wniosek nie zastępuje środka prawnego.',
    sourceUrl: KONSTYTUCJA,
    sourceLabel: KONSTYTUCJA_LABEL,
    legalBasis: [kon('80')],
    authority: 'Rzecznik Praw Obywatelskich — Biuro Rzecznika Praw Obywatelskich.',
    deadline:
      'Brak ustawowego terminu na złożenie wniosku do RPO (art. 80 Konstytucji). Sprawdź aktualną ustawę o Rzeczniku Praw Obywatelskich, bo określa tryb i zakres jego pomocy.',
    risk: 'elevated',
    attachments: [
      'Kopie pism i decyzji organów',
      'Dowody naruszenia (dokumenty, korespondencja, zdjęcia)',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż, jakie wolności lub prawa zostały naruszone i przez jaki organ lub jego pracownika.',
      'Opisz dotychczasowe działania: pisma, skargi, odwołania i odpowiedzi organów.',
      'Dołącz kopie dokumentów; oryginałów nie wysyłaj.',
      'Pamiętaj, że RPO sam decyduje o podjęciu sprawy i nie jest Twoim pełnomocnikiem.',
      'Wniosek do RPO nie wstrzymuje terminów do sądu ani do organu — pilnuj ich odrębnie.'
    ],
    heading: 'WNIOSEK DO RZECZNIKA PRAW OBYWATELSKICH',
    intro:
      'Na podstawie art. 80 Konstytucji Rzeczypospolitej Polskiej zwracam się do Rzecznika Praw Obywatelskich o pomoc w ochronie wolności lub praw naruszonych przez organ władzy publicznej.',
    sections: [
      {
        field: f('sprawa', 'Opis sprawy', 'Czego dotyczy sprawa, jaki organ wydał decyzję lub podjął czynność i na jakim etapie jest postępowanie.'),
        heading: 'Sprawa'
      },
      {
        field: f('prawa', 'Naruszone wolności lub prawa', 'Wskaż konkretne prawa lub wolności i wyjaśnij, w jaki sposób zostały naruszone.'),
        heading: 'Naruszenie'
      },
      {
        field: f('dotychczasoweSrodki', 'Dotychczasowe działania', 'Wymień pisma, skargi, odwołania i odpowiedzi organów; podaj daty i sygnatury.'),
        heading: 'Dotychczasowe działania'
      },
      {
        field: f('oczekiwanie', 'Oczekiwana pomoc', 'Wybierz rodzaj pomocy, o którą się zwracasz.', 'select', [
          'podjęcie sprawy i wyjaśnienie okoliczności',
          'wskazanie właściwej drogi prawnej',
          'wystąpienie do organu',
          'inne działania w granicach kompetencji RPO'
        ]),
        heading: 'Oczekiwana pomoc'
      },
      {
        field: f('dokumenty', 'Dokumenty', 'Wymień dokumenty dołączone do wniosku; nie wysyłaj oryginałów.'),
        heading: 'Dokumenty'
      }
    ],
    requests: [
      'rozpatrzenie wniosku i podjęcie działań w zakresie ustawowych kompetencji Rzecznika',
      'poinformowanie mnie o sposobie rozpatrzenia wniosku'
    ],
    note: 'RPO sam ocenia, czy podejmie sprawę; nie zastępuje sądu ani pełnomocnika procesowego.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Prawo o ruchu drogowym ———
  buildTemplate({
    id: 'pub5-pord-zbycie-pojazdu',
    category: 'Administracja',
    title: 'Zawiadomienie o zbyciu pojazdu',
    description:
      'Zawiadomienie starosty o zbyciu pojazdu zarejestrowanego w Polsce. Termin wynosi 30 dni; zawiadomienie pozwala wpisać zmianę właściciela w ewidencji pojazdów.',
    sourceUrl: PORD,
    sourceLabel: PORD_LABEL,
    legalBasis: [pord('78')],
    authority:
      'Starosta właściwy ze względu na miejsce zamieszkania (siedzibę) lub czasowego zamieszkania właściciela; przy przedsiębiorstwie wielozakładowym — starosta właściwy ze względu na miejsce rejestracji pojazdu (art. 78 ust. 2a PORD).',
    deadline:
      'W terminie nieprzekraczającym 30 dni od zbycia pojazdu właściciel ma zawiadomić starostę (art. 78 ust. 2 pkt 1 PORD).',
    risk: 'standard',
    attachments: [
      'Kopia umowy sprzedaży, darowizny lub innego dokumentu przeniesienia własności',
      'Kopia dowodu rejestracyjnego, jeżeli go posiadasz',
      'Potwierdzenie nadania lub złożenia zawiadomienia'
    ],
    checklist: [
      'Zawiadom starostę w terminie nieprzekraczającym 30 dni od zbycia (art. 78 ust. 2 pkt 1 PORD).',
      'Wskaż starostę właściwego ze względu na miejsce zamieszkania lub czasowego zamieszkania (art. 78 ust. 2a PORD).',
      'Przy współwłasności wystarczy zawiadomienie przez jednego współwłaściciela (art. 78 ust. 2b PORD).',
      'Przekaż nabywcy dowód rejestracyjny i zaświadczenie o badaniu technicznym, jeżeli jest wymagane (art. 78 ust. 1 PORD).',
      'Zachowaj kopię zawiadomienia i dowód nadania; sprawdź, czy nabywca zarejestrował pojazd.'
    ],
    heading: 'ZAWIADOMIENIE O ZBYCIU POJAZDU',
    intro:
      'Na podstawie art. 78 ust. 2 pkt 1 Prawa o ruchu drogowym zawiadamiam o zbyciu pojazdu zarejestrowanego na terytorium Rzeczypospolitej Polskiej.',
    sections: [
      {
        field: f('danePojazdu', 'Dane pojazdu', 'Marka, model, numer rejestracyjny i numer VIN pojazdu.', 'text'),
        heading: 'Pojazd'
      },
      {
        field: f('dataZbycia', 'Data zbycia', 'Data przeniesienia własności pojazdu.', 'date'),
        heading: 'Data zbycia'
      },
      {
        field: f('nabywca', 'Nowy właściciel', 'Imię i nazwisko (nazwa) oraz adres nowego właściciela.'),
        heading: 'Nabywca'
      },
      {
        field: f('dokumentPrzeniesienia', 'Dokument przeniesienia własności', 'Umowa sprzedaży, darowizny albo inny dokument przeniesienia własności.', 'text'),
        heading: 'Podstawa zbycia'
      },
      {
        field: f('dowodRejestracyjny', 'Dowód rejestracyjny', 'Wskaż, co stało się z dowodem rejestracyjnym.', 'select', [
          'przekazany nabywcy',
          'zatrzymany — wyjaśnię w uwagach',
          'brak — wyjaśnię w uwagach'
        ]),
        heading: 'Dowód rejestracyjny'
      },
      {
        field: f('uwagi', 'Uwagi', 'Informacje o współwłaścicielach, czasowym wycofaniu pojazdu lub innych okolicznościach.'),
        heading: 'Uwagi'
      }
    ],
    requests: [
      'przyjęcie zawiadomienia o zbyciu pojazdu',
      'wpisanie zmiany właściciela w ewidencji pojazdów'
    ],
    note: 'Zawiadomienie o zbyciu nie przenosi własności — własność przenosi umowa. Sprawdź, czy nabywca zarejestrował pojazd.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'pub5-pord-wyrejestrowanie-pojazdu',
    category: 'Administracja',
    title: 'Wniosek o wyrejestrowanie pojazdu',
    description:
      'Wniosek o wyrejestrowanie pojazdu z powodu przesłanki z art. 79 ust. 1 PORD. Do każdej przesłanki potrzebny jest inny dokument; wyrejestrowanie nie jest zbyciem pojazdu.',
    sourceUrl: PORD,
    sourceLabel: PORD_LABEL,
    legalBasis: [pord('79')],
    authority: 'Organ właściwy ze względu na miejsce ostatniej rejestracji pojazdu (art. 79 ust. 1 PORD).',
    deadline:
      'Brak ustawowego terminu na złożenie wniosku. Sprawdź dokument wymagany dla wybranej przesłanki z art. 79 ust. 1 PORD.',
    risk: 'standard',
    attachments: [
      'Dokument potwierdzający przesłankę wyrejestrowania (np. zaświadczenie o demontażu, zawiadomienie o kradzieży, dokument wywozu)',
      'Kopia dowodu rejestracyjnego',
      'Ewentualne oświadczenie współwłaściciela'
    ],
    checklist: [
      'Wybierz jedną przesłankę z art. 79 ust. 1 PORD — do każdej potrzebny jest inny dokument.',
      'Kradzież wymaga oświadczenia właściciela złożonego pod odpowiedzialnością karną za fałszywe zeznania (art. 79 ust. 1 pkt 2 PORD).',
      'Wskaż organ właściwy ze względu na miejsce ostatniej rejestracji pojazdu (art. 79 ust. 1 PORD).',
      'Sprawdź, czy pojazd ma współwłaścicieli i czy potrzebne jest ich stanowisko.',
      'Przy podstawie z art. 79 ust. 1 pkt 5 sprawdź dodatkowe wymagania z art. 79 ust. 5 PORD.',
      'Zachowaj kopię wniosku i potwierdzenie złożenia.'
    ],
    heading: 'WNIOSEK O WYREJESTROWANIE POJAZDU',
    intro:
      'Na podstawie art. 79 ust. 1 Prawa o ruchu drogowym wnoszę o wyrejestrowanie pojazdu z przyczyny wskazanej niżej.',
    sections: [
      {
        field: f('danePojazdu', 'Dane pojazdu', 'Marka, model, numer rejestracyjny, numer VIN i data ostatniej rejestracji.', 'text'),
        heading: 'Pojazd'
      },
      {
        field: f('podstawa', 'Przesłanka wyrejestrowania', 'Wybierz przesłankę z art. 79 ust. 1 PORD.', 'select', [
          'pkt 1 — przekazanie pojazdu do stacji demontażu lub punktu zbierania pojazdów',
          'pkt 2 — kradzież pojazdu',
          'pkt 3 — wywóz pojazdu z kraju',
          'pkt 4 — zniszczenie (kasacja) pojazdu za granicą',
          'pkt 5 — trwała i zupełna utrata posiadania pojazdu',
          'pkt 6 — przekazanie niekompletnego pojazdu do stacji demontażu lub punktu zbierania pojazdów',
          'pkt 7 — wycofanie pojazdu z obrotu'
        ]),
        heading: 'Przesłanka'
      },
      {
        field: f('dataZdarzenia', 'Data zdarzenia', 'Data kradzieży, demontażu, wywozu albo innego zdarzenia będącego podstawą wniosku.', 'date'),
        heading: 'Data zdarzenia'
      },
      {
        field: f('dokumentPotwierdzajacy', 'Dokument potwierdzający', 'Wskaż dokument i jego dane: zaświadczenie o demontażu, zawiadomienie o kradzieży, dokument wywozu lub inny.'),
        heading: 'Dokument'
      },
      {
        field: f('dowodRejestracyjny', 'Dowód rejestracyjny', 'Wskaż, czy dołączasz dowód rejestracyjny.', 'select', [
          'dołączam',
          'nie posiadam — wyjaśnię w opisie',
          'zatrzymany przez organ'
        ]),
        heading: 'Dowód rejestracyjny'
      },
      {
        field: f('tabliceRejestracyjne', 'Tablice rejestracyjne', 'Wskaż, czy dołączasz tablice rejestracyjne.', 'select', [
          'dołączam',
          'nie posiadam — wyjaśnię w opisie',
          'zatrzymane przez organ'
        ]),
        heading: 'Tablice rejestracyjne'
      }
    ],
    requests: ['wyrejestrowanie pojazdu na podstawie wskazanej przesłanki'],
    note: 'Wyrejestrowanie nie oznacza zbycia ani zniszczenia pojazdu; skutki zależą od wybranej przesłanki.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Ustawa o ochronie danych osobowych ———
  buildTemplate({
    id: 'pub5-uodo-zgloszenie-iod',
    category: 'RODO',
    title: 'Zawiadomienie do Prezesa UODO o wyznaczeniu inspektora ochrony danych',
    description:
      'Zawiadomienie o wyznaczeniu inspektora ochrony danych. Termin wynosi 14 dni; zmiany danych i odwołanie inspektora też trzeba zgłosić w terminie 14 dni.',
    sourceUrl: UODO,
    sourceLabel: UODO_LABEL,
    legalBasis: [uodo('10'), uodo('11')],
    authority: 'Prezes Urzędu Ochrony Danych Osobowych (art. 10 ust. 1 UODO).',
    deadline:
      '14 dni od dnia wyznaczenia inspektora (art. 10 ust. 1 UODO); zmianę danych lub odwołanie zgłasza się w terminie 14 dni od ich zaistnienia (art. 10 ust. 4 UODO).',
    risk: 'elevated',
    attachments: [
      'Kopia decyzji lub innego dokumentu o wyznaczeniu inspektora',
      'Ewentualne pełnomocnictwo do złożenia zawiadomienia w formie elektronicznej'
    ],
    checklist: [
      'Zawiadomienie składa podmiot, który wyznaczył inspektora, w terminie 14 dni od wyznaczenia (art. 10 ust. 1 UODO).',
      'Wskaż imię, nazwisko oraz adres e-mail lub numer telefonu inspektora (art. 10 ust. 1 UODO).',
      'Podaj dane administratora wymagane w art. 10 ust. 3 UODO, w tym REGON, jeżeli został nadany.',
      'O każdej zmianie danych i o odwołaniu inspektora zawiadom w terminie 14 dni (art. 10 ust. 4 UODO).',
      'Udostępnij dane inspektora na stronie internetowej lub w miejscu prowadzenia działalności (art. 11 UODO).'
    ],
    heading: 'ZAWIADOMIENIE O WYZNACZENIU INSPEKTORA OCHRONY DANYCH',
    intro:
      'Na podstawie art. 10 ust. 1 ustawy o ochronie danych osobowych zawiadamiam o wyznaczeniu inspektora ochrony danych.',
    sections: [
      {
        field: f('administrator', 'Administrator lub podmiot przetwarzający', 'Pełna nazwa i adres siedziby podmiotu, który wyznaczył inspektora.'),
        heading: 'Podmiot'
      },
      {
        field: f('inspektor', 'Inspektor ochrony danych', 'Imię i nazwisko inspektora oraz adres e-mail lub numer telefonu.'),
        heading: 'Inspektor'
      },
      {
        field: f('dataWyznaczenia', 'Data wyznaczenia', 'Data, od której inspektor pełni funkcję.', 'date'),
        heading: 'Data wyznaczenia'
      },
      {
        field: f('daneAdministratora', 'Dane administratora', 'REGON, forma prawna i adres prowadzenia działalności — dane wymagane w art. 10 ust. 3 UODO.'),
        heading: 'Dane administratora'
      },
      {
        field: f('podstawaWyznaczenia', 'Podstawa wyznaczenia', 'Kiedy i jakim aktem wewnętrznym wyznaczono inspektora; wskaż zakres jego zadań.'),
        heading: 'Podstawa wyznaczenia'
      },
      {
        field: f('pelnomocnictwo', 'Pełnomocnictwo', 'Jeżeli zawiadomienie składa pełnomocnik — wskaż pełnomocnictwo; w przeciwnym razie wpisz „brak”.', 'text'),
        heading: 'Pełnomocnictwo'
      }
    ],
    requests: [
      'przyjęcie zawiadomienia o wyznaczeniu inspektora ochrony danych',
      'uwzględnienie danych inspektora wskazanych wyżej'
    ],
    note: 'Zawiadomienie dotyczy wyznaczenia inspektora, a nie zgłoszenia naruszenia ochrony danych.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Dostęp do informacji publicznej ———
  buildTemplate({
    id: 'pub5-dip-posiedzenie-kolegialne',
    category: 'Administracja',
    title: 'Wniosek o dostęp do posiedzenia kolegialnego organu pochodzącego z wyborów',
    description:
      'Wniosek o wstęp na posiedzenie kolegialnego organu władzy publicznej pochodzącego z powszechnych wyborów. To odrębne uprawnienie od wniosku o informację publiczną.',
    sourceUrl: DIP,
    sourceLabel: DIP_LABEL,
    legalBasis: [dip('3'), dip('18'), dip('19')],
    authority:
      'Organ, którego posiedzenie ma być dostępne — kolegialny organ władzy publicznej pochodzący z powszechnych wyborów (art. 18 ust. 1 ustawy).',
    deadline:
      'Brak ustawowego terminu na rozpatrzenie wniosku. Organ ma zapewnić lokalowe lub techniczne środki dostępu (art. 18 ust. 3 ustawy); sprawdź harmonogram posiedzeń.',
    risk: 'standard',
    attachments: [
      'Ewentualne pełnomocnictwo',
      'Kopia wniosku dla siebie'
    ],
    checklist: [
      'Wskaż organ kolegialny pochodzący z powszechnych wyborów; dostęp do posiedzeń takich organów jest jawny (art. 18 ust. 1 ustawy).',
      'Podaj datę, godzinę i miejsce posiedzenia oraz jego planowany przebieg.',
      'Organ ma zapewnić lokalowe lub techniczne środki dostępu (art. 18 ust. 3 ustawy).',
      'Ograniczenie dostępu z przyczyn lokalowych lub technicznych nie może prowadzić do nieuzasadnionego zapewnienia dostępu tylko wybranym podmiotom (art. 18 ust. 4 ustawy).',
      'Jeżeli nie ma transmisji, organ udostępnia protokół lub stenogram obrad (art. 19 ustawy).'
    ],
    heading: 'WNIOSEK O DOSTĘP DO POSIEDZENIA',
    intro:
      'Na podstawie art. 3 ust. 1 pkt 3 i art. 18 ustawy o dostępie do informacji publicznej wnoszę o umożliwienie dostępu do posiedzenia wskazanego organu kolegialnego.',
    sections: [
      {
        field: f('posiedzenie', 'Posiedzenie', 'Organ, data, godzina i miejsce posiedzenia.', 'text'),
        heading: 'Posiedzenie'
      },
      {
        field: f('charakter', 'Charakter organu', 'Wskaż, że organ pochodzi z powszechnych wyborów albo jest organem pomocniczym, którego posiedzenia są jawne.', 'text'),
        heading: 'Charakter organu'
      },
      {
        field: f('forma', 'Forma dostępu', 'Wybierz sposób uczestnictwa.', 'select', [
          'udział osobisty',
          'transmisja audiowizualna lub teleinformatyczna'
        ]),
        heading: 'Forma dostępu'
      },
      {
        field: f('liczbaOsob', 'Liczba osób', 'Liczba osób, które chcą uczestniczyć; wpisz „1”, jeżeli tylko Ty.', 'text'),
        heading: 'Liczba osób'
      },
      {
        field: f('potrzeby', 'Potrzeby techniczne lub dostępnościowe', 'Wskaż np. miejsce dla osoby z niepełnosprawnością, dostęp do mikrofonu lub transmisji.'),
        heading: 'Potrzeby'
      }
    ],
    requests: [
      'umożliwienie mi wstępu na wskazane posiedzenie',
      'zapewnienie transmisji audiowizualnej lub teleinformatycznej, jeżeli organ ją zapewnia',
      'udostępnienie protokołu lub stenogramu, jeżeli transmisja nie jest zapewniona'
    ],
    note: 'Dostęp do posiedzenia nie jest tym samym co wniosek o informację publiczną; organ może ograniczyć dostęp ze względów lokalowych lub technicznych.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Prawo o postępowaniu przed sądami administracyjnymi ———
  buildTemplate({
    id: 'pub5-ppsa-skarga-kasacyjna',
    category: 'Administracja',
    title: 'Skarga kasacyjna do Naczelnego Sądu Administracyjnego',
    description:
      'Skarga kasacyjna od wyroku lub postanowienia kończącego postępowanie w WSA. Musi ją sporządzić adwokat lub radca prawny, poza ustawowymi wyjątkami.',
    sourceUrl: PPSA,
    sourceLabel: PPSA_LABEL,
    legalBasis: [ppsa('173'), ppsa('174'), ppsa('175'), ppsa('176'), ppsa('177')],
    authority:
      'Naczelny Sąd Administracyjny; skargę wnosi się do wojewódzkiego sądu administracyjnego, który wydał zaskarżone orzeczenie (art. 173 § 1 i art. 177 § 1 PPSA).',
    deadline:
      '30 dni od doręczenia stronie odpisu orzeczenia z uzasadnieniem (art. 177 § 1 PPSA). Termin jest zawity.',
    risk: 'elevated',
    attachments: [
      'Odpis zaskarżonego orzeczenia z uzasadnieniem',
      'Dowód doręczenia orzeczenia',
      'Ewentualne pełnomocnictwo',
      'Odpis skargi dla stron'
    ],
    checklist: [
      'Skargę kasacyjną sporządza adwokat lub radca prawny, poza wyjątkami z art. 175 § 2–3 PPSA.',
      'Wskaż, czy zaskarżasz orzeczenie w całości, czy w części (art. 176 § 1 pkt 1 PPSA).',
      'Przytocz podstawy kasacyjne i je uzasadnij; mogą to być naruszenie prawa materialnego albo przepisów postępowania (art. 174 i art. 176 § 1 pkt 2 PPSA).',
      'Sformułuj wniosek o uchylenie lub zmianę orzeczenia z oznaczeniem zakresu (art. 176 § 1 pkt 3 PPSA).',
      'Pilnuj terminu 30 dni od doręczenia odpisu orzeczenia z uzasadnieniem (art. 177 § 1 PPSA).',
      'Złóż wniosek o rozprawę albo oświadcz, że zrzekasz się rozprawy (art. 176 § 2 PPSA).'
    ],
    heading: 'SKARGA KASACYJNA',
    intro:
      'Na podstawie art. 173 § 1 w związku z art. 174 i art. 176 Prawa o postępowaniu przed sądami administracyjnymi wnoszę skargę kasacyjną od orzeczenia wskazanego niżej.',
    sections: [
      {
        field: f('zaskarzoneOrzeczenie', 'Zaskarżone orzeczenie', 'Data, sygnatura i rodzaj orzeczenia WSA; wskaż, czy zaskarżasz całość, czy część.'),
        heading: 'Zaskarżone orzeczenie'
      },
      {
        field: f('podstawa', 'Podstawa kasacyjna', 'Wybierz rodzaj naruszenia.', 'select', [
          'naruszenie prawa materialnego',
          'naruszenie przepisów postępowania',
          'oba rodzaje naruszeń'
        ]),
        heading: 'Podstawa kasacyjna'
      },
      {
        field: f('uzasadnienie', 'Uzasadnienie podstaw', 'Przytocz podstawy kasacyjne i wyjaśnij, na czym polega naruszenie oraz jego wpływ na wynik sprawy.'),
        heading: 'Uzasadnienie'
      },
      {
        field: f('zadanie', 'Żądanie', 'Wybierz sposób rozstrzygnięcia, którego żądasz.', 'select', [
          'uchylenie orzeczenia w całości',
          'uchylenie orzeczenia w części',
          'zmiana orzeczenia'
        ]),
        heading: 'Żądanie'
      },
      {
        field: f('rozprawa', 'Rozprawa', 'Wybierz, czy wnosisz o rozprawę.', 'select', [
          'wnoszę o rozpoznanie na rozprawie',
          'zrzekam się rozprawy'
        ]),
        heading: 'Rozprawa'
      }
    ],
    requests: ['uwzględnienie skargi kasacyjnej i rozstrzygnięcie zgodnie z żądaniem wskazanym wyżej'],
    note: 'Skarga kasacyjna jest środkiem od orzeczenia WSA, nie od decyzji administracyjnej. Skargę sporządza co do zasady adwokat lub radca prawny (art. 175 § 1 PPSA).',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'pub5-ppsa-przywrocenie-terminu',
    category: 'Administracja',
    title: 'Przywrócenie terminu w postępowaniu przed sądem administracyjnym',
    description:
      'Wniosek o przywrócenie terminu w postępowaniu sądowoadministracyjnym. Trzeba uprawdopodobnić brak winy i równocześnie dokonać czynności, której termin uchybiono.',
    sourceUrl: PPSA,
    sourceLabel: PPSA_LABEL,
    legalBasis: [ppsa('86'), ppsa('87'), ppsa('88')],
    authority:
      'Sąd, w którym czynność miała być dokonana (art. 87 § 1 PPSA); wniosek o przywrócenie terminu do wniesienia skargi wnosi się za pośrednictwem organu (art. 87 § 3 PPSA).',
    deadline:
      '7 dni od czasu ustania przyczyny uchybienia terminu (art. 87 § 1 PPSA); równocześnie trzeba dokonać czynności, której nie dokonano (art. 87 § 4 PPSA). Po roku przywrócenie jest dopuszczalne tylko wyjątkowo (art. 87 § 5 PPSA).',
    risk: 'elevated',
    attachments: [
      'Dowody uprawdopodobniające brak winy',
      'Czynność, której termin uchybiono (np. skarga, zażalenie)',
      'Dowód nadania lub złożenia wniosku'
    ],
    checklist: [
      'Uprawdopodobnij brak winy w uchybieniu terminu (art. 86 § 1 i art. 87 § 2 PPSA).',
      'Złóż wniosek w ciągu 7 dni od ustania przyczyny uchybienia (art. 87 § 1 PPSA).',
      'Równocześnie dokonaj czynności, której nie dokonano w terminie (art. 87 § 4 PPSA).',
      'Pamiętaj, że przywrócenie nie jest dopuszczalne, jeżeli uchybienie nie wywołuje ujemnych skutków procesowych (art. 86 § 2 PPSA).',
      'Po roku od uchybionego terminu przywrócenie jest dopuszczalne tylko w przypadkach wyjątkowych (art. 87 § 5 PPSA).'
    ],
    heading: 'WNIOSEK O PRZYWRÓCENIE TERMINU',
    intro:
      'Na podstawie art. 86 § 1 w związku z art. 87 Prawa o postępowaniu przed sądami administracyjnymi wnoszę o przywrócenie terminu do dokonania czynności wskazanej niżej.',
    sections: [
      {
        field: f('czynnosc', 'Czynność i uchybiony termin', 'Jaką czynność miałaś/miałeś wykonać i w jakim terminie.', 'text'),
        heading: 'Uchybiony termin'
      },
      {
        field: f('pierwotnyTermin', 'Pierwotny termin', 'Data, do której czynność miała być dokonana.', 'date'),
        heading: 'Pierwotny termin'
      },
      {
        field: f('przyczyna', 'Przyczyna uchybienia i brak winy', 'Opisz przeszkodę i wyjaśnij, dlaczego uchybienie nastąpiło bez Twojej winy.'),
        heading: 'Brak winy'
      },
      {
        field: f('dataUstania', 'Data ustania przyczyny', 'Dzień, w którym przeszkoda ustała — od niego biegnie 7 dni.', 'date'),
        heading: 'Data ustania przyczyny'
      },
      {
        field: f('dowody', 'Dowody', 'Wymień dokumenty lub świadków uprawdopodobniających brak winy.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'przywrócenie terminu do dokonania czynności wskazanej wyżej',
      'przyjęcie załączonej czynności jako dokonanej w terminie'
    ],
    note: 'Przywrócenie terminu nie zawiesza postępowania; sąd może wstrzymać wykonanie orzeczenia (art. 89 PPSA).',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Kodeks postępowania w sprawach o wykroczenia ———
  buildTemplate({
    id: 'pub5-kpkw-uzasadnienie-wyroku',
    category: 'Karne',
    title: 'Wniosek o sporządzenie uzasadnienia wyroku w sprawie o wykroczenie',
    description:
      'Wniosek o sporządzenie i doręczenie uzasadnienia wyroku w sprawie o wykroczenie. Termin 7 dni jest zawity; bez uzasadnienia nie przygotujesz apelacji.',
    sourceUrl: KPKW,
    sourceLabel: KPKW_LABEL,
    legalBasis: [kpkw('35')],
    authority: 'Sąd, który wydał wyrok (art. 35 § 1 KPKW).',
    deadline:
      '7 dni od daty ogłoszenia wyroku — termin zawity (art. 35 § 1 KPKW); przy wyroku zaocznym termin biegnie od daty jego doręczenia (art. 35 § 2 KPKW).',
    risk: 'high',
    attachments: [
      'Kopia wyroku lub dane sprawy',
      'Dowód złożenia wniosku'
    ],
    checklist: [
      'Złóż wniosek w terminie 7 dni od daty ogłoszenia wyroku (art. 35 § 1 KPKW).',
      'Przy wyroku zaocznym termin biegnie od daty jego doręczenia (art. 35 § 2 KPKW).',
      'Wskaż zakres uzasadnienia: całość wyroku albo konkretne rozstrzygnięcia.',
      'Pamiętaj, że apelacja ma własny termin i wymaga uzasadnienia wyroku.',
      'Zachowaj dowód złożenia wniosku i sprawdź, czy sąd doręczył uzasadnienie.',
      LAWYER
    ],
    heading: 'WNIOSEK O SPORZĄDZENIE UZASADNIENIA WYROKU',
    intro:
      'Na podstawie art. 35 § 1 Kodeksu postępowania w sprawach o wykroczenia wnoszę o sporządzenie i doręczenie uzasadnienia wyroku.',
    sections: [
      {
        field: f('dataWyroku', 'Data ogłoszenia wyroku', 'Data ogłoszenia wyroku; przy wyroku zaocznym wskaż datę doręczenia w uwagach.', 'date'),
        heading: 'Wyrok'
      },
      {
        field: f('zakres', 'Zakres uzasadnienia', 'Wybierz zakres, którego dotyczy wniosek.', 'select', [
          'całość wyroku',
          'rozstrzygnięcie o karze',
          'rozstrzygnięcie o środkach karnych',
          'określone punkty wyroku'
        ]),
        heading: 'Zakres'
      },
      {
        field: f('formaDoreczenia', 'Preferowana forma doręczenia', 'Wskaż preferowaną formę; ostatecznie sposób doręczenia określa sąd.', 'select', [
          'poczta na adres',
          'ePUAP',
          'odbiór osobisty w sądzie'
        ]),
        heading: 'Doręczenie'
      },
      {
        field: f('uwagi', 'Uwagi', 'Dodatkowe informacje, np. czy wyrok był zaoczny i kiedy go doręczono.'),
        heading: 'Uwagi'
      }
    ],
    requests: ['sporządzenie uzasadnienia wyroku i doręczenie mi go wraz z odpisem wyroku'],
    note: 'Wniosek o uzasadnienie nie jest apelacją; apelację wnosi się w terminie 7 dni od otrzymania wyroku z uzasadnieniem.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Kodeks karny wykonawczy ———
  buildTemplate({
    id: 'pub5-kkw-skarga-dyrektor-zk',
    category: 'Karne',
    title: 'Skarga na decyzję dyrektora zakładu karnego',
    description:
      'Skarga skazanego do sądu na decyzję dyrektora zakładu karnego lub aresztu śledczego. Termin 7 dni; skargę wnosi się do organu, który wydał decyzję.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('2'), kkw('3'), kkw('7')],
    authority:
      'Dyrektor zakładu karnego lub aresztu śledczego; skargę rozpoznaje sąd penitencjarny (art. 2 pkt 5, art. 3 § 2 i art. 7 KKW).',
    deadline:
      '7 dni od dnia ogłoszenia lub doręczenia decyzji (art. 7 § 3 KKW). Termin jest zawity.',
    risk: 'high',
    attachments: [
      'Kopia zaskarżonej decyzji z uzasadnieniem i pouczeniem',
      'Dowód doręczenia decyzji',
      'Dokumenty potwierdzające zarzuty'
    ],
    checklist: [
      'Zaskarż decyzję dyrektora zakładu karnego lub aresztu śledczego w terminie 7 dni od ogłoszenia lub doręczenia (art. 7 § 3 KKW).',
      'Skargę wnosi się do organu, który wydał decyzję; organ przekazuje ją do sądu, jeżeli nie przychyli się do skargi (art. 7 § 3 KKW).',
      'Wskaż, dlaczego decyzja jest niezgodna z prawem (art. 7 § 1 KKW).',
      'Możesz żądać wstrzymania wykonania decyzji; sąd rozstrzyga o tym na wniosek (art. 7 § 4 KKW).',
      'Pamiętaj, że na postanowienie sądu w sprawie skargi zażalenie nie przysługuje (art. 7 § 5 KKW).',
      LAWYER
    ],
    heading: 'SKARGA NA DECYZJĘ DYREKTORA ZAKŁADU KARNEGO',
    intro:
      'Na podstawie art. 7 § 1 Kodeksu karnego wykonawczego wnoszę skargę na decyzję dyrektora zakładu karnego wskazaną niżej.',
    sections: [
      {
        field: f('sadPenitencjarny', 'Sąd penitencjarny', 'Sąd penitencjarny właściwy ze względu na miejsce pobytu skazanego (art. 3 § 2 KKW).', 'text'),
        heading: 'Sąd'
      },
      {
        field: f('decyzja', 'Zaskarżona decyzja', 'Data, numer i treść decyzji dyrektora zakładu karnego.'),
        heading: 'Decyzja'
      },
      {
        field: f('dataDoreczenia', 'Data ogłoszenia lub doręczenia', 'Data ogłoszenia albo doręczenia decyzji wraz z uzasadnieniem i pouczeniem.', 'date'),
        heading: 'Doręczenie'
      },
      {
        field: f('zarzuty', 'Zarzuty', 'Wskaż, dlaczego decyzja jest niezgodna z prawem. Opisz fakty, nie tylko oceny.'),
        heading: 'Zarzuty'
      },
      {
        field: f('zadanie', 'Żądanie', 'Wybierz sposób rozstrzygnięcia, którego żądasz.', 'select', [
          'uchylenie decyzji',
          'zmiana decyzji',
          'uchylenie decyzji i wstrzymanie jej wykonania'
        ]),
        heading: 'Żądanie'
      }
    ],
    requests: [
      'uchylenie albo zmianę zaskarżonej decyzji',
      'wstrzymanie wykonania decyzji do czasu rozpoznania skargi'
    ],
    note: 'Skarga dotyczy decyzji organów wykonawczych wymienionych w art. 2 pkt 3–6 i 10 KKW, a nie każdego pisma dyrektora zakładu.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Kodeks morski ———
  buildTemplate({
    id: 'pub5-km-protest-morski',
    category: 'Gospodarcze',
    title: 'Zgłoszenie protestu morskiego',
    description:
      'Zgłoszenie protestu morskiego po wypadku statku, osoby na nim przebywającej lub ładunku. Kapitan ma 24 godziny; organ sporządza protokół z zeznań.',
    sourceUrl: KM,
    sourceLabel: KM_LABEL,
    legalBasis: [km('64'), km('66')],
    authority:
      'Izba morska; w porcie, w którym nie ma izby morskiej — sąd rejonowy; za granicą — polski urząd konsularny (art. 64 § 1 Kodeksu morskiego).',
    deadline:
      '24 godziny od chwili przybycia statku do pierwszego portu albo od wypadku, który nastąpił w porcie (art. 64 § 1 Kodeksu morskiego).',
    risk: 'high',
    attachments: [
      'Lista załogi',
      'Dziennik okrętowy',
      'Poświadczony wypis z dziennika okrętowego',
      'Opis okoliczności wypadku, jeżeli dziennik zaginął'
    ],
    checklist: [
      'Zgłoś protest w ciągu 24 godzin od przybycia do pierwszego portu albo od wypadku w porcie (art. 64 § 1 Kodeksu morskiego).',
      'Zgłoś protest izbie morskiej, sądowi rejonowemu w porcie bez izby morskiej albo polskiemu urzędowi konsularnemu za granicą (art. 64 § 1).',
      'Przedłóż listę załogi, dziennik okrętowy i poświadczony wypis z dziennika z opisem wypadku (art. 64 § 2).',
      'Jeżeli dziennik zaginął, przygotuj szczegółowy opis wszystkich okoliczności wypadku (art. 64 § 2).',
      'Zawiadom niezwłocznie Państwową Komisję Badania Wypadków Morskich (art. 66 § 1).',
      'Pamiętaj, że protest morski nie przesądza o winie ani odpowiedzialności — służy zabezpieczeniu dowodów.',
      LAWYER
    ],
    heading: 'ZGŁOSZENIE PROTESTU MORSKIEGO',
    intro:
      'Na podstawie art. 64 § 1 Kodeksu morskiego zgłaszam protest morski z powodu wypadku wskazanego niżej.',
    sections: [
      {
        field: f('statek', 'Statek', 'Nazwa statku, bandera, port macierzysty i numer IMO, jeżeli jest.', 'text'),
        heading: 'Statek'
      },
      {
        field: f('dataWypadku', 'Data i godzina wypadku', 'Data i godzina wypadku; wskaż też godzinę przybycia do pierwszego portu.', 'text'),
        heading: 'Wypadek'
      },
      {
        field: f('miejsceWypadku', 'Miejsce wypadku', 'Port, wody terytorialne, pełne morze — wskaż znane współrzędne lub najbliższy port.', 'text'),
        heading: 'Miejsce'
      },
      {
        field: f('opisWypadku', 'Opis wypadku', 'Przebieg wypadku, warunki pogodowe, podjęte działania i skutki.'),
        heading: 'Opis'
      },
      {
        field: f('szkoda', 'Szkoda', 'Jakiej szkodzie uległ statek, osoba lub ładunek; wskaż znane straty.'),
        heading: 'Szkoda'
      },
      {
        field: f('dokumenty', 'Dokumenty', 'Wymień dokumenty przekazywane organowi: lista załogi, dziennik, wypis, inne.'),
        heading: 'Dokumenty'
      }
    ],
    requests: [
      'przyjęcie protestu morskiego',
      'sporządzenie protokołu z zeznań kapitana i wskazanych członków załogi'
    ],
    note: 'Protest morski nie przesądza o odpowiedzialności cywilnej ani karnej; służy zabezpieczeniu dowodów.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),

  // ——— Kodeks wyborczy ———
  buildTemplate({
    id: 'pub5-kw-protest-sejm',
    category: 'Administracja',
    title: 'Protest wyborczy do Sądu Najwyższego — wybory do Sejmu',
    description:
      'Protest przeciwko ważności wyborów do Sejmu. Termin 7 dni od ogłoszenia wyników; przywrócenie terminu jest niedopuszczalne, a protest musi wskazywać dowody.',
    sourceUrl: KW,
    sourceLabel: KW_LABEL,
    legalBasis: [kw('82'), kw('241'), kw('243')],
    authority: 'Sąd Najwyższy (art. 241 § 1 Kodeksu wyborczego).',
    deadline:
      '7 dni od dnia ogłoszenia wyników wyborów przez Państwową Komisję Wyborczą w Dzienniku Ustaw (art. 241 § 1 Kodeksu wyborczego). Przywrócenie terminu jest niedopuszczalne (art. 243 § 1).',
    risk: 'high',
    attachments: [
      'Dowody wskazane w proteście',
      'Ewentualne zawiadomienie o ustanowieniu pełnomocnika do doręczeń',
      'Kopia protestu dla siebie'
    ],
    checklist: [
      'Protest może dotyczyć ważności wyborów, ważności wyborów w okręgu albo wyboru konkretnej osoby (art. 82 § 1 Kodeksu wyborczego).',
      'Wskaż jedną z dwóch przesłanek: przestępstwo przeciwko wyborom albo naruszenie przepisów o głosowaniu lub ustalaniu wyników, które miało wpływ na wynik (art. 82 § 1).',
      'Złóż protest w terminie 7 dni od ogłoszenia wyników w Dzienniku Ustaw (art. 241 § 1).',
      'Sformułuj zarzuty i przedstaw lub wskaż dowody (art. 241 § 3).',
      'Sprawdź, czy Twoje nazwisko było w dniu wyborów w spisie wyborców w odpowiednim obwodzie (art. 82 § 2–3).',
      'Pamiętaj, że przywrócenie terminu jest niedopuszczalne (art. 243 § 1).',
      'Wyborca przebywający za granicą lub na polskim statku dołącza zawiadomienie o ustanowieniu pełnomocnika do doręczeń w kraju (art. 241 § 2).',
      LAWYER
    ],
    heading: 'PROTEST WYBORCZY',
    intro:
      'Na podstawie art. 82 § 1 i art. 241 Kodeksu wyborczego wnoszę protest przeciwko ważności wyborów do Sejmu.',
    sections: [
      {
        field: f('okreg', 'Okręg wyborczy', 'Numer i nazwa okręgu wyborczego oraz okręgowa komisja wyborcza.', 'text'),
        heading: 'Okręg'
      },
      {
        field: f('charakter', 'Podstawa uprawnienia', 'Wybierz, w jakim charakterze wnosisz protest.', 'select', [
          'wyborca wpisany do spisu wyborców',
          'przewodniczący właściwej komisji wyborczej',
          'pełnomocnik wyborczy'
        ]),
        heading: 'Uprawnienie'
      },
      {
        field: f('umocowanie', 'Umocowanie', 'Jeżeli działasz jako pełnomocnik — wskaż komitet i podstawę umocowania; w przeciwnym razie wpisz „brak”.', 'text'),
        heading: 'Umocowanie'
      },
      {
        field: f('zarzuty', 'Zarzuty', 'Wskaż przestępstwo przeciwko wyborom albo naruszenie przepisów o głosowaniu lub ustalaniu wyników. Opisz, jaki miało wpływ na wynik.'),
        heading: 'Zarzuty'
      },
      {
        field: f('dowody', 'Dowody', 'Wymień dowody i wskaż, co każdy z nich wykazuje.'),
        heading: 'Dowody'
      },
      {
        field: f('pelnomocnikDoreczen', 'Pełnomocnik do doręczeń', 'Imię, nazwisko i adres pełnomocnika do doręczeń w kraju; wypełnij, jeżeli przebywasz za granicą lub na statku.'),
        heading: 'Pełnomocnik do doręczeń'
      }
    ],
    requests: ['rozpoznanie protestu i rozstrzygnięcie o ważności wyborów zgodnie z zarzutami'],
    note: 'Protest wyborczy nie jest skargą na odmowę rejestracji kandydata; takie sprawy mają odrębny tryb (art. 243 § 2).',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Prawo lotnicze ———
  buildTemplate({
    id: 'pub5-pl-zgloszenie-zdarzenia',
    category: 'Administracja',
    title: 'Zgłoszenie zdarzenia lotniczego w systemie obowiązkowym',
    description:
      'Zgłoszenie zdarzenia lotniczego do Państwowej Komisji Badania Wypadków Lotniczych. Termin 72 godziny; zgłoszenie korzysta z ochrony przed odpowiedzialnością pracowniczą.',
    sourceUrl: PL,
    sourceLabel: PL_LABEL,
    legalBasis: [pl('135'), pl('135a'), pl('135e')],
    authority:
      'Państwowa Komisja Badania Wypadków Lotniczych (art. 135 i art. 135a Prawa lotniczego); zgłoszenia dobrowolne przyjmuje Prezes Urzędu Lotnictwa Cywilnego (art. 135c).',
    deadline:
      'Niezwłocznie po zaistnieniu zdarzenia, jednak nie później niż 72 godziny od jego zaistnienia (art. 135a ust. 3 Prawa lotniczego).',
    risk: 'high',
    attachments: [
      'Kopia dokumentacji pokładowej lub meldunku operatora, jeżeli jest dostępna',
      'Zdjęcia, zapisy lub inne materiały dotyczące zdarzenia, jeżeli są dostępne'
    ],
    checklist: [
      'Zgłoś zdarzenie niezwłocznie, nie później niż w ciągu 72 godzin od jego zaistnienia (art. 135a ust. 3 Prawa lotniczego).',
      'Obowiązek dotyczy podmiotów wymienionych w art. 135a ust. 2, m.in. użytkownika lub dowódcy statku powietrznego.',
      'Opisz zdarzenie rzeczowo: typ statku, fazę lotu, skutki i podjęte działania.',
      'Nie zgłaszaj danych osobowych, które nie są potrzebne do wyjaśnienia zdarzenia.',
      'Zgłoszenie nie może być podstawą pociągnięcia pracownika do odpowiedzialności przez pracodawcę (art. 135e).',
      'W razie wypadku z poszkodowanymi najpierw wezwij pomoc, a potem złóż zgłoszenie.',
      LAWYER
    ],
    heading: 'ZGŁOSZENIE ZDARZENIA LOTNICZEGO',
    intro:
      'Na podstawie art. 135a ust. 1 i 2 Prawa lotniczego zgłaszam zdarzenie lotnicze w ramach obowiązkowego systemu zgłaszania.',
    sections: [
      {
        field: f('statekPowietrzny', 'Statek powietrzny', 'Typ, znak rejestracyjny, numer seryjny i operator statku powietrznego.', 'text'),
        heading: 'Statek powietrzny'
      },
      {
        field: f('kategoria', 'Kategoria zdarzenia', 'Wybierz kategorię, która najlepiej opisuje zdarzenie.', 'select', [
          'wypadek lotniczy',
          'poważny incydent lotniczy',
          'incydent lotniczy',
          'inne zdarzenie'
        ]),
        heading: 'Kategoria'
      },
      {
        field: f('dataZdarzenia', 'Data i godzina zdarzenia', 'Data i godzina zdarzenia; wskaż też fazę lotu.', 'text'),
        heading: 'Data zdarzenia'
      },
      {
        field: f('miejsceZdarzenia', 'Miejsce zdarzenia', 'Lotnisko, trasa, współrzędne lub najbliższa miejscowość.', 'text'),
        heading: 'Miejsce'
      },
      {
        field: f('opisZdarzenia', 'Opis zdarzenia', 'Przebieg zdarzenia, warunki i podjęte działania.'),
        heading: 'Opis'
      },
      {
        field: f('skutki', 'Skutki', 'Skutki dla ludzi, statku i środowiska oraz informacja o wezwaniu służb.'),
        heading: 'Skutki'
      }
    ],
    requests: [
      'przyjęcie zgłoszenia zdarzenia lotniczego',
      'wykorzystanie zgłoszenia w badaniu bezpieczeństwa lotów'
    ],
    note: 'Zgłoszenie nie zastępuje zawiadomienia o wypadku do Policji lub innego organu, jeżeli przepisy tego wymagają. W zagrożeniu życia dzwoń pod 112.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  })
];
