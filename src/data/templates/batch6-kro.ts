import type { LetterTemplate } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 6 (sesja 6, 2026-12-05): Kodeks rodzinny i opiekuńczy.
 *
 * Dobór wzorów:
 * - rodzina i opieka (art. 1–184 KRO) jest już częściowo pokryta w family-civil.ts,
 *   batch4.ts i batch5-kro.ts. Tematy z listy zadania, które mają tam odpowiednik,
 *   zostały pominięte jako duplikaty: ustalenie i zaprzeczenie ojcostwa, alimenty
 *   (podwyższenie, obniżenie i zabezpieczenie), ustalenie, zmiana i zakaz kontaktów,
 *   przysposobienie i rozwiązanie przysposobienia;
 * - „zaświadczenie o stanie cywilnym” nie ma podstawy w KRO (reguluje je ustawa
 *   o aktach stanu cywilnego, poza korpusem ePapug), dlatego go nie dodano;
 * - każda podstawa prawna wskazuje artykuł istniejący w public/corpus/acts/kro.json;
 * - korpus scala artykuły z indeksem górnym z artykułem bazowym, dlatego cytujemy
 *   wyłącznie artykuł bazowy (np. 61 dla przepisów o separacji) i opieramy treść
 *   na tekście korpusu;
 * - nie podajemy kwot ani opłat: ustawa o kosztach sądowych nie jest w korpusie.
 */

const BATCH = '2026-12-05-s6';

const KRO = 'https://api.sejm.gov.pl/eli/acts/DU/2026/236/text.pdf?type=T';
const KRO_LABEL = 'Kodeks rodzinny i opiekuńczy — tekst jednolity Dz.U. 2026 poz. 236 (API Sejmu)';

const kro = (article: string) => ({ actSlug: 'kro', actShort: 'KRO', article });

type FieldType = 'text' | 'textarea' | 'date' | 'select' | 'checkbox';

function f(
  id: string,
  label: string,
  hint: string,
  type: FieldType = 'textarea',
  options?: string[]
): { id: string; label: string; hint: string; type: FieldType; required: boolean; options?: string[] } {
  return { id, label, hint, type, required: true, ...(options ? { options } : {}) };
}

const LAWYER = 'Sprawa wysokiego ryzyka — skonsultuj pismo z adwokatem lub radcą prawnym.';
const CHILD_EMERGENCY =
  'Jeżeli dziecku grozi bezpośrednie niebezpieczeństwo, dzwoń pod 112 — pismo do sądu nie zastępuje interwencji.';

const DZIECKO = f('dziecko', 'Dziecko', 'Imię, nazwisko, data urodzenia i adres dziecka.');
const UCZESTNIK = f('uczestnik', 'Drugi rodzic (uczestnik)', 'Imię, nazwisko i adres drugiego rodzica. Nie wpisuj danych, których nie znasz.');

