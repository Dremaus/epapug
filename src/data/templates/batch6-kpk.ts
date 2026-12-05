import type { LetterTemplate, TemplateField } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 6 (sesja 6, 2026-12-05): Kodeks postępowania karnego — czynności dowodowe,
 * ochrona świadka, przebieg rozprawy i prawa obrony.
 *
 * Zasady partii:
 * - każdy artykuł w legalBasis istnieje w public/corpus/acts/kpk.json (zweryfikowano);
 * - terminy podajemy tylko wtedy, gdy wynikają z treści cytowanego artykułu;
 *   w pozostałych miejscach piszemy „sprawdź” albo „brak”;
 * - nie podajemy kwot ani opłat;
 * - brak duplikatów z criminal.ts, criminal-s3.ts, batch5-kpk.ts i batch5-criminal.ts:
 *   istniejące wzory pokrywają ogólny wniosek dowodowy, przesłuchanie świadka,
 *   powołanie biegłego, konfrontację, okazanie, oględziny w postępowaniu
 *   przygotowawczym, zwrot rzeczy, apelację, zażalenia i obrońcę z urzędu.
 */

const BATCH = '2026-12-05-s6';
const KPK = 'https://api.sejm.gov.pl/eli/acts/DU/2026/490/text.pdf?type=T';
const KPK_LABEL = 'Kodeks postępowania karnego — tekst jednolity (API Sejmu)';

const kpk = (article: string) => ({ actSlug: 'kpk', actShort: 'KPK', article });

function f(id: string, label: string, hint: string, type: TemplateField['type'] = 'textarea', options?: string[]): TemplateField {
  return { id, label, hint, type, required: true, ...(options ? { options } : {}) };
}

const SEND = 'Wyślij pismo listem poleconym za potwierdzeniem odbioru albo złóż osobiście za potwierdzeniem; zachowaj kopię.';
const LAWYER = 'Przed złożeniem skonsultuj pismo z obrońcą, adwokatem lub radcą prawnym.';

