import type { LetterTemplate, TemplateField } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 6 (sesja 6, 2026-12-05): Kodeks cywilny — roszczenia majątkowe i ochrona własności.
 *
 * Zasady partii:
 * - każdy cytowany artykuł istnieje w public/corpus/acts/kc.json (weryfikacja skryptem);
 * - cytujemy wyłącznie przepisy KC — bez KPC i ustaw poza korpusem;
 * - artykuły z indeksem górnym są w korpusie scalone z artykułem bazowym, dlatego ich nie cytujemy;
 * - ryzyko: wysokie przy własności, tytule prawnym i posiadaniu; podwyższone przy roszczeniach majątkowych.
 */

const BATCH = '2026-12-05-s6';

const KC = 'https://api.sejm.gov.pl/eli/acts/DU/2026/795/text.pdf?type=T';
const KC_LABEL = 'Kodeks cywilny — tekst jednolity Dz.U. 2026 poz. 795 (API Sejmu)';

const kc = (article: string) => ({ actSlug: 'kc', actShort: 'KC', article });

function f(id: string, label: string, hint: string, type: TemplateField['type'] = 'textarea', options?: string[]): TemplateField {
  return { id, label, hint, type, required: true, ...(options ? { options } : {}) };
}

const SEND = 'Wyślij listem poleconym za potwierdzeniem odbioru albo złóż osobiście za potwierdzeniem; zachowaj kopię. ePapug niczego nie wysyła.';

const FEE = 'Opłatę sądową sprawdź w aktualnej ustawie o kosztach sądowych w sprawach cywilnych (poza korpusem ePapug). Nie podajemy kwot bez źródła.';

