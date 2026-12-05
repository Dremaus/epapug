import type { LetterTemplate } from '../../lib/types';
import { v, COMMON, SIGN } from '../template-helpers';

/**
 * Wzory redakcyjne z zakresu prawa pracy i ubezpieczeń społecznych.
 * Podstawy prawne wskazują wyłącznie artykuły obecne w korpusie ePapug.
 * Terminy i tryby, które nie wynikają wprost z cytowanego artykułu, opisano
 * jako wymagające sprawdzenia w aktualnym tekście właściwej ustawy.
 * Wzory nie zastępują porady prawnej i nie przesądzają wyniku sprawy.
 */
export const LABOR_TEMPLATES: LetterTemplate[] = [
  {
    id: 'praca-wypowiedzenie-pracownika',
    category: 'Praca',
    title: 'Wypowiedzenie umowy o pracę przez pracownika',
    description: 'Oświadczenie pracownika o rozwiązaniu umowy o pracę za wypowiedzeniem. Wskaż rodzaj umowy i prawidłowy okres wypowiedzenia; sprawdź, czy umowa nie przewiduje postanowień korzystniejszych.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1974/141',
    sourceLabel: 'Kodeks pracy — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy (Dz.U. — akt prawny nieobjęty prawem autorskim).',
    legalBasis: [
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '30' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '36' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '97' }
    ],
    authority: 'Pracodawca',
    deadline: 'Okres wypowiedzenia wynika z art. 36 § 1 Kodeksu pracy i zależy od okresu zatrudnienia u danego pracodawcy. Oświadczenie powinno być złożone na piśmie (art. 30 § 3 Kodeksu pracy).',
    risk: 'elevated',
    attachments: [
      'Kopia umowy o pracę',
      'Potwierdzenie doręczenia oświadczenia pracodawcy',
      'Ewentualne pełnomocnictwo'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: 'Dane pracownika składającego oświadczenie.', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: 'Adres do korespondencji.', type: 'text', required: true },
      { id: 'telefon', label: 'Telefon', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'email', label: 'E-mail', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'pracodawca', label: 'Pracodawca', hint: 'Nazwa i adres pracodawcy.', type: 'textarea', required: true },
      { id: 'stanowisko', label: 'Stanowisko', hint: 'Stanowisko zajmowane w chwili wypowiedzenia.', type: 'text', required: true },
      { id: 'dataZawarcia', label: 'Data zawarcia umowy', hint: 'Data wskazana w umowie o pracę.', type: 'date', required: true },
      { id: 'rodzajUmowy', label: 'Rodzaj umowy', hint: 'Wybierz rodzaj umowy.', type: 'select', required: true, options: ['na czas nieokreślony', 'na czas określony', 'na okres próbny'] },
      { id: 'okresWypowiedzenia', label: 'Okres wypowiedzenia', hint: 'np. 2 tygodnie, 1 miesiąc, 3 miesiące. Sprawdź art. 36 Kodeksu pracy.', type: 'text', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: 'Miejscowość złożenia oświadczenia.', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: 'Data złożenia lub wysłania.', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: 'Oświadczenie podpisujesz osobiście.', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'pracodawca', 'pracodawca')}

WYPOWIEDZENIE UMOWY O PRACĘ

Na podstawie art. 30 § 1 pkt 2 Kodeksu pracy wypowiadam umowę o pracę zawartą w dniu ${v(values, 'dataZawarcia', 'data zawarcia umowy')} na stanowisku ${v(values, 'stanowisko', 'stanowisko')}, rodzaj umowy: ${v(values, 'rodzajUmowy', 'rodzaj umowy')}.

Oświadczenie składam na piśmie zgodnie z art. 30 § 3 Kodeksu pracy. Okres wypowiedzenia wskazuję jako ${v(values, 'okresWypowiedzenia', 'okres wypowiedzenia')}. Jego długość wynika z art. 36 § 1 Kodeksu pracy i zależy od okresu zatrudnienia u tego pracodawcy; sprawdź, czy umowa lub przepis szczególny nie przewiduje innego okresu.

Nie podaję przyczyny wypowiedzenia, ponieważ art. 30 § 4 Kodeksu pracy wymaga wskazania przyczyny w oświadczeniu pracodawcy, a nie pracownika.

