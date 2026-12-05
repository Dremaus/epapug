import type { LetterTemplate, TemplateField } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 7 (sesja 7, 2026-12-05): Kodeks postępowania karnego — instrumenty
 * dotąd nieobjęte wzorami: mediacja, organizacja społeczna, tłumacz,
 * zabezpieczenie majątkowe, kasacja, skarga do Sądu Najwyższego, sprostowanie
 * oczywistej omyłki, obserwacja psychiatryczna, wyjaśnienia na piśmie,
 * oskarżenie wzajemne i klauzula wykonalności.
 *
 * Zasady partii:
 * - każdy artykuł w legalBasis istnieje w public/corpus/acts/kpk.json;
 * - terminy podajemy tylko wtedy, gdy wynikają z treści cytowanego artykułu;
 *   w pozostałych miejscach piszemy „sprawdź” albo „brak”;
 * - nie podajemy kwot ani opłat;
 * - brak duplikatów z criminal.ts, criminal-s3.ts, batch5-kpk.ts,
 *   batch6-kpk.ts i batch5-criminal.ts. Odrzucone jako pokryte albo
 *   nieodpowiadające odrębnemu instrumentowi: uzupełnienie wyroku (420),
 *   sprostowanie protokołu (152), zażalenie na środek zapobiegawczy (252),
 *   wyrok łączny (570), wznowienie postępowania (540), ułaskawienie (560),
 *   apelacja (444–445), zażalenie na odmowę wszczęcia lub umorzenie (306),
 *   odszkodowanie za areszt (552), dostęp do akt (156), przesłuchanie
 *   świadka (177), opinia biegłego (193 i 201), oględziny i eksperyment
 *   (207 i 211), wyłączenie jawności (360), zwrot aktu oskarżenia (337)
 *   oraz sprzeciw od wyroku zaocznego (przepisy o wyroku zaocznym nie
 *   występują w korpusie).
 */

const BATCH = '2026-12-05-s7';
const KPK = 'https://api.sejm.gov.pl/eli/acts/DU/2026/490/text.pdf?type=T';
const KPK_LABEL = 'Kodeks postępowania karnego — tekst jednolity (API Sejmu)';

const kpk = (article: string) => ({ actSlug: 'kpk', actShort: 'KPK', article });

function f(
  id: string,
  label: string,
  hint: string,
  type: TemplateField['type'] = 'textarea',
  options?: string[]
): TemplateField {
  return { id, label, hint, type, required: true, ...(options ? { options } : {}) };
}

const SEND = 'Wyślij pismo listem poleconym za potwierdzeniem odbioru albo złóż osobiście za potwierdzeniem; zachowaj kopię.';

