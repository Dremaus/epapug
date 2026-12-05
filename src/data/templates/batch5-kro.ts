import type { LetterTemplate } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 5 (sesja 5, 2026-12-05): Kodeks rodzinny i opiekuńczy.
 *
 * Zasady partii:
 * - każda podstawa prawna wskazuje artykuł istniejący w public/corpus/acts/kro.json;
 * - artykuły z indeksem górnym (np. 99 ze znakiem 1, 113 ze znakami 1–6) są w korpusie scalone
 *   z artykułem bazowym, dlatego cytujemy wyłącznie artykuł bazowy (99, 113), a treść opisujemy
 *   w uzasadnieniu;
 * - unikamy spraw już pokrytych w family-civil.ts i batch4.ts (alimenty, rozwód, ustalenie
 *   i zaprzeczenie ojcostwa, kontakty, zmiana władzy rodzicielskiej, rozdzielność, podział majątku,
 *   zezwolenie na czynność dotyczącą majątku dziecka);
 * - nie podajemy kwot ani opłat: ustawa o kosztach sądowych nie jest częścią korpusu.
 */

const BATCH = '2026-12-05-s5';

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
const CHILD_EMERGENCY = 'Jeżeli dziecku grozi bezpośrednie niebezpieczeństwo, dzwoń pod 112 — pismo do sądu nie zastępuje interwencji.';

const DZIECKO = f('dziecko', 'Dziecko', 'Imię, nazwisko, data urodzenia i adres dziecka.');
const UCZESTNIK = f('uczestnik', 'Drugi rodzic (uczestnik)', 'Imię, nazwisko i adres drugiego rodzica. Nie wpisuj danych, których nie znasz.');

