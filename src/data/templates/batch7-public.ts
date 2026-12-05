import type { LetterTemplate } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 7 (sesja 7, 2026-12-05): prawo publiczne — uzupełnienie partii 5 i 6.
 *
 * Zasady partii:
 * - cytujemy wyłącznie artykuły obecne w public/corpus/acts/*.json (weryfikacja skryptem);
 * - artykuły z literą zapisujemy bez indeksu górnego (np. 43h, 77a);
 * - nie podajemy kwot ani opłat;
 * - świadomie pomijamy instrumenty już pokryte: ogólny wniosek o informację publiczną
 *   (w tym informację przetworzoną), skargę na bezczynność DIP, protest wyborczy,
 *   zaświadczenie o prawie do głosowania, rejestr statku powietrznego, rejestr okrętowy,
 *   protest morski, skargę na decyzję dyrektora ZK, przepustkę, uzasadnienie wyroku KPKW,
 *   zażalenie na niewniesienie wniosku o ukaranie oraz skargę kasacyjną PPSA.
 */

const BATCH = '2026-12-05-s7';

const KONSTYTUCJA = 'https://api.sejm.gov.pl/eli/acts/DU/1997/483/text.pdf?type=U';
const KONSTYTUCJA_LABEL = 'Konstytucja Rzeczypospolitej Polskiej — Dz.U. 1997 nr 78 poz. 483 (API Sejmu)';

const PORD = 'https://api.sejm.gov.pl/eli/acts/DU/2024/1251/text.pdf?type=T';
const PORD_LABEL = 'Prawo o ruchu drogowym — tekst jednolity Dz.U. 2024 poz. 1251 (API Sejmu)';

const UODO = 'https://api.sejm.gov.pl/eli/acts/DU/2019/1781/text.pdf?type=T';
const UODO_LABEL = 'Ustawa o ochronie danych osobowych — tekst jednolity Dz.U. 2019 poz. 1781 (API Sejmu)';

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

const SUS = 'https://api.sejm.gov.pl/eli/acts/DU/1998/887';
const SUS_LABEL = 'Ustawa o systemie ubezpieczeń społecznych — tekst jednolity (ISAP)';

const PK = 'https://api.sejm.gov.pl/eli/acts/DU/2014/827/text.pdf?type=T';
const PK_LABEL = 'Ustawa o prawach konsumenta — tekst (ISAP)';

const kon = (article: string) => ({ actSlug: 'konstytucja', actShort: 'Konstytucja RP', article });
const pord = (article: string) => ({ actSlug: 'prawo-o-ruchu-drogowym', actShort: 'PORD', article });
const uodo = (article: string) => ({ actSlug: 'uodo', actShort: 'UODO', article });
const ppsa = (article: string) => ({ actSlug: 'ppsa', actShort: 'PPSA', article });
const kpkw = (article: string) => ({ actSlug: 'kpk-wykroczenia', actShort: 'KPKW', article });
const kkw = (article: string) => ({ actSlug: 'kkw', actShort: 'KKW', article });
const km = (article: string) => ({ actSlug: 'kodeks-morski', actShort: 'Kodeks morski', article });
const kw = (article: string) => ({ actSlug: 'kodeks-wyborczy', actShort: 'Kodeks wyborczy', article });
const pl = (article: string) => ({ actSlug: 'prawo-lotnicze', actShort: 'Prawo lotnicze', article });
const sus = (article: string) => ({ actSlug: 'system-ubezpieczen-spolecznych', actShort: 'Ustawa o systemie ubezpieczeń społecznych', article });
const pk = (article: string) => ({ actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article });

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