export const BATCH7_KPK: LetterTemplate[] = [
  buildTemplate({
    id: 'karne7-kpk-mediacja',
    category: 'Karne',
    title: 'Wniosek o skierowanie sprawy karnej do postępowania mediacyjnego',
    description:
      'Gdy oskarżony i pokrzywdzony chcą szukać porozumienia, sąd lub prokurator może — z inicjatywy albo za zgodą obu stron — skierować sprawę do mediacji (art. 23a § 1 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('23a'), kpk('178a')],
    authority: 'Sąd, referendarz sądowy albo prokurator prowadzący postępowanie (art. 23a § 1 KPK)',
    deadline:
      'Brak ustawowego terminu na złożenie wniosku — złóż go przed zakończeniem postępowania; sprawdź aktualny etap sprawy.',
    risk: 'elevated',
    attachments: [
      'Oświadczenie pokrzywdzonego o wyrażeniu zgody na mediację',
      'Oświadczenie oskarżonego o wyrażeniu zgody na mediację',
      'Wskazanie instytucji lub osoby uprawnionej do przeprowadzenia mediacji, jeżeli jest znana'
    ],
    checklist: [
      'Upewnij się, że zarówno oskarżony, jak i pokrzywdzony wyrażają zgodę na mediację — udział jest dobrowolny (art. 23a § 4 KPK).',
      'Wskaż, kto inicjuje mediację i jaki jest przedmiot sporu.',
      'Pamiętaj, że mediacja nie powinna trwać dłużej niż miesiąc, a jej okresu nie wlicza się do czasu postępowania przygotowawczego (art. 23a § 2 KPK).',
      'Nie oczekuj, że mediacja zastąpi rozstrzygnięcie o winie — jej wynik sąd ocenia wraz z innymi dowodami.',
      SEND
    ],
    heading: 'WNIOSEK O SKIEROWANIE SPRAWY DO MEDIACJI',
    intro:
      'Na podstawie art. 23a § 1 Kodeksu postępowania karnego wnoszę o skierowanie sprawy do postępowania mediacyjnego między pokrzywdzonym a oskarżonym.',
    sections: [
      {
        field: f('strony', 'Strony i ich zgoda', 'Wskaż oskarżonego i pokrzywdzonego oraz oświadczenia o zgodzie na mediację.'),
        heading: 'Strony i zgoda'
      },
      {
        field: f('przedmiot', 'Przedmiot mediacji', 'Czego dotyczy spór i jakie kwestie mają być omówione.'),
        heading: 'Przedmiot'
      },
      {
        field: f('mediator', 'Instytucja lub mediator', 'Wskaż znaną instytucję lub osobę uprawnioną; jeżeli nie znasz — napisz „brak wskazania”.', 'text')
      },
      {
        field: f('oczekiwania', 'Oczekiwania wobec mediacji', 'Np. naprawienie szkody, przeprosiny, porozumienie co do sposobu zakończenia sporu.'),
        heading: 'Oczekiwania'
      }
    ],
    requests: [
      'skierowanie sprawy do postępowania mediacyjnego',
      'wyznaczenie mediatora lub instytucji uprawnionej do przeprowadzenia mediacji'
    ],
    note:
      'Mediacja jest dobrowolna i poufna; mediator nie może być przesłuchiwany co do faktów poznanych w mediacji (art. 178a KPK).',
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'karne7-kpk-organizacja-spoleczna',
    category: 'Karne',
    title: 'Zgłoszenie organizacji społecznej o dopuszczenie do udziału w postępowaniu sądowym',
    description:
      'Organizacja społeczna może zgłosić udział w postępowaniu sądowym, jeżeli zachodzi potrzeba ochrony interesu społecznego lub indywidualnego objętego jej zadaniami statutowymi (art. 90 § 1 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('90'), kpk('91')],
    authority: 'Sąd rozpoznający sprawę (art. 90 § 1 KPK)',
    deadline:
      'Brak ustawowego terminu — zgłoszenie składa się w postępowaniu sądowym; sprawdź aktualny etap sprawy.',
    risk: 'elevated',
    attachments: [
      'Odpis statutu lub innego dokumentu regulującego działalność organizacji (art. 90 § 2 KPK)',
      'Pisemne upoważnienie przedstawiciela organizacji (art. 90 § 2 KPK)',
      'Wskazanie interesu społecznego lub indywidualnego objętego zadaniami statutowymi'
    ],
    checklist: [
      'Wskaż interes społeczny lub indywidualny, który ma być chroniony, i powiąż go z zadaniami statutowymi organizacji (art. 90 § 1–2 KPK).',
      'Wskaż przedstawiciela, który ma reprezentować organizację, i dołącz jego pisemne upoważnienie (art. 90 § 2 KPK).',
      'Pamiętaj, że sąd dopuszcza przedstawiciela, jeżeli przynajmniej jedna ze stron wyrazi zgodę, chyba że udział leży w interesie wymiaru sprawiedliwości (art. 90 § 3–4 KPK).',
      'Sprawdź, czy wskazany interes jest związany z rozpoznawaną sprawą — w przeciwnym razie sąd odmówi dopuszczenia (art. 90 § 5 KPK).',
      SEND
    ],
    heading: 'ZGŁOSZENIE ORGANIZACJI SPOŁECZNEJ O DOPUSZCZENIE DO UDZIAŁU W POSTĘPOWANIU',
    intro:
      'Na podstawie art. 90 § 1 Kodeksu postępowania karnego zgłaszam udział organizacji społecznej w postępowaniu sądowym.',
    sections: [
      {
        field: f('organizacja', 'Organizacja społeczna', 'Pełna nazwa, adres i dane rejestrowe organizacji.', 'text'),
        heading: 'Organizacja'
      },
      {
        field: f('interes', 'Interes społeczny lub indywidualny', 'Jaki interes ma być chroniony i dlaczego jest objęty zadaniami statutowymi organizacji.'),
        heading: 'Interes'
      },
      {
        field: f('przedstawiciel', 'Przedstawiciel', 'Imię, nazwisko i funkcja osoby, która ma reprezentować organizację.', 'text'),
        heading: 'Przedstawiciel'
      },
      {
        field: f('zwiazek', 'Związek ze sprawą', 'Jak interes wiąże się z przedmiotem rozpoznawanej sprawy.'),
        heading: 'Związek ze sprawą'
      }
    ],
    requests: [
      'dopuszczenie przedstawiciela organizacji społecznej do udziału w postępowaniu',
      'dopuszczenie przedstawiciela do udziału w rozprawie i umożliwienie mu wypowiedzi oraz składania oświadczeń na piśmie (art. 91 KPK)'
    ],
    note:
      'O dopuszczeniu decyduje sąd; zgoda stron nie jest jedyną przesłanką, a jej brak nie zawsze wyłącza udział (art. 90 § 3–4 KPK).',
    addedIn: BATCH,
    audience: 'oba'
  }),

  buildTemplate({
    id: 'karne7-kpk-tlumacz',
    category: 'Karne',
    title: 'Wniosek o wezwanie tłumacza w postępowaniu karnym',
    description:
      'Gdy zachodzi potrzeba przesłuchania osoby głuchej lub niemiej albo osoby niewładającej językiem polskim, należy wezwać tłumacza (art. 204 § 1 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('204')],
    authority: 'Sąd albo organ prowadzący czynność (prokurator, Policja)',
    deadline:
      'Brak ustawowego terminu — złóż wniosek przed wyznaczoną czynnością; sprawdź termin z wezwania.',
    risk: 'elevated',
    attachments: [
      'Wskazanie języka lub sposobu porozumiewania się',
      'Kopia wezwania na czynność, jeżeli je otrzymałeś'
    ],
    checklist: [
      'Wskaż, czy potrzebny jest tłumacz języka obcego, tłumacz języka migowego, czy inny sposób porozumiewania się (art. 204 § 1 KPK).',
      'Określ, której czynności dotyczy wniosek: przesłuchania, przełożenia pisma, zapoznania z dowodem (art. 204 § 1–2 KPK).',
      'Pamiętaj, że do tłumacza stosuje się odpowiednio przepisy dotyczące biegłych (art. 204 § 3 KPK).',
      'Wskaż, czy tłumacz ma przetłumaczyć pismo na język polski, czy z języka polskiego na inny język (art. 204 § 2 KPK).',
      SEND
    ],
    heading: 'WNIOSEK O WEZWANIE TŁUMACZA',
    intro:
      'Na podstawie art. 204 § 1 Kodeksu postępowania karnego wnoszę o wezwanie tłumacza do wskazanej niżej czynności.',
    sections: [
      {
        field: f('jezyk', 'Język lub sposób porozumiewania się', 'Np. język ukraiński, język migowy, sposób komunikacji osoby głuchej lub niemiej.', 'text'),
        heading: 'Język'
      },
      {
        field: f('czynnosc', 'Czynność', 'Przesłuchanie, przełożenie pisma, zapoznanie z dowodem — wskaż dokładnie.'),
        heading: 'Czynność'
      },
      {
        field: f('zakres', 'Zakres tłumaczenia', 'Co ma być tłumaczone i w jakim kierunku.'),
        heading: 'Zakres'
      }
    ],
    requests: [
      'wezwanie tłumacza do udziału w wskazanej czynności',
      'przetłumaczenie wskazanego pisma lub zapoznanie mnie z treścią dowodu'
    ],
    note:
      'Tłumacz powinien być bezstronny; jego udział nie zastępuje pouczenia o prawach i obowiązkach procesowych.',
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'karne7-kpk-zabezpieczenie-majatkowe',
    category: 'Karne',
    title: 'Wniosek pokrzywdzonego o zabezpieczenie majątkowe w postępowaniu karnym',
    description:
      'Gdy zachodzi uzasadniona obawa, że bez zabezpieczenia wykonanie orzeczenia o grzywnie, przepadku lub środku kompensacyjnym będzie niemożliwe albo znacznie utrudnione, pokrzywdzony może wnosić o zabezpieczenie majątkowe (art. 291 § 1 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('291'), kpk('292'), kpk('293')],
    authority: 'Sąd, a w postępowaniu przygotowawczym prokurator (art. 293 § 1 KPK)',
    deadline:
      'Brak ustawowego terminu — złóż wniosek, gdy ujawni się obawa udaremnienia wykonania orzeczenia; sprawdź aktualny etap sprawy.',
    risk: 'high',
    attachments: [
      'Wskazanie mienia, które ma podlegać zabezpieczeniu',
      'Dowody uzasadniające obawę udaremnienia lub utrudnienia wykonania orzeczenia',
      'Kopia zawiadomienia o przestępstwie albo aktu oskarżenia, jeżeli jest dostępna'
    ],
    checklist: [
      'Wskaż przestępstwo i orzeczenie, którego wykonanie ma być zabezpieczone (art. 291 § 1 KPK).',
      'Opisz uzasadnioną obawę, że bez zabezpieczenia wykonanie orzeczenia będzie niemożliwe albo znacznie utrudnione (art. 291 § 1 KPK).',
      'Wskaż mienie oskarżonego lub mienie, o którym mowa w art. 45 § 2 Kodeksu karnego, oraz sposób zabezpieczenia (art. 291 § 1–2 i art. 292 KPK).',
      'Pamiętaj, że zabezpieczenie powinno odpowiadać jedynie potrzebom tego, co ma zabezpieczać; kwotowy zakres określa organ (art. 293 § 2 KPK).',
      'Sprawdź, czy nie zachodzą przesłanki uchylenia zabezpieczenia z art. 291 § 4 KPK.'
    ],
    heading: 'WNIOSEK O ZABEZPIECZENIE MAJĄTKOWE',
    intro:
      'Na podstawie art. 291 § 1 w zw. z art. 292 i art. 293 Kodeksu postępowania karnego wnoszę o zabezpieczenie majątkowe wykonania przyszłego orzeczenia.',
    sections: [
      {
        field: f('czyn', 'Przestępstwo i możliwe orzeczenie', 'Opis czynu oraz orzeczenia, którego wykonanie ma być zabezpieczone (grzywna, przepadek, środek kompensacyjny, zwrot korzyści).'),
        heading: 'Podstawa zabezpieczenia'
      },
      {
        field: f('obawa', 'Obawa udaremnienia wykonania', 'Fakty wskazujące, że bez zabezpieczenia wykonanie orzeczenia będzie niemożliwe albo znacznie utrudnione.'),
        heading: 'Obawa'
      },
      {
        field: f('mienie', 'Mienie i sposób zabezpieczenia', 'Wskaż mienie oskarżonego lub inne mienie objęte przepisem; opisz proponowany sposób zabezpieczenia.'),
        heading: 'Mienie'
      },
      {
        field: f('zakres', 'Zakres zabezpieczenia', 'Jakie orzeczenie i w jakim zakresie ma być zabezpieczone; kwotę określi organ.'),
        heading: 'Zakres'
      }
    ],
    requests: [
      'zabezpieczenie majątkowe wykonania przyszłego orzeczenia w zakresie wskazanym we wniosku',
      'zastosowanie sposobu zabezpieczenia odpowiedniego do rodzaju mienia'
    ],
    note:
      'Zabezpieczenie ma charakter zabezpieczający, a nie rozstrzygający o winie; sprawa wysokiego ryzyka — skonsultuj wniosek z pełnomocnikiem.',
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'karne7-kpk-zazalenie-zabezpieczenie',
    category: 'Karne',
    title: 'Zażalenie na postanowienie o zabezpieczeniu majątkowym',
    description:
      'Na postanowienie w przedmiocie zabezpieczenia majątkowego przysługuje zażalenie; przepis art. 254 § 2 KPK stosuje się odpowiednio (art. 293 § 3 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('293'), kpk('254'), kpk('460')],
    authority:
      'Sąd właściwy do rozpoznania zażalenia — sprawdź pouczenie; jeżeli postanowienie wydał prokurator, zastosowanie ma art. 293 § 4 KPK',
    deadline:
      '7 dni od ogłoszenia, a gdy ustawa nakazuje doręczenie — od doręczenia (art. 460 KPK w zw. z art. 293 § 3 KPK); sprawdź pouczenie.',
    risk: 'high',
    attachments: [
      'Kopia zaskarżonego postanowienia',
      'Dowód doręczenia postanowienia',
      'Dowody uzasadniające zarzuty'
    ],
    checklist: [
      'Sprawdź datę ogłoszenia lub doręczenia postanowienia — termin wynosi 7 dni (art. 460 KPK).',
      'Wskaż, czy kwestionujesz istnienie przesłanek zabezpieczenia, zakres zabezpieczenia, czy sposób jego wykonania (art. 291–293 KPK).',
      'Pamiętaj, że art. 293 § 3 KPK odsyła do art. 254 § 2 KPK — sprawdź, czy zażalenie jest dopuszczalne w Twojej sytuacji.',
      'Jeżeli postanowienie wydał prokurator w okręgu innego sądu, wskaż sąd właściwy zgodnie z art. 293 § 4 KPK.',
      SEND
    ],
    heading: 'ZAŻALENIE NA POSTANOWIENIE O ZABEZPIECZENIU MAJĄTKOWYM',
    intro:
      'Na podstawie art. 293 § 3 w zw. z art. 460 Kodeksu postępowania karnego wnoszę zażalenie na postanowienie o zabezpieczeniu majątkowym.',
    sections: [
      {
        field: f('postanowienie', 'Zaskarżone postanowienie', 'Organ, data, sygnatura i treść rozstrzygnięcia o zabezpieczeniu.'),
        heading: 'Zaskarżone postanowienie'
      },
      {
        field: f('dataDoreczenia', 'Data ogłoszenia lub doręczenia', 'Od tej daty liczy się termin 7 dni.', 'date')
      },
      {
        field: f('zarzuty', 'Zarzuty i uzasadnienie', 'Dlaczego postanowienie jest błędne: brak przesłanek, nieodpowiedni zakres lub sposób zabezpieczenia.'),
        heading: 'Zarzuty'
      }
    ],
    requests: [
      'uchylenie zaskarżonego postanowienia albo zmianę zakresu lub sposobu zabezpieczenia'
    ],
    note:
      'Zażalenie nie wstrzymuje automatycznie wykonania postanowienia; sprawdź aktualne przepisy. Sprawa wysokiego ryzyka.',
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'karne7-kpk-kasacja',
    category: 'Karne',
    title: 'Kasacja od prawomocnego wyroku sądu odwoławczego (szkielet)',
    description:
      'Od prawomocnego wyroku sądu odwoławczego kończącego postępowanie może być wniesiona kasacja z powodu uchybień z art. 439 KPK lub innego rażącego naruszenia prawa (art. 519 i art. 523 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('519'), kpk('520'), kpk('523'), kpk('524'), kpk('525'), kpk('526')],
    authority: 'Sąd Najwyższy — za pośrednictwem sądu odwoławczego (art. 525 § 1 KPK)',
    deadline:
      '30 dni od doręczenia orzeczenia z uzasadnieniem (art. 524 § 1 KPK); wniosek o doręczenie uzasadnienia — 7 dni od ogłoszenia lub doręczenia (art. 524 § 1 KPK).',
    risk: 'high',
    attachments: [
      'Kopia prawomocnego orzeczenia z uzasadnieniem',
      'Dowód doręczenia orzeczenia',
      'Pełnomocnictwo adwokata lub radcy prawnego (art. 526 § 2 KPK)'
    ],
    checklist: [
      'Sprawdź, czy orzeczenie jest prawomocnym wyrokiem sądu odwoławczego kończącym postępowanie (art. 519 KPK).',
      'Wskaż uchybienie z art. 439 KPK albo inne rażące naruszenie prawa, które mogło mieć istotny wpływ na treść orzeczenia (art. 523 § 1 KPK).',
      'Pamiętaj, że kasacja nie może być wniesiona wyłącznie z powodu niewspółmierności kary (art. 523 § 1 KPK).',
      'Zgłoś wniosek o doręczenie orzeczenia z uzasadnieniem w terminie 7 dni, a kasację wnies w terminie 30 dni (art. 524 § 1 KPK).',
      'Kasację musi sporządzić i podpisać adwokat, radca prawny albo radca Prokuratorii Generalnej (art. 526 § 2 KPK).'
    ],
    heading: 'KASACJA',
    intro:
      'Na podstawie art. 519 w zw. z art. 523 § 1 Kodeksu postępowania karnego wnoszę kasację od prawomocnego wyroku sądu odwoławczego wskazanego poniżej.',
    sections: [
      {
        field: f('orzeczenie', 'Zaskarżone orzeczenie', 'Sąd, data, sygnatura i treść prawomocnego wyroku sądu odwoławczego.'),
        heading: 'Zaskarżone orzeczenie'
      },
      {
        field: f('dataDoreczenia', 'Data doręczenia z uzasadnieniem', 'Od tej daty liczy się termin 30 dni.', 'date')
      },
      {
        field: f('zarzuty', 'Zarzuty kasacyjne', 'Wskaż uchybienia z art. 439 KPK albo rażące naruszenia prawa i ich wpływ na orzeczenie.'),
        heading: 'Zarzuty'
      },
      {
        field: f('wnioski', 'Wnioski', 'Np. uchylenie zaskarżonego wyroku i przekazanie sprawy do ponownego rozpoznania.'),
        heading: 'Wnioski'
      }
    ],
    requests: [
      'uchylenie zaskarżonego wyroku w całości albo w części i przekazanie sprawy właściwemu sądowi do ponownego rozpoznania'
    ],
    note:
      'Kasacja jest nadzwyczajnym środkiem zaskarżenia; pismo musi przygotować adwokat lub radca prawny (art. 526 § 2 KPK). Sprawa wysokiego ryzyka.',
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'karne7-kpk-sprostowanie-omylki',
    category: 'Karne',
    title: 'Wniosek o sprostowanie oczywistej omyłki w orzeczeniu karnym',
    description:
      'Oczywiste omyłki pisarskie i rachunkowe oraz błędy w obliczeniu terminów w orzeczeniu lub uzasadnieniu można sprostować w każdym czasie (art. 105 § 1 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('105')],
    authority: 'Sąd lub organ, który popełnił omyłkę (art. 105 § 2 KPK)',
    deadline:
      'W każdym czasie (art. 105 § 1 KPK) — sprawdź treść orzeczenia i jego uzasadnienia.',
    risk: 'elevated',
    attachments: [
      'Kopia orzeczenia lub jego uzasadnienia z zaznaczoną omyłką',
      'Wskazanie prawidłowego brzmienia'
    ],
    checklist: [
      'Wskaż oczywistą omyłkę pisarską, rachunkową albo błąd w obliczeniu terminu (art. 105 § 1 KPK).',
      'Zacytuj błędne brzmienie i podaj prawidłowe brzmienie.',
      'Pamiętaj, że sprostowania dokonuje organ, który popełnił omyłkę (art. 105 § 2 KPK).',
      'Nie mieszaj sprostowania omyłki z uzupełnieniem wyroku (art. 420 KPK) ani ze sprostowaniem protokołu (art. 152 KPK).',
      'Na postanowienie o sprostowaniu wydane w pierwszej instancji służy zażalenie (art. 105 § 4 KPK).'
    ],
    heading: 'WNIOSEK O SPROSTOWANIE OCZYWISTEJ OMYŁKI',
    intro:
      'Na podstawie art. 105 § 1 Kodeksu postępowania karnego wnoszę o sprostowanie oczywistej omyłki w orzeczeniu wskazanym poniżej.',
    sections: [
      {
        field: f('orzeczenie', 'Orzeczenie', 'Sąd, data, sygnatura i część orzeczenia, w której występuje omyłka.'),
        heading: 'Orzeczenie'
      },
      {
        field: f('omylka', 'Omyłka', 'Zacytuj błędne brzmienie i wskaż, na czym polega oczywistość omyłki.'),
        heading: 'Omyłka'
      },
      {
        field: f('prawidlowe', 'Prawidłowe brzmienie', 'Podaj treść, która powinna znaleźć się w orzeczeniu.'),
        heading: 'Prawidłowe brzmienie'
      }
    ],
    requests: [
      'sprostowanie oczywistej omyłki w orzeczeniu w zakresie wskazanym we wniosku'
    ],
    note:
      'Sprostowanie nie zmienia merytorycznego rozstrzygnięcia; służy usunięciu oczywistej omyłki.',
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'karne7-kpk-skarga-sn-539a',
    category: 'Karne',
    title: 'Skarga do Sądu Najwyższego na wyrok sądu odwoławczego uchylający wyrok',
    description:
      'Od wyroku sądu odwoławczego uchylającego wyrok pierwszej instancji i przekazującego sprawę do ponownego rozpoznania stronom przysługuje skarga do Sądu Najwyższego (art. 539a § 1 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('539a'), kpk('539b'), kpk('539f')],
    authority: 'Sąd Najwyższy — za pośrednictwem sądu odwoławczego (art. 539f w zw. z art. 525 § 1 KPK)',
    deadline:
      '7 dni od doręczenia wyroku z uzasadnieniem (art. 539b § 1 KPK); sprawdź pouczenie.',
    risk: 'high',
    attachments: [
      'Kopia zaskarżonego wyroku z uzasadnieniem',
      'Dowód doręczenia wyroku',
      'Pełnomocnictwo adwokata lub radcy prawnego (art. 539f w zw. z art. 526 § 2 KPK)'
    ],
    checklist: [
      'Sprawdź, czy zaskarżony wyrok sądu odwoławczego uchylił wyrok pierwszej instancji i przekazał sprawę do ponownego rozpoznania (art. 539a § 1 KPK).',
      'Wskaż zarzut naruszenia art. 437 KPK albo uchybienia z art. 439 § 1 KPK (art. 539a § 3 KPK).',
      'Złóż skargę w terminie 7 dni od doręczenia wyroku z uzasadnieniem (art. 539b § 1 KPK).',
      'Pamiętaj, że wniesienie skargi wstrzymuje wykonanie zaskarżonego wyroku (art. 539b § 2 KPK).',
      'Skargę musi sporządzić i podpisać adwokat lub radca prawny (art. 539f w zw. z art. 526 § 2 KPK).'
    ],
    heading: 'SKARGA DO SĄDU NAJWYŻSZEGO',
    intro:
      'Na podstawie art. 539a § 1 Kodeksu postępowania karnego wnoszę skargę do Sądu Najwyższego na wyrok sądu odwoławczego wskazany poniżej.',
    sections: [
      {
        field: f('wyrok', 'Zaskarżony wyrok', 'Sąd, data, sygnatura i treść wyroku uchylającego oraz przekazującego sprawę.'),
        heading: 'Zaskarżony wyrok'
      },
      {
        field: f('dataDoreczenia', 'Data doręczenia z uzasadnieniem', 'Od tej daty liczy się termin 7 dni.', 'date')
      },
      {
        field: f('zarzuty', 'Zarzuty', 'Naruszenie art. 437 KPK albo uchybienia z art. 439 § 1 KPK.'),
        heading: 'Zarzuty'
      },
      {
        field: f('wnioski', 'Wnioski', 'Np. uchylenie zaskarżonego wyroku i przekazanie sprawy do ponownego rozpoznania.'),
        heading: 'Wnioski'
      }
    ],
    requests: [
      'uchylenie zaskarżonego wyroku w całości albo w części i przekazanie sprawy właściwemu sądowi odwoławczemu do ponownego rozpoznania'
    ],
    note:
      'Skarga jest odrębnym środkiem od kasacji; wymaga pomocy adwokata lub radcy prawnego. Sprawa wysokiego ryzyka.',
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'karne7-kpk-obserwacja-psychiatryczna',
    category: 'Karne',
    title: 'Wniosek o przeprowadzenie obserwacji w zakładzie leczniczym',
    description:
      'Gdy biegli zgłoszą konieczność połączenia badania stanu zdrowia psychicznego z obserwacją w zakładzie leczniczym, sąd orzeka o obserwacji, określając jej miejsce i czas (art. 203 § 1–2 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('203')],
    authority: 'Sąd — w postępowaniu przygotowawczym na wniosek prokuratora (art. 203 § 2 KPK)',
    deadline:
      'Brak ustawowego terminu — złóż wniosek przed zakończeniem badania; sprawdź aktualny etap sprawy.',
    risk: 'high',
    attachments: [
      'Opinia biegłych wskazująca potrzebę obserwacji',
      'Dokumentacja medyczna dotycząca stanu zdrowia psychicznego',
      'Wskazanie zakładu leczniczego, jeżeli jest znany'
    ],
    checklist: [
      'Wskaż, że biegli zgłosili konieczność połączenia badania z obserwacją w zakładzie leczniczym (art. 203 § 1 KPK).',
      'Opisz dowody wskazujące na duże prawdopodobieństwo popełnienia przestępstwa przez oskarżonego (art. 203 § 1 KPK).',
      'Pamiętaj, że obserwacja nie powinna trwać dłużej niż 4 tygodnie, a łączny czas w sprawie — 8 tygodni (art. 203 § 3 KPK).',
      'Uwzględnij, że art. 259 § 2 KPK stosuje się odpowiednio, chyba że oskarżony sam wnosi o poddanie go obserwacji (art. 203 § 1 KPK).',
      'Na postanowienie o obserwacji przysługuje zażalenie (art. 203 § 4 KPK).'
    ],
    heading: 'WNIOSEK O PRZEPROWADZENIE OBSERWACJI W ZAKŁADZIE LECZNICZYM',
    intro:
      'Na podstawie art. 203 § 1 i 2 Kodeksu postępowania karnego wnoszę o połączenie badania stanu zdrowia psychicznego z obserwacją w zakładzie leczniczym.',
    sections: [
      {
        field: f('opinia', 'Opinia biegłych', 'Kiedy biegli zgłosili potrzebę obserwacji i na jakiej podstawie.'),
        heading: 'Opinia biegłych'
      },
      {
        field: f('dowody', 'Dowody popełnienia przestępstwa', 'Fakty wskazujące na duże prawdopodobieństwo popełnienia zarzucanego czynu.'),
        heading: 'Dowody'
      },
      {
        field: f('zaklad', 'Zakład leczniczy i czas', 'Wskazanie zakładu, jeżeli jest znany, oraz przewidywany czas obserwacji.'),
        heading: 'Zakład i czas'
      }
    ],
    requests: [
      'przeprowadzenie obserwacji w zakładzie leczniczym w zakresie wskazanym we wniosku',
      'określenie miejsca i czasu obserwacji zgodnie z art. 203 § 2 KPK'
    ],
    note:
      'Obserwacja wiąże się z ograniczeniem wolności; sprawa wysokiego ryzyka — skonsultuj wniosek z obrońcą.',
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'karne7-kpk-wyjasnienia-na-pismie',
    category: 'Karne',
    title: 'Wniosek o umożliwienie złożenia wyjaśnień na piśmie w postępowaniu przygotowawczym',
    description:
      'W postępowaniu przygotowawczym oskarżonemu należy na jego żądanie umożliwić złożenie wyjaśnień na piśmie w toku przesłuchania (art. 176 § 1 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('176')],
    authority: 'Organ prowadzący przesłuchanie w postępowaniu przygotowawczym',
    deadline:
      'Brak ustawowego terminu — złóż żądanie przed przesłuchaniem; sprawdź termin czynności z wezwania.',
    risk: 'elevated',
    attachments: [
      'Kopia wezwania na przesłuchanie, jeżeli je otrzymałeś',
      'Projekt wyjaśnień na piśmie, jeżeli został przygotowany'
    ],
    checklist: [
      'Wskaż, że jesteś oskarżonym w postępowaniu przygotowawczym (art. 176 § 1 KPK).',
      'Zgłoś żądanie przed przesłuchaniem albo w jego toku, aby umożliwić złożenie wyjaśnień na piśmie (art. 176 § 1 KPK).',
      'Pamiętaj, że przesłuchujący może z ważnych powodów odmówić zgody na złożenie wyjaśnień na piśmie (art. 176 § 2 KPK).',
      'Pisemne wyjaśnienia podpisane i opatrzone datą stanowią załącznik do protokołu (art. 176 § 4 KPK).',
      SEND
    ],
    heading: 'WNIOSEK O UMOŻLIWIENIE ZŁOŻENIA WYJAŚNIEŃ NA PIŚMIE',
    intro:
      'Na podstawie art. 176 § 1 Kodeksu postępowania karnego wnoszę o umożliwienie mi złożenia wyjaśnień na piśmie w toku przesłuchania.',
    sections: [
      {
        field: f('przesluchanie', 'Przesłuchanie', 'Data, miejsce i organ przeprowadzający przesłuchanie.'),
        heading: 'Przesłuchanie'
      },
      {
        field: f('powody', 'Powody złożenia wyjaśnień na piśmie', 'Dlaczego chcesz złożyć wyjaśnienia w formie pisemnej.'),
        heading: 'Powody'
      },
      {
        field: f('zakres', 'Zakres wyjaśnień', 'Jakich okoliczności mają dotyczyć wyjaśnienia.'),
        heading: 'Zakres'
      }
    ],
    requests: [
      'umożliwienie złożenia wyjaśnień na piśmie w toku przesłuchania',
      'załączenie pisemnych wyjaśnień do protokołu (art. 176 § 4 KPK)'
    ],
    note:
      'Organ może odmówić zgody z ważnych powodów; pisemne wyjaśnienia nie zastępują ustnego przesłuchania.',
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'karne7-kpk-wzajemny-akt-oskarzenia',
    category: 'Karne',
    title: 'Wzajemny akt oskarżenia w sprawie z oskarżenia prywatnego',
    description:
      'Oskarżony w sprawie z oskarżenia prywatnego może do rozpoczęcia przewodu sądowego wnieść wzajemny akt oskarżenia przeciwko oskarżycielowi prywatnemu będącemu pokrzywdzonym (art. 497 § 1 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('497'), kpk('487'), kpk('498')],
    authority: 'Sąd rozpoznający sprawę z oskarżenia prywatnego',
    deadline:
      'Do rozpoczęcia przewodu sądowego na rozprawie głównej (art. 497 § 1 KPK).',
    risk: 'elevated',
    attachments: [
      'Kopia aktu oskarżenia wniesionego przeciwko Tobie',
      'Dowody czynu objętego wzajemnym oskarżeniem',
      'Wskazanie związku z czynem zarzucanym w pierwszym oskarżeniu'
    ],
    checklist: [
      'Sprawdź, czy sprawa toczy się z oskarżenia prywatnego, a oskarżyciel jest jednocześnie pokrzywdzonym (art. 497 § 1 KPK).',
      'Wskaż czyn ścigany z oskarżenia prywatnego, pozostający w związku z czynem, który zarzucono Tobie (art. 497 § 1 KPK).',
      'Złóż wzajemny akt oskarżenia przed rozpoczęciem przewodu sądowego na rozprawie głównej (art. 497 § 1 KPK).',
      'Pamiętaj, że oskarżenie wzajemne jest niedopuszczalne, jeżeli prokurator wcześniej wszczął postępowanie albo przyłączył się do postępowania (art. 498 § 1 KPK).',
      'Dołącz dowody i zachowaj kopię pisma.'
    ],
    heading: 'WZAJEMNY AKT OSKARŻENIA',
    intro:
      'Na podstawie art. 497 § 1 Kodeksu postępowania karnego wnoszę wzajemny akt oskarżenia przeciwko oskarżycielowi prywatnemu.',
    sections: [
      {
        field: f('oskarzyciel', 'Oskarżyciel prywatny', 'Imię, nazwisko i adres oskarżyciela prywatnego, przeciwko któremu wnosisz oskarżenie.', 'text'),
        heading: 'Oskarżyciel prywatny'
      },
      {
        field: f('czyn', 'Zarzucany czyn', 'Opis czynu, czasu, miejsca i sposobu działania.'),
        heading: 'Zarzucany czyn'
      },
      {
        field: f('zwiazek', 'Związek z pierwszym oskarżeniem', 'Jak czyn pozostaje w związku z czynem zarzucanym Tobie.'),
        heading: 'Związek'
      },
      {
        field: f('dowody', 'Dowody', 'Dokumenty, świadkowie i inne dowody.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'przyjęcie wzajemnego aktu oskarżenia',
      'łączne rozpoznanie obu spraw (art. 497 § 1 KPK)'
    ],
    note:
      'Wzajemny akt oskarżenia to odrębne oskarżenie, nie obrona w sprawie; wymaga konsultacji z adwokatem lub radcą prawnym.',
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'karne7-kpk-klauzula-wykonalnosci',
    category: 'Karne',
    title: 'Wniosek o nadanie klauzuli wykonalności orzeczeniu karnemu',
    description:
      'Sąd lub referendarz sądowy nadaje na żądanie osoby uprawnionej klauzulę wykonalności orzeczeniu podlegającemu wykonaniu w drodze egzekucji (art. 107 § 1 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('107')],
    authority: 'Sąd lub referendarz sądowy, który wydał orzeczenie — sprawdź właściwość',
    deadline:
      'Brak ustawowego terminu — złóż wniosek po uprawomocnieniu się orzeczenia; sprawdź jego treść.',
    risk: 'elevated',
    attachments: [
      'Kopia prawomocnego orzeczenia',
      'Dowód uprawomocnienia się orzeczenia',
      'Wskazanie roszczenia podlegającego egzekucji'
    ],
    checklist: [
      'Wskaż orzeczenie nakładające obowiązek naprawienia szkody, zadośćuczynienia, nawiązki albo ugodę (art. 107 § 1–3 KPK).',
      'Wykaż, że jesteś osobą uprawnioną do żądania klauzuli wykonalności (art. 107 § 1 KPK).',
      'Wskaż, że orzeczenie nadaje się do egzekucji w myśl przepisów Kodeksu postępowania cywilnego (art. 107 § 2 KPK).',
      'Pamiętaj, że sąd odmawia nadania klauzuli wykonalności ugodzie zawartej przed mediatorem, jeżeli jest sprzeczna z prawem lub zasadami współżycia społecznego (art. 107 § 4 KPK).',
      SEND
    ],
    heading: 'WNIOSEK O NADANIE KLAUZULI WYKONALNOŚCI',
    intro:
      'Na podstawie art. 107 § 1 Kodeksu postępowania karnego wnoszę o nadanie klauzuli wykonalności orzeczeniu wskazanemu poniżej.',
    sections: [
      {
        field: f('orzeczenie', 'Orzeczenie', 'Sąd, data, sygnatura i treść obowiązku podlegającego wykonaniu.'),
        heading: 'Orzeczenie'
      },
      {
        field: f('uprawnienie', 'Tytuł do żądania', 'Dlaczego jesteś osobą uprawnioną do żądania klauzuli.'),
        heading: 'Uprawnienie'
      },
      {
        field: f('egzekucja', 'Roszczenie podlegające egzekucji', 'Wskaż obowiązek i sposób, w jaki ma być wykonany.'),
        heading: 'Roszczenie'
      }
    ],
    requests: [
      'nadanie klauzuli wykonalności wskazanemu orzeczeniu'
    ],
    note:
      'Klauzula wykonalności otwiera drogę do egzekucji; zakres i sposób egzekucji określają przepisy Kodeksu postępowania cywilnego.',
    addedIn: BATCH,
    audience: 'obywatel'
  })
];