export const BATCH6_KPK: LetterTemplate[] = [
  buildTemplate({
    id: 'karne6-kpk-opinia-psychiatryczna',
    category: 'Karne',
    title: 'Wniosek o dopuszczenie dowodu z opinii biegłych lekarzy psychiatrów',
    description:
      'Gdy pojawia się wątpliwość co do stanu zdrowia psychicznego oskarżonego, sąd lub prokurator powołuje co najmniej dwóch biegłych lekarzy psychiatrów (art. 202 § 1 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('202'), kpk('194'), kpk('193')],
    authority: 'Sąd albo prokurator prowadzący postępowanie',
    deadline:
      'Brak ustawowego terminu na złożenie wniosku — złóż go, gdy pojawi się wątpliwość co do stanu zdrowia psychicznego oskarżonego, i sprawdź aktualny etap sprawy.',
    risk: 'elevated',
    attachments: [
      'Dokumentacja medyczna lub wcześniejsze opinie o stanie zdrowia psychicznego',
      'Kopia postanowienia o przedstawieniu zarzutów albo aktu oskarżenia',
      'Wskazanie okoliczności budzących wątpliwość co do poczytalności lub zdolności do udziału w postępowaniu'
    ],
    checklist: [
      'Opisz konkretne fakty budzące wątpliwość: wcześniejsze leczenie, zachowanie, opinie lekarzy (art. 202 § 1 KPK).',
      'Wskaż, czy opinia ma dotyczyć poczytalności w chwili czynu, aktualnego stanu zdrowia psychicznego, czy obu kwestii (art. 202 § 5 KPK).',
      'Pamiętaj, że sąd lub prokurator powołuje co najmniej dwóch biegłych lekarzy psychiatrów (art. 202 § 1 KPK).',
      'Sprawdź, czy przysługuje Ci udział w przesłuchaniu biegłych i wgląd w opinię (art. 318 KPK).',
      SEND
    ],
    heading: 'WNIOSEK O DOPUSZCZENIE DOWODU Z OPINII BIEGŁYCH PSYCHIATRÓW',
    intro:
      'Na podstawie art. 202 § 1 w zw. z art. 193 § 1 i art. 194 Kodeksu postępowania karnego wnoszę o dopuszczenie dowodu z opinii co najmniej dwóch biegłych lekarzy psychiatrów.',
    sections: [
      {
        field: f('okolicznosci', 'Okoliczności budzące wątpliwość', 'Fakty: wcześniejsze leczenie, zachowanie oskarżonego, opinie lekarzy. Bez ocen prawnych.'),
        heading: 'Okoliczności'
      },
      {
        field: f('zakres', 'Zakres opinii', 'Czy opinia ma objąć poczytalność w chwili czynu, aktualny stan zdrowia psychicznego, zdolność do udziału w postępowaniu.'),
        heading: 'Zakres opinii'
      },
      {
        field: f('dokumentacja', 'Dokumentacja do wykorzystania', 'Wskaż dokumenty medyczne i inne materiały, które biegli powinni przeanalizować.'),
        heading: 'Dokumentacja'
      }
    ],
    requests: [
      'dopuszczenie dowodu z opinii co najmniej dwóch biegłych lekarzy psychiatrów',
      'dopuszczenie mnie do udziału w przesłuchaniu biegłych i umożliwienie zapoznania się z opinią w zakresie przewidzianym w art. 318 KPK'
    ],
    note:
      'Opinia biegłych psychiatrów dotyczy zdrowia psychicznego, a nie winy. Sąd lub prokurator ocenia, czy zachodzą przesłanki z art. 202 KPK. ' +
      LAWYER,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'karne6-kpk-uzupelnienie-opinii-bieglego',
    category: 'Karne',
    title: 'Wniosek o uzupełnienie opinii biegłego albo powołanie innego biegłego',
    description:
      'Gdy opinia jest niepełna, niejasna albo sprzeczna, można wezwać ponownie tych samych biegłych lub powołać innych (art. 201 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('201'), kpk('200')],
    authority: 'Sąd albo prokurator prowadzący postępowanie',
    deadline:
      'Brak ustawowego terminu — złóż wniosek po zapoznaniu się z opinią; sprawdź, czy organ wyznaczył termin jej uzupełnienia.',
    risk: 'elevated',
    attachments: [
      'Kopia opinii biegłego z zaznaczonymi fragmentami',
      'Wskazanie pytań, na które opinia nie odpowiedziała',
      'Dokumentacja, którą biegły powinien dodatkowo przeanalizować'
    ],
    checklist: [
      'Wskaż, czy opinia jest niepełna, niejasna, czy sprzeczna — to różne podstawy z art. 201 KPK.',
      'Zacytuj konkretne fragmenty opinii i wyjaśnij, czego w nich brakuje.',
      'Sformułuj dodatkowe pytania precyzyjnie; nie powtarzaj pytań, na które już odpowiedziano.',
      'Pamiętaj, że organ może wezwać tych samych biegłych albo powołać innych (art. 201 KPK).',
      SEND
    ],
    heading: 'WNIOSEK O UZUPEŁNIENIE OPINII BIEGŁEGO',
    intro:
      'Na podstawie art. 201 Kodeksu postępowania karnego wnoszę o wezwanie biegłych do uzupełnienia opinii albo o powołanie innych biegłych.',
    sections: [
      {
        field: f('opinia', 'Opinia', 'Biegły, data opinii i przedmiot ekspertyzy.'),
        heading: 'Opinie objęte wnioskiem'
      },
      {
        field: f('braki', 'Niepełność, niejasność lub sprzeczność', 'Wskaż fragmenty i wyjaśnij, dlaczego uniemożliwiają ustalenie okoliczności.'),
        heading: 'Zarzuty do opinii'
      },
      {
        field: f('pytania', 'Dodatkowe pytania do biegłych', 'Ponumerowane pytania, które mają zostać wyjaśnione.'),
        heading: 'Pytania'
      }
    ],
    requests: [
      'wezwanie biegłych do uzupełnienia opinii w zakresie wskazanym we wniosku',
      'albo powołanie innych biegłych, jeżeli uzupełnienie opinii nie będzie możliwe',
      'przesłuchanie biegłych na rozprawie w zakresie objętym opinią'
    ],
    note:
      'Uzupełnienie opinii nie oznacza automatycznie jej podważenia. Sąd ocenia, czy opinia wymaga uzupełnienia, czy powołania nowego biegłego (art. 201 KPK). ' +
      LAWYER,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'karne6-kpk-oględziny',
    category: 'Karne',
    title: 'Wniosek o przeprowadzenie oględzin miejsca, osoby lub rzeczy',
    description:
      'W razie potrzeby dokonuje się oględzin miejsca, osoby lub rzeczy; przedmiot zagrożony zniszczeniem należy zabezpieczyć (art. 207 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('207'), kpk('205'), kpk('208')],
    authority: 'Sąd, prokurator albo organ prowadzący postępowanie przygotowawcze — sprawdź właściwość',
    deadline:
      'Brak ustawowego terminu — złóż wniosek przed planowaną czynnością; sprawdź harmonogram postępowania i termin oględzin.',
    risk: 'elevated',
    attachments: [
      'Szkic, zdjęcia lub opis miejsca albo rzeczy',
      'Wskazanie przedmiotów, które mogą ulec zniszczeniu lub zmianie',
      'Dane specjalisty, jeżeli czynność wymaga pomiarów lub utrwalenia śladów'
    ],
    checklist: [
      'Określ, czego mają dotyczyć oględziny: miejsca, osoby czy rzeczy (art. 207 § 1 KPK).',
      'Wskaż okoliczność, którą oględziny mają wyjaśnić.',
      'Napisz, czy przedmiot może ulec zniszczeniu lub zniekształceniu — wtedy trzeba zachować jego część w stanie niezmienionym (art. 207 § 2 KPK).',
      'Jeżeli czynność wymaga pomiarów, zdjęć lub utrwalenia śladów, wskaż potrzebę udziału specjalisty (art. 205 § 1 KPK).',
      SEND
    ],
    heading: 'WNIOSEK O PRZEPROWADZENIE OGLĘDZIN',
    intro:
      'Na podstawie art. 207 § 1 w zw. z art. 205 § 1 Kodeksu postępowania karnego wnoszę o przeprowadzenie oględzin wskazanych poniżej.',
    sections: [
      {
        field: f('przedmiot', 'Przedmiot oględzin', 'Miejsce, osoba albo rzecz — wskaż adres, opis lub dane identyfikacyjne.'),
        heading: 'Przedmiot oględzin'
      },
      {
        field: f('cel', 'Cel oględzin', 'Jaką okoliczność czynność ma wyjaśnić i dlaczego jest istotna dla sprawy.'),
        heading: 'Cel'
      },
      {
        field: f('zabezpieczenie', 'Zabezpieczenie przed zniszczeniem', 'Czy przedmiot może ulec zniszczeniu lub zniekształceniu; co należy zabezpieczyć.'),
        heading: 'Zabezpieczenie'
      }
    ],
    requests: [
      'przeprowadzenie oględzin wskazanego miejsca, osoby albo rzeczy',
      'zabezpieczenie przedmiotu przed zniszczeniem lub zniekształceniem w sposób z art. 207 § 2 KPK',
      'dopuszczenie specjalisty do czynności, jeżeli wymagają tego pomiary, obliczenia, zdjęcia lub utrwalenie śladów'
    ],
    note:
      'Oględzin lub badań ciała, które mogą wywołać uczucie wstydu, powinna dokonać osoba tej samej płci, chyba że łączą się z tym szczególne trudności (art. 208 KPK). ' +
      LAWYER,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'karne6-kpk-eksperyment-procesowy',
    category: 'Karne',
    title: 'Wniosek o przeprowadzenie eksperymentu procesowego',
    description:
      'W celu sprawdzenia okoliczności istotnych dla sprawy można przeprowadzić doświadczenie lub odtworzenie przebiegu zdarzeń (art. 211 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('211'), kpk('212'), kpk('205')],
    authority: 'Sąd albo prokurator prowadzący postępowanie',
    deadline:
      'Brak ustawowego terminu — złóż wniosek przed zamknięciem postępowania dowodowego; sprawdź aktualny etap sprawy.',
    risk: 'elevated',
    attachments: [
      'Opis zdarzenia lub jego fragmentu, który ma zostać odtworzony',
      'Dokumentacja techniczna, szkice lub zdjęcia miejsca',
      'Wskazanie osób i przedmiotów potrzebnych do przeprowadzenia doświadczenia'
    ],
    checklist: [
      'Wskaż okoliczność o istotnym znaczeniu dla sprawy, którą eksperyment ma sprawdzić (art. 211 KPK).',
      'Opisz przebieg doświadczenia lub odtworzenia zdarzenia krok po kroku.',
      'Wskaż, jakie warunki trzeba odtworzyć, aby wynik był miarodajny.',
      'Pamiętaj, że w toku eksperymentu można dokonywać przesłuchań lub innych czynności dowodowych (art. 212 KPK).',
      SEND
    ],
    heading: 'WNIOSEK O PRZEPROWADZENIE EKSPERYMENTU PROCESOWEGO',
    intro:
      'Na podstawie art. 211 Kodeksu postępowania karnego wnoszę o przeprowadzenie eksperymentu procesowego w zakresie wskazanym poniżej.',
    sections: [
      {
        field: f('cel', 'Okoliczność do sprawdzenia', 'Jaki fakt ma zostać zweryfikowany i dlaczego ma istotne znaczenie dla sprawy.'),
        heading: 'Cel eksperymentu'
      },
      {
        field: f('przebieg', 'Proponowany przebieg', 'Opis doświadczenia lub odtworzenia zdarzenia — kolejne czynności i warunki.'),
        heading: 'Przebieg'
      },
      {
        field: f('srodki', 'Osoby, przedmioty i warunki', 'Kto i co ma brać udział w czynności; jakie warunki należy odtworzyć.'),
        heading: 'Środki i warunki'
      }
    ],
    requests: [
      'przeprowadzenie eksperymentu procesowego w zakresie wskazanym we wniosku',
      'dopuszczenie przesłuchań lub innych czynności dowodowych w toku eksperymentu (art. 212 KPK)',
      'dopuszczenie specjalisty, jeżeli czynność wymaga pomiarów, obliczeń lub utrwalenia śladów'
    ],
    note:
      'Eksperyment nie może naruszać godności uczestników ani stwarzać zagrożenia dla ich zdrowia lub bezpieczeństwa. Organ ocenia celowość i dopuszczalność czynności. ' +
      LAWYER,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'karne6-kpk-przesluchanie-z-bieglym-psychologiem',
    category: 'Karne',
    title: 'Wniosek o przesłuchanie świadka z udziałem biegłego lekarza lub psychologa',
    description:
      'Gdy istnieje wątpliwość co do stanu psychicznego świadka, jego rozwoju umysłowego lub zdolności postrzegania, można zarządzić przesłuchanie z udziałem biegłego (art. 192 § 2 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('192'), kpk('193')],
    authority: 'Sąd albo prokurator prowadzący czynność',
    deadline:
      'Brak ustawowego terminu — złóż wniosek przed wyznaczonym przesłuchaniem; sprawdź termin czynności w wezwaniu.',
    risk: 'elevated',
    attachments: [
      'Dokumentacja medyczna lub opinia o stanie zdrowia świadka',
      'Wskazanie okoliczności budzących wątpliwość co do postrzegania lub odtwarzania',
      'Dane świadka i termin planowanego przesłuchania'
    ],
    checklist: [
      'Wskaż, czy wątpliwość dotyczy stanu psychicznego, rozwoju umysłowego, czy zdolności postrzegania lub odtwarzania postrzeżeń (art. 192 § 2 KPK).',
      'Opisz konkretne fakty, a nie ogólną ocenę wiarygodności świadka.',
      'Pamiętaj, że świadek nie może sprzeciwić się przesłuchaniu z udziałem biegłego w wypadku z art. 192 § 2 KPK.',
      'Sprawdź wyłączenia z art. 192 § 3 KPK — nie dotyczy to osób, które odmówiły zeznań lub są z nich zwolnione.',
      SEND
    ],
    heading: 'WNIOSEK O PRZESŁUCHANIE ŚWIADKA Z UDZIAŁEM BIEGŁEGO',
    intro:
      'Na podstawie art. 192 § 2 Kodeksu postępowania karnego wnoszę o przesłuchanie świadka z udziałem biegłego lekarza lub biegłego psychologa.',
    sections: [
      {
        field: f('swiadek', 'Świadek', 'Imię, nazwisko i dane pozwalające wezwać świadka.'),
        heading: 'Świadek'
      },
      {
        field: f('watpliwosci', 'Wątpliwości co do stanu lub zdolności', 'Fakty dotyczące zdrowia psychicznego, rozwoju umysłowego, postrzegania lub odtwarzania.'),
        heading: 'Wątpliwości'
      },
      {
        field: f('zakres', 'Zakres udziału biegłego', 'Czego biegły ma dotyczyć: oceny zdolności do zeznań, sposobu przesłuchania, interpretacji wypowiedzi.'),
        heading: 'Zakres udziału biegłego'
      }
    ],
    requests: [
      'przesłuchanie wskazanego świadka z udziałem biegłego lekarza lub biegłego psychologa',
      'odnotowanie w protokole udziału biegłego i jego spostrzeżeń'
    ],
    note:
      'Udział biegłego nie zastępuje oceny wiarygodności zeznań przez organ. Biegły nie zadaje pytań sugerujących treść odpowiedzi (art. 171 § 4 KPK). ' +
      LAWYER,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'karne6-kpk-przesluchanie-maloletniego',
    category: 'Karne',
    title: 'Wniosek o przesłuchanie małoletniego w trybie ochronnym',
    description:
      'Pokrzywdzonego lub świadka, który nie ukończył 15 lat, w sprawach o określone przestępstwa przesłuchuje się w trybie ochronnym, zasadniczo tylko raz (art. 185a i 185b KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('185a'), kpk('185b'), kpk('185f')],
    authority: 'Sąd na posiedzeniu — sprawdź, czy sprawa należy do katalogu przestępstw z art. 185a lub 185b KPK',
    deadline:
      'Brak terminu na złożenie wniosku — sąd przeprowadza przesłuchanie nie później niż w terminie 14 dni od dnia wpływu wniosku (art. 185a § 2 KPK).',
    risk: 'elevated',
    attachments: [
      'Dokument potwierdzający wiek małoletniego',
      'Wskazanie okoliczności, które ma wyjaśnić przesłuchanie',
      'Dane opiekuna lub osoby pełnoletniej wskazanej przez małoletniego'
    ],
    checklist: [
      'Sprawdź, czy sprawa dotyczy przestępstwa wymienionego w art. 185a § 1 albo art. 185b § 1 KPK.',
      'Ustal, czy małoletni jest pokrzywdzonym, czy świadkiem — tryb i podstawa są różne.',
      'Pamiętaj, że przesłuchanie odbywa się zasadniczo tylko raz; wskaż wszystkie okoliczności, które trzeba wyjaśnić.',
      'Wskaż, czy małoletni ukończył 15 lat — od tego zależy zastosowanie art. 185a § 4 lub art. 185b § 2 KPK.',
      SEND
    ],
    heading: 'WNIOSEK O PRZESŁUCHANIE MAŁOLETNIEGO W TRYBIE OCHRONNYM',
    intro:
      'Na podstawie art. 185a albo art. 185b Kodeksu postępowania karnego wnoszę o przesłuchanie małoletniego w trybie ochronnym, z udziałem biegłego psychologa i z utrwaleniem czynności.',
    sections: [
      {
        field: f('maloletni', 'Małoletni', 'Imię, nazwisko, wiek w chwili przesłuchania i rola w sprawie.'),
        heading: 'Małoletni'
      },
      {
        field: f('przestepstwo', 'Czyn objęty postępowaniem', 'Opis czynu i kwalifikacja z akt sprawy — bez własnych ocen prawnych.'),
        heading: 'Czyn'
      },
      {
        field: f('okolicznosci', 'Okoliczności do wyjaśnienia', 'Co małoletni ma zeznać i dlaczego jego zeznania mają istotne znaczenie.'),
        heading: 'Okoliczności'
      }
    ],
    requests: [
      'przesłuchanie małoletniego w trybie art. 185a albo art. 185b KPK',
      'udział biegłego psychologa oraz utrwalenie przesłuchania za pomocą urządzenia rejestrującego obraz i dźwięk',
      'przeprowadzenie czynności w pomieszczeniu przystosowanym do przesłuchań w trybie ochronnym (art. 185f KPK)'
    ],
    note:
      'Przesłuchanie w trybie ochronnym ma chronić małoletniego; nie każde przestępstwo jest objęte tym trybem. O trybie decyduje sąd. ' +
      LAWYER,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'karne6-kpk-utrwalenie-rozprawy',
    category: 'Karne',
    title: 'Wniosek o wyrażenie zgody na utrwalenie przebiegu rozprawy przez stronę',
    description:
      'Sąd na wniosek strony może wyrazić zgodę na utrwalenie przez nią przebiegu rozprawy za pomocą urządzenia rejestrującego dźwięk (art. 358 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('358'), kpk('147')],
    authority: 'Sąd rozpoznający sprawę',
    deadline:
      'Brak ustawowego terminu — złóż wniosek przed rozprawą albo na jej początku; sprawdź pouczenie sądu i regulamin sali.',
    risk: 'standard',
    attachments: [
      'Opis urządzenia rejestrującego dźwięk',
      'Wskazanie miejsca, w którym urządzenie ma być ustawione',
      'Oświadczenie, że zapis nie będzie publikowany bez zgody sądu'
    ],
    checklist: [
      'Wskaż, że jesteś stroną postępowania — tylko strona może złożyć taki wniosek (art. 358 KPK).',
      'Opisz urządzenie i sposób rejestracji; nie może ono zakłócać przebiegu rozprawy.',
      'Pamiętaj, że sąd odmówi zgody, jeżeli przemawia przeciw temu wzgląd na prawidłowość postępowania (art. 358 KPK).',
      'Sprawdź w pouczeniu, czy rozprawa jest utrwalana przez sąd — wtedy wniosek dotyczy dodatkowego zapisu strony (art. 147 KPK).',
      SEND
    ],
    heading: 'WNIOSEK O WYRAŻENIE ZGODY NA UTRWALENIE ROZPRAWY',
    intro:
      'Na podstawie art. 358 Kodeksu postępowania karnego wnoszę o wyrażenie zgody na utrwalenie przebiegu rozprawy przez stronę za pomocą urządzenia rejestrującego dźwięk.',
    sections: [
      {
        field: f('rozprawa', 'Rozprawa', 'Sygnatura, termin i sąd rozpoznający sprawę.'),
        heading: 'Rozprawa'
      },
      {
        field: f('urzadzenie', 'Urządzenie', 'Rodzaj urządzenia i sposób jego działania; wskaż, że rejestruje tylko dźwięk.'),
        heading: 'Urządzenie'
      },
      {
        field: f('sposob', 'Sposób przeprowadzenia', 'Gdzie urządzenie będzie ustawione, kto je obsługuje i jak zapewnisz brak zakłóceń.'),
        heading: 'Sposób rejestracji'
      }
    ],
    requests: [
      'wyrażenie zgody na utrwalenie przebiegu rozprawy przez stronę za pomocą urządzenia rejestrującego dźwięk',
      'określenie warunków technicznych i organizacyjnych rejestracji'
    ],
    note:
      'Zgoda sądu dotyczy rejestracji na potrzeby strony; rozpowszechnianie zapisu może wymagać odrębnej podstawy. Zapis nie zastępuje protokołu rozprawy. ' +
      LAWYER,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'karne6-kpk-odczytanie-zeznan',
    category: 'Karne',
    title: 'Wniosek o odczytanie protokołu zeznań świadka na rozprawie',
    description:
      'Gdy zachodzą warunki z art. 391 KPK, na rozprawie można odczytać protokół wcześniejszych zeznań świadka; strony mogą też wnosić o odczytanie na podstawie art. 392 i 394 KPK.',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('391'), kpk('392'), kpk('394')],
    authority: 'Sąd rozpoznający sprawę',
    deadline:
      'Brak ustawowego terminu — zgłoś wniosek przed zamknięciem przewodu sądowego; sprawdź aktualny etap rozprawy.',
    risk: 'elevated',
    attachments: [
      'Kopia protokołu zeznań, którego dotyczy wniosek',
      'Wskazanie kart akt i daty wcześniejszego przesłuchania',
      'Dowody okoliczności z art. 391 § 1 KPK, jeżeli się na nie powołujesz'
    ],
    checklist: [
      'Wskaż podstawę: art. 391 § 1 KPK (np. odmowa zeznań, sprzeczne zeznania, pobyt za granicą) albo art. 392 KPK (brak sprzeciwu stron).',
      'Zacytuj zakres protokołu, który ma zostać odczytany — nie żądaj odczytania całych akt bez potrzeby.',
      'Pamiętaj, że odczytanie w trybie art. 392 KPK jest wyłączone, jeżeli obecna strona się temu sprzeciwia.',
      'Sprawdź, czy odczytanie dotyczy protokołu z tej samej sprawy, innej sprawy lub innego postępowania (art. 391 § 1 KPK).',
      'Jeżeli nie miałeś możliwości zapoznania się z protokołem, wskaż to jako podstawę z art. 394 § 2 pkt 1 KPK.',
      SEND
    ],
    heading: 'WNIOSEK O ODCZYTANIE PROTOKOŁU ZEZEŃ',
    intro:
      'Na podstawie art. 391 § 1 albo art. 392 Kodeksu postępowania karnego wnoszę o odczytanie na rozprawie protokołu zeznań wskazanego świadka.',
    sections: [
      {
        field: f('swiadek', 'Świadek', 'Imię, nazwisko i data wcześniejszego przesłuchania.'),
        heading: 'Świadek'
      },
      {
        field: f('podstawa', 'Podstawa odczytania', 'Wybierz podstawę i wskaż fakty, które ją uzasadniają.', 'select', [
          'art. 391 § 1 KPK — odmowa zeznań lub sprzeczne zeznania',
          'art. 391 § 1 KPK — świadek przebywa za granicą lub nie można mu doręczyć wezwania',
          'art. 391 § 1 KPK — świadek nie stawił się z powodu przeszkód lub zmarł',
          'art. 392 KPK — bezpośrednie przeprowadzenie dowodu nie jest niezbędne i nie ma sprzeciwu'
        ])
      },
      {
        field: f('zakres', 'Zakres protokołu', 'Wskaż fragmenty lub karty, które mają zostać odczytane, oraz ich znaczenie dla sprawy.'),
        heading: 'Zakres'
      }
    ],
    requests: [
      'odczytanie na rozprawie protokołu zeznań wskazanego świadka w zakresie objętym wnioskiem',
      'zwrócenie uwagi na sprzeczności z pozostałym materiałem dowodowym'
    ],
    note:
      'Odczytanie protokołu nie jest równoznaczne z uznaniem zeznań za wiarygodne. Sąd ocenia całość dowodów (art. 410 KPK). ' +
      LAWYER,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'karne6-kpk-dowod-rzeczowy-na-rozprawie',
    category: 'Karne',
    title: 'Wniosek o sprowadzenie dowodu rzeczowego na salę rozpraw',
    description:
      'Jeżeli nie stoją temu na przeszkodzie właściwości dowodu rzeczowego, na wniosek strony sprowadza się go na salę rozpraw i udostępnia stronom (art. 395 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('395'), kpk('396')],
    authority: 'Sąd rozpoznający sprawę',
    deadline:
      'Brak ustawowego terminu — złóż wniosek przed zamknięciem przewodu sądowego; sprawdź aktualny etap rozprawy.',
    risk: 'elevated',
    attachments: [
      'Opis dowodu rzeczowego i numer w wykazie dowodów',
      'Wskazanie miejsca przechowywania dowodu',
      'Kopia protokołu zatrzymania rzeczy, jeżeli jest dostępna'
    ],
    checklist: [
      'Wskaż dowód rzeczowy precyzyjnie: nazwa, numer, opis i miejsce przechowywania.',
      'Wyjaśnij, dlaczego zapoznanie się z dowodem na sali jest potrzebne do oceny okoliczności sprawy.',
      'Pamiętaj, że sąd może odmówić sprowadzenia, jeżeli stoją temu na przeszkodzie właściwości dowodu rzeczowego (art. 395 KPK).',
      'Jeżeli zapoznanie się przez pełny skład napotyka znaczne trudności, sąd może wyznaczyć sędziego do tej czynności (art. 396 § 1 KPK).',
      SEND
    ],
    heading: 'WNIOSEK O SPROWADZENIE DOWODU RZECZOWEGO',
    intro:
      'Na podstawie art. 395 Kodeksu postępowania karnego wnoszę o sprowadzenie dowodu rzeczowego na salę rozpraw i udostępnienie go stronom.',
    sections: [
      {
        field: f('dowod', 'Dowód rzeczowy', 'Nazwa, numer, opis i miejsce przechowywania dowodu.'),
        heading: 'Dowód rzeczowy'
      },
      {
        field: f('cel', 'Cel sprowadzenia', 'Jaką okoliczność ujawni bezpośrednie zapoznanie się z dowodem.'),
        heading: 'Cel'
      },
      {
        field: f('sposob', 'Sposób udostępnienia', 'Komu dowód ma być udostępniony: stronom, świadkom, biegłym; czy potrzebne są oględziny.'),
        heading: 'Sposób udostępnienia'
      }
    ],
    requests: [
      'sprowadzenie wskazanego dowodu rzeczowego na salę rozpraw',
      'udostępnienie dowodu stronom, a w razie potrzeby świadkom i biegłym',
      'przeprowadzenie oględzin dowodu w zakresie wskazanym we wniosku'
    ],
    note:
      'Dowód rzeczowy może być udostępniony w sposób wyłączający jego uszkodzenie lub zmianę. Sąd decyduje o sposobie przeprowadzenia czynności (art. 395–396 KPK). ' +
      LAWYER,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'karne6-kpk-wywiad-srodowiskowy',
    category: 'Karne',
    title: 'Wniosek o przeprowadzenie wywiadu środowiskowego',
    description:
      'W razie potrzeby sąd lub prokurator zarządza przeprowadzenie wywiadu środowiskowego przez kuratora sądowego lub inny uprawniony podmiot (art. 214 § 1 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('214'), kpk('216')],
    authority: 'Sąd albo prokurator prowadzący postępowanie',
    deadline:
      'Brak ustawowego terminu — złóż wniosek przed wydaniem wyroku; sprawdź, czy wywiad jest już obowiązkowy na podstawie art. 214 § 2 KPK.',
    risk: 'elevated',
    attachments: [
      'Wskazanie środowiska rodzinnego, szkolnego lub zawodowego',
      'Dokumenty o sytuacji majątkowej, zdrowotnej i źródłach dochodów',
      'Dane osób, które mogą udzielić informacji o oskarżonym'
    ],
    checklist: [
      'Wskaż, dlaczego wywiad jest potrzebny — np. do ustalenia właściwości, warunków osobistych lub dotychczasowego sposobu życia (art. 214 § 1 KPK).',
      'Sprawdź, czy wywiad jest obowiązkowy: w sprawach o zbrodnie, wobec oskarżonego, który w chwili czynu nie ukończył 18 lat, oraz wobec oskarżonego poniżej 21 lat w chwili czynu, któremu zarzucono umyślny występek przeciwko życiu (art. 214 § 2 KPK).',
      'Opisz środowisko, które ma być zbadane, i wskaż osoby mogące udzielić informacji.',
      'Pamiętaj, że dane osób udzielających informacji są ujawniane tylko na żądanie sądu lub prokuratora (art. 214 § 5 KPK).',
      SEND
    ],
    heading: 'WNIOSEK O PRZEPROWADZENIE WYWIADU ŚRODOWISKOWEGO',
    intro:
      'Na podstawie art. 214 § 1 Kodeksu postępowania karnego wnoszę o zarządzenie przeprowadzenia wywiadu środowiskowego dotyczącego oskarżonego.',
    sections: [
      {
        field: f('cel', 'Cel wywiadu', 'Jakie dane mają zostać ustalone i dlaczego są istotne dla rozstrzygnięcia.'),
        heading: 'Cel'
      },
      {
        field: f('srodowisko', 'Środowisko do zbadania', 'Rodzina, miejsce pracy, szkoła, miejsce zamieszkania — wskaż adresy i osoby.'),
        heading: 'Środowisko'
      },
      {
        field: f('okolicznosci', 'Okoliczności do ustalenia', 'Sytuacja majątkowa, zdrowotna, zawodowa, relacje rodzinne i dotychczasowy sposób życia.'),
        heading: 'Okoliczności'
      }
    ],
    requests: [
      'zarządzenie przeprowadzenia wywiadu środowiskowego przez kuratora sądowego lub inny uprawniony podmiot',
      'przesłuchanie w charakterze świadków osób, które dostarczyły informacji w ramach wywiadu, jeżeli będzie to potrzebne (art. 216 KPK)'
    ],
    note:
      'Wywiad środowiskowy dotyczy oskarżonego i jego otoczenia; może obejmować dane wrażliwe. Zakres informacji ogranicza cel postępowania. ' +
      LAWYER,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'karne6-kpk-zmiana-obroncy-z-urzedu',
    category: 'Karne',
    title: 'Wniosek o zwolnienie obrońcy z urzędu i wyznaczenie innego obrońcy',
    description:
      'Gdy oskarżony korzysta z obrońcy z urzędu, sąd na uzasadniony wniosek obrońcy lub oskarżonego zwalnia obrońcę z obowiązków i wyznacza innego (art. 378 § 2 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('378'), kpk('84')],
    authority: 'Sąd, przed którym toczy się sprawa',
    deadline:
      'Brak ustawowego terminu — złóż wniosek, gdy pojawi się uzasadniona przyczyna; sprawdź, czy nie trwa przerwa lub odroczenie rozprawy.',
    risk: 'elevated',
    attachments: [
      'Wskazanie przyczyn wniosku o zmianę obrońcy',
      'Korespondencja z dotychczasowym obrońcą, jeżeli jest istotna',
      'Oświadczenie o ustanowieniu obrońcy z wyboru, jeżeli oskarżony go powołał'
    ],
    checklist: [
      'Upewnij się, że chodzi o obrońcę z urzędu, a nie z wyboru — art. 378 § 2 KPK dotyczy obrony z urzędu.',
      'Opisz uzasadnioną przyczynę zmiany: brak kontaktu, sprzeczność interesów, utrata zaufania poparta faktami.',
      'Pamiętaj, że sąd rozstrzyga o zmianie; samo niezadowolenie z obrońcy może nie wystarczyć.',
      'Wskaż, czy dotychczasowy obrońca ma pełnić obowiązki do czasu podjęcia obrony przez nowego (art. 378 § 3 KPK).',
      SEND
    ],
    heading: 'WNIOSEK O ZMIANĘ OBROŃCY Z URZĘDU',
    intro:
      'Na podstawie art. 378 § 2 Kodeksu postępowania karnego wnoszę o zwolnienie dotychczasowego obrońcy z urzędu z jego obowiązków i wyznaczenie mi innego obrońcy z urzędu.',
    sections: [
      {
        field: f('obronca', 'Dotychczasowy obrońca', 'Imię, nazwisko, dane kancelarii i podstawa wyznaczenia.'),
        heading: 'Dotychczasowy obrońca'
      },
      {
        field: f('przyczyna', 'Uzasadniona przyczyna zmiany', 'Fakty: brak kontaktu, sprzeczność interesów, utrata zaufania. Wskaż daty i okoliczności.'),
        heading: 'Uzasadnienie'
      },
      {
        field: f('nowyObronca', 'Nowy obrońca', 'Czy oskarżony wskazuje konkretnego obrońcę, czy prosi o wyznaczenie przez sąd.'),
        heading: 'Nowy obrońca'
      }
    ],
    requests: [
      'zwolnienie dotychczasowego obrońcy z urzędu z obowiązków',
      'wyznaczenie innego obrońcy z urzędu',
      'umożliwienie dotychczasowemu obrońcy pełnienia obowiązków do czasu podjęcia obrony przez nowego obrońcę, jeżeli sąd uzna to za konieczne'
    ],
    note:
      'W sprawie, w której oskarżony musi mieć obrońcę, wypowiedzenie stosunku obrończego przez obrońcę z wyboru może prowadzić do wyznaczenia obrońcy z urzędu (art. 378 § 1 KPK). ' +
      LAWYER,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'karne6-kpk-porozumiewanie-z-obronca',
    category: 'Karne',
    title: 'Wniosek o umożliwienie porozumiewania się z obrońcą bez obecności innych osób',
    description:
      'Oskarżony tymczasowo aresztowany może porozumiewać się ze swoim obrońcą pod nieobecność innych osób oraz korespondencyjnie (art. 73 § 1 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('73'), kpk('84')],
    authority: 'Prokurator prowadzący postępowanie przygotowawcze albo sąd — sprawdź etap sprawy',
    deadline:
      'Brak ustawowego terminu — złóż wniosek niezwłocznie; zastrzeżenia prokuratora nie mogą być utrzymywane po upływie 14 dni od tymczasowego aresztowania (art. 73 § 4 KPK).',
    risk: 'high',
    attachments: [
      'Kopia postanowienia o tymczasowym aresztowaniu',
      'Dane obrońcy i dokument potwierdzający ustanowienie obrony',
      'Korespondencja, której dotyczy wniosek, jeżeli organ ją zatrzymał'
    ],
    checklist: [
      'Wskaż, że jesteś tymczasowo aresztowany i korzystasz z obrońcy (art. 73 § 1 KPK).',
      'Określ, czego dotyczy wniosek: rozmowy pod nieobecność innych osób, korespondencji, uchylenia zastrzeżeń prokuratora.',
      'Pamiętaj, że prokurator może zastrzec obecność osoby przy rozmowie lub kontrolę korespondencji tylko w szczególnie uzasadnionych wypadkach (art. 73 § 2–3 KPK).',
      'Sprawdź datę tymczasowego aresztowania — zastrzeżenia nie mogą trwać dłużej niż 14 dni od aresztowania (art. 73 § 4 KPK).',
      'Sprawa wysokiego ryzyka — działaj z obrońcą.'
    ],
    heading: 'WNIOSEK O UMOŻLIWIENIE POROZUMIEWANIA SIĘ Z OBROŃCĄ',
    intro:
      'Na podstawie art. 73 § 1 Kodeksu postępowania karnego wnoszę o umożliwienie mi porozumiewania się z obrońcą pod nieobecność innych osób oraz korespondencyjnie.',
    sections: [
      {
        field: f('aresztowanie', 'Tymczasowe aresztowanie', 'Data postanowienia, sąd, sygnatura i miejsce pobytu.'),
        heading: 'Tymczasowe aresztowanie'
      },
      {
        field: f('obronca', 'Obrońca', 'Imię, nazwisko, adwokat lub radca prawny, dane kancelarii.'),
        heading: 'Obrońca'
      },
      {
        field: f('zakres', 'Zakres wniosku', 'Rozmowa bez obecności innych osób, korespondencja, uchylenie zastrzeżeń prokuratora.', 'select', [
          'rozmowa z obrońcą pod nieobecność innych osób',
          'korespondencja z obrońcą bez kontroli',
          'uchylenie zastrzeżeń prokuratora',
          'wszystkie wskazane formy kontaktu'
        ])
      }
    ],
    requests: [
      'umożliwienie porozumiewania się z obrońcą pod nieobecność innych osób',
      'doręczanie korespondencji z obrońcą bez kontroli, jeżeli prokurator jej nie zastrzegł',
      'uchylenie zastrzeżeń dotyczących kontaktu z obrońcą, jeżeli upłynął termin z art. 73 § 4 KPK'
    ],
    note:
      'Ograniczenia kontaktu z obrońcą muszą mieścić się w granicach art. 73 KPK. Sprawa wysokiego ryzyka — skonsultuj wniosek z obrońcą. ' +
      LAWYER,
    addedIn: BATCH,
    audience: 'obywatel'
  })
];