export const BATCH7_PUBLIC: LetterTemplate[] = [
  // ——— Konstytucja ———
  buildTemplate({
    id: 'pub7-konst-skarga-konstytucyjna',
    category: 'Administracja',
    title: 'Skarga konstytucyjna do Trybunału Konstytucyjnego',
    description:
      'Skarga na niezgodność z Konstytucją ustawy lub innego aktu normatywnego, na podstawie którego sąd albo organ rozstrzygnął ostatecznie o wolnościach, prawach lub obowiązkach. Co do zasady wymaga wyczerpania drogi prawnej i spełnienia wymogów ustawy o Trybunale Konstytucyjnym.',
    sourceUrl: KONSTYTUCJA,
    sourceLabel: KONSTYTUCJA_LABEL,
    legalBasis: [kon('79')],
    authority:
      'Trybunał Konstytucyjny; skargę wnosi się po wyczerpaniu drogi prawnej, jeżeli jest wymagana (art. 79 ust. 1 Konstytucji).',
    deadline:
      'Brak terminu na wniesienie skargi w samym art. 79 Konstytucji; termin i wymogi formalne określa ustawa o organizacji i trybie postępowania przed Trybunałem Konstytucyjnym — sprawdź aktualny tekst i pouczenie.',
    risk: 'high',
    attachments: [
      'Odpis orzeczenia lub decyzji, na podstawie której rozstrzygnięto o wolnościach, prawach albo obowiązkach',
      'Dowód wyczerpania drogi prawnej (prawomocne orzeczenie albo decyzja ostateczna)',
      'Pełnomocnictwo, jeżeli skargę wnosi adwokat lub radca prawny',
      'Kopia skargi dla siebie'
    ],
    checklist: [
      'Wykaż, że sąd lub organ administracji publicznej rozstrzygnął ostatecznie o Twoich wolnościach, prawach albo obowiązkach określonych w Konstytucji (art. 79 ust. 1).',
      'Wskaż akt normatywny, którego zgodność z Konstytucją kwestionujesz, oraz przepis stanowiący podstawę rozstrzygnięcia.',
      'Wyjaśnij, dlaczego droga prawna jest wyczerpana; sprawdź przesłanki dopuszczalności w ustawie o Trybunale Konstytucyjnym.',
      'Sprawdź, czy skarga musi być sporządzona przez adwokata lub radcę prawnego — ustawa o TK określa wyjątki.',
      'Pilnuj terminu z ustawy o TK; art. 79 Konstytucji nie określa go samodzielnie.',
      'Pamiętaj, że skarga konstytucyjna nie jest apelacją, skargą kasacyjną ani skargą do sądu administracyjnego.',
      LAWYER
    ],
    heading: 'SKARGA KONSTYTUCYJNA',
    intro:
      'Na podstawie art. 79 ust. 1 Konstytucji Rzeczypospolitej Polskiej wnoszę skargę konstytucyjną na niezgodność wskazanego aktu normatywnego z Konstytucją.',
    sections: [
      {
        field: f('zaskarzonyAkt', 'Zaskarżony akt normatywny', 'Wskaż ustawę lub inny akt normatywny oraz konkretne przepisy, których zgodność z Konstytucją kwestionujesz.'),
        heading: 'Zaskarżony akt'
      },
      {
        field: f('rozstrzygniecie', 'Rozstrzygnięcie o wolnościach, prawach lub obowiązkach', 'Wskaż orzeczenie sądu albo decyzję organu, datę, sygnaturę i sposób rozstrzygnięcia.'),
        heading: 'Rozstrzygnięcie'
      },
      {
        field: f('podstawaRozstrzygniecia', 'Przepis stanowiący podstawę rozstrzygnięcia', 'Podaj artykuł i ustęp aktu normatywnego, na podstawie którego sąd lub organ orzekł.'),
        heading: 'Podstawa rozstrzygnięcia'
      },
      {
        field: f('naruszenieKonstytucji', 'Zarzut niezgodności z Konstytucją', 'Wskaż przepisy Konstytucji i wyjaśnij, na czym polega niezgodność zaskarżonego przepisu.'),
        heading: 'Zarzut'
      },
      {
        field: f('drogaPrawna', 'Wyczerpanie drogi prawnej', 'Wymień środki zaskarżenia i orzeczenia; wyjaśnij, dlaczego droga jest wyczerpana.'),
        heading: 'Droga prawna'
      },
      {
        field: f('termin', 'Termin wniesienia', 'Wskaż datę doręczenia rozstrzygnięcia i obliczenie terminu z ustawy o TK; wpisz „sprawdzę”, jeżeli nie znasz terminu.', 'text'),
        heading: 'Termin'
      }
    ],
    requests: [
      'stwierdzenie niezgodności wskazanego aktu normatywnego z Konstytucją',
      'rozpoznanie skargi zgodnie z zarzutami'
    ],
    note: 'Skarga konstytucyjna jest środkiem odrębnym od apelacji i skargi do sądu administracyjnego; nie wstrzymuje automatycznie wykonania orzeczenia.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Prawo o ruchu drogowym ———
  buildTemplate({
    id: 'pub7-pord-zwrot-dowodu-rejestracyjnego',
    category: 'Administracja',
    title: 'Wniosek o zwrot zatrzymanego dowodu rejestracyjnego',
    description:
      'Wniosek o zwrot dowodu rejestracyjnego zatrzymanego przez Policję, Straż Graniczną lub Służbę Celno-Skarbową po ustaniu przyczyny zatrzymania. Przy pojeździe krajowym zwrot następuje przez przekazanie do centralnej ewidencji pojazdów informacji o zwrocie.',
    sourceUrl: PORD,
    sourceLabel: PORD_LABEL,
    legalBasis: [pord('132')],
    authority:
      'Organ, który zatrzymał dowód rejestracyjny, albo organ, który go wydał — Policja, Straż Graniczna, Służba Celno-Skarbowa lub starosta (art. 132 ust. 6 PORD).',
    deadline:
      'Brak terminu na złożenie wniosku; zwrot następuje po ustaniu przyczyny zatrzymania i przekazaniu informacji o jej ustaniu (art. 132 ust. 6 PORD). Sprawdź pokwitowanie i wpis w centralnej ewidencji pojazdów.',
    risk: 'elevated',
    attachments: [
      'Pokwitowanie zatrzymania dowodu rejestracyjnego',
      'Dokument potwierdzający ustanie przyczyny zatrzymania, np. zaświadczenie o badaniu technicznym',
      'Kopia dowodu rejestracyjnego, jeżeli ją posiadasz',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż datę, miejsce i organ, który zatrzymał dowód rejestracyjny (art. 132 ust. 1 lub 1a PORD).',
      'Podaj podstawę zatrzymania i wyjaśnij, dlaczego już nie występuje.',
      'Dołącz pokwitowanie zatrzymania dokumentu (art. 132 ust. 2 PORD).',
      'Pamiętaj, że przy pojeździe krajowym zatrzymanie następuje przez wpis w centralnej ewidencji pojazdów, a zwrot przez przekazanie informacji o zwrocie (art. 132 ust. 1b i 6 PORD).',
      'Sprawdź, czy nie jest potrzebne dodatkowe zaświadczenie albo badanie techniczne.',
      'Zachowaj kopię wniosku i potwierdzenie jego złożenia.'
    ],
    heading: 'WNIOSEK O ZWROT ZATRZYMANEGO DOWODU REJESTRACYJNEGO',
    intro:
      'Na podstawie art. 132 Prawa o ruchu drogowym wnoszę o zwrot zatrzymanego dowodu rejestracyjnego po ustaniu przyczyny zatrzymania.',
    sections: [
      {
        field: f('dokument', 'Dane dowodu rejestracyjnego', 'Numer dowodu, numer rejestracyjny i numer VIN pojazdu.', 'text'),
        heading: 'Dokument'
      },
      {
        field: f('dataZatrzymania', 'Data zatrzymania', 'Data i miejsce zatrzymania dowodu rejestracyjnego.', 'date'),
        heading: 'Zatrzymanie'
      },
      {
        field: f('organZatrzymujacy', 'Organ zatrzymujący', 'Policja, Straż Graniczna, Służba Celno-Skarbowa albo jednostka upoważniona do badania technicznego; wskaż jednostkę i miejsce.', 'text'),
        heading: 'Organ'
      },
      {
        field: f('podstawa', 'Podstawa zatrzymania', 'Wybierz podstawę z art. 132 ust. 1 PORD.', 'select', [
          'pojazd zagraża bezpieczeństwu lub porządkowi ruchu',
          'pojazd narusza wymagania ochrony środowiska',
          'brak ważnego badania technicznego',
          'badanie techniczne wykonane przez nieupoważnioną jednostkę',
          'dane w dowodzie nie odpowiadają stanowi faktycznemu',
          'inna podstawa — opiszę w uzasadnieniu'
        ]),
        heading: 'Podstawa'
      },
      {
        field: f('ustaniePrzyczyny', 'Ustanie przyczyny', 'Opisz, co się zmieniło i jakie dokumenty to potwierdzają.'),
        heading: 'Ustanie przyczyny'
      }
    ],
    requests: [
      'zwrot zatrzymanego dowodu rejestracyjnego',
      'przekazanie do centralnej ewidencji pojazdów informacji o zwrocie dokumentu'
    ],
    note: 'Zatrzymanie dowodu rejestracyjnego nie jest równoznaczne z wyrejestrowaniem pojazdu ani odebraniem uprawnień do kierowania.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Ustawa o ochronie danych osobowych ———
  buildTemplate({
    id: 'pub7-uodo-uprzednie-konsultacje',
    category: 'RODO',
    title: 'Wniosek o przeprowadzenie uprzednich konsultacji z Prezesem UODO',
    description:
      'Wniosek administratora o konsultacje, gdy ocena skutków dla ochrony danych wskazuje wysokie ryzyko naruszenia praw osób. Prezes UODO informuje o nieudzieleniu konsultacji, jeżeli wniosek nie spełnia wymogów.',
    sourceUrl: UODO,
    sourceLabel: UODO_LABEL,
    legalBasis: [uodo('57')],
    authority: 'Prezes Urzędu Ochrony Danych Osobowych (art. 57 ust. 1 UODO).',
    deadline:
      'Brak ustawowego terminu na złożenie wniosku; Prezes UODO informuje o nieudzieleniu konsultacji, jeżeli wniosek nie spełnia wymogów (art. 57 ust. 3 UODO). Sprawdź wymogi rozporządzenia 2016/679 i Kodeksu postępowania administracyjnego.',
    risk: 'elevated',
    attachments: [
      'Opis planowanej operacji przetwarzania',
      'Wynik oceny skutków dla ochrony danych (DPIA)',
      'Wykaz zastosowanych środków bezpieczeństwa',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż administratora i planowaną operację przetwarzania, której dotyczy wniosek (art. 57 ust. 1 UODO).',
      'Dołącz wynik oceny skutków dla ochrony danych oraz wskaż wysokie ryzyko, które uzasadnia konsultacje.',
      'Opisz środki ograniczające ryzyko i zabezpieczenia, które zamierzasz zastosować.',
      'Pamiętaj, że wniosek musi spełniać wymogi rozporządzenia 2016/679 oraz Kodeksu postępowania administracyjnego (art. 57 ust. 2–3 UODO).',
      'Sprawdź, czy konsultacje są wymagane, czy wystarczy udokumentowana ocena skutków.',
      'Zachowaj kopię wniosku i dowód jego złożenia.'
    ],
    heading: 'WNIOSEK O PRZEPROWADZENIE UPRZEDNICH KONSULTACJI',
    intro:
      'Na podstawie art. 57 ust. 1 ustawy o ochronie danych osobowych wnoszę o przeprowadzenie uprzednich konsultacji dotyczących planowanej operacji przetwarzania.',
    sections: [
      {
        field: f('administrator', 'Administrator', 'Nazwa, adres siedziby i dane kontaktowe administratora.'),
        heading: 'Administrator'
      },
      {
        field: f('operacja', 'Planowana operacja przetwarzania', 'Opisz cel, zakres danych, kategorie osób i odbiorców.'),
        heading: 'Operacja'
      },
      {
        field: f('ocenaSkutkow', 'Ocena skutków dla ochrony danych', 'Wskaż datę i główne wnioski z oceny; dołącz dokument.'),
        heading: 'Ocena skutków'
      },
      {
        field: f('wysokieRyzyko', 'Wysokie ryzyko', 'Wyjaśnij, jakie ryzyko dla praw i wolności osób fizycznych występuje i dlaczego jest wysokie.'),
        heading: 'Ryzyko'
      },
      {
        field: f('srodki', 'Środki ograniczające ryzyko', 'Opisz zabezpieczenia techniczne i organizacyjne oraz planowane działania.'),
        heading: 'Środki'
      },
      {
        field: f('pelnomocnictwo', 'Pełnomocnictwo', 'Jeżeli wniosek składa pełnomocnik — wskaż dokument; w przeciwnym razie wpisz „brak”.', 'text'),
        heading: 'Pełnomocnictwo'
      }
    ],
    requests: [
      'przeprowadzenie uprzednich konsultacji',
      'wskazanie wymaganych działań albo stwierdzenie, że wniosek nie spełnia wymogów'
    ],
    note: 'Konsultacje nie zwalniają administratora z odpowiedzialności za zgodność przetwarzania z RODO i nie zastępują oceny skutków.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),

  // ——— Prawo o postępowaniu przed sądami administracyjnymi ———
  buildTemplate({
    id: 'pub7-ppsa-prawo-pomocy',
    category: 'Administracja',
    title: 'Wniosek o przyznanie prawa pomocy w postępowaniu sądowoadministracyjnym',
    description:
      'Wniosek o zwolnienie od kosztów sądowych i ustanowienie pełnomocnika w sprawie przed WSA lub NSA. Można go złożyć przed wszczęciem postępowania albo w jego toku.',
    sourceUrl: PPSA,
    sourceLabel: PPSA_LABEL,
    legalBasis: [ppsa('243'), ppsa('244'), ppsa('245'), ppsa('246'), ppsa('247')],
    authority: 'Sąd administracyjny, przed którym toczy się lub ma się toczyć postępowanie (art. 243 § 1 PPSA).',
    deadline:
      'Brak terminu na złożenie wniosku; można go złożyć przed wszczęciem postępowania lub w jego toku (art. 243 § 1 PPSA). Sprawdź, czy nie upłynął termin do wniesienia skargi.',
    risk: 'elevated',
    attachments: [
      'Oświadczenie o stanie majątkowym i dochodach',
      'Dokumenty potwierdzające wydatki i obciążenia, np. rachunki lub umowy',
      'Odpis skargi lub pisma, którego dotyczy wniosek',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż, czy wnosisz o prawo pomocy w zakresie całkowitym, czy częściowym (art. 245 PPSA).',
      'Wykaż, że nie jesteś w stanie ponieść kosztów postępowania bez uszczerbku utrzymania koniecznego (art. 246 § 1 PPSA).',
      'Wskaż, czy chcesz ustanowienia adwokata, radcy prawnego, doradcy podatkowego lub rzecznika patentowego (art. 244 PPSA).',
      'Pamiętaj, że prawo pomocy nie przysługuje przy oczywistej bezzasadności skargi (art. 247 PPSA).',
      'Dołącz dokumenty o dochodach i wydatkach; nie wpisuj kwot, których nie potrafisz udokumentować.',
      'Złóż wniosek przed upływem terminu do wniesienia skargi — samo złożenie wniosku nie przedłuża tego terminu.'
    ],
    heading: 'WNIOSEK O PRZYZNANIE PRAWA POMOCY',
    intro:
      'Na podstawie art. 243 § 1 w związku z art. 244–246 Prawa o postępowaniu przed sądami administracyjnymi wnoszę o przyznanie prawa pomocy.',
    sections: [
      {
        field: f('zakres', 'Zakres prawa pomocy', 'Wybierz zakres, którego dotyczy wniosek.', 'select', [
          'całkowite — zwolnienie od kosztów i ustanowienie pełnomocnika',
          'częściowe — zwolnienie od opłat sądowych',
          'częściowe — zwolnienie od wydatków',
          'częściowe — tylko ustanowienie pełnomocnika'
        ]),
        heading: 'Zakres'
      },
      {
        field: f('sytuacja', 'Sytuacja majątkowa i rodzinna', 'Opisz dochody, wydatki, obciążenia i skład rodziny. Nie podawaj kwot, jeśli nie możesz ich udokumentować.'),
        heading: 'Sytuacja'
      },
      {
        field: f('sprawa', 'Sprawa, której dotyczy wniosek', 'Wskaż przedmiot i etap postępowania oraz organ, którego decyzja jest zaskarżona.'),
        heading: 'Sprawa'
      },
      {
        field: f('pelnoMocnik', 'Pełnomocnik', 'Wskaż adwokata, radcę prawnego, doradcę podatkowego lub rzecznika patentowego, jeżeli chcesz wskazać osobę; w przeciwnym razie wpisz „brak”.', 'text'),
        heading: 'Pełnomocnik'
      },
      {
        field: f('dokumenty', 'Dokumenty', 'Wymień dokumenty potwierdzające sytuację majątkową.'),
        heading: 'Dokumenty'
      }
    ],
    requests: [
      'przyznanie prawa pomocy w wskazanym zakresie',
      'ustanowienie pełnomocnika, jeżeli wniosek obejmuje ustanowienie'
    ],
    note: 'Prawo pomocy nie zwalnia z obowiązku dochowania terminów; wniosek o prawo pomocy nie jest skargą.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Kodeks karny wykonawczy ———
  buildTemplate({
    id: 'pub7-kkw-przeniesienie-zaklad',
    category: 'Karne',
    title: 'Wniosek o przeniesienie do zakładu karnego typu półotwartego lub otwartego',
    description:
      'Wniosek skazanego o przeniesienie z zakładu zamkniętego do półotwartego lub otwartego, gdy postawa i zachowanie za tym przemawiają. Przy karze dożywocia obowiązują dłuższe okresy i dodatkowe badania.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('76'), kkw('82'), kkw('89')],
    authority:
      'Dyrektor zakładu karnego, w którym skazany odbywa karę; klasyfikację i opinię przygotowuje komisja penitencjarna (art. 76 § 1 pkt 1–2 i art. 89 KKW).',
    deadline:
      'Brak ustawowego terminu na złożenie i rozpatrzenie wniosku; sprawdź art. 89 KKW oraz regulamin wewnętrzny zakładu karnego.',
    risk: 'high',
    attachments: [
      'Opinia wychowawcy lub komisji penitencjarnej, jeżeli została wydana',
      'Dokumenty potwierdzające postawę i zachowanie, np. wnioski o nagrody, zaświadczenia o nauce lub pracy',
      'Kopia wniosku dla siebie'
    ],
    checklist: [
      'Wykaż, że postawa i zachowanie przemawiają za przeniesieniem do zakładu półotwartego lub otwartego (art. 89 § 1 KKW).',
      'Wskaż dotychczasowy typ zakładu i okres odbywania kary.',
      'Opisz udział w programie resocjalizacji, naukę, pracę i brak naruszeń porządku.',
      'Przy karze dożywocia sprawdź dłuższe okresy i wymóg badań (art. 89 § 3 KKW).',
      'Pamiętaj, że przeniesienie nie jest przepustką ani warunkowym zwolnieniem.',
      LAWYER
    ],
    heading: 'WNIOSEK O PRZENIESIENIE DO ZAKŁADU KARNEGO TYPU PÓŁOTWARTEGO LUB OTWARTEGO',
    intro:
      'Na podstawie art. 89 § 1 Kodeksu karnego wykonawczego wnoszę o przeniesienie do zakładu karnego typu półotwartego albo otwartego.',
    sections: [
      {
        field: f('zaklad', 'Obecny zakład karny', 'Nazwa i adres zakładu, w którym odbywasz karę.', 'text'),
        heading: 'Zakład'
      },
      {
        field: f('typObecny', 'Obecny typ zakładu', 'Wybierz typ zakładu, w którym obecnie odbywasz karę.', 'select', [
          'zakład zamknięty',
          'zakład półotwarty'
        ]),
        heading: 'Typ zakładu'
      },
      {
        field: f('okresKary', 'Okres odbywania kary', 'Data rozpoczęcia i przewidywany koniec kary; przy dożywociu wskaż okres już odbyty.'),
        heading: 'Okres kary'
      },
      {
        field: f('zachowanie', 'Postawa i zachowanie', 'Opisz zachowanie, udział w programach, naukę, pracę i otrzymane nagrody.'),
        heading: 'Zachowanie'
      },
      {
        field: f('uzasadnienie', 'Uzasadnienie przeniesienia', 'Wyjaśnij, dlaczego przeniesienie do lżejszego typu zakładu jest uzasadnione.'),
        heading: 'Uzasadnienie'
      }
    ],
    requests: [
      'przeniesienie do zakładu karnego typu półotwartego albo otwartego',
      'przeprowadzenie klasyfikacji i wydanie stosownej decyzji'
    ],
    note: 'Przeniesienie do lżejszego typu zakładu nie gwarantuje przepustki ani przedterminowego zwolnienia.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Kodeks morski ———
  buildTemplate({
    id: 'pub7-km-hipoteka-morska',
    category: 'Gospodarcze',
    title: 'Wniosek o wpis hipoteki morskiej do rejestru okrętowego',
    description:
      'Wniosek o wpis hipoteki morskiej na statku wpisanym do rejestru okrętowego. Do powstania hipoteki morskiej niezbędny jest wpis do rejestru, a oświadczenie właściciela wymaga formy pisemnej z podpisem notarialnie poświadczonym.',
    sourceUrl: KM,
    sourceLabel: KM_LABEL,
    legalBasis: [km('23'), km('29'), km('76'), km('77')],
    authority:
      'Izba morska prowadząca rejestr okrętowy, w którym statek jest wpisany (art. 23 § 1 i art. 29 § 1 pkt 9 Kodeksu morskiego).',
    deadline:
      'Brak terminu na złożenie wniosku; wpis hipoteki jest konstytutywny i następuje po złożeniu wymaganych dokumentów (art. 76 § 2 Kodeksu morskiego). Sprawdź wymogi izby morskiej.',
    risk: 'high',
    attachments: [
      'Oświadczenie właściciela o ustanowieniu hipoteki morskiej z podpisem notarialnie poświadczonym',
      'Umowa lub dokument zabezpieczanej wierzytelności',
      'Odpis z rejestru okrętowego',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż statek wpisany do rejestru okrętowego i izbę morską prowadzącą rejestr (art. 23 § 1 i art. 76 § 1 Kodeksu morskiego).',
      'Dołącz oświadczenie właściciela o ustanowieniu hipoteki z podpisem notarialnie poświadczonym (art. 77 Kodeksu morskiego).',
      'Wskaż wierzytelność zabezpieczoną hipoteką i osoby uprawnione.',
      'Pamiętaj, że do powstania hipoteki morskiej niezbędny jest wpis do rejestru (art. 76 § 2 Kodeksu morskiego).',
      'Sprawdź, czy statek nie jest już obciążony hipoteką lub ograniczeniem w rozporządzaniu (art. 29 § 1 pkt 9 Kodeksu morskiego).',
      LAWYER
    ],
    heading: 'WNIOSEK O WPIS HIPOTEKI MORSKIEJ',
    intro:
      'Na podstawie art. 76 § 1 i art. 77 Kodeksu morskiego wnoszę o wpis hipoteki morskiej do rejestru okrętowego.',
    sections: [
      {
        field: f('statek', 'Statek', 'Nazwa, numer IMO, sygnał wywoławczy i numer rejestrowy.', 'text'),
        heading: 'Statek'
      },
      {
        field: f('wlasciciel', 'Właściciel', 'Imię i nazwisko (nazwa) oraz adres właściciela statku.'),
        heading: 'Właściciel'
      },
      {
        field: f('wierzyciel', 'Wierzyciel hipoteczny', 'Imię i nazwisko (nazwa) oraz adres wierzyciela.'),
        heading: 'Wierzyciel'
      },
      {
        field: f('wierzytelnosc', 'Zabezpieczana wierzytelność', 'Opisz wierzytelność i podstawę jej powstania. Nie wpisuj kwot, jeżeli nie wynikają z dokumentu.'),
        heading: 'Wierzytelność'
      },
      {
        field: f('oswiadczenie', 'Oświadczenie właściciela', 'Wskaż datę i formę oświadczenia oraz notariusza, jeżeli je poświadczył.', 'text'),
        heading: 'Oświadczenie'
      },
      {
        field: f('wpisy', 'Dotychczasowe wpisy', 'Wskaż istniejące hipoteki, ograniczenia w rozporządzaniu lub wpisz „brak”.'),
        heading: 'Wpisy'
      }
    ],
    requests: [
      'wpisanie hipoteki morskiej do rejestru okrętowego',
      'wydanie poświadczonego wyciągu potwierdzającego wpis'
    ],
    note: 'Hipoteka morska jest zastawem wpisanym do rejestru okrętowego (art. 76 § 1 Kodeksu morskiego); wpis dotyczy statku wpisanego do tego rejestru.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),

  // ——— Kodeks wyborczy ———
  buildTemplate({
    id: 'pub7-kw-pelnomocnictwo-glosowanie',
    category: 'Administracja',
    title: 'Wniosek o sporządzenie aktu pełnomocnictwa do głosowania',
    description:
      'Wniosek wyborcy z niepełnosprawnością albo osoby, która w dniu głosowania kończy 60 lat, o sporządzenie aktu pełnomocnictwa. Wniosek składa się do wójta najpóźniej w 9 dniu przed wyborami.',
    sourceUrl: KW,
    sourceLabel: KW_LABEL,
    legalBasis: [kw('54'), kw('55'), kw('56')],
    authority:
      'Wójt gminy, w której wyborca jest ujęty w obwodzie głosowania, albo upoważniony pracownik urzędu gminy (art. 56 § 1–2 Kodeksu wyborczego).',
    deadline:
      'Najpóźniej w 9 dniu przed dniem wyborów (art. 56 § 2 Kodeksu wyborczego). Sprawdź kalendarz wyborczy i godziny pracy urzędu gminy.',
    risk: 'high',
    attachments: [
      'Kopia dokumentu potwierdzającego niepełnosprawność albo wiek, jeżeli organ tego wymaga',
      'Dane pełnomocnika: imię, nazwisko, PESEL i adres',
      'Kopia wniosku dla siebie'
    ],
    checklist: [
      'Sprawdź, czy należysz do kręgu wyborców uprawnionych do pełnomocnictwa (art. 54 § 1 i 3 Kodeksu wyborczego).',
      'Złóż wniosek do wójta najpóźniej w 9 dniu przed dniem wyborów (art. 56 § 2).',
      'Podaj dane wyborcy i pełnomocnika: imię, nazwisko, PESEL i adres (art. 56 § 2).',
      'Wskaż pełnomocnika, który ma prawo wybierania i nie jest członkiem komisji, mężem zaufania ani kandydatem (art. 55).',
      'Pamiętaj, że pełnomocnictwo jest wyłączone w obwodach za granicą, na statkach i w jednostkach pomocniczych (art. 54 § 4).',
      'Sprawdź, czy nie złożyłeś zamiaru głosowania korespondencyjnego (art. 54 § 4).',
      LAWYER
    ],
    heading: 'WNIOSEK O SPORZĄDZENIE AKTU PEŁNOMOCNICTWA DO GŁOSOWANIA',
    intro:
      'Na podstawie art. 54 i art. 56 Kodeksu wyborczego wnoszę o sporządzenie aktu pełnomocnictwa do głosowania w wyborach wskazanych niżej.',
    sections: [
      {
        field: f('wybory', 'Rodzaj wyborów', 'Wybierz wybory, których dotyczy pełnomocnictwo.', 'select', [
          'wybory do Sejmu i Senatu',
          'wybory Prezydenta Rzeczypospolitej',
          'wybory do Parlamentu Europejskiego',
          'wybory uzupełniające do Senatu'
        ]),
        heading: 'Wybory'
      },
      {
        field: f('uprawnienie', 'Podstawa uprawnienia', 'Wybierz przesłankę uprawniającą do pełnomocnictwa.', 'select', [
          'znaczny lub umiarkowany stopień niepełnosprawności',
          'ukończenie 60 lat najpóźniej w dniu głosowania'
        ]),
        heading: 'Uprawnienie'
      },
      {
        field: f('wyborca', 'Dane wyborcy', 'Imię, nazwisko, PESEL i adres zamieszkania.'),
        heading: 'Wyborca'
      },
      {
        field: f('pelnomocnik', 'Dane pełnomocnika', 'Imię, nazwisko, PESEL i adres; wskaż stosunek rodzinny, jeżeli pełnomocnik przyjmuje pełnomocnictwo od dwóch osób.'),
        heading: 'Pełnomocnik'
      },
      {
        field: f('miejsce', 'Miejsce i data', 'Gmina i adres, w którym chcesz złożyć wniosek; wskaż preferowany termin.', 'text'),
        heading: 'Miejsce i data'
      }
    ],
    requests: [
      'sporządzenie aktu pełnomocnictwa do głosowania',
      'przyjęcie wniosku i poinformowanie o terminie sporządzenia aktu'
    ],
    note: 'Pełnomocnictwo do głosowania nie jest tym samym co zaświadczenie o prawie do głosowania i nie jest dostępne w każdych wyborach.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Prawo lotnicze ———
  buildTemplate({
    id: 'pub7-pl-swiatectwo-zdatnosci',
    category: 'Administracja',
    title: 'Wniosek o wydanie świadectwa zdatności do lotu',
    description:
      'Wniosek do Prezesa ULC o wydanie świadectwa zdatności do lotu dla statku powietrznego nieobjętego nadzorem EASA. Świadectwo wydaje się na czas nie dłuższy niż 24 miesiące.',
    sourceUrl: PL,
    sourceLabel: PL_LABEL,
    legalBasis: [pl('45'), pl('49'), pl('50')],
    authority: 'Prezes Urzędu Lotnictwa Cywilnego (art. 49 ust. 1 i 7 Prawa lotniczego).',
    deadline:
      'Brak ustawowego terminu na złożenie wniosku; świadectwo wydaje się na czas nie dłuższy niż 24 miesiące (art. 49 ust. 2 Prawa lotniczego). Sprawdź wymagania techniczne i dokumentację.',
    risk: 'high',
    attachments: [
      'Dokumentacja techniczna statku powietrznego',
      'Certyfikat typu wydany lub uznany przez Prezesa ULC',
      'Dowód przeprowadzenia obsługi technicznej i przeglądów',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż, że statek jest zarejestrowany w rejestrze statków i nie jest objęty nadzorem EASA (art. 49 ust. 1 Prawa lotniczego).',
      'Dołącz dokumentację potwierdzającą zgodność stanu technicznego z certyfikatem typu i wymaganiami ciągłej zdatności do lotu.',
      'Pamiętaj, że bez ważnego świadectwa używanie statku na terytorium Polski jest zabronione (art. 45 Prawa lotniczego).',
      'Sprawdź, czy świadectwo nie wymaga odnowienia przed upływem 24 miesięcy (art. 49 ust. 2).',
      'W razie odmowy lub zawieszenia przeanalizuj uzasadnienie decyzji i pouczenie o środkach zaskarżenia.',
      LAWYER
    ],
    heading: 'WNIOSEK O WYDANIE ŚWIADECTWA ZDATNOŚCI DO LOTU',
    intro:
      'Na podstawie art. 49 ust. 1 Prawa lotniczego wnoszę o wydanie świadectwa zdatności do lotu dla statku powietrznego wskazanego niżej.',
    sections: [
      {
        field: f('statek', 'Statek powietrzny', 'Typ, znak rejestracyjny, numer seryjny i numer wpisu do rejestru.', 'text'),
        heading: 'Statek'
      },
      {
        field: f('wlasciciel', 'Właściciel lub użytkownik', 'Imię i nazwisko (nazwa) oraz adres.'),
        heading: 'Właściciel lub użytkownik'
      },
      {
        field: f('certyfikatTypu', 'Certyfikat typu', 'Numer i data certyfikatu typu wydanego lub uznanego przez Prezesa ULC.', 'text'),
        heading: 'Certyfikat typu'
      },
      {
        field: f('dokumentacja', 'Dokumentacja techniczna', 'Wymień dokumenty potwierdzające stan techniczny i wykonane obsługi.'),
        heading: 'Dokumentacja'
      },
      {
        field: f('cel', 'Przeznaczenie statku', 'Opisz sposób wykorzystania statku i planowany okres eksploatacji.'),
        heading: 'Przeznaczenie'
      }
    ],
    requests: [
      'wydanie świadectwa zdatności do lotu',
      'przeprowadzenie niezbędnych czynności kontrolnych'
    ],
    note: 'Świadectwo zdatności do lotu nie zastępuje pozwolenia na wykonywanie lotów ani innych dokumentów eksploatacyjnych.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),

  // ——— System ubezpieczeń społecznych ———
  buildTemplate({
    id: 'pub7-sus-odroczenie-skladek',
    category: 'Gospodarcze',
    title: 'Wniosek o odroczenie terminu płatności lub rozłożenie na raty należności z tytułu składek',
    description:
      'Wniosek płatnika składek do ZUS o odroczenie terminu płatności lub rozłożenie na raty należności z tytułu składek. Trzeba wykazać względy gospodarcze lub inne przyczyny zasługujące na uwzględnienie.',
    sourceUrl: SUS,
    sourceLabel: SUS_LABEL,
    legalBasis: [sus('29'), sus('77a')],
    authority:
      'Zakład Ubezpieczeń Społecznych — terenowa jednostka organizacyjna właściwa dla płatnika składek (art. 29 ustawy o systemie ubezpieczeń społecznych).',
    deadline:
      'Brak terminu na złożenie wniosku; złóż go przed upływem terminu płatności składek, którego dotyczy (art. 29 ustawy). Sprawdź decyzję i proponowany harmonogram.',
    risk: 'elevated',
    attachments: [
      'Uzasadnienie względów gospodarczych lub innych przyczyn',
      'Dokumenty potwierdzające sytuację finansową płatnika',
      'Wykaz należności objętych wnioskiem',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż należności z tytułu składek objęte wnioskiem i okres, którego dotyczą (art. 29 ustawy).',
      'Wykaż względy gospodarcze lub inne przyczyny zasługujące na uwzględnienie.',
      'Opisz możliwości płatnicze i proponowany harmonogram spłaty; nie wpisuj kwot, jeżeli nie wynikają z dokumentów.',
      'Dołącz dokumenty potwierdzające sytuację finansową.',
      'Pamiętaj, że odroczenie lub raty nie umarzają należności; ZUS zawiera umowę określającą warunki spłaty (art. 29 ust. 1a ustawy).',
      'Sprawdź, czy wniosek nie dotyczy należności cywilnoprawnych, które mają odrębny tryb (art. 77a ustawy).'
    ],
    heading: 'WNIOSEK O ODROCZENIE TERMINU PŁATNOŚCI LUB ROZŁOŻENIE NA RATY',
    intro:
      'Na podstawie art. 29 ustawy o systemie ubezpieczeń społecznych wnoszę o odroczenie terminu płatności albo rozłożenie na raty należności z tytułu składek.',
    sections: [
      {
        field: f('platnik', 'Płatnik składek', 'Nazwa, NIP, REGON i adres płatnika.', 'text'),
        heading: 'Płatnik'
      },
      {
        field: f('naleznosci', 'Należności objęte wnioskiem', 'Wskaż rodzaj należności i okres, którego dotyczą.'),
        heading: 'Należności'
      },
      {
        field: f('wzgledy', 'Względy gospodarcze lub inne przyczyny', 'Wyjaśnij, dlaczego terminowa płatność jest niemożliwa lub znacznie utrudniona.'),
        heading: 'Uzasadnienie'
      },
      {
        field: f('mozliwosci', 'Możliwości płatnicze', 'Opisz proponowany harmonogram i źródła spłaty. Nie wpisuj kwot, jeśli nie wynikają z dokumentów.'),
        heading: 'Możliwości płatnicze'
      },
      {
        field: f('dokumenty', 'Dokumenty', 'Wymień dokumenty potwierdzające sytuację finansową.'),
        heading: 'Dokumenty'
      }
    ],
    requests: [
      'odroczenie terminu płatności należności z tytułu składek albo rozłożenie ich na raty',
      'zawarcie umowy określającej warunki spłaty'
    ],
    note: 'Wniosek nie umarza należności; od nieopłaconych składek mogą naliczać się odsetki i dodatkowe opłaty.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),

  // ——— Prawa konsumenta ———
  buildTemplate({
    id: 'pub7-pk-tresci-cyfrowe-zgodnosc',
    category: 'Konsument',
    title: 'Żądanie doprowadzenia treści cyfrowej lub usługi cyfrowej do zgodności z umową',
    description:
      'Żądanie konsumenta wobec przedsiębiorcy, gdy treść cyfrowa lub usługa cyfrowa nie są zgodne z umową. Przedsiębiorca ma doprowadzić do zgodności w rozsądnym czasie i na swój koszt.',
    sourceUrl: PK,
    sourceLabel: PK_LABEL,
    legalBasis: [pk('43h'), pk('43j'), pk('43k'), pk('43m'), pk('43n')],
    authority: 'Przedsiębiorca, który dostarczył treść cyfrową lub usługę cyfrową (art. 43m ustawy o prawach konsumenta).',
    deadline:
      'Brak sztywnego terminu ustawowego; przedsiębiorca ma doprowadzić do zgodności w rozsądnym czasie od zgłoszenia (art. 43m ust. 4 ustawy). Sprawdź warunki umowy i opis treści.',
    risk: 'standard',
    attachments: [
      'Dowód zawarcia umowy i jej warunki',
      'Opis niezgodności oraz zrzuty ekranu lub nagrania',
      'Korespondencja z przedsiębiorcą',
      'Ewentualne potwierdzenie zgłoszenia usterki'
    ],
    checklist: [
      'Wskaż, czy umowa dotyczy treści cyfrowej, usługi cyfrowej, czy towaru służącego wyłącznie jako nośnik treści cyfrowej (art. 43h ustawy).',
      'Opisz niezgodność z umową: funkcjonalność, kompatybilność, interoperacyjność, dostępność lub aktualizacje (art. 43k ustawy).',
      'Załącz dowód zawarcia umowy i korespondencję; wskaż, kiedy zgłosiłeś problem.',
      'Zażądaj doprowadzenia do zgodności w rozsądnym czasie i bez nadmiernych niedogodności (art. 43m ust. 4 ustawy).',
      'Gdy doprowadzenie do zgodności jest niemożliwe, nadmiernie kosztowne, nie zostało wykonane w terminie albo brak zgodności jest istotny, możesz żądać obniżenia ceny albo odstąpienia od umowy (art. 43n ustawy).',
      'Zachowaj kopię żądania i dowód jego wysłania.'
    ],
    heading: 'ŻĄDANIE DOPROWADZENIA TREŚCI CYFROWEJ LUB USŁUGI CYFROWEJ DO ZGODNOŚCI Z UMOWĄ',
    intro:
      'Na podstawie art. 43m ustawy o prawach konsumenta żądam doprowadzenia treści cyfrowej lub usługi cyfrowej do zgodności z umową.',
    sections: [
      {
        field: f('umowa', 'Umowa', 'Data zawarcia, przedmiot i sposób dostarczenia treści cyfrowej lub usługi cyfrowej.'),
        heading: 'Umowa'
      },
      {
        field: f('niezgodnosc', 'Opis niezgodności', 'Co nie działa lub nie odpowiada umowie; wskaż komunikaty, błędy i daty.'),
        heading: 'Niezgodność'
      },
      {
        field: f('oczekiwanie', 'Żądanie', 'Opisz, jakiego działania przedsiębiorcy oczekujesz, np. naprawy, aktualizacji lub przywrócenia dostępu.'),
        heading: 'Żądanie'
      },
      {
        field: f('dotychczasowaKorespondencja', 'Dotychczasowa korespondencja', 'Wymień zgłoszenia, odpowiedzi i terminy.'),
        heading: 'Korespondencja'
      },
      {
        field: f('dowody', 'Dowody', 'Wymień dowody dołączone do żądania.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'doprowadzenie treści cyfrowej lub usługi cyfrowej do zgodności z umową',
      'potwierdzenie terminu i sposobu usunięcia niezgodności'
    ],
    note: 'Żądanie nie jest odstąpieniem od umowy; obniżenie ceny albo odstąpienie są możliwe w przypadkach z art. 43n ustawy.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Kodeks postępowania w sprawach o wykroczenia ———
  buildTemplate({
    id: 'pub7-kpkw-sprzeciw-referendarz',
    category: 'Karne',
    title: 'Sprzeciw od postanowienia lub zarządzenia referendarza sądowego w sprawie o wykroczenie',
    description:
      'Sprzeciw strony lub osoby, której dotyczy postanowienie albo zarządzenie referendarza sądowego. Sprzeciw powoduje utratę mocy orzeczenia i podlega rozpoznaniu przez sąd.',
    sourceUrl: KPKW,
    sourceLabel: KPKW_LABEL,
    legalBasis: [kpkw('103')],
    authority:
      'Sąd, w którym wydano zaskarżone postanowienie lub zarządzenie referendarza sądowego (art. 103 § 3a–3b KPKW).',
    deadline:
      '7 dni od ogłoszenia postanowienia lub zarządzenia, a gdy podlega doręczeniu — od daty doręczenia (art. 103 § 3b KPKW). Termin jest zawity.',
    risk: 'high',
    attachments: [
      'Kopia zaskarżonego postanowienia lub zarządzenia',
      'Dowód doręczenia albo ogłoszenia',
      'Dokumenty potwierdzające zarzuty',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż, czy zaskarżasz postanowienie, czy zarządzenie referendarza sądowego (art. 103 § 3a KPKW).',
      'Złóż sprzeciw w terminie 7 dni od ogłoszenia albo doręczenia (art. 103 § 3b).',
      'Wykaż, że jesteś stroną albo osobą, której postanowienie lub zarządzenie dotyczy.',
      'Opisz, dlaczego rozstrzygnięcie jest niezasadne, i wskaż dowody.',
      'Pamiętaj, że sprzeciw powoduje utratę mocy postanowienia lub zarządzenia i sprawa trafia do sądu.',
      LAWYER
    ],
    heading: 'SPRZECIW OD POSTANOWIENIA LUB ZARZĄDZENIA REFERENDARZA SĄDOWEGO',
    intro:
      'Na podstawie art. 103 § 3a Kodeksu postępowania w sprawach o wykroczenia wnoszę sprzeciw od postanowienia lub zarządzenia referendarza sądowego.',
    sections: [
      {
        field: f('rozstrzygniecie', 'Zaskarżone rozstrzygnięcie', 'Data, rodzaj i treść postanowienia lub zarządzenia referendarza.'),
        heading: 'Rozstrzygnięcie'
      },
      {
        field: f('dataDoreczenia', 'Data ogłoszenia lub doręczenia', 'Data ogłoszenia albo doręczenia zaskarżonego rozstrzygnięcia.', 'date'),
        heading: 'Doręczenie'
      },
      {
        field: f('zarzuty', 'Zarzuty', 'Wskaż, dlaczego rozstrzygnięcie jest niezasadne lub niezgodne z prawem.'),
        heading: 'Zarzuty'
      },
      {
        field: f('dowody', 'Dowody', 'Wymień dokumenty i wskaż, co każdy z nich wykazuje.'),
        heading: 'Dowody'
      },
      {
        field: f('zadanie', 'Żądanie', 'Wskaż, czego oczekujesz od sądu po rozpoznaniu sprzeciwu.'),
        heading: 'Żądanie'
      }
    ],
    requests: [
      'przyjęcie sprzeciwu',
      'rozpoznanie sprawy przez sąd i uchylenie albo zmiana zaskarżonego rozstrzygnięcia'
    ],
    note: 'Sprzeciw nie jest zażaleniem i nie składa się go do sądu odwoławczego; powoduje utratę mocy zaskarżonego rozstrzygnięcia.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'obywatel'
  })
];