export const BATCH6_KRO: LetterTemplate[] = [
  buildTemplate({
    id: 'rod6-uchylenie-alimentow-dziecko',
    category: 'Rodzinne',
    title: 'Pozew o uchylenie obowiązku alimentacyjnego wobec pełnoletniego dziecka',
    description:
      'Rodzice mogą uchylić się od świadczeń względem pełnoletniego dziecka, jeżeli są one nadmiernym uszczerbkiem albo dziecko nie dokłada starań o samodzielne utrzymanie (art. 133 § 3 KRO). Zmiana orzeczenia lub umowy: art. 138 KRO.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('133'), kro('138'), kro('135')],
    authority:
      'Sąd rejonowy (wydział rodzinny) — sąd, który wydał dotychczasowe orzeczenie albo właściwy według miejsca zamieszkania pozwanego; właściwość sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu na złożenie pozwu. Uchylenie wymaga zmiany stosunków od czasu poprzedniego orzeczenia lub umowy (art. 138 KRO); sprawdź również przesłanki z art. 133 § 3 KRO.',
    risk: 'high',
    attachments: [
      'Odpis orzeczenia albo umowy o alimentach',
      'Odpis skrócony aktu urodzenia dziecka',
      'Dokumenty o sytuacji dziecka: nauka, praca, dochody, stan zdrowia',
      'Dokumenty o własnej sytuacji majątkowej i rodzinnej',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wskaż orzeczenie lub umowę, której zmiany żądasz — sąd, datę i sygnaturę.',
      'Opisz, co zmieniło się od tego czasu: dziecko ukończyło szkołę, podjęło pracę albo ma własne dochody.',
      'Wybierz przesłankę z art. 133 § 3 KRO: nadmierny uszczerbek dla zobowiązanego albo brak starań dziecka o samodzielne utrzymanie.',
      'Udokumentuj wysiłki dziecka w poszukiwaniu pracy i własne możliwości zarobkowe — bez domysłów.',
      'Przygotuj osobne zestawienie dochodów i wydatków obu stron jako załącznik do pozwu.'
    ],
    heading: 'POZEW O UCHYLENIE OBOWIĄZKU ALIMENTACYJNEGO',
    intro:
      'Na podstawie art. 133 § 3 w związku z art. 138 Kodeksu rodzinnego i opiekuńczego wnoszę o uchylenie obowiązku alimentacyjnego wobec pełnoletniego dziecka wskazanego niżej.',
    sections: [
      { field: f('uprawniony', 'Dziecko (uprawniony)', 'Imię, nazwisko, data urodzenia, adres oraz informacja, czy się uczy, pracuje i gdzie mieszka.'), heading: 'Uprawniony' },
      { field: f('orzeczenie', 'Dotychczasowe orzeczenie lub umowa', 'Sąd, sygnatura, data i treść obowiązku alimentacyjnego.'), heading: 'Dotychczasowy obowiązek' },
      {
        field: f('przeslanka', 'Przesłanka uchylenia', 'Wybierz przesłankę odpowiadającą stanowi faktycznemu.', 'select', [
          'nadmierny uszczerbek dla zobowiązanego',
          'brak starań dziecka o uzyskanie możności samodzielnego utrzymania się',
          'obie przesłanki jednocześnie'
        ]),
        heading: 'Przesłanka'
      },
      { field: f('zmiana', 'Zmiana stosunków i uzasadnienie', 'Fakty i dowody: zakończenie nauki, podjęcie pracy, własne zobowiązania i sytuacja rodziny zobowiązanego.'), heading: 'Uzasadnienie' },
      { field: f('dowody', 'Dowody', 'Dokumenty, świadkowie, zaświadczenia o zatrudnieniu, zaświadczenia ze szkoły lub uczelni.'), heading: 'Dowody' }
    ],
    requests: [
      'uchylenie obowiązku alimentacyjnego wobec dziecka wskazanego w pozwie',
      'przeprowadzenie dowodów wskazanych w uzasadnieniu',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Uchylenie nie działa automatycznie — potrzebne jest orzeczenie sądu albo nowa umowa. ' + LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod6-kurator-dziecko-poczete',
    category: 'Rodzinne',
    title: 'Wniosek o ustanowienie kuratora dla dziecka poczętego',
    description:
      'Dla dziecka poczętego, lecz jeszcze nieurodzonego, ustanawia się kuratora, jeżeli jest to potrzebne do strzeżenia jego przyszłych praw (art. 182 KRO). Kuratela ustaje z chwilą urodzenia.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('182'), kro('178'), kro('75')],
    authority:
      'Sąd opiekuńczy (sąd rejonowy — wydział rodzinny); właściwość miejscową sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — wniosek można złożyć w każdym czasie, gdy ochrona przyszłych praw dziecka jest potrzebna (art. 182 KRO). Sprawdź, czy nie grozi utrata terminu w sprawie, której kurator ma pilnować.',
    risk: 'high',
    attachments: [
      'Zaświadczenie o ciąży albo inny dokument potwierdzający poczęcie',
      'Dokumenty dotyczące praw, których kurator ma strzec (np. sprawa spadkowa, odszkodowawcza)',
      'Oświadczenie kandydata na kuratora o gotowości pełnienia funkcji',
      'Odpis wniosku dla uczestników'
    ],
    checklist: [
      'Wyjaśnij, jakie przyszłe prawa dziecka wymagają ochrony — np. spadek, odszkodowanie, ustalenie ojcostwa.',
      'Wskaż, dlaczego ochrona nie może poczekać do urodzenia dziecka.',
      'Zaproponuj kandydata na kuratora i dołącz jego oświadczenie; sprawdź, czy nie zachodzą przeszkody z art. 148 KRO w związku z art. 178 § 2 KRO.',
      'Pamiętaj, że kuratela ustaje z chwilą urodzenia się dziecka (art. 182 KRO).',
      'Sprawdź, czy sprawa nie wymaga równocześnie zabezpieczenia roszczenia.'
    ],
    heading: 'WNIOSEK O USTANOWIENIE KURATORA DLA DZIECKA POCZĘTEGO',
    intro:
      'Na podstawie art. 182 w związku z art. 178 Kodeksu rodzinnego i opiekuńczego wnoszę o ustanowienie kuratora dla dziecka poczętego, lecz jeszcze nieurodzonego.',
    sections: [
      { field: f('dzieckoPoczete', 'Dziecko poczęte', 'Przewidywana data porodu, matka i miejsce przyszłego zamieszkania dziecka.'), heading: 'Dziecko poczęte' },
      { field: f('matka', 'Matka', 'Imię, nazwisko, adres i informacja, czy jest pełnoletnia i ma pełną zdolność do czynności prawnych.'), heading: 'Matka' },
      { field: f('prawa', 'Prawa wymagające ochrony', 'Jakie przyszłe prawa dziecka są zagrożone i w jakiej sprawie — z sygnaturą, jeżeli istnieje.'), heading: 'Przedmiot ochrony' },
      { field: f('kandydat', 'Kandydat na kuratora', 'Imię, nazwisko, zawód, adres i relacja do dziecka; dołącz oświadczenie o gotowości.'), heading: 'Kandydat' }
    ],
    requests: [
      'ustanowienie kuratora dla dziecka poczętego wskazanego we wniosku',
      'określenie zakresu obowiązków i uprawnień kuratora',
      'przeprowadzenie dowodów wskazanych w uzasadnieniu'
    ],
    note: 'Kurator działa w granicach określonych przez sąd i nie zastępuje matki w bieżącej pieczy. ' + LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod6-odebranie-dziecka-osobie-nieuprawnionej',
    category: 'Rodzinne',
    title: 'Wniosek o odebranie dziecka od osoby nieuprawnionej',
    description:
      'Każde z rodziców może zwrócić się do sądu opiekuńczego o odebranie dziecka od osoby nieuprawnionej (art. 100 § 1 KRO). Sąd może też wydać zarządzenia ochronne na podstawie art. 109 KRO.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('100'), kro('95'), kro('109')],
    authority:
      'Sąd opiekuńczy (sąd rejonowy — wydział rodzinny) — sąd miejsca zamieszkania dziecka; właściwość sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — wniosek można złożyć, gdy dziecko przebywa u osoby nieuprawnionej (art. 100 § 1 KRO). Sprawdź, czy sprawa wymaga pilnego zabezpieczenia i kontaktu z policją.',
    risk: 'high',
    attachments: [
      'Odpis skrócony aktu urodzenia dziecka',
      'Dokument potwierdzający władzę rodzicielską wnioskodawcy',
      'Dokumenty i relacje potwierdzające, gdzie i u kogo przebywa dziecko',
      'Odpis wniosku dla uczestników'
    ],
    checklist: [
      'Wykaż, że masz władzę rodzicielską i że drugi rodzic albo inna osoba zatrzymuje dziecko bez podstawy.',
      'Podaj dokładne miejsce pobytu dziecka i osoby, u której dziecko przebywa — na tyle, na ile je znasz.',
      'Opisz, dlaczego pobyt poza domem zagraża dobru dziecka: przerwa w leczeniu, nauce, kontakcie z rodzicem.',
      'Wskaż, czy potrzebne jest równoczesne zabezpieczenie i zarządzenia z art. 109 KRO.',
      CHILD_EMERGENCY
    ],
    heading: 'WNIOSEK O ODEBRANIE DZIECKA OD OSOBY NIEUPRAWNIONEJ',
    intro:
      'Na podstawie art. 100 § 1 Kodeksu rodzinnego i opiekuńczego wnoszę o odebranie małoletniego wskazanego niżej od osoby nieuprawnionej.',
    sections: [
      { field: DZIECKO, heading: 'Dziecko' },
      { field: f('osoba', 'Osoba nieuprawniona', 'Imię, nazwisko, adres i relacja do dziecka. Jeżeli danych nie znasz — opisz, jak można ją ustalić.'), heading: 'Osoba nieuprawniona' },
      { field: f('miejsce', 'Miejsce pobytu dziecka', 'Adres albo opis miejsca, w którym dziecko przebywa, oraz od kiedy.'), heading: 'Miejsce pobytu' },
      { field: f('podstawa', 'Podstawa władzy rodzicielskiej', 'Kto sprawuje władzę rodzicielską i na jakiej podstawie — orzeczenie, akt urodzenia, stan faktyczny.'), heading: 'Władza rodzicielska' },
      { field: f('uzasadnienie', 'Zagrożenie dobra dziecka', 'Fakty, daty, świadkowie i dokumenty; dlaczego zwrot dziecka jest konieczny.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'odebranie dziecka od osoby nieuprawnionej i przekazanie go osobie uprawnionej',
      'wydanie zarządzeń z art. 109 KRO, jeżeli dobro dziecka tego wymaga',
      'przeprowadzenie dowodów wskazanych w uzasadnieniu'
    ],
    note: 'Wniosek nie zastępuje zgłoszenia na policję, gdy dziecko jest w bezpośrednim niebezpieczeństwie. ' + LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod6-pozew-separacja',
    category: 'Rodzinne',
    title: 'Pozew o orzeczenie separacji',
    description:
      'Przy zupełnym rozkładzie pożycia każdy z małżonków może żądać separacji (art. 61 KRO). Sąd orzeka też o winie, władzy rodzicielskiej, kontaktach i alimentach, stosując odpowiednio art. 57 i 58 KRO.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('61'), kro('57'), kro('58')],
    authority:
      'Sąd okręgowy — sprawy o separację należą do spraw o prawa niemajątkowe; właściwość miejscową sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — pozew można wnieść, gdy nastąpił zupełny rozkład pożycia (art. 61 KRO). Sprawdź przesłanki negatywne wskazane w przepisach o separacji.',
    risk: 'high',
    attachments: [
      'Odpis zupełny aktu małżeństwa',
      'Odpisy skrócone aktów urodzenia wspólnych małoletnich dzieci',
      'Dowody rozkładu pożycia',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Opisz rozkład pożycia: więź duchowa, fizyczna i gospodarcza — od kiedy nie istnieje.',
      'Sprawdź, czy separacja nie pogorszy dobra wspólnych małoletnich dzieci; to przesłanka negatywna.',
      'Wybierz, czy żądasz orzeczenia o winie, czy zgodnego zaniechania orzekania o winie (art. 57 KRO).',
      'Przygotuj propozycje co do władzy rodzicielskiej, kontaktów i alimentów na dzieci (art. 58 KRO).',
      'Pamiętaj, że separacja nie rozwiązuje małżeństwa i nie pozwala zawrzeć nowego związku.'
    ],
    heading: 'POZEW O ORZECZENIE SEPARACJI',
    intro:
      'Na podstawie art. 61 Kodeksu rodzinnego i opiekuńczego wnoszę o orzeczenie separacji małżeństwa wskazanego niżej.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię, nazwisko i adres drugiego małżonka.'), heading: 'Pozwany' },
      { field: f('malzenstwo', 'Małżeństwo', 'Data i miejsce zawarcia oraz numer aktu małżeństwa.'), heading: 'Małżeństwo' },
      { field: f('rozklad', 'Rozkład pożycia', 'Od kiedy i w jakich okolicznościach ustały więź duchowa, fizyczna i gospodarcza. Fakty, nie oceny.'), heading: 'Uzasadnienie — rozkład pożycia' },
      {
        field: f('wina', 'Orzeczenie o winie', 'Wybierz żądanie odpowiadające stanowisku strony.', 'select', [
          'z orzeczeniem o winie pozwanego',
          'z orzeczeniem o winie obojga małżonków',
          'bez orzekania o winie — zgodne żądanie małżonków'
        ]),
        heading: 'Wina'
      },
      { field: f('dzieci', 'Dzieci: władza rodzicielska, kontakty, alimenty', 'Propozycje co do każdego wspólnego małoletniego dziecka albo informacja „brak wspólnych małoletnich dzieci”.'), heading: 'Wspólne małoletnie dzieci' }
    ],
    requests: [
      'orzeczenie separacji małżeństwa wskazanego w pozwie',
      'orzeczenie o winie w zakresie wskazanym wyżej',
      'rozstrzygnięcie o władzy rodzicielskiej, kontaktach i alimentach zgodnie z propozycją',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Separacja nie rozwiązuje małżeństwa; jej skutki są zbliżone do rozwodu, ale małżonek w separacji nie może zawrzeć nowego małżeństwa. ' + LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod6-zniesienie-separacji',
    category: 'Rodzinne',
    title: 'Wniosek o zniesienie separacji',
    description:
      'Na zgodne żądanie małżonków sąd orzeka o zniesieniu separacji (art. 61 KRO). Z chwilą zniesienia ustają jej skutki, a sąd rozstrzyga o władzy rodzicielskiej nad wspólnym małoletnim dzieckiem.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('61'), kro('58'), kro('54')],
    authority:
      'Sąd, który orzekł separację; właściwość miejscową sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — zniesienie separacji następuje na zgodne żądanie małżonków (art. 61 KRO). Sprawdź, czy oboje małżonkowie podpisują wniosek albo składają zgodne oświadczenia.',
    risk: 'high',
    attachments: [
      'Odpis orzeczenia o separacji',
      'Odpis zupełny aktu małżeństwa',
      'Zgodne oświadczenie drugiego małżonka o żądaniu zniesienia separacji',
      'Odpisy skrócone aktów urodzenia wspólnych małoletnich dzieci'
    ],
    checklist: [
      'Dołącz odpis prawomocnego orzeczenia o separacji i podaj jego sygnaturę.',
      'Uzyskaj zgodne żądanie drugiego małżonka — bez niego sąd nie zniesie separacji.',
      'Wskaż, czy separacja objęła wspólne małoletnie dzieci i jakie rozstrzygnięcie o władzy rodzicielskiej proponujecie.',
      'Opisz, czy ustały okoliczności, które były podstawą separacji.',
      'Sprawdź skutki majątkowe zniesienia separacji — co do zasady wraca ustawowy ustrój majątkowy, chyba że sąd utrzyma rozdzielność na zgodny wniosek.'
    ],
    heading: 'WNIOSEK O ZNIESIENIE SEPARACJI',
    intro:
      'Na podstawie art. 61 Kodeksu rodzinnego i opiekuńczego wnoszę, na zgodne żądanie małżonków, o zniesienie separacji orzeczonej wskazanym niżej postanowieniem.',
    sections: [
      { field: f('malzonek', 'Drugi małżonek', 'Imię, nazwisko i adres drugiego małżonka.'), heading: 'Drugi małżonek' },
      { field: f('orzeczenie', 'Orzeczenie o separacji', 'Sąd, sygnatura, data i data prawomocności orzeczenia.'), heading: 'Orzeczenie o separacji' },
      { field: f('zgodne', 'Zgodne żądanie zniesienia', 'Kiedy i w jakiej formie drugi małżonek wyraził zgodę; dołącz jego oświadczenie.'), heading: 'Zgodne żądanie' },
      { field: f('dzieci', 'Wspólne małoletnie dzieci', 'Dane dzieci i propozycja rozstrzygnięcia o władzy rodzicielskiej albo informacja „brak wspólnych małoletnich dzieci”.'), heading: 'Dzieci' }
    ],
    requests: [
      'zniesienie separacji małżeństwa wskazanego we wniosku',
      'rozstrzygnięcie o władzy rodzicielskiej nad wspólnym małoletnim dzieckiem, jeżeli jest to potrzebne',
      'przeprowadzenie dowodów wskazanych w uzasadnieniu'
    ],
    note: 'Zniesienie separacji co do zasady przywraca ustawowy ustrój majątkowy; na zgodny wniosek małżonków sąd może utrzymać rozdzielność. ' + LAWYER,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod6-przywrocenie-wladzy-rodzicielskiej',
    category: 'Rodzinne',
    title: 'Wniosek o przywrócenie władzy rodzicielskiej',
    description:
      'W razie ustania przyczyny, która była podstawą pozbawienia władzy rodzicielskiej, sąd opiekuńczy może władzę rodzicielską przywrócić (art. 111 § 2 KRO). Wniosek składa rodzic pozbawiony władzy.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('111'), kro('109'), kro('94')],
    authority:
      'Sąd opiekuńczy (sąd rejonowy — wydział rodzinny), który orzekł pozbawienie władzy; właściwość sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — przywrócenie jest możliwe, gdy ustąpiła przyczyna pozbawienia (art. 111 § 2 KRO). Sprawdź, czy od orzeczenia minęło już wystarczająco dużo czasu na zmianę sytuacji.',
    risk: 'high',
    attachments: [
      'Odpis orzeczenia o pozbawieniu władzy rodzicielskiej',
      'Odpis skrócony aktu urodzenia dziecka',
      'Dokumenty potwierdzające ustanie przyczyny (zaświadczenia, opinie, umowa o pracę, dokumenty mieszkaniowe)',
      'Odpis wniosku dla uczestników'
    ],
    checklist: [
      'Wskaż dokładnie przyczynę, która była podstawą pozbawienia władzy, i udowodnij, że ustała.',
      'Opisz zmiany w swoim życiu: leczenie, pracę, warunki mieszkaniowe, wsparcie rodziny.',
      'Przedstaw plan opieki nad dzieckiem — gdzie będzie mieszkać, kto je będzie odbierać ze szkoły, jak zorganizujesz czas.',
      'Pamiętaj, że sąd kieruje się wyłącznie dobrem dziecka, a nie samymi staraniami rodzica.',
      'Sprawdź, czy drugi rodzic i opiekun faktyczny popierają wniosek; ich stanowisko ma znaczenie.'
    ],
    heading: 'WNIOSEK O PRZYWRÓCENIE WŁADZY RODZICIELSKIEJ',
    intro:
      'Na podstawie art. 111 § 2 Kodeksu rodzinnego i opiekuńczego wnoszę o przywrócenie mi władzy rodzicielskiej nad małoletnim wskazanym niżej.',
    sections: [
      { field: DZIECKO, heading: 'Dziecko' },
      { field: UCZESTNIK, heading: 'Drugi rodzic' },
      { field: f('orzeczenie', 'Orzeczenie o pozbawieniu władzy', 'Sąd, sygnatura, data i wskazana w uzasadnieniu przyczyna pozbawienia.'), heading: 'Orzeczenie' },
      { field: f('ustanie', 'Ustanie przyczyny', 'Co się zmieniło i jakie dokumenty to potwierdzają.'), heading: 'Ustanie przyczyny' },
      { field: f('plan', 'Plan opieki nad dzieckiem', 'Miejsce zamieszkania, szkoła, opieka medyczna, kto pomaga w codziennej pieczy.'), heading: 'Plan opieki' }
    ],
    requests: [
      'przywrócenie władzy rodzicielskiej nad małoletnim wskazanym we wniosku',
      'przeprowadzenie dowodów wskazanych w uzasadnieniu',
      'zasięgnięcie opinii właściwego ośrodka pomocy społecznej, jeżeli sąd uzna to za potrzebne'
    ],
    note: 'Przywrócenie władzy nie zmienia automatycznie miejsca pobytu dziecka ani kontaktów — w razie potrzeby złóż odrębny wniosek. ' + LAWYER,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod6-zwolnienie-opiekuna',
    category: 'Rodzinne',
    title: 'Wniosek opiekuna o zwolnienie z opieki',
    description:
      'Z ważnych powodów sąd opiekuńczy może na żądanie opiekuna zwolnić go z opieki (art. 169 § 1 KRO). Do czasu objęcia opieki przez nowego opiekuna trzeba prowadzić pilne sprawy osoby pozostającej pod opieką.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('169'), kro('168'), kro('172'), kro('170')],
    authority:
      'Sąd opiekuńczy (sąd rejonowy — wydział rodzinny), który ustanowił opiekę; właściwość sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — wniosek opiekuna jest rozpatrywany z ważnych powodów (art. 169 § 1 KRO). Sprawdź obowiązek złożenia rachunku końcowego w ciągu trzech miesięcy (art. 172 KRO).',
    risk: 'high',
    attachments: [
      'Odpis postanowienia o ustanowieniu opieki',
      'Dokumenty potwierdzające ważne powody zwolnienia',
      'Sprawozdanie i rachunek z dotychczasowego sprawowania opieki',
      'Oświadczenie kandydata na nowego opiekuna albo informacja o osobach bliskich'
    ],
    checklist: [
      'Wskaż ważny powód zwolnienia: chorobę, zmianę miejsca zamieszkania, przeciążenie obowiązkami, konflikt z otoczeniem osoby pod opieką.',
      'Opisz, kto i w jaki sposób przejmie pieczę po zwolnieniu — sąd musi mieć zapewnioną ciągłość opieki.',
      'Przygotuj sprawozdanie z opieki i rachunek z zarządu majątkiem (art. 166 KRO).',
      'Pamiętaj, że do objęcia opieki przez nowego opiekuna prowadzisz nadal pilne sprawy (art. 169 § 3 KRO).',
      'Sprawdź, czy zwolnienie nie pokrywa się z ustaniem opieki z mocy prawa, np. wskutek pełnoletności (art. 170 KRO).'
    ],
    heading: 'WNIOSEK O ZWOLNIENIE Z OPIEKI',
    intro:
      'Na podstawie art. 169 § 1 Kodeksu rodzinnego i opiekuńczego wnoszę o zwolnienie mnie z opieki nad osobą wskazaną niżej.',
    sections: [
      { field: f('osoba', 'Osoba pozostająca pod opieką', 'Imię, nazwisko, data urodzenia i adres; informacja, czy jest małoletnia, czy ubezwłasnowolniona.'), heading: 'Osoba pod opieką' },
      { field: f('orzeczenie', 'Orzeczenie o ustanowieniu opieki', 'Sąd, sygnatura i data postanowienia.'), heading: 'Orzeczenie o opiece' },
      { field: f('powody', 'Ważne powody zwolnienia', 'Fakty i dokumenty uzasadniające zwolnienie.'), heading: 'Ważne powody' },
      { field: f('przejecie', 'Przejęcie opieki', 'Kto powinien zostać nowym opiekunem albo kto sprawuje faktyczną pieczę; dane i oświadczenie kandydata.'), heading: 'Przejęcie opieki' }
    ],
    requests: [
      'zwolnienie mnie z opieki nad osobą wskazaną we wniosku',
      'wyznaczenie nowego opiekuna albo podjęcie czynności potrzebnych do jego ustanowienia',
      'przeprowadzenie dowodów wskazanych w uzasadnieniu'
    ],
    note: 'Zwolnienie nie zwalnia z obowiązku rozliczenia się z zarządu majątkiem. ' + LAWYER,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod6-ustalenie-nieistnienia-malzenstwa',
    category: 'Rodzinne',
    title: 'Pozew o ustalenie nieistnienia małżeństwa',
    description:
      'Jeżeli mimo niezachowania przepisów o zawarciu małżeństwa sporządzono akt małżeństwa, każdy, kto ma interes prawny, może żądać ustalenia nieistnienia małżeństwa (art. 2 KRO). To inna instytucja niż unieważnienie.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('2'), kro('1'), kro('17')],
    authority:
      'Sąd okręgowy — sprawa o ustalenie nieistnienia małżeństwa jest sprawą o prawa niemajątkowe; właściwość sprawdzisz w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — powództwo można wytoczyć w każdym czasie, gdy istnieje interes prawny (art. 2 KRO). Sprawdź, czy nie zachodzi już inna sprawa o ustalenie stanu cywilnego.',
    risk: 'high',
    attachments: [
      'Odpis zupełny aktu małżeństwa',
      'Dokumenty potwierdzające uchybienie przy zawarciu małżeństwa',
      'Dokumenty wykazujące interes prawny powoda',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wskaż konkretne uchybienie z art. 1 KRO: brak jednoczesnej obecności, brak oświadczeń przed właściwym organem, inna wada formalna.',
      'Wyjaśnij, dlaczego masz interes prawny — np. status spadkowy, majątkowy, ubezpieczeniowy.',
      'Pamiętaj, że ustalenie nieistnienia dotyczy małżeństwa, które w ogóle nie powstało; nie myl tego z unieważnieniem z art. 17 KRO.',
      'Wskaż pozwanych zgodnie z przepisami procesowymi; sprawdź, czy po stronie pozwanej występują oboje małżonkowie.',
      'Sprawdź, czy prokurator nie wytoczył już podobnego powództwa (art. 22 KRO).'
    ],
    heading: 'POZEW O USTALENIE NIEISTNIENIA MAŁŻEŃSTWA',
    intro:
      'Na podstawie art. 2 w związku z art. 1 Kodeksu rodzinnego i opiekuńczego wnoszę powództwo o ustalenie nieistnienia małżeństwa wskazanego niżej.',
    sections: [
      { field: f('pozwani', 'Pozwani', 'Osoby, które zawarły kwestionowane małżeństwo — imiona, nazwiska i adresy.'), heading: 'Pozwani' },
      { field: f('akt', 'Akt małżeństwa', 'Data i miejsce sporządzenia aktu, numer aktu i organ, który go sporządził.'), heading: 'Akt małżeństwa' },
      { field: f('uchybienie', 'Uchybienie przy zawarciu', 'Co dokładnie naruszono: kto, gdzie i w jakich okolicznościach złożył oświadczenia.'), heading: 'Uchybienie' },
      { field: f('interes', 'Interes prawny', 'Jakie skutki prawne dla powoda ma ustalenie nieistnienia małżeństwa i dlaczego wymaga ochrony.'), heading: 'Interes prawny' }
    ],
    requests: [
      'ustalenie, że małżeństwo wskazane w pozwie nie istnieje',
      'przeprowadzenie dowodów wskazanych w uzasadnieniu',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Ustalenie nieistnienia małżeństwa różni się od unieważnienia: dotyczy sytuacji, w której małżeństwo w ogóle nie powstało. ' + LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod6-koszty-ciazy-porodu',
    category: 'Rodzinne',
    title: 'Pozew o zwrot kosztów ciąży i porodu',
    description:
      'Ojciec niebędący mężem matki przyczynia się do wydatków związanych z ciążą, porodem i trzymiesięcznym utrzymaniem matki (art. 141 KRO). Jeżeli ojcostwo nie jest ustalone, roszczenia dochodzi się łącznie z jego ustaleniem (art. 143 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('141'), kro('143'), kro('142')],
    authority:
      'Sąd rejonowy (wydział rodzinny) — właściwość miejscową sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Roszczenie przedawnia się z upływem trzech lat od dnia porodu (art. 141 § 2 KRO). Sprawdź, czy ojcostwo jest już ustalone — bez tego roszczenia majątkowe dochodzi się łącznie z ustaleniem ojcostwa (art. 143 KRO).',
    risk: 'high',
    attachments: [
      'Odpis skrócony aktu urodzenia dziecka',
      'Rachunki i dowody wydatków związanych z ciążą, porodem i utrzymaniem matki',
      'Dokumenty uwiarygodniające ojcostwo pozwanego',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wskaż pozwanego jako ojca niebędącego mężem matki i opisz, dlaczego jego ojcostwo jest uwiarygodnione.',
      'Wypisz wydatki objęte żądaniem: opieka medyczna w ciąży, poród, pobyt w szpitalu, konieczne utrzymanie matki.',
      'Sprawdź, czy roszczenie nie jest przedawnione — termin biegnie od dnia porodu (art. 141 § 2 KRO).',
      'Jeżeli ojcostwo nie zostało ustalone, połącz żądanie majątkowe z pozwem o ustalenie ojcostwa (art. 143 KRO).',
      'Przygotuj zestawienie wydatków z rachunkami jako załącznik do pozwu.'
    ],
    heading: 'POZEW O ZWROT KOSZTÓW CIĄŻY I PORODU',
    intro:
      'Na podstawie art. 141 w związku z art. 143 Kodeksu rodzinnego i opiekuńczego wnoszę o zasądzenie od pozwanego odpowiedniej części wydatków związanych z ciążą, porodem i utrzymaniem matki.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię, nazwisko i adres ojca dziecka. Jeżeli ojcostwo nie jest ustalone — wskaż to wyraźnie.'), heading: 'Pozwany' },
      { field: f('dziecko', 'Dziecko i poród', 'Imię i nazwisko dziecka, data porodu, miejsce porodu.'), heading: 'Dziecko' },
      { field: f('wydatki', 'Wydatki objęte żądaniem', 'Pozycje wydatków i ich wartość: opieka medyczna, poród, utrzymanie matki, inne konieczne wydatki.'), heading: 'Wydatki' },
      { field: f('ojcostwo', 'Uwiarygodnienie ojcostwa', 'Fakty i dowody wskazujące, że pozwany jest ojcem; informacja, czy toczy się sprawa o ustalenie ojcostwa.'), heading: 'Ojcostwo' }
    ],
    requests: [
      'zasądzenie od pozwanego odpowiedniej części wydatków związanych z ciążą, porodem i utrzymaniem matki',
      'ustalenie ojcostwa pozwanego, jeżeli nie zostało dotychczas ustalone',
      'przeprowadzenie dowodów wskazanych w uzasadnieniu',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Wysokość udziału ojca zależy od okoliczności; sąd ocenia wydatki na podstawie dokumentów. ' + LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod6-uznanie-ojcostwa-przed-sadem',
    category: 'Rodzinne',
    title: 'Wniosek o przyjęcie oświadczenia o uznaniu ojcostwa przed sądem opiekuńczym',
    description:
      'Osoba, która ukończyła szesnaście lat i nie ma pełnej zdolności do czynności prawnych, może złożyć oświadczenie o uznaniu ojcostwa tylko przed sądem opiekuńczym (art. 77 § 2 KRO). Matka musi potwierdzić ojcostwo.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('77'), kro('73'), kro('75')],
    authority:
      'Sąd opiekuńczy (sąd rejonowy — wydział rodzinny); właściwość miejscową sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — oświadczenie można złożyć także przed urodzeniem się dziecka poczętego (art. 75 KRO). Sprawdź, czy dziecko nie osiągnęło pełnoletności (art. 76 KRO).',
    risk: 'high',
    attachments: [
      'Odpis skrócony aktu urodzenia dziecka albo zaświadczenie o ciąży',
      'Dokumenty dotyczące ograniczonej zdolności do czynności prawnych wnioskodawcy',
      'Dane matki i informacja o jej stanowisku',
      'Odpis wniosku dla uczestników'
    ],
    checklist: [
      'Sprawdź, czy wnioskodawca ukończył szesnaście lat i czy nie zachodzą podstawy do całkowitego ubezwłasnowolnienia (art. 77 § 1 KRO).',
      'Wyjaśnij, dlaczego oświadczenie musi być złożone przed sądem, a nie przed kierownikiem urzędu stanu cywilnego.',
      'Zapewnij obecność matki albo wskaż, w jaki sposób sąd ma odebrać jej potwierdzenie (art. 73 KRO).',
      'Wskaż, czy dziecko jest już urodzone, czy tylko poczęte; oświadczenie przed urodzeniem jest dopuszczalne (art. 75 KRO).',
      'Przygotuj się na wysłuchanie przez sąd — sąd sprawdza dobrowolność i świadomość oświadczenia.'
    ],
    heading: 'WNIOSEK O PRZYJĘCIE OŚWIADCZENIA O UZNANIU OJCOSTWA',
    intro:
      'Na podstawie art. 77 § 2 w związku z art. 73 Kodeksu rodzinnego i opiekuńczego wnoszę o przyjęcie mojego oświadczenia o uznaniu ojcostwa przed sądem opiekuńczym.',
    sections: [
      { field: f('matka', 'Matka dziecka', 'Imię, nazwisko i adres matki; informacja, czy jest obecna i czy potwierdza ojcostwo.'), heading: 'Matka' },
      { field: f('dziecko', 'Dziecko', 'Imię i nazwisko dziecka oraz data urodzenia albo przewidywana data porodu, jeżeli dziecko jest poczęte.'), heading: 'Dziecko' },
      { field: f('zdolnosc', 'Ograniczona zdolność do czynności prawnych', 'Na czym polega ograniczenie zdolności i jakie dokumenty to potwierdzają.'), heading: 'Przesłanka sądowa' },
      { field: f('oswiadczenie', 'Treść oświadczenia', 'Oświadczenie, że jestem ojcem dziecka wskazanego wyżej, oraz informacja o świadomości skutków prawnych.'), heading: 'Oświadczenie' }
    ],
    requests: [
      'przyjęcie oświadczenia o uznaniu ojcostwa dziecka wskazanego we wniosku',
      'odebranie potwierdzenia ojcostwa od matki dziecka',
      'sporządzenie protokołu i przekazanie go właściwemu kierownikowi urzędu stanu cywilnego'
    ],
    note: 'Uznanie ojcostwa wywołuje skutki prawne dopiero po potwierdzeniu przez matkę i sporządzeniu protokołu. ' + LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod6-zezwolenie-malzenstwo-choroba',
    category: 'Rodzinne',
    title: 'Wniosek o zezwolenie na zawarcie małżeństwa osobie dotkniętej chorobą psychiczną',
    description:
      'Osoba dotknięta chorobą psychiczną albo niedorozwojem umysłowym nie może zawrzeć małżeństwa, chyba że sąd zezwoli, gdy stan zdrowia nie zagraża małżeństwu ani zdrowiu przyszłego potomstwa i nie ma ubezwłasnowolnienia całkowitego (art. 12 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('12'), kro('17')],
    authority:
      'Sąd opiekuńczy (sąd rejonowy — wydział rodzinny); właściwość miejscową sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — zezwolenia udziela sąd, gdy stan zdrowia na to pozwala (art. 12 § 1 KRO). Sprawdź, czy nie zachodzą inne przeszkody do zawarcia małżeństwa.',
    risk: 'high',
    attachments: [
      'Odpis skrócony aktu urodzenia wnioskodawcy',
      'Aktualna opinia lekarska o stanie zdrowia, w tym o braku zagrożenia dla małżeństwa i przyszłego potomstwa',
      'Oświadczenie drugiej osoby o zamiarze zawarcia małżeństwa',
      'Odpis wniosku dla uczestników'
    ],
    checklist: [
      'Wykaż, że stan zdrowia lub umysłu nie zagraża małżeństwu ani zdrowiu przyszłego potomstwa (art. 12 § 1 KRO).',
      'Potwierdź, że wnioskodawca nie jest ubezwłasnowolniony całkowicie — to bezwzględna przeszkoda.',
      'Dołącz aktualną opinię lekarza psychiatry lub psychologa; sąd nie opiera się na samym oświadczeniu strony.',
      'Wskaż, czy wniosek dotyczy konkretnej osoby i konkretnego małżeństwa.',
      'Sprawdź inne przeszkody: wiek, pozostawanie w związku małżeńskim, pokrewieństwo (art. 17 KRO).'
    ],
    heading: 'WNIOSEK O ZEZWOLENIE NA ZAWARCIE MAŁŻEŃSTWA',
    intro:
      'Na podstawie art. 12 § 1 Kodeksu rodzinnego i opiekuńczego wnoszę o zezwolenie na zawarcie małżeństwa przez osobę wskazaną niżej.',
    sections: [
      { field: f('wnioskodawca', 'Wnioskodawca', 'Imię, nazwisko, data urodzenia i adres osoby, której dotyczy wniosek.'), heading: 'Wnioskodawca' },
      { field: f('partner', 'Druga osoba', 'Imię, nazwisko, data urodzenia i adres osoby, z którą ma być zawarte małżeństwo.'), heading: 'Druga osoba' },
      { field: f('zdrowie', 'Stan zdrowia', 'Rozpoznanie i aktualna ocena lekarza; czy stan zagraża małżeństwu lub przyszłemu potomstwu.'), heading: 'Stan zdrowia' },
      { field: f('brakUbezwlasnowolnienia', 'Brak ubezwłasnowolnienia całkowitego', 'Informacja i dokumenty potwierdzające, że nie zachodzi ubezwłasnowolnienie całkowite.'), heading: 'Zdolność' }
    ],
    requests: [
      'zezwolenie na zawarcie małżeństwa przez wnioskodawcę z osobą wskazaną we wniosku',
      'dopuszczenie dowodu z opinii biegłego lekarza psychiatry albo psychologa',
      'przeprowadzenie dowodów wskazanych w uzasadnieniu'
    ],
    note: 'Zezwolenie sądu nie zastępuje innych dokumentów wymaganych przed kierownikiem urzędu stanu cywilnego. ' + LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod6-powrot-do-nazwiska-po-rozwodzie',
    category: 'Rodzinne',
    title: 'Oświadczenie o powrocie do poprzedniego nazwiska po rozwodzie',
    description:
      'Małżonek rozwiedziony, który wskutek zawarcia małżeństwa zmienił nazwisko, może w ciągu roku od uprawomocnienia się rozwodu wrócić do nazwiska noszonego przed małżeństwem (art. 59 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('59'), kro('25')],
    authority:
      'Kierownik urzędu stanu cywilnego albo konsul — oświadczenie składa się osobiście; właściwy urząd sprawdź według miejsca zameldowania.',
    deadline:
      'Termin roku od chwili uprawomocnienia się orzeczenia rozwodu (art. 59 KRO). Sprawdź datę prawomocności wyroku — po terminie oświadczenie nie wywoła skutku.',
    risk: 'high',
    attachments: [
      'Odpis zupełny aktu małżeństwa',
      'Odpis wyroku rozwodowego z klauzulą prawomocności',
      'Dokument tożsamości do okazania',
      'Odpis aktu urodzenia, jeżeli nazwisko przed małżeństwem nie wynika z aktu małżeństwa'
    ],
    checklist: [
      'Sprawdź, czy zmieniłeś nazwisko wskutek zawarcia małżeństwa — tylko wtedy przysługuje powrót do poprzedniego nazwiska.',
      'Ustal datę prawomocności wyroku rozwodowego i policz rok; nie czekaj do ostatniego dnia.',
      'Wskaż dokładnie nazwisko, do którego chcesz wrócić, i nazwisko obecnie noszone.',
      'Oświadczenie składasz osobiście przed kierownikiem urzędu stanu cywilnego albo konsulem.',
      'Sprawdź, jak zmiana nazwiska wpłynie na dokumenty dzieci i wspólne zobowiązania.'
    ],
    heading: 'OŚWIADCZENIE O POWROCIE DO POPRZEDNIEGO NAZWISKA',
    intro:
      'Na podstawie art. 59 Kodeksu rodzinnego i opiekuńczego oświadczam, że wracam do nazwiska noszonego przed zawarciem małżeństwa.',
    sections: [
      { field: f('rozwod', 'Orzeczenie rozwodu', 'Sąd, sygnatura, data wyroku i data prawomocności.'), heading: 'Orzeczenie rozwodu' },
      { field: f('nazwiskoPrzed', 'Nazwisko przed małżeństwem', 'Nazwisko, które nosiłeś przed zawarciem małżeństwa.'), heading: 'Nazwisko przed małżeństwem' },
      { field: f('nazwiskoObecne', 'Nazwisko obecne', 'Nazwisko, które nosisz po zawarciu małżeństwa.'), heading: 'Nazwisko obecne' },
      { field: f('oswiadczenie', 'Treść oświadczenia', 'Wyraźne oświadczenie o powrocie do poprzedniego nazwiska oraz data, od której ma obowiązywać.'), heading: 'Oświadczenie' }
    ],
    requests: [
      'przyjęcie oświadczenia o powrocie do nazwiska noszonego przed zawarciem małżeństwa',
      'dokonanie odpowiednich zmian i wpisów w aktach stanu cywilnego'
    ],
    note: 'Oświadczenie dotyczy nazwiska, a nie imion; zmiana imienia wymaga odrębnego postępowania. ' + LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  })
];
