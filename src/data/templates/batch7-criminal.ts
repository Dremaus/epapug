import type { LetterTemplate } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 7 (sesja 7, 2026-12-05): Kodeks karny wykonawczy, Kodeks postępowania
 * w sprawach o wykroczenia oraz Kodeks karny skarbowy.
 *
 * Zasady partii:
 * - wyłącznie artykuły z public/corpus/acts/{kkw,kpk-wykroczenia,kks}.json;
 * - brak kwot i opłat — pisma nie wyliczają grzywien ani zapomóg;
 * - terminy tylko wtedy, gdy wynikają z treści cytowanego artykułu; inaczej „sprawdź”;
 * - brak duplikatów z criminal.ts, criminal-s3.ts, batch5-criminal.ts, batch6-criminal.ts,
 *   batch5-public.ts i batch6-public.ts (m.in. skarga na decyzję dyrektora zakładu karnego,
 *   przepustka, zażalenie na niewniesienie wniosku o ukaranie, wyłączenie jawności rozprawy,
 *   wznowienie postępowania karnego, odroczenie i przerwa w karze pozbawienia wolności,
 *   warunkowe zwolnienie, dozór elektroniczny, raty grzywny, zatarcie skazania).
 *
 * Akty kk, kw, kpk (Kodeks postępowania karnego) i ppsa pominięto: w zakresie karnym i podatkowym nie pozostał
 * odrębny instrument, którego nie wyczerpywałyby istniejące wzory (m.in. skarga do WSA
 * i wstrzymanie wykonania decyzji podatkowej).
 */

const BATCH = '2026-12-05-s7';

const KKW = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1307/text.pdf?type=T';
const KKW_LABEL = 'Kodeks karny wykonawczy — tekst jednolity Dz.U. 2026 poz. 1307 (API Sejmu)';
const KPKW = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1336/text.pdf?type=T';
const KPKW_LABEL = 'Kodeks postępowania w sprawach o wykroczenia — tekst jednolity Dz.U. 2026 poz. 1336 (API Sejmu)';
const KKS = 'https://api.sejm.gov.pl/eli/acts/DU/2025/633/text.pdf?type=T';
const KKS_LABEL = 'Kodeks karny skarbowy — tekst jednolity Dz.U. 2025 poz. 633 (API Sejmu)';

const kkw = (article: string) => ({ actSlug: 'kkw', actShort: 'KKW', article });
const kpkw = (article: string) => ({ actSlug: 'kpk-wykroczenia', actShort: 'KPKW', article });
const kks = (article: string) => ({ actSlug: 'kks', actShort: 'KKS', article });

type Field = LetterTemplate['fields'][number];

function f(
  id: string,
  label: string,
  hint: string,
  type: Field['type'] = 'textarea',
  options?: string[]
): Field {
  return { id, label, hint, type, required: true, ...(options ? { options } : {}) };
}

const LAWYER = 'Sprawa wysokiego ryzyka — skonsultuj pismo z adwokatem lub radcą prawnym.';

