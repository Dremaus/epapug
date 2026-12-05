import type { LetterTemplate, TemplateField } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 5 (sesja 5, 2026-12-05): Kodeks postępowania karnego.
 *
 * Zasady partii:
 * - każdy artykuł w legalBasis istnieje w public/corpus/acts/kpk.json;
 * - terminy podajemy tylko wtedy, gdy wynikają z treści cytowanego artykułu;
 *   w pozostałych miejscach piszemy „sprawdź”;
 * - nie podajemy kwot ani opłat — jeśli opłata istnieje, odsyłamy do aktualnej ustawy;
 * - unikamy duplikatów: istniejące wzory karne pokrywają m.in. wniosek dowodowy,
 *   przesłuchanie świadka, opinię biegłego, konfrontację, środek zapobiegawczy,
 *   sprostowanie protokołu, zwrot rzeczy, apelację i zażalenia.
 */

const BATCH = '2026-12-05-s5';
const KPK = 'https://api.sejm.gov.pl/eli/acts/DU/2026/490/text.pdf?type=T';
const KPK_LABEL = 'Kodeks postępowania karnego — tekst jednolity (API Sejmu)';

const kpk = (article: string) => ({ actSlug: 'kpk', actShort: 'KPK', article });

function f(id: string, label: string, hint: string, type: TemplateField['type'] = 'textarea', options?: string[]): TemplateField {
  return { id, label, hint, type, required: true, ...(options ? { options } : {}) };
}

const SEND = 'Wyślij listem poleconym za potwierdzeniem odbioru albo złóż osobiście za potwierdzeniem; zachowaj kopię.';

