import type { LetterTemplate } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 5 — wzory oparte na formularzach oficjalnych BIP Sądu Okręgowego w Warszawie.
 *
 * Nie kopiujemy treści formularzy. Linkujemy do oficjalnego PDF i tworzymy
 * redakcyjny wzór z podstawą prawną z KPC. Formularz urzędowy jest źródłem
 * nazwy czynności i wymaganych załączników, nie tekstem ePapug.
 */

const BIP = 'https://bip.warszawa.so.gov.pl/artykul/254/102/wzory';
const KPC = 'https://api.sejm.gov.pl/eli/acts/DU/2026/468/text.pdf?type=T';
const KPC_LABEL = 'Kodeks postępowania cywilnego — tekst jednolity (API Sejmu)';
const LICENSE = 'Wzór redakcyjny ePapug; nazwa czynności za formularzem BIP. Podstawa: tekst ustawy.';

const kpc = (article: string) => ({ actSlug: 'kpc', actShort: 'KPC', article });

export const BATCH5_OFFICIAL: LetterTemplate[] = [
  buildTemplate({
    id: 'cyw5-oficjal-ubezwlasnowolnienie',
    category: 'Cywilne',
    addedIn: '2026-12-05-s5',
    title: 'Wniosek o ubezwłasnowolnienie',
    description:
      'Wniosek do sądu okręgowego o ubezwłasnowolnienie całkowite lub częściowe. Sprawdź właściwość i wymagane dokumenty w art. 544–545 KPC.',
    sourceUrl: 'https://bip.warszawa.so.gov.pl/attachments/download/19820',
    sourceLabel: 'Formularz oficjalny BIP Sądu Okręgowego w Warszawie — wniosek o ubezwłasnowolnienie',
    legalBasis: [kpc('544'), kpc('545'), kpc('546')],
    authority: 'Sąd okręgowy miejsca zamieszkania osoby, której dotyczy wniosek (art. 544 KPC).',
    deadline: 'Brak terminu ustawowego na złożenie wniosku; sprawdź art. 544–546 KPC i właściwość sądu.',
    risk: 'high',
    attachments: [
      'Odpis aktu urodzenia osoby, której dotyczy wniosek',
      'Dokumentacja medyczna lub opinia specjalisty',
      'Dokumenty potwierdzające pokrewieństwo lub podstawę wniosku'
    ],
    checklist: [
      'Ustal, czy wniosek dotyczy ubezwłasnowolnienia całkowitego czy częściowego; to różne przesłanki.',
      'Sprawdź, czy jesteś uprawniony do złożenia wniosku (art. 545 KPC).',
      'Wskaż sąd okręgowy właściwy według miejsca zamieszkania osoby, której dotyczy wniosek.',
      'Dołącz dokumentację medyczną i dowody relacji rodzinnej; sąd może dopuścić dowód z opinii biegłego.',
      'Sprawa wysokiego ryzyka — skonsultuj wniosek z prawnikiem. ePapug niczego nie składa.'
    ],
    heading: 'WNIOSEK O UBEZWSŁASNOWOLNIENIE',
    intro:
      'Na podstawie art. 544 i art. 545 Kodeksu postępowania cywilnego wnoszę o wszczęcie postępowania o ubezwłasnowolnienie osoby wskazanej niżej.',
    sections: [
      {
        field: { id: 'osoba', label: 'Osoba, której dotyczy wniosek', hint: 'Imię i nazwisko, adres, data urodzenia.', type: 'textarea', required: true },
        heading: 'Osoba, której dotyczy wniosek'
      },
      {
        field: { id: 'relacja', label: 'Podstawa uprawnienia wnioskodawcy', hint: 'Małżonek, krewny w linii prostej, rodzeństwo, przedstawiciel ustawowy — wskaż relację.', type: 'text', required: true },
        heading: 'Legitymacja wnioskodawcy'
      },
      {
        field: { id: 'okolicznosci', label: 'Okoliczności uzasadniające', hint: 'Fakty o stanie zdrowia i funkcjonowaniu osoby. Bez ocen prawnych.', type: 'textarea', required: true },
        heading: 'Uzasadnienie'
      },
      {
        field: { id: 'dowody', label: 'Dowody', hint: 'Dokumentacja medyczna, opinie, zeznania świadków.', type: 'textarea', required: true },
        heading: 'Dowody'
      }
    ],
    requests: [
      'przeprowadzenie dowodu z opinii biegłego psychiatry i psychologa',
      'przesłuchanie wskazanych świadków',
      'orzekanie zgodnie z wnioskiem po przeprowadzeniu postępowania'
    ],
    note: 'Ubezwłasnowolnienie ogranicza zdolność do czynności prawnych. To sprawa wysokiego ryzyka; potrzebna jest ocena prawnika i dokumentacja medyczna.'
  }),
  buildTemplate({
    id: 'cyw5-oficjal-uznanie-orzeczenia-zagranicznego',
    category: 'Cywilne',
    addedIn: '2026-12-05-s5',
    title: 'Wniosek o uznanie zagranicznego orzeczenia',
    description:
      'Wniosek o uznanie orzeczenia sądu państwa obcego w sprawie cywilnej. Podstawa: art. 1145–1146 KPC; sprawdź przeszkody i tryb.',
    sourceUrl: 'https://bip.warszawa.so.gov.pl/attachments/download/16011',
    sourceLabel: 'Formularz oficjalny BIP Sądu Okręgowego w Warszawie — uznanie orzeczenia zagranicznego',
    legalBasis: [kpc('1145'), kpc('1146'), kpc('1147')],
    authority: 'Sąd okręgowy właściwy według przepisów o uznaniu orzeczeń zagranicznych; sprawdź art. 1147 KPC.',
    deadline: 'Brak terminu ustawowego; sprawdź art. 1145–1147 KPC i właściwość sądu.',
    risk: 'elevated',
    attachments: [
      'Odpis orzeczenia zagranicznego z tłumaczeniem przysięgłym',
      'Dowód prawomocności orzeczenia',
      'Dokumenty potwierdzające, że nie zachodzą przeszkody z art. 1146 KPC'
    ],
    checklist: [
      'Sprawdź, czy orzeczenie jest prawomocne w państwie wydania (art. 1146 § 1 pkt 1 KPC).',
      'Ustal, czy sprawa nie należała do wyłącznej jurysdykcji sądów polskich.',
      'Dołącz tłumaczenie przysięgłe orzeczenia i dokumenty o prawomocności.',
      'Wskaż sąd okręgowy właściwy do rozpoznania wniosku.',
      'To nie jest automatyczne uznanie — sąd bada przeszkody z art. 1146 KPC.'
    ],
    heading: 'WNIOSEK O UZNANIE ORZECZENIA ZAGRANICZNEGO',
    intro:
      'Na podstawie art. 1145 i art. 1146 Kodeksu postępowania cywilnego wnoszę o uznanie orzeczenia sądu państwa obcego wskazanego niżej.',
    sections: [
      {
        field: { id: 'orzeczenie', label: 'Orzeczenie', hint: 'Sąd, sygnatura, data i przedmiot orzeczenia.', type: 'textarea', required: true },
        heading: 'Orzeczenie'
      },
      {
        field: { id: 'prawomocnosc', label: 'Prawomocność', hint: 'Data i dokument potwierdzający prawomocność w państwie wydania.', type: 'text', required: true },
        heading: 'Prawomocność'
      },
      {
        field: { id: 'przeszkody', label: 'Brak przeszkód', hint: 'Wskaż, dlaczego nie zachodzą przeszkody z art. 1146 KPC.', type: 'textarea', required: true },
        heading: 'Brak przeszkód do uznania'
      },
      {
        field: { id: 'interes', label: 'Interes prawny', hint: 'Do czego potrzebujesz uznania — np. do wpisu, świadczenia, sprawy spadkowej.', type: 'textarea', required: true },
        heading: 'Interes prawny'
      }
    ],
    requests: ['uznanie orzeczenia wskazanego we wniosku', 'dopuszczenie dowodów z dokumentów załączonych do wniosku'],
    note: 'Uznanie orzeczenia zagranicznego zależy od przesłanek z art. 1146 KPC. Sprawdź, czy nie jest potrzebne stwierdzenie wykonalności.'
  }),
  buildTemplate({
    id: 'cyw5-oficjal-stwierdzenie-wykonalnosci',
    category: 'Cywilne',
    addedIn: '2026-12-05-s5',
    title: 'Wniosek o stwierdzenie wykonalności orzeczenia zagranicznego',
    description:
      'Wniosek wierzyciela o nadanie klauzuli wykonalności orzeczeniu sądu państwa obcego. Podstawa: art. 1151 KPC.',
    sourceUrl: 'https://bip.warszawa.so.gov.pl/attachments/download/16010',
    sourceLabel: 'Formularz oficjalny BIP Sądu Okręgowego w Warszawie — stwierdzenie wykonalności',
    legalBasis: [kpc('1151'), kpc('1152'), kpc('1153')],
    authority: 'Sąd okręgowy właściwy do stwierdzenia wykonalności; sprawdź art. 1151–1153 KPC.',
    deadline: 'Brak terminu ustawowego; sprawdź art. 1151–1153 KPC.',
    risk: 'elevated',
    attachments: [
      'Odpis orzeczenia zagranicznego z tłumaczeniem przysięgłym',
      'Dowód prawomocności i wykonalności orzeczenia',
      'Dokumenty określające wierzyciela i dłużnika'
    ],
    checklist: [
      'Sprawdź, czy orzeczenie nadaje się do wykonania w państwie wydania.',
      'Wskaż wierzyciela i dłużnika oraz roszczenie podlegające wykonaniu.',
      'Dołącz tłumaczenie przysięgłe i dowód prawomocności.',
      'Pamiętaj, że stwierdzenie wykonalności to nie to samo co uznanie orzeczenia.',
      'Sprawdź, czy sprawa nie wymaga trybu z art. 1152 KPC.'
    ],
    heading: 'WNIOSEK O STWIERDZENIE WYKONALNOŚCI ORZECZENIA ZAGRANICZNEGO',
    intro:
      'Na podstawie art. 1151 Kodeksu postępowania cywilnego wnoszę o stwierdzenie wykonalności orzeczenia sądu państwa obcego przez nadanie klauzuli wykonalności.',
    sections: [
      {
        field: { id: 'orzeczenie', label: 'Orzeczenie', hint: 'Sąd, sygnatura, data, przedmiot i kwota/roszczenie.', type: 'textarea', required: true },
        heading: 'Orzeczenie'
      },
      {
        field: { id: 'wierzyciel', label: 'Wierzyciel', hint: 'Imię i nazwisko albo nazwa, adres.', type: 'textarea', required: true },
        heading: 'Wierzyciel'
      },
      {
        field: { id: 'dluźnik', label: 'Dłużnik', hint: 'Imię i nazwisko albo nazwa, adres.', type: 'textarea', required: true },
        heading: 'Dłużnik'
      },
      {
        field: { id: 'wykonalnosc', label: 'Wykonalność', hint: 'Dlaczego orzeczenie nadaje się do wykonania i nie zachodzą przeszkody.', type: 'textarea', required: true },
        heading: 'Uzasadnienie'
      }
    ],
    requests: ['stwierdzenie wykonalności orzeczenia i nadanie klauzuli wykonalności', 'dopuszczenie dowodów z dokumentów załączonych do wniosku'],
    note: 'Stwierdzenie wykonalności wymaga spełnienia przesłanek z KPC. Sprawdź, czy potrzebne jest jednoczesne uznanie orzeczenia.'
  }),
  buildTemplate({
    id: 'cyw5-oficjal-pelnomocnictwo-osoba-najblizsza',
    category: 'Cywilne',
    addedIn: '2026-12-05-s5',
    title: 'Pełnomocnictwo procesowe dla osoby najbliższej',
    description:
      'Pełnomocnictwo do reprezentowania strony w sprawie cywilnej przez osobę najbliższą. Podstawa: art. 87 KPC.',
    sourceUrl: 'https://bip.warszawa.so.gov.pl/attachments/download/15255',
    sourceLabel: 'Formularz oficjalny BIP Sądu Okręgowego w Warszawie — pełnomocnictwo procesowe',
    legalBasis: [kpc('87'), kpc('89'), kpc('91')],
    authority: 'Sąd lub organ prowadzący sprawę; pełnomocnictwo składa się do akt sprawy.',
    deadline: 'Brak terminu ustawowego; złóż przed czynnością, do której pełnomocnik ma działać.',
    risk: 'standard',
    attachments: ['Odpis pełnomocnictwa dla pełnomocnika', 'Dokument potwierdzający pokrewieństwo, jeżeli sąd tego wymaga'],
    checklist: [
      'Sprawdź, czy pełnomocnik jest osobą najbliższą w rozumieniu art. 87 KPC.',
      'Określ sprawę i zakres umocowania; nie zostawiaj zakresu blankietowo.',
      'Podpisz pełnomocnictwo osobiście; jeżeli podpisuje je pełnomocnik, dołącz dokument pełnomocnictwa.',
      'Złóż oryginał do akt i zachowaj odpis.',
      'Pełnomocnictwo procesowe nie jest tym samym co pełnomocnictwo do podpisania pisma poza sądem.'
    ],
    heading: 'PEŁNOMOCNICTWO PROCESOWE',
    intro:
      'Na podstawie art. 87 Kodeksu postępowania cywilnego ustanawiam pełnomocnikiem procesowym osobę wskazaną niżej.',
    sections: [
      {
        field: { id: 'mocodawca', label: 'Mocodawca', hint: 'Imię i nazwisko, adres, PESEL jeżeli wymagany.', type: 'textarea', required: true },
        heading: 'Mocodawca'
      },
      {
        field: { id: 'pelnomocnik', label: 'Pełnomocnik', hint: 'Imię i nazwisko, adres, relacja do mocodawcy.', type: 'textarea', required: true },
        heading: 'Pełnomocnik'
      },
      {
        field: { id: 'sprawa', label: 'Sprawa', hint: 'Sąd, sygnatura i przedmiot sprawy.', type: 'textarea', required: true },
        heading: 'Sprawa'
      },
      {
        field: { id: 'zakres', label: 'Zakres umocowania', hint: 'Wskaż czynności, np. reprezentacja na rozprawie, odbiór pism, wniesienie apelacji.', type: 'textarea', required: true },
        heading: 'Zakres umocowania'
      }
    ],
    requests: [],
    note: 'Pełnomocnictwo dla osoby najbliższej nie zwalnia z wymogu osobistego stawiennictwa, jeżeli sąd je zarządzi. Sprawdź art. 87 KPC.'
  })
];

// Zachowujemy link do katalogu BIP w jednym miejscu dla przyszłych partii.
export const OFFICIAL_TEMPLATE_SOURCE = BIP;
export const OFFICIAL_TEMPLATE_LICENSE = LICENSE;
export const OFFICIAL_KPC_SOURCE = KPC;
export const OFFICIAL_KPC_LABEL = KPC_LABEL;