export const BATCH7_CRIMINAL: LetterTemplate[] = [
  // ——— Kodeks karny wykonawczy ———
  buildTemplate({
    id: 'karne7-kkw-watpliwosci-wykonanie',
    category: 'Karne',
    title: 'Wniosek o rozstrzygnięcie wątpliwości co do wykonania orzeczenia lub obliczenia kary',
    description:
      'Wniosek skazanego lub innej osoby, której orzeczenie bezpośrednio dotyczy, o rozstrzygnięcie wątpliwości wykonawczych i zarzutów do obliczenia kary (art. 13 § 1 KKW).',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('13'), kkw('6')],
    authority: 'Sąd, który wydał orzeczenie w pierwszej instancji',
    deadline:
      'Brak terminu w art. 13 § 1 KKW; wniosek można złożyć w każdym czasie, gdy pojawi się wątpliwość — sprawdź sygnaturę i etap wykonania kary.',
    risk: 'elevated',
    attachments: [
      'Odpis wyroku lub postanowienia, którego dotyczy wątpliwość',
      'Dokumenty potwierdzające sposób obliczenia kary lub okresy zaliczone na poczet kary',
      'Korespondencja z organem wykonującym orzeczenie, jeżeli ją masz'
    ],
    checklist: [
      'Wskaż konkretną wątpliwość albo błąd w obliczeniu kary, a nie ogólną ocenę orzeczenia.',
      'Podaj sygnaturę, datę orzeczenia i rodzaj orzeczonej kary.',
      'Wyjaśnij, jak według ciebie należy obliczyć karę lub rozstrzygnąć wątpliwość.',
      'Dołącz dokumenty potwierdzające wskazane okresy i obliczenia.',
      'Pamiętaj, że na postanowienie sądu przysługuje zażalenie (art. 13 § 1 KKW).'
    ],
    heading: 'WNIOSEK O ROZSTRZYGNIĘCIE WĄTPLIWOŚCI CO DO WYKONANIA ORZECZENIA',
    intro:
      'Na podstawie art. 13 § 1 Kodeksu karnego wykonawczego wnoszę o rozstrzygnięcie wątpliwości co do wykonania orzeczenia lub zarzutów co do obliczenia kary.',
    sections: [
      {
        field: f('orzeczenie', 'Orzeczenie', 'Sąd, sygnatura, data i rodzaj orzeczonej kary lub środka.'),
        heading: 'Orzeczenie'
      },
      {
        field: f(
          'watpliwosc',
          'Wątpliwość lub zarzut obliczenia',
          'Opisz, czego dokładnie dotyczy wątpliwość: okresu, zaliczenia, wymiaru kary albo sposobu wykonania.'
        ),
        heading: 'Wątpliwość'
      },
      {
        field: f(
          'stanowisko',
          'Twoje stanowisko',
          'Wskaż, jak należy rozstrzygnąć wątpliwość lub obliczyć karę. Podaj daty i okresy, nie tylko ogólną ocenę.'
        ),
        heading: 'Stanowisko'
      },
      {
        field: f('dowody', 'Dowody', 'Wymień dokumenty potwierdzające Twoje obliczenia lub opisany sposób wykonania.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'rozstrzygnięcie wątpliwości co do wykonania orzeczenia',
      'dokonanie obliczenia kary zgodnie ze wskazanym stanowiskiem'
    ],
    note:
      'postanowienie sądu w przedmiocie art. 13 § 1 KKW podlega zaskarżeniu zażaleniem; wniosek nie wstrzymuje wykonania kary. ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne7-kkw-odroczenie-kow',
    category: 'Karne',
    title: 'Wniosek o odroczenie wykonania kary ograniczenia wolności',
    description:
      'Wniosek skazanego o odroczenie wykonania kary ograniczenia wolności na czas do 6 miesięcy, gdy natychmiastowe wykonanie kary pociągnęłoby dla niego lub jego rodziny zbyt ciężkie skutki (art. 62 § 1 KKW).',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('62'), kkw('6')],
    authority: 'Sąd, który orzekł karę ograniczenia wolności',
    deadline:
      'Brak terminu na złożenie wniosku; odroczenie może obejmować okres do 6 miesięcy (art. 62 § 1 KKW) — sprawdź, czy kara nie została już wykonana.',
    risk: 'elevated',
    attachments: [
      'Odpis wyroku, w którym orzeczono karę ograniczenia wolności',
      'Dokumenty o sytuacji rodzinnej, zdrowotnej lub majątkowej',
      'Zaświadczenie o zatrudnieniu albo o braku możliwości podjęcia pracy'
    ],
    checklist: [
      'Wykaż, że natychmiastowe wykonanie kary pociągnie dla ciebie lub rodziny zbyt ciężkie skutki (art. 62 § 1 KKW).',
      'Opisz konkretne okoliczności: opiekę nad dzieckiem, chorobę, utratę pracy lub inne zdarzenia.',
      'Wskaż wnioskowany okres odroczenia, nie dłuższy niż 6 miesięcy.',
      'Dołącz dokumenty potwierdzające sytuację, a nie tylko własne oświadczenie.',
      'Sprawdź, czy nie zachodzi wypadek z art. 62 § 2 KKW — powołanie do czynnej służby wojskowej.'
    ],
    heading: 'WNIOSEK O ODROCZENIE WYKONANIA KARY OGRANICZENIA WOLNOŚCI',
    intro:
      'Na podstawie art. 62 § 1 Kodeksu karnego wykonawczego wnoszę o odroczenie wykonania kary ograniczenia wolności na wskazany okres.',
    sections: [
      {
        field: f('wyrok', 'Wyrok', 'Sąd, sygnatura, data wyroku i wymiar orzeczonej kary ograniczenia wolności.'),
        heading: 'Wyrok'
      },
      {
        field: f(
          'sytuacja',
          'Sytuacja rodzinna, zdrowotna lub zawodowa',
          'Opisz fakty, które uzasadniają odroczenie: dzieci, opieka, choroba, praca, miejsce zamieszkania.'
        ),
        heading: 'Sytuacja'
      },
      {
        field: f(
          'skutki',
          'Skutki natychmiastowego wykonania kary',
          'Wyjaśnij, jakie zbyt ciężkie skutki powstałyby, gdyby kara była wykonywana od razu.'
        ),
        heading: 'Skutki natychmiastowego wykonania'
      },
      {
        field: f('okres', 'Wnioskowany okres odroczenia', 'Podaj okres do 6 miesięcy i datę, od której odroczenie miałoby obowiązywać.', 'text'),
        heading: 'Wnioskowany okres'
      }
    ],
    requests: ['odroczenie wykonania kary ograniczenia wolności na wskazany okres, nie dłuższy niż 6 miesięcy'],
    note:
      'sąd może odwołać odroczenie, jeżeli ustaną przyczyny albo skazany nie korzysta z niego zgodnie z celem (art. 62 § 3 KKW); na postanowienie przysługuje zażalenie (art. 62 § 4 KKW). ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne7-kkw-przeniesienie-zk',
    category: 'Karne',
    title: 'Wniosek o przeniesienie do zakładu karnego ze względu na ważne względy rodzinne',
    description:
      'Wniosek skazanego o przeniesienie do zakładu karnego położonego bliżej rodziny z powodu ważnych względów rodzinnych, a także zatrudnienia, nauki lub leczenia (art. 100 § 1 KKW).',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('100'), kkw('6')],
    authority:
      'Dyrektor Okręgowy Służby Więziennej albo Dyrektor Generalny Służby Więziennej — sprawdź właściwość; wniosek złóż przez dyrektora zakładu karnego.',
    deadline:
      'Brak terminu w art. 100 KKW; wniosek można złożyć w każdym czasie — sprawdź aktualną klasyfikację i możliwość przeniesienia.',
    risk: 'elevated',
    attachments: [
      'Pismo lub wniosek skazanego z opisem sytuacji',
      'Dokumenty potwierdzające ważne względy rodzinne, zatrudnienie, naukę lub leczenie',
      'Opinia wychowawcy albo inna dokumentacja z zakładu karnego, jeżeli ją masz'
    ],
    checklist: [
      'Wskaż przesłankę z art. 100 § 1 KKW, np. ważne względy rodzinne, zatrudnienie, naukę lub świadczenie zdrowotne.',
      'Opisz, dlaczego przeniesienie do wskazanego zakładu jest uzasadnione.',
      'Dołącz dokumenty potwierdzające sytuację rodzinną lub medyczną.',
      'Pamiętaj, że przeniesienie jest decyzją organu, a nie uprawnieniem skazanego.',
      'Sprawdź, czy w zakładzie nie obowiązuje odrębna procedura wniosku o przeniesienie.'
    ],
    heading: 'WNIOSEK O PRZENIESIENIE DO ZAKŁADU KARNEGO ZE WZGLĘDU NA WAŻNE WZGLĘDY RODZINNE',
    intro:
      'Na podstawie art. 100 § 1 Kodeksu karnego wykonawczego wnoszę o przeniesienie do zakładu karnego położonego bliżej miejsca zamieszkania rodziny.',
    sections: [
      {
        field: f('wyrok', 'Wyrok i miejsce odbywania kary', 'Sąd, sygnatura, wymiar kary oraz nazwa zakładu karnego, w którym obecnie odbywasz karę.'),
        heading: 'Orzeczenie'
      },
      {
        field: f('zaklad', 'Wnioskowany zakład karny', 'Nazwa i adres zakładu, do którego chcesz zostać przeniesiony.'),
        heading: 'Wnioskowany zakład'
      },
      {
        field: f(
          'podstawa',
          'Podstawa przeniesienia',
          'Wskaż przesłankę z art. 100 § 1 KKW i opisz fakty, które ją uzasadniają.'
        ),
        heading: 'Podstawa'
      },
      {
        field: f('uzasadnienie', 'Uzasadnienie', 'Wyjaśnij, dlaczego przeniesienie jest ważne dla ciebie i osób bliskich. Wskaż dowody.'),
        heading: 'Uzasadnienie'
      }
    ],
    requests: ['przeniesienie do wskazanego zakładu karnego'],
    note:
      'przeniesienie zależy od decyzji właściwego organu i miejsca w systemie wykonywania kary; wniosek nie gwarantuje zmiany zakładu (art. 100 KKW). ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne7-kkw-zapomoga',
    category: 'Karne',
    title: 'Wniosek o przyznanie zapomogi',
    description:
      'Wniosek skazanego, który nie ma możliwości zarobkowania i nie posiada niezbędnych środków materialnych, o przyznanie miesięcznej zapomogi przez dyrektora zakładu karnego (art. 114 KKW).',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('114'), kkw('6')],
    authority: 'Dyrektor zakładu karnego',
    deadline:
      'Brak ustawowego terminu; wniosek można składać w każdym czasie — sprawdź regulamin zakładu i aktualną sytuację materialną.',
    risk: 'elevated',
    attachments: [
      'Oświadczenie o braku dochodów i oszczędności',
      'Dokumenty o sytuacji materialnej i rodzinnej',
      'Zaświadczenie o braku możliwości zatrudnienia w zakładzie karnym, jeżeli je masz'
    ],
    checklist: [
      'Wykaż, że nie masz możliwości zarobkowania w zakładzie karnym (art. 114 KKW).',
      'Wykaż, że nie posiadasz niezbędnych środków materialnych.',
      'Opisz konkretne potrzeby, na które zapomoga ma być przeznaczona.',
      'Dołącz dokumenty potwierdzające brak dochodów i sytuację rodzinną.',
      'Pamiętaj, że przyznanie zapomogi jest fakultatywne, a jej wysokość określa ustawa.'
    ],
    heading: 'WNIOSEK O PRZYZNANIE ZAPOMOGI',
    intro:
      'Na podstawie art. 114 Kodeksu karnego wykonawczego wnoszę o przyznanie miesięcznej zapomogi z powodu braku możliwości zarobkowania i braku niezbędnych środków materialnych.',
    sections: [
      {
        field: f('sytuacja', 'Sytuacja w zakładzie karnym', 'Nazwa zakładu, od kiedy odbywasz karę i jaka jest twoja sytuacja zatrudnieniowa.', 'text'),
        heading: 'Sytuacja'
      },
      {
        field: f(
          'brakZarobkowania',
          'Brak możliwości zarobkowania',
          'Wyjaśnij, dlaczego nie możesz podjąć pracy w zakładzie karnym. Wskaż dokumenty lub decyzje.'
        ),
        heading: 'Brak możliwości zarobkowania'
      },
      {
        field: f(
          'potrzeby',
          'Brak środków i potrzeby',
          'Opisz brak oszczędności, wsparcia rodziny oraz bieżące potrzeby, które uzasadniają zapomogę.'
        ),
        heading: 'Potrzeby'
      },
      {
        field: f('okres', 'Wnioskowany okres', 'Wskaż, na jaki okres potrzebujesz wsparcia.', 'text'),
        heading: 'Wnioskowany okres'
      }
    ],
    requests: ['przyznanie miesięcznej zapomogi na wskazany okres'],
    note:
      'zapomoga jest przyznawana fakultatywnie przez dyrektora zakładu karnego; nie zastępuje wynagrodzenia za pracę ani pomocy rodzinie (art. 114 KKW). ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne7-kkw-nagroda-ulga',
    category: 'Karne',
    title: 'Wniosek o udzielenie nagrody lub ulgi',
    description:
      'Wniosek skazanego o przyznanie nagrody z art. 138 § 1 KKW albo zastosowanie wybranych nagród jako ulgi w szczególnie uzasadnionych warunkach rodzinnych lub osobistych (art. 141 § 1 KKW).',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('137'), kkw('138'), kkw('141')],
    authority: 'Dyrektor zakładu karnego lub osoba przez niego upoważniona (art. 141 § 3 KKW)',
    deadline:
      'Brak terminu w art. 138 i art. 141 KKW; wniosek można złożyć w każdym czasie — sprawdź, czy potrzebna jest opinia komisji penitencjarnej.',
    risk: 'elevated',
    attachments: [
      'Dokumenty potwierdzające cel nagrody lub ulgi, np. zaproszenie albo dokument rodzinny',
      'Opinia wychowawcy lub komisji penitencjarnej, jeżeli ją masz',
      'Kopia wniosku dla siebie'
    ],
    checklist: [
      'Wskaż konkretną nagrodę z art. 138 § 1 KKW, której dotyczy wniosek.',
      'Przy uldze wykaż szczególnie uzasadnione warunki rodzinne lub osobiste (art. 141 § 1 KKW).',
      'Opisz dotychczasowe zachowanie i dotychczasowe nagrody lub kary dyscyplinarne.',
      'Przy nagrodach z art. 138 § 1 pkt 7 i 8 sprawdź warunki z art. 139 KKW.',
      'Dołącz dokumenty potwierdzające cel wniosku.'
    ],
    heading: 'WNIOSEK O UDZIELENIE NAGRODY LUB ULGI',
    intro:
      'Na podstawie art. 138 § 1 i art. 141 § 1 Kodeksu karnego wykonawczego wnoszę o udzielenie wskazanej nagrody albo zastosowanie jej jako ulgi.',
    sections: [
      {
        field: f(
          'zachowanie',
          'Dotychczasowe zachowanie',
          'Opisz postawę w zakładzie karnym, wykonanie obowiązków i ewentualne nagrody lub kary dyscyplinarne.'
        ),
        heading: 'Zachowanie'
      },
      {
        field: f(
          'nagroda',
          'Wnioskowana nagroda lub ulga',
          'Wybierz nagrodę z art. 138 § 1 KKW.',
          'select',
          [
            'dodatkowe lub dłuższe widzenie',
            'widzenie bez osoby dozorującej',
            'zatarcie kary dyscyplinarnej',
            'nagroda rzeczowa lub pieniężna',
            'pochwała',
            'dodatkowe rozmowy telefoniczne'
          ]
        ),
        heading: 'Wnioskowana nagroda'
      },
      {
        field: f(
          'uzasadnienie',
          'Uzasadnienie',
          'Wyjaśnij, dlaczego nagroda lub ulga jest uzasadniona. Przy uldze wskaż szczególnie uzasadnione okoliczności.'
        ),
        heading: 'Uzasadnienie'
      },
      {
        field: f('dokumenty', 'Dokumenty', 'Wymień dokumenty potwierdzające cel nagrody lub ulgi.'),
        heading: 'Dokumenty'
      }
    ],
    requests: ['udzielenie wskazanej nagrody albo ulgi z art. 138 § 1 Kodeksu karnego wykonawczego'],
    note:
      'nagrody z art. 138 § 1 pkt 7 i 8 wymagają spełnienia warunków z art. 139 KKW; decyzja o nagrodzie lub uldze należy do dyrektora zakładu. ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne7-kkw-system-terapeutyczny',
    category: 'Karne',
    title: 'Wniosek o skierowanie do odbywania kary w systemie terapeutycznym',
    description:
      'Wniosek skazanego o odbywanie kary w systemie terapeutycznym z powodu niepsychotycznych zaburzeń psychicznych, uzależnienia, niepełnosprawności lub innych potrzeb specjalistycznych (art. 96 § 1 KKW).',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('96'), kkw('97'), kkw('74')],
    authority:
      'Sąd penitencjarny — w razie zmiany orzeczonego systemu; komisja penitencjarna — przy kierowaniu do systemu (art. 74 § 1 i art. 76 § 1 KKW).',
    deadline:
      'Brak terminu w art. 96 KKW; wniosek złóż po uzyskaniu dokumentacji medycznej — sprawdź, czy chodzi o zmianę systemu, czy o początkowy przydział.',
    risk: 'elevated',
    attachments: [
      'Dokumentacja medyczna, psychologiczna lub opinia biegłego',
      'Zaświadczenie o dotychczasowym leczeniu lub terapii',
      'Opinia wychowawcy albo dokumentacja z zakładu karnego'
    ],
    checklist: [
      'Wskaż przesłankę z art. 96 § 1 KKW: zaburzenia psychiczne, uzależnienie, niepełnosprawność lub potrzebę oddziaływania specjalistycznego.',
      'Opisz dotychczasowe leczenie i jego przebieg.',
      'Wyjaśnij, dlaczego system zwykły nie zapewnia potrzebnego oddziaływania (art. 97 KKW).',
      'Dołącz dokumentację medyczną lub psychologiczną.',
      'Sprawdź, czy potrzebna jest opinia biegłego i czy wniosek składasz do sądu, czy do komisji penitencjarnej.'
    ],
    heading: 'WNIOSEK O SKIEROWANIE DO SYSTEMU TERAPEUTYCZNEGO',
    intro:
      'Na podstawie art. 96 § 1 Kodeksu karnego wykonawczego wnoszę o skierowanie mnie do odbywania kary w systemie terapeutycznym.',
    sections: [
      {
        field: f('zdrowie', 'Stan zdrowia i potrzeby', 'Opisz schorzenie, uzależnienie lub niepełnosprawność oraz wynikające z nich potrzeby specjalistyczne.'),
        heading: 'Stan zdrowia'
      },
      {
        field: f(
          'leczenie',
          'Dotychczasowe leczenie',
          'Wskaż lekarzy, placówki, terapię i stosowane leczenie. Opisz, jakie przyniosło efekty.'
        ),
        heading: 'Dotychczasowe leczenie'
      },
      {
        field: f(
          'przeslanki',
          'Przesłanki z art. 96 § 1 KKW',
          'Wyjaśnij, dlaczego spełniasz przesłanki systemu terapeutycznego i dlaczego zwykły system nie wystarcza.'
        ),
        heading: 'Przesłanki'
      },
      {
        field: f('oddzial', 'Wnioskowany oddział lub specjalizacja', 'Wskaż oddział terapeutyczny lub specjalizację, która odpowiada twoim potrzebom.'),
        heading: 'Wnioskowany oddział'
      }
    ],
    requests: ['skierowanie do odbywania kary w systemie terapeutycznym'],
    note:
      'system terapeutyczny nie jest leczeniem na życzenie; sąd lub komisja ocenia potrzeby specjalistyczne i możliwości zakładu (art. 96–97 KKW). ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne7-kkw-przedstawiciel-skazanego',
    category: 'Karne',
    title: 'Wniosek o dopuszczenie przedstawiciela skazanego do udziału w postępowaniu',
    description:
      'Wniosek skazanego o dopuszczenie ustanowionego na piśmie przedstawiciela — osoby godnej zaufania — do udziału w postępowaniu przed sądem (art. 42 § 1 i § 3 KKW).',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('42'), kkw('6')],
    authority: 'Prezes sądu, upoważniony sędzia albo sąd prowadzący posiedzenie (art. 42 § 3 KKW)',
    deadline:
      'Brak terminu w art. 42 KKW; złóż wniosek przed posiedzeniem, w którym przedstawiciel ma brać udział — sprawdź termin posiedzenia.',
    risk: 'elevated',
    attachments: [
      'Pisemne ustanowienie przedstawiciela przez skazanego',
      'Pisemna zgoda osoby godnej zaufania',
      'Dokument potwierdzający rolę przedstawiciela, np. pismo organizacji lub stowarzyszenia'
    ],
    checklist: [
      'Ustanów przedstawiciela na piśmie i uzyskaj jego pisemną zgodę (art. 42 § 1 KKW).',
      'Wskaż dane osoby godnej zaufania i jej związek ze sprawą lub organizacją.',
      'Wskaż postępowanie i posiedzenie, w którym przedstawiciel ma uczestniczyć.',
      'Wyjaśnij, jaki interes skazanego ma być chroniony przez udział przedstawiciela.',
      'Pamiętaj, że dopuszczenie do udziału w postępowaniu jest fakultatywne (art. 42 § 3 KKW).'
    ],
    heading: 'WNIOSEK O DOPUSZCZENIE PRZEDSTAWICIELA SKAZANEGO',
    intro:
      'Na podstawie art. 42 § 1 i § 3 Kodeksu karnego wykonawczego wnoszę o dopuszczenie ustanowionego przedstawiciela do udziału w postępowaniu przed sądem.',
    sections: [
      {
        field: f('zaklad', 'Skazany i zakład karny', 'Dane skazanego, sygnatura sprawy wykonawczej oraz zakład karny, w którym przebywa.', 'text'),
        heading: 'Skazany'
      },
      {
        field: f(
          'przedstawiciel',
          'Przedstawiciel',
          'Imię i nazwisko osoby godnej zaufania, jej adres oraz organizacja, którą reprezentuje, jeżeli dotyczy.'
        ),
        heading: 'Przedstawiciel'
      },
      {
        field: f(
          'zgoda',
          'Ustanowienie i zgoda',
          'Wskaż datę pisemnego ustanowienia przedstawiciela i datę jego zgody. Dołącz dokumenty.'
        ),
        heading: 'Ustanowienie'
      },
      {
        field: f(
          'postepowanie',
          'Postępowanie i cel udziału',
          'Wskaż sąd, sygnaturę i posiedzenie oraz wyjaśnij, dlaczego udział przedstawiciela jest potrzebny.'
        ),
        heading: 'Postępowanie'
      }
    ],
    requests: ['dopuszczenie przedstawiciela skazanego do udziału w postępowaniu przed sądem'],
    note:
      'przedstawiciel działa wyłącznie w interesie skazanego i może składać wnioski, skargi i prośby w jego imieniu (art. 42 § 2 KKW); dopuszczenie zależy od zgody sądu. ' +
      LAWYER,
    addedIn: BATCH
  }),

  // ——— Kodeks postępowania w sprawach o wykroczenia ———
  buildTemplate({
    id: 'karne7-kpw-zazalenie-sprzeciw-nakazowy',
    category: 'Karne',
    title: 'Zażalenie na zarządzenie odmawiające przyjęcia sprzeciwu od wyroku nakazowego (wykroczenie)',
    description:
      'Zażalenie na zarządzenie odmawiające przyjęcia sprzeciwu od wyroku nakazowego w sprawie o wykroczenie (art. 94 § 2 KPKW).',
    sourceUrl: KPKW,
    sourceLabel: KPKW_LABEL,
    legalBasis: [kpkw('94'), kpkw('108')],
    authority:
      'Sąd okręgowy jako sąd odwoławczy — za pośrednictwem sądu rejonowego, który wydał zarządzenie; sprawdź pouczenie.',
    deadline:
      'Brak terminu w art. 94 § 2 KPKW; art. 108 KPKW przewiduje 7 dni od ogłoszenia albo doręczenia zarządzenia — sprawdź pouczenie.',
    risk: 'high',
    attachments: [
      'Kopia zaskarżonego zarządzenia',
      'Dowód doręczenia zarządzenia',
      'Kopia sprzeciwu od wyroku nakazowego wraz z dowodem złożenia',
      'Odpis wyroku nakazowego'
    ],
    checklist: [
      'Dołącz kopię zarządzenia i dowód jego doręczenia.',
      'Wykaż, że sprzeciw został złożony w terminie i spełniał wymogi formalne.',
      'Wskaż, dlaczego odmowa przyjęcia sprzeciwu narusza art. 94 § 1 KPKW w związku z art. 506 Kodeksu postępowania karnego.',
      'Sprawdź termin z art. 108 KPKW i pouczenie dołączone do zarządzenia.',
      'Zachowaj kopię zażalenia i potwierdzenie jego złożenia.'
    ],
    heading: 'ZAŻALENIE NA ZARZĄDZENIE ODMAWIAJĄCE PRZYJĘCIA SPRZECIWU',
    intro:
      'Na podstawie art. 94 § 2 Kodeksu postępowania w sprawach o wykroczenia wnoszę zażalenie na zarządzenie odmawiające przyjęcia sprzeciwu od wyroku nakazowego.',
    sections: [
      {
        field: f('wyrokNakazowy', 'Wyrok nakazowy', 'Sąd, sygnatura, data wyroku nakazowego i orzeczona kara.'),
        heading: 'Wyrok nakazowy'
      },
      {
        field: f('sprzeciw', 'Sprzeciw', 'Data złożenia sprzeciwu, jego treść i dokumenty potwierdzające złożenie.'),
        heading: 'Sprzeciw'
      },
      {
        field: f('zarzadzenie', 'Zaskarżone zarządzenie', 'Data, sygnatura i treść zarządzenia odmawiającego przyjęcia sprzeciwu.'),
        heading: 'Zaskarżone zarządzenie'
      },
      {
        field: f(
          'zarzuty',
          'Zarzuty',
          'Wyjaśnij, dlaczego odmowa jest niezgodna z prawem. Wskaż fakty i dokumenty.'
        ),
        heading: 'Zarzuty'
      }
    ],
    requests: [
      'uchylenie zaskarżonego zarządzenia',
      'przyjęcie sprzeciwu od wyroku nakazowego'
    ],
    note:
      'przyjęcie sprzeciwu powoduje, że wyrok nakazowy nie staje się prawomocny (art. 94 § 3 KPKW). ' +
      LAWYER,
    addedIn: BATCH
  }),

  // ——— Kodeks karny skarbowy ———
  buildTemplate({
    id: 'pod7-kks-interwencja',
    category: 'Podatki',
    title: 'Zgłoszenie interwencji w sprawie o przestępstwo lub wykroczenie skarbowe',
    description:
      'Zgłoszenie interwencji przez osobę roszczącą sobie prawo do przedmiotów podlegających przepadkowi w sprawie o przestępstwo lub wykroczenie skarbowe (art. 126 i art. 127 KKS).',
    sourceUrl: KKS,
    sourceLabel: KKS_LABEL,
    legalBasis: [kks('119'), kks('126'), kks('127')],
    authority: 'Sąd albo finansowy organ postępowania przygotowawczego prowadzący sprawę (art. 126 i art. 127 KKS)',
    deadline:
      'Interwencję można zgłosić do chwili rozpoczęcia przewodu sądowego w pierwszej instancji (art. 126 § 1 KKS) — sprawdź etap sprawy.',
    risk: 'elevated',
    attachments: [
      'Dowody prawa do przedmiotów objętych przepadkiem, np. faktury, umowy lub dokumenty własności',
      'Dowód tożsamości albo dokument potwierdzający siedzibę interwenienta',
      'Pełnomocnictwo, jeżeli interwencję zgłasza pełnomocnik'
    ],
    checklist: [
      'Wykaż, że przysługuje ci prawo do przedmiotów podlegających przepadkowi (art. 119 KKS).',
      'Zgłoś interwencję przed rozpoczęciem przewodu sądowego w pierwszej instancji (art. 126 § 1 KKS).',
      'Podaj miejsce zamieszkania, pobytu lub siedziby — ich brak czyni zgłoszenie bezskutecznym (art. 126 § 2 KKS).',
      'Dołącz dowody wskazujące na spełnienie warunków interwencji (art. 127 § 1 KKS).',
      'Sprawdź, czy organ odmówił przyjęcia interwencji i czy przysługuje zażalenie (art. 127 § 2a–2b KKS).'
    ],
    heading: 'ZGŁOSZENIE INTERWENCJI',
    intro:
      'Na podstawie art. 126 i art. 127 Kodeksu karnego skarbowego zgłaszam interwencję w sprawie o przestępstwo lub wykroczenie skarbowe.',
    sections: [
      {
        field: f('sprawa', 'Sprawa karna skarbowa', 'Organ lub sąd, sygnatura, etap postępowania i opis czynu, którego dotyczy sprawa.'),
        heading: 'Sprawa'
      },
      {
        field: f(
          'przedmioty',
          'Przedmioty objęte przepadkiem',
          'Opisz przedmioty, do których rościsz sobie prawo, i wskaż, gdzie zostały zatrzymane lub zabezpieczone.'
        ),
        heading: 'Przedmioty'
      },
      {
        field: f(
          'prawo',
          'Prawo do przedmiotów',
          'Wyjaśnij, na jakiej podstawie przysługuje ci prawo do przedmiotów. Wskaż dokumenty.'
        ),
        heading: 'Prawo do przedmiotów'
      },
      {
        field: f('dowody', 'Dowody', 'Wymień dokumenty i inne dowody potwierdzające prawo do przedmiotów.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'przyjęcie interwencji',
      'dopuszczenie do udziału w postępowaniu w charakterze interwenienta'
    ],
    note:
      'interwencja służy ochronie praw do przedmiotów podlegających przepadkowi; nie jest oskarżeniem ani powództwem cywilnym (art. 119 KKS). ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'pod7-kks-uchylenie-zabezpieczenia',
    category: 'Podatki',
    title: 'Wniosek o uchylenie zabezpieczenia majątkowego w sprawie karnej skarbowej',
    description:
      'Wniosek o uchylenie albo ograniczenie zabezpieczenia majątkowego, gdy ustała obawa uniemożliwienia wykonania orzeczenia lub zabezpieczenie jest nadmierne (art. 131 i art. 132 KKS).',
    sourceUrl: KKS,
    sourceLabel: KKS_LABEL,
    legalBasis: [kks('131'), kks('132')],
    authority:
      'Sąd albo finansowy organ postępowania przygotowawczego, który zastosował zabezpieczenie — sprawdź treść postanowienia.',
    deadline:
      'Brak terminu w art. 131–132 KKS; wniosek złóż niezwłocznie po ustaniu przesłanek — sprawdź treść postanowienia o zabezpieczeniu.',
    risk: 'elevated',
    attachments: [
      'Kopia postanowienia o zabezpieczeniu majątkowym',
      'Dokumenty potwierdzające ustanie przesłanek zabezpieczenia',
      'Wykaz mienia objętego zabezpieczeniem',
      'Dowód uiszczenia należności publicznoprawnej, jeżeli dotyczy'
    ],
    checklist: [
      'Wskaż postanowienie, którym zastosowano zabezpieczenie, i mienie nim objęte.',
      'Wykaż, że ustała obawa uniemożliwienia lub znacznego utrudnienia wykonania orzeczenia.',
      'Wskaż, dlaczego zabezpieczenie jest nadmierne w stosunku do należności lub środków karnych.',
      'Sprawdź, czy zabezpieczenie upadło z mocy prawa na podstawie art. 132 § 1 KKS.',
      'Dołącz dokumenty potwierdzające zmianę okoliczności.'
    ],
    heading: 'WNIOSEK O UCHYLENIE ZABEZPIECZENIA MAJĄTKOWEGO',
    intro:
      'Na podstawie art. 131 i art. 132 Kodeksu karnego skarbowego wnoszę o uchylenie zabezpieczenia majątkowego w całości albo w części.',
    sections: [
      {
        field: f('postanowienie', 'Postanowienie o zabezpieczeniu', 'Organ, data, sygnatura i zakres zabezpieczenia.'),
        heading: 'Postanowienie'
      },
      {
        field: f('mienie', 'Mienie objęte zabezpieczeniem', 'Wymień składniki mienia, rachunki lub prawa objęte zabezpieczeniem.'),
        heading: 'Mienie'
      },
      {
        field: f(
          'przeslanki',
          'Ustanie przesłanek',
          'Opisz, co się zmieniło od chwili zabezpieczenia i dlaczego obawa uniemożliwienia wykonania już nie istnieje.'
        ),
        heading: 'Ustanie przesłanek'
      },
      {
        field: f(
          'uzasadnienie',
          'Uzasadnienie',
          'Wyjaśnij, dlaczego uchylenie lub ograniczenie zabezpieczenia jest uzasadnione. Wskaż dowody.'
        ),
        heading: 'Uzasadnienie'
      }
    ],
    requests: [
      'uchylenie zabezpieczenia majątkowego w całości',
      'ewentualnie ograniczenie zabezpieczenia do wskazanego mienia'
    ],
    note:
      'zabezpieczenie upada z mocy prawa w wypadkach z art. 132 § 1 KKS; wniosek nie zwalnia z obowiązku uiszczenia należności publicznoprawnej. ' +
      LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'pod7-kks-zamiana-grzywny-na-prace',
    category: 'Podatki',
    title: 'Wniosek o zamianę kary grzywny na pracę społecznie użyteczną (przestępstwo skarbowe)',
    description:
      'Wniosek o zamianę kary grzywny orzeczonej za przestępstwo skarbowe na pracę społecznie użyteczną, gdy egzekucja grzywny okazała się bezskuteczna lub byłaby bezskuteczna (art. 185 § 1 KKS).',
    sourceUrl: KKS,
    sourceLabel: KKS_LABEL,
    legalBasis: [kks('185')],
    authority: 'Sąd, który orzekł karę grzywny',
    deadline:
      'Brak terminu w art. 185 KKS; wniosek złóż, gdy egzekucja okaże się bezskuteczna albo z okoliczności wynika, że będzie bezskuteczna — sprawdź etap egzekucji.',
    risk: 'elevated',
    attachments: [
      'Odpis wyroku, w którym orzeczono karę grzywny',
      'Dokumenty o bezskuteczności egzekucji lub o braku możliwości uiszczenia grzywny',
      'Oświadczenie o gotowości wykonania pracy społecznie użytecznej',
      'Dokumenty o sytuacji materialnej i rodzinnej'
    ],
    checklist: [
      'Wykaż, że egzekucja grzywny okazała się bezskuteczna albo z okoliczności wynika, że będzie bezskuteczna (art. 185 § 1 KKS).',
      'Wykaż, że zamiana na pracę społecznie użyteczną jest celowa i wykonalna.',
      'Oświadcz gotowość wykonania pracy społecznie użytecznej.',
      'Pamiętaj, że praca trwa najkrócej 7 dni, a najdłużej 3 miesiące (art. 185 § 1 KKS).',
      'Sprawdź, czy nie zachodzi wypadek z art. 186 KKS — zastępcza kara pozbawienia wolności.'
    ],
    heading: 'WNIOSEK O ZAMIANĘ KARY GRZYWNY NA PRACĘ SPOŁECZNIE UŻYTECZNĄ',
    intro:
      'Na podstawie art. 185 § 1 Kodeksu karnego skarbowego wnoszę o zamianę kary grzywny na pracę społecznie użyteczną.',
    sections: [
      {
        field: f('wyrok', 'Wyrok i kara grzywny', 'Sąd, sygnatura, data wyroku i rodzaj orzeczonej kary.'),
        heading: 'Wyrok'
      },
      {
        field: f(
          'egzekucja',
          'Przebieg egzekucji',
          'Opisz czynności egzekucyjne, ich wynik i dlaczego egzekucja jest lub będzie bezskuteczna.'
        ),
        heading: 'Egzekucja'
      },
      {
        field: f(
          'sytuacja',
          'Sytuacja materialna',
          'Opisz dochody, majątek, zobowiązania i sytuację rodzinną. Wskaż dokumenty.'
        ),
        heading: 'Sytuacja materialna'
      },
      {
        field: f(
          'gotowosc',
          'Gotowość wykonania pracy',
          'Oświadcz, że podejmiesz pracę społecznie użyteczną, i wskaż ewentualne ograniczenia zdrowotne.'
        ),
        heading: 'Gotowość'
      }
    ],
    requests: ['zamiana kary grzywny na pracę społecznie użyteczną'],
    note:
      'sąd może, ale nie musi zamienić grzywny; odmowa może prowadzić do zarządzenia zastępczej kary pozbawienia wolności (art. 186 KKS). ' +
      LAWYER,
    addedIn: BATCH
  })
];
