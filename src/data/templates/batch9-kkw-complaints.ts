import type { LetterTemplate, TemplateField } from '../../lib/types';
import { buildTemplate } from '../template-helpers';
import { ORCHOWSKI_POLAND, PIECHOWICZ_POLAND, W_W_POLAND } from '../case-anchors';

/**
 * Partia 9 — ekosystem skarg, wniosków i próśb osób pozbawionych wolności.
 *
 * Punkt wyjścia: art. 6 KKW (wnioski, skargi, prośby; 7 dni; przesłanki
 * pozostawienia bez rozpoznania), art. 7 KKW (skarga do sądu), art. 33–34 KKW
 * (sędzia penitencjarny), art. 42 KKW (przedstawiciel), art. 102–103 KKW
 * (skargi krajowe i międzynarodowe), art. 105 KKW (korespondencja).
 *
 * Wzory są redakcyjne. Każda podstawa w `legalBasis` istnieje w korpusie.
 * Przepisy wykonawcze (m.in. rozporządzenie MS z 14.09.2022 r., Dz.U. 2022
 * poz. 1960) są przywoływane w treści jako wskazówka praktyczna, nie jako
 * cytat z korpusu.
 */

const BATCH = '2026-12-05-s9';
const KKW = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1307/text.pdf?type=T';
const KKW_LABEL = 'Kodeks karny wykonawczy — tekst jednolity Dz.U. 2026 poz. 1307 (API Sejmu)';
const KPK = 'https://api.sejm.gov.pl/eli/acts/DU/2026/490/text.pdf?type=T';
const KPK_LABEL = 'Kodeks postępowania karnego — tekst jednolity Dz.U. 2026 poz. 490 (API Sejmu)';
const KC = 'https://api.sejm.gov.pl/eli/acts/DU/2026/795/text.pdf?type=T';
const KC_LABEL = 'Kodeks cywilny — tekst jednolity Dz.U. 2026 poz. 795 (API Sejmu)';
const KON = 'https://api.sejm.gov.pl/eli/acts/DU/1997/483/text.pdf?type=U';
const KON_LABEL = 'Konstytucja RP — Dz.U. 1997 nr 78 poz. 483 (API Sejmu)';

const kkw = (article: string) => ({ actSlug: 'kkw', actShort: 'KKW', article });
const kpk = (article: string) => ({ actSlug: 'kpk', actShort: 'KPK', article });
const kc = (article: string) => ({ actSlug: 'kc', actShort: 'KC', article });
const kon = (article: string) => ({ actSlug: 'konstytucja', actShort: 'Konstytucja', article });

function f(id: string, label: string, hint: string, type: TemplateField['type'] = 'textarea'): TemplateField {
  return { id, label, hint, type, required: true };
}

const NO_FEE = 'Nie podajemy kwot ani opłat; sprawdź aktualne przepisy i pouczenie.';
const COPY = 'Zachowaj kopię pisma i potwierdzenie jego złożenia.';
const NO_SEND = 'ePapug niczego nie wysyła ani nie składa. Pismo złóż osobiście za potwierdzeniem albo listem poleconym.';

