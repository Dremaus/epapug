import type { LetterTemplate, TemplateField } from '../../lib/types';
import { buildTemplate } from '../template-helpers';
import { W_W_POLAND, W_W_RULE39 } from '../case-anchors';

/**
 * Partia 10 — pisma proceduralne do Europejskiego Trybunału Praw Człowieka.
 *
 * To nie jest oficjalny formularz Trybunału. Skargę indywidualną wnosi się na
 * formularzu udostępnianym przez Registry (Rule 47 Regulaminu). Wzory pomagają
 * uporządkować fakty, sformułować żądania i przejść przez procedury po wyroku.
 *
 * Cytacje pochodzą z oficjalnych tekstów ETPC (Konwencja i Regulamin), dlatego
 * mają `actSlug: ''` i `sourceUrl` do dokumentu źródłowego. Test partii 10
 * sprawdza je względem allowlisty artykułów i numerów Rules — nie względem
 * polskiego korpusu aktów.
 */

const BATCH = '2026-12-06-s10';
const ECHR = 'https://www.echr.coe.int/documents/d/echr/Convention_ENG';
const ECHR_LABEL = 'Konwencja o ochronie praw człowieka i podstawowych wolności (ETPC)';
const RULES = 'https://www.echr.coe.int/documents/d/echr/Rules_Court_ENG';
const RULES_LABEL = 'Regulamin ETPC — wersja obowiązująca od 15.09.2025';
const PD39 = 'https://www.echr.coe.int/documents/d/echr/pd_interim_measures_eng';
const PD39_LABEL = 'Practice Direction — requests for interim measures (Rule 39)';
const CM = 'https://www.coe.int/en/web/execution/the-supervision-process';
const CM_LABEL = 'Komitet Ministrów Rady Europy — nadzór nad wykonaniem wyroków';

const echr = (article: string) => ({ actSlug: '', actShort: 'EKPC', article, sourceUrl: ECHR });
const rule = (article: string) => ({ actSlug: '', actShort: 'Regulamin ETPC', article, sourceUrl: RULES });

function f(id: string, label: string, hint: string, type: TemplateField['type'] = 'textarea'): TemplateField {
  return { id, label, hint, type, required: true };
}

const NO_FEE = 'Nie podajemy kwot ani opłat; sprawdź aktualne przepisy i pouczenie.';
const NO_SEND = 'ePapug niczego nie wysyła ani nie składa. Pismo złóż osobiście za potwierdzeniem albo listem poleconym.';
const NOT_FORM = 'To wzór redakcyjny, nie oficjalny formularz ETPC. Skargę wnosi się na formularzu Registry (Rule 47).';

