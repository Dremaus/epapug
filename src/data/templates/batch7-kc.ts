import type { LetterTemplate, TemplateField } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 7 (sesja 7, 2026-12-05): Kodeks cywilny — kara umowna, darowizna,
 * dożywocie, współwłasność, posiadanie, przelew wierzytelności, poręczenie,
 * użyczenie i spółka cywilna.
 *
 * Zasady partii:
 * - każdy cytowany artykuł istnieje w public/corpus/acts/kc.json (weryfikacja skryptem);
 * - cytujemy wyłącznie przepisy KC — bez KPC i ustaw poza korpusem;
 * - artykuły z indeksem górnym są w korpusie scalone z artykułem bazowym, dlatego ich nie cytujemy;
 * - ryzyko: wysokie przy własności, tytule prawnym i posiadaniu; podwyższone przy roszczeniach;
 *   standardowe przy wezwaniach i zawiadomieniach.
 */

const BATCH = '2026-12-05-s7';

const KC = 'https://api.sejm.gov.pl/eli/acts/DU/2026/795/text.pdf?type=T';
const KC_LABEL = 'Kodeks cywilny — tekst jednolity Dz.U. 2026 poz. 795 (API Sejmu)';

const kc = (article: string) => ({ actSlug: 'kc', actShort: 'KC', article });

function f(id: string, label: string, hint: string, type: TemplateField['type'] = 'textarea', options?: string[]): TemplateField {
  return { id, label, hint, type, required: true, ...(options ? { options } : {}) };
}

const SEND = 'Wyślij listem poleconym za potwierdzeniem odbioru albo złóż osobiście za potwierdzeniem; zachowaj kopię. ePapug niczego nie wysyła.';

const FEE = 'Opłatę sądową sprawdź w aktualnej ustawie o kosztach sądowych w sprawach cywilnych (poza korpusem ePapug). Nie podajemy kwot bez źródła.';

