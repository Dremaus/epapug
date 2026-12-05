import type { LetterTemplate } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 6 (sesja 6, 2026-12-05): prawo publiczne — uzupełnienie partii 5.
 *
 * Zasady partii:
 * - cytujemy wyłącznie artykuły obecne w public/corpus/acts/*.json (weryfikacja skryptem);
 * - artykuły z literą zapisujemy bez indeksu górnego (np. 135a, 100ak);
 * - nie podajemy kwot ani opłat;
 * - świadomie pomijamy tematy już pokryte w partii 5 i w administrative.ts:
 *   skarga kasacyjna PPSA, uzasadnienie wyroku KPKW, skarga na decyzję dyrektora ZK,
 *   protest wyborczy, zgłoszenie zdarzenia lotniczego, ogólna skarga do WSA,
 *   ogólny wniosek o informację publiczną i ogólna skarga na bezczynność.
 *
 * Uwagi o zakresie:
 * - „odpis prawa jazdy” i „badanie psychologiczne” są uregulowane w ustawie o kierujących
 *   pojazdami, której nie ma w korpusie. Zamiast nich partia dodaje wniosek o dane
 *   z centralnej ewidencji kierowców oraz wniosek o wtórnik dowodu rejestracyjnego.
 * - „ponowne wykorzystanie informacji” uregulowano poza ustawą o dostępie do informacji
 *   publicznej; w korpusie art. 23 tej ustawy jest przepisem karnym, nie podstawą wniosku.
 */

const BATCH = '2026-12-05-s6';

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