Proszę o:
1) potwierdzenie przyjęcia oświadczenia;
2) wydanie świadectwa pracy zgodnie z art. 97 Kodeksu pracy;
3) rozliczenie wynagrodzenia oraz ekwiwalentu za niewykorzystany urlop zgodnie z art. 171 Kodeksu pracy.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: przed złożeniem oświadczenia sprawdź, czy nie wiążą Cię dodatkowe zobowiązania, np. zakaz konkurencji, szkolenie z obowiązkiem zwrotu kosztów lub umowa o zakazie pracy u konkurencji.${SIGN(values)}`,
    checklist: [
      'Sprawdź rodzaj umowy i staż pracy u danego pracodawcy.',
      'Ustal okres wypowiedzenia z art. 36 § 1 Kodeksu pracy.',
      'Złóż oświadczenie na piśmie i zachowaj kopię.',
      'Zachowaj dowód doręczenia pracodawcy.',
      'Sprawdź, czy umowa nie przewiduje dodatkowych skutków rozwiązania.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'praca-rozwiazanie-bez-wypowiedzenia',
    category: 'Praca',
    title: 'Rozwiązanie umowy o pracę bez wypowiedzenia przez pracownika',
    description: 'Oświadczenie pracownika o rozwiązaniu umowy bez wypowiedzenia w trybie art. 55 Kodeksu pracy. Wskaż przyczynę i podstawę: szkodliwy wpływ pracy na zdrowie albo ciężkie naruszenie obowiązków przez pracodawcę.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1974/141',
    sourceLabel: 'Kodeks pracy — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '55' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '52' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '97' }
    ],
    authority: 'Pracodawca',
    deadline: 'Oświadczenie należy złożyć niezwłocznie. Art. 55 § 2 Kodeksu pracy odsyła do art. 52 § 2 Kodeksu pracy, który przewiduje co do zasady miesiąc od uzyskania wiadomości o okoliczności uzasadniającej rozwiązanie — sprawdź aktualny stan prawny.',
    risk: 'high',
    attachments: [
      'Orzeczenie lekarskie albo dowody naruszeń obowiązków przez pracodawcę',
      'Kopia umowy o pracę',
      'Potwierdzenie doręczenia oświadczenia'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: 'Dane pracownika.', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: 'Adres do korespondencji.', type: 'text', required: true },
      { id: 'telefon', label: 'Telefon', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'email', label: 'E-mail', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'pracodawca', label: 'Pracodawca', hint: 'Nazwa i adres pracodawcy.', type: 'textarea', required: true },
      { id: 'stanowisko', label: 'Stanowisko', hint: 'Stanowisko zajmowane w chwili rozwiązania.', type: 'text', required: true },
      { id: 'dataZawarcia', label: 'Data zawarcia umowy', hint: 'Data wskazana w umowie.', type: 'date', required: true },
      { id: 'podstawa', label: 'Podstawa rozwiązania', hint: 'Wybierz podstawę z art. 55 Kodeksu pracy.', type: 'select', required: true, options: ['art. 55 § 1 — szkodliwy wpływ pracy na zdrowie', 'art. 55 § 1[1] — ciężkie naruszenie obowiązków przez pracodawcę'] },
      { id: 'przyczyna', label: 'Przyczyna rozwiązania', hint: 'Opisz konkretne okoliczności i wskaż dowody. Nie ograniczaj się do ogólnej oceny.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: 'Oświadczenie podpisujesz osobiście.', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'pracodawca', 'pracodawca')}

ROZWIĄZANIE UMOWY O PRACĘ BEZ WYPOWIEDZENIA

Na podstawie ${v(values, 'podstawa', 'podstawa rozwiązania')} Kodeksu pracy rozwiązuję umowę o pracę zawartą w dniu ${v(values, 'dataZawarcia', 'data zawarcia umowy')} na stanowisku ${v(values, 'stanowisko', 'stanowisko')}, bez zachowania okresu wypowiedzenia.

Przyczyna rozwiązania:
${v(values, 'przyczyna', 'przyczyna rozwiązania')}

Oświadczenie składam na piśmie i podaję przyczynę, zgodnie z art. 55 § 2 Kodeksu pracy.

Skutki rozwiązania w trybie art. 55 § 1 i § 1[1] Kodeksu pracy określa art. 55 § 3 Kodeksu pracy. Kwestię ewentualnego odszkodowania w przypadku ciężkiego naruszenia podstawowych obowiązków przez pracodawcę reguluje art. 55 § 1[1] Kodeksu pracy; ocena przesłanek należy do sądu.

Proszę o wydanie świadectwa pracy zgodnie z art. 97 Kodeksu pracy oraz o rozliczenie należności.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: to rozwiązanie jest sprawą wysokiego ryzyka. Przed złożeniem oświadczenia skonsultuj się z prawnikiem i zabezpiecz dowody przyczyny.${SIGN(values)}`,
    checklist: [
      'Ustal, która podstawa z art. 55 Kodeksu pracy rzeczywiście zachodzi.',
      'Zabezpiecz orzeczenie lekarskie albo dowody naruszeń obowiązków.',
      'Wskaż przyczynę konkretnie i rzeczowo.',
      'Złóż oświadczenie na piśmie.',
      'Zachowaj kopię i dowód doręczenia.',
      'Skonsultuj sprawę z prawnikiem — to sprawa wysokiego ryzyka.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'praca-odwolanie-wypowiedzenie',
    category: 'Praca',
    title: 'Odwołanie od wypowiedzenia do sądu pracy',
    description: 'Pismo pracownika kierowane do sądu pracy w sprawie wypowiedzenia umowy. Termin wynosi 21 dni od doręczenia wypowiedzenia (art. 264 § 1 Kodeksu pracy). Wskaż żądanie: bezskuteczność, przywrócenie do pracy albo odszkodowanie.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1974/141',
    sourceLabel: 'Kodeks pracy — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '44' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '45' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '264' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '265' }
    ],
    authority: 'Sąd rejonowy — sąd pracy właściwy ze względu na miejsce pracy',
    deadline: '21 dni od dnia doręczenia pisma wypowiadającego umowę o pracę (art. 264 § 1 Kodeksu pracy). Wniosek o przywrócenie uchybionego terminu składa się w ciągu 7 dni od ustania przyczyny uchybienia (art. 265 § 2 Kodeksu pracy).',
    risk: 'high',
    attachments: [
      'Kopia wypowiedzenia',
      'Dowód doręczenia wypowiedzenia',
      'Kopia umowy o pracę',
      'Dokumenty potwierdzające zarzuty'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: 'Dane powoda.', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: 'Adres do korespondencji.', type: 'text', required: true },
      { id: 'sad', label: 'Sąd pracy', hint: 'Nazwa i adres sądu rejonowego — wydział pracy.', type: 'textarea', required: true },
      { id: 'pracodawca', label: 'Pracodawca', hint: 'Nazwa i adres pozwanego.', type: 'textarea', required: true },
      { id: 'stanowisko', label: 'Stanowisko', hint: 'Stanowisko zajmowane przed wypowiedzeniem.', type: 'text', required: true },
      { id: 'dataWypowiedzenia', label: 'Data wypowiedzenia', hint: 'Data wskazana w piśmie.', type: 'date', required: true },
      { id: 'dataDoreczenia', label: 'Data doręczenia', hint: 'Od tej daty liczy się 21 dni.', type: 'date', required: true },
      { id: 'zadanie', label: 'Żądanie', hint: 'Wybierz główne żądanie.', type: 'select', required: true, options: ['uznanie wypowiedzenia za bezskuteczne', 'przywrócenie do pracy', 'odszkodowanie'] },
      { id: 'uzasadnienie', label: 'Uzasadnienie', hint: 'Wskaż, dlaczego wypowiedzenie jest nieuzasadnione lub narusza przepisy. Nie oceniaj szans.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: 'Pozew podpisujesz osobiście.', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'sad', 'sąd pracy')}

Powód: ${v(values, 'imieNazwisko', 'imię i nazwisko')}
Pozwany: ${v(values, 'pracodawca', 'pracodawca')}

ODWOŁANIE OD WYPOWIEDZENIA UMOWY O PRACĘ

Na podstawie art. 44 i art. 264 § 1 Kodeksu pracy wnoszę odwołanie od wypowiedzenia umowy o pracę z dnia ${v(values, 'dataWypowiedzenia', 'data wypowiedzenia')}, doręczonego mi w dniu ${v(values, 'dataDoreczenia', 'data doręczenia')}, dotyczącego stanowiska ${v(values, 'stanowisko', 'stanowisko')}.

Wnoszę o ${v(values, 'zadanie', 'żądanie')} — zgodnie z art. 45 § 1 Kodeksu pracy.

Uzasadnienie:
${v(values, 'uzasadnienie', 'uzasadnienie')}

Pouczenie: odwołanie wnosi się w ciągu 21 dni od dnia doręczenia pisma wypowiadającego umowę o pracę (art. 264 § 1 Kodeksu pracy). Jeżeli termin został uchybiony bez winy pracownika, można złożyć wniosek o jego przywrócenie w ciągu 7 dni od ustania przyczyny uchybienia (art. 265 Kodeksu pracy).

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: wybór między bezskutecznością, przywróceniem do pracy a odszkodowaniem ma skutki procesowe. Skonsultuj się z prawnikiem — to sprawa wysokiego ryzyka.${SIGN(values)}`,
    checklist: [
      'Sprawdź datę doręczenia wypowiedzenia i policz 21 dni.',
      'Ustal, czy występujesz o bezskuteczność, przywrócenie czy odszkodowanie.',
      'Wskaż konkretne naruszenia lub brak uzasadnienia.',
      'Dołącz wypowiedzenie, dowód doręczenia i umowę.',
      'Złóż pismo w sądzie pracy i zachowaj potwierdzenie.',
      'Skonsultuj sprawę z prawnikiem — to sprawa wysokiego ryzyka.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'praca-wniosek-urlop',
    category: 'Praca',
    title: 'Wniosek o urlop wypoczynkowy',
    description: 'Wniosek pracownika o udzielenie urlopu wypoczynkowego w wskazanym terminie. Termin podlega ustaleniu z pracodawcą zgodnie z planem urlopów; urlop powinien być udzielony w roku kalendarzowym, w którym pracownik nabył do niego prawo.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1974/141',
    sourceLabel: 'Kodeks pracy — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '152' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '154' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '161' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '162' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '163' }
    ],
    authority: 'Pracodawca',
    deadline: 'Brak ustawowego terminu na złożenie wniosku. Urlop powinien być udzielony w roku kalendarzowym, w którym pracownik nabył do niego prawo (art. 161 Kodeksu pracy). Termin uzgadnia się zgodnie z planem urlopów (art. 163 Kodeksu pracy).',
    risk: 'standard',
    attachments: [
      'Ewentualny plan urlopów',
      'Potwierdzenie złożenia wniosku'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'pracodawca', label: 'Pracodawca', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'stanowisko', label: 'Stanowisko', hint: '', type: 'text', required: true },
      { id: 'dataOd', label: 'Urlop od', hint: 'Pierwszy dzień urlopu.', type: 'date', required: true },
      { id: 'dataDo', label: 'Urlop do', hint: 'Ostatni dzień urlopu.', type: 'date', required: true },
      { id: 'liczbaDni', label: 'Liczba dni', hint: 'Liczba dni roboczych urlopu.', type: 'text', required: true },
      { id: 'rok', label: 'Rok kalendarzowy', hint: 'Rok, z którego przysługuje urlop.', type: 'text', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'pracodawca', 'pracodawca')}

WNIOSEK O UDZIELENIE URLOPU WYPOCZYNKOWEGO

Na podstawie art. 152 § 1 Kodeksu pracy wnoszę o udzielenie urlopu wypoczynkowego za rok ${v(values, 'rok', 'rok kalendarzowy')} w wymiarze ${v(values, 'liczbaDni', 'liczba dni')} dni, od ${v(values, 'dataOd', 'pierwszy dzień urlopu')} do ${v(values, 'dataDo', 'ostatni dzień urlopu')}, na stanowisku ${v(values, 'stanowisko', 'stanowisko')}.

Wymiar urlopu wynika z art. 154 Kodeksu pracy i zależy od stażu pracy oraz wymiaru czasu pracy. Termin urlopu powinien być ustalony zgodnie z planem urlopów (art. 163 Kodeksu pracy). Jeżeli urlop ma być dzielony, co najmniej jedna część powinna trwać nie mniej niż 14 kolejnych dni kalendarzowych (art. 162 Kodeksu pracy).

Proszę o potwierdzenie terminu urlopu.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: sprawdź, czy nie korzystasz już z urlopu na żądanie w danym roku; jego zasady określa odrębny przepis Kodeksu pracy.${SIGN(values)}`,
    checklist: [
      'Sprawdź saldo urlopu i rok, z którego przysługuje.',
      'Uwzględnij plan urlopów i potrzeby pracodawcy.',
      'Jeżeli dzielisz urlop, zaplanuj co najmniej 14 kolejnych dni jednej części.',
      'Złóż wniosek w formie przyjętej u pracodawcy.',
      'Zachowaj potwierdzenie złożenia.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'praca-wniosek-urlop-bezplatny',
    category: 'Praca',
    title: 'Wniosek o urlop bezpłatny',
    description: 'Wniosek pracownika o udzielenie urlopu bezpłatnego. Udzielenie zależy od zgody pracodawcy; okresu urlopu bezpłatnego nie wlicza się do okresu pracy, od którego zależą uprawnienia pracownicze, chyba że przepis szczególny stanowi inaczej.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1974/141',
    sourceLabel: 'Kodeks pracy — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '174' }
    ],
    authority: 'Pracodawca',
    deadline: 'Brak ustawowego terminu. Udzielenie urlopu bezpłatnego zależy od zgody pracodawcy (art. 174 § 1 Kodeksu pracy) — złóż wniosek z odpowiednim wyprzedzeniem.',
    risk: 'standard',
    attachments: [
      'Potwierdzenie złożenia wniosku',
      'Ewentualne dokumenty uzasadniające wniosek'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'telefon', label: 'Telefon', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'email', label: 'E-mail', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'pracodawca', label: 'Pracodawca', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'stanowisko', label: 'Stanowisko', hint: '', type: 'text', required: true },
      { id: 'dataOd', label: 'Urlop od', hint: 'Pierwszy dzień urlopu bezpłatnego.', type: 'date', required: true },
      { id: 'dataDo', label: 'Urlop do', hint: 'Ostatni dzień urlopu bezpłatnego.', type: 'date', required: true },
      { id: 'przyczyna', label: 'Powód wniosku', hint: 'Krótko opisz powód. Nie podawaj zbędnych danych wrażliwych.', type: 'textarea', required: false },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'pracodawca', 'pracodawca')}

WNIOSEK O UDZIELENIE URLOPU BEZPŁATNEGO

Na podstawie art. 174 § 1 Kodeksu pracy wnoszę o udzielenie urlopu bezpłatnego od ${v(values, 'dataOd', 'pierwszy dzień urlopu')} do ${v(values, 'dataDo', 'ostatni dzień urlopu')} na stanowisku ${v(values, 'stanowisko', 'stanowisko')}.

Powód wniosku:
${v(values, 'przyczyna', 'powód wniosku')}

Przyjmuję do wiadomości, że udzielenie urlopu bezpłatnego zależy od zgody pracodawcy (art. 174 § 1 Kodeksu pracy), a okresu urlopu bezpłatnego nie wlicza się do okresu pracy, od którego zależą uprawnienia pracownicze (art. 174 § 2 Kodeksu pracy), chyba że przepis szczególny stanowi inaczej.

