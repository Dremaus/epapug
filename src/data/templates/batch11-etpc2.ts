import type { LetterTemplate, TemplateField } from '../../lib/types';
import { buildTemplate } from '../template-helpers';
import { W_W_POLAND } from '../case-anchors';

/**
 * Partia 11 — dalsze pisma proceduralne ETPC: priorytet, rozprawa,
 * słuszne zadośćuczynienie, wycofanie skargi i uchylenie Rule 39.
 *
 * Cytacje pochodzą z oficjalnych tekstów ETPC. Mają `actSlug: ''` i
 * `sourceUrl`, bo Konwencja i Regulamin nie są aktami polskiego korpusu.
 */

const BATCH = '2026-12-06-s11';
const ECHR = 'https://www.echr.coe.int/documents/d/echr/Convention_ENG';
const ECHR_LABEL = 'Konwencja o ochronie praw człowieka i podstawowych wolności (ETPC)';
const RULES = 'https://www.echr.coe.int/documents/d/echr/Rules_Court_ENG';
const RULES_LABEL = 'Regulamin ETPC — wersja obowiązująca od 15.09.2025';
const PD39 = 'https://www.echr.coe.int/documents/d/echr/pd_interim_measures_eng';
const PD39_LABEL = 'Practice Direction — requests for interim measures (Rule 39)';

const echr = (article: string) => ({ actSlug: '', actShort: 'EKPC', article, sourceUrl: ECHR });
const rule = (article: string) => ({ actSlug: '', actShort: 'Regulamin ETPC', article, sourceUrl: RULES });

function f(id: string, label: string, hint: string, type: TemplateField['type'] = 'textarea'): TemplateField {
  return { id, label, hint, type, required: true };
}

const NO_FEE = 'Nie podajemy kwot ani opłat; sprawdź aktualne przepisy i pouczenie.';
const NO_SEND = 'ePapug niczego nie wysyła ani nie składa. Pismo złóż osobiście za potwierdzeniem albo listem poleconym.';
const NOT_FORM = 'To wzór redakcyjny, nie oficjalny formularz ETPC. Skargę wnosi się na formularzu Registry (Rule 47).';