export const BATCH10_ETPC: LetterTemplate[] = [
  buildTemplate({
    id: 'etpc-szkic-skargi',
    addedIn: BATCH,
    category: 'Prawa człowieka',
    title: 'Szkic skargi indywidualnej do ETPC',
    description: 'Redakcyjny szkic faktów, zarzutów, dopuszczalności i żądania do przeniesienia na oficjalny formularz. Podstawa: art. 34, 35 i 41 EKPC oraz Rule 47.',
    sourceUrl: ECHR,
    sourceLabel: ECHR_LABEL,
    legalBasis: [echr('34'), echr('35'), echr('41'), rule('47')],
    authority: 'Registry of the European Court of Human Rights, Council of Europe, Strasbourg.',
    deadline: '4 miesiące od ostatecznej decyzji krajowej (art. 35 § 1 EKPC). Liczy się data stempla pocztowego; faks nie przerywa terminu.',
    risk: 'high',
    attachments: ['Kopie decyzji krajowych', 'Dowód wyczerpania środków krajowych', 'Najważniejsze dowody i dokumenty', 'Informacja o innych postępowaniach międzynarodowych', 'Podpisany formularz i oświadczenie o pełnomocnictwie, jeżeli dotyczy'],
    checklist: [
      'Pobierz oficjalny formularz z serwisu ETPC; tego szkicu nie wysyłaj jako formularza.',
      'Wpisz na formularzu fakty, zarzuty i wyjaśnienie spełnienia przesłanek z art. 35 EKPC.',
      'Załącz kopie, nie oryginały; dokumenty ponumeruj i uporządkuj według dat.',
      'Wskaż ostateczną decyzję krajową i datę jej doręczenia; sprawdź, czy minęło mniej niż 4 miesiące.',
      'Nie łącz spraw, których nie łączy jedna podstawa faktyczna i jeden ciąg postępowania.',
      'Złóż konkretne żądanie słusznego zadośćuczynienia, jeżeli go chcesz; bez wyliczenia sąd może je oddalić.',
      'Wyślij formularz pocztą; eComms służy do komunikacji po komunikacji sprawy rządowi, a nie do wniesienia skargi.',
      NOT_FORM,
      NO_SEND
    ],
    heading: 'SZKIC SKARGI INDYWIDUALNEJ DO ETPC',
    intro: 'Niniejszy dokument porządkuje materiał do skargi indywidualnej. Skargę wnosi się na oficjalnym formularzu Trybunału, zgodnie z art. 34 i art. 35 Konwencji oraz Rule 47 Regulaminu.',
    sections: [
      { field: f('fakty', 'Stan faktyczny', 'Chronologia: co, kiedy, gdzie, kto i jakie decyzje krajowe.', 'textarea'), heading: 'Stan faktyczny' },
      { field: f('zarzuty', 'Zarzuty', 'Które artykuły EKPC naruszono i w jaki sposób; bez ogólnych haseł.', 'textarea'), heading: 'Zarzuty' },
      { field: f('dopuszczalnosc', 'Dopuszczalność', 'Wyczerpanie środków, termin, status ofiary, brak tej samej sprawy w innym organie.', 'textarea'), heading: 'Dopuszczalność' },
      { field: f('zadoscuczynienie', 'Słuszne zadośćuczynienie', 'Jakiej kwoty lub innego rozstrzygnięcia żądasz i na jakiej podstawie.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['przyjęcie skargi do rozpatrzenia', 'stwierdzenie naruszenia wskazanych artykułów EKPC', 'słuszne zadośćuczynienie, jeżeli zostało wskazane'],
    note: 'To szkic, nie formularz. Trybunał odrzuca większość skarg na etapie formalnym; najczęstsze błędy to brak dokumentów, przekroczenie 4 miesięcy i niewyczerpanie środków krajowych. ' + NO_FEE,
    caseAnchors: [W_W_POLAND]
  }),
  buildTemplate({
    id: 'etpc-wniosek-srodek-tymczasowy',
    addedIn: BATCH,
    category: 'Prawa człowieka',
    title: 'Wniosek o środek tymczasowy Rule 39',
    description: 'Wniosek o wskazanie środka tymczasowego w sytuacji bezpośredniego ryzyka nieodwracalnej szkody. Podstawa: art. 34 EKPC i Rule 39.',
    sourceUrl: PD39,
    sourceLabel: PD39_LABEL,
    legalBasis: [echr('34'), rule('39')],
    authority: 'Duty judge lub właściwa formacja ETPC; wniosek składa się odrębnie, zgodnie z Practice Direction.',
    deadline: 'Natychmiast; sprawdź aktualny kanał Rule 39. Nie przedłuża terminu do wniesienia skargi co do meritum (art. 35 EKPC); działaj równolegle.',
    risk: 'high',
    attachments: ['Opis bezpośredniego zagrożenia', 'Dowody nieodwracalności szkody', 'Kopie decyzji i pism krajowych', 'Dane kontaktowe pełnomocnika lub osoby upoważnionej'],
    checklist: [
      'Wykaż bezpośrednie ryzyko nieodwracalnej szkody, której nie da się naprawić później.',
      'Opisz, jakie działania krajowe podjąłeś i dlaczego nie przyniosły ochrony.',
      'Wskaż konkretny środek: wstrzymanie wydalenia, przeniesienia, leczenia, wykonania kary.',
      'Nie używaj zwykłego formularza kontaktowego ani e-maila; sprawdź aktualny kanał Rule 39.',
      'Pamiętaj, że środek tymczasowy nie rozstrzyga sprawy co do meritum i może zostać uchylony.',
      'Jeżeli sprawa jest już zarejestrowana, podaj numer i sygnaturę.',
      NOT_FORM,
      NO_SEND
    ],
    heading: 'WNIOSEK O WSKAZANIE ŚRODKA TYMCZASOWEGO (RULE 39)',
    intro: 'Na podstawie art. 34 Konwencji i Rule 39 Regulaminu wnoszę o wskazanie środka tymczasowego ze względu na bezpośrednie ryzyko nieodwracalnej szkody.',
    sections: [
      { field: f('zagrozenie', 'Zagrożenie', 'Co konkretnie grozi i kiedy; bez ogólnych obaw.', 'textarea'), heading: 'Zagrożenie' },
      { field: f('nieodwracalnosc', 'Nieodwracalność', 'Dlaczego późniejsza naprawa nie będzie możliwa.', 'textarea'), heading: 'Nieodwracalność' },
      { field: f('dotychczasowe', 'Działania krajowe', 'Jakie środki podjąłeś i jaka była reakcja organów.', 'textarea'), heading: 'Działania krajowe' },
      { field: f('zadanie', 'Żądany środek', 'Np. wstrzymanie wydalenia, przeniesienia, zabiegu lub wykonania kary.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['wskazanie wskazanego środka tymczasowego', 'wstrzymanie działań do czasu rozpatrzenia sprawy', 'poinformowanie o dalszym trybie'],
    note: 'Rule 39 jest wyjątkowy i wiążący. Niezastosowanie się państwa może być naruszeniem art. 34 EKPC. To nie jest wyrok co do meritum. ' + NO_FEE,
    caseAnchors: [W_W_RULE39]
  }),
  buildTemplate({
    id: 'etpc-wniosek-pomoc-prawna',
    addedIn: BATCH,
    category: 'Prawa człowieka',
    title: 'Wniosek o pomoc prawną przed ETPC',
    description: 'Wniosek o przyznanie nieodpłatnej pomocy prawnej po komunikacji sprawy. Podstawa: art. 34 EKPC oraz Rules 105–107.',
    sourceUrl: RULES,
    sourceLabel: RULES_LABEL,
    legalBasis: [echr('34'), rule('105'), rule('106'), rule('107')],
    authority: 'President of the Chamber / Registry ETPC.',
    deadline: 'Po otrzymaniu uwag rządu co do dopuszczalności (art. 34 EKPC); wniosek można złożyć wcześniej, ale decyzja zwykle zapada na tym etapie. Sprawdź pouczenie.',
    risk: 'elevated',
    attachments: ['Formularz oświadczenia o dochodach i majątku', 'Dokumenty potwierdzające dochody i zobowiązania', 'Kopia komunikacji sprawy', 'Dane pełnomocnika, jeżeli jest'],
    checklist: [
      'Wypełnij formularz oświadczenia majątkowego i dołącz dokumenty potwierdzające.',
      'Wykaż, że nie stać Cię na pokrycie kosztów w całości lub części.',
      'Wskaż, dlaczego pomoc jest konieczna dla należytego prowadzenia sprawy.',
      'Pamiętaj, że pomoc może obejmować honorarium, podróże i inne wydatki, ale nie jest automatyczna.',
      'Pomoc może zostać cofnięta lub zmieniona, jeżeli warunki się zmienią.',
      'Nie uiszczaj opłat, których Trybunał nie wymaga; sprawdź pouczenie.',
      NOT_FORM,
      NO_SEND
    ],
    heading: 'WNIOSEK O POMOC PRAWNĄ',
    intro: 'Na podstawie art. 34 Konwencji oraz Rules 105–107 Regulaminu wnoszę o przyznanie nieodpłatnej pomocy prawnej w postępowaniu przed Trybunałem.',
    sections: [
      { field: f('sprawa', 'Sprawa', 'Numer sprawy, etap i przedmiot.', 'textarea'), heading: 'Sprawa' },
      { field: f('dochody', 'Dochody i majątek', 'Źródła dochodów, oszczędności, majątek; bez danych zbędnych.', 'textarea'), heading: 'Dochody' },
      { field: f('zobowiazania', 'Zobowiązania', 'Stałe wydatki, osoby na utrzymaniu, inne obciążenia.', 'textarea'), heading: 'Zobowiązania' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego nie możesz ponieść kosztów i dlaczego pomoc jest potrzebna.', 'textarea'), heading: 'Uzasadnienie' }
    ],
    requests: ['przyznanie pomocy prawnej', 'wyznaczenie pełnomocnika', 'pokrycie uzasadnionych kosztów postępowania'],
    note: 'Pomoc prawna nie jest przyznawana na samo przygotowanie skargi; zwykle dotyczy etapu po komunikacji. Decyzja zależy od dochodów i potrzeb sprawy. ' + NO_FEE
  }),
  buildTemplate({
    id: 'etpc-odwolanie-wielka-izba',
    addedIn: BATCH,
    category: 'Prawa człowieka',
    title: 'Odwołanie od wyroku Izby do Wielkiej Izby',
    description: 'Wniosek o przekazanie sprawy do Wielkiej Izby. Podstawa: art. 43 EKPC i Rule 73.',
    sourceUrl: ECHR,
    sourceLabel: ECHR_LABEL,
    legalBasis: [echr('43'), rule('73')],
    authority: 'Panel pięciu sędziów Wielkiej Izby.',
    deadline: '3 miesiące od wydania wyroku Izby (art. 43 § 1 EKPC; Rule 73 § 1).',
    risk: 'high',
    attachments: ['Kopia wyroku Izby', 'Wskazanie pytania prawnego lub kwestii ogólnej', 'Argumentacja i ewentualne dowody', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wskaż poważne pytanie dotyczące wykładni lub stosowania Konwencji albo poważną kwestię ogólną.',
      'Nie powtarzaj całej sprawy; wyjaśnij, dlaczego sprawa wymaga Wielkiej Izby.',
      'Złóż wniosek w terminie 3 miesięcy od wydania wyroku Izby.',
      'Pamiętaj, że panel bada wniosek na podstawie akt, bez nowych dowodów; odmowa nie wymaga uzasadnienia.',
      'Wniosek nie wstrzymuje wykonania wyroku, chyba że Trybunał zdecyduje inaczej.',
      NOT_FORM,
      NO_SEND
    ],
    heading: 'WNIOSEK O PRZEKAZANIE SPRAWY DO WIELKIEJ IZBY',
    intro: 'Na podstawie art. 43 Konwencji i Rule 73 Regulaminu wnoszę o przekazanie sprawy do Wielkiej Izby.',
    sections: [
      { field: f('wyrok', 'Wyrok Izby', 'Data, numer sprawy i sentencja.', 'textarea'), heading: 'Wyrok' },
      { field: f('pytanie', 'Pytanie prawne', 'Jakie poważne pytanie wykładnicze lub stosowania Konwencji powstaje.', 'textarea'), heading: 'Pytanie' },
      { field: f('znaczenie', 'Znaczenie ogólne', 'Dlaczego sprawa ma znaczenie wykraczające poza ten przypadek.', 'textarea'), heading: 'Znaczenie' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego Wielka Izba powinna rozpoznać sprawę.', 'textarea'), heading: 'Uzasadnienie' }
    ],
    requests: ['przyjęcie wniosku o przekazanie', 'rozpoznanie sprawy przez Wielką Izbę'],
    note: 'Odwołanie do Wielkiej Izby jest wyjątkowe. Panel przyjmuje tylko sprawy o poważnym pytaniu lub poważnej kwestii ogólnej; odmowa nie wymaga uzasadnienia. ' + NO_FEE
  }),
  buildTemplate({
    id: 'etpc-wniosek-wykladnia',
    addedIn: BATCH,
    category: 'Prawa człowieka',
    title: 'Wniosek o wykładnię wyroku ETPC',
    description: 'Wniosek o wykładnię sentencji wyroku. Podstawa: Rule 79 Regulaminu.',
    sourceUrl: RULES,
    sourceLabel: RULES_LABEL,
    legalBasis: [rule('79')],
    authority: 'Trybunał — w miarę możliwości ta sama formacja, która wydała wyrok.',
    deadline: '1 rok od wydania wyroku (Rule 79 § 1).',
    risk: 'elevated',
    attachments: ['Kopia wyroku', 'Wskazanie fragmentu sentencji', 'Opis wątpliwości interpretacyjnej', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wskaż dokładnie punkt sentencji, który wymaga wykładni.',
      'Wyjaśnij, na czym polega niejasność lub sprzeczność w wykonaniu wyroku.',
      'Nie żądaj ponownego rozpatrzenia meritum ani zmiany wyroku.',
      'Złóż wniosek w terminie 1 roku od wydania wyroku.',
      'Pamiętaj, że wykładnia dotyczy sentencji, a nie uzasadnienia.',
      NOT_FORM,
      NO_SEND
    ],
    heading: 'WNIOSEK O WYKŁADNIĘ WYROKU',
    intro: 'Na podstawie Rule 79 Regulaminu wnoszę o wykładnię sentencji wyroku.',
    sections: [
      { field: f('wyrok', 'Wyrok', 'Data, numer sprawy i formacja.', 'textarea'), heading: 'Wyrok' },
      { field: f('sentencja', 'Sentencja', 'Który punkt sentencji wymaga wykładni.', 'textarea'), heading: 'Sentencja' },
      { field: f('watpliwosc', 'Wątpliwość', 'Na czym polega niejasność i dlaczego utrudnia wykonanie.', 'textarea'), heading: 'Wątpliwość' },
      { field: f('zadanie', 'Żądanie', 'Jakiej wykładni oczekujesz.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['wykładnia wskazanego punktu sentencji', 'poinformowanie o skutkach wykładni'],
    note: 'Wykładnia nie służy do zmiany wyroku ani ponownego badania faktów. To procedura wyjątkowa, związana z wykonaniem. ' + NO_FEE
  }),
  buildTemplate({
    id: 'etpc-wniosek-wznowienie',
    addedIn: BATCH,
    category: 'Prawa człowieka',
    title: 'Wniosek o wznowienie wyroku ETPC',
    description: 'Wniosek o wznowienie wyroku na podstawie nowego, decydującego faktu. Podstawa: Rule 80 Regulaminu.',
    sourceUrl: RULES,
    sourceLabel: RULES_LABEL,
    legalBasis: [rule('80')],
    authority: 'Trybunał — w miarę możliwości ta sama formacja, która wydała wyrok.',
    deadline: '6 miesięcy od poznania nowego faktu (Rule 80 § 1).',
    risk: 'high',
    attachments: ['Kopia wyroku', 'Dowód nowego faktu', 'Wyjaśnienie, dlaczego fakt nie był znany', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wskaż fakt, który istniał w chwili wyroku, ale nie był znany Tobie ani Trybunałowi.',
      'Wykaż, że fakt ma decydujący wpływ na wynik sprawy.',
      'Wyjaśnij, dlaczego nie mogłeś przedstawić go wcześniej.',
      'Złóż wniosek w terminie 6 miesięcy od poznania faktu.',
      'Nie traktuj wznowienia jako apelacji ani ponownego rozpatrzenia tych samych dowodów.',
      NOT_FORM,
      NO_SEND
    ],
    heading: 'WNIOSEK O WZNOWIENIE WYROKU',
    intro: 'Na podstawie Rule 80 Regulaminu wnoszę o wznowienie wyroku z powodu nowego, decydującego faktu.',
    sections: [
      { field: f('wyrok', 'Wyrok', 'Data, numer sprawy i sentencja.', 'textarea'), heading: 'Wyrok' },
      { field: f('nowyFakt', 'Nowy fakt', 'Co nowego ustalono i kiedy.', 'textarea'), heading: 'Nowy fakt' },
      { field: f('decydujacy', 'Znaczenie', 'Dlaczego fakt może zmienić wynik sprawy.', 'textarea'), heading: 'Znaczenie' },
      { field: f('zadanie', 'Żądanie', 'Wznowienie i ponowne rozpoznanie.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['wznowienie wyroku', 'ponowne rozpoznanie sprawy w świetle nowego faktu'],
    note: 'Wznowienie jest wyjątkowe. Nowy fakt musi być decydujący i nieznany w chwili wyroku; sama nowa argumentacja nie wystarcza. ' + NO_FEE
  }),
  buildTemplate({
    id: 'etpc-wniosek-sprostowanie',
    addedIn: BATCH,
    category: 'Prawa człowieka',
    title: 'Wniosek o sprostowanie oczywistej omyłki w orzeczeniu ETPC',
    description: 'Wniosek o poprawienie omyłki pisarskiej, rachunkowej lub oczywistej. Podstawa: Rule 81 Regulaminu.',
    sourceUrl: RULES,
    sourceLabel: RULES_LABEL,
    legalBasis: [rule('81')],
    authority: 'Trybunał — Registry / właściwa formacja.',
    deadline: '1 miesiąc od wydania decyzji lub wyroku (Rule 81).',
    risk: 'standard',
    attachments: ['Kopia orzeczenia', 'Wskazanie omyłki i prawidłowego brzmienia', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wskaż konkretną omyłkę: pisarską, rachunkową lub oczywistą.',
      'Podaj prawidłowe brzmienie i miejsce w orzeczeniu.',
      'Nie żądaj zmiany meritum ani dodania nowych argumentów.',
      'Złóż wniosek w terminie 1 miesiąca od wydania orzeczenia.',
      NOT_FORM,
      NO_SEND
    ],
    heading: 'WNIOSEK O SPROSTOWANIE OMYŁKI',
    intro: 'Na podstawie Rule 81 Regulaminu wnoszę o sprostowanie oczywistej omyłki w orzeczeniu.',
    sections: [
      { field: f('orzeczenie', 'Orzeczenie', 'Data, numer i formacja.', 'textarea'), heading: 'Orzeczenie' },
      { field: f('blad', 'Omyłka', 'Cytat błędnego fragmentu i jego lokalizacja.', 'textarea'), heading: 'Omyłka' },
      { field: f('poprawka', 'Poprawka', 'Prawidłowe brzmienie.', 'textarea'), heading: 'Poprawka' },
      { field: f('zadanie', 'Żądanie', 'Sprostowanie i doręczenie poprawionego tekstu.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['sprostowanie wskazanej omyłki', 'doręczenie poprawionego tekstu'],
    note: 'Sprostowanie nie zmienia istoty rozstrzygnięcia. Jeżeli chcesz podważyć ustalenia, potrzebujesz innej procedury. ' + NO_FEE
  }),
  buildTemplate({
    id: 'etpc-wniosek-przywrocenie',
    addedIn: BATCH,
    category: 'Prawa człowieka',
    title: 'Wniosek o przywrócenie sprawy na listę ETPC',
    description: 'Wniosek o przywrócenie sprawy skreślonej z listy w wyjątkowych okolicznościach. Podstawa: art. 37 EKPC i Rule 43 § 5.',
    sourceUrl: ECHR,
    sourceLabel: ECHR_LABEL,
    legalBasis: [echr('37'), rule('43')],
    authority: 'Trybunał — właściwa formacja.',
    deadline: 'Brak sztywnego terminu; złóż niezwłocznie po skreśleniu, wskazując wyjątkowe okoliczności.',
    risk: 'elevated',
    attachments: ['Kopia decyzji o skreśleniu', 'Dowody wyjątkowych okoliczności', 'Wyjaśnienie przyczyn', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wskaż, dlaczego sprawa została skreślona i dlaczego powinna wrócić na listę.',
      'Opisz wyjątkowe okoliczności, a nie samo niezadowolenie z decyzji.',
      'Dołącz dowody: dokumenty, decyzje, korespondencję.',
      'Nie traktuj przywrócenia jako apelacji; to wyjątkowa procedura.',
      NOT_FORM,
      NO_SEND
    ],
    heading: 'WNIOSEK O PRZYWRÓCENIE SPRAWY NA LISTĘ',
    intro: 'Na podstawie art. 37 Konwencji i Rule 43 § 5 Regulaminu wnoszę o przywrócenie sprawy na listę.',
    sections: [
      { field: f('skreslenie', 'Skreślenie', 'Data i podstawa skreślenia.', 'textarea'), heading: 'Skreślenie' },
      { field: f('okolicznosci', 'Wyjątkowe okoliczności', 'Co uzasadnia przywrócenie.', 'textarea'), heading: 'Okoliczności' },
      { field: f('dowody', 'Dowody', 'Dokumenty potwierdzające okoliczności.', 'textarea'), heading: 'Dowody' },
      { field: f('zadanie', 'Żądanie', 'Przywrócenie i dalsze rozpoznanie.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['przywrócenie sprawy na listę', 'dalsze rozpoznanie sprawy'],
    note: 'Przywrócenie jest wyjątkowe i zależy od oceny Trybunału. Nie gwarantuje powrotu do meritum. ' + NO_FEE
  }),
  buildTemplate({
    id: 'etpc-ugoda',
    addedIn: BATCH,
    category: 'Prawa człowieka',
    title: 'Oświadczenie o ugodzie przed ETPC',
    description: 'Oświadczenie woli zawarcia ugody i propozycja warunków. Podstawa: art. 39 EKPC i Rule 62.',
    sourceUrl: ECHR,
    sourceLabel: ECHR_LABEL,
    legalBasis: [echr('39'), rule('62')],
    authority: 'Trybunał / Registry; negocjacje prowadzi się w ramach postępowania.',
    deadline: 'W terminie wyznaczonym przez Trybunał (art. 39 EKPC); faza niekontradyktoryjna trwa zwykle 12 tygodni.',
    risk: 'elevated',
    attachments: ['Kopia komunikacji sprawy', 'Propozycja warunków', 'Pełnomocnictwo, jeżeli podpisuje pełnomocnik', 'Kopia oświadczenia dla siebie'],
    checklist: [
      'Określ warunki ugody: kwotę, przeprosiny, środek indywidualny lub zobowiązanie co do praktyki.',
      'Pamiętaj, że negocjacje są poufne i bez uszczerbku dla stanowisk w sprawie.',
      'Nie ujawniaj treści negocjacji w innych pismach ani publicznie.',
      'Trybunał sprawdza, czy ugoda jest zgodna z prawami człowieka.',
      'Po zatwierdzeniu ugody sprawa zostaje skreślona, a wykonanie nadzoruje Komitet Ministrów.',
      NOT_FORM,
      NO_SEND
    ],
    heading: 'OŚWIADCZENIE O UGODZIE',
    intro: 'Na podstawie art. 39 Konwencji i Rule 62 Regulaminu oświadczam wolę zawarcia ugody na wskazanych warunkach.',
    sections: [
      { field: f('sprawa', 'Sprawa', 'Numer, strony i przedmiot.', 'textarea'), heading: 'Sprawa' },
      { field: f('warunki', 'Warunki ugody', 'Kwota, przeprosiny, środki indywidualne lub generalne.', 'textarea'), heading: 'Warunki' },
      { field: f('oswiadczenie', 'Oświadczenie', 'Potwierdzenie woli i upoważnienia do podpisania.', 'textarea'), heading: 'Oświadczenie' },
      { field: f('zadanie', 'Żądanie', 'Zatwierdzenie ugody i skreślenie sprawy.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['przyjęcie oświadczenia o ugodzie', 'zatwierdzenie warunków', 'skreślenie sprawy z listy'],
    note: 'Ugoda kończy sprawę. Warunki trzeba wykonać; ich wykonanie nadzoruje Komitet Ministrów. Nie każde naruszenie nadaje się do ugody. ' + NO_FEE
  }),
  buildTemplate({
    id: 'etpc-uwagi-komitet-ministrow',
    addedIn: BATCH,
    category: 'Prawa człowieka',
    title: 'Uwagi do Komitetu Ministrów w sprawie wykonania wyroku',
    description: 'Komunikat w ramach nadzoru nad wykonaniem wyroku ETPC. Podstawa: art. 46 EKPC.',
    sourceUrl: CM,
    sourceLabel: CM_LABEL,
    legalBasis: [echr('46')],
    authority: 'Committee of Ministers of the Council of Europe — Department for the Execution of Judgments.',
    deadline: 'Po uprawomocnieniu wyroku; śledź action plan/report i terminy posiedzeń DH. Brak sztywnego terminu dla komunikatu.',
    risk: 'standard',
    attachments: ['Kopia wyroku', 'Opis stanu wykonania', 'Dowody niewykonania lub opóźnienia', 'Kopia uwag dla siebie'],
    checklist: [
      'Wskaż, jakie środki indywidualne i generalne były wymagane.',
      'Opisz, co państwo zrobiło, a czego nie zrobiło; podaj daty i dokumenty.',
      'Nie powtarzaj całej skargi; skup się na wykonaniu wyroku.',
      'Śledź action plan/report i posiedzenia DH; uwagi można składać w ramach nadzoru.',
      'Pamiętaj, że Komitet Ministrów nie jest sądem i nie rozpoznaje skargi od nowa.',
      NOT_FORM,
      NO_SEND
    ],
    heading: 'UWAGI DO KOMITETU MINISTRÓW',
    intro: 'Na podstawie art. 46 Konwencji przedstawiam uwagi w sprawie wykonania wyroku Trybunału.',
    sections: [
      { field: f('wyrok', 'Wyrok', 'Data, numer i stwierdzone naruszenia.', 'textarea'), heading: 'Wyrok' },
      { field: f('wykonanie', 'Stan wykonania', 'Jakie środki podjęto i kiedy.', 'textarea'), heading: 'Wykonanie' },
      { field: f('braki', 'Braki', 'Czego brakuje, jakie skutki to wywołuje.', 'textarea'), heading: 'Braki' },
      { field: f('zadanie', 'Żądanie', 'Jakie działania Komitet powinien rozważyć.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['uwzględnienie uwag w nadzorze', 'podjęcie działań wobec państwa', 'poinformowanie o dalszym trybie'],
    note: 'Nadzór nad wykonaniem należy do Komitetu Ministrów, nie do Trybunału. Uwagi nie zastępują skargi ani nie zmieniają wyroku. ' + NO_FEE
  }),
  buildTemplate({
    id: 'etpc-wniosek-anonimizacja',
    addedIn: BATCH,
    category: 'Prawa człowieka',
    title: 'Wniosek o anonimizację w postępowaniu przed ETPC',
    description: 'Wniosek o nieujawnianie danych publiczności. Podstawa: Rule 47 § 4 Regulaminu.',
    sourceUrl: RULES,
    sourceLabel: RULES_LABEL,
    legalBasis: [rule('47')],
    authority: 'Trybunał / President of the Chamber.',
    deadline: 'Złóż z formularzem albo niezwłocznie po jego wysłaniu; sprawdź pouczenie. Im wcześniej, tym większa szansa na ochronę.',
    risk: 'standard',
    attachments: ['Uzasadnienie zagrożenia', 'Dowody ryzyka', 'Wskazanie zakresu danych do ukrycia', 'Kopia wniosku dla siebie'],
    checklist: [
      'Pamiętaj, że Trybunał musi znać Twoją tożsamość; anonimizacja dotyczy publiczności, nie Trybunału.',
      'Wskaż, jakie dane mają być ukryte: imię, adres, miejsce pracy, dane rodziny.',
      'Uzasadnij ryzyko naruszenia prywatności, bezpieczeństwa lub interesu dziecka.',
      'Nie zakładaj automatycznej anonimizacji; potrzebna jest decyzja Trybunału.',
      NOT_FORM,
      NO_SEND
    ],
    heading: 'WNIOSEK O ANONIMIZACJĘ',
    intro: 'Na podstawie Rule 47 § 4 Regulaminu wnoszę o nieujawnianie moich danych publiczności.',
    sections: [
      { field: f('dane', 'Dane', 'Które dane mają zostać ukryte.', 'textarea'), heading: 'Dane' },
      { field: f('zagrozenie', 'Zagrożenie', 'Jakie ryzyko powstaje przy ujawnieniu.', 'textarea'), heading: 'Zagrożenie' },
      { field: f('zakres', 'Zakres', 'Czy anonimizacja ma dotyczyć całej sprawy, czy części.', 'textarea'), heading: 'Zakres' },
      { field: f('zadanie', 'Żądanie', 'Anonimizacja i odpowiednie oznaczenie sprawy.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['anonimizacja wobec publiczności', 'nieujawnianie wskazanych danych', 'poinformowanie o decyzji'],
    note: 'Anonimizacja nie jest automatyczna. Trybunał może jej odmówić albo ograniczyć zakres. Nie ukrywaj danych przed Trybunałem. ' + NO_FEE
  }),
  buildTemplate({
    id: 'etpc-pelnomocnictwo',
    addedIn: BATCH,
    category: 'Prawa człowieka',
    title: 'Pełnomocnictwo do postępowania przed ETPC',
    description: 'Pełnomocnictwo dla adwokata, radcy prawnego lub osoby zatwierdzonej. Podstawa: art. 34 EKPC oraz Rules 36 i 47.',
    sourceUrl: RULES,
    sourceLabel: RULES_LABEL,
    legalBasis: [echr('34'), rule('36'), rule('47')],
    authority: 'Registry ETPC / Trybunał.',
    deadline: 'Złóż z formularzem; sprawdź pouczenie. Po komunikacji sprawy rządowi reprezentacja jest co do zasady obowiązkowa.',
    risk: 'standard',
    attachments: ['Dowód tożsamości mocodawcy', 'Dane pełnomocnika', 'Oświadczenie o zakresie umocowania', 'Kopia pełnomocnictwa dla siebie'],
    checklist: [
      'Wskaż pełnomocnika: adwokata lub radcę prawnego uprawnionego w państwie-stronie albo osobę zatwierdzoną przez Trybunał.',
      'Określ zakres: reprezentacja, podpisywanie pism, odbiór korespondencji, ugoda.',
      'Podpisz pełnomocnictwo osobiście; do formularza dołącz oryginał lub wymagane kopie.',
      'Pamiętaj, że oficjalny formularz ma osobną sekcję „authority”; pełnomocnictwo jej nie zastępuje.',
      'Po komunikacji sprawy pełnomocnik powinien znać język angielski lub francuski.',
      NOT_FORM,
      NO_SEND
    ],
    heading: 'PEŁNOMOCNICTWO',
    intro: 'Na podstawie art. 34 Konwencji oraz Rules 36 i 47 Regulaminu ustanawiam pełnomocnika do postępowania przed Trybunałem.',
    sections: [
      { field: f('mocodawca', 'Mocodawca', 'Imię i nazwisko, adres, numer sprawy, jeżeli jest.', 'textarea'), heading: 'Mocodawca' },
      { field: f('pelnomocnik', 'Pełnomocnik', 'Imię i nazwisko, kancelaria, adres, telefon, e-mail.', 'textarea'), heading: 'Pełnomocnik' },
      { field: f('zakres', 'Zakres umocowania', 'Reprezentacja, pisma, ugoda, odbiór korespondencji.', 'textarea'), heading: 'Zakres' },
      { field: f('oswiadczenie', 'Oświadczenie', 'Data, podpis i potwierdzenie przyjęcia umocowania.', 'textarea'), heading: 'Oświadczenie' }
    ],
    requests: ['uznanie pełnomocnictwa', 'doręczanie korespondencji pełnomocnikowi', 'uwzględnienie pełnomocnika w postępowaniu'],
    note: 'Pełnomocnictwo nie zastępuje oficjalnej sekcji „authority” w formularzu. Sprawdź wymogi dla danego etapu i języka. ' + NO_FEE
  })
];