Proszę o pisemne potwierdzenie udzielenia urlopu i jego okresu.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: przed złożeniem wniosku sprawdź skutki dla ubezpieczeń społecznych, stażu urlopowego i innych uprawnień.${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy sprawa nie jest uregulowana przepisem szczególnym.',
      'Ustal okres urlopu i jego wpływ na uprawnienia pracownicze.',
      'Złóż wniosek z odpowiednim wyprzedzeniem.',
      'Odbierz pisemne potwierdzenie udzielenia urlopu.',
      'Zachowaj kopię wniosku.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'praca-wniosek-swiadectwo',
    category: 'Praca',
    title: 'Wniosek o wydanie świadectwa pracy',
    description: 'Wniosek do pracodawcy o wydanie świadectwa pracy za okres zatrudnienia, za który dokument nie został wydany. Świadectwo wydaje się co do zasady w dniu ustania stosunku pracy, a w razie przeszkody — w ciągu 7 dni.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1974/141',
    sourceLabel: 'Kodeks pracy — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '97' }
    ],
    authority: 'Pracodawca',
    deadline: 'Świadectwo pracy wydaje się w dniu ustania stosunku pracy; jeżeli nie jest to możliwe, pracodawca przesyła je w ciągu 7 dni od upływu tego terminu (art. 97 § 1 Kodeksu pracy). W przypadku kolejnej umowy z tym samym pracodawcą — w ciągu 7 dni od złożenia wniosku (art. 97 § 1[2] Kodeksu pracy).',
    risk: 'standard',
    attachments: [
      'Kopia umowy o pracę',
      'Dokument potwierdzający rozwiązanie lub wygaśnięcie stosunku pracy',
      'Potwierdzenie złożenia wniosku'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: 'Adres, na który ma zostać wysłane świadectwo.', type: 'text', required: true },
      { id: 'telefon', label: 'Telefon', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'email', label: 'E-mail', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'pracodawca', label: 'Pracodawca', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'stanowisko', label: 'Stanowisko', hint: '', type: 'text', required: true },
      { id: 'okresZatrudnienia', label: 'Okres zatrudnienia', hint: 'np. od 1.02.2020 do 31.10.2026.', type: 'text', required: true },
      { id: 'dataRozwiazania', label: 'Data rozwiązania lub wygaśnięcia', hint: '', type: 'date', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'pracodawca', 'pracodawca')}

WNIOSEK O WYDANIE ŚWIADECTWA PRACY

Na podstawie art. 97 § 1 i § 1[1] Kodeksu pracy wnoszę o wydanie świadectwa pracy za okres zatrudnienia ${v(values, 'okresZatrudnienia', 'okres zatrudnienia')} na stanowisku ${v(values, 'stanowisko', 'stanowisko')}, którego stosunek pracy ustał w dniu ${v(values, 'dataRozwiazania', 'data rozwiązania lub wygaśnięcia')}.

Proszę o wskazanie w świadectwie informacji wymaganych przez art. 97 § 2 Kodeksu pracy, a jeżeli złożę odrębne żądanie — także informacji o wysokości i składnikach wynagrodzenia oraz o uzyskanych kwalifikacjach.

