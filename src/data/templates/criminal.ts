import type { LetterTemplate, TemplateField } from '../../lib/types';
import { COMMON, SIGN, v } from '../template-helpers';

const KPK = 'https://api.sejm.gov.pl/eli/acts/DU/1997/555/text.pdf?type=T';
const KPKW = 'https://api.sejm.gov.pl/eli/acts/DU/2001/1148/text.pdf?type=T';
const LICENSE = 'Treść redakcyjna ePapug; podstawa: tekst ustawy (Dz.U. — akt prawny nieobjęty prawem autorskim).';

const BASE_FIELDS: TemplateField[] = [
  { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa', hint: 'Dane osoby składającej pismo.', type: 'text', required: true },
  { id: 'adres', label: 'Adres', hint: 'Adres do korespondencji.', type: 'text', required: true },
  { id: 'telefon', label: 'Telefon', hint: 'Opcjonalnie.', type: 'text', required: false },
  { id: 'email', label: 'E-mail', hint: 'Opcjonalnie.', type: 'text', required: false },
  { id: 'miejscowosc', label: 'Miejscowość', hint: 'Miejscowość złożenia pisma.', type: 'text', required: true },
  { id: 'data', label: 'Data pisma', hint: 'Data złożenia lub wysłania.', type: 'date', required: true },
  { id: 'podpis', label: 'Podpis', hint: 'Wpisz imię i nazwisko; dokument podpisujesz osobiście.', type: 'text', required: true }
];

export const CRIMINAL_TEMPLATES: LetterTemplate[] = [
  {
    id: 'zawiadomienie-o-przestepstwie',
    category: 'Karne',
    title: 'Zawiadomienie o podejrzeniu popełnienia przestępstwa',
    description: 'Pismo do prokuratora lub Policji. Opisujesz fakty, nie musisz znać kwalifikacji prawnej.',
    sourceType: 'editorial_derived',
    sourceUrl: KPK,
    sourceLabel: 'Kodeks postępowania karnego — tekst jednolity (ISAP)',
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpk', actShort: 'KPK', article: '304' },
      { actSlug: 'kpk', actShort: 'KPK', article: '305' },
      { actSlug: 'kpk', actShort: 'KPK', article: '49' }
    ],
    authority: 'Prokurator lub Policja',
    deadline: 'Niezwłocznie; nie ma jednego terminu dla każdego przestępstwa. Sprawdź termin przedawnienia karalności.',
    risk: 'elevated',
    attachments: ['Dowody (zdjęcia, dokumenty, korespondencja)', 'Dane świadków, jeśli znane', 'Ewentualne potwierdzenie wcześniejszego zgłoszenia'],
    fields: [
      ...BASE_FIELDS,
      { id: 'organ', label: 'Organ, do którego kierujesz pismo', hint: 'Prokuratura lub komenda Policji — nazwa i adres.', type: 'textarea', required: true },
      { id: 'opisCzynu', label: 'Opis czynu', hint: 'Co się stało, kiedy, gdzie i jak. Bez ocen prawnych.', type: 'textarea', required: true },
      { id: 'sprawca', label: 'Sprawca', hint: 'Dane znane lub opis nieznanego sprawcy. Nie wymyślaj danych.', type: 'textarea', required: false },
      { id: 'dowody', label: 'Dowody', hint: 'Wymień dokumenty, nagrania, świadków. Nie dołączaj materiałów, których nie masz.', type: 'textarea', required: true },
      { id: 'pokrzywdzony', label: 'Czy jesteś pokrzywdzonym?', hint: 'Tak / nie / nie wiem. To wpływa na uprawnienia procesowe.', type: 'select', required: true, options: ['tak', 'nie', 'nie wiem'] }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ')}

ZAWIADOMIENIE O PODEJRZENIU POPEŁNIENIA PRZESTĘPSTWA

Na podstawie art. 304 § 1 Kodeksu postępowania karnego zawiadamiam o podejrzeniu popełnienia przestępstwa.

Opis czynu:
${v(values, 'opisCzynu', 'opis czynu')}

Sprawca:
${v(values, 'sprawca', 'sprawca')}

Dowody:
${v(values, 'dowody', 'dowody')}

Czy jestem pokrzywdzonym: ${v(values, 'pokrzywdzony', 'czy jesteś pokrzywdzonym')}.

Nie przesądzam kwalifikacji prawnej czynu; opisuję fakty, które mogą wymagać oceny prawnej. Wnoszę o przyjęcie zawiadomienia, wszczęcie postępowania i poinformowanie mnie o jego przebiegu w zakresie przewidzianym w art. 49 KPK, jeżeli spełniam przesłanki pokrzywdzonego.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: to wzór. Przed złożeniem sprawdź, czy nie ujawniasz danych, których nie chcesz ujawniać, i skonsultuj się z prawnikiem.${SIGN(values)}`,
    checklist: [
      'Opisz fakty: czas, miejsce, sposób działania, skutek.',
      'Nie wymyślaj danych sprawcy ani dowodów.',
      'Zachowaj kopię zawiadomienia i potwierdzenie złożenia.',
      'Sprawdź, czy nie jesteś pokrzywdzonym i jakie masz uprawnienia.',
      'Pamiętaj o terminie przedawnienia karalności.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'wniosek-o-dostep-do-akt-karnych',
    category: 'Karne',
    title: 'Wniosek o dostęp do akt sprawy karnej',
    description: 'Wniosek o wgląd, kopie lub odpisy akt. Zakres zależy od roli procesowej i etapu sprawy.',
    sourceType: 'editorial_derived',
    sourceUrl: KPK,
    sourceLabel: 'Kodeks postępowania karnego — tekst jednolity (ISAP)',
    license: LICENSE,
    legalBasis: [{ actSlug: 'kpk', actShort: 'KPK', article: '156' }],
    authority: 'Sąd lub prokurator prowadzący postępowanie',
    deadline: 'Brak sztywnego terminu; wniosek rozpatruje się niezwłocznie. Sprawdź etap sprawy i rolę procesową.',
    risk: 'elevated',
    attachments: ['Pełnomocnictwo, jeśli działasz przez pełnomocnika', 'Potwierdzenie roli procesowej, jeśli organ go wymaga'],
    fields: [
      ...BASE_FIELDS,
      { id: 'organ', label: 'Organ prowadzący sprawę', hint: 'Sąd lub prokuratura — nazwa i adres.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura sprawy', hint: 'Numer akt lub sygnatura.', type: 'text', required: true },
      { id: 'rola', label: 'Twoja rola', hint: 'Pokrzywdzony, oskarżony, podejrzany, pełnomocnik, obrońca, inna osoba.', type: 'select', required: true, options: ['pokrzywdzony', 'oskarżony', 'podejrzany', 'pełnomocnik', 'obrońca', 'inna osoba'] },
      { id: 'forma', label: 'Forma dostępu', hint: 'Wgląd, kopie, odpisy, dostęp elektroniczny — zależnie od możliwości organu.', type: 'select', required: true, options: ['wgląd', 'kopie', 'odpisy', 'dostęp elektroniczny'] },
      { id: 'zakres', label: 'Zakres akt', hint: 'Wskaż tomy, karty lub dokumenty. Jeśli nie znasz zakresu, napisz „całość akt”.', type: 'textarea', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ prowadzący sprawę')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura sprawy')}

WNIOSEK O DOSTĘP DO AKT SPRAWY KARNEJ

Na podstawie art. 156 § 1 Kodeksu postępowania karnego wnoszę o udostępnienie akt sprawy w formie: ${v(values, 'forma', 'forma dostępu')}.

Moja rola w sprawie: ${v(values, 'rola', 'rola')}.

Zakres:
${v(values, 'zakres', 'zakres akt')}

Wnoszę o umożliwienie wglądu oraz sporządzenia odpisów lub kopii w zakresie przewidzianym przepisami. Jeżeli organ uważa, że nie spełniam przesłanek, proszę o wskazanie podstawy odmowy i pouczenie o środkach zaskarżenia.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: w postępowaniu przygotowawczym zakres dostępu może być ograniczony. To wzór, nie gwarancja udostępnienia.${SIGN(values)}`,
    checklist: [
      'Wskaż sygnaturę i organ prowadzący sprawę.',
      'Określ swoją rolę procesową.',
      'Wskaż zakres akt i formę dostępu.',
      'Sprawdź, czy potrzebne jest pełnomocnictwo.',
      'Zachowaj kopię wniosku.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'zazalenie-odmowa-wszczecia',
    category: 'Karne',
    title: 'Zażalenie na odmowę wszczęcia śledztwa',
    description: 'Zażalenie do sądu rejonowego na postanowienie prokuratora o odmowie wszczęcia postępowania.',
    sourceType: 'editorial_derived',
    sourceUrl: KPK,
    sourceLabel: 'Kodeks postępowania karnego — tekst jednolity (ISAP)',
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpk', actShort: 'KPK', article: '306' },
      { actSlug: 'kpk', actShort: 'KPK', article: '460' }
    ],
    authority: 'Sąd rejonowy — za pośrednictwem prokuratora, który wydał postanowienie',
    deadline: '7 dni od doręczenia postanowienia (art. 460 KPK), chyba że przepis szczególny stanowi inaczej.',
    risk: 'high',
    attachments: ['Kopia postanowienia', 'Dowód doręczenia', 'Zawiadomienie o przestępstwie i dowody'],
    fields: [
      ...BASE_FIELDS,
      { id: 'prokuratura', label: 'Prokuratura', hint: 'Nazwa i adres prokuratury, która wydała postanowienie.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura postanowienia', hint: 'Numer sprawy.', type: 'text', required: true },
      { id: 'dataPostanowienia', label: 'Data postanowienia', hint: 'Data wydania.', type: 'date', required: true },
      { id: 'dataDoreczenia', label: 'Data doręczenia', hint: 'Od tej daty liczy się 7 dni.', type: 'date', required: true },
      { id: 'zarzuty', label: 'Zarzuty', hint: 'Wskaż błędy ustaleń lub naruszenia przepisów. Nie kopiuj całego zawiadomienia.', type: 'textarea', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'prokuratura', 'prokuratura')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura')}

ZAŻALENIE NA POSTANOWIENIE O ODMOWIE WSZCZĘCIA ŚLEDZTWA

Na podstawie art. 306 § 1 Kodeksu postępowania karnego wnoszę zażalenie na postanowienie z dnia ${v(values, 'dataPostanowienia', 'data postanowienia')}, sygn. ${v(values, 'sygnatura', 'sygnatura')}, doręczone w dniu ${v(values, 'dataDoreczenia', 'data doręczenia')}.

Zaskarżam postanowienie w całości.

Zarzuty:
${v(values, 'zarzuty', 'zarzuty')}

Wnoszę o uchylenie postanowienia i przekazanie sprawy do ponownego rozpoznania.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: termin 7 dni jest zawity. To wzór; przed złożeniem skonsultuj się z prawnikiem.${SIGN(values)}`,
    checklist: [
      'Sprawdź datę doręczenia i czy 7 dni jeszcze biegnie.',
      'Wskaż konkretne błędy, nie tylko niezadowolenie.',
      'Dołącz kopię postanowienia i dowód doręczenia.',
      'Złóż zażalenie za pośrednictwem prokuratury.',
      'Zachowaj potwierdzenie złożenia.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'zazalenie-umorzenie',
    category: 'Karne',
    title: 'Zażalenie na umorzenie postępowania',
    description: 'Zażalenie na postanowienie o umorzeniu śledztwa lub dochodzenia.',
    sourceType: 'editorial_derived',
    sourceUrl: KPK,
    sourceLabel: 'Kodeks postępowania karnego — tekst jednolity (ISAP)',
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpk', actShort: 'KPK', article: '306' },
      { actSlug: 'kpk', actShort: 'KPK', article: '460' }
    ],
    authority: 'Sąd rejonowy — za pośrednictwem prokuratora prowadzącego postępowanie',
    deadline: '7 dni od doręczenia postanowienia (art. 460 KPK), chyba że przepis szczególny stanowi inaczej.',
    risk: 'high',
    attachments: ['Kopia postanowienia', 'Dowód doręczenia', 'Materiały potwierdzające zarzuty'],
    fields: [
      ...BASE_FIELDS,
      { id: 'prokuratura', label: 'Prokuratura', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura postanowienia', hint: 'Numer sprawy.', type: 'text', required: true },
      { id: 'dataPostanowienia', label: 'Data postanowienia', hint: '', type: 'date', required: true },
      { id: 'dataDoreczenia', label: 'Data doręczenia', hint: '', type: 'date', required: true },
      { id: 'zarzuty', label: 'Zarzuty', hint: 'Wskaż, dlaczego umorzenie jest błędne.', type: 'textarea', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'prokuratura', 'prokuratura')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura')}

ZAŻALENIE NA POSTANOWIENIE O UMORZENIU POSTĘPOWANIA

Na podstawie art. 306 § 1a Kodeksu postępowania karnego wnoszę zażalenie na postanowienie z dnia ${v(values, 'dataPostanowienia', 'data postanowienia')}, sygn. ${v(values, 'sygnatura', 'sygnatura')}, doręczone w dniu ${v(values, 'dataDoreczenia', 'data doręczenia')}.

Zaskarżam postanowienie w całości.

Zarzuty:
${v(values, 'zarzuty', 'zarzuty')}

Wnoszę o uchylenie postanowienia i kontynuowanie postępowania.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: termin 7 dni jest zawity. To wzór; przed złożeniem skonsultuj się z prawnikiem.${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy jesteś uprawniony do zażalenia.',
      'Wskaż konkretne błędy w umorzeniu.',
      'Dołącz kopię postanowienia i dowód doręczenia.',
      'Złóż w terminie 7 dni.',
      'Zachowaj potwierdzenie.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'wniosek-o-obronce-z-urzedu',
    category: 'Karne',
    title: 'Wniosek o wyznaczenie obrońcy z urzędu',
    description: 'Wniosek o obrońcę z urzędu. Wymaga wykazania, że nie stać Cię na obrońcę z wyboru.',
    sourceType: 'editorial_derived',
    sourceUrl: KPK,
    sourceLabel: 'Kodeks postępowania karnego — tekst jednolity (ISAP)',
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpk', actShort: 'KPK', article: '78' },
      { actSlug: 'kpk', actShort: 'KPK', article: '81' },
      { actSlug: 'kpk', actShort: 'KPK', article: '81a' }
    ],
    authority: 'Prezes sądu właściwego do rozpoznania sprawy lub referendarz sądowy',
    deadline: 'Niezwłocznie; wniosek rozpoznaje się niezwłocznie (art. 81a § 2 KPK).',
    risk: 'high',
    attachments: ['Oświadczenie o dochodach i sytuacji rodzinnej', 'Dokumenty potwierdzające koszty utrzymania', 'Kopia wezwania lub postanowienia o przedstawieniu zarzutów'],
    fields: [
      ...BASE_FIELDS,
      { id: 'sad', label: 'Sąd', hint: 'Sąd właściwy do rozpoznania sprawy — nazwa i adres.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura sprawy', hint: 'Numer sprawy lub etapu.', type: 'text', required: true },
      { id: 'zarzuty', label: 'Etap i zarzuty', hint: 'Krótko: postępowanie przygotowawcze, akt oskarżenia, rozprawa.', type: 'textarea', required: true },
      { id: 'sytuacja', label: 'Sytuacja majątkowa i rodzinna', hint: 'Dochody, wydatki, osoby na utrzymaniu. Nie podawaj danych zbędnych.', type: 'textarea', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'sad', 'sąd')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura')}

WNIOSEK O WYZNACZENIE OBRONCY Z URZĘDU

Na podstawie art. 81 § 1 Kodeksu postępowania karnego wnoszę o wyznaczenie mi obrońcy z urzędu.

Etap sprawy i zarzuty:
${v(values, 'zarzuty', 'etap i zarzuty')}

Nie jestem w stanie ponieść kosztów obrony bez uszczerbku dla niezbędnego utrzymania siebie i rodziny. Sytuacja:
${v(values, 'sytuacja', 'sytuacja majątkowa i rodzinna')}

Oświadczam, że podane informacje są prawdziwe. Wnoszę o rozpoznanie wniosku niezwłocznie.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: podanie nieprawdy w oświadczeniu majątkowym może mieć skutki prawne. To wzór; skonsultuj się z prawnikiem.${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy sprawa należy do przypadków obrony obowiązkowej.',
      'Przygotuj prawdziwe oświadczenie o dochodach i wydatkach.',
      'Wskaż etap sprawy i sąd.',
      'Nie podawaj danych, które nie są potrzebne.',
      'Zachowaj kopię wniosku.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'oswiadczenie-o-ustanowieniu-obroncy',
    category: 'Karne',
    title: 'Oświadczenie o ustanowieniu obrońcy',
    description: 'Oświadczenie o ustanowieniu obrońcy z wyboru (adwokata lub radcy prawnego).',
    sourceType: 'editorial_derived',
    sourceUrl: KPK,
    sourceLabel: 'Kodeks postępowania karnego — tekst jednolity (ISAP)',
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpk', actShort: 'KPK', article: '83' },
      { actSlug: 'kpk', actShort: 'KPK', article: '82' }
    ],
    authority: 'Sąd lub prokurator prowadzący postępowanie',
    deadline: 'Niezwłocznie; oświadczenie składa się organowi prowadzącemu postępowanie.',
    risk: 'elevated',
    attachments: ['Pełnomocnictwo lub upoważnienie do obrony', 'Dane obrońcy'],
    fields: [
      ...BASE_FIELDS,
      { id: 'organ', label: 'Organ prowadzący postępowanie', hint: 'Sąd lub prokuratura.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura sprawy', hint: '', type: 'text', required: true },
      { id: 'obronca', label: 'Obrońca', hint: 'Imię, nazwisko, adwokat/radca prawny, adres kancelarii.', type: 'textarea', required: true },
      { id: 'zakres', label: 'Zakres obrony', hint: 'Całe postępowanie albo określone czynności.', type: 'select', required: true, options: ['całe postępowanie', 'określone czynności'] }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ prowadzący postępowanie')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura')}

OŚWIADCZENIE O USTANOWIENIU OBRONCY

Na podstawie art. 83 § 1 Kodeksu postępowania karnego ustanawiam obrońcą:

${v(values, 'obronca', 'obrońca')}

Zakres obrony: ${v(values, 'zakres', 'zakres obrony')}.

Oświadczam, że obrońca jest osobą uprawnioną do obrony według przepisów o ustroju adwokatury lub ustawy o radcach prawnych.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy obrońca jest uprawniony do obrony.',
      'Dołącz pełnomocnictwo lub upoważnienie.',
      'Wskaż zakres obrony.',
      'Doręcz oświadczenie organowi prowadzącemu sprawę.',
      'Zachowaj kopię.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'zazalenie-na-zatrzymanie',
    category: 'Karne',
    title: 'Zażalenie na zatrzymanie',
    description: 'Zażalenie do sądu na zasadność, legalność i prawidłowość zatrzymania.',
    sourceType: 'editorial_derived',
    sourceUrl: KPK,
    sourceLabel: 'Kodeks postępowania karnego — tekst jednolity (ISAP)',
    license: LICENSE,
    legalBasis: [{ actSlug: 'kpk', actShort: 'KPK', article: '246' }],
    authority: 'Sąd rejonowy miejsca zatrzymania lub prowadzenia postępowania',
    deadline: 'Niezwłocznie; przepis nie wskazuje sztywnego terminu, a sąd rozpoznaje zażalenie niezwłocznie (art. 246 § 2 KPK).',
    risk: 'high',
    attachments: ['Dokument zatrzymania lub dane funkcjonariusza', 'Notatki z przebiegu zatrzymania', 'Dane świadków'],
    fields: [
      ...BASE_FIELDS,
      { id: 'sad', label: 'Sąd rejonowy', hint: 'Sąd miejsca zatrzymania lub prowadzenia postępowania.', type: 'textarea', required: true },
      { id: 'dataZatrzymania', label: 'Data i godzina zatrzymania', hint: 'Wskaż, jeśli znasz.', type: 'text', required: true },
      { id: 'organ', label: 'Organ zatrzymujący', hint: 'Policja, Straż Graniczna, inne — jednostka.', type: 'text', required: true },
      { id: 'okolicznosci', label: 'Okoliczności zatrzymania', hint: 'Opisz przebieg, miejsce, czas, zachowanie funkcjonariuszy.', type: 'textarea', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'sad', 'sąd rejonowy')}

ZAŻALENIE NA ZATRZYMANIE

Na podstawie art. 246 § 1 Kodeksu postępowania karnego wnoszę zażalenie na zatrzymanie mnie w dniu ${v(values, 'dataZatrzymania', 'data i godzina zatrzymania')} przez ${v(values, 'organ', 'organ zatrzymujący')}.

Wnoszę o zbadanie zasadności, legalności oraz prawidłowości zatrzymania.

Okoliczności:
${v(values, 'okolicznosci', 'okoliczności zatrzymania')}

W razie uznania bezzasadności lub nielegalności zatrzymania wnoszę o zarządzenie natychmiastowego zwolnienia oraz zawiadomienie prokuratora i organu przełożonego.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: to sprawa wysokiego ryzyka. Skontaktuj się z prawnikiem. W zagrożeniu życia lub bezpieczeństwa dzwoń pod 112.${SIGN(values)}`,
    checklist: [
      'Zapisz datę, godzinę i miejsce zatrzymania.',
      'Zapisz dane funkcjonariuszy i jednostki.',
      'Nie stawiaj oporu; zabezpiecz dowody.',
      'Skontaktuj się z prawnikiem.',
      'Złóż zażalenie niezwłocznie.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'wniosek-o-odpis-wyroku',
    category: 'Karne',
    title: 'Wniosek o sporządzenie i doręczenie uzasadnienia wyroku',
    description: 'Wniosek o uzasadnienie wyroku. Bez niego trudno przygotować apelację; termin jest zawity.',
    sourceType: 'editorial_derived',
    sourceUrl: KPK,
    sourceLabel: 'Kodeks postępowania karnego — tekst jednolity (ISAP)',
    license: LICENSE,
    legalBasis: [{ actSlug: 'kpk', actShort: 'KPK', article: '422' }],
    authority: 'Sąd, który wydał wyrok',
    deadline: '7 dni od ogłoszenia wyroku (art. 422 § 1 KPK) — termin zawity.',
    risk: 'high',
    attachments: ['Dane sprawy i sygnatura', 'Adres do doręczenia'],
    fields: [
      ...BASE_FIELDS,
      { id: 'sad', label: 'Sąd', hint: 'Sąd, który wydał wyrok.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura sprawy', hint: '', type: 'text', required: true },
      { id: 'dataWyroku', label: 'Data ogłoszenia wyroku', hint: 'Od tej daty liczy się 7 dni.', type: 'date', required: true },
      { id: 'zakres', label: 'Zakres uzasadnienia', hint: 'Całość, określone czyny lub rozstrzygnięcie o karze.', type: 'select', required: true, options: ['całość wyroku', 'określone czyny', 'kara i konsekwencje prawne'] }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'sad', 'sąd')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura')}

WNIOSEK O SPORZĄDZENIE I DORĘCZENIE UZASADNIENIA WYROKU

Na podstawie art. 422 § 1 Kodeksu postępowania karnego wnoszę o sporządzenie na piśmie i doręczenie uzasadnienia wyroku z dnia ${v(values, 'dataWyroku', 'data ogłoszenia wyroku')}, w zakresie: ${v(values, 'zakres', 'zakres uzasadnienia')}.

Proszę o doręczenie uzasadnienia na mój adres.

Uwaga: termin 7 dni jest zawity. To wzór; przed złożeniem skonsultuj się z prawnikiem.${SIGN(values)}`,
    checklist: [
      'Sprawdź datę ogłoszenia wyroku.',
      'Złóż wniosek w terminie 7 dni.',
      'Wskaż zakres uzasadnienia.',
      'Pamiętaj, że apelacja ma własny termin.',
      'Skonsultuj się z prawnikiem.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'sprzeciw-od-wyroku-nakazowego',
    category: 'Karne',
    title: 'Sprzeciw od wyroku nakazowego',
    description: 'Sprzeciw od wyroku nakazowego w sprawie o wykroczenie. Termin jest zawity.',
    sourceType: 'editorial_derived',
    sourceUrl: KPKW,
    sourceLabel: 'Kodeks postępowania w sprawach o wykroczenia — tekst jednolity (ISAP)',
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpk', actShort: 'KPK', article: '506' },
      { actSlug: 'kpk-wykroczenia', actShort: 'KPKW', article: '94' }
    ],
    authority: 'Sąd, który wydał wyrok nakazowy',
    deadline: '7 dni od doręczenia wyroku nakazowego (art. 506 § 1 KPK w zw. z art. 94 KPKW).',
    risk: 'high',
    attachments: ['Kopia wyroku nakazowego', 'Dowód doręczenia'],
    fields: [
      ...BASE_FIELDS,
      { id: 'sad', label: 'Sąd', hint: 'Sąd, który wydał wyrok nakazowy.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura sprawy', hint: '', type: 'text', required: true },
      { id: 'dataDoreczenia', label: 'Data doręczenia wyroku', hint: 'Od tej daty liczy się 7 dni.', type: 'date', required: true },
      { id: 'uzasadnienie', label: 'Uzasadnienie sprzeciwu', hint: 'Możesz je podać teraz albo rozwinąć w sądzie. Nie wymyślaj faktów.', type: 'textarea', required: false }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'sad', 'sąd')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura')}

SPRZECIW OD WYROKU NAKAZOWEGO

Na podstawie art. 506 § 1 Kodeksu postępowania karnego w związku z art. 94 Kodeksu postępowania w sprawach o wykroczenia wnoszę sprzeciw od wyroku nakazowego doręczonego mi w dniu ${v(values, 'dataDoreczenia', 'data doręczenia wyroku')}.

Uzasadnienie:
${v(values, 'uzasadnienie', 'uzasadnienie sprzeciwu')}

Wnoszę o rozpoznanie sprawy na zasadach ogólnych.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: sprzeciw powoduje utratę mocy wyroku nakazowego i rozpoznanie sprawy na rozprawie. To sprawa wysokiego ryzyka; skonsultuj się z prawnikiem.${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy otrzymałeś wyrok nakazowy, a nie mandat.',
      'Złóż sprzeciw w terminie 7 dni od doręczenia.',
      'Dołącz kopię wyroku i dowód doręczenia.',
      'Przygotuj się do rozprawy.',
      'Skonsultuj się z prawnikiem.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'odmowa-przyjecia-mandatu',
    category: 'Karne',
    title: 'Oświadczenie o odmowie przyjęcia mandatu karnego',
    description: 'Odmowa przyjęcia mandatu. Sprawa trafia do sądu; to nie jest „sprzeciw” z 7-dniowym terminem.',
    sourceType: 'editorial_derived',
    sourceUrl: KPKW,
    sourceLabel: 'Kodeks postępowania w sprawach o wykroczenia — tekst jednolity (ISAP)',
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpk-wykroczenia', actShort: 'KPKW', article: '99' },
      { actSlug: 'kpk-wykroczenia', actShort: 'KPKW', article: '98' }
    ],
    authority: 'Organ, którego funkcjonariusz nałożył mandat',
    deadline: 'Brak ustawowego terminu 7 dni. Odmowę oświadcza się przy przyjęciu mandatu; przy mandacie zaocznym sprawdź pouczenie i działaj niezwłocznie.',
    risk: 'high',
    attachments: ['Kopia mandatu lub dane mandatu', 'Dowody na okoliczności sprawy'],
    fields: [
      ...BASE_FIELDS,
      { id: 'organ', label: 'Organ', hint: 'Policja, Straż Miejska, inny organ — jednostka.', type: 'text', required: true },
      { id: 'numerMandatu', label: 'Numer mandatu', hint: 'Jeśli jest na dokumencie.', type: 'text', required: false },
      { id: 'dataMandatu', label: 'Data mandatu', hint: '', type: 'date', required: true },
      { id: 'rodzaj', label: 'Rodzaj mandatu', hint: 'Gotówkowy, kredytowany, zaoczny.', type: 'select', required: true, options: ['gotówkowy', 'kredytowany', 'zaoczny', 'nie wiem'] },
      { id: 'przyczyny', label: 'Przyczyny odmowy', hint: 'Opisz, dlaczego nie zgadzasz się z mandatem.', type: 'textarea', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ')}

OŚWIADCZENIE O ODMOWIE PRZYJĘCIA MANDATU KARNEGO

Odmawiam przyjęcia mandatu karnego z dnia ${v(values, 'dataMandatu', 'data mandatu')}${values.numerMandatu ? `, nr ${values.numerMandatu}` : ''}. Rodzaj mandatu: ${v(values, 'rodzaj', 'rodzaj mandatu')}.

Przyczyny:
${v(values, 'przyczyny', 'przyczyny odmowy')}

Wnoszę o skierowanie sprawy do sądu, zgodnie z art. 99 Kodeksu postępowania w sprawach o wykroczenia.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: odmowa nie oznacza uniewinnienia. Sprawa trafi do sądu; to wysokie ryzyko. Skonsultuj się z prawnikiem.${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy to mandat, a nie wyrok nakazowy.',
      'Zapisz numer, datę i rodzaj mandatu.',
      'Odmów przy przyjęciu mandatu albo złóż oświadczenie niezwłocznie.',
      'Przygotuj się do sprawy sądowej.',
      'Nie licz na „sprzeciw” z 7-dniowym terminem — takiego trybu nie ma.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'przywrocenie-terminu-karnego',
    category: 'Karne',
    title: 'Wniosek o przywrócenie terminu w sprawie karnej',
    description: 'Wniosek o przywrócenie zawitego terminu, składany wraz z czynnością, której termin uchybiono.',
    sourceType: 'editorial_derived',
    sourceUrl: KPK,
    sourceLabel: 'Kodeks postępowania karnego — tekst jednolity (ISAP)',
    license: LICENSE,
    legalBasis: [{ actSlug: 'kpk', actShort: 'KPK', article: '126' }],
    authority: 'Sąd lub prokurator, przed którym należało dokonać czynności',
    deadline: '7 dni od ustania przeszkody (art. 126 § 1 KPK) — termin zawity.',
    risk: 'high',
    attachments: ['Dowody przyczyny uchybienia', 'Czynność, której termin uchybiono'],
    fields: [
      ...BASE_FIELDS,
      { id: 'organ', label: 'Sąd lub prokurator', hint: 'Organ, przed którym należało dokonać czynności.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura sprawy', hint: '', type: 'text', required: true },
      { id: 'czynnosc', label: 'Czynność', hint: 'Jaką czynność chcesz wykonać?', type: 'textarea', required: true },
      { id: 'przyczyna', label: 'Przyczyna uchybienia', hint: 'Konkretne okoliczności i dowody.', type: 'textarea', required: true },
      { id: 'dataUstania', label: 'Data ustania przeszkody', hint: 'Od tej daty liczy się 7 dni.', type: 'date', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'sąd lub prokurator')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura')}

WNIOSEK O PRZYWRÓCENIE TERMINU

Na podstawie art. 126 § 1 Kodeksu postępowania karnego wnoszę o przywrócenie terminu do dokonania czynności: ${v(values, 'czynnosc', 'czynność')}.

Przeszkoda ustała w dniu ${v(values, 'dataUstania', 'data ustania przeszkody')}. Przyczyna:
${v(values, 'przyczyna', 'przyczyna uchybienia')}

Jednocześnie dokonuję czynności, której termin uchybiono.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: termin 7 dni jest zawity. To wzór; skonsultuj się z prawnikiem.${SIGN(values)}`,
    checklist: [
      'Wskaż konkretną przeszkodę, nie ogólne zapomnienie.',
      'Złóż wniosek w terminie 7 dni od ustania przeszkody.',
      'Dołącz czynność, której termin uchybiono.',
      'Zabezpiecz dowody.',
      'Skonsultuj się z prawnikiem.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'zwolnienie-z-kosztow-karnych',
    category: 'Karne',
    title: 'Wniosek o zwolnienie od kosztów sądowych',
    description: 'Wniosek o zwolnienie w całości lub części od kosztów w sprawie karnej.',
    sourceType: 'editorial_derived',
    sourceUrl: KPK,
    sourceLabel: 'Kodeks postępowania karnego — tekst jednolity (ISAP)',
    license: LICENSE,
    legalBasis: [{ actSlug: 'kpk', actShort: 'KPK', article: '623' }],
    authority: 'Sąd lub referendarz sądowy',
    deadline: 'Brak sztywnego terminu; złóż przed wniesieniem pisma, którego dotyczy opłata.',
    risk: 'elevated',
    attachments: ['Oświadczenie o sytuacji rodzinnej i majątkowej', 'Dokumenty o dochodach i wydatkach'],
    fields: [
      ...BASE_FIELDS,
      { id: 'sad', label: 'Sąd', hint: 'Sąd rozpoznający sprawę.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura sprawy', hint: '', type: 'text', required: true },
      { id: 'sytuacja', label: 'Sytuacja rodzinna i majątkowa', hint: 'Dochody, wydatki, osoby na utrzymaniu.', type: 'textarea', required: true },
      { id: 'koszty', label: 'Jakie koszty', hint: 'Wskaż pismo lub opłatę, której dotyczy wniosek.', type: 'textarea', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'sad', 'sąd')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura')}

WNIOSEK O ZWOLNIENIE OD KOSZTÓW SĄDOWYCH

Na podstawie art. 623 Kodeksu postępowania karnego wnoszę o zwolnienie mnie w całości / w części od wyłożenia kosztów: ${v(values, 'koszty', 'jakie koszty')}.

Sytuacja rodzinna i majątkowa:
${v(values, 'sytuacja', 'sytuacja rodzinna i majątkowa')}

Oświadczam, że podane informacje są prawdziwe.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}${SIGN(values)}`,
    checklist: [
      'Wskaż konkretne koszty.',
      'Opisz dochody, wydatki i osoby na utrzymaniu.',
      'Dołącz dokumenty.',
      'Nie podawaj nieprawdy.',
      'Złóż przed pismem, którego dotyczy opłata.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  }
];