export const BATCH9_KKW_COMPLAINTS: LetterTemplate[] = [
  // ── Najczęstsze przedmioty skarg ────────────────────────────────────────
  buildTemplate({
    id: 'karne9-kkw-skarga-traktowanie',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Skarga na nieludzkie lub poniżające traktowanie w zakładzie karnym',
    description: 'Skarga do dyrektora na sposób traktowania przez funkcjonariusza lub pracownika. Podstawa: art. 4 i art. 6 § 2 KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('4'), kkw('6'), kkw('102')],
    authority: 'Dyrektor zakładu karnego lub aresztu śledczego; gdy skarga dotyczy jego bezpośredniej działalności — dyrektor okręgowy SW.',
    deadline: 'Skargę złóż w terminie 7 dni od zdarzenia (art. 6 § 4 KKW). Termin załatwienia sprawdź w przepisach wykonawczych.',
    risk: 'high',
    attachments: ['Opis zdarzenia z datą, godziną i miejscem', 'Dane świadków, jeżeli są', 'Dokumentacja medyczna lub zdjęcia obrażeń', 'Kopia wcześniejszych pism w tej sprawie'],
    checklist: [
      'Opisz jedno konkretne zdarzenie: kto, co, kiedy, gdzie i w czyjej obecności.',
      'Wskaż funkcjonariusza imieniem, nazwiskiem lub stopniem, jeżeli go znasz; nie zgaduj danych.',
      'Nie używaj wulgaryzmów ani gwary — art. 6 § 3 pkt 2 KKW pozwala pozostawić taką skargę bez rozpoznania.',
      'Nie powtarzaj skargi o tych samych faktach; nowa skarga wymaga nowej podstawy faktycznej (art. 6 § 3 pkt 1 KKW).',
      'Żądaj pisemnego zawiadomienia o sposobie załatwienia i pouczenia o środkach zaskarżenia.',
      'W zagrożeniu życia lub zdrowia zgłoś się natychmiast do służby medycznej; w bezpośrednim zagrożeniu dzwoń pod 112.',
      COPY,
      NO_SEND
    ],
    heading: 'SKARGA NA NIELUDZKIE LUB PONIŻAJĄCE TRAKTOWANIE',
    intro: 'Na podstawie art. 4 § 1 i art. 6 § 2 Kodeksu karnego wykonawczego wnoszę skargę na sposób traktowania mnie w zakładzie karnym.',
    sections: [
      { field: f('zdarzenie', 'Zdarzenie', 'Data, godzina, miejsce i dokładny przebieg. Bez ocen i epitetów.', 'textarea'), heading: 'Zdarzenie' },
      { field: f('funkcjonariusz', 'Osoba', 'Imię i nazwisko, stopień lub inne oznaczenie funkcjonariusza, jeżeli znane.', 'textarea'), heading: 'Osoba' },
      { field: f('swiadkowie', 'Świadkowie', 'Inne osoby obecne przy zdarzeniu; numer celi lub oddziału.', 'textarea'), heading: 'Świadkowie' },
      { field: f('dokumentacja', 'Dokumentacja', 'Co dołączasz: notatki, zdjęcia, dokumentacja medyczna, wcześniejsze pisma.', 'textarea'), heading: 'Dokumentacja' }
    ],
    requests: ['zbadanie zdarzenia i ustalenie jego przebiegu', 'pisemne zawiadomienie o sposobie załatwienia skargi', 'podjęcie działań zapobiegawczych wobec osób odpowiedzialnych'],
    note: 'To skarga o wysokim ryzyku. Opisuj fakty, nie oceny prawne. Jeśli obawiasz się odwetu, rozważ skargę przez przedstawiciela (art. 42 KKW) lub bezpośrednio do sędziego penitencjarnego. ' + NO_FEE,
    caseAnchors: [PIECHOWICZ_POLAND]
  }),
  buildTemplate({
    id: 'karne9-kkw-skarga-warunki-bytowe',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Skarga na warunki bytowe w celi mieszkalnej',
    description: 'Skarga na metraż, wentylację, temperaturę, higienę lub wyposażenie celi. Podstawa: art. 102 pkt 1 i art. 110 KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('102'), kkw('110'), kkw('6')],
    authority: 'Dyrektor zakładu karnego lub aresztu śledczego.',
    deadline: 'Skargę złóż w terminie 7 dni od powzięcia informacji o zdarzeniu (art. 6 § 4 KKW); termin załatwienia sprawdź w przepisach wykonawczych.',
    risk: 'elevated',
    attachments: ['Opis celi i jej wyposażenia', 'Liczba osadzonych i powierzchnia, jeżeli znana', 'Zdjęcia lub szkic, jeżeli możliwe', 'Kopia wcześniejszych zgłoszeń'],
    checklist: [
      'Wskaż numer celi, oddział i daty, w których warunki były nieprawidłowe.',
      'Opisz konkretnie: metraż, liczba osób, wentylacja, temperatura, wilgoć, sanitariat, oświetlenie.',
      'Nie żądaj kwot ani odszkodowania w tej skardze — to odrębna droga cywilna.',
      'Poproś o kontrolę warunków i pisemne zawiadomienie o sposobie załatwienia.',
      'Pamiętaj, że art. 110 § 2 KKW określa minimum 3 m² na osobę, a § 2a dopuszcza wyjątki na czas do 90 dni.',
      COPY,
      NO_SEND
    ],
    heading: 'SKARGA NA WARUNKI BYTOWE W CELI MIESZKALNEJ',
    intro: 'Na podstawie art. 102 pkt 1 i art. 110 Kodeksu karnego wykonawczego wnoszę skargę na warunki bytowe w celi mieszkalnej.',
    sections: [
      { field: f('cela', 'Cela i oddział', 'Numer celi, oddział, typ zakładu.', 'text'), heading: 'Miejsce' },
      { field: f('problem', 'Nieprawidłowości', 'Metraż, liczba osób, wentylacja, temperatura, higiena, wyposażenie.', 'textarea'), heading: 'Warunki' },
      { field: f('skutki', 'Skutki', 'Wpływ na zdrowie, sen, higienę lub bezpieczeństwo.', 'textarea'), heading: 'Skutki' },
      { field: f('zadanie', 'Oczekiwanie', 'Kontrola, usunięcie usterki, zmiana rozmieszczenia.', 'textarea'), heading: 'Oczekiwanie' }
    ],
    requests: ['przeprowadzenie kontroli warunków w celi', 'usunięcie stwierdzonych nieprawidłowości', 'pisemne zawiadomienie o sposobie załatwienia skargi'],
    note: 'Skarga na warunki bytowe nie jest pozwem o odszkodowanie. Nie powtarzaj tych samych zarzutów bez nowych faktów — art. 6 § 3 pkt 1 KKW. ' + NO_FEE,
    caseAnchors: [ORCHOWSKI_POLAND]
  }),
  buildTemplate({
    id: 'karne9-kkw-skarga-opieka-zdrowotna',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Skarga na odmowę lub opóźnienie świadczenia zdrowotnego',
    description: 'Skarga na brak badania, leku, konsultacji lub opóźnienie leczenia. Podstawa: art. 115 i art. 102 pkt 1 KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('115'), kkw('102'), kkw('6')],
    authority: 'Dyrektor ZK/AS, kierownik ambulatorium lub lekarz; skargę można skierować także do sędziego penitencjarnego.',
    deadline: 'Skargę złóż w terminie 7 dni od odmowy lub powzięcia informacji o opóźnieniu (art. 6 § 4 KKW). W zagrożeniu życia nie czekaj — zgłoś się do służby medycznej.',
    risk: 'high',
    attachments: ['Opis objawów i daty zgłoszeń', 'Dokumentacja medyczna i lista leków', 'Kopie próśb o badanie lub konsultację', 'Nazwy placówek i lekarzy, jeżeli znane'],
    checklist: [
      'Wypisz chronologicznie: data zgłoszenia, do kogo, jaka odpowiedź, jaki skutek.',
      'Wskaż, czego odmówiono: badania, leku, konsultacji specjalisty, hospitalizacji.',
      'Dołącz dokumentację medyczną; nie opisuj wyłącznie własnej diagnozy.',
      'Nie żądaj wyboru konkretnego lekarza — art. 115 § 1a KKW ogranicza wybór świadczeniodawcy.',
      'Żądaj pisemnego zawiadomienia o sposobie załatwienia i rozważ skargę do sędziego penitencjarnego.',
      COPY,
      NO_SEND
    ],
    heading: 'SKARGA NA ODMOWĘ LUB OPÓŹNIENIE ŚWIADCZENIA ZDROWOTNEGO',
    intro: 'Na podstawie art. 115 i art. 102 pkt 1 Kodeksu karnego wykonawczego wnoszę skargę na odmowę lub opóźnienie świadczenia zdrowotnego.',
    sections: [
      { field: f('problem', 'Problem zdrowotny', 'Objawy, czas trwania, wpływ na funkcjonowanie.', 'textarea'), heading: 'Problem' },
      { field: f('zgloszenia', 'Zgłoszenia', 'Kiedy i do kogo zgłaszałeś problem; jakie były odpowiedzi.', 'textarea'), heading: 'Zgłoszenia' },
      { field: f('dokumentacja', 'Dokumentacja', 'Zaświadczenia, wyniki, lista leków, kopia książeczki zdrowia.', 'textarea'), heading: 'Dokumentacja' },
      { field: f('zadanie', 'Oczekiwanie', 'Badanie, lek, konsultacja, hospitalizacja, kontrola decyzji.', 'textarea'), heading: 'Oczekiwanie' }
    ],
    requests: ['zbadanie sposobu udzielenia świadczenia zdrowotnego', 'zapewnienie niezbędnej diagnostyki lub leczenia', 'pisemne zawiadomienie o sposobie załatwienia skargi'],
    note: 'To skarga o wysokim ryzyku. Art. 115 KKW zapewnia bezpłatne świadczenia, leki i artykuły sanitarne, ale nie daje prawa wyboru dowolnego lekarza. W nagłym zagrożeniu życia działaj natychmiast. ' + NO_FEE,
    caseAnchors: [W_W_POLAND]
  }),

  // ── Procedura: termin, bez rozpoznania, uzasadnienie, sposób załatwienia ──
  buildTemplate({
    id: 'karne9-kkw-skarga-po-terminie',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Skarga po terminie 7 dni z wyjaśnieniem przyczyn opóźnienia',
    description: 'Skarga złożona po terminie z art. 6 § 4 KKW, z wnioskiem o rozpoznanie z powodu przyczyn niezależnych. Podstawa: art. 6 § 4 KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('6')],
    authority: 'Organ, do którego kierowana jest skarga — dyrektor ZK/AS lub inny organ wykonujący orzeczenie.',
    deadline: 'Termin podstawowy: 7 dni od dowiedzenia się o zdarzeniu (art. 6 § 4 KKW). Ten wzór wyjaśnia, dlaczego termin został przekroczony.',
    risk: 'elevated',
    attachments: ['Opis zdarzenia', 'Dowód przyczyny opóźnienia', 'Kopia wcześniejszej korespondencji', 'Kopia skargi dla siebie'],
    checklist: [
      'Wskaż dokładną datę, w której dowiedziałeś się o zdarzeniu, i datę złożenia skargi.',
      'Opisz realną przyczynę opóźnienia: choroba, przeniesienie, brak dostępu do dokumentów, zdarzenie losowe.',
      'Dołącz dowód: dokumentację medyczną, decyzję o przeniesieniu, potwierdzenie braku dostępu.',
      'Nie zmieniaj dat ani nie twierdź, że dowiedziałeś się później, niż było w rzeczywistości.',
      'Wyraźnie poproś o rozpoznanie skargi mimo przekroczenia terminu.',
      COPY,
      NO_SEND
    ],
    heading: 'SKARGA Z WNIOSKIEM O ROZPOZNANIE MIMO PRZEKROCZENIA TERMINU',
    intro: 'Na podstawie art. 6 § 4 Kodeksu karnego wykonawczego wnoszę o rozpoznanie skargi mimo przekroczenia terminu, ponieważ opóźnienie nastąpiło z przyczyn ode mnie niezależnych.',
    sections: [
      { field: f('zdarzenie', 'Zdarzenie', 'Co jest podstawą skargi; data i opis.', 'textarea'), heading: 'Zdarzenie' },
      { field: f('dataWiedzy', 'Data powzięcia wiedzy', 'Kiedy i w jakich okolicznościach dowiedziałeś się o zdarzeniu.', 'text'), heading: 'Termin' },
      { field: f('przyczyna', 'Przyczyna opóźnienia', 'Konkretna przeszkoda, która uniemożliwiła złożenie w terminie.', 'textarea'), heading: 'Przyczyna' },
      { field: f('dowody', 'Dowody', 'Dokumenty potwierdzające przyczynę opóźnienia.', 'textarea'), heading: 'Dowody' }
    ],
    requests: ['rozpoznanie skargi mimo przekroczenia terminu', 'uznanie, że opóźnienie nastąpiło z przyczyn niezależnych', 'pisemne zawiadomienie o sposobie załatwienia'],
    note: 'Art. 6 § 4 KKW pozwala pozostawić spóźnioną skargę bez rozpoznania, chyba że opóźnienie było niezależne od skazanego. Wyjaśnienie musi być prawdziwe i poparte dowodem. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne9-kkw-skarga-bez-rozpoznania',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Skarga na pozostawienie wniosku, skargi lub prośby bez rozpoznania',
    description: 'Skarga do sądu penitencjarnego na decyzję opartą na art. 6 § 3 KKW. Podstawa: art. 6 § 3 i art. 7 KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('6'), kkw('7')],
    authority: 'Sąd penitencjarny właściwy dla miejsca pobytu; skargę wnosi się do organu, który wydał decyzję (art. 7 § 3 KKW).',
    deadline: '7 dni od ogłoszenia lub doręczenia decyzji (art. 7 § 3 KKW). Decyzja powinna zawierać uzasadnienie i pouczenie.',
    risk: 'high',
    attachments: ['Kopia decyzji o pozostawieniu bez rozpoznania', 'Kopia pierwotnego wniosku, skargi lub prośby', 'Dowody, że podstawy faktyczne są inne lub uzasadnienie wystarczające', 'Kopia skargi dla siebie'],
    checklist: [
      'Wskaż, którą przesłankę z art. 6 § 3 KKW organ zastosował: te same fakty, wulgaryzmy, brak uzasadnienia czy oczywista bezzasadność.',
      'Podważ konkretnie tę przesłankę: inne fakty, brak wulgaryzmów, wystarczające uzasadnienie i dokumenty.',
      'Dołącz decyzję z pouczeniem; jeśli jej nie ma, najpierw zażądaj pisemnego rozstrzygnięcia i pouczenia.',
      'Skargę złóż do organu, który wydał decyzję, w terminie 7 dni — organ przekazuje ją do sądu, jeśli jej nie uwzględni.',
      'Nie powtarzaj całej pierwotnej skargi; skarga dotyczy wadliwości decyzji o pozostawieniu bez rozpoznania.',
      COPY,
      NO_SEND
    ],
    heading: 'SKARGA NA DECYZJĘ O POZOSTAWIENIU BEZ ROZPOZNANIA',
    intro: 'Na podstawie art. 6 § 3 w związku z art. 7 Kodeksu karnego wykonawczego zaskarżam decyzję o pozostawieniu mojego wniosku, skargi lub prośby bez rozpoznania.',
    sections: [
      { field: f('decyzja', 'Zaskarżona decyzja', 'Data, znak sprawy, organ i treść rozstrzygnięcia.', 'textarea'), heading: 'Decyzja' },
      { field: f('podstawa', 'Zastosowana przesłanka', 'Który punkt art. 6 § 3 KKW organ wskazał.', 'text'), heading: 'Podstawa' },
      { field: f('zarzuty', 'Zarzuty', 'Dlaczego przesłanka nie zachodzi; konkretne fakty i dowody.', 'textarea'), heading: 'Zarzuty' },
      { field: f('zadanie', 'Żądanie', 'Uchylenie decyzji i rozpoznanie sprawy.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['uchylenie decyzji o pozostawieniu bez rozpoznania', 'rozpoznanie pierwotnego wniosku, skargi lub prośby', 'przekazanie sprawy do sądu, jeżeli organ nie przychyli się do skargi'],
    note: 'Art. 7 § 3 KKW wymaga, aby decyzja była ogłoszona lub doręczona z uzasadnieniem i pouczeniem. Na postanowienie sądu nie przysługuje zażalenie (art. 7 § 5 KKW). ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne9-kkw-wniosek-o-uzasadnienie',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o pisemne uzasadnienie decyzji i pouczenie o zaskarżeniu',
    description: 'Wniosek o doręczenie decyzji z uzasadnieniem i pouczeniem. Podstawa: art. 7 § 3 i art. 6 § 2 KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('7'), kkw('6')],
    authority: 'Organ, który wydał decyzję — dyrektor ZK/AS, komisja penitencjarna lub inny organ wykonujący orzeczenie.',
    deadline: 'Złóż natychmiast; termin skargi do sądu wynosi 7 dni od ogłoszenia lub doręczenia decyzji (art. 7 § 3 KKW).',
    risk: 'elevated',
    attachments: ['Kopia decyzji lub odpowiedzi', 'Kopia pisma, którego decyzja dotyczy', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wskaż dokładną datę i znak sprawy decyzji albo odpowiedzi, której brakuje uzasadnienia.',
      'Poproś o doręczenie decyzji z uzasadnieniem i pouczeniem o prawie, terminie i sposobie wniesienia skargi.',
      'Jeżeli otrzymałeś pismo bez pouczenia, zaznacz, że uniemożliwia ono skuteczne zaskarżenie.',
      'Nie licz terminu skargi od daty ustnej odpowiedzi; żądaj pisemnego doręczenia.',
      'Zachowaj kopię wniosku i potwierdzenie złożenia.',
      COPY,
      NO_SEND
    ],
    heading: 'WNIOSEK O PISEMNE UZASADNIENIE DECYZJI I POUCZENIE',
    intro: 'Na podstawie art. 7 § 3 w związku z art. 6 § 2 Kodeksu karnego wykonawczego wnoszę o doręczenie decyzji wraz z uzasadnieniem i pouczeniem o środkach zaskarżenia.',
    sections: [
      { field: f('decyzja', 'Decyzja lub odpowiedź', 'Data, znak sprawy i organ, który jej udzielił.', 'textarea'), heading: 'Decyzja' },
      { field: f('brak', 'Czego brakuje', 'Uzasadnienia, pouczenia, pisemnej formy albo doręczenia.', 'textarea'), heading: 'Braki' },
      { field: f('skutek', 'Skutek dla obrony', 'Dlaczego brak uzasadnienia lub pouczenia utrudnia zaskarżenie.', 'textarea'), heading: 'Skutek' },
      { field: f('zadanie', 'Żądanie', 'Doręczenie pełnej decyzji z uzasadnieniem i pouczeniem.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['doręczenie decyzji z uzasadnieniem', 'pouczenie o prawie, terminie i sposobie wniesienia skargi', 'wskazanie organu właściwego do rozpatrzenia skargi'],
    note: 'Art. 7 § 3 KKW wymaga uzasadnienia i pouczenia przy decyzji podlegającej skardze do sądu. RPO wielokrotnie wskazywał, że odpowiedzi na prośby i wnioski bywają pozbawione uzasadnienia. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne9-kkw-skarga-na-zalatwienie',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Skarga na sposób załatwienia wcześniejszej skargi lub prośby',
    description: 'Skarga na brak uzasadnienia, pominięcie dowodów lub nieprawidłowe załatwienie wcześniejszego pisma. Podstawa: art. 6 § 2 KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('6'), kkw('102')],
    authority: 'Dyrektor okręgowy SW lub Dyrektor Generalny SW, jeżeli skarga dotyczy załatwienia przez dyrektora ZK/AS; sprawdź właściwość.',
    deadline: 'Skargę złóż w terminie 7 dni od dowiedzenia się o sposobie załatwienia (art. 6 § 4 KKW); termin rozpatrzenia sprawdź w przepisach wykonawczych.',
    risk: 'elevated',
    attachments: ['Kopia pierwotnej skargi lub prośby', 'Kopia odpowiedzi organu', 'Dowody pominięte w postępowaniu', 'Kopia nowej skargi dla siebie'],
    checklist: [
      'Nie powtarzaj pierwotnej skargi — wskaż wadę w sposobie jej załatwienia.',
      'Opisz, czego nie wyjaśniono, jakie dowody pominięto i dlaczego odpowiedź jest niepełna.',
      'Wskaż, czy otrzymałeś pisemne zawiadomienie o sposobie załatwienia i pouczenie.',
      'Nowa skarga musi opierać się na innej podstawie faktycznej niż pierwotna (art. 6 § 3 pkt 1 KKW).',
      'Adresuj skargę do organu nadrzędnego, jeżeli pierwotną rozpatrzył dyrektor jednostki.',
      COPY,
      NO_SEND
    ],
    heading: 'SKARGA NA SPOSÓB ZAŁATWIENIA SKARGI LUB PROŚBY',
    intro: 'Na podstawie art. 6 § 2 Kodeksu karnego wykonawczego wnoszę skargę na sposób załatwienia mojej wcześniejszej skargi lub prośby.',
    sections: [
      { field: f('pierwotna', 'Pierwotne pismo', 'Data, znak sprawy i przedmiot wcześniejszej skargi lub prośby.', 'textarea'), heading: 'Pierwotne pismo' },
      { field: f('odpowiedz', 'Odpowiedź', 'Data i treść odpowiedzi organu; czego w niej brakuje.', 'textarea'), heading: 'Odpowiedź' },
      { field: f('zarzuty', 'Zarzuty', 'Pominięte dowody, brak uzasadnienia, błędne ustalenia, brak pouczenia.', 'textarea'), heading: 'Zarzuty' },
      { field: f('zadanie', 'Żądanie', 'Ponowne zbadanie sprawy i pisemne ustosunkowanie się do zarzutów.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['zbadanie sposobu załatwienia pierwotnej sprawy', 'ustosunkowanie się do pominiętych dowodów i zarzutów', 'pisemne zawiadomienie o sposobie załatwienia nowej skargi'],
    note: 'Skarga na załatwienie skargi nie może być zwykłym powtórzeniem tej samej treści. Wskaż nową wadę proceduralną i nowe dowody. ' + NO_FEE
  }),

  // ── Inne drogi: sędzia penitencjarny, przedstawiciel, organy międzynarodowe ──
  buildTemplate({
    id: 'karne9-kkw-sedzia-penitencjarny',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek do sędziego penitencjarnego o zbadanie sprawy',
    description: 'Wniosek o zbadanie skargi, prośby lub decyzji przez sędziego penitencjarnego. Podstawa: art. 33 § 2 i art. 34 KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('33'), kkw('34'), kkw('102')],
    authority: 'Sędzia penitencjarny sądu okręgowego właściwego dla miejsca pobytu.',
    deadline: 'Brak ustawowego terminu na złożenie wniosku; złóż go niezwłocznie, zwłaszcza przed planowaną wizytacją jednostki.',
    risk: 'elevated',
    attachments: ['Opis sprawy i dotychczasowych pism', 'Kopie skarg i odpowiedzi', 'Dokumenty potwierdzające zarzuty', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wskaż, czego dotyczy sprawa: warunków, decyzji, traktowania, opieki zdrowotnej.',
      'Dołącz wcześniejsze skargi i odpowiedzi — sędzia bada także sposób ich załatwienia.',
      'Poproś o rozmowę w nieobecności innych osób (art. 33 § 2 KKW).',
      'Pamiętaj, że sędzia penitencjarny może uchylić decyzję sprzeczną z prawem (art. 34 § 1 KKW).',
      'To odrębna droga od skargi do sądu penitencjarnego z art. 7 KKW — wskaż, której używasz.',
      COPY,
      NO_SEND
    ],
    heading: 'WNIOSEK DO SĘDZIEGO PENITENCJARNEGO O ZBADANIE SPRAWY',
    intro: 'Na podstawie art. 33 § 2 i art. 34 Kodeksu karnego wykonawczego wnoszę o zbadanie mojej sprawy przez sędziego penitencjarnego.',
    sections: [
      { field: f('sprawa', 'Sprawa', 'Czego dotyczy problem i jakie decyzje lub zdarzenia go wywołały.', 'textarea'), heading: 'Sprawa' },
      { field: f('dotychczasowe', 'Dotychczasowe pisma', 'Skargi, wnioski, odpowiedzi i ich daty.', 'textarea'), heading: 'Dotychczasowe pisma' },
      { field: f('oczekiwanie', 'Oczekiwanie', 'Kontrola, rozmowa, uchylenie decyzji, zbadanie warunków.', 'textarea'), heading: 'Oczekiwanie' },
      { field: f('dokumenty', 'Dokumenty', 'Co dołączasz i gdzie znajdują się oryginały.', 'textarea'), heading: 'Dokumenty' }
    ],
    requests: ['zbadanie sprawy w ramach nadzoru penitencjarnego', 'rozmowa z sędzią w nieobecności innych osób', 'uchylenie decyzji sprzecznej z prawem, jeżeli zostanie stwierdzona'],
    note: 'Sędzia penitencjarny działa w ramach nadzoru, a nie jako sąd cywilny czy odwoławczy od każdej decyzji. Nie zapewnia załatwienia sprawy po Twojej myśli. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne9-kkw-przedstawiciel',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Oświadczenie o ustanowieniu przedstawiciela (osoby godnej zaufania)',
    description: 'Pisemne ustanowienie przedstawiciela do składania wniosków, skarg i próśb. Podstawa: art. 42 KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('42'), kkw('102')],
    authority: 'Dyrektor zakładu karnego lub aresztu śledczego — do przyjęcia oświadczenia; przedstawiciel działa wobec właściwych organów.',
    deadline: 'Brak terminu ustawowego; złóż oświadczenie przed planowanymi pismami lub wizytacją.',
    risk: 'standard',
    attachments: ['Zgoda przedstawiciela na piśmie', 'Dane kontaktowe przedstawiciela', 'Kopia oświadczenia dla siebie'],
    checklist: [
      'Wskaż imię, nazwisko i dane kontaktowe osoby godnej zaufania.',
      'Określ zakres: wnioski, skargi, prośby, kontakt z organizacjami lub RPO.',
      'Dołącz pisemną zgodę przedstawiciela — bez niej oświadczenie jest niepełne.',
      'Pamiętaj, że przedstawiciel działa wyłącznie w Twoim interesie (art. 42 § 2 KKW).',
      'Przedstawiciel nie musi być adwokatem; do czynności procesowych przed sądem potrzebne jest odrębne dopuszczenie (art. 42 § 3 KKW).',
      COPY,
      NO_SEND
    ],
    heading: 'OŚWIADCZENIE O USTANOWIENIU PRZEDSTAWICIELA',
    intro: 'Na podstawie art. 42 § 1 Kodeksu karnego wykonawczego ustanawiam przedstawiciela (osobę godną zaufania) do składania w moim imieniu wniosków, skarg i próśb.',
    sections: [
      { field: f('przedstawiciel', 'Przedstawiciel', 'Imię i nazwisko, adres, telefon, e-mail.', 'textarea'), heading: 'Przedstawiciel' },
      { field: f('zakres', 'Zakres umocowania', 'Jakie pisma i wobec jakich organów może składać.', 'textarea'), heading: 'Zakres' },
      { field: f('zgoda', 'Zgoda przedstawiciela', 'Data i forma zgody; załącz kopię.', 'textarea'), heading: 'Zgoda' },
      { field: f('organizacja', 'Organizacja', 'Nazwa organizacji, jeżeli przedstawiciel działa w jej ramach.', 'text'), heading: 'Organizacja' }
    ],
    requests: ['przyjęcie oświadczenia do akt', 'uwzględnienie przedstawiciela w korespondencji i kontaktach', 'potwierdzenie przyjęcia oświadczenia'],
    note: 'Ustanowienie przedstawiciela nie zastępuje obrońcy ani pełnomocnika w postępowaniu sądowym. Sprawdź zakres umocowania i nie przekazuj danych, których nie chcesz ujawniać. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne9-kkw-korespondencja-obronca',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Skarga na kontrolę lub zatrzymanie korespondencji z obrońcą',
    description: 'Skarga na naruszenie poufności korespondencji z obrońcą, pełnomocnikiem lub przedstawicielem. Podstawa: art. 8 § 3 i art. 105 KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('8'), kkw('105'), kkw('102')],
    authority: 'Dyrektor zakładu karnego lub aresztu śledczego; decyzję można zaskarżyć do sądu penitencjarnego (art. 7 KKW).',
    deadline: 'Skargę złóż w terminie 7 dni od dowiedzenia się o kontroli lub zatrzymaniu (art. 6 § 4 KKW); na decyzję dyrektora — 7 dni (art. 7 § 3 KKW).',
    risk: 'high',
    attachments: ['Koperta lub pismo ze śladami otwarcia', 'Kopia korespondencji', 'Dane obrońcy, pełnomocnika lub przedstawiciela', 'Kopia wcześniejszych skarg i odpowiedzi'],
    checklist: [
      'Wskaż, kto prowadził korespondencję: obrońca, pełnomocnik będący adwokatem lub radcą prawnym albo przedstawiciel z art. 8 § 3 KKW.',
      'Korespondencja z obrońcą jest objęta gwarancją poufności z art. 8 § 3 KKW; kontrola może naruszać to prawo.',
      'Opisz, kiedy i w jaki sposób doszło do otwarcia, zatrzymania lub kontroli; zachowaj kopertę i kopię pisma.',
      'Nie wysyłaj oryginałów dokumentów; załącz kopie i wskaż, gdzie są oryginały.',
      'Żądaj pisemnej decyzji i pouczenia; decyzję dyrektora można zaskarżyć do sądu penitencjarnego.',
      COPY,
      NO_SEND
    ],
    heading: 'SKARGA NA KONTROLĘ LUB ZATRZYMANIE KORESPONDENCJI Z OBROŃCĄ',
    intro: 'Na podstawie art. 8 § 3 i art. 105 Kodeksu karnego wykonawczego wnoszę skargę na kontrolę lub zatrzymanie korespondencji z obrońcą, pełnomocnikiem lub przedstawicielem.',
    sections: [
      { field: f('korespondencja', 'Korespondencja', 'Kto ją prowadził, jaką rolę pełni i czego dotyczyła.', 'textarea'), heading: 'Korespondencja' },
      { field: f('kontrola', 'Kontrola lub zatrzymanie', 'Data, miejsce i sposób naruszenia poufności.', 'textarea'), heading: 'Kontrola' },
      { field: f('dowody', 'Dowody', 'Koperta, kopia pisma, notatki, dane świadków.', 'textarea'), heading: 'Dowody' },
      { field: f('zadanie', 'Żądanie', 'Ustalenie naruszenia, zaprzestanie kontroli, wydanie decyzji.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['ustalenie, czy korespondencja podlegała kontroli', 'zaprzestanie kontroli korespondencji objętej gwarancją poufności', 'pisemne zawiadomienie o sposobie załatwienia skargi'],
    note: 'Art. 8 § 3 KKW zapewnia porozumiewanie się z obrońcą bez obecności innych osób, a art. 105 § 4 pkt 3 KKW wyłącza spod kontroli rozmowy z tymi osobami. Zakres ochrony korespondencji sprawdź w orzecznictwie; to sprawa wysokiego ryzyka. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne9-kkw-skarga-miedzynarodowa',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Skarga do organu międzynarodowego ochrony praw człowieka',
    description: 'Pismo do organu powołanego na podstawie umowy międzynarodowej, np. Europejskiego Trybunału Praw Człowieka. Podstawa: art. 103 i art. 102 pkt 11 KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('103'), kkw('102')],
    authority: 'Organ międzynarodowy właściwy dla danej umowy — np. Europejski Trybunał Praw Człowieka; sprawdź właściwość i wymogi formalne.',
    deadline: 'Terminy i wymogi wynikają z umowy międzynarodowej i regulaminu organu — sprawdź aktualne zasady; KKW nie określa terminu.',
    risk: 'high',
    attachments: ['Opis stanu faktycznego', 'Kopie wszystkich krajowych skarg i odpowiedzi', 'Dowody naruszenia', 'Kopia pisma dla siebie'],
    checklist: [
      'Sprawdź, czy wyczerpałeś skuteczne środki krajowe — to zwykle warunek dopuszczalności.',
      'Wskaż, jakie prawa z umowy międzynarodowej zostały naruszone i w jaki sposób.',
      'Dołącz kopie skarg do organów krajowych i odpowiedzi; wskaż daty.',
      'Nie wysyłaj oryginałów dokumentów; zachowaj komplet kopii.',
      'Skarga międzynarodowa nie zawiesza wykonania kary i nie zastępuje skargi krajowej.',
      'Skorzystaj z pomocy prawnika lub organizacji pozarządowej — wymogi formalne są rygorystyczne.',
      COPY,
      NO_SEND
    ],
    heading: 'SKARGA DO ORGANU MIĘDZYNARODOWEGO OCHRONY PRAW CZŁOWIEKA',
    intro: 'Na podstawie art. 103 i art. 102 pkt 11 Kodeksu karnego wykonawczego kieruję skargę do organu powołanego na podstawie ratyfikowanej umowy międzynarodowej dotyczącej ochrony praw człowieka.',
    sections: [
      { field: f('sprawa', 'Stan faktyczny', 'Chronologiczny opis zdarzeń i decyzji.', 'textarea'), heading: 'Stan faktyczny' },
      { field: f('krajowe', 'Środki krajowe', 'Jakie skargi złożyłeś, do kogo i jakie otrzymałeś odpowiedzi.', 'textarea'), heading: 'Środki krajowe' },
      { field: f('naruszenie', 'Naruszenie', 'Które prawa i dlaczego zostały naruszone.', 'textarea'), heading: 'Naruszenie' },
      { field: f('dokumenty', 'Dokumenty', 'Spis załączników i ich daty.', 'textarea'), heading: 'Dokumenty' }
    ],
    requests: ['przyjęcie skargi do rozpatrzenia', 'zbadanie zgodności działań z umową międzynarodową', 'poinformowanie o dalszym trybie'],
    note: 'To skarga o wysokim ryzyku. Wymogi dopuszczalności, terminy i skutki różnią się między organami; bez pomocy prawnika łatwo ją odrzucić. ePapug nie ocenia szans. ' + NO_FEE
  }),

  // ── Dokumentowanie i egzekwowanie pism ──────────────────────────────────
  buildTemplate({
    id: 'karne9-kkw-potwierdzenie-zlozenia',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o potwierdzenie przyjęcia pisma i wpisanie do ewidencji',
    description: 'Wniosek o potwierdzenie złożenia skargi, wniosku lub prośby. Podstawa: art. 6 § 2 i art. 102 pkt 10 KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('6'), kkw('102')],
    authority: 'Dyrektor zakładu karnego lub aresztu śledczego; kancelaria jednostki.',
    deadline: 'Brak terminu ustawowego; złóż równocześnie z pismem, którego dotyczy potwierdzenie.',
    risk: 'standard',
    attachments: ['Kopia pisma, którego dotyczy potwierdzenie', 'Kopia wniosku dla siebie'],
    checklist: [
      'Złóż pismo w dwóch egzemplarzach i poproś o datę, podpis i pieczęć na Twojej kopii.',
      'Jeśli nie chcesz składać osobiście, złóż ustnie do protokołu — protokół podpisują obie strony.',
      'Wskaż numer i datę pisma, którego dotyczy potwierdzenie.',
      'Zapisz, kto przyjął pismo i w jakich okolicznościach; przy odmowie wskaż świadków.',
      'Prowadź własny rejestr pism: data, adresat, przedmiot, numer, odpowiedź.',
      COPY,
      NO_SEND
    ],
    heading: 'WNIOSEK O POTWIERDZENIE PRZYJĘCIA PISMA',
    intro: 'Na podstawie art. 6 § 2 i art. 102 pkt 10 Kodeksu karnego wykonawczego wnoszę o potwierdzenie przyjęcia pisma i wpisanie go do ewidencji.',
    sections: [
      { field: f('pismo', 'Pismo', 'Rodzaj, data i przedmiot pisma.', 'textarea'), heading: 'Pismo' },
      { field: f('dataZlozenia', 'Data złożenia', 'Data i godzina złożenia oraz miejsce.', 'text'), heading: 'Data' },
      { field: f('sposob', 'Sposób złożenia', 'Osobiście, do protokołu, przez wychowawcę, listem poleconym.', 'text'), heading: 'Sposób' },
      { field: f('zadanie', 'Oczekiwanie', 'Potwierdzenie na kopii, wpis do ewidencji, wskazanie numeru sprawy.', 'textarea'), heading: 'Oczekiwanie' }
    ],
    requests: ['potwierdzenie przyjęcia pisma na kopii', 'wpisanie pisma do ewidencji i wskazanie numeru sprawy', 'pisemne potwierdzenie daty wpływu'],
    note: 'Potwierdzenie przyjęcia jest kluczowe, gdy później trzeba wykazać, że pismo zostało złożone. Przepisy wykonawcze przewidują ewidencję wniosków, skarg i próśb — sprawdź zakres i tryb. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne9-kkw-skarga-komisja',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Skarga na decyzję komisji penitencjarnej',
    description: 'Skarga do sądu penitencjarnego na decyzję komisji penitencjarnej. Podstawa: art. 7 i art. 76 KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('7'), kkw('76')],
    authority: 'Sąd penitencjarny; skargę wnosi się do organu, który wydał decyzję (art. 7 § 3 KKW).',
    deadline: '7 dni od ogłoszenia lub doręczenia decyzji (art. 7 § 3 KKW). Decyzja powinna zawierać uzasadnienie i pouczenie.',
    risk: 'high',
    attachments: ['Kopia decyzji komisji', 'Uzasadnienie i dokumenty, które komisja pomineła', 'Kopia skargi dla siebie'],
    checklist: [
      'Wskaż decyzję, jej datę i znak; dołącz kopię z uzasadnieniem i pouczeniem.',
      'Podważ legalność lub prawidłowość decyzji, a nie tylko brak zgody na jej treść.',
      'Wskaż, jakie fakty lub dokumenty komisja pominęła albo oceniła błędnie.',
      'Skargę złóż w terminie 7 dni do organu, który wydał decyzję; organ przekazuje ją do sądu, jeśli jej nie uwzględni.',
      'Na postanowienie sądu nie przysługuje zażalenie (art. 7 § 5 KKW).',
      COPY,
      NO_SEND
    ],
    heading: 'SKARGA NA DECYZJĘ KOMISJI PENITENCJARNEJ',
    intro: 'Na podstawie art. 7 w związku z art. 76 Kodeksu karnego wykonawczego zaskarżam decyzję komisji penitencjarnej.',
    sections: [
      { field: f('decyzja', 'Zaskarżona decyzja', 'Data, znak, treść i organ.', 'textarea'), heading: 'Decyzja' },
      { field: f('uzasadnienie', 'Uzasadnienie decyzji', 'Jak komisja uzasadniła rozstrzygnięcie; czego brakuje.', 'textarea'), heading: 'Uzasadnienie' },
      { field: f('zarzuty', 'Zarzuty', 'Naruszenie prawa, błąd w ustaleniach, pominięte dowody.', 'textarea'), heading: 'Zarzuty' },
      { field: f('zadanie', 'Żądanie', 'Uchylenie albo zmiana decyzji.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['uchylenie zaskarżonej decyzji', 'ewentualnie zmianę decyzji', 'przekazanie skargi do sądu penitencjarnego'],
    note: 'Skarga do sądu nie jest apelacją od wyroku. Sąd bada zgodność decyzji z prawem; nie każde niezadowolenie jest podstawą skargi. ' + NO_FEE
  }),

  // ── Poza KKW: zawiadomienie o przestępstwie, powództwo cywilne, RPO ──────
  buildTemplate({
    id: 'karne9-kpk-zawiadomienie-przestepstwo',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Zawiadomienie o przestępstwie popełnionym przez funkcjonariusza',
    description: 'Zawiadomienie do prokuratora lub Policji o czynie zabronionym. Podstawa: art. 304 i art. 305 KPK.',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('304'), kpk('305')],
    authority: 'Prokurator lub Policja; sprawdź właściwość miejscową i rzeczową.',
    deadline: 'Brak terminu ustawowego; zgłoś niezwłocznie. Organ wydaje postanowienie o wszczęciu lub odmowie wszczęcia (art. 305 KPK).',
    risk: 'high',
    attachments: ['Opis czynu z datą i miejscem', 'Dane osoby, której dotyczy zawiadomienie', 'Dowody: dokumenty, zdjęcia, dane świadków', 'Kopia zawiadomienia dla siebie'],
    checklist: [
      'Opisz fakty, nie stawiaj samodzielnie kwalifikacji prawnej ani nie obrażaj osoby.',
      'Wskaż, dlaczego uważasz, że doszło do czynu zabronionego; nie zgłaszaj bez podstaw.',
      'Fałszywe oskarżenie jest przestępstwem z art. 234 KK — nie zgłaszaj sprawy, której nie potrafisz uzasadnić.',
      'Żądaj zawiadomienia o wydaniu postanowienia o wszczęciu, odmowie lub umorzeniu (art. 305 § 4 KPK).',
      'Jeżeli organ odmówi wszczęcia, sprawdź pouczenie i termin zażalenia.',
      COPY,
      NO_SEND
    ],
    heading: 'ZAWIADOMIENIE O PRZESTĘPSTWIE',
    intro: 'Na podstawie art. 304 i art. 305 Kodeksu postępowania karnego zawiadamiam o popełnieniu przestępstwa ściganego z urzędu.',
    sections: [
      { field: f('czyn', 'Czyn', 'Kto, co, kiedy, gdzie i w jakich okolicznościach.', 'textarea'), heading: 'Czyn' },
      { field: f('sprawca', 'Osoba', 'Dane funkcjonariusza lub osoby, której dotyczy zawiadomienie.', 'textarea'), heading: 'Osoba' },
      { field: f('dowody', 'Dowody', 'Dokumenty, nagrania, świadkowie, dokumentacja medyczna.', 'textarea'), heading: 'Dowody' },
      { field: f('pokrzywdzony', 'Pokrzywdzony', 'Kto poniósł skutek czynu i jaki.', 'textarea'), heading: 'Pokrzywdzony' }
    ],
    requests: ['przyjęcie zawiadomienia i wydanie postanowienia o wszczęciu lub odmowie wszczęcia', 'zawiadomienie o wydanym postanowieniu', 'przeprowadzenie czynności wyjaśniających'],
    note: 'To zawiadomienie o wysokim ryzyku. Fałszywe oskarżenie z art. 234 KK jest przestępstwem. Zawiadomienie nie zastępuje skargi dyscyplinarnej ani skargi do sądu penitencjarnego. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne9-kc-zadoscuczynienie-warunki',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Pozew o zadośćuczynienie za niezgodne z prawem warunki odbywania kary',
    description: 'Pozew cywilny przeciw Skarbowi Państwa o zadośćuczynienie za warunki lub traktowanie. Podstawa: art. 417, 445 i 448 KC oraz art. 77 Konstytucji.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('417'), kc('445'), kc('448'), kon('77')],
    authority: 'Sąd cywilny właściwy według miejsca siedziby pozwanego lub miejsca zdarzenia; pozwany: Skarb Państwa reprezentowany przez właściwy organ.',
    deadline: 'Sprawdź termin przedawnienia i aktualne wymogi pozwu; nie zwlekaj, bo dowody się zacierają.',
    risk: 'high',
    attachments: ['Opis warunków lub zdarzeń', 'Dowody: zdjęcia, pomiary, dokumentacja medyczna, skargi i odpowiedzi', 'Dowód poniesionej szkody i krzywdy', 'Kopia pozwu i załączników'],
    checklist: [
      'Wykaż działanie lub zaniechanie niezgodne z prawem, szkodę i związek przyczynowy.',
      'Zbierz dowody: zdjęcia, pomiary metrażu, dokumentację medyczną, wcześniejsze skargi i odpowiedzi.',
      'Nie przepisuj skargi administracyjnej — pozew cywilny ma własne wymogi i ciężar dowodu.',
      'Określ żądanie jasno; kwotę i opłatę sądową skonsultuj z prawnikiem, ePapug ich nie wylicza.',
      'Pozew nie zastępuje skargi do organów więziennictwa ani skargi do sądu penitencjarnego.',
      'Skorzystaj z pomocy prawnej — to sprawa wysokiego ryzyka i często długa.',
      COPY,
      NO_SEND
    ],
    heading: 'POZEW O ZADOŚĆUCZYNIENIE',
    intro: 'Na podstawie art. 417, art. 445 i art. 448 Kodeksu cywilnego oraz art. 77 Konstytucji wnoszę o zasądzenie zadośćuczynienia za krzywdę wyrządzoną niezgodnym z prawem działaniem lub zaniechaniem przy wykonywaniu władzy publicznej.',
    sections: [
      { field: f('warunki', 'Warunki lub zdarzenia', 'Opis sytuacji, daty, miejsce i skutki.', 'textarea'), heading: 'Stan faktyczny' },
      { field: f('bezprawnosc', 'Niezgodność z prawem', 'Które przepisy lub standardy naruszono i dlaczego.', 'textarea'), heading: 'Bezprawność' },
      { field: f('szkoda', 'Szkoda i krzywda', 'Uszczerbek zdrowia, cierpienie, utrata godności, skutki codzienne.', 'textarea'), heading: 'Szkoda' },
      { field: f('zadanie', 'Żądanie', 'Zasądzenie zadośćuczynienia i ustalenie odpowiedzialności.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['ustalenie odpowiedzialności pozwanego', 'zasądzenie zadośćuczynienia w kwocie wskazanej w pozwie', 'zasądzenie kosztów postępowania według przepisów'],
    note: 'To pozew o wysokim ryzyku. Wynik zależy od dowodów i oceny sądu; potrzebne jest wykazanie bezprawności, szkody i związku przyczynowego. Sprawdź opłatę i właściwość sądu. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne9-kon-petycja-rpo',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Petycja do Rzecznika Praw Obywatelskich o zbadanie sprawy osadzonego',
    description: 'Petycja do RPO o interwencję lub zbadanie naruszeń praw w zakładzie karnym. Podstawa: art. 63 i art. 208 Konstytucji oraz art. 102 pkt 10 KKW.',
    sourceUrl: KON,
    sourceLabel: KON_LABEL,
    legalBasis: [kon('63'), kon('208'), kkw('102')],
    authority: 'Rzecznik Praw Obywatelskich — Biuro RPO, Warszawa.',
    deadline: 'Brak terminu ustawowego; złóż po wyczerpaniu lub równolegle z innymi środkami, zwłaszcza gdy sprawa jest pilna.',
    risk: 'elevated',
    attachments: ['Opis sprawy i chronologia', 'Kopie skarg i odpowiedzi organów', 'Dowody naruszenia', 'Kopia petycji dla siebie'],
    checklist: [
      'Wskaż, jakie prawo lub wolność zostały naruszone i przez kogo.',
      'Dołącz kopie wcześniejszych skarg i odpowiedzi — RPO oczekuje, że sprawa była zgłoszona krajowo.',
      'Opisz fakty i daty; nie obrażaj osób i nie używaj wulgaryzmów.',
      'Wyraźnie napisz, czego oczekujesz: interwencji, wizytacji, zbadania praktyki.',
      'Pamiętaj, że RPO nie jest sądem i nie uchyli wyroku ani nie zasądzi odszkodowania.',
      COPY,
      NO_SEND
    ],
    heading: 'PETYCJA DO RZECZNIKA PRAW OBYWATELSKICH',
    intro: 'Na podstawie art. 63 i art. 208 Konstytucji oraz art. 102 pkt 10 Kodeksu karnego wykonawczego wnoszę o zbadanie mojej sprawy i podjęcie interwencji.',
    sections: [
      { field: f('sprawa', 'Sprawa', 'Czego dotyczy naruszenie i jakie są jego skutki.', 'textarea'), heading: 'Sprawa' },
      { field: f('dotychczasowe', 'Dotychczasowe środki', 'Skargi, wnioski, decyzje i odpowiedzi wraz z datami.', 'textarea'), heading: 'Dotychczasowe środki' },
      { field: f('naruszenie', 'Naruszenie', 'Które prawo lub wolność naruszono i w jaki sposób.', 'textarea'), heading: 'Naruszenie' },
      { field: f('oczekiwanie', 'Oczekiwanie', 'Interwencja, wizytacja, zbadanie praktyki, informacja zwrotna.', 'textarea'), heading: 'Oczekiwanie' }
    ],
    requests: ['zbadanie sprawy', 'podjęcie interwencji wobec właściwego organu', 'poinformowanie o sposobie rozpatrzenia petycji'],
    note: 'RPO stoi na straży wolności i praw człowieka (art. 208 Konstytucji), ale nie zastępuje sądu ani pełnomocnika. Nie każda petycja kończy się interwencją. ' + NO_FEE
  })
];