Przypominam, że wydanie świadectwa pracy nie może być uzależnione od uprzedniego rozliczenia się pracownika z pracodawcą (art. 97 § 1[3] Kodeksu pracy).

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: świadectwo pracy otrzymane od pracodawcy sprawdź niezwłocznie. Ewentualny wniosek o sprostowanie składa się w ciągu 14 dni od otrzymania świadectwa (art. 97 § 2[1] Kodeksu pracy).${SIGN(values)}`,
    checklist: [
      'Sprawdź, za jaki okres świadectwo nie zostało wydane.',
      'Wskaż adres, na który pracodawca ma przesłać dokument.',
      'Dołącz dokument potwierdzający ustanie stosunku pracy.',
      'Zachowaj potwierdzenie złożenia wniosku.',
      'Po otrzymaniu sprawdź treść świadectwa.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'praca-wniosek-sprostowanie-swiadectwa',
    category: 'Praca',
    title: 'Wniosek o sprostowanie świadectwa pracy',
    description: 'Wniosek do pracodawcy o sprostowanie świadectwa pracy. Składa się go w ciągu 14 dni od otrzymania świadectwa; odmowa otwiera drogę do sądu pracy w kolejnych 14 dniach.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1974/141',
    sourceLabel: 'Kodeks pracy — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '97' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '265' }
    ],
    authority: 'Pracodawca; spór rozstrzyga sąd pracy',
    deadline: '14 dni od otrzymania świadectwa pracy (art. 97 § 2[1] Kodeksu pracy). Jeżeli pracodawca odmówi sprostowania, w ciągu 14 dni od zawiadomienia o odmowie można wystąpić do sądu pracy.',
    risk: 'elevated',
    attachments: [
      'Kopia świadectwa pracy',
      'Dokumenty potwierdzające prawidłowe dane',
      'Potwierdzenie złożenia wniosku'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'telefon', label: 'Telefon', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'email', label: 'E-mail', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'pracodawca', label: 'Pracodawca', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'dataOtrzymania', label: 'Data otrzymania świadectwa', hint: 'Od tej daty liczy się 14 dni.', type: 'date', required: true },
      { id: 'blad', label: 'Opis błędu', hint: 'Wskaż konkretnie, która informacja jest nieprawidłowa.', type: 'textarea', required: true },
      { id: 'oczekiwanaTresc', label: 'Oczekiwana treść', hint: 'Podaj prawidłową informację i dowody.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'pracodawca', 'pracodawca')}

WNIOSEK O SPROSTOWANIE ŚWIADECTWA PRACY

Na podstawie art. 97 § 2[1] Kodeksu pracy wnoszę o sprostowanie świadectwa pracy otrzymanego w dniu ${v(values, 'dataOtrzymania', 'data otrzymania świadectwa')}.

Nieprawidłowość:
${v(values, 'blad', 'opis błędu')}

Oczekiwana treść:
${v(values, 'oczekiwanaTresc', 'oczekiwana treść')}

Wnoszę o wydanie sprostowanego świadectwa pracy w terminie 14 dni od złożenia wniosku.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Pouczenie: jeżeli pracodawca nie uwzględni wniosku, w ciągu 14 dni od zawiadomienia o odmowie można wystąpić z żądaniem sprostowania do sądu pracy (art. 97 § 2[1] Kodeksu pracy). Jeżeli pracodawca w ogóle nie zawiadomi o odmowie, żądanie sprostowania wnosi się do sądu pracy.${SIGN(values)}`,
    checklist: [
      'Sprawdź datę otrzymania świadectwa i policz 14 dni.',
      'Wskaż konkretną nieprawidłową informację.',
      'Dołącz dokumenty potwierdzające prawidłowe dane.',
      'Zachowaj kopię wniosku i dowód złożenia.',
      'Jeśli pracodawca odmówi, rozważ wystąpienie do sądu pracy.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'praca-wniosek-zalegle-wynagrodzenie',
    category: 'Praca',
    title: 'Wniosek o wypłatę zaległego wynagrodzenia',
    description: 'Wezwanie pracodawcy do wypłaty zaległego wynagrodzenia z wyliczeniem okresu i kwoty. Roszczenia ze stosunku pracy przedawniają się co do zasady z upływem 3 lat.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1974/141',
    sourceLabel: 'Kodeks pracy — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '80' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '84' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '85' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '86' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '94' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '291' }
    ],
    authority: 'Pracodawca; następnie Państwowa Inspekcja Pracy lub sąd pracy',
    deadline: 'Wynagrodzenie wypłaca się co najmniej raz w miesiącu, w stałym terminie; przy wypłacie miesięcznej — nie później niż w ciągu pierwszych 10 dni następnego miesiąca (art. 85 § 1–2 Kodeksu pracy). Roszczenia ze stosunku pracy przedawniają się z upływem 3 lat (art. 291 § 1 Kodeksu pracy).',
    risk: 'elevated',
    attachments: [
      'Kopia umowy o pracę',
      'Listy płac, wyciągi bankowe lub inne dowody wypłat',
      'Ewidencja czasu pracy, jeśli dotyczy',
      'Własne wyliczenie zaległości'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'telefon', label: 'Telefon', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'email', label: 'E-mail', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'pracodawca', label: 'Pracodawca', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'stanowisko', label: 'Stanowisko', hint: '', type: 'text', required: true },
      { id: 'okresZaleglosci', label: 'Okres zaległości', hint: 'np. styczeń–marzec 2026.', type: 'text', required: true },
      { id: 'kwota', label: 'Kwota', hint: 'Kwota brutto lub netto — wyraźnie oznacz.', type: 'text', required: true },
      { id: 'wyliczenie', label: 'Sposób wyliczenia', hint: 'Wskaż składniki, stawki i liczbę godzin/dni.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'pracodawca', 'pracodawca')}

WEZWANIE DO WYPŁATY ZALEGŁEGO WYNAGRODZENIA

Na podstawie art. 80, art. 84 i art. 85 Kodeksu pracy wnoszę o wypłatę zaległego wynagrodzenia za okres ${v(values, 'okresZaleglosci', 'okres zaległości')} na stanowisku ${v(values, 'stanowisko', 'stanowisko')} w kwocie ${v(values, 'kwota', 'kwota')}.

Sposób wyliczenia:
${v(values, 'wyliczenie', 'sposób wyliczenia')}

Termin wypłaty wynagrodzenia określa art. 85 Kodeksu pracy, a obowiązek terminowej i prawidłowej wypłaty — art. 94 pkt 5 Kodeksu pracy. Roszczenia ze stosunku pracy przedawniają się z upływem 3 lat od dnia, w którym stały się wymagalne (art. 291 § 1 Kodeksu pracy).

Jeżeli wypłata nie nastąpi, sprawę można skierować do Państwowej Inspekcji Pracy lub do sądu pracy. Art. 282 Kodeksu pracy przewiduje karę grzywny za niewypłacanie wynagrodzenia w ustalonym terminie.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: załącz wyliczenie i dowody wypłat. Nie usuwaj korespondencji z pracodawcą.${SIGN(values)}`,
    checklist: [
      'Zbierz umowę, listy płac i dowody wypłat.',
      'Wylicz kwotę i wskaż składniki.',
      'Sprawdź, czy roszczenie nie jest przedawnione.',
      'Wyślij pismo w sposób pozwalający udowodnić doręczenie.',
      'Jeśli pracodawca nie zapłaci, rozważ PIP lub sąd pracy.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'praca-pozew-odszkodowanie',
    category: 'Praca',
    title: 'Pozew o odszkodowanie za niezgodne rozwiązanie umowy bez wypowiedzenia',
    description: 'Pozew pracownika o odszkodowanie, gdy pracodawca rozwiązał umowę bez wypowiedzenia z naruszeniem przepisów. O przywróceniu do pracy lub odszkodowaniu orzeka sąd pracy.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1974/141',
    sourceLabel: 'Kodeks pracy — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '56' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '58' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '264' }
    ],
    authority: 'Sąd rejonowy — sąd pracy',
    deadline: '21 dni od dnia doręczenia zawiadomienia o rozwiązaniu umowy bez wypowiedzenia (art. 264 § 2 Kodeksu pracy).',
    risk: 'high',
    attachments: [
      'Kopia zawiadomienia o rozwiązaniu umowy',
      'Dowód doręczenia zawiadomienia',
      'Kopia umowy o pracę',
      'Dokumenty potwierdzające naruszenie przepisów',
      'Dokumenty o wynagrodzeniu'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: 'Dane powoda.', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'sad', label: 'Sąd pracy', hint: 'Nazwa i adres sądu rejonowego — wydział pracy.', type: 'textarea', required: true },
      { id: 'pracodawca', label: 'Pracodawca', hint: 'Nazwa i adres pozwanego.', type: 'textarea', required: true },
      { id: 'stanowisko', label: 'Stanowisko', hint: '', type: 'text', required: true },
      { id: 'dataRozwiazania', label: 'Data rozwiązania umowy', hint: 'Data wskazana w zawiadomieniu.', type: 'date', required: true },
      { id: 'dataDoreczenia', label: 'Data doręczenia', hint: 'Od tej daty liczy się 21 dni.', type: 'date', required: true },
      { id: 'okresWypowiedzenia', label: 'Okres wypowiedzenia', hint: 'Okres, za który należy się odszkodowanie — sprawdź art. 36 i art. 58 Kodeksu pracy.', type: 'text', required: true },
      { id: 'uzasadnienie', label: 'Uzasadnienie', hint: 'Wskaż, jakie przepisy naruszono i jakie fakty to potwierdzają.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'sad', 'sąd pracy')}

Powód: ${v(values, 'imieNazwisko', 'imię i nazwisko')}
Pozwany: ${v(values, 'pracodawca', 'pracodawca')}

POZEW O ODSZKODOWANIE

Na podstawie art. 56 § 1 i art. 58 Kodeksu pracy wnoszę o zasądzenie odszkodowania w wysokości wynagrodzenia za okres wypowiedzenia ${v(values, 'okresWypowiedzenia', 'okres wypowiedzenia')} z powodu rozwiązania ze mną umowy o pracę bez wypowiedzenia z naruszeniem przepisów o rozwiązywaniu umów w tym trybie.

Rozwiązanie umowy nastąpiło w dniu ${v(values, 'dataRozwiazania', 'data rozwiązania umowy')}, a zawiadomienie doręczono mi w dniu ${v(values, 'dataDoreczenia', 'data doręczenia zawiadomienia')}. Zajmowałem/am stanowisko ${v(values, 'stanowisko', 'stanowisko')}.

Uzasadnienie:
${v(values, 'uzasadnienie', 'uzasadnienie')}

Pouczenie: żądanie przywrócenia do pracy lub odszkodowania wnosi się w ciągu 21 dni od dnia doręczenia zawiadomienia o rozwiązaniu umowy bez wypowiedzenia (art. 264 § 2 Kodeksu pracy).

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: o przywróceniu do pracy lub odszkodowaniu orzeka sąd pracy (art. 56 § 1 Kodeksu pracy). Sprawa jest wysokiego ryzyka — skonsultuj się z prawnikiem.${SIGN(values)}`,
    checklist: [
      'Sprawdź datę doręczenia i policz 21 dni.',
      'Wskaż naruszone przepisy i fakty.',
      'Dołącz zawiadomienie, umowę i dowody.',
      'Ustal okres wypowiedzenia i wysokość wynagrodzenia.',
      'Złóż pozew w sądzie pracy i zachowaj potwierdzenie.',
      'Skonsultuj sprawę z prawnikiem — to sprawa wysokiego ryzyka.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'praca-zgloszenie-wypadku',
    category: 'Praca',
    title: 'Zgłoszenie wypadku przy pracy',
    description: 'Pisemne zgłoszenie wypadku przy pracy do pracodawcy. Pracownik ma obowiązek niezwłocznego zawiadomienia przełożonego, a pracodawca — ustalenia okoliczności i przyczyn wypadku.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1974/141',
    sourceLabel: 'Kodeks pracy — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '211' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '234' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '236' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '237' }
    ],
    authority: 'Pracodawca; zespół powypadkowy; w razie zaniedbań — Państwowa Inspekcja Pracy',
    deadline: 'Pracownik niezwłocznie zawiadamia przełożonego o wypadku (art. 211 pkt 6 Kodeksu pracy). Pracodawca niezwłocznie podejmuje działania i ustala okoliczności oraz przyczyny wypadku (art. 234 § 1 Kodeksu pracy). Tryb i terminy określa rozporządzenie wydane na podstawie art. 237 Kodeksu pracy — sprawdź aktualny przepis.',
    risk: 'high',
    attachments: [
      'Dokumentacja medyczna',
      'Zdjęcia miejsca wypadku',
      'Dane świadków',
      'Dokumenty dotyczące szkolenia BHP i środków ochrony'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: 'Dane poszkodowanego.', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'pracodawca', label: 'Pracodawca', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'dataWypadku', label: 'Data wypadku', hint: '', type: 'date', required: true },
      { id: 'godzinaWypadku', label: 'Godzina wypadku', hint: 'Jeżeli jest znana.', type: 'text', required: false },
      { id: 'miejsceWypadku', label: 'Miejsce wypadku', hint: 'Dokładne miejsce i okoliczności.', type: 'text', required: true },
      { id: 'opisWypadku', label: 'Opis wypadku', hint: 'Co się stało, jakie zadanie było wykonywane, jakie były warunki.', type: 'textarea', required: true },
      { id: 'obrazenia', label: 'Obrażenia i pomoc medyczna', hint: 'Opisz obrażenia i udzieloną pomoc. Nie podawaj zbędnych danych medycznych.', type: 'textarea', required: true },
      { id: 'swiadkowie', label: 'Świadkowie', hint: 'Imiona, nazwiska i dane kontaktowe, jeśli są znane.', type: 'textarea', required: false },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'pracodawca', 'pracodawca')}

ZGŁOSZENIE WYPADKU PRZY PRACY

Zgłaszam wypadek przy pracy, do którego doszło w dniu ${v(values, 'dataWypadku', 'data wypadku')}${values.godzinaWypadku ? ` o godz. ${values.godzinaWypadku}` : ''} w miejscu: ${v(values, 'miejsceWypadku', 'miejsce wypadku')}.

Opis wypadku:
${v(values, 'opisWypadku', 'opis wypadku')}

Obrażenia i udzielona pomoc:
${v(values, 'obrazenia', 'obrażenia i pomoc medyczna')}

Świadkowie:
${v(values, 'swiadkowie', 'świadkowie')}

Zgodnie z art. 211 pkt 6 Kodeksu pracy niezwłocznie zawiadamiam przełożonego o wypadku. Wnoszę o:
1) zabezpieczenie miejsca wypadku i podjęcie działań eliminujących zagrożenie;
2) ustalenie okoliczności i przyczyn wypadku przez zespół powypadkowy (art. 234 § 1 Kodeksu pracy);
3) sporządzenie protokołu powypadkowego i udostępnienie mi dokumentacji;
4) zgłoszenie wypadku właściwemu okręgowemu inspektorowi pracy i prokuratorowi, jeżeli zachodzą przesłanki z art. 234 § 2 Kodeksu pracy;
5) zastosowanie środków zapobiegających podobnym wypadkom (art. 236 Kodeksu pracy).