export const BATCH11_ETPC2: LetterTemplate[] = [
  buildTemplate({
    id: 'etpc-wniosek-o-priorytet',
    addedIn: BATCH,
    category: 'Prawa człowieka',
    title: 'Wniosek o priorytet rozpatrzenia sprawy w ETPC',
    description: 'Wniosek o nadanie sprawie priorytetu ze względu na pilność lub znaczenie. Podstawa: Rule 41 Regulaminu.',
    sourceUrl: RULES,
    sourceLabel: RULES_LABEL,
    legalBasis: [rule('41')],
    authority: 'President of the Chamber lub właściwa formacja ETPC.',
    deadline: 'Brak sztywnego terminu; złóż niezwłocznie, wskazując pilność. Priorytet nie przedłuża terminów procesowych.',
    risk: 'elevated',
    attachments: ['Opis sprawy i numer, jeżeli jest', 'Dowody pilności', 'Informacja o zagrożeniu życia, zdrowia lub wolności', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wskaż konkretną przyczynę pilności: zagrożenie życia, zdrowia, wolności, bezpieczeństwa rodziny.',
      'Opisz, dlaczego zwykła kolejność rozpatrywania może wyrządzić nieodwracalną szkodę.',
      'Nie twierdź, że priorytet jest prawem; to decyzja Trybunału.',
      'Nie używaj wniosku o priorytet jako zamiennika Rule 39, jeżeli grozi bezpośrednia nieodwracalna szkoda.',
      'Pamiętaj, że sprawy międzypaństwowe są poza zwykłą polityką priorytetów.',
      NOT_FORM,
      NO_SEND
    ],
    heading: 'WNIOSEK O PRIORYTET ROZPATRZENIA SPRAWY',
    intro: 'Na podstawie Rule 41 Regulaminu wnoszę o nadanie sprawie priorytetu ze względu na jej pilność i znaczenie.',
    sections: [
      { field: f('sprawa', 'Sprawa', 'Numer, strony i przedmiot; jeżeli sprawa nie jest zarejestrowana, podaj datę wniesienia.', 'textarea'), heading: 'Sprawa' },
      { field: f('pilnosc', 'Pilność', 'Co grozi i w jakim terminie.', 'textarea'), heading: 'Pilność' },
      { field: f('znaczenie', 'Znaczenie', 'Dlaczego sprawa wymaga pierwszeństwa.', 'textarea'), heading: 'Znaczenie' },
      { field: f('zadanie', 'Żądanie', 'Nadanie priorytetu i wskazanie trybu.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['nadanie sprawie priorytetu', 'rozpatrzenie w pierwszej kolejności', 'poinformowanie o decyzji'],
    note: 'Priorytet jest decyzją organizacyjną Trybunału. Nie zmienia przesłanek dopuszczalności ani terminów. W bezpośrednim zagrożeniu rozważ Rule 39. ' + NO_FEE
  }),
  buildTemplate({
    id: 'etpc-wniosek-o-rozprawe',
    addedIn: BATCH,
    category: 'Prawa człowieka',
    title: 'Wniosek o przeprowadzenie rozprawy w ETPC',
    description: 'Wniosek o rozprawę przed Izbą lub Wielką Izbą. Podstawa: Rule 54 § 5 i Rule 59 § 3 Regulaminu.',
    sourceUrl: RULES,
    sourceLabel: RULES_LABEL,
    legalBasis: [rule('54'), rule('59')],
    authority: 'Chamber lub President of the Chamber.',
    deadline: 'Brak sztywnego terminu; złóż po komunikacji sprawy, przed zamknięciem procedury pisemnej. Sprawdź pouczenie.',
    risk: 'elevated',
    attachments: ['Opis sprawy i numer', 'Uzasadnienie potrzeby rozprawy', 'Lista świadków lub ekspertów, jeżeli dotyczy', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wyjaśnij, dlaczego rozprawa jest potrzebna, a sama procedura pisemna nie wystarcza.',
      'Wskaż, jakie kwestie wymagają bezpośredniego wyjaśnienia.',
      'Pamiętaj, że rozprawa jest co do zasady publiczna; można prosić o wyłączenie jawności w wyjątkowych przypadkach.',
      'Na rozprawie co do zasady obowiązuje reprezentacja; sprawdź wymogi językowe.',
      'Decyzja o rozprawie należy do Trybunału; wniosek nie gwarantuje jej przeprowadzenia.',
      NOT_FORM,
      NO_SEND
    ],
    heading: 'WNIOSEK O PRZEPROWADZENIE ROZPRAWY',
    intro: 'Na podstawie Rule 54 § 5 i Rule 59 § 3 Regulaminu wnoszę o przeprowadzenie rozprawy w sprawie.',
    sections: [
      { field: f('sprawa', 'Sprawa', 'Numer, strony i etap postępowania.', 'textarea'), heading: 'Sprawa' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego rozprawa jest potrzebna.', 'textarea'), heading: 'Uzasadnienie' },
      { field: f('swiadkowie', 'Świadkowie i eksperci', 'Kogo chcesz przesłuchać i w jakim celu.', 'textarea'), heading: 'Dowody' },
      { field: f('zadanie', 'Żądanie', 'Wyznaczenie rozprawy i tryb udziału.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['wyznaczenie rozprawy', 'umożliwienie udziału w rozprawie', 'poinformowanie o terminie'],
    note: 'Rozprawa jest wyjątkiem w sprawach, które można rozstrzygnąć na piśmie. Trybunał może odmówić. Publiczność rozprawy może zostać ograniczona. ' + NO_FEE
  }),
  buildTemplate({
    id: 'etpc-wniosek-o-sluszne-zadoscuczynienie',
    addedIn: BATCH,
    category: 'Prawa człowieka',
    title: 'Wniosek o słuszne zadośćuczynienie przed ETPC',
    description: 'Konkretne i wyliczone żądanie na podstawie art. 41 EKPC i Rule 60. Podstawa: art. 41 EKPC i Rule 60 Regulaminu.',
    sourceUrl: ECHR,
    sourceLabel: ECHR_LABEL,
    legalBasis: [echr('41'), rule('60')],
    authority: 'Chamber lub Committee, która rozpoznaje sprawę.',
    deadline: 'W terminie wyznaczonym na uwagi co do meritum (Rule 60 § 2); sprawdź pouczenie i nie czekaj do wyroku.',
    risk: 'elevated',
    attachments: ['Wyliczenie szkody majątkowej', 'Dokumenty potwierdzające wydatki i utracone korzyści', 'Opis krzywdy niemajątkowej', 'Dowody kosztów postępowania'],
    checklist: [
      'Złóż konkretne żądanie; bez niego Trybunał może w ogóle nie przyznać zadośćuczynienia.',
      'Rozpisz każdą kwotę i dołącz dokumenty; nie podawaj sum bez podstawy.',
      'Oddziel szkodę majątkową, krzywdę niemajątkową i koszty.',
      'Nie żądaj kary ani odszkodowania punitywnego; Trybunał przyznaje słuszne zadośćuczynienie, nie karę.',
      'Pamiętaj, że Trybunał może przyznać mniej niż żądasz albo oddalić żądanie w całości.',
      NOT_FORM,
      NO_SEND
    ],
    heading: 'WNIOSEK O SŁUSZNE ZADOŚĆUCZYNIENIE',
    intro: 'Na podstawie art. 41 Konwencji i Rule 60 Regulaminu wnoszę o zasądzenie słusznego zadośćuczynienia za szkodę i krzywdę oraz zwrot kosztów.',
    sections: [
      { field: f('majatkowa', 'Szkoda majątkowa', 'Utracone korzyści, wydatki, zniszczenie mienia; z wyliczeniem.', 'textarea'), heading: 'Szkoda majątkowa' },
      { field: f('niemajatkowa', 'Krzywda niemajątkowa', 'Cierpienie, upokorzenie, utrata godności; bez wyolbrzymiania.', 'textarea'), heading: 'Krzywda' },
      { field: f('koszty', 'Koszty', 'Honoraria, tłumaczenia, podróże; z dowodami.', 'textarea'), heading: 'Koszty' },
      { field: f('zadanie', 'Żądanie', 'Kwoty i odsetki; wskaż, co obejmuje każde żądanie.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['zasądzenie słusznego zadośćuczynienia', 'zwrot uzasadnionych kosztów', 'odsetki za opóźnienie, jeżeli są należne'],
    note: 'Bez konkretnego, udokumentowanego żądania Trybunał może je oddalić. To nie jest odszkodowanie cywilne ani kara dla państwa. ' + NO_FEE,
    caseAnchors: [W_W_POLAND]
  }),
  buildTemplate({
    id: 'etpc-wycofanie-skargi',
    addedIn: BATCH,
    category: 'Prawa człowieka',
    title: 'Wycofanie skargi z ETPC',
    description: 'Oświadczenie o wycofaniu skargi i wniosek o skreślenie sprawy. Podstawa: art. 37 EKPC i Rule 43 Regulaminu.',
    sourceUrl: ECHR,
    sourceLabel: ECHR_LABEL,
    legalBasis: [echr('37'), rule('43')],
    authority: 'Trybunał / Registry ETPC.',
    deadline: 'Brak sztywnego terminu; złóż niezwłocznie. Skutki wycofania sprawdź w pouczeniu.',
    risk: 'elevated',
    attachments: ['Numer sprawy', 'Oświadczenie o wycofaniu', 'Informacja o kosztach lub ugodzie, jeżeli dotyczy', 'Kopia pisma dla siebie'],
    checklist: [
      'Upewnij się, że chcesz wycofać skargę; decyzja może być trudna do cofnięcia.',
      'Sprawdź, czy nie masz zobowiązań z ugody lub deklaracji jednostronnej.',
      'Wskaż, czy wycofujesz całą skargę, czy tylko niektóre zarzuty.',
      'Poproś o pisemne potwierdzenie skreślenia sprawy.',
      'Pamiętaj, że wycofanie nie oznacza uznania, że skarga była bezzasadna.',
      NOT_FORM,
      NO_SEND
    ],
    heading: 'WYCOFANIE SKARGI',
    intro: 'Na podstawie art. 37 Konwencji i Rule 43 Regulaminu oświadczam, że wycofuję skargę, i wnoszę o skreślenie sprawy z listy.',
    sections: [
      { field: f('sprawa', 'Sprawa', 'Numer, strony i przedmiot.', 'textarea'), heading: 'Sprawa' },
      { field: f('oswiadczenie', 'Oświadczenie', 'Czy wycofujesz całą skargę, czy część zarzutów.', 'textarea'), heading: 'Oświadczenie' },
      { field: f('skutki', 'Skutki', 'Czy sprawa ma zostać skreślona, czy chcesz potwierdzenia.', 'textarea'), heading: 'Skutki' },
      { field: f('zadanie', 'Żądanie', 'Skreślenie i potwierdzenie.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['skreślenie sprawy z listy', 'potwierdzenie wycofania', 'rozstrzygnięcie o kosztach, jeżeli dotyczy'],
    note: 'Wycofanie może zakończyć sprawę bez wyroku. Nie wycofuj skargi pod presją; rozważ pomoc prawną. Skutki zależą od etapu i treści oświadczenia. ' + NO_FEE
  }),
  buildTemplate({
    id: 'etpc-wniosek-o-uchylenie-rule-39',
    addedIn: BATCH,
    category: 'Prawa człowieka',
    title: 'Wniosek o uchylenie lub zmianę środka tymczasowego Rule 39',
    description: 'Wniosek o uchylenie albo zmianę środka tymczasowego, gdy ustało ryzyko. Podstawa: Rule 39 i art. 34 EKPC.',
    sourceUrl: PD39,
    sourceLabel: PD39_LABEL,
    legalBasis: [rule('39'), echr('34')],
    authority: 'Duty judge, President of the Section lub właściwa formacja ETPC.',
    deadline: 'Brak sztywnego terminu; złóż niezwłocznie, gdy zmienią się okoliczności. Sprawdź pouczenie.',
    risk: 'high',
    attachments: ['Kopia decyzji o wskazaniu środka', 'Dowody zmiany okoliczności', 'Opis skutków dalszego obowiązywania', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wskaż, jaki środek tymczasowy obowiązuje i od kiedy.',
      'Opisz zmianę okoliczności, która uzasadnia uchylenie lub zmianę.',
      'Nie twierdź, że środek „wygasł” sam; potrzebna jest decyzja Trybunału.',
      'Pamiętaj, że środek tymczasowy jest wiążący do uchylenia.',
      'Nie używaj tego wniosku do ponownego rozpatrzenia meritum.',
      NOT_FORM,
      NO_SEND
    ],
    heading: 'WNIOSEK O UCHYLENIE LUB ZMIANĘ ŚRODKA TYMCZASOWEGO',
    intro: 'Na podstawie Rule 39 Regulaminu i art. 34 Konwencji wnoszę o uchylenie lub zmianę wskazanego środka tymczasowego.',
    sections: [
      { field: f('srodek', 'Środek', 'Rodzaj, data i zakres wskazania.', 'textarea'), heading: 'Środek' },
      { field: f('zmiana', 'Zmiana okoliczności', 'Co się zmieniło od wskazania.', 'textarea'), heading: 'Zmiana' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego dalsze obowiązywanie nie jest konieczne.', 'textarea'), heading: 'Uzasadnienie' },
      { field: f('zadanie', 'Żądanie', 'Uchylenie albo zmiana zakresu.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['uchylenie środka tymczasowego', 'ewentualnie zmianę jego zakresu', 'poinformowanie o decyzji'],
    note: 'Rule 39 jest wyjątkowy i wiążący. Uchylenie wymaga zmiany okoliczności lub ustania ryzyka; nie jest automatyczne. ' + NO_FEE
  })
];