export const BATCH7_KC: LetterTemplate[] = [
  // ——— Kara umowna ———
  buildTemplate({
    id: 'cyw7-kc-wezwanie-kara-umowna',
    category: 'Cywilne',
    title: 'Wezwanie do zapłaty kary umownej',
    description:
      'Przedsądowe żądanie zapłaty kary umownej zastrzeżonej na wypadek niewykonania lub nienależytego wykonania zobowiązania niepieniężnego (art. 483 § 1 KC). Kara należy się bez względu na wysokość szkody (art. 484 § 1 KC).',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('483'), kc('484')],
    authority: 'Dłużnik, który nie wykonał albo nienależycie wykonał zobowiązanie niepieniężne (pismo przedsądowe, nie do sądu).',
    deadline:
      'Brak ustawowego terminu na wezwanie; termin zapłaty kary wyznaczasz sam. Kara umowna należy się za niewykonanie lub nienależyte wykonanie zobowiązania (art. 484 § 1 KC) — sprawdź też postanowienia umowy.',
    risk: 'standard',
    attachments: [
      'Umowa z postanowieniem zastrzegającym karę umowną',
      'Dowody niewykonania lub nienależytego wykonania zobowiązania',
      'Wyliczenie kary umownej',
      'Kopia wezwania dla siebie'
    ],
    checklist: [
      'Wskaż postanowienie umowy, w którym zastrzeżono karę umowną — bez niego nie ma podstawy żądania.',
      'Kara umowna dotyczy zobowiązania niepieniężnego (art. 483 § 1 KC); przy zobowiązaniu pieniężnym podstawą są odsetki za opóźnienie.',
      'Opisz konkretne niewykonanie lub nienależyte wykonanie zobowiązania, z datami i dowodami.',
      'Kara należy się bez względu na wysokość szkody (art. 484 § 1 KC), ale dłużnik może żądać jej zmniejszenia, gdy zobowiązanie wykonano w znacznej części albo kara jest rażąco wygórowana (art. 484 § 2 KC).',
      SEND
    ],
    heading: 'WEZWANIE DO ZAPŁATY KARY UMOWNEJ',
    intro: 'Na podstawie art. 483 § 1 i art. 484 § 1 Kodeksu cywilnego wzywam do zapłaty kary umownej zastrzeżonej w umowie wskazanej niżej.',
    sections: [
      { field: f('umowa', 'Umowa i postanowienie o karze', 'Data, strony, przedmiot umowy oraz dokładny opis klauzuli o karze umownej.'), heading: 'Umowa' },
      { field: f('naruszenie', 'Niewykonanie lub nienależyte wykonanie', 'Co miało być wykonane, w jakim terminie i co faktycznie się stało. Fakty i dowody.'), heading: 'Naruszenie zobowiązania' },
      { field: f('wyliczenie', 'Wyliczenie kary umownej', 'Podstawa wyliczenia i wynik; nie podawaj kwot, których nie potrafisz udowodnić.'), heading: 'Wyliczenie' },
      { field: f('terminZaplaty', 'Termin zapłaty', 'Np. 14 dni od doręczenia wezwania.', 'text') },
      { field: f('rachunek', 'Numer rachunku do zapłaty', 'Numer rachunku bankowego, na który ma wpłynąć kara umowna.', 'text') },
      { field: f('dowody', 'Dowody', 'Umowa, korespondencja, protokoły i świadkowie — wskaż, co każdy dowód ma wykazać.'), heading: 'Dowody' }
    ],
    requests: ['zapłatę kary umownej wskazanej wyżej w terminie wskazanym wyżej na podany rachunek bankowy'],
    note: 'Brak zapłaty w terminie pozwala dochodzić kary umownej przed sądem. Sąd może ją zmniejszyć na wniosek dłużnika (art. 484 § 2 KC).',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Wynagrodzenie z umowy o dzieło ———
  buildTemplate({
    id: 'cyw7-kc-pozew-wynagrodzenie-dzielo',
    category: 'Cywilne',
    title: 'Pozew o zapłatę wynagrodzenia z umowy o dzieło',
    description:
      'Pozew wykonawcy o zapłatę wynagrodzenia z umowy o dzieło (art. 627 KC). W braku odmiennej umowy wynagrodzenie należy się z chwilą oddania dzieła (art. 642 § 1 KC).',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('627'), kc('642')],
    authority: 'Sąd rejonowy albo okręgowy — zależnie od wartości przedmiotu sporu; właściwość sprawdź w KPC.',
    deadline:
      'Brak terminu na wniesienie pozwu; roszczenie o wynagrodzenie przedawnia się — sprawdź aktualny przepis. W braku odmiennej umowy wynagrodzenie należy się z chwilą oddania dzieła (art. 642 § 1 KC).',
    risk: 'elevated',
    attachments: [
      'Umowa o dzieło',
      'Dowód oddania dzieła: protokół odbioru, korespondencja, zdjęcia',
      'Wezwanie do zapłaty z dowodem doręczenia',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wykaż umowę o dzieło i oznaczony przedmiot dzieła (art. 627 KC).',
      'Wskaż, kiedy dzieło zostało oddane — od tego momentu, w braku odmiennej umowy, wynagrodzenie jest wymagalne (art. 642 § 1 KC).',
      'Jeżeli dzieło oddawano częściami, sprawdź, czy wynagrodzenie było obliczone za każdą część z osobna (art. 642 § 2 KC).',
      'Dołącz dowód oddania dzieła i wezwanie do zapłaty; opisz zastrzeżenia zgłoszone przy odbiorze.',
      FEE
    ],
    heading: 'POZEW O ZAPŁATĘ WYNAGRODZENIA Z UMOWY O DZIEŁO',
    intro: 'Na podstawie art. 627 i art. 642 § 1 Kodeksu cywilnego wnoszę o zapłatę wynagrodzenia za dzieło wykonane na podstawie umowy wskazanej niżej.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię i nazwisko (nazwa) oraz adres pozwanego.'), heading: 'Pozwany' },
      { field: f('umowa', 'Umowa o dzieło', 'Data, strony, opis dzieła, wysokość wynagrodzenia i termin płatności.'), heading: 'Umowa' },
      { field: f('wykonanie', 'Wykonanie i oddanie dzieła', 'Kiedy i w jakim stanie dzieło zostało oddane; dowód odbioru.'), heading: 'Wykonanie dzieła' },
      { field: f('naleznosc', 'Należne wynagrodzenie', 'Podstawa wyliczenia, dokonane wpłaty i pozostała należność.'), heading: 'Należność' },
      { field: f('wezwanie', 'Wezwanie do zapłaty', 'Data wezwania, wyznaczony termin i dowód doręczenia.'), heading: 'Wezwanie' },
      { field: f('dowody', 'Dowody', 'Umowa, protokół odbioru, korespondencja, świadkowie — wskaż, co każdy dowód ma wykazać.'), heading: 'Dowody' }
    ],
    requests: [
      'zasądzenie od pozwanego na rzecz powoda kwoty wskazanej wyżej tytułem wynagrodzenia wraz z odsetkami ustawowymi za opóźnienie',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Pozew wymaga dowodu oddania dzieła i ustalenia wynagrodzenia; przy wadach dzieła pozwany może podnosić zarzuty z rękojmi.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Odwołanie darowizny ———
  buildTemplate({
    id: 'cyw7-kc-odwolanie-darowizny',
    category: 'Cywilne',
    title: 'Odwołanie darowizny z powodu rażącej niewdzięczności',
    description:
      'Oświadczenie darczyńcy o odwołaniu darowizny z powodu rażącej niewdzięczności obdarowanego (art. 898 § 1 KC). Odwołanie składa się obdarowanemu na piśmie (art. 900 KC); termin — rok od dowiedzenia się o niewdzięczności (art. 899 § 3 KC).',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('888'), kc('898'), kc('899'), kc('900')],
    authority: 'Obdarowany (oświadczenie przedsądowe, nie do sądu).',
    deadline:
      'Darowizny nie można odwołać po upływie roku od dnia, w którym uprawniony dowiedział się o niewdzięczności obdarowanego (art. 899 § 3 KC). Sprawdź tę datę przed wysłaniem.',
    risk: 'high',
    attachments: [
      'Umowa darowizny albo akt notarialny',
      'Dowody rażącej niewdzięczności: korespondencja, nagrania, zeznania świadków',
      'Dowód doręczenia oświadczenia o odwołaniu',
      'Kopia oświadczenia dla siebie'
    ],
    checklist: [
      'Wskaż przedmiot darowizny i datę jej wykonania — odwołanie może dotyczyć darowizny już wykonanej (art. 898 § 1 KC).',
      'Opisz konkretne zachowania obdarowanego wobec darczyńcy; rażąca niewdzięczność to więcej niż zwykły konflikt.',
      'Pilnuj terminu rocznego od dowiedzenia się o niewdzięczności (art. 899 § 3 KC).',
      'Odwołanie składasz obdarowanemu na piśmie (art. 900 KC) — zachowaj dowód doręczenia.',
      'Sprawdź, czy nie doszło do przebaczenia, które wyłącza odwołanie (art. 899 § 1 KC).'
    ],
    heading: 'ODWOŁANIE DAROWIZNY',
    intro: 'Na podstawie art. 898 § 1 i art. 900 Kodeksu cywilnego odwołuję darowiznę wskazaną niżej z powodu rażącej niewdzięczności obdarowanego.',
    sections: [
      { field: f('darowizna', 'Darowizna', 'Data i forma umowy, strony oraz dokładny opis przedmiotu darowizny.'), heading: 'Darowizna' },
      { field: f('wykonanie', 'Wykonanie darowizny', 'Kiedy i w jaki sposób przedmiot darowizny został przekazany obdarowanemu.'), heading: 'Wykonanie darowizny' },
      { field: f('niewdziecznosc', 'Rażąca niewdzięczność', 'Konkretne zachowania obdarowanego, daty, miejsce i dowody. Fakty, nie oceny.'), heading: 'Rażąca niewdzięczność' },
      { field: f('wiedza', 'Data dowiedzenia się o niewdzięczności', 'Data, od której biegnie roczny termin z art. 899 § 3 KC.', 'date') },
      { field: f('zwrot', 'Żądanie zwrotu', 'Co obdarowany ma zwrócić i w jakim terminie.'), heading: 'Żądanie zwrotu' },
      { field: f('dowody', 'Dowody', 'Akt notarialny, korespondencja, nagrania, świadkowie — wskaż, co każdy dowód ma wykazać.'), heading: 'Dowody' }
    ],
    requests: ['zwrot przedmiotu odwołanej darowizny wskazanego wyżej w terminie wskazanym wyżej'],
    note: 'Odwołanie darowizny jest oświadczeniem jednostronnym; jeżeli obdarowany nie zwróci przedmiotu, sprawę rozstrzyga sąd. Zwrot następuje według przepisów o bezpodstawnym wzbogaceniu (art. 898 § 2 KC).',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Dożywocie ———
  buildTemplate({
    id: 'cyw7-kc-pozew-rozwiazanie-dozywocia',
    category: 'Cywilne',
    title: 'Pozew o rozwiązanie umowy o dożywocie',
    description:
      'Pozew o rozwiązanie umowy o dożywocie w wyjątkowych wypadkach, gdy dożywotnik jest zbywcą nieruchomości, a między stronami wytworzyły się stosunki uniemożliwiające dalszą bezpośrednią styczność (art. 913 § 2 KC). Zamiana uprawnień na dożywotnią rentę — art. 913 § 1 KC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('913'), kc('914')],
    authority: 'Sąd rejonowy albo okręgowy — zależnie od wartości przedmiotu sporu; właściwość sprawdź w KPC.',
    deadline:
      'Brak terminu na wniesienie pozwu; sprawdź aktualne przepisy o przedawnieniu roszczeń związanych z umową o dożywocie.',
    risk: 'high',
    attachments: [
      'Umowa o dożywocie w formie aktu notarialnego',
      'Dowody konfliktu między stronami',
      'Odpis księgi wieczystej nieruchomości objętej dożywociem',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wykaż, że umowa o dożywocie została zawarta w formie aktu notarialnego — sprawdź dokument.',
      'Opisz konkretne stosunki między stronami, które uniemożliwiają dalszą bezpośrednią styczność (art. 913 § 1 KC).',
      'Rozwiązanie umowy jest możliwe w wyjątkowych wypadkach i gdy dożywotnik jest zbywcą nieruchomości (art. 913 § 2 KC).',
      'Wskaż, czy żądasz rozwiązania umowy, czy zamiany uprawnień na dożywotnią rentę (art. 913 § 1 KC).',
      'Jeżeli zobowiązany zbył nieruchomość, rozważ żądanie zamiany prawa dożywocia na dożywotnią rentę (art. 914 KC).',
      'Uwzględnij skutki dla nieruchomości i wpisu w księdze wieczystej.'
    ],
    heading: 'POZEW O ROZWIĄZANIE UMOWY O DOŻYWOCIE',
    intro: 'Na podstawie art. 913 § 2 Kodeksu cywilnego wnoszę o rozwiązanie umowy o dożywocie wskazanej niżej z powodu stosunków uniemożliwiających dalsze pozostawanie stron w bezpośredniej styczności.',
    sections: [
      { field: f('pozwany', 'Pozwany (zobowiązany)', 'Imię i nazwisko (nazwa) oraz adres pozwanego.'), heading: 'Pozwany' },
      { field: f('umowa', 'Umowa o dożywocie', 'Data, forma, strony i nieruchomość objęta dożywociem.'), heading: 'Umowa' },
      { field: f('stosunki', 'Stosunki między stronami', 'Fakty i dowody uniemożliwiające dalszą bezpośrednią styczność.'), heading: 'Uzasadnienie' },
      { field: f('zbycie', 'Zbycie nieruchomości', 'Czy zobowiązany zbył nieruchomość objętą dożywociem; jeżeli tak — data i nabywca.'), heading: 'Zbycie nieruchomości' },
      { field: f('zadanie', 'Żądanie i skutki majątkowe', 'Rozwiązanie umowy albo zamiana na rentę; co ma się stać z nieruchomością.'), heading: 'Żądanie' },
      { field: f('dowody', 'Dowody', 'Akt notarialny, korespondencja, nagrania, świadkowie — wskaż, co każdy dowód ma wykazać.'), heading: 'Dowody' }
    ],
    requests: [
      'rozwiązanie umowy o dożywocie wskazanej wyżej',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Rozwiązanie umowy o dożywocie ma skutki majątkowe i wpływa na własność nieruchomości — skonsultuj pozew z prawnikiem.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Droga konieczna ———
  buildTemplate({
    id: 'cyw7-kc-wniosek-droga-konieczna',
    category: 'Cywilne',
    title: 'Wniosek o ustanowienie drogi koniecznej',
    description:
      'Wniosek właściciela nieruchomości pozbawionej odpowiedniego dostępu do drogi publicznej o ustanowienie służebności drogowej za wynagrodzeniem (art. 145 § 1 KC). Sposób przeprowadzenia drogi — art. 145 § 2 KC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('145')],
    authority: 'Sąd — postępowanie nieprocesowe; właściwość i tryb sprawdź w KPC.',
    deadline:
      'Brak terminu na złożenie wniosku; sprawdź aktualne przepisy o przedawnieniu i o kosztach postępowania.',
    risk: 'high',
    attachments: [
      'Odpis księgi wieczystej albo inny dowód własności nieruchomości',
      'Mapa z oznaczeniem nieruchomości i proponowanym przebiegiem drogi',
      'Dowody braku odpowiedniego dostępu do drogi publicznej',
      'Odpis wniosku dla uczestników postępowania'
    ],
    checklist: [
      'Wykaż, że nieruchomość nie ma odpowiedniego dostępu do drogi publicznej (art. 145 § 1 KC).',
      'Wskaż właścicieli gruntów sąsiednich, przez które droga ma prowadzić, i ich adresy.',
      'Zaproponuj przebieg drogi z najmniejszym obciążeniem gruntów (art. 145 § 2 KC).',
      'Pamiętaj, że droga konieczna ustanawiana jest za wynagrodzeniem — przygotuj propozycję jego ustalenia.',
      FEE
    ],
    heading: 'WNIOSEK O USTANOWIENIE DROGI KONIECZNEJ',
    intro: 'Na podstawie art. 145 § 1 Kodeksu cywilnego wnoszę o ustanowienie na rzecz mojej nieruchomości służebności drogowej (drogi koniecznej) przez grunty wskazane niżej.',
    sections: [
      { field: f('nieruchomosc', 'Nieruchomość pozbawiona dostępu', 'Adres, numer działki, obręb i numer księgi wieczystej.'), heading: 'Nieruchomość' },
      { field: f('brakDostepu', 'Brak dostępu do drogi publicznej', 'Dlaczego dostęp jest niewystarczający i od kiedy tak jest.'), heading: 'Brak dostępu' },
      { field: f('grunty', 'Grunty sąsiednie', 'Właściciele i numery działek, przez które ma prowadzić droga.'), heading: 'Grunty sąsiednie' },
      { field: f('przebieg', 'Proponowany przebieg drogi', 'Opis przebiegu i uzasadnienie najmniejszego obciążenia gruntów.'), heading: 'Przebieg drogi' },
      { field: f('interes', 'Interes społeczno-gospodarczy', 'Jak proponowany przebieg drogi uwzględnia interes społeczno-gospodarczy (art. 145 § 3 KC).'), heading: 'Interes społeczno-gospodarczy' },
      { field: f('wynagrodzenie', 'Wynagrodzenie za służebność', 'Propozycja ustalenia wynagrodzenia i jego podstawy.'), heading: 'Wynagrodzenie' }
    ],
    requests: [
      'ustanowienie służebności drogowej (drogi koniecznej) na nieruchomości wskazanej wyżej przez grunty wskazane wyżej',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Wniosek dotyczy ograniczonego prawa rzeczowego — skonsultuj go z prawnikiem i przygotuj aktualną mapę.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Zniesienie współwłasności ———
  buildTemplate({
    id: 'cyw7-kc-wniosek-zniesienie-wspolwlasnosci',
    category: 'Cywilne',
    title: 'Wniosek o zniesienie współwłasności nieruchomości',
    description:
      'Wniosek współwłaściciela o zniesienie współwłasności nieruchomości (art. 210 § 1 KC), w tym przez podział rzeczy wspólnej (art. 211 KC) albo przyznanie rzeczy z obowiązkiem spłaty (art. 212 § 2 KC).',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('210'), kc('211'), kc('212')],
    authority: 'Sąd — postępowanie nieprocesowe; właściwość i tryb sprawdź w KPC.',
    deadline:
      'Brak terminu na złożenie wniosku; każdy współwłaściciel może żądać zniesienia współwłasności (art. 210 § 1 KC). Sprawdź, czy uprawnienie nie zostało wyłączone na czas do pięciu lat.',
    risk: 'high',
    attachments: [
      'Odpis księgi wieczystej',
      'Dokumenty potwierdzające udziały: akt notarialny, postanowienie o stwierdzeniu nabycia spadku',
      'Mapa i wycena nieruchomości',
      'Odpis wniosku dla uczestników postępowania'
    ],
    checklist: [
      'Wskaż swój udział we współwłasności i podstawę jego nabycia.',
      'Wymień wszystkich współwłaścicieli i ich udziały — bez tego sąd nie może rozstrzygnąć.',
      'Zaproponuj sposób zniesienia: podział fizyczny, przyznanie jednemu współwłaścicielowi ze spłatą albo sprzedaż (art. 211 i 212 KC).',
      'Uzasadnij, dlaczego proponowany podział nie pociąga istotnej zmiany rzeczy ani znacznego zmniejszenia jej wartości (art. 211 KC).',
      FEE
    ],
    heading: 'WNIOSEK O ZNIESIENIE WSPÓŁWŁASNOŚCI',
    intro: 'Na podstawie art. 210 § 1 Kodeksu cywilnego wnoszę o zniesienie współwłasności nieruchomości wskazanej niżej.',
    sections: [
      { field: f('nieruchomosc', 'Nieruchomość', 'Adres, numer działki, obręb i numer księgi wieczystej.'), heading: 'Nieruchomość' },
      { field: f('uczestnicy', 'Uczestnicy (współwłaściciele)', 'Imiona, nazwiska, adresy i udziały wszystkich współwłaścicieli.'), heading: 'Uczestnicy' },
      { field: f('sposob', 'Proponowany sposób zniesienia', 'Podział fizyczny, przyznanie ze spłatą albo sprzedaż — z uzasadnieniem.'), heading: 'Sposób zniesienia' },
      { field: f('wycena', 'Wartość nieruchomości', 'Podstawa wyceny i sposób ustalenia wartości; bez kwot nieudokumentowanych.'), heading: 'Wartość' },
      { field: f('rozliczenia', 'Spłaty i rozliczenia', 'Kto komu i z jakiego tytułu ma zapłacić; propozycja terminów.'), heading: 'Spłaty i rozliczenia' },
      { field: f('dowody', 'Dowody', 'Księga wieczysta, dokumenty udziałów, mapa, wycena — wskaż, co każdy dowód ma wykazać.'), heading: 'Dowody' }
    ],
    requests: [
      'zniesienie współwłasności nieruchomości wskazanej wyżej w sposób wskazany wyżej',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Zniesienie współwłasności nieruchomości wymaga dokładnego ustalenia udziałów i wartości — skonsultuj wniosek z prawnikiem.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Współposiadanie ———
  buildTemplate({
    id: 'cyw7-kc-pozew-wspolposiadanie',
    category: 'Cywilne',
    title: 'Pozew o dopuszczenie do współposiadania rzeczy wspólnej',
    description:
      'Pozew współwłaściciela przeciwko innemu współwłaścicielowi, który wyłącza go od współposiadania rzeczy wspólnej (art. 206 KC).',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('206')],
    authority: 'Sąd rejonowy albo okręgowy — zależnie od wartości przedmiotu sporu; właściwość sprawdź w KPC.',
    deadline:
      'Brak terminu na wniesienie pozwu; sprawdź aktualne przepisy o przedawnieniu roszczeń związanych ze współwłasnością.',
    risk: 'high',
    attachments: [
      'Dowód współwłasności: akt notarialny, postanowienie spadkowe albo odpis księgi wieczystej',
      'Dowody wyłączenia od współposiadania',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wykaż swój status współwłaściciela i wysokość udziału.',
      'Opisz, w jaki sposób pozwany uniemożliwia Ci współposiadanie i korzystanie z rzeczy (art. 206 KC).',
      'Wskaż, jakiego zakresu współposiadania i korzystania żądasz — musi dać się pogodzić z prawami pozostałych współwłaścicieli.',
      'Rozważ, czy spór nie jest objęty wnioskiem o zniesienie współwłasności.',
      FEE
    ],
    heading: 'POZEW O DOPUSZCZENIE DO WSPÓŁPOSIADANIA',
    intro: 'Na podstawie art. 206 Kodeksu cywilnego wnoszę o nakazanie pozwanemu dopuszczenia mnie do współposiadania i korzystania z rzeczy wspólnej wskazanej niżej.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię i nazwisko (nazwa) oraz adres pozwanego.'), heading: 'Pozwany' },
      { field: f('rzecz', 'Rzecz wspólna', 'Opis rzeczy, adres nieruchomości albo numer działki.'), heading: 'Rzecz wspólna' },
      { field: f('udzial', 'Udział powoda', 'Podstawa nabycia udziału i jego wysokość.'), heading: 'Udział' },
      { field: f('wykluczenie', 'Wyłączenie od współposiadania', 'Kto, od kiedy i w jaki sposób uniemożliwia Ci współposiadanie. Fakty i dowody.'), heading: 'Wyłączenie' },
      { field: f('zadanie', 'Żądany zakres współposiadania', 'Konkretnie, co pozwany ma umożliwić: dostęp, korzystanie, wydanie kluczy.'), heading: 'Żądanie' },
      { field: f('dowody', 'Dowody', 'Dokumenty własności, korespondencja, zdjęcia, świadkowie — wskaż, co każdy dowód ma wykazać.'), heading: 'Dowody' }
    ],
    requests: [
      'nakazanie pozwanemu dopuszczenia powoda do współposiadania i korzystania z rzeczy wspólnej w zakresie wskazanym wyżej',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Roszczenie z art. 206 KC nie zastępuje podziału współwłasności; w razie trwałego konfliktu rozważ zniesienie współwłasności.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Ochrona posiadania ———
  buildTemplate({
    id: 'cyw7-kc-pozew-ochrona-posiadania',
    category: 'Cywilne',
    title: 'Pozew o ochronę posiadania',
    description:
      'Pozew posiadacza o przywrócenie stanu poprzedniego i zaniechanie naruszeń po samowolnym naruszeniu posiadania (art. 344 § 1 KC). Roszczenie wygasa po roku od naruszenia (art. 344 § 2 KC).',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('342'), kc('343'), kc('344')],
    authority: 'Sąd rejonowy — właściwość miejscową sprawdź w KPC.',
    deadline:
      'Roszczenie o ochronę posiadania wygasa, jeżeli nie będzie dochodzone w ciągu roku od chwili naruszenia (art. 344 § 2 KC). Policz termin od daty naruszenia.',
    risk: 'high',
    attachments: [
      'Dowody posiadania: umowa, rachunki, zdjęcia, zeznania świadków',
      'Dowody samowolnego naruszenia posiadania',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wykaż posiadanie rzeczy w chwili naruszenia — nie musisz wykazywać własności (art. 344 § 1 KC).',
      'Opisz samowolne naruszenie posiadania: kto, kiedy i w jaki sposób.',
      'Wskaż, czy naruszenie nastąpiło na korzyść innej osoby — ją także można pozwać (art. 344 § 1 KC).',
      'Pilnuj rocznego terminu od naruszenia (art. 344 § 2 KC); nie myl go z roszczeniem właścicielskim.',
      FEE
    ],
    heading: 'POZEW O OCHRONĘ POSIADANIA',
    intro: 'Na podstawie art. 344 § 1 Kodeksu cywilnego wnoszę o przywrócenie stanu poprzedniego i zaniechanie naruszeń posiadania rzeczy wskazanej niżej.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię i nazwisko (nazwa) oraz adres pozwanego.'), heading: 'Pozwany' },
      { field: f('rzecz', 'Przedmiot posiadania', 'Opis rzeczy i sposób, w jaki ją posiadasz.'), heading: 'Przedmiot posiadania' },
      { field: f('rodzaj', 'Rodzaj posiadania', 'Wskaż rodzaj władztwa; ochrona posiadania nie zależy od dobrej wiary (art. 344 § 1 KC).', 'select', ['posiadanie samoistne', 'posiadanie zależne', 'dzierżenie']) },
      { field: f('naruszenie', 'Samowolne naruszenie', 'Data, sprawca i przebieg naruszenia.'), heading: 'Naruszenie' },
      { field: f('stan', 'Stan przed naruszeniem', 'Jak wyglądało posiadanie przed naruszeniem i co zostało zmienione.'), heading: 'Stan poprzedni' },
      { field: f('zadanie', 'Żądanie', 'Przywrócenie stanu poprzedniego i zaniechanie naruszeń — opisz konkretnie.'), heading: 'Żądanie' }
    ],
    requests: [
      'nakazanie pozwanemu przywrócenia stanu poprzedniego i zaniechania naruszeń posiadania wskazanych wyżej',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Ochrona posiadania jest niezależna od własności, ale roszczenie jest krótkoterminowe — działaj szybko.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Przelew wierzytelności ———
  buildTemplate({
    id: 'cyw7-kc-zawiadomienie-przelew',
    category: 'Cywilne',
    title: 'Zawiadomienie dłużnika o przelewie wierzytelności',
    description:
      'Zawiadomienie dłużnika przez zbywcę o przelewie wierzytelności na nabywcę. Do chwili zawiadomienia spełnienie świadczenia do rąk poprzedniego wierzyciela ma skutek względem nabywcy (art. 512 KC).',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('509'), kc('510'), kc('511'), kc('512')],
    authority: 'Dłużnik, którego wierzytelność została przelana (pismo informacyjne, nie do sądu).',
    deadline:
      'Brak ustawowego terminu na zawiadomienie. Do chwili zawiadomienia dłużnik może skutecznie spełnić świadczenie do rąk poprzedniego wierzyciela (art. 512 KC) — zawiadomienie zabezpiecza nabywcę.',
    risk: 'standard',
    attachments: [
      'Umowa przelewu wierzytelności',
      'Dokument stwierdzający wierzytelność: umowa, faktura albo inny dowód',
      'Dowód doręczenia zawiadomienia',
      'Kopia zawiadomienia dla siebie'
    ],
    checklist: [
      'Wskaż wierzytelność, która została przelana: strony, podstawę i treść — bez kwot, których nie potrafisz udokumentować.',
      'Wskaż nabywcę wierzytelności i podstawę przelewu (art. 509 i 510 KC).',
      'Jeżeli wierzytelność jest stwierdzona pismem, przelew powinien być również stwierdzony pismem (art. 511 KC).',
      'Zawiadom dłużnika, bo do tego momentu może skutecznie zapłacić poprzedniemu wierzycielowi (art. 512 KC).',
      SEND
    ],
    heading: 'ZAWIADOMIENIE O PRZELEWIE WIERZYTELNOŚCI',
    intro: 'Na podstawie art. 509 i art. 512 Kodeksu cywilnego zawiadamiam, że wierzytelność wskazana niżej została przelana na nabywcę wskazanego niżej.',
    sections: [
      { field: f('wierzytelnosc', 'Wierzytelność', 'Stosunek podstawowy, dłużnik i treść wierzytelności.'), heading: 'Wierzytelność' },
      { field: f('nabywca', 'Nabywca wierzytelności', 'Imię i nazwisko (nazwa), adres oraz dane do kontaktu.'), heading: 'Nabywca' },
      { field: f('podstawa', 'Podstawa przelewu', 'Umowa przelewu: data, strony i forma.'), heading: 'Podstawa przelewu' },
      { field: f('sposob', 'Sposób spełnienia świadczenia', 'Do czyich rąk i na jaki rachunek dłużnik ma spełnić świadczenie.'), heading: 'Sposób spełnienia' },
      { field: f('dalsze', 'Dalsze czynności dłużnika', 'Czego oczekujesz od dłużnika: potwierdzenia, zmiany danych, kontaktu z nabywcą.'), heading: 'Dalsze czynności' },
      { field: f('dowody', 'Dowody', 'Umowa przelewu i dokument wierzytelności — wskaż, co każdy dokument ma wykazać.'), heading: 'Dowody' }
    ],
    requests: ['spełnianie świadczenia z wierzytelności wskazanej wyżej do rąk nabywcy wskazanego wyżej'],
    note: 'Zawiadomienie nie wymaga zgody dłużnika; przelew może być jednak wyłączony umownie albo ustawowo (art. 509 § 1 KC).',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Poręczenie ———
  buildTemplate({
    id: 'cyw7-kc-wezwanie-poreczyciel',
    category: 'Cywilne',
    title: 'Wezwanie poręczyciela do zapłaty',
    description:
      'Wezwanie poręczyciela do wykonania zobowiązania, gdy dłużnik go nie wykonał (art. 876 § 1 KC). W braku odmiennego zastrzeżenia poręczyciel odpowiada jak współdłużnik solidarny (art. 881 KC).',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('876'), kc('879'), kc('881'), kc('883')],
    authority: 'Poręczyciel (pismo przedsądowe, nie do sądu).',
    deadline:
      'Brak ustawowego terminu na wezwanie; termin zapłaty wyznaczasz sam. Zakres zobowiązania poręczyciela określa każdoczesny zakres zobowiązania dłużnika (art. 879 § 1 KC).',
    risk: 'standard',
    attachments: [
      'Umowa poręczenia',
      'Dokument stwierdzający zobowiązanie dłużnika: umowa, faktura albo inny dowód',
      'Dowód bezskutecznego wezwania dłużnika do zapłaty',
      'Kopia wezwania dla siebie'
    ],
    checklist: [
      'Wskaż umowę poręczenia i jej formę pisemną — oświadczenie poręczyciela wymaga formy pisemnej pod rygorem nieważności (art. 876 § 2 KC).',
      'Wykaż istnienie i zakres zobowiązania dłużnika; poręczyciel odpowiada w granicach tego zobowiązania (art. 879 § 1 KC).',
      'Wykaż, że dłużnik nie wykonał zobowiązania — wezwanie poręczyciela ma sens po bezskutecznym wezwaniu dłużnika.',
      'Sprawdź, czy poręczenie nie zostało ograniczone terminem albo kwotą.',
      'Przygotuj się na zarzuty poręczyciela — może podnieść zarzuty przysługujące dłużnikowi (art. 883 § 1 KC).',
      SEND
    ],
    heading: 'WEZWANIE PORĘCZYCIELA DO ZAPŁATY',
    intro: 'Na podstawie art. 876 § 1 i art. 881 Kodeksu cywilnego wzywam poręczyciela do wykonania zobowiązania wskazanego niżej.',
    sections: [
      { field: f('wierzytelnosc', 'Zobowiązanie dłużnika', 'Umowa, data, przedmiot zobowiązania i termin jego wykonania.'), heading: 'Zobowiązanie dłużnika' },
      { field: f('dluznik', 'Dłużnik i brak zapłaty', 'Dane dłużnika, wezwania do zapłaty i informacja o braku wykonania.'), heading: 'Dłużnik' },
      { field: f('poreczenie', 'Poręczenie', 'Data i forma umowy poręczenia oraz zakres odpowiedzialności poręczyciela.'), heading: 'Poręczenie' },
      { field: f('terminZaplaty', 'Termin zapłaty', 'Np. 14 dni od doręczenia wezwania.', 'text') },
      { field: f('rachunek', 'Numer rachunku do zapłaty', 'Numer rachunku bankowego, na który ma wpłynąć świadczenie.', 'text') },
      { field: f('dowody', 'Dowody', 'Umowa poręczenia, dokument zobowiązania i wezwania do dłużnika — wskaż, co każdy dowód ma wykazać.'), heading: 'Dowody' }
    ],
    requests: ['zapłatę zobowiązania wskazanego wyżej w terminie wskazanym wyżej na podany rachunek bankowy'],
    note: 'Poręczyciel może podnosić zarzuty przysługujące dłużnikowi (art. 883 § 1 KC); sprawdź, czy dług nie jest przedawniony.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Użyczenie ———
  buildTemplate({
    id: 'cyw7-kc-wezwanie-zwrot-uzyczenie',
    category: 'Cywilne',
    title: 'Wezwanie do zwrotu rzeczy użyczonej',
    description:
      'Wezwanie biorącego do używania do zwrotu rzeczy po zakończeniu użyczenia (art. 718 § 1 KC). Użyczenie na czas nieoznaczony kończy się m.in. po zużyciu rzeczy zgodnym z umową (art. 715 KC); w przypadkach z art. 716 KC użyczający może żądać zwrotu także przed upływem terminu.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('710'), kc('715'), kc('716'), kc('718'), kc('719')],
    authority: 'Biorący do używania (pismo przedsądowe, nie do sądu).',
    deadline:
      'Brak ustawowego terminu na wezwanie; termin zwrotu wyznaczasz sam. Po zakończeniu użyczenia biorący ma zwrócić rzecz w stanie niepogorszonym (art. 718 § 1 KC).',
    risk: 'standard',
    attachments: [
      'Umowa użyczenia albo dowód przekazania rzeczy',
      'Opis i zdjęcia rzeczy oraz jej stanu przy wydaniu',
      'Kopia wezwania dla siebie'
    ],
    checklist: [
      'Wykaż, że umowa użyczenia została zawarta i że rzecz została przekazana (art. 710 KC).',
      'Wskaż podstawę zakończenia użyczenia: upływ terminu, zużycie rzeczy zgodne z umową (art. 715 KC) albo przypadek z art. 716 KC (używanie sprzeczne z umową, powierzenie rzeczy osobie trzeciej, nieprzewidziana potrzeba użyczającego).',
      'Żądaj zwrotu rzeczy w stanie niepogorszonym (art. 718 § 1 KC); opisz stan, w jakim rzecz została wydana.',
      'Jeżeli rzecz powierzono innej osobie, obowiązek zwrotu ciąży także na niej (art. 718 § 2 KC).',
      SEND
    ],
    heading: 'WEZWANIE DO ZWROTU RZECZY UŻYCZONEJ',
    intro: 'Na podstawie art. 718 § 1 Kodeksu cywilnego wzywam do zwrotu rzeczy użyczonej wskazanej niżej.',
    sections: [
      { field: f('rzecz', 'Rzecz użyczona', 'Opis rzeczy, numer seryjny i stan przy wydaniu.'), heading: 'Rzecz użyczona' },
      { field: f('umowa', 'Umowa użyczenia', 'Data, strony i czas trwania użyczenia.'), heading: 'Umowa użyczenia' },
      { field: f('zakonczenie', 'Zakończenie użyczenia', 'Podstawa zakończenia: upływ terminu, zużycie rzeczy (art. 715 KC) albo przypadek z art. 716 KC.'), heading: 'Zakończenie użyczenia' },
      { field: f('stan', 'Stan rzeczy', 'Czy rzecz jest pogorszona i w jakim zakresie; dowody.'), heading: 'Stan rzeczy' },
      { field: f('terminZwrotu', 'Termin i miejsce zwrotu', 'Konkretna data i miejsce wydania rzeczy.', 'text') },
      { field: f('dowody', 'Dowody', 'Umowa użyczenia, dowód przekazania rzeczy, zdjęcia i świadkowie — wskaż, co każdy dowód ma wykazać.'), heading: 'Dowody' }
    ],
    requests: ['zwrot rzeczy wskazanej wyżej w terminie i miejscu wskazanych wyżej'],
    note: 'Brak zwrotu pozwala dochodzić wydania rzeczy przed sądem; roszczenia o nakłady i szkodę przedawniają się z upływem roku od zwrotu rzeczy (art. 719 KC).',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Spółka cywilna ———
  buildTemplate({
    id: 'cyw7-kc-wypowiedzenie-udzialu-spolka',
    category: 'Cywilne',
    title: 'Wypowiedzenie udziału w spółce cywilnej',
    description:
      'Wypowiedzenie udziału w spółce cywilnej zawartej na czas nieoznaczony (art. 869 § 1 KC) albo z ważnych powodów bez zachowania terminów (art. 869 § 2 KC). Rozliczenie występującego wspólnika — art. 871 KC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('860'), kc('869'), kc('871')],
    authority: 'Pozostali wspólnicy (oświadczenie przedsądowe, nie do sądu).',
    deadline:
      'Brak ustawowego terminu na wypowiedzenie. Przy spółce na czas nieoznaczony wypowiedzenie następuje na trzy miesiące naprzód na koniec roku obrachunkowego (art. 869 § 1 KC); z ważnych powodów — bez zachowania terminów (art. 869 § 2 KC).',
    risk: 'standard',
    attachments: [
      'Umowa spółki',
      'Dowód doręczenia wypowiedzenia pozostałym wspólnikom',
      'Dokumenty wkładów i rozliczeń wspólników',
      'Kopia wypowiedzenia dla siebie'
    ],
    checklist: [
      'Sprawdź, czy spółka została zawarta na czas nieoznaczony — tylko wtedy działa wypowiedzenie z art. 869 § 1 KC.',
      'Zachowaj trzymiesięczny termin na koniec roku obrachunkowego, chyba że powołujesz ważny powód (art. 869 § 2 KC).',
      'Wskaż ważny powód, jeżeli wypowiadasz udział bez zachowania terminów.',
      'Opisz, jak mają zostać rozliczone wkłady i majątek spółki po wystąpieniu (art. 871 KC).',
      SEND
    ],
    heading: 'WYPOWIEDZENIE UDZIAŁU W SPÓŁCE CYWILNEJ',
    intro: 'Na podstawie art. 869 Kodeksu cywilnego wypowiadam swój udział w spółce cywilnej wskazanej niżej.',
    sections: [
      { field: f('spolka', 'Spółka i umowa', 'Nazwa spółki, data i forma umowy, strony oraz czas trwania.'), heading: 'Spółka' },
      { field: f('udzial', 'Mój udział', 'Wkład wniesiony do spółki i udział w zyskach oraz stratach.'), heading: 'Udział' },
      { field: f('podstawa', 'Podstawa wypowiedzenia', 'Spółka na czas nieoznaczony albo ważny powód — wskaż właściwą podstawę.'), heading: 'Podstawa' },
      { field: f('termin', 'Termin wypowiedzenia', 'Koniec roku obrachunkowego albo data wynikająca z ważnego powodu.', 'text') },
      { field: f('rozliczenie', 'Rozliczenie', 'Wkłady, majątek spółki i zobowiązania do rozliczenia po wystąpieniu.'), heading: 'Rozliczenie' },
      { field: f('dowody', 'Dowody', 'Umowa spółki, dowód doręczenia wypowiedzenia i dokumenty wkładów — wskaż, co każdy dowód ma wykazać.'), heading: 'Dowody' }
    ],
    requests: ['przyjęcie wypowiedzenia i rozliczenie mojego udziału w spółce zgodnie z art. 871 KC'],
    note: 'Skutki wypowiedzenia dla dalszego istnienia spółki zależą od liczby pozostałych wspólników i treści umowy — sprawdź je przed wysłaniem.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  })
];