export const BATCH5_KRO: LetterTemplate[] = [
  buildTemplate({
    id: 'rod5-bezskutecznosc-uznania-ojcostwa',
    category: 'Rodzinne',
    title: 'Pozew o ustalenie bezskuteczności uznania ojcostwa',
    description:
      'Powództwo mężczyzny, który uznał ojcostwo, matki, która je potwierdziła, albo pełnoletniego dziecka, gdy uznający nie jest ojcem. Termin roku i legitymacja: art. 78–81 KRO.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('78'), kro('79'), kro('80'), kro('82'), kro('83')],
    authority:
      'Sąd rejonowy (wydział rodzinny) — sprawy o ustalenie bezskuteczności uznania ojcostwa rozpoznaje sąd rejonowy; właściwość miejscową sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Termin roku od dnia, w którym dowiedziałeś się, że dziecko od Ciebie nie pochodzi (art. 78 § 1 KRO). Po osiągnięciu przez dziecko pełnoletności powództwo nie może być wytoczone przez matkę ani przez uznającego (art. 80 KRO).',
    risk: 'high',
    attachments: [
      'Odpis zupełny aktu urodzenia dziecka',
      'Odpis aktu uznania ojcostwa albo dokument potwierdzający wzmiankę w akcie urodzenia',
      'Dowody, kiedy dowiedziałeś się, że dziecko od Ciebie nie pochodzi',
      'Odpis pozwu dla pozwanych'
    ],
    checklist: [
      'Wskaż, kto składa pozew: mężczyzna, który uznał ojcostwo (art. 78 KRO), matka, która potwierdziła ojcostwo (art. 79 KRO), albo pełnoletnie dziecko (art. 81 KRO).',
      'Ustal datę, w której dowiedziałeś się, że dziecko od Ciebie nie pochodzi — od niej biegnie rok (art. 78 § 1 KRO).',
      'Pozew kierujesz przeciwko dziecku i matce, a gdy matka nie żyje — przeciwko dziecku (art. 82 § 1 KRO).',
      'Sprawdź, czy nie zachodzi przypadek z art. 83 KRO — po śmierci dziecka powództwo jest co do zasady niedopuszczalne.',
      'Wskaż dowody na to, że uznający nie jest ojcem, w tym wniosek o opinię biegłego z badań DNA.'
    ],
    heading: 'POZEW O USTALENIE BEZSKUTECZNOŚCI UZNANIA OJCOSTWA',
    intro:
      'Na podstawie art. 78 i art. 82 Kodeksu rodzinnego i opiekuńczego wnoszę pozew o ustalenie bezskuteczności uznania ojcostwa.',
    sections: [
      { field: f('pozwani', 'Pozwani', 'Dziecko i matka, a gdy matka nie żyje — dziecko. Imiona, nazwiska i adresy.'), heading: 'Pozwani' },
      { field: f('uznanie', 'Uznanie ojcostwa', 'Data i miejsce złożenia oświadczenia, przed kim je złożono, dane uznającego.'), heading: 'Kwestionowane uznanie' },
      { field: f('wiedza', 'Data dowiedzenia się', 'Kiedy i w jakich okolicznościach dowiedziałeś się, że dziecko od Ciebie nie pochodzi.', 'date'), heading: 'Zachowanie terminu' },
      { field: f('dowody', 'Dowody', 'Dokumenty, świadkowie, wniosek o opinię biegłego z badań DNA.'), heading: 'Dowody' }
    ],
    requests: [
      'ustalenie, że uznanie ojcostwa wskazane wyżej jest bezskuteczne',
      'przeprowadzenie dowodu z opinii biegłego z zakresu badań genetycznych (DNA)',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod5-rozwiazanie-przysposobienia',
    category: 'Rodzinne',
    title: 'Powództwo o rozwiązanie stosunku przysposobienia',
    description:
      'Z ważnych powodów przysposobiony lub przysposabiający mogą żądać rozwiązania przysposobienia; nie może ono godzić w dobro małoletniego (art. 125 KRO). Skutki i nazwisko: art. 126 KRO.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('125'), kro('126'), kro('127')],
    authority:
      'Sąd opiekuńczy (sąd rejonowy — wydział rodzinny); właściwość miejscową sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — z ważnych powodów żądanie można zgłosić w każdym czasie (art. 125 § 1 KRO). Sprawdź ograniczenie z art. 125 § 2 KRO dotyczące śmierci strony.',
    risk: 'high',
    attachments: [
      'Odpis orzeczenia o przysposobieniu',
      'Odpis skrócony aktu urodzenia przysposobionego',
      'Dokumenty potwierdzające ważne powody rozwiązania',
      'Odpis pozwu dla drugiej strony'
    ],
    checklist: [
      'Wskaż ważny powód rozwiązania — fakty i dokumenty, nie ogólne oceny (art. 125 § 1 KRO).',
      'Sprawdź, czy rozwiązanie nie pogorszy dobra małoletniego; w takim wypadku sąd go nie orzeknie (art. 125 § 1 KRO).',
      'Złóż żądanie co do nazwiska i imienia przysposobionego, jeżeli ma wrócić do poprzednich (art. 126 § 2 KRO).',
      'Pamiętaj, że powództwo może wytoczyć także prokurator (art. 127 KRO); to nie zastępuje Twojego pozwu.',
      'Sprawdź, czy nie zachodzi przypadek z art. 125 § 2 KRO — po śmierci strony rozwiązanie jest co do zasady niedopuszczalne.'
    ],
    heading: 'POZEW O ROZWIĄZANIE STOSUNKU PRZYSPOSOBIENIA',
    intro:
      'Na podstawie art. 125 § 1 Kodeksu rodzinnego i opiekuńczego wnoszę o rozwiązanie stosunku przysposobienia wskazanego niżej.',
    sections: [
      { field: f('powod', 'Powód', 'Kto żąda rozwiązania: przysposobiony czy przysposabiający. Imię, nazwisko i adres.'), heading: 'Powód' },
      { field: f('pozwany', 'Pozwany', 'Druga strona stosunku przysposobienia — imię, nazwisko i adres.'), heading: 'Pozwany' },
      { field: f('przysposobienie', 'Orzeczenie o przysposobieniu', 'Sąd, data, sygnatura i zakres skutków przysposobienia.'), heading: 'Przysposobienie' },
      { field: f('powody', 'Ważne powody', 'Co się stało i dlaczego rozwiązanie jest uzasadnione — z datami i dowodami.'), heading: 'Ważne powody' },
      { field: f('nazwisko', 'Żądanie co do nazwiska i imienia', 'Czy przysposobiony ma wrócić do poprzedniego nazwiska lub imienia. Jeżeli nie — wpisz „brak żądania”.'), heading: 'Nazwisko i imię' }
    ],
    requests: [
      'rozwiązanie stosunku przysposobienia wskazanego wyżej',
      'orzeczenie o powrocie przysposobionego do poprzedniego nazwiska i imienia, jeżeli zostało to wskazane we wniosku',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod5-ograniczenie-wladzy-rodzicielskiej',
    category: 'Rodzinne',
    title: 'Wniosek o ograniczenie władzy rodzicielskiej',
    description:
      'Gdy dobro dziecka jest zagrożone, sąd opiekuńczy wydaje odpowiednie zarządzenia (art. 109 KRO). Ograniczenie może polegać m.in. na nadzorze kuratora lub zakazie określonych czynności.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('109'), kro('107'), kro('95')],
    authority:
      'Sąd opiekuńczy (sąd rejonowy — wydział rodzinny), miejsca zamieszkania dziecka; właściwość sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — sąd wydaje zarządzenia, gdy dobro dziecka jest zagrożone (art. 109 § 1 KRO). Sprawdź, czy sprawa wymaga pilnego zabezpieczenia na czas postępowania.',
    risk: 'high',
    attachments: [
      'Odpis skrócony aktu urodzenia dziecka',
      'Dokumenty potwierdzające zagrożenie dobra dziecka',
      'Odpis wniosku dla drugiego rodzica'
    ],
    checklist: [
      'Opisz konkretne zagrożenie dobra dziecka — fakty, daty, świadkowie, dokumenty (art. 109 § 1 KRO).',
      'Wskaż zarządzenie, którego żądasz: nadzór kuratora, zakaz określonych czynności, praca z rodziną, skierowanie do specjalisty (art. 109 § 2 KRO).',
      'Pamiętaj, że ograniczenie nie pozbawia władzy rodzicielskiej — rodzice nadal wykonują ją w pozostałym zakresie (art. 109 § 2 KRO).',
      'Wyjaśnij, dlaczego proponowane zarządzenia służą dobru dziecka, a nie tylko jednej ze stron.',
      CHILD_EMERGENCY
    ],
    heading: 'WNIOSEK O OGRANICZENIE WŁADZY RODZICIELSKIEJ',
    intro:
      'Na podstawie art. 109 Kodeksu rodzinnego i opiekuńczego wnoszę o ograniczenie władzy rodzicielskiej nad małoletnim wskazanym niżej i wydanie odpowiednich zarządzeń.',
    sections: [
      { field: DZIECKO, heading: 'Dziecko' },
      { field: UCZESTNIK, heading: 'Uczestnik' },
      { field: f('zagrozenie', 'Zagrożenie dobra dziecka', 'Co konkretnie zagraża dziecku, od kiedy i jakie są tego dowody.'), heading: 'Zagrożenie' },
      { field: f('zarzadzenia', 'Wnioskowane zarządzenia', 'Np. stały nadzór kuratora, zakaz określonych czynności, skierowanie rodziców do specjalisty — jedno lub kilka.'), heading: 'Wnioskowane zarządzenia' },
      { field: f('dotychczas', 'Dotychczasowe ustalenia', 'Czy sąd wcześniej wydał zarządzenia, jaka była pomoc rodziny. Jeżeli brak — wpisz „brak”.'), heading: 'Dotychczasowe ustalenia' }
    ],
    requests: [
      'ograniczenie władzy rodzicielskiej nad małoletnim w sposób wskazany we wniosku',
      'wydanie zarządzeń wskazanych we wniosku',
      'przeprowadzenie dowodów wskazanych w uzasadnieniu'
    ],
    note: 'Wniosek nie zastępuje zawiadomienia o zagrożeniu dziecka. ' + LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod5-pozbawienie-wladzy-rodzicielskiej',
    category: 'Rodzinne',
    title: 'Wniosek o pozbawienie władzy rodzicielskiej',
    description:
      'Pozbawienie władzy rodzicielskiej przy trwałej przeszkodzie, nadużywaniu władzy lub rażącym zaniedbaniu obowiązków względem dziecka (art. 111 KRO). Może dotyczyć jednego rodzica.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('111'), kro('109'), kro('94')],
    authority:
      'Sąd opiekuńczy (sąd rejonowy — wydział rodzinny), miejsca zamieszkania dziecka; właściwość sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — przesłanki określa art. 111 § 1 KRO. Sprawdź, czy zachodzi pilna potrzeba zabezpieczenia dobra dziecka na czas postępowania.',
    risk: 'high',
    attachments: [
      'Odpis skrócony aktu urodzenia dziecka',
      'Dokumenty potwierdzające trwałą przeszkodę, nadużywanie władzy lub rażące zaniedbanie',
      'Odpis wniosku dla drugiego rodzica'
    ],
    checklist: [
      'Wskaż przesłankę: trwała przeszkoda w wykonywaniu władzy, nadużywanie władzy albo rażące zaniedbanie obowiązków (art. 111 § 1 KRO).',
      'Opisz, jakie działania i pomoc podejmowano wcześniej oraz dlaczego nie przyniosły skutku (art. 111 § 1a KRO).',
      'Pozbawienie może dotyczyć tylko jednego rodzica — wskaż, którego (art. 111 § 1 KRO).',
      'Pamiętaj, że po ustaniu przyczyny sąd może przywrócić władzę rodzicielską (art. 111 § 2 KRO).',
      CHILD_EMERGENCY
    ],
    heading: 'WNIOSEK O POZBAWIENIE WŁADZY RODZICIELSKIEJ',
    intro:
      'Na podstawie art. 111 Kodeksu rodzinnego i opiekuńczego wnoszę o pozbawienie władzy rodzicielskiej nad małoletnim wskazanym niżej.',
    sections: [
      { field: DZIECKO, heading: 'Dziecko' },
      { field: UCZESTNIK, heading: 'Uczestnik' },
      {
        field: f('przeslanka', 'Przesłanka pozbawienia', 'Wybierz przesłankę, która odpowiada stanowi faktycznemu.', 'select', [
          'trwała przeszkoda w wykonywaniu władzy rodzicielskiej',
          'nadużywanie władzy rodzicielskiej',
          'rażące zaniedbanie obowiązków względem dziecka'
        ]),
        heading: 'Przesłanka'
      },
      { field: f('wczesniejsze', 'Wcześniejsze działania i pomoc', 'Jakie zarządzenia, pomoc lub praca z rodziną były stosowane i z jakim skutkiem.'), heading: 'Wcześniejsze działania' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Fakty, daty i dowody na każdą okoliczność.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'pozbawienie władzy rodzicielskiej nad małoletnim wskazanym we wniosku',
      'przeprowadzenie dowodów wskazanych w uzasadnieniu'
    ],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod5-zawieszenie-wladzy-rodzicielskiej',
    category: 'Rodzinne',
    title: 'Wniosek o zawieszenie władzy rodzicielskiej',
    description:
      'W razie przemijającej przeszkody w wykonywaniu władzy rodzicielskiej sąd opiekuńczy może orzec jej zawieszenie (art. 110 KRO). Zawieszenie uchyla się, gdy przyczyna odpadnie.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('110'), kro('94'), kro('111')],
    authority:
      'Sąd opiekuńczy (sąd rejonowy — wydział rodzinny), miejsca zamieszkania dziecka; właściwość sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — zawieszenie orzeka się na czas przemijającej przeszkody (art. 110 § 1 KRO). Sprawdź, czy przeszkoda nie jest trwała.',
    risk: 'high',
    attachments: [
      'Odpis skrócony aktu urodzenia dziecka',
      'Dokumenty potwierdzające przemijającą przeszkodę (np. zaświadczenie lekarskie, dokument pobytu)',
      'Odpis wniosku dla drugiego rodzica'
    ],
    checklist: [
      'Opisz przemijającą przeszkodę i jej przewidywany czas trwania (art. 110 § 1 KRO).',
      'Wskaż, kto w tym czasie sprawuje pieczę nad dzieckiem i na jakiej podstawie.',
      'Pamiętaj, że zawieszenie uchyla się, gdy przyczyna odpadnie (art. 110 § 2 KRO).',
      'Jeżeli przeszkoda jest trwała, rozważ wniosek o pozbawienie władzy rodzicielskiej (art. 111 KRO) — to inna przesłanka.',
      'Zabezpiecz sprawy majątkowe dziecka na czas zawieszenia.'
    ],
    heading: 'WNIOSEK O ZAWIESZENIE WŁADZY RODZICIELSKIEJ',
    intro:
      'Na podstawie art. 110 § 1 Kodeksu rodzinnego i opiekuńczego wnoszę o zawieszenie władzy rodzicielskiej nad małoletnim wskazanym niżej.',
    sections: [
      { field: DZIECKO, heading: 'Dziecko' },
      { field: UCZESTNIK, heading: 'Uczestnik' },
      { field: f('przeszkoda', 'Przemijająca przeszkoda', 'Na czym polega przeszkoda, od kiedy trwa i kiedy ma się skończyć.'), heading: 'Przeszkoda' },
      { field: f('piecza', 'Piecza w czasie zawieszenia', 'Kto zajmie się dzieckiem i gdzie będzie przebywać.'), heading: 'Piecza' },
      { field: f('czas', 'Przewidywany czas zawieszenia', 'Konkretny okres albo zdarzenie, po którym przeszkoda odpadnie.', 'text') }
    ],
    requests: [
      'zawieszenie władzy rodzicielskiej nad małoletnim na czas wskazany we wniosku',
      'przeprowadzenie dowodów wskazanych w uzasadnieniu'
    ],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod5-ograniczenie-kontaktow',
    category: 'Rodzinne',
    title: 'Wniosek o ograniczenie lub zakaz kontaktów z dzieckiem',
    description:
      'Sąd opiekuńczy ograniczy kontakty, jeżeli wymaga tego dobro dziecka, a w razie poważnego zagrożenia może zakazać ich utrzymywania (art. 113 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('113'), kro('109')],
    authority:
      'Sąd opiekuńczy (sąd rejonowy — wydział rodzinny), miejsca zamieszkania dziecka; właściwość sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — sąd ogranicza kontakty, jeżeli wymaga tego dobro dziecka (art. 113 KRO). Sprawdź, czy sprawa wymaga pilnego zabezpieczenia.',
    risk: 'high',
    attachments: [
      'Odpis skrócony aktu urodzenia dziecka',
      'Dokumenty potwierdzające zagrożenie dobra dziecka',
      'Odpis wniosku dla drugiego rodzica'
    ],
    checklist: [
      'Opisz konkretne zdarzenia, w których kontakty zagrażały dobru dziecka — z datami i dowodami (art. 113 KRO).',
      'Wybierz środek: zakaz spotkań, zakaz zabierania dziecka, kontakty tylko w obecności osoby wskazanej przez sąd, ograniczenie do porozumiewania się na odległość.',
      'Zakaz kontaktów orzeka się, gdy ich utrzymywanie poważnie zagraża dobru dziecka lub je narusza (art. 113 KRO).',
      'Wskaż, komu kontakty mają zostać ograniczone — rodzicowi, a także innym osobom, jeżeli sprawowały pieczę nad dzieckiem.',
      CHILD_EMERGENCY
    ],
    heading: 'WNIOSEK O OGRANICZENIE LUB ZAKAZ KONTAKTÓW Z DZIECKIEM',
    intro:
      'Na podstawie art. 113 Kodeksu rodzinnego i opiekuńczego wnoszę o ograniczenie kontaktów z małoletnim wskazanym niżej w sposób opisany we wniosku.',
    sections: [
      { field: DZIECKO, heading: 'Dziecko' },
      { field: UCZESTNIK, heading: 'Uczestnik' },
      { field: f('zdarzenia', 'Zagrożenie i zdarzenia', 'Co się wydarzyło, kiedy i kto był świadkiem. Fakty, nie oceny.'), heading: 'Zagrożenie' },
      {
        field: f('srodek', 'Wnioskowany środek', 'Wybierz środek odpowiadający zagrożeniu.', 'select', [
          'zakaz spotykania się z dzieckiem',
          'zakaz zabierania dziecka poza miejsce stałego pobytu',
          'kontakty tylko w obecności drugiego rodzica, opiekuna, kuratora lub innej osoby wskazanej przez sąd',
          'ograniczenie kontaktów do określonych sposobów porozumiewania się na odległość',
          'zakaz porozumiewania się na odległość',
          'zakaz wszelkich kontaktów'
        ]),
        heading: 'Wnioskowany środek'
      },
      { field: f('dowody', 'Dowody', 'Dokumenty, świadkowie, nagrania, opinie specjalistów.'), heading: 'Dowody' }
    ],
    requests: [
      'ograniczenie kontaktów z małoletnim w sposób wskazany we wniosku',
      'przeprowadzenie dowodów wskazanych w uzasadnieniu'
    ],
    note: 'Ograniczenie kontaktów nie oznacza pozbawienia władzy rodzicielskiej. ' + LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod5-zmiana-orzeczenia-o-kontaktach',
    category: 'Rodzinne',
    title: 'Wniosek o zmianę orzeczenia w sprawie kontaktów z dzieckiem',
    description:
      'Sąd opiekuńczy może zmienić rozstrzygnięcie w sprawie kontaktów, jeżeli wymaga tego dobro dziecka (art. 113 KRO). Wskaż dotychczasowe orzeczenie i zmianę okoliczności.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('113'), kro('107'), kro('106')],
    authority:
      'Sąd opiekuńczy, który wydał dotychczasowe rozstrzygnięcie; właściwość sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — sąd może zmienić rozstrzygnięcie w sprawie kontaktów, jeżeli wymaga tego dobro dziecka (art. 113 KRO). Sprawdź, czy zmiana nie wymaga zabezpieczenia.',
    risk: 'high',
    attachments: [
      'Odpis dotychczasowego orzeczenia o kontaktach',
      'Odpis skrócony aktu urodzenia dziecka',
      'Dowody zmiany okoliczności',
      'Odpis wniosku dla drugiego rodzica'
    ],
    checklist: [
      'Podaj sygnaturę i datę dotychczasowego orzeczenia o kontaktach.',
      'Opisz, co zmieniło się od tego czasu — fakty i dokumenty (art. 113 KRO).',
      'Zaproponuj nowy harmonogram: dni, godziny, święta, wakacje, kontakt na odległość.',
      'Wyjaśnij, dlaczego zmiana służy dobru dziecka, a nie tylko wygodzie rodzica.',
      'Sprawdź, czy drugi rodzic zgadza się na zmianę — zgodny wniosek może uprościć postępowanie (art. 107 § 3 KRO).'
    ],
    heading: 'WNIOSEK O ZMIANĘ ORZECZENIA W SPRAWIE KONTAKTÓW',
    intro:
      'Na podstawie art. 113 Kodeksu rodzinnego i opiekuńczego wnoszę o zmianę dotychczasowego rozstrzygnięcia w sprawie kontaktów z małoletnim wskazanym niżej.',
    sections: [
      { field: DZIECKO, heading: 'Dziecko' },
      { field: UCZESTNIK, heading: 'Uczestnik' },
      { field: f('dotychczas', 'Dotychczasowe orzeczenie', 'Sąd, sygnatura, data i treść rozstrzygnięcia o kontaktach.'), heading: 'Dotychczasowe orzeczenie' },
      { field: f('zmiana', 'Zmiana okoliczności', 'Co się zmieniło od wydania orzeczenia i jakie są tego dowody.'), heading: 'Zmiana okoliczności' },
      { field: f('harmonogram', 'Proponowany harmonogram', 'Dni i godziny kontaktów, miejsce, święta, wakacje, kontakt telefoniczny lub elektroniczny.'), heading: 'Proponowany harmonogram' }
    ],
    requests: [
      'zmianę rozstrzygnięcia w sprawie kontaktów w sposób wskazany we wniosku',
      'przeprowadzenie dowodów wskazanych w uzasadnieniu'
    ],
    note: LAWYER,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod5-przysposobienie',
    category: 'Rodzinne',
    title: 'Wniosek o przysposobienie dziecka',
    description:
      'Przysposobienie następuje przez orzeczenie sądu opiekuńczego na żądanie przysposabiającego (art. 117 KRO). Wymagane są kwalifikacje, zgody i wysłuchanie dziecka (art. 114–119 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('114'), kro('116'), kro('117'), kro('118'), kro('119'), kro('121'), kro('124')],
    authority:
      'Sąd opiekuńczy (sąd rejonowy — wydział rodzinny); właściwość miejscową sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu na złożenie wniosku. Sprawdź, czy uzyskano zgody wymagane przez art. 118 i art. 119 KRO oraz czy nie zachodzi wyłączenie z art. 116 KRO.',
    risk: 'high',
    attachments: [
      'Odpis skrócony aktu urodzenia dziecka',
      'Odpis aktu małżeństwa przysposabiających, jeżeli przysposabiają wspólnie',
      'Zgody rodziców albo dokumenty wskazujące, dlaczego zgoda nie jest wymagana (art. 119 KRO)',
      'Opinia kwalifikacyjna i świadectwo szkolenia, jeżeli są wymagane',
      'Odpis wniosku dla uczestników'
    ],
    checklist: [
      'Sprawdź wymagania z art. 114 KRO: pełna zdolność do czynności prawnych, kwalifikacje osobiste i odpowiednia różnica wieku.',
      'Przysposobienie przez jednego z małżonków wymaga zgody drugiego małżonka, chyba że zachodzi wyjątek (art. 116 KRO).',
      'Do przysposobienia potrzebna jest zgoda rodziców, chyba że są pozbawieni władzy rodzicielskiej, nieznani albo porozumienie napotyka trudne przeszkody (art. 119 § 1 KRO).',
      'Dziecko, które ukończyło trzynaście lat, musi wyrazić zgodę; młodszego sąd wysłuchuje, jeżeli może pojąć znaczenie przysposobienia (art. 118 KRO).',
      'Wskaż, czy przysposobienie ma mieć skutki pełne, czy ograniczone (art. 124 KRO) — to wymaga analizy prawnej.'
    ],
    heading: 'WNIOSEK O PRZYSPOSOBIENIE DZIECKA',
    intro:
      'Na podstawie art. 117 § 1 Kodeksu rodzinnego i opiekuńczego wnoszę o przysposobienie małoletniego wskazanego niżej.',
    sections: [
      { field: f('przysposabiany', 'Dziecko (przysposabiany)', 'Imię, nazwisko, data i miejsce urodzenia, adres.'), heading: 'Przysposabiany' },
      { field: f('przysposabiajacy', 'Przysposabiający', 'Imiona, nazwiska, adresy i stosunek do dziecka. Jeżeli małżonkowie — dane obojga.'), heading: 'Przysposabiający' },
      { field: f('zgody', 'Zgody i stanowiska', 'Zgoda rodziców, opiekuna, drugiego małżonka i dziecka; jeżeli jej brak — dlaczego nie jest wymagana.'), heading: 'Zgody' },
      { field: f('kwalifikacje', 'Kwalifikacje i przygotowanie', 'Doświadczenie, warunki mieszkaniowe, opinia kwalifikacyjna, ukończone szkolenie.'), heading: 'Kwalifikacje' },
      {
        field: f('skutki', 'Żądany zakres skutków', 'Wybierz zakres odpowiadający sytuacji.', 'select', [
          'przysposobienie o skutkach pełnych',
          'przysposobienie o skutkach ograniczonych'
        ]),
        heading: 'Zakres skutków'
      }
    ],
    requests: [
      'orzeczenie przysposobienia dziecka wskazanego we wniosku',
      'przeprowadzenie dowodów wskazanych w uzasadnieniu'
    ],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod5-uniewaznienie-malzenstwa',
    category: 'Rodzinne',
    title: 'Pozew o unieważnienie małżeństwa z powodu bigamii',
    description:
      'Unieważnienia małżeństwa zawartego mimo pozostawania w poprzednim związku może żądać każdy, kto ma interes prawny (art. 13 KRO). Granice i skutki: art. 17, 18 i 20 KRO.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('13'), kro('17'), kro('18'), kro('20')],
    authority:
      'Sąd okręgowy — sprawy o unieważnienie małżeństwa; właściwość miejscową sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu na wytoczenie powództwa. Sprawdź ograniczenia z art. 18 KRO — co do zasady nie można unieważnić małżeństwa po jego ustaniu, z wyjątkami.',
    risk: 'high',
    attachments: [
      'Odpis zupełny aktu małżeństwa, którego dotyczy pozew',
      'Dowód pozostawania w poprzednim związku małżeńskim (odpis aktu małżeństwa albo akt zgonu)',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wykaż, że w chwili zawarcia małżeństwa pozwany pozostawał w poprzednim związku małżeńskim (art. 13 § 1 KRO).',
      'Ustal, czy masz interes prawny — legitymacja z art. 13 § 2 KRO jest szersza niż u samych małżonków.',
      'Sprawdź, czy poprzednie małżeństwo już ustało; to może zamknąć drogę do unieważnienia (art. 13 § 3 KRO).',
      'Pamiętaj o art. 18 KRO: po ustaniu małżeństwa unieważnienie jest co do zasady niedopuszczalne, z wyjątkami.',
      'Wskaż, czy żądasz orzeczenia o złej wierze małżonka (art. 20 KRO).'
    ],
    heading: 'POZEW O UNIEWAŻNIENIE MAŁŻEŃSTWA',
    intro:
      'Na podstawie art. 13 § 2 w związku z art. 17 Kodeksu rodzinnego i opiekuńczego wnoszę pozew o unieważnienie małżeństwa wskazanego niżej.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię, nazwisko i adres małżonka, którego dotyczy żądanie.'), heading: 'Pozwany' },
      { field: f('malzenstwo', 'Małżeństwo do unieważnienia', 'Data i miejsce zawarcia, numer aktu małżeństwa.'), heading: 'Małżeństwo' },
      { field: f('poprzednie', 'Poprzedni związek małżeński', 'Kiedy zawarto poprzednie małżeństwo, czy i kiedy ustało — z dokumentami.'), heading: 'Poprzedni związek' },
      { field: f('interes', 'Interes prawny', 'Dlaczego masz interes prawny w unieważnieniu tego małżeństwa.'), heading: 'Interes prawny' },
      {
        field: f('zlaWiara', 'Żądanie co do złej wiary', 'Czy chcesz, aby sąd orzekł o złej wierze małżonka.', 'select', [
          'nie żądam orzeczenia o złej wierze',
          'żądanie orzeczenia, że pozwany zawarł małżeństwo w złej wierze'
        ]),
        heading: 'Zła wiara'
      }
    ],
    requests: [
      'unieważnienie małżeństwa wskazanego wyżej',
      'orzeczenie o złej wierze pozwanego, jeżeli zostało to wskazane we wniosku',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod5-reprezentant-dziecka',
    category: 'Rodzinne',
    title: 'Wniosek o ustanowienie reprezentanta dziecka',
    description:
      'Gdy żadne z rodziców nie może reprezentować dziecka, sąd opiekuńczy ustanawia reprezentanta dziecka (art. 99 KRO). Reprezentant działa w sprawie wskazanej przez sąd.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('99'), kro('98')],
    authority:
      'Sąd opiekuńczy (sąd rejonowy — wydział rodzinny); właściwość sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — sąd ustanawia reprezentanta, gdy zachodzi potrzeba reprezentacji (art. 99 § 1 KRO). Sprawdź, czy sprawa główna nie ma własnego terminu, którego nie można przegapić.',
    risk: 'high',
    attachments: [
      'Odpis skrócony aktu urodzenia dziecka',
      'Dokumenty wskazujące, dlaczego żadne z rodziców nie może reprezentować dziecka',
      'Odpis wniosku dla uczestników'
    ],
    checklist: [
      'Wyjaśnij, dlaczego żadne z rodziców nie może reprezentować dziecka — np. czynność między dzieckiem a rodzicem (art. 98 § 2 KRO) albo konflikt interesów (art. 99 § 1 KRO).',
      'Wskaż sprawę, w której reprezentacja jest potrzebna, i podaj jej sygnaturę.',
      'Zaproponuj osobę na reprezentanta — najlepiej adwokata lub radcę prawnego ze znajomością spraw dziecka.',
      'Pamiętaj, że reprezentant nie zastępuje rodzica w bieżącej pieczy — działa w konkretnej sprawie.',
      'Sprawdź, czy w sprawie nie wystarczy pełnomocnictwo rodzica.'
    ],
    heading: 'WNIOSEK O USTANOWIENIE REPREZENTANTA DZIECKA',
    intro:
      'Na podstawie art. 99 § 1 Kodeksu rodzinnego i opiekuńczego wnoszę o ustanowienie reprezentanta dziecka dla małoletniego wskazanego niżej.',
    sections: [
      { field: DZIECKO, heading: 'Dziecko' },
      { field: f('sprawa', 'Sprawa wymagająca reprezentacji', 'Czego dotyczy sprawa, przed jakim sądem lub organem i jaka jest sygnatura.'), heading: 'Sprawa' },
      { field: f('przeszkoda', 'Przeszkoda w reprezentacji przez rodziców', 'Dlaczego żadne z rodziców nie może działać za dziecko — fakty i dokumenty.'), heading: 'Przeszkoda' },
      { field: f('kandydat', 'Proponowany reprezentant', 'Imię, nazwisko, zawód i adres osoby proponowanej na reprezentanta.'), heading: 'Kandydat' }
    ],
    requests: [
      'ustanowienie reprezentanta dziecka dla małoletniego wskazanego we wniosku',
      'określenie zakresu czynności reprezentanta wskazanego we wniosku'
    ],
    note: LAWYER,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod5-ustanowienie-opiekuna',
    category: 'Rodzinne',
    title: 'Wniosek o ustanowienie opiekuna dla małoletniego',
    description:
      'Opiekę ustanawia się, gdy żadnemu z rodziców nie przysługuje władza rodzicielska albo rodzice są nieznani (art. 94 i 145 KRO). Opiekunem powinna być osoba wskazana przez rodziców (art. 149 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('94'), kro('145'), kro('148'), kro('149'), kro('153')],
    authority:
      'Sąd opiekuńczy (sąd rejonowy — wydział rodzinny), miejsca zamieszkania dziecka; właściwość sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — opiekę ustanawia sąd opiekuńczy, skoro tylko poweźmie wiadomość o prawnym powodzie (art. 145 § 2 KRO). Sprawdź, czy dziecko nie wymaga pilnej pieczy.',
    risk: 'high',
    attachments: [
      'Odpis skrócony aktu urodzenia dziecka',
      'Odpis aktu zgonu rodziców albo orzeczenia o pozbawieniu władzy rodzicielskiej',
      'Oświadczenie kandydata na opiekuna',
      'Odpis wniosku dla uczestników'
    ],
    checklist: [
      'Wykaż, że zachodzi wypadek z art. 94 § 3 lub art. 145 KRO — żadne z rodziców nie ma władzy rodzicielskiej albo rodzice są nieznani.',
      'Wskaż kandydata na opiekuna; sąd ustanawia przede wszystkim osobę wskazaną przez rodziców (art. 149 § 1 KRO).',
      'Sprawdź, czy kandydat nie podlega wyłączeniu z art. 148 KRO.',
      'Pamiętaj, że opiekun obejmuje opiekę przez złożenie przyrzeczenia przed sądem (art. 153 KRO).',
      'Wskaż, czy opieka ma być sprawowana wspólnie przez małżonków (art. 146 KRO).'
    ],
    heading: 'WNIOSEK O USTANOWIENIE OPIEKUNA',
    intro:
      'Na podstawie art. 145 § 2 Kodeksu rodzinnego i opiekuńczego wnoszę o ustanowienie opiekuna dla małoletniego wskazanego niżej.',
    sections: [
      { field: DZIECKO, heading: 'Dziecko' },
      { field: f('rodzice', 'Rodzice i ich sytuacja', 'Dane rodziców oraz dlaczego żadne z nich nie sprawuje władzy rodzicielskiej.'), heading: 'Rodzice' },
      { field: f('kandydat', 'Kandydat na opiekuna', 'Imię, nazwisko, adres, stopień pokrewieństwa lub relacja z dzieckiem, oświadczenie o gotowości.'), heading: 'Kandydat' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego ustanowienie opiekuna jest konieczne i dlaczego kandydat daje rękojmię należytej opieki.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'ustanowienie opiekuna dla małoletniego wskazanego we wniosku',
      'wyznaczenie kandydata wskazanego we wniosku na opiekuna'
    ],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod5-zezwolenie-malzenstwo-maloletniej',
    category: 'Rodzinne',
    title: 'Wniosek o zezwolenie na zawarcie małżeństwa przez małoletnią kobietę',
    description:
      'Sąd opiekuńczy może z ważnych powodów zezwolić kobiecie, która ukończyła szesnaście lat, na zawarcie małżeństwa, jeżeli będzie to zgodne z dobrem założonej rodziny (art. 10 § 1 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('10')],
    authority:
      'Sąd opiekuńczy (sąd rejonowy — wydział rodzinny); właściwość sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — zezwolenia udziela sąd opiekuńczy z ważnych powodów (art. 10 § 1 KRO). Sprawdź, czy nie zachodzą inne przeszkody do zawarcia małżeństwa.',
    risk: 'high',
    attachments: [
      'Odpis skrócony aktu urodzenia wnioskodawczyni',
      'Oświadczenie drugiej osoby o zamiarze zawarcia małżeństwa',
      'Zaświadczenie o ciąży lub odpis aktu urodzenia dziecka, jeżeli dotyczy',
      'Odpis wniosku dla uczestników'
    ],
    checklist: [
      'Sprawdź, czy wnioskodawczyni ukończyła szesnaście lat (art. 10 § 1 KRO).',
      'Wykaż ważne powody — np. ciąża, urodzenie dziecka, długotrwały związek — i wyjaśnij, dlaczego małżeństwo będzie zgodne z dobrem założonej rodziny (art. 10 § 1 KRO).',
      'Dołącz oświadczenie drugiej osoby o zamiarze zawarcia małżeństwa.',
      'Pamiętaj, że zezwolenie dotyczy konkretnej osoby i konkretnego małżeństwa.',
      'Sprawdź, czy nie zachodzą inne przeszkody do zawarcia małżeństwa.'
    ],
    heading: 'WNIOSEK O ZEZWOLENIE NA ZAWARCIE MAŁŻEŃSTWA',
    intro:
      'Na podstawie art. 10 § 1 Kodeksu rodzinnego i opiekuńczego wnoszę o zezwolenie na zawarcie małżeństwa przez małoletnią wskazaną niżej.',
    sections: [
      { field: f('wnioskodawczyni', 'Wnioskodawczyni', 'Imię, nazwisko, data urodzenia i adres.'), heading: 'Wnioskodawczyni' },
      { field: f('partner', 'Druga osoba', 'Imię, nazwisko, data urodzenia i adres osoby, z którą ma być zawarte małżeństwo.'), heading: 'Druga osoba' },
      { field: f('powody', 'Ważne powody', 'Okoliczności uzasadniające zezwolenie — fakty i dokumenty.'), heading: 'Ważne powody' },
      { field: f('dobroRodziny', 'Dobro założonej rodziny', 'Jakie warunki zapewni ta rodzina i dlaczego małżeństwo jest w jej dobru.'), heading: 'Dobro założonej rodziny' }
    ],
    requests: ['zezwolenie na zawarcie małżeństwa przez wnioskodawczynię z osobą wskazaną we wniosku'],
    note: 'Zezwolenie sądu nie zastępuje innych dokumentów wymaganych przed kierownikiem urzędu stanu cywilnego. ' + LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  })
];