export const BATCH6_KC: LetterTemplate[] = [
  // ——— Odsetki za opóźnienie ———
  buildTemplate({
    id: 'cyw6-kc-wezwanie-odsetki',
    category: 'Cywilne',
    title: 'Wezwanie do zapłaty odsetek za opóźnienie',
    description:
      'Przedsądowe żądanie odsetek za opóźnienie od świadczenia pieniężnego, które dłużnik spełnił po terminie albo nadal zwleka (art. 481 KC). Zakaz doliczania odsetek od zaległych odsetek: art. 482 KC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('481'), kc('482'), kc('455')],
    authority: 'Dłużnik, który opóźnia się ze spełnieniem świadczenia pieniężnego (pismo przedsądowe, nie do sądu).',
    deadline:
      'Brak ustawowego terminu na wezwanie. Odsetki za opóźnienie należą się za czas opóźnienia (art. 481 § 1 KC), a termin ich zapłaty wyznaczasz sam. Sprawdź aktualne przepisy o przedawnieniu roszczenia o odsetki.',
    risk: 'standard',
    attachments: [
      'Umowa albo faktura z terminem płatności świadczenia głównego',
      'Dowód spełnienia świadczenia głównego i jego daty',
      'Wyliczenie odsetek za okres opóźnienia',
      'Kopia wezwania dla siebie'
    ],
    checklist: [
      'Wykaż termin wymagalności świadczenia głównego i datę jego spełnienia — bez tego nie da się policzyć opóźnienia.',
      'Odsetki za opóźnienie należą się nawet wtedy, gdy wierzyciel nie poniósł szkody (art. 481 § 1 KC).',
      'Wskaż stopę odsetek: umowną albo ustawową za opóźnienie (art. 481 § 2 KC) — sprawdź jej aktualną wysokość.',
      'Nie doliczaj odsetek od zaległych odsetek, chyba że strony zgodziły się na to po powstaniu zaległości (art. 482 § 1 KC).',
      SEND
    ],
    heading: 'WEZWANIE DO ZAPŁATY ODSETEK ZA OPÓŹNIENIE',
    intro: 'Na podstawie art. 481 § 1 Kodeksu cywilnego wzywam do zapłaty odsetek za opóźnienie od świadczenia pieniężnego wskazanego niżej.',
    sections: [
      { field: f('swiadczenie', 'Świadczenie główne', 'Co było przedmiotem świadczenia: umowa, faktura, data wymagalności.'), heading: 'Świadczenie główne' },
      { field: f('zaplata', 'Spełnienie świadczenia', 'Kiedy i w jakiej formie dłużnik zapłacił; jeżeli nie zapłacił, wpisz to i podaj datę wymagalności.'), heading: 'Opóźnienie' },
      { field: f('okres', 'Okres naliczania odsetek', 'Od dnia następnego po terminie płatności do dnia zapłaty.', 'text') },
      { field: f('stopa', 'Stopa odsetek', 'Stopa umowna albo ustawowa za opóźnienie — wskaż podstawę.', 'text') },
      { field: f('wyliczenie', 'Wyliczenie odsetek', 'Sposób wyliczenia i wynik; nie podawaj kwot, których nie potrafisz udowodnić.'), heading: 'Wyliczenie' },
      { field: f('terminZaplaty', 'Termin zapłaty odsetek', 'Np. 14 dni od doręczenia wezwania.', 'text') }
    ],
    requests: ['zapłatę odsetek za opóźnienie wskazanych wyżej w terminie wskazanym wyżej'],
    note: 'Brak zapłaty odsetek w terminie pozwala dochodzić ich przed sądem; roszczenie o odsetki przedawnia się.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'cyw6-kc-pozew-odsetki',
    category: 'Cywilne',
    title: 'Pozew o zapłatę odsetek za opóźnienie',
    description:
      'Pozew o odsetki za opóźnienie, gdy świadczenie główne zostało zapłacone po terminie albo pozwany nadal zwleka (art. 481 KC). Ograniczenie odsetek od zaległych odsetek: art. 482 KC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('481'), kc('482')],
    authority: 'Sąd rejonowy albo okręgowy — zależnie od wartości przedmiotu sporu; właściwość sprawdź w KPC.',
    deadline:
      'Brak terminu na wniesienie pozwu; roszczenie o odsetki przedawnia się — sprawdź aktualny przepis. Od zaległych odsetek można żądać odsetek dopiero od chwili wytoczenia powództwa (art. 482 § 1 KC).',
    risk: 'elevated',
    attachments: [
      'Umowa albo faktura z terminem płatności świadczenia głównego',
      'Dowód zapłaty świadczenia głównego i jej daty',
      'Wyliczenie odsetek za okres opóźnienia',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Określ żądanie kwotowo i wskaż okres naliczania odsetek.',
      'Wskaż, czy żądasz odsetek umownych, czy ustawowych za opóźnienie (art. 481 § 2 KC).',
      'Od zaległych odsetek możesz żądać odsetek dopiero od chwili wytoczenia powództwa (art. 482 § 1 KC).',
      'Jeżeli pozew dotyczy tylko odsetek, dołącz dowód zapłaty świadczenia głównego.',
      'Sprawdź właściwość sądu i przedawnienie roszczenia.',
      FEE
    ],
    heading: 'POZEW O ZAPŁATĘ ODSETEK',
    intro: 'Na podstawie art. 481 § 1 Kodeksu cywilnego wnoszę o zapłatę odsetek za opóźnienie od świadczenia pieniężnego wskazanego niżej.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię i nazwisko (nazwa) oraz adres pozwanego.'), heading: 'Pozwany' },
      { field: f('swiadczenie', 'Świadczenie główne i termin', 'Umowa, faktura i data wymagalności świadczenia.'), heading: 'Świadczenie główne' },
      { field: f('zaplata', 'Zapłata i opóźnienie', 'Kiedy zapłacono; jeżeli nie zapłacono — wskaż to i podaj datę wymagalności.'), heading: 'Opóźnienie' },
      { field: f('okresStopa', 'Okres i stopa odsetek', 'Od kiedy do kiedy i według jakiej stopy naliczasz odsetki.', 'text') },
      { field: f('wyliczenie', 'Wyliczenie odsetek', 'Sposób wyliczenia i wynik; dołącz zestawienie.'), heading: 'Wyliczenie' }
    ],
    requests: [
      'zasądzenie od pozwanego na rzecz powoda odsetek za opóźnienie wskazanych wyżej',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Pozew o same odsetki wymaga dokładnego wyliczenia i dowodu opóźnienia.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Bezpodstawne wzbogacenie ———
  buildTemplate({
    id: 'cyw6-kc-wezwanie-bezpodstawne-wzbogacenie',
    category: 'Cywilne',
    title: 'Wezwanie do zwrotu bezpodstawnego wzbogacenia',
    description:
      'Przedsądowe żądanie wydania korzyści majątkowej uzyskanej bez podstawy prawnej kosztem innej osoby (art. 405 KC) — gdy nie chodzi o świadczenie nienależne. Rozliczenie nakładów: art. 408 KC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('405'), kc('406'), kc('408'), kc('409'), kc('455')],
    authority: 'Osoba, która uzyskała korzyść majątkową bez podstawy prawnej (pismo przedsądowe, nie do sądu).',
    deadline:
      'Brak ustawowego terminu na wezwanie. Świadczenie bez oznaczonego terminu powinno być spełnione niezwłocznie po wezwaniu (art. 455 KC). Sprawdź aktualne przepisy o przedawnieniu roszczenia.',
    risk: 'standard',
    attachments: [
      'Dowody uzyskania korzyści przez adresata',
      'Dowody, że korzyść została uzyskana Twoim kosztem',
      'Wyliczenie wartości korzyści',
      'Kopia wezwania dla siebie'
    ],
    checklist: [
      'Opisz korzyść majątkową i wskaż, że adresat uzyskał ją bez podstawy prawnej (art. 405 KC).',
      'Wykaż związek między korzyścią adresata a Twoim uszczerbkiem — samo wzbogacenie nie wystarcza.',
      'Wskaż, czy żądasz wydania korzyści w naturze, czy zwrotu jej wartości.',
      'Sprawdź, czy adresat nie zużył korzyści tak, że nie jest już wzbogacony (art. 409 KC).',
      'Uwzględnij nakłady, których zwrotu może żądać adresat (art. 408 KC).',
      SEND
    ],
    heading: 'WEZWANIE DO ZWROTU BEZPODSTAWOWEGO WZBOGACENIA',
    intro: 'Na podstawie art. 405 Kodeksu cywilnego wzywam do wydania korzyści majątkowej uzyskanej bez podstawy prawnej kosztem moim.',
    sections: [
      { field: f('korzysc', 'Korzyść majątkowa', 'Co adresat uzyskał: rzecz, pieniądze, pożytki albo inne przysporzenie.'), heading: 'Korzyść' },
      { field: f('bezPodstawy', 'Brak podstawy prawnej', 'Dlaczego adresat nie ma tytułu prawnego do korzyści.'), heading: 'Brak podstawy' },
      { field: f('koszt', 'Uszczerbek po Twojej stronie', 'W jaki sposób korzyść została uzyskana Twoim kosztem.'), heading: 'Uszczerbek' },
      {
        field: f('sposob', 'Sposób zwrotu', 'Wskaż, co jest możliwe w tej sprawie.', 'select', ['wydanie korzyści w naturze', 'zwrot wartości korzyści']),
        heading: 'Sposób zwrotu'
      },
      { field: f('terminZwrotu', 'Termin zwrotu', 'Np. 14 dni od doręczenia wezwania.', 'text') }
    ],
    requests: ['zwrot korzyści wskazanej wyżej w sposób i w terminie wskazanych wyżej'],
    note: 'Brak zwrotu w terminie pozwala skierować sprawę do sądu; obowiązek może wygasnąć, gdy adresat zużył korzyść (art. 409 KC).',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'cyw6-kc-pozew-bezpodstawne-wzbogacenie',
    category: 'Cywilne',
    title: 'Pozew o zwrot bezpodstawnego wzbogacenia',
    description:
      'Pozew o wydanie korzyści majątkowej uzyskanej bez podstawy prawnej albo o zwrot jej wartości (art. 405 KC). Gdy korzyść rozporządzono bezpłatnie — art. 407 KC; zużycie korzyści — art. 409 KC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('405'), kc('406'), kc('407'), kc('409')],
    authority: 'Sąd rejonowy albo okręgowy — zależnie od wartości przedmiotu sporu; właściwość sprawdź w KPC.',
    deadline:
      'Brak terminu na wniesienie pozwu; roszczenie z bezpodstawnego wzbogacenia przedawnia się — sprawdź aktualny przepis. Obowiązek zwrotu wygasa, gdy wzbogacony zużył korzyść i nie jest już wzbogacony (art. 409 KC).',
    risk: 'elevated',
    attachments: [
      'Dowody uzyskania korzyści przez pozwanego',
      'Dowody uszczerbku po stronie powoda',
      'Wyliczenie wartości korzyści',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wskaż korzyść i brak podstawy prawnej po stronie pozwanego (art. 405 KC).',
      'Wykaż, że korzyść została uzyskana Twoim kosztem.',
      'Jeżeli pozwany rozporządził korzyścią bezpłatnie na rzecz osoby trzeciej, rozważ pozwanie tej osoby (art. 407 KC).',
      'Przy żądaniu zwrotu wartości uzasadnij jej wysokość dowodami wyceny.',
      'Sprawdź, czy obowiązek nie wygasł z powodu zużycia lub utraty korzyści (art. 409 KC).',
      'Sprawdź właściwość sądu i przedawnienie.'
    ],
    heading: 'POZEW O ZWROT BEZPODSTAWOWEGO WZBOGACENIA',
    intro: 'Na podstawie art. 405 Kodeksu cywilnego wnoszę o wydanie korzyści majątkowej uzyskanej przez pozwanego bez podstawy prawnej kosztem powoda.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię i nazwisko (nazwa) oraz adres pozwanego.'), heading: 'Pozwany' },
      { field: f('korzysc', 'Korzyść majątkowa', 'Co pozwany uzyskał i kiedy.'), heading: 'Korzyść' },
      { field: f('koszt', 'Uszczerbek powoda i brak podstawy', 'W jaki sposób korzyść pozwanego wiąże się z uszczerbkiem powoda i dlaczego nie ma podstawy prawnej.'), heading: 'Uzasadnienie' },
      { field: f('wartosc', 'Wartość korzyści i wyliczenie', 'Sposób ustalenia wartości; dowody wyceny.'), heading: 'Wartość' },
      { field: f('dowody', 'Dowody', 'Dokumenty, świadkowie, wyceny — wskaż, co każdy dowód ma wykazać.'), heading: 'Dowody' }
    ],
    requests: [
      'zasądzenie od pozwanego na rzecz powoda wydania korzyści albo zapłaty jej wartości wskazanej wyżej',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Roszczenie wymaga wykazania zarówno wzbogacenia, jak i uszczerbku po Twojej stronie.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Szkoda z umowy ———
  buildTemplate({
    id: 'cyw6-kc-wezwanie-szkoda-umowa',
    category: 'Cywilne',
    title: 'Wezwanie do naprawienia szkody z umowy',
    description:
      'Przedsądowe żądanie naprawienia szkody z niewykonania lub nienależytego wykonania zobowiązania (art. 471 KC). To inna podstawa niż czyn niedozwolony z art. 415 KC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('471'), kc('472'), kc('361'), kc('363'), kc('455')],
    authority: 'Druga strona umowy, która nie wykonała albo nienależycie wykonała zobowiązanie (pismo przedsądowe, nie do sądu).',
    deadline:
      'Brak ustawowego terminu na wezwanie; szkodę należy naprawić niezwłocznie po wezwaniu (art. 455 KC). Sprawdź termin przedawnienia roszczenia z umowy.',
    risk: 'elevated',
    attachments: [
      'Umowa i dowód jej wykonania lub niewykonania',
      'Dowody szkody i jej wysokości',
      'Korespondencja o wadach, opóźnieniu lub odmowie wykonania',
      'Kopia wezwania dla siebie'
    ],
    checklist: [
      'Wskaż zobowiązanie i sposób, w jaki zostało naruszone (art. 471 KC).',
      'Wykaż szkodę i normalny związek przyczynowy (art. 361 § 1 KC).',
      'Uwzględnij, czy dłużnik dochował należytej staranności (art. 472 KC).',
      'Wybierz sposób naprawienia: przywrócenie stanu poprzedniego albo zapłata (art. 363 § 1 KC).',
      SEND
    ],
    heading: 'WEZWANIE DO NAPRAWIENIA SZKODY Z UMOWY',
    intro: 'Na podstawie art. 471 w związku z art. 361 Kodeksu cywilnego wzywam do naprawienia szkody wynikłej z niewykonania lub nienależytego wykonania umowy wskazanej niżej.',
    sections: [
      { field: f('umowa', 'Umowa i zobowiązanie', 'Data, strony i obowiązek, który nie został wykonany.'), heading: 'Umowa' },
      { field: f('naruszenie', 'Niewykonanie lub nienależyte wykonanie', 'Co miało być zrobione, kiedy i co faktycznie się stało.'), heading: 'Naruszenie zobowiązania' },
      { field: f('szkoda', 'Szkoda i związek przyczynowy', 'Straty i utracone korzyści; dlaczego wynikają z naruszenia umowy.'), heading: 'Szkoda' },
      {
        field: f('sposob', 'Sposób naprawienia', 'Wybierz świadczenie, którego żądasz.', 'select', ['przywrócenie stanu poprzedniego', 'zapłata odszkodowania']),
        heading: 'Sposób naprawienia'
      },
      { field: f('terminZaplaty', 'Termin', 'Np. 14 dni od doręczenia wezwania.', 'text') }
    ],
    requests: ['naprawienie szkody wskazanej wyżej w sposób i w terminie wskazanych wyżej'],
    note: 'Brak naprawienia szkody w terminie pozwala dochodzić roszczenia przed sądem.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'cyw6-kc-pozew-szkoda-umowa',
    category: 'Cywilne',
    title: 'Pozew o naprawienie szkody z umowy',
    description:
      'Pozew o naprawienie szkody wynikłej z niewykonania lub nienależytego wykonania zobowiązania (art. 471 KC). Zakres szkody: art. 361 KC; sposób naprawienia: art. 363 KC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('471'), kc('472'), kc('361'), kc('362'), kc('363')],
    authority: 'Sąd rejonowy albo okręgowy — zależnie od wartości przedmiotu sporu; właściwość sprawdź w KPC.',
    deadline:
      'Brak terminu na wniesienie pozwu; sprawdź przedawnienie roszczeń z umowy. Dłużnik odpowiada za szkodę z niewykonania lub nienależytego wykonania zobowiązania (art. 471 KC).',
    risk: 'elevated',
    attachments: [
      'Umowa',
      'Dowody naruszenia zobowiązania',
      'Dowody szkody i jej wyliczenie',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wskaż zobowiązanie i jego naruszenie (art. 471 KC).',
      'Wykaż szkodę oraz normalny związek przyczynowy (art. 361 § 1 KC).',
      'Uwzględnij stopień należytej staranności dłużnika (art. 472 KC).',
      'Wskaż, czy żądasz przywrócenia stanu poprzedniego, czy zapłaty (art. 363 § 1 KC).',
      'Sprawdź, czy nie zachodzi przyczynienie się poszkodowanego (art. 362 KC).',
      'Sprawdź właściwość sądu i przedawnienie.'
    ],
    heading: 'POZEW O NAPRAWIENIE SZKODY Z UMOWY',
    intro: 'Na podstawie art. 471 w związku z art. 361 Kodeksu cywilnego wnoszę o naprawienie szkody wynikłej z niewykonania lub nienależytego wykonania umowy wskazanej niżej.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię i nazwisko (nazwa) oraz adres pozwanego.'), heading: 'Pozwany' },
      { field: f('umowa', 'Umowa', 'Data, strony i przedmiot umowy.'), heading: 'Umowa' },
      { field: f('naruszenie', 'Naruszenie zobowiązania', 'Co pozwany miał zrobić, w jakim terminie i czego nie wykonał albo co wykonał nienależycie.'), heading: 'Naruszenie' },
      { field: f('szkoda', 'Szkoda i wyliczenie', 'Straty i utracone korzyści z wyliczeniem oraz dowodami.'), heading: 'Szkoda' },
      { field: f('dowody', 'Dowody', 'Dokumenty, świadkowie, ekspertyzy — wskaż, co każdy dowód ma wykazać.'), heading: 'Dowody' }
    ],
    requests: [
      'zasądzenie od pozwanego na rzecz powoda kwoty wskazanej wyżej tytułem naprawienia szkody wraz z odsetkami ustawowymi za opóźnienie',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Szkoda z umowy wymaga wykazania naruszenia zobowiązania, szkody i związku przyczynowego.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Wykonanie umowy ———
  buildTemplate({
    id: 'cyw6-kc-pozew-wykonanie-umowy',
    category: 'Cywilne',
    title: 'Pozew o wykonanie umowy',
    description:
      'Pozew o nakazanie pozwanemu spełnienia świadczenia zgodnie z treścią zobowiązania (art. 354 KC), gdy świadczenie jest nadal możliwe. W razie zwłoki można łączyć z żądaniem naprawienia szkody (art. 477 KC).',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('354'), kc('355'), kc('477'), kc('488'), kc('491')],
    authority: 'Sąd rejonowy albo okręgowy — zależnie od wartości przedmiotu sporu; właściwość sprawdź w KPC.',
    deadline:
      'Brak terminu na wniesienie pozwu; sprawdź przedawnienie roszczenia o wykonanie umowy. W razie zwłoki możesz żądać wykonania zobowiązania i naprawienia szkody (art. 477 § 1 KC, art. 491 § 1 KC).',
    risk: 'elevated',
    attachments: [
      'Umowa',
      'Dowód, że spełniłeś swoje świadczenie albo jesteś gotów je spełnić',
      'Wezwanie do wykonania umowy z dowodem doręczenia',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wskaż dokładnie świadczenie, którego wykonania żądasz — musi być oznaczone i możliwe do wykonania.',
      'Wykaż, że umowa istnieje i wiąże pozwanego (art. 354 § 1 KC).',
      'Jeżeli świadczenia są wzajemne, wykaż, że spełniłeś swoje albo jesteś gotów je spełnić (art. 488 KC).',
      'Rozważ żądanie naprawienia szkody ze zwłoki obok wykonania umowy (art. 477 § 1 KC).',
      'Jeżeli świadczenie stało się niemożliwe, żądanie wykonania nie jest możliwe — sprawdź inne roszczenia.',
      'Sprawdź właściwość sądu i przedawnienie.'
    ],
    heading: 'POZEW O WYKONANIE UMOWY',
    intro: 'Na podstawie art. 354 § 1 Kodeksu cywilnego wnoszę o nakazanie pozwanemu wykonania zobowiązania wynikającego z umowy wskazanej niżej.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię i nazwisko (nazwa) oraz adres pozwanego.'), heading: 'Pozwany' },
      { field: f('umowa', 'Umowa', 'Data, strony i przedmiot umowy.'), heading: 'Umowa' },
      { field: f('swiadczenie', 'Świadczenie, którego wykonania żądasz', 'Dokładny opis czynności lub rzeczy, którą pozwany ma spełnić.'), heading: 'Żądane świadczenie' },
      { field: f('gotowosc', 'Twoje świadczenie', 'Co spełniłeś albo dlaczego jesteś gotów spełnić swoje świadczenie.'), heading: 'Świadczenie własne' },
      { field: f('dowody', 'Dowody', 'Umowa, korespondencja, dowody gotowości do świadczenia.'), heading: 'Dowody' }
    ],
    requests: [
      'nakazanie pozwanemu wykonania zobowiązania wskazanego wyżej',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Pozew o wykonanie umowy ma sens tylko wtedy, gdy świadczenie jest nadal możliwe do spełnienia.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Odstąpienie od umowy ———
  buildTemplate({
    id: 'cyw6-kc-pozew-odstapienie-umowy',
    category: 'Cywilne',
    title: 'Pozew o ustalenie skuteczności odstąpienia od umowy',
    description:
      'Pozew, gdy druga strona kwestionuje odstąpienie od umowy wzajemnej. Sąd ustala, że odstąpienie było skuteczne, i rozlicza świadczenia (art. 491, 492, 494 i 496 KC).',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('491'), kc('492'), kc('494'), kc('496')],
    authority: 'Sąd rejonowy albo okręgowy — zależnie od wartości przedmiotu sporu; właściwość sprawdź w KPC.',
    deadline:
      'Brak terminu na wniesienie pozwu. Sprawdź, czy zachowałeś termin dodatkowy z art. 491 § 1 KC albo przesłanki odstąpienia bez terminu z art. 492 KC, oraz termin przedawnienia roszczeń.',
    risk: 'elevated',
    attachments: [
      'Umowa',
      'Wezwanie z dodatkowym terminem i dowód doręczenia albo dowód przesłanek z art. 492 KC',
      'Oświadczenie o odstąpieniu i dowód jego doręczenia',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wykaż podstawę odstąpienia: bezskuteczny upływ terminu z art. 491 § 1 KC albo przypadek z art. 492 KC.',
      'Zachowaj dowód doręczenia oświadczenia o odstąpieniu — to ono wywołuje skutek.',
      'Wskaż, co każda ze stron ma sobie zwrócić (art. 494 § 1 KC).',
      'Pamiętaj o prawie zatrzymania, dopóki druga strona nie zaofiaruje zwrotu otrzymanego świadczenia (art. 496 KC).',
      'Sprawdź, czy umowa nie ogranicza prawa odstąpienia albo nie przewiduje innego trybu.',
      FEE
    ],
    heading: 'POZEW O USTALENIE SKUTECZNOŚCI ODSTĄPIENIA OD UMOWY',
    intro: 'Na podstawie art. 491 § 1 i art. 494 Kodeksu cywilnego wnoszę o ustalenie, że odstąpienie od umowy wskazanej niżej było skuteczne.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię i nazwisko (nazwa) oraz adres pozwanego.'), heading: 'Pozwany' },
      { field: f('umowa', 'Umowa', 'Data, strony i przedmiot umowy.'), heading: 'Umowa' },
      { field: f('podstawa', 'Podstawa odstąpienia', 'Kiedy wyznaczono termin dodatkowy i kiedy upłynął; albo dlaczego termin nie był potrzebny (art. 492 KC).'), heading: 'Podstawa odstąpienia' },
      { field: f('oswiadczenie', 'Oświadczenie o odstąpieniu', 'Data złożenia, treść i dowód doręczenia pozwanemu.'), heading: 'Oświadczenie' },
      { field: f('rozliczenie', 'Rozliczenie świadczeń', 'Co już świadczyłeś i co powinna zwrócić każda ze stron (art. 494 KC).'), heading: 'Rozliczenie' }
    ],
    requests: [
      'ustalenie, że odstąpienie od umowy wskazanej wyżej było skuteczne',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Odstąpienie jest czynnością jednostronną; pozew służy ustaleniu jego skuteczności, a nie zastąpieniu oświadczenia.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Unieważnienie umowy ———
  buildTemplate({
    id: 'cyw6-kc-pozew-uniewaznienie-wyzysk',
    category: 'Cywilne',
    title: 'Pozew o unieważnienie umowy z powodu wyzysku',
    description:
      'Pozew o unieważnienie umowy, gdy druga strona wykorzystała przymusowe położenie, niedołęstwo, niedoświadczenie lub brak rozeznania i zastrzegła rażąco nieproporcjonalne świadczenie (art. 388 KC).',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('388')],
    authority: 'Sąd rejonowy albo okręgowy — zależnie od wartości przedmiotu sporu; właściwość sprawdź w KPC.',
    deadline:
      'Uprawnienia z art. 388 § 1 KC wygasają z upływem trzech lat od dnia zawarcia umowy, a gdy stroną umowy jest konsument — z upływem sześciu lat (art. 388 § 2 KC). Sprawdź datę zawarcia umowy.',
    risk: 'elevated',
    attachments: [
      'Umowa',
      'Dowody nierównowagi świadczeń: wyceny, cenniki, oferty rynkowe',
      'Dowody szczególnej sytuacji powoda w chwili zawarcia umowy',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wskaż okoliczność z art. 388 § 1 KC: przymusowe położenie, niedołęstwo, niedoświadczenie albo brak rozeznania.',
      'Wykaż rażącą nieproporcjonalność świadczeń; przy co najmniej dwukrotnej różnicy wartości działa domniemanie — sprawdź aktualne brzmienie art. 388 KC.',
      'Rozważ żądanie zmniejszenia albo zwiększenia świadczenia zamiast unieważnienia — wybór należy do Ciebie (art. 388 § 1 KC).',
      'Pilnuj terminu: trzy lata, a dla konsumenta sześć lat od zawarcia umowy (art. 388 § 2 KC).',
      'Sprawdź właściwość sądu i wartość przedmiotu sporu.',
      FEE
    ],
    heading: 'POZEW O UNIEWAŻNIENIE UMOWY Z POWODU WYZYSKU',
    intro: 'Na podstawie art. 388 § 1 Kodeksu cywilnego wnoszę o unieważnienie umowy wskazanej niżej z powodu wyzysku.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię i nazwisko (nazwa) oraz adres pozwanego.'), heading: 'Pozwany' },
      { field: f('umowa', 'Umowa', 'Data, strony i przedmiot umowy.'), heading: 'Umowa' },
      { field: f('nierownowaga', 'Rażąca nieproporcjonalność świadczeń', 'Jakie świadczenie przyjął pozwany i jaka jest jego wartość w porównaniu z Twoim.'), heading: 'Nierównowaga świadczeń' },
      { field: f('sytuacja', 'Szczególna sytuacja powoda', 'Przymusowe położenie, niedołęstwo, niedoświadczenie albo brak rozeznania — fakty i dowody.'), heading: 'Wyzysk' },
      { field: f('zadanie', 'Uzasadnienie wyboru unieważnienia', 'Dlaczego żądasz unieważnienia, a nie zmniejszenia lub zwiększenia świadczenia (art. 388 § 1 KC).'), heading: 'Żądanie' }
    ],
    requests: [
      'unieważnienie umowy wskazanej wyżej',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Wybór między unieważnieniem a zmianą świadczenia należy do powoda; skonsultuj go z prawnikiem.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Ustalenie nieistnienia stosunku prawnego ———
  buildTemplate({
    id: 'cyw6-kc-pozew-ustalenie-nieistnienia',
    category: 'Cywilne',
    title: 'Pozew o ustalenie nieistnienia stosunku prawnego',
    description:
      'Pozew o ustalenie, że stosunek prawny nie powstał, bo strony nie zawarły umowy (art. 72 KC), oświadczenie woli nie zostało skutecznie złożone (art. 60 i 61 KC) albo czynność była pozorna lub nieważna (art. 83 i 58 KC).',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('60'), kc('61'), kc('72'), kc('83'), kc('58')],
    authority: 'Sąd — powództwo o ustalenie; właściwość i tryb sprawdź w KPC.',
    deadline:
      'Brak terminu na wniesienie pozwu; sprawdź aktualne przepisy o przedawnieniu roszczeń majątkowych związanych z domniemanym stosunkiem.',
    risk: 'elevated',
    attachments: [
      'Dokument, z którego pozwany wywodzi stosunek prawny',
      'Korespondencja i dowody negocjacji',
      'Dowody, że nie doszło do porozumienia albo czynność była pozorna',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wskaż stosunek prawny, którego nieistnienia dotyczy pozew, i kto się na niego powołuje.',
      'Wykaż, że strony nie doszły do porozumienia co do istotnych postanowień (art. 72 § 1 KC) albo że oświadczenie woli nie zostało skutecznie złożone (art. 60 i 61 KC).',
      'Jeżeli dokument jest pozorny, wskaż art. 83 KC; jeżeli czynność jest sprzeczna z ustawą — art. 58 KC.',
      'Wykaż interes prawny w ustaleniu — bez niego powództwo może zostać oddalone.',
      'Sprawdź właściwość sądu i zebrane dowody.',
      FEE
    ],
    heading: 'POZEW O USTALENIE NIEISTNIENIA STOSUNKU PRAWNEGO',
    intro: 'Na podstawie art. 60, art. 72 i art. 83 Kodeksu cywilnego wnoszę o ustalenie, że nie istnieje stosunek prawny wskazany niżej.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię i nazwisko (nazwa) oraz adres pozwanego.'), heading: 'Pozwany' },
      { field: f('stosunek', 'Domniemany stosunek prawny', 'Jaki stosunek pozwany Ci zarzuca i na jakiej podstawie.'), heading: 'Stosunek prawny' },
      { field: f('podstawa', 'Dlaczego stosunek nie powstał', 'Brak porozumienia, nieskuteczne złożenie oświadczenia woli, pozorność albo nieważność — z faktami.'), heading: 'Uzasadnienie' },
      { field: f('interes', 'Interes prawny w ustaleniu', 'Dlaczego rozstrzygnięcie jest potrzebne dla Twojej sytuacji prawnej.'), heading: 'Interes prawny' },
      { field: f('dowody', 'Dowody', 'Dokumenty, korespondencja, świadkowie — wskaż, co każdy dowód ma wykazać.'), heading: 'Dowody' }
    ],
    requests: [
      'ustalenie, że nie istnieje stosunek prawny wskazany wyżej',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Powództwo o ustalenie wymaga wykazania interesu prawnego; sam spór o fakty może nie wystarczyć.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Ochrona własności ———
  buildTemplate({
    id: 'cyw6-kc-pozew-ochrona-wlasnosci',
    category: 'Cywilne',
    title: 'Pozew o ochronę własności (roszczenie negatoryjne)',
    description:
      'Pozew właściciela przeciwko osobie, która narusza własność inaczej niż przez pozbawienie władztwa nad rzeczą — o przywrócenie stanu zgodnego z prawem i zaniechanie naruszeń (art. 222 § 2 KC). Immisje: art. 144 KC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('222'), kc('223'), kc('144')],
    authority: 'Sąd rejonowy albo okręgowy — zależnie od wartości przedmiotu sporu; właściwość sprawdź w KPC.',
    deadline:
      'Brak terminu na wniesienie pozwu. Roszczenie o przywrócenie stanu zgodnego z prawem i zaniechanie naruszeń nie ulega przedawnieniu, jeżeli dotyczy nieruchomości (art. 223 § 1 KC).',
    risk: 'high',
    attachments: [
      'Dowód własności: odpis księgi wieczystej, akt notarialny albo faktura',
      'Dowody naruszenia: zdjęcia, protokoły, nagrania',
      'Dowody wezwań do zaniechania naruszeń',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wykaż własność — bez tego roszczenie negatoryjne nie przysługuje.',
      'Opisz naruszenie inne niż pozbawienie władztwa: hałas, immisje, zajęcie części nieruchomości, zakłócanie korzystania (art. 222 § 2 KC).',
      'Przy immisjach wskaż przekroczenie przeciętnej miary wynikającej ze stosunków miejscowych (art. 144 KC).',
      'Nie żądaj wydania rzeczy — to roszczenie windykacyjne z art. 222 § 1 KC, objęte innym wzorem.',
      'Sprawdź, czy roszczenie nie jest przedawnione; przy nieruchomości roszczenia z art. 222 nie ulegają przedawnieniu (art. 223 § 1 KC).',
      FEE
    ],
    heading: 'POZEW O OCHRONĘ WŁASNOŚCI',
    intro: 'Na podstawie art. 222 § 2 Kodeksu cywilnego wnoszę o przywrócenie stanu zgodnego z prawem i zaniechanie naruszeń własności nieruchomości wskazanej niżej.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię i nazwisko (nazwa) oraz adres pozwanego.'), heading: 'Pozwany' },
      { field: f('nieruchomosc', 'Nieruchomość', 'Adres, numer działki i obręb; wskaż, czy jest wpisana do księgi wieczystej.'), heading: 'Nieruchomość' },
      { field: f('naruszenie', 'Naruszenie własności', 'Kto, od kiedy i w jaki sposób narusza własność; fakty i dowody.'), heading: 'Naruszenie' },
      { field: f('zadanie', 'Żądane czynności', 'Przywrócenie stanu poprzedniego i zaniechanie naruszeń — opisz konkretnie.'), heading: 'Żądanie' },
      { field: f('dowody', 'Dowody', 'Dokumenty własności, zdjęcia, protokoły, świadkowie.'), heading: 'Dowody' }
    ],
    requests: [
      'nakazanie pozwanemu przywrócenia stanu zgodnego z prawem i zaniechania naruszeń wskazanych wyżej',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Roszczenie negatoryjne nie służy wydaniu rzeczy; przy pozbawieniu władztwa potrzebny jest pozew windykacyjny.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Księgi wieczyste ———
  buildTemplate({
    id: 'cyw6-kc-wniosek-wpis-ksiega-wieczysta',
    category: 'Cywilne',
    title: 'Wniosek o wpis do księgi wieczystej',
    description:
      'Wniosek o wpis prawa własności lub innego prawa na podstawie umowy przenoszącej własność nieruchomości (art. 155 i 158 KC). Tryb, dokumenty i opłaty określają przepisy o księgach wieczystych i hipotece oraz KPC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('155'), kc('158')],
    authority: 'Sąd rejonowy właściwy miejscowo — sąd wieczystoksięgowy. Właściwość i tryb sprawdź w przepisach o księgach wieczystych i hipotece oraz w KPC.',
    deadline:
      'Brak terminu na złożenie wniosku, ale wpis ma znaczenie dla skuteczności wobec osób trzecich — złóż wniosek niezwłocznie. Sprawdź aktualne przepisy o księgach wieczystych.',
    risk: 'high',
    attachments: [
      'Umowa przenosząca własność w formie aktu notarialnego',
      'Odpis księgi wieczystej albo numer księgi',
      'Dokumenty wymagane przy wpisie, w tym podatkowe',
      'Kopia wniosku dla siebie'
    ],
    checklist: [
      'Wskaż numer księgi wieczystej i dział, którego wpis dotyczy.',
      'Dołącz umowę w formie aktu notarialnego — przeniesienie własności nieruchomości wymaga tej formy (art. 158 KC).',
      'Wskaż, kto jest wpisany jako dotychczasowy właściciel i na jakiej podstawie.',
      'Sprawdź, czy wniosek podpisują wszystkie osoby, których prawa są ujawniane lub zmieniane.',
      'Sprawdź aktualne wymogi formalne i opłaty w przepisach o księgach wieczystych — ePapug ich nie ustala.'
    ],
    heading: 'WNIOSEK O WPIS DO KSIĘGI WIECZYSTEJ',
    intro: 'Wnoszę o wpis w księdze wieczystej wskazanej niżej prawa własności nabytego na podstawie umowy przenoszącej własność (art. 155 i art. 158 Kodeksu cywilnego).',
    sections: [
      { field: f('ksiega', 'Księga wieczysta', 'Numer księgi wieczystej i sąd, który ją prowadzi.', 'text'), heading: 'Księga wieczysta' },
      { field: f('nieruchomosc', 'Nieruchomość', 'Adres, numer działki i obręb.'), heading: 'Nieruchomość' },
      { field: f('podstawa', 'Podstawa wpisu', 'Umowa, data, strony i notariusz, który sporządził akt.'), heading: 'Podstawa wpisu' },
      { field: f('wpis', 'Żądany wpis', 'Jaki wpis i w jakim dziale; kto ma być wpisany.'), heading: 'Żądany wpis' },
      { field: f('dokumenty', 'Dokumenty dołączone', 'Wymień dokumenty i ich formę.'), heading: 'Dokumenty' }
    ],
    requests: ['dokonanie wpisu wskazanego wyżej w księdze wieczystej wskazanej wyżej'],
    note: 'Wpis do księgi wieczystej jest czynnością odrębną od samej umowy; sprawdź komplet dokumentów przed złożeniem.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  })
];