Tryb ustalania okoliczności i przyczyn wypadku określa rozporządzenie wydane na podstawie art. 237 Kodeksu pracy — sprawdź aktualny przepis.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: to sprawa wysokiego ryzyka. Zabezpiecz dokumentację medyczną i dowody, a w razie zaniedbań pracodawcy rozważ zgłoszenie do Państwowej Inspekcji Pracy.${SIGN(values)}`,
    checklist: [
      'Zgłoś wypadek przełożonemu niezwłocznie.',
      'Zabezpiecz dokumentację medyczną i zdjęcia miejsca.',
      'Zapisz dane świadków.',
      'Współpracuj z zespołem powypadkowym i sprawdź protokół.',
      'Sprawdź, czy pracodawca zgłosił wypadek do PIP, gdy jest to wymagane.',
      'Skonsultuj sprawę z prawnikiem — to sprawa wysokiego ryzyka.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'praca-wniosek-zasilek-chorobowy',
    category: 'Praca',
    title: 'Wniosek o zasiłek chorobowy',
    description: 'Wniosek o ustalenie prawa i wypłatę zasiłku chorobowego. Za pierwszy okres niezdolności do pracy wynagrodzenie wypłaca pracodawca, a następnie przysługuje zasiłek na zasadach odrębnej ustawy.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1998/887',
    sourceLabel: 'Ustawa o systemie ubezpieczeń społecznych — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '92' },
      { actSlug: 'system-ubezpieczen-spolecznych', actShort: 'Ustawa o systemie ubezpieczeń społecznych', article: '54' },
      { actSlug: 'system-ubezpieczen-spolecznych', actShort: 'Ustawa o systemie ubezpieczeń społecznych', article: '68' },
      { actSlug: 'system-ubezpieczen-spolecznych', actShort: 'Ustawa o systemie ubezpieczeń społecznych', article: '80' },
      { actSlug: 'system-ubezpieczen-spolecznych', actShort: 'Ustawa o systemie ubezpieczeń społecznych', article: '83' }
    ],
    authority: 'Zakład Ubezpieczeń Społecznych; w przypadku pracownika — również pracodawca jako płatnik składek',
    deadline: 'Zaświadczenie lekarskie i Z-3 przekaż niezwłocznie. Terminy składania dokumentów oraz wypłaty zasiłku określa ustawa o świadczeniach pieniężnych z ubezpieczenia społecznego w razie choroby i macierzyństwa — sprawdź aktualny przepis.',
    risk: 'elevated',
    attachments: [
      'Zaświadczenie lekarskie ZUS ZLA albo wydruk e-ZLA',
      'Z-3 lub dokument przekazany przez płatnika',
      'Dokumentacja medyczna, jeśli jest wymagana',
      'Zaświadczenie płatnika składek, jeśli jest wymagane'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'pesel', label: 'PESEL', hint: 'Dane potrzebne do identyfikacji w ZUS. Podawaj tylko, gdy są wymagane.', type: 'text', required: true },
      { id: 'telefon', label: 'Telefon', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'email', label: 'E-mail', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'pracodawca', label: 'Pracodawca / płatnik', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'okresNiezdolnosci', label: 'Okres niezdolności do pracy', hint: 'np. od 1.11.2026 do 30.11.2026.', type: 'text', required: true },
      { id: 'numerZwolnienia', label: 'Numer zaświadczenia', hint: 'Numer ZLA lub e-ZLA, jeżeli jest znany.', type: 'text', required: false },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

Zakład Ubezpieczeń Społecznych
${v(values, 'pracodawca', 'pracodawca / płatnik')}

WNIOSEK O ZASIŁEK CHOROBOWY

Na podstawie art. 92 § 4 Kodeksu pracy oraz art. 68 ust. 1 pkt 1 lit. b i art. 83 ustawy o systemie ubezpieczeń społecznych wnoszę o ustalenie prawa do zasiłku chorobowego i jego wypłatę za okres ${v(values, 'okresNiezdolnosci', 'okres niezdolności do pracy')}.

Za czas niezdolności do pracy wskazany w art. 92 § 1 Kodeksu pracy wynagrodzenie wypłaca pracodawca; za dalszy okres przysługuje zasiłek chorobowy (art. 92 § 4 Kodeksu pracy). Zasiłki z ubezpieczenia chorobowego są finansowane z Funduszu Ubezpieczeń Społecznych (art. 54 ustawy o systemie ubezpieczeń społecznych).

Do wniosku dołączam zaświadczenie lekarskie oraz dokumenty wymagane do ustalenia prawa do zasiłku. Zgodnie z art. 80 ustawy o systemie ubezpieczeń społecznych przedstawiam znane mi okoliczności mające wpływ na prawo i wysokość świadczenia.

Numer zaświadczenia: ${v(values, 'numerZwolnienia', 'numer zaświadczenia')}

W przypadku pracownika Z-3 jest przekazywany pracodawcy; sprawdź aktualny tryb i terminy w ustawie o świadczeniach pieniężnych z ubezpieczenia społecznego w razie choroby i macierzyństwa oraz w komunikatach ZUS.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: nie przesyłaj dokumentacji medycznej zwykłym e-mailem, jeśli nie masz pewności co do bezpieczeństwa kanału. Skorzystaj z e-ZUS albo złóż dokumenty osobiście.${SIGN(values)}`,
    checklist: [
      'Ustal, czy niezdolność obejmuje okres wynagrodzenia od pracodawcy, czy zasiłku.',
      'Przygotuj e-ZLA lub ZLA oraz Z-3.',
      'Sprawdź aktualne terminy w ustawie zasiłkowej.',
      'Złóż dokumenty przez bezpieczny kanał.',
      'Sprawdź decyzję ZUS i termin ewentualnego odwołania.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'praca-odwolanie-decyzja-zus',
    category: 'Praca',
    title: 'Odwołanie od decyzji ZUS',
    description: 'Odwołanie od decyzji Zakładu Ubezpieczeń Społecznych. Wnosi się je na piśmie do jednostki ZUS, która wydała decyzję; termin co do zasady wynosi miesiąc od doręczenia — sprawdź aktualny przepis Kodeksu postępowania cywilnego.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1998/887',
    sourceLabel: 'Ustawa o systemie ubezpieczeń społecznych — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'system-ubezpieczen-spolecznych', actShort: 'Ustawa o systemie ubezpieczeń społecznych', article: '83' },
      { actSlug: 'system-ubezpieczen-spolecznych', actShort: 'Ustawa o systemie ubezpieczeń społecznych', article: '83a' }
    ],
    authority: 'Jednostka organizacyjna ZUS, która wydała decyzję; następnie sąd ubezpieczeń społecznych',
    deadline: 'Odwołanie wnosi się co do zasady w terminie miesiąca od doręczenia decyzji — sprawdź aktualny przepis Kodeksu postępowania cywilnego (art. 477[9]). Jeżeli ZUS nie wyda decyzji w ciągu 2 miesięcy od zgłoszenia wniosku o świadczenie, odwołanie do sądu również przysługuje (art. 83 ust. 3 ustawy o systemie ubezpieczeń społecznych).',
    risk: 'high',
    attachments: [
      'Kopia decyzji',
      'Dowód doręczenia decyzji',
      'Dokumenty potwierdzające zarzuty',
      'Ewentualne wcześniejsze pisma do ZUS'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'pesel', label: 'PESEL', hint: 'Dane potrzebne do identyfikacji sprawy.', type: 'text', required: true },
      { id: 'jednostkaZus', label: 'Jednostka ZUS', hint: 'Nazwa i adres jednostki, która wydała decyzję.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura decyzji', hint: '', type: 'text', required: true },
      { id: 'dataDecyzji', label: 'Data decyzji', hint: '', type: 'date', required: true },
      { id: 'dataDoreczenia', label: 'Data doręczenia', hint: 'Od tej daty liczy się termin odwołania.', type: 'date', required: true },
      { id: 'zakres', label: 'Zakres zaskarżenia', hint: 'np. całość decyzji albo konkretne rozstrzygnięcie.', type: 'text', required: true },
      { id: 'uzasadnienie', label: 'Uzasadnienie', hint: 'Wskaż, które ustalenia lub przepisy są błędne. Nie oceniaj szans.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'jednostkaZus', 'jednostka ZUS')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura decyzji')}

ODWOŁANIE OD DECYZJI ZAKŁADU UBEZPIECZEŃ SPOŁECZNYCH

Na podstawie art. 83 ust. 2 i 5 ustawy o systemie ubezpieczeń społecznych wnoszę odwołanie od decyzji z dnia ${v(values, 'dataDecyzji', 'data decyzji')}, sygn. ${v(values, 'sygnatura', 'sygnatura decyzji')}, doręczonej mi w dniu ${v(values, 'dataDoreczenia', 'data doręczenia')}.

Zaskarżam decyzję w zakresie: ${v(values, 'zakres', 'zakres zaskarżenia')}.

Uzasadnienie:
${v(values, 'uzasadnienie', 'uzasadnienie')}

Wnoszę o zmianę decyzji przez ustalenie prawa i wysokości świadczenia zgodnie z żądaniem albo o uchylenie decyzji i przekazanie sprawy do ponownego rozpatrzenia.