export const BATCH6_PUBLIC: LetterTemplate[] = [
  // ——— Konstytucja ———
  buildTemplate({
    id: 'pub6-konst-petycja',
    category: 'Administracja',
    title: 'Petycja do organu władzy publicznej',
    description:
      'Petycja w interesie publicznym, własnym lub innej osoby za jej zgodą. Konstytucja gwarantuje prawo petycji, a tryb rozpatrywania określa ustawa.',
    sourceUrl: KONSTYTUCJA,
    sourceLabel: KONSTYTUCJA_LABEL,
    legalBasis: [kon('63')],
    authority:
      'Organ władzy publicznej; organizacja lub instytucja społeczna — w zakresie zadań zleconych z administracji publicznej.',
    deadline:
      'Brak terminu na złożenie petycji w art. 63 Konstytucji; tryb rozpatrywania określa ustawa — sprawdź ustawę o petycjach.',
    risk: 'elevated',
    attachments: [
      'Kopie dokumentów potwierdzających opisany problem',
      'Ewentualne pełnomocnictwo, jeżeli działasz w imieniu innej osoby',
      'Kopia petycji dla siebie'
    ],
    checklist: [
      'Wskaż, czy petycja jest w interesie publicznym, własnym, czy innej osoby za jej zgodą (art. 63 Konstytucji).',
      'Sformułuj konkretne żądanie — petycja bez oczekiwanego rozstrzygnięcia utrudnia odpowiedź.',
      'Opisz stan faktyczny i dołącz dokumenty, na których się opierasz.',
      'Jeżeli działasz w imieniu innej osoby, dołącz jej zgodę lub pełnomocnictwo.',
      'Pamiętaj, że petycja nie zastępuje odwołania, skargi do sądu ani wniosku o informację publiczną.'
    ],
    heading: 'PETYCJA',
    intro:
      'Na podstawie art. 63 Konstytucji Rzeczypospolitej Polskiej wnoszę petycję w sprawie wskazanej niżej.',
    sections: [
      {
        field: f('przedmiot', 'Przedmiot petycji', 'Krótko opisz sprawę, której dotyczy petycja.', 'text'),
        heading: 'Przedmiot'
      },
      {
        field: f('uzasadnienie', 'Uzasadnienie', 'Opisz stan faktyczny, problem i jego znaczenie. Wskaż dokumenty, które potwierdzają opis.'),
        heading: 'Uzasadnienie'
      },
      {
        field: f('oczekiwanie', 'Oczekiwane rozstrzygnięcie', 'Napisz, jakiego działania lub decyzji oczekujesz od adresata.'),
        heading: 'Oczekiwanie'
      },
      {
        field: f('dotychczasoweDzialania', 'Dotychczasowe działania', 'Wymień pisma, odpowiedzi organów i inne kroki podjęte w tej sprawie.'),
        heading: 'Dotychczasowe działania'
      },
      {
        field: f('interes', 'Interes petycji', 'Wybierz interes, w którym składasz petycję.', 'select', [
          'interes publiczny',
          'interes własny',
          'interes innej osoby za jej zgodą'
        ]),
        heading: 'Interes'
      }
    ],
    requests: [
      'rozpatrzenie petycji',
      'poinformowanie mnie o sposobie rozpatrzenia petycji'
    ],
    note: 'Petycja nie jest środkiem zaskarżenia; nie wstrzymuje terminów do organu ani do sądu.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Dostęp do informacji publicznej ———
  buildTemplate({
    id: 'pub6-dip-skarga-bezczynnosc',
    category: 'Administracja',
    title: 'Skarga do WSA na bezczynność organu w udostępnieniu informacji publicznej',
    description:
      'Skarga na to, że organ nie udostępnił informacji publicznej w terminie 14 dni albo nie wyznaczył terminu nie dłuższego niż 2 miesiące. Skargę wnosi się po ponagleniu.',
    sourceUrl: DIP,
    sourceLabel: DIP_LABEL,
    legalBasis: [dip('13'), dip('21'), ppsa('3'), ppsa('13'), ppsa('53'), ppsa('54'), ppsa('149')],
    authority:
      'Wojewódzki sąd administracyjny właściwy ze względu na siedzibę organu (art. 13 § 2 PPSA); skargę wnosi się za pośrednictwem organu (art. 54 § 1 PPSA).',
    deadline:
      'Organ ma 14 dni na udostępnienie, a jeżeli nie może — musi w tym terminie wskazać przyczynę i termin nie dłuższy niż 2 miesiące (art. 13 ustawy). Skargę na bezczynność można wnieść po ponagleniu (art. 53 § 2b PPSA).',
    risk: 'elevated',
    attachments: [
      'Kopia wniosku o informację publiczną',
      'Dowód złożenia lub nadania wniosku',
      'Kopia ponaglenia i dowód jego doręczenia',
      'Korespondencja z organem'
    ],
    checklist: [
      'Sprawdź, czy wniosek dotyczy informacji publicznej i czy został złożony do właściwego podmiotu (art. 10 ustawy).',
      'Wskaż datę złożenia wniosku i upływ terminu 14 dni albo 2 miesięcy (art. 13 ustawy).',
      'Jeżeli organ nie odpowiedział, wnieś ponaglenie — bez niego skarga na bezczynność może zostać odrzucona (art. 53 § 2b PPSA).',
      'Opisz, jakiej informacji nie udostępniono i w jakiej formie jej żądałeś.',
      'Nie żądaj od sądu udostępnienia informacji — sąd zobowiązuje organ do rozpatrzenia wniosku (art. 149 § 1 PPSA).'
    ],
    heading: 'SKARGA NA BEZCZYNNOŚĆ',
    intro:
      'Na podstawie art. 13 i art. 21 ustawy o dostępie do informacji publicznej w związku z art. 3 § 2 pkt 8 Prawa o postępowaniu przed sądami administracyjnymi wnoszę skargę na bezczynność organu.',
    sections: [
      {
        field: f('wniosek', 'Wniosek o informację', 'Data złożenia wniosku, organ, którego informacji żądano, oraz zakres informacji.', 'text'),
        heading: 'Wniosek'
      },
      {
        field: f('ponaglenie', 'Ponaglenie', 'Data wniesienia ponaglenia i organ, do którego je skierowano. Jeżeli ponaglenia nie było — wyjaśnij dlaczego.'),
        heading: 'Ponaglenie'
      },
      {
        field: f('przebieg', 'Przebieg sprawy', 'Opisz odpowiedzi organu, przedłużanie terminu i inne czynności w sprawie.'),
        heading: 'Przebieg'
      },
      {
        field: f('zarzuty', 'Zarzuty', 'Wskaż, dlaczego organ pozostaje w bezczynności i jak narusza art. 13 ustawy.'),
        heading: 'Zarzuty'
      },
      {
        field: f('zadanie', 'Żądanie', 'Wskaż, jakiego rozstrzygnięcia oczekujesz od sądu.', 'select', [
          'stwierdzenie bezczynności i zobowiązanie organu do rozpatrzenia wniosku',
          'stwierdzenie bezczynności z rażącym naruszeniem prawa',
          'stwierdzenie bezczynności i rozstrzygnięcie o kosztach'
        ]),
        heading: 'Żądanie'
      }
    ],
    requests: [
      'stwierdzenie, że organ dopuścił się bezczynności',
      'zobowiązanie organu do rozpatrzenia wniosku w wyznaczonym terminie'
    ],
    note: 'Skarga na bezczynność nie jest skargą na odmowę udostępnienia informacji; odmowa ma odrębny tryb odwoławczy.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Prawo o ruchu drogowym ———
  buildTemplate({
    id: 'pub6-pord-dane-cepik',
    category: 'Administracja',
    title: 'Wniosek o udostępnienie danych z centralnej ewidencji kierowców',
    description:
      'Wniosek osoby, której dane dotyczą, o wydruk z centralnej ewidencji kierowców. Dokument potwierdza uprawnienia i ich ważność; nie jest wtórnikiem prawa jazdy.',
    sourceUrl: PORD,
    sourceLabel: PORD_LABEL,
    legalBasis: [pord('100a'), pord('100ak')],
    authority: 'Minister właściwy do spraw informatyzacji — administrator centralnej ewidencji kierowców (art. 100a ust. 4 PORD).',
    deadline:
      'Brak ustawowego terminu rozpatrzenia wniosku; sprawdź art. 100ak PORD i sposób składania wniosku w systemie teleinformatycznym.',
    risk: 'elevated',
    attachments: [
      'Kopia dokumentu potwierdzającego tożsamość',
      'Kopia prawa jazdy, jeżeli ją posiadasz',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż, że wnosisz o dane dotyczące własnej osoby (art. 100ak ust. 1 PORD).',
      'Podaj zakres danych: uprawnienia, daty ważności, informację o zatrzymaniu dokumentu.',
      'Złóż wniosek w postaci papierowej albo elektronicznej opatrzonej podpisem kwalifikowanym, zaufanym lub osobistym (art. 100ak ust. 2 PORD).',
      'Pamiętaj, że wydruk z ewidencji nie jest wtórnikiem prawa jazdy i nie zastępuje dokumentu.',
      'Sprawdź, czy dane w ewidencji są zgodne ze stanem faktycznym; niezgodność zgłoś organowi.'
    ],
    heading: 'WNIOSEK O UDOSTĘPNIENIE DANYCH Z EWIDENCJI',
    intro:
      'Na podstawie art. 100ak Prawa o ruchu drogowym wnoszę o udostępnienie mi danych zgromadzonych w centralnej ewidencji kierowców, dotyczących mojej osoby.',
    sections: [
      {
        field: f('identyfikator', 'Dane identyfikacyjne', 'Podaj numer PESEL albo numer dokumentu, którym się posługujesz. Nie podawaj danych, które nie są potrzebne.', 'text'),
        heading: 'Identyfikacja'
      },
      {
        field: f('zakres', 'Zakres danych', 'Wskaż, o jakie dane wnosisz: rodzaj i zakres uprawnień, daty ważności, informacja o zatrzymaniu dokumentu.'),
        heading: 'Zakres'
      },
      {
        field: f('cel', 'Cel wniosku', 'Krótko wyjaśnij, do czego potrzebujesz wydruku.'),
        heading: 'Cel'
      },
      {
        field: f('forma', 'Forma udostępnienia', 'Wybierz formę odpowiedzi.', 'select', [
          'wydruk papierowy',
          'plik elektroniczny',
          'odbiór osobisty'
        ]),
        heading: 'Forma'
      },
      {
        field: f('uwagi', 'Uwagi', 'Dodatkowe informacje, np. o rozbieżności danych albo o wcześniejszym wniosku.'),
        heading: 'Uwagi'
      }
    ],
    requests: ['udostępnienie danych z ewidencji w wskazanym zakresie i formie'],
    note: 'Wydruk z ewidencji potwierdza dane, ale nie jest dokumentem prawa jazdy.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'pub6-pord-zwrot-prawa-jazdy',
    category: 'Administracja',
    title: 'Wniosek o zwrot zatrzymanego prawa jazdy',
    description:
      'Wniosek o zwrot prawa jazdy zatrzymanego przez Policję. Jeżeli nie wydano postanowienia o zatrzymaniu, postanowienie o zwrocie wydaje prokurator albo sąd.',
    sourceUrl: PORD,
    sourceLabel: PORD_LABEL,
    legalBasis: [pord('135'), pord('135b'), pord('137')],
    authority:
      'Organ, który zatrzymał prawo jazdy, oraz prokurator albo sąd właściwy do wydania postanowienia o zwrocie (art. 137 § 4 PORD).',
    deadline:
      'Brak terminu na złożenie wniosku o zwrot; postanowienie o zwrocie wydaje prokurator albo sąd, gdy nie wydano postanowienia o zatrzymaniu (art. 137 § 4 PORD). Sprawdź pouczenie.',
    risk: 'elevated',
    attachments: [
      'Pokwitowanie zatrzymania prawa jazdy',
      'Kopia zatrzymanego dokumentu, jeżeli ją posiadasz',
      'Dowód ustania przesłanki zatrzymania',
      'Ewentualne zażalenie na postanowienie o zatrzymaniu'
    ],
    checklist: [
      'Wskaż datę i miejsce zatrzymania oraz organ, który zatrzymał dokument (art. 135 PORD).',
      'Podaj podstawę zatrzymania z art. 135 ust. 1 PORD i wyjaśnij, dlaczego już nie występuje.',
      'Sprawdź, czy wydano postanowienie o zatrzymaniu; jeżeli nie — żądaj postanowienia o zwrocie (art. 137 § 4 PORD).',
      'Na postanowienie o zatrzymaniu służy zażalenie (art. 137 § 3 PORD).',
      'Nie prowadź pojazdu bez ważnego uprawnienia — zatrzymanie dokumentu nie zawsze oznacza utratę uprawnienia.'
    ],
    heading: 'WNIOSEK O ZWROT ZATRZYMANEGO PRAWA JAZDY',
    intro:
      'Na podstawie art. 135 i art. 137 Prawa o ruchu drogowym wnoszę o zwrot zatrzymanego prawa jazdy.',
    sections: [
      {
        field: f('dokument', 'Prawo jazdy', 'Numer prawa jazdy, kategoria i data wydania.', 'text'),
        heading: 'Dokument'
      },
      {
        field: f('dataZatrzymania', 'Data zatrzymania', 'Data i miejsce zatrzymania dokumentu.', 'date'),
        heading: 'Zatrzymanie'
      },
      {
        field: f('podstawa', 'Podstawa zatrzymania', 'Wybierz podstawę z art. 135 ust. 1 PORD.', 'select', [
          'stan nietrzeźwości lub po użyciu alkoholu albo środka działającego podobnie',
          'przekroczenie limitu punktów karnych',
          'przekroczenie prędkości o więcej niż 50 km/h na obszarze zabudowanym',
          'przewożenie osób ponad dopuszczalny limit',
          'upływ terminu ważności prawa jazdy',
          'inna podstawa — opiszę w uzasadnieniu'
        ]),
        heading: 'Podstawa'
      },
      {
        field: f('pokwitowanie', 'Pokwitowanie', 'Numer i data pokwitowania zatrzymania dokumentu, jeżeli je otrzymałeś.', 'text'),
        heading: 'Pokwitowanie'
      },
      {
        field: f('uzasadnienie', 'Uzasadnienie zwrotu', 'Wyjaśnij, dlaczego przesłanka zatrzymania ustała albo dlaczego dokument powinien zostać zwrócony.'),
        heading: 'Uzasadnienie'
      }
    ],
    requests: [
      'wydanie postanowienia o zwrocie zatrzymanego prawa jazdy',
      'zwrot dokumentu'
    ],
    note: 'Zatrzymanie prawa jazdy nie jest równoznaczne z cofnięciem uprawnień; sprawdź odrębną decyzję starosty.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'pub6-pord-wtornik-dowodu',
    category: 'Administracja',
    title: 'Wniosek o wydanie wtórnika dowodu rejestracyjnego',
    description:
      'Wniosek o wtórnik dowodu rejestracyjnego po utracie lub zniszczeniu. Wniosek składa się w terminie 30 dni od stwierdzenia utraty albo zniszczenia.',
    sourceUrl: PORD,
    sourceLabel: PORD_LABEL,
    legalBasis: [pord('73'), pord('74a')],
    authority:
      'Starosta (organ rejestrujący) właściwy ze względu na miejsce stałego lub czasowego zamieszkania właściciela pojazdu (art. 74a w związku z art. 73 PORD).',
    deadline:
      '30 dni od stwierdzenia utraty dowodu rejestracyjnego albo jego zniszczenia w stopniu powodującym nieczytelność (art. 74a § 2 PORD).',
    risk: 'standard',
    attachments: [
      'Oświadczenie o utracie dowodu rejestracyjnego',
      'Zniszczony dowód rejestracyjny — jeżeli uległ zniszczeniu',
      'Kopia dokumentu potwierdzającego własność pojazdu',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Złóż wniosek w terminie 30 dni od stwierdzenia utraty lub zniszczenia dowodu (art. 74a § 2 PORD).',
      'W przypadku utraty dołącz oświadczenie o utracie dowodu rejestracyjnego (art. 74a § 2 pkt 1 PORD).',
      'W przypadku zniszczenia oddaj dotychczasowy dowód rejestracyjny (art. 74a § 2 pkt 2 PORD).',
      'Wskaż dane pojazdu i numer dotychczasowego dowodu, jeżeli są znane.',
      'Sprawdź, czy pojazd nie jest czasowo wycofany z ruchu — wtedy potrzebne mogą być dodatkowe dokumenty.'
    ],
    heading: 'WNIOSEK O WYDANIE WTÓRNIKA DOWODU REJESTRACYJNEGO',
    intro:
      'Na podstawie art. 74a Prawa o ruchu drogowym wnoszę o wydanie wtórnika dowodu rejestracyjnego dla pojazdu wskazanego niżej.',
    sections: [
      {
        field: f('pojazd', 'Dane pojazdu', 'Marka, model, numer rejestracyjny i numer VIN pojazdu.', 'text'),
        heading: 'Pojazd'
      },
      {
        field: f('przyczyna', 'Przyczyna wniosku', 'Wybierz przyczynę wydania wtórnika.', 'select', [
          'utrata dowodu rejestracyjnego',
          'zniszczenie dowodu w stopniu powodującym nieczytelność'
        ]),
        heading: 'Przyczyna'
      },
      {
        field: f('dataZdarzenia', 'Data utraty lub zniszczenia', 'Data, w której stwierdzono utratę albo zniszczenie dowodu.', 'date'),
        heading: 'Data zdarzenia'
      },
      {
        field: f('oswiadczenie', 'Oświadczenie', 'W przypadku utraty wpisz oświadczenie o utracie dowodu; w przypadku zniszczenia opisz stan dokumentu.'),
        heading: 'Oświadczenie'
      },
      {
        field: f('uwagi', 'Uwagi', 'Informacje o współwłaścicielach, czasowym wycofaniu pojazdu lub innych okolicznościach.'),
        heading: 'Uwagi'
      }
    ],
    requests: ['wydanie wtórnika dowodu rejestracyjnego'],
    note: 'Wtórnik nie zmienia danych pojazdu; przy zmianie danych potrzebny jest odrębny wniosek.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Prawo o postępowaniu przed sądami administracyjnymi ———
  buildTemplate({
    id: 'pub6-ppsa-skarga-akt-miejscowy',
    category: 'Administracja',
    title: 'Skarga do WSA na akt prawa miejscowego',
    description:
      'Skarga na uchwałę lub akt prawa miejscowego organu samorządu terytorialnego albo terenowego organu administracji rządowej. Sąd stwierdza nieważność aktu w całości lub w części.',
    sourceUrl: PPSA,
    sourceLabel: PPSA_LABEL,
    legalBasis: [ppsa('3'), ppsa('13'), ppsa('50'), ppsa('53'), ppsa('54'), ppsa('57'), ppsa('147')],
    authority:
      'Wojewódzki sąd administracyjny właściwy ze względu na siedzibę organu, który wydał akt (art. 13 § 2 PPSA); skargę wnosi się za pośrednictwem tego organu (art. 54 § 1 PPSA).',
    deadline:
      'Brak jednego terminu dla aktów prawa miejscowego — sprawdź art. 53 PPSA. Jeżeli ustawa nie przewiduje środka zaskarżenia, skargę można wnieść w każdym czasie (art. 53 § 2a PPSA).',
    risk: 'elevated',
    attachments: [
      'Tekst zaskarżonego aktu lub uchwały',
      'Dowód publikacji aktu',
      'Dowody naruszenia interesu prawnego',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż akt prawa miejscowego i organ, który go wydał (art. 3 § 2 pkt 5 PPSA).',
      'Wykaż interes prawny lub uprawnienie, które zostało naruszone (art. 50 § 1 PPSA).',
      'Sformułuj zarzuty naruszenia prawa i wskaż przepisy, które zostały naruszone.',
      'Określ, czy zaskarżasz akt w całości, czy w części (art. 57 § 1 PPSA).',
      'Pamiętaj, że sąd stwierdza nieważność aktu, a nie rozstrzyga Twojej sprawy indywidualnej (art. 147 § 1 PPSA).'
    ],
    heading: 'SKARGA NA AKT PRAWA MIEJSCOWEGO',
    intro:
      'Na podstawie art. 3 § 2 pkt 5 i art. 50 Prawa o postępowaniu przed sądami administracyjnymi wnoszę skargę na akt prawa miejscowego wskazany niżej.',
    sections: [
      {
        field: f('akt', 'Zaskarżony akt', 'Nazwa aktu, organ, który go wydał, data uchwalenia lub wydania.', 'text'),
        heading: 'Akt'
      },
      {
        field: f('publikacja', 'Publikacja', 'Wskaż dziennik urzędowy lub inny sposób ogłoszenia aktu oraz datę publikacji.', 'text'),
        heading: 'Publikacja'
      },
      {
        field: f('interes', 'Interes prawny', 'Opisz, w jaki sposób akt narusza Twoje uprawnienie lub interes prawny.'),
        heading: 'Interes prawny'
      },
      {
        field: f('zarzuty', 'Zarzuty', 'Wskaż przepisy naruszone przy wydaniu aktu i opisz naruszenie.'),
        heading: 'Zarzuty'
      },
      {
        field: f('zakres', 'Zakres zaskarżenia', 'Wskaż, czy zaskarżasz akt w całości, czy w części.', 'select', [
          'całość aktu',
          'określona część aktu — wskaż w zarzutach'
        ]),
        heading: 'Zakres'
      }
    ],
    requests: [
      'stwierdzenie nieważności zaskarżonego aktu w całości albo w części',
      'rozpoznanie skargi zgodnie z zarzutami'
    ],
    note: 'Skarga na akt prawa miejscowego nie zastępuje odwołania od decyzji wydanej na podstawie tego aktu.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Kodeks postępowania w sprawach o wykroczenia ———
  buildTemplate({
    id: 'pub6-kpkw-zazalenie-wniosek-ukaranie',
    category: 'Karne',
    title: 'Zażalenie na niewniesienie wniosku o ukaranie',
    description:
      'Zażalenie osoby, która zawiadomiła o wykroczeniu, na to, że organ nie wniósł wniosku o ukaranie. Zażalenie rozpoznaje organ nadrzędny.',
    sourceUrl: KPKW,
    sourceLabel: KPKW_LABEL,
    legalBasis: [kpkw('56a'), kpkw('103'), kpkw('108')],
    authority: 'Organ nadrzędny nad organem, który prowadził czynności wyjaśniające (art. 56a KPKW).',
    deadline:
      'Brak wyraźnego terminu w art. 56a KPKW; sprawdź art. 108 KPKW i pouczenie — zażalenie co do zasady wnosi się w terminie 7 dni.',
    risk: 'high',
    attachments: [
      'Kopia zawiadomienia o popełnieniu wykroczenia',
      'Kopia pisma o odmowie wniesienia wniosku o ukaranie',
      'Dowody wskazujące na popełnienie wykroczenia',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wykaż, że złożyłeś zawiadomienie o popełnieniu wykroczenia i nie zachodzą okoliczności z art. 27 KPKW (art. 56a KPKW).',
      'Wskaż organ, który odmówił wniesienia wniosku o ukaranie, i datę tej decyzji.',
      'Opisz, dlaczego odmowa jest niezasadna, i wskaż dowody.',
      'Złóż zażalenie do organu nadrzędnego, a nie do sądu (art. 56a KPKW).',
      'Sprawdź termin i pouczenie; brak terminu w art. 56a nie oznacza, że możesz działać bez ograniczeń.',
      LAWYER
    ],
    heading: 'ZAŻALENIE NA NIEWNIESIENIE WNIOSKU O UKARANIE',
    intro:
      'Na podstawie art. 56a Kodeksu postępowania w sprawach o wykroczenia wnoszę zażalenie na niewniesienie wniosku o ukaranie.',
    sections: [
      {
        field: f('zawiadomienie', 'Zawiadomienie o wykroczeniu', 'Data złożenia zawiadomienia, organ i opis czynu.', 'text'),
        heading: 'Zawiadomienie'
      },
      {
        field: f('odmowa', 'Niewniesienie wniosku', 'Data i forma informacji o niewniesieniu wniosku o ukaranie.'),
        heading: 'Niewniesienie wniosku'
      },
      {
        field: f('zarzuty', 'Zarzuty', 'Wyjaśnij, dlaczego odmowa jest niezgodna z prawem i dlaczego czyn wyczerpuje znamiona wykroczenia.'),
        heading: 'Zarzuty'
      },
      {
        field: f('dowody', 'Dowody', 'Wymień dowody i wskaż, co każdy z nich wykazuje.'),
        heading: 'Dowody'
      },
      {
        field: f('zadanie', 'Żądanie', 'Wskaż, czego oczekujesz od organu nadrzędnego.'),
        heading: 'Żądanie'
      }
    ],
    requests: [
      'uchylenie albo zmianę rozstrzygnięcia o niewniesieniu wniosku o ukaranie',
      'polecenie wniesienia wniosku o ukaranie'
    ],
    note: 'Zażalenie nie wszczyna postępowania karnego; nie zastępuje również powództwa cywilnego.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Kodeks karny wykonawczy ———
  buildTemplate({
    id: 'pub6-kkw-przepustka',
    category: 'Karne',
    title: 'Wniosek o udzielenie przepustki z zakładu karnego',
    description:
      'Wniosek skazanego o przepustkę w zakładzie półotwartym lub otwartym. Przepustka jest nagrodą; przy pierwszej przepustce opinię wydaje komisja penitencjarna.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('76'), kkw('91'), kkw('92'), kkw('93'), kkw('139'), kkw('140')],
    authority:
      'Dyrektor zakładu karnego, w którym skazany odbywa karę; opinię wydaje komisja penitencjarna (art. 76 § 1 pkt 9 KKW).',
    deadline:
      'Brak ustawowego terminu na rozpatrzenie wniosku; sprawdź art. 91 pkt 7 albo art. 92 pkt 9 KKW oraz regulamin zakładu.',
    risk: 'high',
    attachments: [
      'Dokument potwierdzający cel przepustki, np. zaproszenie lub dokument medyczny',
      'Ewentualna opinia wychowawcy lub komisji penitencjarnej',
      'Kopia wniosku dla siebie'
    ],
    checklist: [
      'Sprawdź, czy odbywasz karę w zakładzie półotwartym albo otwartym — przepustka z art. 91 pkt 7 i art. 92 pkt 9 dotyczy tych typów zakładów.',
      'Wskaż konkretny cel i termin przepustki oraz miejsce pobytu.',
      'Przy pierwszej przepustce, po przerwie dłuższej niż 6 miesięcy albo po istotnej zmianie sytuacji potrzebna jest opinia komisji penitencjarnej (art. 76 § 1 pkt 9 KKW).',
      'Pamiętaj, że przepustka jest nagrodą i wymaga spełnienia warunków z art. 139 KKW.',
      'Dołącz dokumenty potwierdzające cel przepustki.',
      LAWYER
    ],
    heading: 'WNIOSEK O UDZIELENIE PRZEPUSTKI',
    intro:
      'Na podstawie art. 91 pkt 7 albo art. 92 pkt 9 Kodeksu karnego wykonawczego wnoszę o udzielenie przepustki z zakładu karnego.',
    sections: [
      {
        field: f('zaklad', 'Zakład karny', 'Nazwa i adres zakładu karnego, w którym odbywasz karę.', 'text'),
        heading: 'Zakład'
      },
      {
        field: f('typ', 'Typ zakładu', 'Wybierz typ zakładu, w którym odbywasz karę.', 'select', [
          'zakład półotwarty',
          'zakład otwarty'
        ]),
        heading: 'Typ zakładu'
      },
      {
        field: f('terminCel', 'Termin i cel przepustki', 'Podaj planowany termin, miejsce pobytu i konkretny cel przepustki.', 'text'),
        heading: 'Termin i cel'
      },
      {
        field: f('sytuacja', 'Sytuacja rodzinna lub osobista', 'Opisz okoliczności uzasadniające przepustkę. Dołącz dokumenty, jeżeli je posiadasz.'),
        heading: 'Sytuacja'
      },
      {
        field: f('zachowanie', 'Dotychczasowe zachowanie', 'Wskaż nagrody, opinie wychowawcy i inne okoliczności przemawiające za udzieleniem przepustki.'),
        heading: 'Zachowanie'
      }
    ],
    requests: ['udzielenie przepustki w wskazanym terminie i celu'],
    note: 'Przepustka nie jest przerwą w karze; czasu przepustki co do zasady nie odlicza się od okresu odbywania kary (art. 140 § 4 KKW).',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Kodeks wyborczy ———
  buildTemplate({
    id: 'pub6-kw-zaswiadczenie-glosowanie',
    category: 'Administracja',
    title: 'Wniosek o wydanie zaświadczenia o prawie do głosowania',
    description:
      'Wniosek wyborcy zmieniającego miejsce pobytu przed dniem wyborów. Zaświadczenie pozwala głosować w miejscu pobytu; wniosek składa się od 44 do 3 dni przed wyborami.',
    sourceUrl: KW,
    sourceLabel: KW_LABEL,
    legalBasis: [kw('32')],
    authority: 'Wójt, burmistrz lub prezydent miasta — dowolnie wybrany urząd gminy (art. 32 § 1 Kodeksu wyborczego).',
    deadline: 'Od 44 dnia przed dniem wyborów do 3 dnia przed dniem wyborów (art. 32 § 2 Kodeksu wyborczego).',
    risk: 'high',
    attachments: [
      'Kopia dokumentu tożsamości',
      'Ewentualne upoważnienie dla osoby odbierającej zaświadczenie',
      'Kopia wniosku dla siebie'
    ],
    checklist: [
      'Złóż wniosek w terminie od 44 do 3 dni przed dniem wyborów (art. 32 § 2 Kodeksu wyborczego).',
      'Wskaż miejsce pobytu w dniu wyborów i rodzaj wyborów.',
      'Pamiętaj, że po wydaniu zaświadczenia zostaniesz skreślony ze spisu wyborców w dotychczasowym obwodzie (art. 32 § 4).',
      'Zaświadczenie odbierasz osobiście albo przez upoważnioną osobę w urzędzie gminy (art. 32 § 3).',
      'Sprawdź, czy w Twoich wyborach zaświadczenie jest dostępne — przepisu nie stosuje się w wyborach do organów stanowiących samorządu i w wyborach wójtów (art. 32 § 6).',
      LAWYER
    ],
    heading: 'WNIOSEK O WYDANIE ZAŚWIADCZENIA O PRAWIE DO GŁOSOWANIA',
    intro:
      'Na podstawie art. 32 Kodeksu wyborczego wnoszę o wydanie zaświadczenia o prawie do głosowania w miejscu pobytu w dniu wyborów.',
    sections: [
      {
        field: f('wybory', 'Rodzaj wyborów', 'Wybierz wybory, których dotyczy wniosek.', 'select', [
          'wybory do Sejmu i Senatu',
          'wybory Prezydenta Rzeczypospolitej',
          'wybory do Parlamentu Europejskiego',
          'wybory uzupełniające do Senatu'
        ]),
        heading: 'Wybory'
      },
      {
        field: f('miejscePobytu', 'Miejsce pobytu w dniu wyborów', 'Adres miejsca, w którym będziesz przebywać w dniu wyborów.', 'text'),
        heading: 'Miejsce pobytu'
      },
      {
        field: f('dane', 'Dane wyborcy', 'Imię, nazwisko, numer PESEL i adres zamieszkania — dane potrzebne do wystawienia zaświadczenia.'),
        heading: 'Dane'
      },
      {
        field: f('odbior', 'Sposób odbioru', 'Wybierz sposób odbioru zaświadczenia.', 'select', [
          'odbiór osobisty',
          'odbiór przez upoważnioną osobę'
        ]),
        heading: 'Odbiór'
      },
      {
        field: f('uwagi', 'Uwagi', 'Dodatkowe informacje, np. o drugim zaświadczeniu w wyborach Prezydenta Rzeczypospolitej.'),
        heading: 'Uwagi'
      }
    ],
    requests: ['wydanie zaświadczenia o prawie do głosowania'],
    note: 'Zaświadczenie nie jest pełnomocnictwem do głosowania; pełnomocnictwo ma odrębny tryb.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Prawo lotnicze ———
  buildTemplate({
    id: 'pub6-pl-rejestr-statku',
    category: 'Administracja',
    title: 'Zgłoszenie statku powietrznego do rejestru',
    description:
      'Zgłoszenie wpisu statku powietrznego do rejestru statków prowadzonego przez Prezesa ULC. Do zgłoszenia dołącza się dokumenty własności i oświadczenie o braku rejestracji za granicą.',
    sourceUrl: PL,
    sourceLabel: PL_LABEL,
    legalBasis: [pl('34'), pl('36'), pl('37')],
    authority:
      'Prezes Urzędu Lotnictwa Cywilnego — organ prowadzący rejestr statków (art. 34 ust. 1 Prawa lotniczego).',
    deadline:
      'Brak ustawowego terminu na rozpatrzenie zgłoszenia; zmiany danych rejestrowych zgłasza się w terminie 14 dni (art. 39 ust. 1 Prawa lotniczego).',
    risk: 'high',
    attachments: [
      'Dokumenty potwierdzające własność i ograniczone prawa rzeczowe',
      'Oświadczenie, że statek nie jest zarejestrowany w rejestrze innego państwa',
      'Fotografie statku lub zapis cyfrowy',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Zgłoszenia dokonuje właściciel lub upoważniony użytkownik statku (art. 37 ust. 1 Prawa lotniczego).',
      'Podaj dane właściciela, użytkownika i osoby faktycznie władającej statkiem (art. 37 ust. 2 Prawa lotniczego).',
      'Dołącz dokumenty potwierdzające własność i ograniczone prawa rzeczowe (art. 37 ust. 3 pkt 3).',
      'Złóż oświadczenie, że statek nie jest zarejestrowany w rejestrze innego państwa (art. 37 ust. 3 pkt 2).',
      'Pamiętaj, że zmiana danych rejestrowych wymaga zgłoszenia w terminie 14 dni (art. 39 ust. 1).',
      LAWYER
    ],
    heading: 'ZGŁOSZENIE STATKU POWIETRZNEGO DO REJESTRU',
    intro:
      'Na podstawie art. 37 Prawa lotniczego zgłaszam statek powietrzny do wpisu do rejestru statków.',
    sections: [
      {
        field: f('statek', 'Statek powietrzny', 'Typ, znak rejestracyjny, numer fabryczny i podstawowe dane techniczne.', 'text'),
        heading: 'Statek'
      },
      {
        field: f('wlasciciel', 'Właściciel', 'Imię i nazwisko (nazwa) oraz adres właściciela statku.'),
        heading: 'Właściciel'
      },
      {
        field: f('uzytkownik', 'Użytkownik', 'Imię i nazwisko (nazwa) oraz adres użytkownika innego niż właściciel; wpisz „brak”, jeżeli nie dotyczy.', 'text'),
        heading: 'Użytkownik'
      },
      {
        field: f('prawaRzeczowe', 'Prawa rzeczowe', 'Wskaż prawa rzeczowe ustanowione na statku, np. zastaw rejestrowy. Wpisz „brak”, jeżeli ich nie ma.'),
        heading: 'Prawa rzeczowe'
      },
      {
        field: f('dokumenty', 'Dokumenty', 'Wymień dokumenty dołączone do zgłoszenia i wskaż, co potwierdzają.'),
        heading: 'Dokumenty'
      }
    ],
    requests: [
      'wpisanie statku powietrznego do rejestru statków',
      'wydanie dokumentów potwierdzających wpis'
    ],
    note: 'Wpis do rejestru nie zastępuje certyfikatu zdatności do lotu ani pozwolenia na wykonywanie lotów.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),

  // ——— Kodeks morski ———
  buildTemplate({
    id: 'pub6-km-rejestr-okretowy',
    category: 'Gospodarcze',
    title: 'Wniosek o wpis statku do rejestru okrętowego',
    description:
      'Wniosek właściciela lub wszystkich współwłaścicieli o wpis statku stanowiącego polską własność do rejestru okrętowego prowadzonego przez izbę morską.',
    sourceUrl: KM,
    sourceLabel: KM_LABEL,
    legalBasis: [km('23'), km('30'), km('33'), km('36')],
    authority: 'Izba morska właściwa dla portu macierzystego statku (art. 23 § 1 Kodeksu morskiego).',
    deadline:
      '6 tygodni od dnia, w którym obowiązany dowiedział się o okoliczności podlegającej wpisowi (art. 33 § 1 Kodeksu morskiego).',
    risk: 'high',
    attachments: [
      'Dokumenty potwierdzające własność statku',
      'Dokumenty potwierdzające prawo do podnoszenia polskiej bandery',
      'Ewentualne pełnomocnictwo',
      'Kopia wniosku dla siebie'
    ],
    checklist: [
      'Wskaż port macierzysty i izbę morską właściwą dla tego portu (art. 23 § 1 Kodeksu morskiego).',
      'Wniosek składa właściciel lub wszyscy współwłaściciele (art. 23 § 5 Kodeksu morskiego).',
      'Złóż wniosek w terminie 6 tygodni od powzięcia wiedzy o okoliczności podlegającej wpisowi (art. 33 § 1).',
      'Dołącz dokumenty potwierdzające własność i prawo do polskiej przynależności.',
      'Po wpisie statek otrzymuje certyfikat okrętowy (art. 36 § 1 Kodeksu morskiego).',
      LAWYER
    ],
    heading: 'WNIOSEK O WPIS STATKU DO REJESTRU OKRĘTOWEGO',
    intro:
      'Na podstawie art. 23 § 5 Kodeksu morskiego wnoszę o wpis statku do rejestru okrętowego.',
    sections: [
      {
        field: f('statek', 'Statek', 'Nazwa, numer IMO, sygnał wywoławczy, rodzaj i przeznaczenie statku.', 'text'),
        heading: 'Statek'
      },
      {
        field: f('wlasciciel', 'Właściciel lub współwłaściciele', 'Imię i nazwisko (nazwa) oraz adres właściciela albo wszystkich współwłaścicieli.'),
        heading: 'Właściciel'
      },
      {
        field: f('portMacierzysty', 'Port macierzysty', 'Port macierzysty statku i izba morska właściwa dla tego portu.', 'text'),
        heading: 'Port macierzysty'
      },
      {
        field: f('tytulPrawny', 'Tytuł prawny', 'Wskaż dokument, z którego wynika polska własność statku, np. umowę sprzedaży albo akt własności.'),
        heading: 'Tytuł prawny'
      },
      {
        field: f('poprzedniRejestr', 'Poprzedni rejestr', 'Wskaż poprzedni rejestr i datę wykreślenia albo wpisz „brak”, jeżeli statek nie był rejestrowany.', 'text'),
        heading: 'Poprzedni rejestr'
      }
    ],
    requests: [
      'wpisanie statku do rejestru okrętowego',
      'wydanie certyfikatu okrętowego'
    ],
    note: 'Wpis do rejestru nie zastępuje świadectwa pomiarowego ani innych dokumentów bezpieczeństwa.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),

  // ——— Ustawa o ochronie danych osobowych ———
  buildTemplate({
    id: 'pub6-uodo-odroczenie-kary',
    category: 'RODO',
    title: 'Wniosek o odroczenie lub rozłożenie na raty administracyjnej kary pieniężnej',
    description:
      'Wniosek do Prezesa UODO o odroczenie terminu uiszczenia albo rozłożenie na raty administracyjnej kary pieniężnej. Trzeba wykazać ważny interes i dołączyć uzasadnienie.',
    sourceUrl: UODO,
    sourceLabel: UODO_LABEL,
    legalBasis: [uodo('105')],
    authority: 'Prezes Urzędu Ochrony Danych Osobowych (art. 105 ust. 2 UODO).',
    deadline:
      'Karę uiszcza się w terminie 14 dni od upływu terminu na wniesienie skargi albo od uprawomocnienia się orzeczenia sądu (art. 105 ust. 1 UODO); wniosek złóż przed upływem tego terminu.',
    risk: 'elevated',
    attachments: [
      'Kopia decyzji o nałożeniu administracyjnej kary pieniężnej',
      'Uzasadnienie ważnego interesu',
      'Dokumenty potwierdzające sytuację finansową lub organizacyjną',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż sygnaturę i datę decyzji o nałożeniu kary oraz termin jej uiszczenia (art. 105 ust. 1 UODO).',
      'Wykaż ważny interes, który uzasadnia odroczenie albo rozłożenie kary na raty (art. 105 ust. 2 UODO).',
      'Dołącz uzasadnienie wniosku (art. 105 ust. 3 UODO).',
      'Pamiętaj, że od nieuiszczonej kwoty naliczane są odsetki (art. 105 ust. 4 UODO).',
      'Opisz proponowany sposób spłaty w polu dotyczącym sytuacji, ale nie wpisuj kwot — organ ustali je w postanowieniu.',
      'Sprawdź, czy nie upłynął termin uiszczenia kary; wniosek po terminie może nie zostać uwzględniony.'
    ],
    heading: 'WNIOSEK O ODROCZENIE LUB ROZŁOŻENIE NA RATY KARY',
    intro:
      'Na podstawie art. 105 ust. 2 ustawy o ochronie danych osobowych wnoszę o odroczenie terminu uiszczenia albo rozłożenie na raty administracyjnej kary pieniężnej.',
    sections: [
      {
        field: f('decyzja', 'Decyzja o nałożeniu kary', 'Data, sygnatura i organ, który wydał decyzję o nałożeniu administracyjnej kary pieniężnej.', 'text'),
        heading: 'Decyzja'
      },
      {
        field: f('termin', 'Termin uiszczenia', 'Termin wskazany w decyzji albo wynikający z art. 105 ust. 1 UODO.', 'date'),
        heading: 'Termin'
      },
      {
        field: f('wniosek', 'Rodzaj ulgi', 'Wybierz, o co wnosisz.', 'select', [
          'odroczenie terminu uiszczenia kary',
          'rozłożenie kary na raty'
        ]),
        heading: 'Ulga'
      },
      {
        field: f('waznyInteres', 'Ważny interes', 'Wyjaśnij, dlaczego natychmiastowe uiszczenie kary jest niemożliwe lub znacznie utrudnione.'),
        heading: 'Ważny interes'
      },
      {
        field: f('sytuacja', 'Sytuacja finansowa lub organizacyjna', 'Opisz okoliczności i wskaż dokumenty, które je potwierdzają. Nie wpisuj kwot — organ ustali harmonogram.'),
        heading: 'Sytuacja'
      }
    ],
    requests: [
      'odroczenie terminu uiszczenia kary albo rozłożenie jej na raty',
      'wydanie postanowienia w tej sprawie'
    ],
    note: 'Wniosek nie uchyla decyzji o karze; Prezes UODO rozstrzyga o odroczeniu albo ratach w drodze postanowienia (art. 105 ust. 8 UODO).',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  })
];