export const BATCH5_KPK: LetterTemplate[] = [
  buildTemplate({
    id: 'karne5-kpk-zawieszenie-postepowania',
    category: 'Karne',
    title: 'Wniosek o zawieszenie postępowania karnego z powodu długotrwałej przeszkody',
    description:
      'Gdy długotrwała przeszkoda uniemożliwia prowadzenie postępowania — np. ciężka choroba oskarżonego albo niemożność jego ujęcia (art. 22 § 1 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('22')],
    authority: 'Sąd albo prokurator prowadzący postępowanie',
    deadline:
      'Art. 22 KPK nie wskazuje terminu na złożenie wniosku — złóż go, gdy przeszkoda się ujawni, i sprawdź aktualny etap sprawy.',
    risk: 'elevated',
    attachments: ['Dokumentacja medyczna lub inny dowód istnienia przeszkody', 'Kopia wezwania albo zawiadomienia o terminie czynności'],
    checklist: [
      'Wskaż długotrwałą przeszkodę: chorobę, niemożność ujęcia oskarżonego albo inną przeszkodę uniemożliwiającą prowadzenie postępowania (art. 22 § 1 KPK).',
      'Opisz, od kiedy przeszkoda trwa i kiedy może ustać — to wpływa na ocenę jej „długotrwałości”.',
      'Pamiętaj, że w czasie zawieszenia organ powinien dokonać czynności zabezpieczających dowody przed utratą (art. 22 § 3 KPK).',
      'Na postanowienie w przedmiocie zawieszenia przysługuje zażalenie (art. 22 § 2 KPK).',
      SEND
    ],
    heading: 'WNIOSEK O ZAWIESZENIE POSTĘPOWANIA',
    intro: 'Na podstawie art. 22 § 1 Kodeksu postępowania karnego wnoszę o zawieszenie postępowania na czas trwania wskazanej niżej przeszkody.',
    sections: [
      { field: f('przeszkoda', 'Przeszkoda', 'Co uniemożliwia prowadzenie postępowania i od kiedy. Podaj fakty, nie oceny.'), heading: 'Opis przeszkody' },
      { field: f('czasTrwania', 'Przewidywany czas trwania', 'Jak długo przeszkoda ma trwać i na jakiej podstawie tak sądzisz.', 'text') },
      { field: f('dowody', 'Dowody', 'Dokumentacja medyczna, zaświadczenia, inne dowody istnienia przeszkody.'), heading: 'Dowody' }
    ],
    requests: ['zawieszenie postępowania na czas trwania wskazanej przeszkody'],
    note: 'Skutki zawieszenia dla terminów i wcześniej nałożonych obowiązków sprawdź w aktualnych przepisach lub z prawnikiem.',
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'karne5-kpk-podjecie-warunkowo-umorzonego',
    category: 'Karne',
    title: 'Wniosek o podjęcie postępowania warunkowo umorzonego',
    description:
      'Gdy skazany narusza warunki okresu próby, pokrzywdzony lub oskarżyciel może żądać podjęcia warunkowo umorzonego postępowania (art. 549 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('549'), kpk('550'), kpk('551')],
    authority: 'Sąd pierwszej instancji właściwy do rozpoznania sprawy (art. 550 § 1 KPK)',
    deadline:
      'Art. 549 KPK nie wskazuje terminu na wniosek — złóż go niezwłocznie po stwierdzeniu naruszenia warunków i sprawdź akta sprawy.',
    risk: 'elevated',
    attachments: ['Odpis postanowienia o warunkowym umorzeniu postępowania', 'Dowody naruszenia warunków okresu próby'],
    checklist: [
      'Ustal, czy postępowanie zostało warunkowo umorzone, a nie umorzone bezwarunkowo.',
      'Wskaż, który warunek okresu próby został naruszony i kiedy.',
      'Wniosek może złożyć oskarżyciel, pokrzywdzony albo sądowy kurator zawodowy — nie skazany (art. 549 KPK).',
      'Na postanowienie w kwestii podjęcia postępowania przysługuje zażalenie (art. 550 § 3 KPK).',
      'Po podjęciu postępowania sprawa toczy się od nowa na zasadach ogólnych (art. 551 KPK).'
    ],
    heading: 'WNIOSEK O PODJĘCIE POSTĘPOWANIA WARUNKOWO UMORZONEGO',
    intro: 'Na podstawie art. 549 Kodeksu postępowania karnego wnoszę o podjęcie postępowania warunkowo umorzonego wskazanego niżej.',
    sections: [
      { field: f('orzeczenie', 'Orzeczenie o warunkowym umorzeniu', 'Sąd, data, sygnatura i treść postanowienia.'), heading: 'Orzeczenie' },
      { field: f('naruszenie', 'Naruszenie warunków', 'Który warunek, kiedy i w jaki sposób został naruszony.'), heading: 'Naruszenie warunków próby' },
      { field: f('dowody', 'Dowody', 'Dokumenty, świadkowie i inne dowody naruszenia.'), heading: 'Dowody' }
    ],
    requests: ['podjęcie postępowania warunkowo umorzonego'],
    note: 'Podjęcie postępowania oznacza, że sprawa toczy się od nowa na zasadach ogólnych (art. 551 KPK); to nie jest wznowienie prawomocnie zakończonego postępowania.',
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'karne5-kpk-wylaczenie-jawnosci',
    category: 'Karne',
    title: 'Wniosek o wyłączenie jawności rozprawy',
    description:
      'Ochrona ważnego interesu prywatnego, dóbr obyczajowych lub interesu państwa — sąd może wyłączyć jawność w całości albo w części (art. 360 § 1 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('360')],
    authority: 'Sąd rozpoznający sprawę',
    deadline:
      'Art. 360 KPK nie wskazuje terminu — złóż wniosek przed rozprawą albo na jej początku i sprawdź pouczenie sądu.',
    risk: 'elevated',
    attachments: ['Dowody uzasadniające ochronę interesu (np. dokumentacja medyczna, korespondencja)'],
    checklist: [
      'Wskaż podstawę z art. 360 § 1 KPK: zakłócenie spokoju publicznego, dobre obyczaje, ważny interes państwa, ważny interes prywatny, wiek oskarżonego lub świadka.',
      'Określ, czy żądasz wyłączenia jawności w całości, czy tylko co do wskazanej części rozprawy.',
      'Opisz konkretny interes, który ma być chroniony — samo niezadowolenie z jawności nie wystarczy.',
      'Pamiętaj, że sprzeciw prokuratora może uniemożliwić wyłączenie jawności (art. 360 § 2 KPK).',
      'Zachowaj kopię wniosku i potwierdzenie złożenia.'
    ],
    heading: 'WNIOSEK O WYŁĄCZENIE JAWNOŚCI ROZPRAWY',
    intro: 'Na podstawie art. 360 § 1 Kodeksu postępowania karnego wnoszę o wyłączenie jawności rozprawy w zakresie wskazanym niżej.',
    sections: [
      {
        field: f('podstawa', 'Podstawa wyłączenia', 'Wybierz podstawę z art. 360 § 1 KPK.', 'select', [
          'zakłócenie spokoju publicznego',
          'obrażanie dobrych obyczajów',
          'ważny interes państwa',
          'ważny interes prywatny',
          'wiek oskarżonego lub świadka',
          'żądanie osoby, która złożyła wniosek o ściganie'
        ])
      },
      { field: f('zakres', 'Zakres wyłączenia', 'Cała rozprawa czy tylko jej część — wskaż którą.'), heading: 'Zakres' },
      { field: f('interes', 'Interes podlegający ochronie', 'Fakty i dowody, dlaczego jawność miałaby naruszyć wskazany interes.'), heading: 'Uzasadnienie' }
    ],
    requests: ['wyłączenie jawności rozprawy w zakresie wskazanym we wniosku'],
    note: 'Wyłączenie jawności nie oznacza automatycznie tajności akt — zakres dostępu do akt regulują odrębne przepisy.',
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'karne5-kpk-uzupelnienie-wyroku',
    category: 'Karne',
    title: 'Wniosek o uzupełnienie wyroku karnego',
    description:
      'Gdy wyrok nie zawiera rozstrzygnięcia o przepadku, zaliczeniu okresu pozbawienia wolności, dowodach rzeczowych lub innym elemencie z art. 420 § 1 KPK.',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('420')],
    authority: 'Sąd, który wydał wyrok',
    deadline:
      'Art. 420 KPK nie wskazuje terminu — złóż wniosek po ogłoszeniu wyroku i sprawdź, czy nie upłynął termin apelacji.',
    risk: 'elevated',
    attachments: ['Kopia wyroku', 'Wskazanie brakującego rozstrzygnięcia'],
    checklist: [
      'Sprawdź, czy brak dotyczy elementu wymienionego w art. 420 § 1 KPK (przepadek, zaliczenie okresu pozbawienia wolności, dowody rzeczowe itd.).',
      'Wskaż, jakiego rozstrzygnięcia brakuje i jakie powinno być jego brzmienie.',
      'Na postanowienie wydane w trybie art. 420 § 1 i § 2 przysługuje zażalenie (art. 420 § 4 KPK).',
      'Nie myl uzupełnienia wyroku ze sprostowaniem protokołu rozprawy (art. 152 KPK).',
      SEND
    ],
    heading: 'WNIOSEK O UZUPEŁNIENIE WYROKU',
    intro: 'Na podstawie art. 420 § 1 Kodeksu postępowania karnego wnoszę o uzupełnienie wyroku o rozstrzygnięcie wskazane niżej.',
    sections: [
      { field: f('wyrok', 'Wyrok', 'Sąd, data, sygnatura i treść wyroku.'), heading: 'Wyrok' },
      { field: f('brak', 'Brakujące rozstrzygnięcie', 'Czego wyrok nie zawiera i dlaczego powinno to zostać rozstrzygnięte.'), heading: 'Brakujące rozstrzygnięcie' },
      { field: f('wniosek', 'Proponowane brzmienie', 'Jakie rozstrzygnięcie ma zostać wydane.'), heading: 'Proponowane rozstrzygnięcie' }
    ],
    requests: ['uzupełnienie wyroku o rozstrzygnięcie wskazane we wniosku'],
    note: 'Uzupełnienie następuje postanowieniem na posiedzeniu; strony mają prawo wziąć udział, gdy przedmiotem jest przepadek albo dowody rzeczowe (art. 420 § 3 KPK).',
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'karne5-kpk-odszkodowanie-areszt',
    category: 'Karne',
    title: 'Wniosek o odszkodowanie za niesłuszne tymczasowe aresztowanie',
    description:
      'Żądanie odszkodowania i zadośćuczynienia od Skarbu Państwa za niewątpliwie niesłuszne tymczasowe aresztowanie lub zatrzymanie (art. 552 § 4 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('552'), kpk('553'), kpk('554'), kpk('555')],
    authority: 'Sąd okręgowy właściwy ze względu na miejsce zwolnienia tymczasowo aresztowanego (art. 554 § 1 KPK)',
    deadline:
      'Rok od uprawomocnienia się orzeczenia kończącego postępowanie w sprawie (art. 555 KPK) — termin zawity, sprawdź datę uprawomocnienia.',
    risk: 'high',
    attachments: ['Kopia postanowienia o tymczasowym aresztowaniu', 'Kopia orzeczenia kończącego postępowanie', 'Dowody szkody i krzywdy'],
    checklist: [
      'Wykaż, że tymczasowe aresztowanie było niewątpliwie niesłuszne (art. 552 § 4 KPK).',
      'Wskaż sąd okręgowy właściwy ze względu na miejsce zwolnienia (art. 554 § 1 KPK).',
      'Policz rok od uprawomocnienia się orzeczenia kończącego postępowanie (art. 555 KPK).',
      'Opisz szkodę majątkową i krzywdę; nie podawaj kwot bez dokumentów.',
      'Sprawdź, czy nie zachodzi wyłączenie z art. 553 KPK, np. fałszywe zawiadomienie lub fałszywe wyjaśnienie.'
    ],
    heading: 'WNIOSEK O ODSZKODOWANIE I ZADOŚĆUCZYNIENIE',
    intro:
      'Na podstawie art. 552 § 4 w zw. z art. 554 § 1 Kodeksu postępowania karnego wnoszę o zasądzenie od Skarbu Państwa odszkodowania i zadośćuczynienia za niewątpliwie niesłuszne tymczasowe aresztowanie.',
    sections: [
      { field: f('aresztowanie', 'Tymczasowe aresztowanie', 'Kiedy zastosowano, jak długo trwało i kiedy nastąpiło zwolnienie.'), heading: 'Aresztowanie' },
      { field: f('orzeczenie', 'Orzeczenie kończące postępowanie', 'Sąd, data, sygnatura i data uprawomocnienia.'), heading: 'Orzeczenie' },
      { field: f('szkoda', 'Szkoda i krzywda', 'Utracone dochody, koszty obrony, skutki zdrowotne i rodzinne — z dowodami.'), heading: 'Szkoda i krzywda' },
      { field: f('zwolnienie', 'Miejsce zwolnienia', 'Miejscowość, w której nastąpiło zwolnienie z aresztu.', 'text') }
    ],
    requests: ['zasądzenie od Skarbu Państwa odszkodowania i zadośćuczynienia za niewątpliwie niesłuszne tymczasowe aresztowanie'],
    note: 'Stronami są wnioskodawca, prokurator i Skarb Państwa (art. 554 § 2a KPK). Sprawa wysokiego ryzyka — skonsultuj ją z adwokatem lub radcą prawnym.',
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'karne5-kpk-doprowadzenie-na-rozprawe',
    category: 'Karne',
    title: 'Wniosek o doprowadzenie na rozprawę',
    description:
      'Oskarżony pozbawiony wolności, którego obecność na rozprawie nie jest obowiązkowa, może w terminie 7 dni żądać doprowadzenia go na rozprawę (art. 353 § 3 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('353')],
    authority: 'Sąd, który wyznaczył termin rozprawy',
    deadline: '7 dni od daty doręczenia zawiadomienia o terminie rozprawy (art. 353 § 3 KPK).',
    risk: 'high',
    attachments: ['Kopia zawiadomienia o terminie rozprawy', 'Dane miejsca pozbawienia wolności'],
    checklist: [
      'Sprawdź, czy jesteś oskarżonym pozbawionym wolności, którego obecność na rozprawie nie jest obowiązkowa.',
      'Złóż wniosek w terminie 7 dni od doręczenia zawiadomienia (art. 353 § 3 KPK).',
      'Wskaż sygnaturę sprawy i termin rozprawy.',
      'Pamiętaj, że wniosek nie gwarantuje doprowadzenia — sąd ocenia go w granicach przepisów.',
      SEND
    ],
    heading: 'WNIOSEK O DOPROWADZENIE NA ROZPRAWĘ',
    intro: 'Na podstawie art. 353 § 3 Kodeksu postępowania karnego wnoszę o doprowadzenie mnie na rozprawę w terminie wskazanym w zawiadomieniu.',
    sections: [
      { field: f('zawiadomienie', 'Zawiadomienie o terminie rozprawy', 'Data doręczenia i wyznaczony termin rozprawy.', 'text') },
      { field: f('miejsce', 'Miejsce pozbawienia wolności', 'Nazwa i adres zakładu karnego lub aresztu śledczego.', 'text') },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego chcesz uczestniczyć w rozprawie osobiście.'), heading: 'Uzasadnienie' }
    ],
    requests: ['doprowadzenie mnie na rozprawę w terminie wskazanym w zawiadomieniu'],
    note: 'Sprawa wysokiego ryzyka — skonsultuj wniosek z obrońcą.',
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'karne5-kpk-odroczenie-rozprawy-termin',
    category: 'Karne',
    title: 'Wniosek o odroczenie rozprawy z powodu niezachowania terminu 7 dni',
    description:
      'Jeżeli między doręczeniem zawiadomienia a terminem rozprawy nie upłynęło 7 dni, oskarżony lub obrońca mogą żądać odroczenia przed rozpoczęciem przewodu sądowego (art. 353 § 2 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('353')],
    authority: 'Sąd, przed którym toczy się rozprawa',
    deadline:
      'Wniosek zgłasza się przed rozpoczęciem przewodu sądowego (art. 353 § 2 KPK) — po rozpoczęciu przewodu jest spóźniony.',
    risk: 'elevated',
    attachments: ['Kopia zawiadomienia o terminie rozprawy z datą doręczenia'],
    checklist: [
      'Policz dni między doręczeniem zawiadomienia a terminem rozprawy — wymagane jest co najmniej 7 dni (art. 353 § 1 KPK).',
      'Zgłoś wniosek przed rozpoczęciem przewodu sądowego (art. 353 § 2 KPK).',
      'Wskaż datę doręczenia i datę rozprawy — to podstawa wniosku.',
      'Jeżeli termin został zachowany, wniosek może nie zostać uwzględniony.',
      'Zachowaj kopię wniosku i potwierdzenie złożenia.'
    ],
    heading: 'WNIOSEK O ODROCZENIE ROZPRAWY',
    intro: 'Na podstawie art. 353 § 2 Kodeksu postępowania karnego wnoszę o odroczenie rozprawy z powodu niezachowania terminu z art. 353 § 1 KPK.',
    sections: [
      { field: f('doreczenie', 'Data doręczenia zawiadomienia', 'Data, w której otrzymałeś zawiadomienie.', 'date') },
      { field: f('termin', 'Termin rozprawy', 'Data wyznaczonej rozprawy.', 'date') },
      { field: f('obliczenie', 'Obliczenie', 'Krótko: ile dni upłynęło i dlaczego to mniej niż 7.', 'text') }
    ],
    requests: ['odroczenie rozprawy z powodu niezachowania terminu z art. 353 § 1 KPK'],
    note: 'Odroczenie nie oznacza umorzenia sprawy — sąd wyznaczy nowy termin.',
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'karne5-kpk-swiadek-na-odleglosc',
    category: 'Karne',
    title: 'Wniosek o przesłuchanie świadka na odległość',
    description:
      'Przesłuchanie świadka przy użyciu urządzeń technicznych z jednoczesnym bezpośrednim przekazem obrazu i dźwięku (art. 177 § 1a KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('177')],
    authority: 'Sąd albo prokurator prowadzący czynność',
    deadline: 'Art. 177 KPK nie wskazuje terminu — złóż wniosek przed wyznaczoną czynnością i sprawdź jej harmonogram.',
    risk: 'elevated',
    attachments: ['Dane świadka i miejsce jego przebywania', 'Uzasadnienie, dlaczego osobiste stawiennictwo jest utrudnione'],
    checklist: [
      'Wskaż świadka i miejsce, w którym przebywa.',
      'Opisz przeszkodę w osobistym stawiennictwie: odległość, chorobę, pobyt za granicą, pozbawienie wolności.',
      'Wskaż, że przesłuchanie na odległość zapewni bezpośredni przekaz obrazu i dźwięku (art. 177 § 1a KPK).',
      'Pamiętaj, że o sposobie przesłuchania decyduje organ — wniosek nie wiąże.',
      'Zachowaj kopię wniosku.'
    ],
    heading: 'WNIOSEK O PRZESŁUCHANIE ŚWIADKA NA ODLEGŁOŚĆ',
    intro:
      'Na podstawie art. 177 § 1a Kodeksu postępowania karnego wnoszę o przesłuchanie świadka przy użyciu urządzeń technicznych umożliwiających przeprowadzenie czynności na odległość.',
    sections: [
      { field: f('swiadek', 'Świadek', 'Imię, nazwisko i miejsce przebywania.'), heading: 'Świadek' },
      { field: f('przeszkoda', 'Przeszkoda w stawiennictwie', 'Dlaczego świadek nie może stawić się osobiście.'), heading: 'Przeszkoda' },
      { field: f('teza', 'Okoliczności do ustalenia', 'Co świadek ma zeznać.'), heading: 'Teza dowodowa' }
    ],
    requests: ['przesłuchanie świadka przy użyciu urządzeń technicznych umożliwiających przeprowadzenie czynności na odległość'],
    note: 'Przy przesłuchaniu na odległość w miejscu przebywania świadka bierze udział osoba wskazana w art. 177 § 1a KPK.',
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'karne5-kpk-wyrok-laczny',
    category: 'Karne',
    title: 'Wniosek o wydanie wyroku łącznego',
    description:
      'Skazany może żądać wydania wyroku łącznego, gdy zachodzą warunki do orzeczenia kary łącznej (art. 570 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('569'), kpk('570'), kpk('571'), kpk('573')],
    authority: 'Sąd, który wydał ostatni wyrok skazujący w pierwszej instancji (art. 569 § 1 KPK)',
    deadline:
      'Art. 570 KPK nie wskazuje terminu — złóż wniosek, gdy wyroki się uprawomocniły, i sprawdź, czy nie toczy się już postępowanie o wyrok łączny.',
    risk: 'elevated',
    attachments: ['Odpisy prawomocnych wyroków', 'Informacja o odbytych karach', 'Dokumenty o warunkach rodzinnych i zdrowotnych, jeżeli istotne'],
    checklist: [
      'Wskaż wyroki, które mają zostać połączone — z sygnaturami i datami uprawomocnienia.',
      'Sprawdź, czy zachodzą warunki do orzeczenia kary łącznej (art. 569 § 1 KPK).',
      'Wniosek może złożyć skazany albo prokurator (art. 570 KPK).',
      'Sąd może zwrócić się o opinie o zachowaniu i warunkach skazanego (art. 571 § 1 KPK).',
      'Pamiętaj, że wyrok łączny nie zawsze oznacza krótszą karę — sprawdź z prawnikiem.'
    ],
    heading: 'WNIOSEK O WYDANIE WYROKU ŁĄCZNEGO',
    intro: 'Na podstawie art. 570 w zw. z art. 569 § 1 Kodeksu postępowania karnego wnoszę o wydanie wyroku łącznego obejmującego wskazane niżej wyroki.',
    sections: [
      { field: f('wyroki', 'Wyroki do połączenia', 'Sygnatury, sądy, daty i wymierzone kary.'), heading: 'Wyroki' },
      { field: f('uprawomocnienie', 'Uprawomocnienie', 'Kiedy każdy wyrok stał się prawomocny.', 'text') },
      { field: f('sytuacja', 'Sytuacja osobista', 'Wiek, stan zdrowia, warunki rodzinne — jeżeli mają znaczenie.'), heading: 'Sytuacja osobista' }
    ],
    requests: ['wydanie wyroku łącznego obejmującego wskazane wyroki'],
    note: 'Wyrok łączny wydaje się po rozprawie; stawiennictwo skazanego nie jest obowiązkowe, chyba że sąd postanowi inaczej (art. 573 § 2 KPK).',
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'karne5-kpk-wznowienie-postepowania',
    category: 'Karne',
    title: 'Wniosek o wznowienie postępowania karnego',
    description:
      'Wznowienie prawomocnie zakończonego postępowania, gdy ujawniły się nowe fakty lub dowody albo w związku z postępowaniem dopuszczono się przestępstwa (art. 540 § 1 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('540'), kpk('545'), kpk('547')],
    authority: 'Sąd, który wydał orzeczenie w pierwszej instancji — sprawdź właściwość',
    deadline:
      'Art. 540 KPK nie wskazuje terminu dla wniosku na korzyść — sprawdź aktualny przepis i nie zwlekaj, bo dowody mogą się zdezaktualizować.',
    risk: 'high',
    attachments: ['Odpis prawomocnego orzeczenia', 'Nowe dowody lub dokumenty', 'Pełnomocnictwo adwokata lub radcy prawnego'],
    checklist: [
      'Wskaż podstawę z art. 540 § 1 KPK: przestępstwo w związku z postępowaniem albo nowe fakty lub dowody.',
      'Opisz, dlaczego nowe okoliczności mogłyby zmienić treść orzeczenia.',
      'Wniosek niepochodzący od prokuratora musi sporządzić i podpisać adwokat lub radca prawny (art. 545 § 2 KPK).',
      'Na postanowienie oddalające wniosek przysługuje zażalenie (art. 547 § 1 KPK).',
      'Sprawdź, czy wniosek nie jest oczywiście bezzasadny — wtedy sąd może odmówić jego przyjęcia (art. 545 § 3 KPK).'
    ],
    heading: 'WNIOSEK O WZNOWIENIE POSTĘPOWANIA',
    intro: 'Na podstawie art. 540 § 1 Kodeksu postępowania karnego wnoszę o wznowienie postępowania zakończonego wskazanym niżej prawomocnym orzeczeniem.',
    sections: [
      { field: f('orzeczenie', 'Orzeczenie', 'Sąd, data, sygnatura i treść prawomocnego orzeczenia.'), heading: 'Orzeczenie' },
      {
        field: f('podstawa', 'Podstawa wznowienia', 'Wybierz podstawę z art. 540 § 1 KPK.', 'select', [
          'przestępstwo w związku z postępowaniem',
          'nowe fakty lub dowody wskazujące na niewinność',
          'nowe fakty lub dowody co do kwalifikacji lub kary',
          'nowe fakty lub dowody co do umorzenia'
        ])
      },
      { field: f('noweOkolicznosci', 'Nowe fakty lub dowody', 'Co się ujawniło, kiedy i dlaczego nie było znane wcześniej.'), heading: 'Nowe okoliczności' },
      { field: f('wplyw', 'Wpływ na orzeczenie', 'Dlaczego nowe okoliczności mogłyby zmienić orzeczenie.'), heading: 'Wpływ na orzeczenie' }
    ],
    requests: ['wznowienie postępowania zakończonego wskazanym orzeczeniem'],
    note: 'Sprawa wysokiego ryzyka — wniosek musi przygotować adwokat lub radca prawny (art. 545 § 2 KPK).',
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'karne5-kpk-prosba-o-ulaskawienie',
    category: 'Karne',
    title: 'Prośba o ułaskawienie',
    description:
      'Skazany lub osoba bliska może wnieść prośbę o ułaskawienie do sądu, który wydał wyrok w pierwszej instancji (art. 560 § 1 i art. 561 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('560'), kpk('561'), kpk('563'), kpk('566')],
    authority: 'Sąd, który wydał wyrok w pierwszej instancji (art. 561 § 1 KPK)',
    deadline:
      'Sąd powinien rozpoznać prośbę w ciągu 2 miesięcy od jej otrzymania (art. 561 § 2 KPK). Ponowna prośba przed upływem roku od negatywnego załatwienia może być pozostawiona bez rozpoznania (art. 566 KPK).',
    risk: 'elevated',
    attachments: ['Odpis wyroku', 'Dokumenty o zachowaniu po wyroku, stanie zdrowia i warunkach rodzinnych', 'Dowody naprawienia szkody, jeżeli dotyczy'],
    checklist: [
      'Ustal, czy jesteś osobą uprawnioną: skazany, krewny w linii prostej, rodzeństwo, małżonek lub osoba we wspólnym pożyciu (art. 560 § 1 KPK).',
      'Prośbę składa się do sądu pierwszej instancji (art. 561 § 1 KPK).',
      'Opisz zachowanie po wyroku, wykonaną karę, stan zdrowia, warunki rodzinne i naprawienie szkody (art. 563 KPK).',
      'Sprawdź, czy nie upłynął rok od negatywnego załatwienia poprzedniej prośby (art. 566 KPK).',
      'Zachowaj kopię prośby i potwierdzenie złożenia.'
    ],
    heading: 'PROŚBA O UŁASKAWIENIE',
    intro: 'Na podstawie art. 560 § 1 w zw. z art. 561 § 1 Kodeksu postępowania karnego wnoszę prośbę o ułaskawienie.',
    sections: [
      { field: f('wyrok', 'Wyrok', 'Sąd, sygnatura, data i wymierzona kara.'), heading: 'Wyrok' },
      { field: f('okolicznosci', 'Okoliczności przemawiające za ułaskawieniem', 'Zachowanie po wyroku, zdrowie, rodzina, naprawienie szkody.'), heading: 'Uzasadnienie' },
      { field: f('dotychczasowe', 'Poprzednie prośby', 'Czy składałeś już prośbę i jak została załatwiona. Jeżeli nie — wpisz „brak”.', 'text') }
    ],
    requests: ['uwzględnienie prośby o ułaskawienie'],
    note: 'Ułaskawienie należy do Prezydenta Rzeczypospolitej Polskiej; sąd wydaje opinię i przekazuje sprawę dalej (art. 564–565 KPK).',
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'karne5-kpk-koszty-procesu',
    category: 'Karne',
    title: 'Wniosek o rozstrzygnięcie o kosztach procesu',
    description:
      'Gdy orzeczenie nie zawiera rozstrzygnięcia o kosztach albo trzeba dodatkowo ustalić ich wysokość, sąd wydaje orzeczenie w tym przedmiocie (art. 626 § 2 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('616'), kpk('617'), kpk('626')],
    authority: 'Sąd pierwszej instancji, sąd odwoławczy albo referendarz sądowy — zależnie od etapu (art. 626 § 2 KPK)',
    deadline:
      'Art. 626 KPK nie wskazuje terminu — złóż wniosek po wydaniu orzeczenia i sprawdź, czy nie upłynął termin apelacji.',
    risk: 'standard',
    attachments: ['Kopia orzeczenia', 'Dowody poniesienia kosztów (rachunki, faktury, potwierdzenia przelewów)'],
    checklist: [
      'Wskaż, jakiego rozstrzygnięcia o kosztach brakuje albo co wymaga dodatkowego ustalenia (art. 626 § 2 KPK).',
      'Do kosztów procesu należą koszty sądowe i uzasadnione wydatki stron, w tym koszty jednego obrońcy lub pełnomocnika (art. 616 § 1 KPK).',
      'Dołącz dowody poniesienia wydatków — bez nich sąd nie ustali ich wysokości.',
      'Na orzeczenie w przedmiocie kosztów służy zażalenie, jeżeli nie wniesiono apelacji (art. 626 § 3 KPK).'
    ],
    heading: 'WNIOSEK O ROZSTRZYGNIĘCIE O KOSZTACH PROCESU',
    intro: 'Na podstawie art. 626 § 2 Kodeksu postępowania karnego wnoszę o wydanie orzeczenia o kosztach procesu w zakresie wskazanym niżej.',
    sections: [
      { field: f('orzeczenie', 'Orzeczenie', 'Sąd, data, sygnatura i treść orzeczenia.'), heading: 'Orzeczenie' },
      { field: f('koszty', 'Koszty do rozstrzygnięcia', 'Jakie koszty i w jakim zakresie nie zostały rozstrzygnięte.'), heading: 'Koszty' },
      { field: f('dowody', 'Dowody poniesienia kosztów', 'Rachunki, faktury, potwierdzenia przelewów.'), heading: 'Dowody' }
    ],
    requests: ['wydanie orzeczenia o kosztach procesu w zakresie wskazanym we wniosku'],
    note: 'Nie podajemy kwot opłat — rodzaje i wysokość opłat określa odrębna ustawa (art. 617 KPK); sprawdź aktualne przepisy.',
    addedIn: BATCH,
    audience: 'obywatel'
  })
];