Odwołanie składam na piśmie do jednostki organizacyjnej ZUS, która wydała decyzję (art. 83 ust. 5 ustawy o systemie ubezpieczeń społecznych). Jeżeli ZUS uzna odwołanie za słuszne, zmienia lub uchyla decyzję w terminie do 30 dni; w przeciwnym razie przekazuje sprawę do sądu (art. 83 ust. 6–7 ustawy).

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: termin odwołania jest krótki i co do zasady wynosi miesiąc od doręczenia decyzji. Sprawdź aktualny przepis Kodeksu postępowania cywilnego i skonsultuj sprawę z prawnikiem — to sprawa wysokiego ryzyka.${SIGN(values)}`,
    checklist: [
      'Sprawdź datę doręczenia decyzji i termin odwołania.',
      'Wskaż, czy zaskarżasz całość, czy część decyzji.',
      'Sformułuj konkretne zarzuty i wskaż dowody.',
      'Dołącz decyzję i dowód doręczenia.',
      'Złóż odwołanie w jednostce ZUS, która wydała decyzję.',
      'Skonsultuj sprawę z prawnikiem — to sprawa wysokiego ryzyka.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'praca-wniosek-emerytura',
    category: 'Praca',
    title: 'Wniosek o emeryturę',
    description: 'Wniosek do ZUS o ustalenie prawa do emerytury i jej wypłatę. Warunki nabycia prawa określa ustawa o emeryturach i rentach z Funduszu Ubezpieczeń Społecznych — sprawdź aktualny przepis.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1998/887',
    sourceLabel: 'Ustawa o systemie ubezpieczeń społecznych — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'system-ubezpieczen-spolecznych', actShort: 'Ustawa o systemie ubezpieczeń społecznych', article: '54' },
      { actSlug: 'system-ubezpieczen-spolecznych', actShort: 'Ustawa o systemie ubezpieczeń społecznych', article: '68' },
      { actSlug: 'system-ubezpieczen-spolecznych', actShort: 'Ustawa o systemie ubezpieczeń społecznych', article: '83' }
    ],
    authority: 'Zakład Ubezpieczeń Społecznych',
    deadline: 'Brak ustawowego terminu na złożenie wniosku; złóż go, gdy spełniasz warunki. ZUS wydaje decyzję, a jeżeli nie wyda jej w ciągu 2 miesięcy od zgłoszenia wniosku o świadczenie, przysługuje odwołanie do sądu (art. 83 ust. 3 ustawy o systemie ubezpieczeń społecznych).',
    risk: 'elevated',
    attachments: [
      'Dokumenty potwierdzające okresy składkowe i nieskładkowe',
      'Świadectwa pracy i zaświadczenia',
      'Dokumenty o nauce, służbie wojskowej lub innych okresach',
      'Dokument tożsamości do wglądu'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'pesel', label: 'PESEL', hint: '', type: 'text', required: true },
      { id: 'dataUrodzenia', label: 'Data urodzenia', hint: '', type: 'date', required: true },
      { id: 'telefon', label: 'Telefon', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'email', label: 'E-mail', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'okresyZatrudnienia', label: 'Okresy zatrudnienia', hint: 'Wypisz okresy i pracodawców. Dołącz dokumenty.', type: 'textarea', required: true },
      { id: 'numerKonta', label: 'Numer rachunku', hint: 'Rachunek do wypłaty świadczenia.', type: 'text', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

Zakład Ubezpieczeń Społecznych

WNIOSEK O EMERYTURĘ

Na podstawie art. 68 ust. 1 pkt 1 lit. b i art. 83 ustawy o systemie ubezpieczeń społecznych wnoszę o ustalenie prawa do emerytury i jej wypłatę.

Dane wnioskodawcy: ${v(values, 'imieNazwisko', 'imię i nazwisko')}, PESEL ${v(values, 'pesel', 'PESEL')}, data urodzenia ${v(values, 'dataUrodzenia', 'data urodzenia')}.

Okresy zatrudnienia i inne okresy podlegające uwzględnieniu:
${v(values, 'okresyZatrudnienia', 'okresy zatrudnienia')}

Wnoszę o wypłatę świadczenia na rachunek: ${v(values, 'numerKonta', 'numer rachunku')}.

Warunki nabycia prawa do emerytury i sposób obliczenia świadczenia określa ustawa o emeryturach i rentach z Funduszu Ubezpieczeń Społecznych — sprawdź aktualny przepis. ZUS ustala uprawnienia do świadczeń i wypłaca je (art. 68 ust. 1 pkt 1 lit. b ustawy o systemie ubezpieczeń społecznych).

Od decyzji ZUS przysługuje odwołanie do sądu (art. 83 ust. 2 ustawy o systemie ubezpieczeń społecznych). Jeżeli ZUS nie wyda decyzji w ciągu 2 miesięcy od zgłoszenia wniosku o świadczenie, odwołanie również przysługuje (art. 83 ust. 3 ustawy).

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: przed złożeniem wniosku sprawdź informację o stanie konta w ZUS i skompletuj dokumenty potwierdzające okresy składkowe.${SIGN(values)}`,
    checklist: [
      'Sprawdź informację o stanie konta w ZUS.',
      'Skompletuj dokumenty potwierdzające okresy zatrudnienia.',
      'Ustal, czy spełniasz warunki ustawowe — sprawdź aktualny przepis.',
      'Złóż wniosek przez eZUS lub w placówce ZUS.',
      'Zachowaj potwierdzenie złożenia i numer sprawy.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'praca-wniosek-renta',
    category: 'Praca',
    title: 'Wniosek o rentę',
    description: 'Wniosek do ZUS o ustalenie prawa do renty i jej wypłatę. Orzeczenie o niezdolności do pracy wydaje lekarz orzecznik ZUS; warunki określa ustawa o emeryturach i rentach z Funduszu Ubezpieczeń Społecznych.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1998/887',
    sourceLabel: 'Ustawa o systemie ubezpieczeń społecznych — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'system-ubezpieczen-spolecznych', actShort: 'Ustawa o systemie ubezpieczeń społecznych', article: '54' },
      { actSlug: 'system-ubezpieczen-spolecznych', actShort: 'Ustawa o systemie ubezpieczeń społecznych', article: '68' },
      { actSlug: 'system-ubezpieczen-spolecznych', actShort: 'Ustawa o systemie ubezpieczeń społecznych', article: '83' }
    ],
    authority: 'Zakład Ubezpieczeń Społecznych',
    deadline: 'Brak ustawowego terminu na złożenie wniosku; złóż go, gdy występują przesłanki. ZUS wydaje decyzję, a jeżeli nie wyda jej w ciągu 2 miesięcy od zgłoszenia wniosku o świadczenie, przysługuje odwołanie do sądu (art. 83 ust. 3 ustawy o systemie ubezpieczeń społecznych).',
    risk: 'elevated',
    attachments: [
      'Dokumentacja medyczna',
      'Dokumenty potwierdzające okresy składkowe',
      'Świadectwa pracy i zaświadczenia',
      'Ewentualne orzeczenia o niepełnosprawności'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'pesel', label: 'PESEL', hint: '', type: 'text', required: true },
      { id: 'dataUrodzenia', label: 'Data urodzenia', hint: '', type: 'date', required: true },
      { id: 'telefon', label: 'Telefon', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'email', label: 'E-mail', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'rodzajRenty', label: 'Rodzaj renty', hint: 'Wskaż rodzaj świadczenia.', type: 'select', required: true, options: ['renta z tytułu niezdolności do pracy', 'renta rodzinna', 'inny rodzaj — sprawdź przesłanki'] },
      { id: 'okresyZatrudnienia', label: 'Okresy zatrudnienia', hint: 'Wypisz okresy i pracodawców. Dołącz dokumenty.', type: 'textarea', required: true },
      { id: 'numerKonta', label: 'Numer rachunku', hint: 'Rachunek do wypłaty świadczenia.', type: 'text', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

Zakład Ubezpieczeń Społecznych

WNIOSEK O RENTĘ

Na podstawie art. 68 ust. 1 pkt 1 lit. b i f oraz art. 83 ustawy o systemie ubezpieczeń społecznych wnoszę o ustalenie prawa do ${v(values, 'rodzajRenty', 'rodzaj renty')} i jej wypłatę.

Dane wnioskodawcy: ${v(values, 'imieNazwisko', 'imię i nazwisko')}, PESEL ${v(values, 'pesel', 'PESEL')}, data urodzenia ${v(values, 'dataUrodzenia', 'data urodzenia')}.

Okresy zatrudnienia i inne okresy podlegające uwzględnieniu:
${v(values, 'okresyZatrudnienia', 'okresy zatrudnienia')}

Wnoszę o wypłatę świadczenia na rachunek: ${v(values, 'numerKonta', 'numer rachunek')}.

Warunki nabycia prawa do renty i sposób obliczenia świadczenia określa ustawa o emeryturach i rentach z Funduszu Ubezpieczeń Społecznych — sprawdź aktualny przepis. Orzeczenia o niezdolności do pracy wydają lekarze orzecznicy ZUS (art. 68 ust. 1 pkt 1 lit. f ustawy o systemie ubezpieczeń społecznych).

Od decyzji ZUS przysługuje odwołanie do sądu (art. 83 ust. 2 ustawy o systemie ubezpieczeń społecznych). Jeżeli ZUS nie wyda decyzji w ciągu 2 miesięcy od zgłoszenia wniosku o świadczenie, odwołanie również przysługuje (art. 83 ust. 3 ustawy).

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: do wniosku dołącz aktualną dokumentację medyczną. Sprawa może wymagać konsultacji z prawnikiem lub doradcą ds. ubezpieczeń.${SIGN(values)}`,
    checklist: [
      'Ustal rodzaj renty i przesłanki — sprawdź aktualny przepis.',
      'Skompletuj dokumentację medyczną i dokumenty o okresach składkowych.',
      'Złóż wniosek przez eZUS lub w placówce ZUS.',
      'Zachowaj potwierdzenie złożenia.',
      'Sprawdź decyzję i termin ewentualnego odwołania.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'praca-wniosek-zaswiadczenie-zus',
    category: 'Praca',
    title: 'Wniosek o zaświadczenie ZUS i informację o stanie konta',
    description: 'Wniosek o udostępnienie informacji o stanie konta w formie pisemnej oraz o zaświadczenie o przebiegu ubezpieczeń. Informację o stanie konta ZUS udostępnia również na żądanie ubezpieczonego.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1998/887',
    sourceLabel: 'Ustawa o systemie ubezpieczeń społecznych — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'system-ubezpieczen-spolecznych', actShort: 'Ustawa o systemie ubezpieczeń społecznych', article: '50' },
      { actSlug: 'system-ubezpieczen-spolecznych', actShort: 'Ustawa o systemie ubezpieczeń społecznych', article: '68' },
      { actSlug: 'system-ubezpieczen-spolecznych', actShort: 'Ustawa o systemie ubezpieczeń społecznych', article: '83' },
      { actSlug: 'system-ubezpieczen-spolecznych', actShort: 'Ustawa o systemie ubezpieczeń społecznych', article: '83b' }
    ],
    authority: 'Zakład Ubezpieczeń Społecznych',
    deadline: 'Informacja o stanie konta jest udostępniana co roku do 31 sierpnia, a na żądanie ubezpieczonego — również w formie pisemnej (art. 50 ust. 1 i 1i ustawy o systemie ubezpieczeń społecznych). Termin rozpatrzenia wniosku o zaświadczenie sprawdź w aktualnych przepisach Kodeksu postępowania administracyjnego.',
    risk: 'standard',
    attachments: [
      'Dokument potwierdzający tożsamość, jeśli jest wymagany',
      'Ewentualne pełnomocnictwo',
      'Potwierdzenie złożenia wniosku'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: 'Adres do korespondencji.', type: 'text', required: true },
      { id: 'pesel', label: 'PESEL', hint: '', type: 'text', required: true },
      { id: 'telefon', label: 'Telefon', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'email', label: 'E-mail', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'jednostkaZus', label: 'Jednostka ZUS', hint: 'Nazwa i adres placówki.', type: 'textarea', required: true },
      { id: 'zakres', label: 'Zakres informacji', hint: 'np. informacja o stanie konta, zaświadczenie o przebiegu ubezpieczeń.', type: 'textarea', required: true },
      { id: 'forma', label: 'Forma udostępnienia', hint: 'np. wydruk, plik PDF, odbiór osobisty.', type: 'text', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'jednostkaZus', 'jednostka ZUS')}

WNIOSEK O ZAŚWIADCZENIE ZUS I INFORMACJĘ O STANIE KONTA

Na podstawie art. 50 ust. 1i oraz art. 68 ust. 1 pkt 1 lit. b i e ustawy o systemie ubezpieczeń społecznych wnoszę o udostępnienie:

${v(values, 'zakres', 'zakres informacji')}

Forma udostępnienia: ${v(values, 'forma', 'forma udostępnienia')}.

Informację o stanie konta ZUS udostępnia ubezpieczonemu, a na żądanie — również w formie pisemnej (art. 50 ust. 1 i 1i ustawy o systemie ubezpieczeń społecznych). Zakład prowadzi indywidualne konta ubezpieczonych i realizuje zadania w zakresie ubezpieczeń społecznych (art. 68 ust. 1 pkt 1 lit. e ustawy).

Jeżeli ZUS odmówi wydania zaświadczenia, rozstrzygnięcie powinno przybrać formę decyzji (art. 83b ustawy o systemie ubezpieczeń społecznych); od decyzji przysługuje odwołanie do sądu (art. 83 ust. 2 ustawy).

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: nie przesyłaj numeru PESEL ani innych danych osobowych niezaszyfrowanym e-mailem. Skorzystaj z eZUS, profilu zaufanego lub placówki ZUS.${SIGN(values)}`,
    checklist: [
      'Ustal, jakiego dokumentu potrzebujesz.',
      'Wskaż zakres i formę udostępnienia.',
      'Skorzystaj z eZUS lub złóż wniosek w placówce.',
      'Zachowaj potwierdzenie złożenia.',
      'Sprawdź otrzymany dokument pod kątem kompletności.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'praca-skarga-pip',
    category: 'Praca',
    title: 'Skarga do Państwowej Inspekcji Pracy',
    description: 'Skarga na naruszenia przepisów prawa pracy przez pracodawcę. PIP może przeprowadzić kontrolę i wydać nakaz lub wystąpienie, ale nie rozstrzyga sporów o roszczenia majątkowe — te należą do sądu pracy.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1974/141',
    sourceLabel: 'Kodeks pracy — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '94' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '207' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '281' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '282' }
    ],
    authority: 'Okręgowy Inspektorat Pracy właściwy ze względu na siedzibę pracodawcy',
    deadline: 'Brak ustawowego terminu na złożenie skargi. Nie zwlekaj — niektóre roszczenia mogą się przedawnić (art. 291 Kodeksu pracy), a dowody mogą się z czasem utracić.',
    risk: 'elevated',
    attachments: [
      'Kopia umowy o pracę',
      'Listy płac, ewidencja czasu pracy lub inne dowody',
      'Korespondencja z pracodawcą',
      'Dane świadków'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: 'Dane osoby składającej skargę.', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'telefon', label: 'Telefon', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'email', label: 'E-mail', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'pracodawca', label: 'Pracodawca', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'stanowisko', label: 'Stanowisko', hint: '', type: 'text', required: true },
      { id: 'okresNaruszen', label: 'Okres naruszeń', hint: 'np. od stycznia 2026 do nadal.', type: 'text', required: true },
      { id: 'opisNaruszen', label: 'Opis naruszeń', hint: 'Opisz konkretne zdarzenia, daty i przepisy. Nie oceniaj szans.', type: 'textarea', required: true },
      { id: 'swiadkowie', label: 'Świadkowie', hint: 'Dane kontaktowe, jeśli są znane.', type: 'textarea', required: false },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

Okręgowy Inspektorat Pracy
${v(values, 'pracodawca', 'pracodawca')}

SKARGA NA NARUSZENIE PRZEPISÓW PRAWA PRACY

Na podstawie ustawy o Państwowej Inspekcji Pracy — sprawdź aktualny przepis — zgłaszam naruszenia przepisów prawa pracy przez pracodawcę ${v(values, 'pracodawca', 'pracodawca')}, u którego pracuję na stanowisku ${v(values, 'stanowisko', 'stanowisko')}.

Okres naruszeń: ${v(values, 'okresNaruszen', 'okres naruszeń')}.

Opis naruszeń:
${v(values, 'opisNaruszen', 'opis naruszeń')}

Świadkowie:
${v(values, 'swiadkowie', 'świadkowie')}

Wskazuję, że pracodawca jest obowiązany m.in. do terminowego i prawidłowego wypłacania wynagrodzenia (art. 94 pkt 5 Kodeksu pracy) oraz do zapewnienia bezpiecznych i higienicznych warunków pracy (art. 207 Kodeksu pracy). Art. 281 i art. 282 Kodeksu pracy przewidują odpowiedzialność za wykroczenia przeciwko prawom pracownika.

Wnoszę o przeprowadzenie kontroli i podjęcie środków przewidzianych przepisami.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: PIP nie rozstrzyga sporów o roszczenia majątkowe i nie zastępuje sądu pracy. W sprawie wynagrodzenia lub odszkodowania rozważ pozew do sądu pracy.${SIGN(values)}`,
    checklist: [
      'Zbierz dowody naruszeń: umowę, listy płac, ewidencję czasu pracy, korespondencję.',
      'Opisz konkretne zdarzenia i daty.',
      'Wskaż świadków, jeśli są.',
      'Złóż skargę w właściwym okręgowym inspektoracie pracy.',
      'Zachowaj potwierdzenie złożenia.',
      'Równolegle rozważ sąd pracy, jeśli dochodzisz roszczeń pieniężnych.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'praca-wniosek-urlop-wychowawczy',
    category: 'Praca',
    title: 'Wniosek o urlop wychowawczy',
    description: 'Wniosek pracownika o udzielenie urlopu wychowawczego w celu sprawowania osobistej opieki nad dzieckiem. Wniosek składa się co najmniej 21 dni przed rozpoczęciem urlopu; pracodawca jest obowiązany go uwzględnić.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1974/141',
    sourceLabel: 'Kodeks pracy — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '186' }
    ],
    authority: 'Pracodawca',
    deadline: 'Wniosek składa się w terminie nie krótszym niż 21 dni przed rozpoczęciem korzystania z urlopu (art. 186 § 7 Kodeksu pracy). Jeżeli wniosek złożono później, pracodawca udziela urlopu nie później niż z dniem upływu 21 dni od złożenia wniosku.',
    risk: 'elevated',
    attachments: [
      'Odpis aktu urodzenia dziecka lub inny dokument potwierdzający',
      'Dokumenty wymagane przepisami wydanymi na podstawie art. 186[8a] Kodeksu pracy — sprawdź aktualny wykaz',
      'Potwierdzenie złożenia wniosku'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'telefon', label: 'Telefon', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'email', label: 'E-mail', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'pracodawca', label: 'Pracodawca', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'stanowisko', label: 'Stanowisko', hint: '', type: 'text', required: true },
      { id: 'imieDziecka', label: 'Imię dziecka', hint: '', type: 'text', required: true },
      { id: 'dataUrodzeniaDziecka', label: 'Data urodzenia dziecka', hint: '', type: 'date', required: true },
      { id: 'dataOd', label: 'Urlop od', hint: 'Pierwszy dzień urlopu.', type: 'date', required: true },
      { id: 'dataDo', label: 'Urlop do', hint: 'Ostatni dzień urlopu.', type: 'date', required: true },
      { id: 'wymiar', label: 'Wymiar urlopu', hint: 'np. 12 miesięcy, 36 miesięcy.', type: 'text', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'pracodawca', 'pracodawca')}

WNIOSEK O URLOP WYCHOWAWCZY

Na podstawie art. 186 § 1 i § 7 Kodeksu pracy wnoszę o udzielenie urlopu wychowawczego w wymiarze ${v(values, 'wymiar', 'wymiar urlopu')} w celu sprawowania osobistej opieki nad dzieckiem ${v(values, 'imieDziecka', 'imię dziecka')}, urodzonym w dniu ${v(values, 'dataUrodzeniaDziecka', 'data urodzenia dziecka')}, od ${v(values, 'dataOd', 'pierwszy dzień urlopu')} do ${v(values, 'dataDo', 'ostatni dzień urlopu')}.

Wniosek składam co najmniej 21 dni przed rozpoczęciem korzystania z urlopu (art. 186 § 7 Kodeksu pracy). Pracodawca jest obowiązany uwzględnić wniosek.

Do wniosku dołączam dokumenty wskazane w przepisach wydanych na podstawie art. 186[8a] Kodeksu pracy — sprawdź aktualny wykaz.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: sprawdź skutki urlopu dla ubezpieczeń społecznych, stażu pracy i innych uprawnień.${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy jesteś zatrudniony co najmniej 6 miesięcy.',
      'Ustal wymiar i okres urlopu.',
      'Złóż wniosek co najmniej 21 dni przed rozpoczęciem.',
      'Dołącz wymagane dokumenty.',
      'Zachowaj potwierdzenie złożenia.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'praca-wniosek-zwolnienie-opieka',
    category: 'Praca',
    title: 'Wniosek o zwolnienie od pracy na opiekę nad dzieckiem',
    description: 'Wniosek o zwolnienie od pracy w wymiarze 16 godzin albo 2 dni w roku kalendarzowym z powodu opieki nad dzieckiem do 14 lat. O sposobie wykorzystania decyduje pracownik w pierwszym wniosku w roku.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1974/141',
    sourceLabel: 'Kodeks pracy — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '188' }
    ],
    authority: 'Pracodawca',
    deadline: 'Brak terminu na złożenie wniosku; zwolnienie przysługuje w ciągu roku kalendarzowego w wymiarze 16 godzin albo 2 dni (art. 188 § 1 Kodeksu pracy). Złóż wniosek z odpowiednim wyprzedzeniem.',
    risk: 'standard',
    attachments: [
      'Potwierdzenie złożenia wniosku',
      'Ewentualne dokumenty potwierdzające opiekę, jeśli pracodawca ich wymaga'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'pracodawca', label: 'Pracodawca', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'stanowisko', label: 'Stanowisko', hint: '', type: 'text', required: true },
      { id: 'imieDziecka', label: 'Imię dziecka', hint: '', type: 'text', required: true },
      { id: 'dataUrodzeniaDziecka', label: 'Data urodzenia dziecka', hint: 'Dziecko musi mieć do 14 lat.', type: 'date', required: true },
      { id: 'forma', label: 'Forma zwolnienia', hint: 'Wybierz wymiar.', type: 'select', required: true, options: ['2 dni', '16 godzin'] },
      { id: 'termin', label: 'Termin', hint: 'Podaj datę lub daty.', type: 'text', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'pracodawca', 'pracodawca')}

WNIOSEK O ZWOLNIENIE OD PRACY NA OPIEKĘ NAD DZIECKIEM

Na podstawie art. 188 § 1 i § 2 Kodeksu pracy wnoszę o udzielenie zwolnienia od pracy w wymiarze ${v(values, 'forma', 'forma zwolnienia')} w terminie ${v(values, 'termin', 'termin')} z powodu opieki nad dzieckiem ${v(values, 'imieDziecka', 'imię dziecka')}, urodzonym w dniu ${v(values, 'dataUrodzeniaDziecka', 'data urodzenia dziecka')}.

O sposobie wykorzystania zwolnienia w danym roku kalendarzowym decyduje pracownik w pierwszym wniosku składanym w tym roku (art. 188 § 2 Kodeksu pracy).

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: zwolnienie przysługuje pracownikowi wychowującemu przynajmniej jedno dziecko w wieku do 14 lat. Sprawdź, czy nie wykorzystałeś już wymiaru w tym roku.${SIGN(values)}`,
    checklist: [
      'Sprawdź wiek dziecka i wymiar wykorzystanego zwolnienia.',
      'Wybierz 2 dni albo 16 godzin.',
      'Wskaż termin lub terminy.',
      'Złóż wniosek w formie przyjętej u pracodawcy.',
      'Zachowaj potwierdzenie.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'praca-wniosek-ekwiwalent-urlop',
    category: 'Praca',
    title: 'Wniosek o wypłatę ekwiwalentu za niewykorzystany urlop',
    description: 'Wniosek o wypłatę ekwiwalentu pieniężnego za urlop niewykorzystany z powodu rozwiązania lub wygaśnięcia stosunku pracy. Ekwiwalent wypłaca się w terminie wypłaty wynagrodzenia, a w określonym przypadku — w ciągu 10 dni od rozwiązania.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1974/141',
    sourceLabel: 'Kodeks pracy — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '171' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '85' }
    ],
    authority: 'Pracodawca',
    deadline: 'Ekwiwalent wypłaca się w terminie wypłaty wynagrodzenia ustalonym zgodnie z art. 85 Kodeksu pracy; jeżeli termin ten przypada przed rozwiązaniem lub wygaśnięciem stosunku pracy — w ciągu 10 dni od tego zdarzenia (art. 171 § 4–5 Kodeksu pracy).',
    risk: 'elevated',
    attachments: [
      'Kopia umowy o pracę',
      'Dokument potwierdzający rozwiązanie lub wygaśnięcie stosunku pracy',
      'Wyliczenie niewykorzystanego urlopu',
      'Potwierdzenie złożenia wniosku'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'telefon', label: 'Telefon', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'email', label: 'E-mail', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'pracodawca', label: 'Pracodawca', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'stanowisko', label: 'Stanowisko', hint: '', type: 'text', required: true },
      { id: 'dataRozwiazania', label: 'Data rozwiązania lub wygaśnięcia', hint: '', type: 'date', required: true },
      { id: 'liczbaDni', label: 'Liczba dni urlopu', hint: 'Liczba dni niewykorzystanego urlopu.', type: 'text', required: true },
      { id: 'podstawaWyliczenia', label: 'Podstawa wyliczenia', hint: 'Wskaż wynagrodzenie i sposób obliczenia ekwiwalentu.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'pracodawca', 'pracodawca')}

WNIOSEK O WYPŁATĘ EKWIWALENTU ZA NIEWYKORZYSTANY URLOP

Na podstawie art. 171 § 1 Kodeksu pracy wnoszę o wypłatę ekwiwalentu pieniężnego za ${v(values, 'liczbaDni', 'liczba dni urlopu')} dni niewykorzystanego urlopu wypoczynkowego, w związku z rozwiązaniem lub wygaśnięciem stosunku pracy w dniu ${v(values, 'dataRozwiazania', 'data rozwiązania lub wygaśnięcia')}, na stanowisku ${v(values, 'stanowisko', 'stanowisko')}.

Podstawa wyliczenia:
${v(values, 'podstawaWyliczenia', 'podstawa wyliczenia')}

Ekwiwalent wypłaca się w terminie wypłaty wynagrodzenia ustalonym zgodnie z art. 85 Kodeksu pracy; jeżeli termin ten przypada przed rozwiązaniem lub wygaśnięciem stosunku pracy, wypłaty dokonuje się w ciągu 10 dni od tego zdarzenia (art. 171 § 4–5 Kodeksu pracy).

Ekwiwalent nie przysługuje, jeżeli strony postanowią o wykorzystaniu urlopu w czasie pozostawania pracownika w stosunku pracy na podstawie kolejnej umowy zawartej z tym samym pracodawcą bezpośrednio po rozwiązaniu lub wygaśnięciu poprzedniej umowy (art. 171 § 3 Kodeksu pracy).

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: sprawdź liczbę dni urlopu i podstawę wymiaru. W razie sporu rozważ sąd pracy.${SIGN(values)}`,
    checklist: [
      'Ustal, ile dni urlopu pozostało niewykorzystanych.',
      'Sprawdź, czy nie zachodzi wyjątek z art. 171 § 3 Kodeksu pracy.',
      'Przygotuj wyliczenie i dokumenty wynagrodzenia.',
      'Złóż wniosek i zachowaj potwierdzenie.',
      'Sprawdź termin wypłaty z art. 171 § 4–5 Kodeksu pracy.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'praca-porozumienie-strony',
    category: 'Praca',
    title: 'Wniosek o rozwiązanie umowy o pracę za porozumieniem stron',
    description: 'Propozycja pracownika rozwiązania umowy za porozumieniem stron. Porozumienie wymaga zgodnego oświadczenia obu stron; forma pisemna jest zalecana dla celów dowodowych.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1974/141',
    sourceLabel: 'Kodeks pracy — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '30' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '97' }
    ],
    authority: 'Pracodawca',
    deadline: 'Brak ustawowego terminu. Rozwiązanie następuje w dniu wskazanym w porozumieniu, po przyjęciu propozycji przez pracodawcę.',
    risk: 'standard',
    attachments: [
      'Projekt porozumienia',
      'Kopia umowy o pracę',
      'Potwierdzenie złożenia wniosku'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'telefon', label: 'Telefon', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'email', label: 'E-mail', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'pracodawca', label: 'Pracodawca', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'stanowisko', label: 'Stanowisko', hint: '', type: 'text', required: true },
      { id: 'dataZawarcia', label: 'Data zawarcia umowy', hint: '', type: 'date', required: true },
      { id: 'dataRozwiazania', label: 'Proponowana data rozwiązania', hint: '', type: 'date', required: true },
      { id: 'warunki', label: 'Warunki rozliczenia', hint: 'np. wynagrodzenie, ekwiwalent, świadectwo pracy.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'pracodawca', 'pracodawca')}

WNIOSEK O ROZWIĄZANIE UMOWY O PRACĘ ZA POROZUMIENIEM STRON

Na podstawie art. 30 § 1 pkt 1 Kodeksu pracy proponuję rozwiązanie umowy o pracę zawartej w dniu ${v(values, 'dataZawarcia', 'data zawarcia umowy')} na stanowisku ${v(values, 'stanowisko', 'stanowisko')}, za porozumieniem stron, z dniem ${v(values, 'dataRozwiazania', 'proponowana data rozwiązania')}.

Proponowane warunki rozliczenia:
${v(values, 'warunki', 'warunki rozliczenia')}

Porozumienie wymaga zgodnego oświadczenia obu stron. Forma pisemna nie jest wymagana przez art. 30 Kodeksu pracy dla porozumienia stron, ale jest zalecana dla celów dowodowych.

Proszę o pisemne potwierdzenie przyjęcia propozycji oraz o wydanie świadectwa pracy zgodnie z art. 97 Kodeksu pracy.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: przed podpisaniem porozumienia sprawdź wszystkie warunki rozliczenia, w tym ekwiwalent za urlop i świadectwo pracy.${SIGN(values)}`,
    checklist: [
      'Ustal proponowaną datę rozwiązania umowy.',
      'Określ warunki rozliczenia.',
      'Przygotuj projekt porozumienia.',
      'Odbierz pisemne potwierdzenie przyjęcia.',
      'Sprawdź świadectwo pracy i rozliczenie.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  }
];
