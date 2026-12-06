import type { LetterTemplate, TemplateField } from '../../lib/types';
import { buildTemplate } from '../template-helpers';
import { HFHR_SDE, SA_II_AKZW_979_23, SO_SIERADZ_III_KOW_543_18, SO_SLUPSK_III_KOW_1984_13 } from '../case-anchors';

/**
 * Partia 1 sesji 3: wzory karne, wykonawcze i wykroczeniowe.
 * Każdy artykuł w legalBasis sprawdzono w public/corpus/acts/*.json (test corpus-consistency).
 * Terminy podane wyłącznie tam, gdzie wynikają z treści cytowanego artykułu; w pozostałych — „sprawdź”.
 */

const BATCH = '2026-12-05-s3';
const KPK = 'https://api.sejm.gov.pl/eli/acts/DU/2026/490/text.pdf?type=T';
const KPK_LABEL = 'Kodeks postępowania karnego — tekst jednolity (API Sejmu)';
const KKW = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1307/text.pdf?type=T';
const KKW_LABEL = 'Kodeks karny wykonawczy — tekst jednolity (API Sejmu)';
const KPKW = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1336/text.pdf?type=T';
const KPKW_LABEL = 'Kodeks postępowania w sprawach o wykroczenia — tekst jednolity (API Sejmu)';

const kpk = (article: string) => ({ actSlug: 'kpk', actShort: 'KPK', article });
const kk = (article: string) => ({ actSlug: 'kk', actShort: 'KK', article });
const kkw = (article: string) => ({ actSlug: 'kkw', actShort: 'KKW', article });
const kpkw = (article: string) => ({ actSlug: 'kpk-wykroczenia', actShort: 'KPKW', article });
const kw = (article: string) => ({ actSlug: 'kw', actShort: 'KW', article });

function f(id: string, label: string, hint: string, type: TemplateField['type'] = 'textarea', required = true, options?: string[]): TemplateField {
  return { id, label, hint, type, required, ...(options ? { options } : {}) };
}

const ROLA = f('rola', 'Twoja rola w sprawie', 'Od roli zależą uprawnienia procesowe. Jeśli nie wiesz — zapytaj organ lub prawnika.', 'select', true, [
  'pokrzywdzony',
  'podejrzany',
  'oskarżony',
  'oskarżyciel posiłkowy',
  'pełnomocnik',
  'obrońca'
]);

const LAWYER = 'Przed złożeniem skonsultuj pismo z obrońcą, adwokatem lub radcą prawnym.';

export const CRIMINAL_TEMPLATES_S3: LetterTemplate[] = [
  // ——— Dowody ———
  buildTemplate({
    id: 'karne-wniosek-dowodowy',
    category: 'Karne',
    title: 'Wniosek dowodowy w sprawie karnej',
    description: 'Wniosek o przeprowadzenie dowodu: wskazujesz dowód i okoliczność, którą ma potwierdzić (art. 169 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('167'), kpk('169'), kpk('170')],
    authority: 'Sąd albo prokurator prowadzący postępowanie',
    deadline:
      'Brak jednego terminu. Po doręczeniu aktu oskarżenia sąd wzywa do składania wniosków dowodowych w terminie 7 dni (art. 338 § 1 KPK) — sprawdź wezwanie.',
    risk: 'elevated',
    attachments: ['Dokumenty, na które się powołujesz (kopie)', 'Dane świadków, jeżeli wnioskujesz o przesłuchanie'],
    checklist: [
      'Oznacz dowód precyzyjnie: dokument, świadek, nagranie, opinia.',
      'Wskaż okoliczność, którą dowód ma wykazać — bez tego wniosek może zostać oddalony.',
      'Sprawdź przesłanki oddalenia wniosku z art. 170 § 1 KPK.',
      'Nie dołączaj materiałów zdobytych z naruszeniem prawa bez konsultacji z prawnikiem.',
      'Zachowaj kopię wniosku z potwierdzeniem złożenia.'
    ],
    heading: 'WNIOSEK DOWODOWY',
    intro: 'Na podstawie art. 167 w zw. z art. 169 § 1 Kodeksu postępowania karnego wnoszę o przeprowadzenie dowodu wskazanego poniżej.',
    sections: [
      { field: ROLA },
      { field: f('dowod', 'Oznaczenie dowodu', 'Co dokładnie ma być przeprowadzone: np. dokument z datą, nagranie, przesłuchanie świadka.'), heading: 'Dowód' },
      { field: f('okolicznosci', 'Okoliczności do wykazania', 'Jaki fakt ten dowód ma potwierdzić. Pisz konkretnie.'), heading: 'Okoliczności, które mają zostać wykazane' },
      { field: f('sposob', 'Sposób przeprowadzenia (opcjonalnie)', 'Np. odtworzenie nagrania na rozprawie. Pole opcjonalne.', 'textarea', false), heading: 'Proponowany sposób przeprowadzenia dowodu' }
    ],
    requests: ['dopuszczenie i przeprowadzenie dowodu wskazanego wyżej na okoliczności opisane we wniosku'],
    note: 'organ oddala wniosek z przyczyn wymienionych w art. 170 § 1 KPK. ' + LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-wniosek-przesluchanie-swiadka',
    category: 'Karne',
    title: 'Wniosek o przesłuchanie świadka',
    description: 'Wniosek dowodowy o wezwanie i przesłuchanie świadka. Wskaż, co świadek widział lub wie.',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('167'), kpk('169'), kpk('177')],
    authority: 'Sąd albo prokurator prowadzący postępowanie',
    deadline: 'Brak jednego terminu; w postępowaniu sądowym sprawdź termin z wezwania (art. 338 § 1 KPK).',
    risk: 'elevated',
    attachments: ['Dane kontaktowe świadka (jeżeli je znasz)', 'Dokumenty potwierdzające obecność świadka, jeżeli są'],
    checklist: [
      'Podaj dane świadka, które pozwolą go wezwać; nie zgaduj adresu.',
      'Opisz, czego świadek był bezpośrednio świadkiem.',
      'Każda osoba wezwana jako świadek ma obowiązek stawić się (art. 177 § 1 KPK) — uprzedź świadka.',
      'Rozważ, czy świadek nie jest osobą najbliższą oskarżonego (prawo odmowy zeznań — zapytaj prawnika).'
    ],
    heading: 'WNIOSEK O PRZESŁUCHANIE ŚWIADKA',
    intro: 'Na podstawie art. 167 i art. 169 § 1 Kodeksu postępowania karnego wnoszę o wezwanie i przesłuchanie świadka.',
    sections: [
      { field: f('swiadek', 'Dane świadka', 'Imię, nazwisko i adres do wezwania, jeżeli je znasz.'), heading: 'Świadek' },
      { field: f('okolicznosci', 'Okoliczności, na które świadek ma zeznawać', 'Co świadek widział, słyszał albo wie z własnej wiedzy.'), heading: 'Teza dowodowa' },
      { field: ROLA }
    ],
    requests: ['wezwanie i przesłuchanie wskazanego świadka na okoliczności opisane w tezie dowodowej'],
    note: LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-wniosek-opinia-bieglego',
    category: 'Karne',
    title: 'Wniosek o powołanie biegłego',
    description: 'Wniosek o opinię biegłego, gdy ustalenie okoliczności wymaga wiadomości specjalnych (art. 193 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('193'), kpk('169')],
    authority: 'Sąd albo prokurator prowadzący postępowanie',
    deadline: 'Brak jednego terminu; sprawdź etap postępowania i termin z wezwania (art. 338 § 1 KPK).',
    risk: 'elevated',
    attachments: ['Dokumentacja, którą biegły ma ocenić (np. medyczna, techniczna)'],
    checklist: [
      'Wskaż dziedzinę wiedzy specjalnej (medycyna, ruch drogowy, księgowość itd.).',
      'Sformułuj konkretne pytania do biegłego.',
      'Opisz, dlaczego bez opinii nie da się ustalić okoliczności.',
      'Zapytaj prawnika o koszt opinii i o prywatną opinię jako alternatywę.'
    ],
    heading: 'WNIOSEK O DOPUSZCZENIE DOWODU Z OPINII BIEGŁEGO',
    intro: 'Na podstawie art. 193 § 1 w zw. z art. 169 § 1 Kodeksu postępowania karnego wnoszę o zasięgnięcie opinii biegłego.',
    sections: [
      { field: f('dziedzina', 'Dziedzina wiedzy', 'Np. biegły z zakresu medycyny sądowej, rekonstrukcji wypadków.', 'text'), heading: 'Specjalność biegłego' },
      { field: f('pytania', 'Pytania do biegłego', 'Ponumerowane, konkretne pytania.'), heading: 'Pytania do biegłego' },
      { field: f('okolicznosci', 'Dlaczego potrzebne są wiadomości specjalne', 'Wyjaśnij, czego nie da się ustalić bez opinii.'), heading: 'Uzasadnienie' }
    ],
    requests: ['powołanie biegłego wskazanej specjalności i zlecenie mu wydania opinii w zakresie pytań wymienionych we wniosku'],
    note: LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-wniosek-konfrontacja-okazanie',
    category: 'Karne',
    title: 'Wniosek o konfrontację lub okazanie',
    description: 'Konfrontacja wyjaśnia sprzeczności między zeznaniami (art. 172 KPK); okazanie służy rozpoznaniu osoby lub rzeczy (art. 173 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('172'), kpk('173'), kpk('169')],
    authority: 'Sąd albo prokurator prowadzący postępowanie',
    deadline: 'Brak jednego terminu; składaj, gdy ujawnią się sprzeczności. Sprawdź etap postępowania.',
    risk: 'elevated',
    attachments: ['Wskazanie protokołów zeznań, które są sprzeczne (numery kart, jeżeli znasz)'],
    checklist: [
      'Wybierz czynność: konfrontacja (sprzeczne zeznania) albo okazanie (rozpoznanie).',
      'Wskaż konkretne sprzeczności lub osobę/rzecz do rozpoznania.',
      'Konfrontacja nie jest dopuszczalna w wypadku z art. 184 KPK (świadek anonimowy).',
      'Okazanie powinno wyłączać sugestię (art. 173 § 1 KPK).'
    ],
    heading: 'WNIOSEK O PRZEPROWADZENIE KONFRONTACJI / OKAZANIA',
    intro: 'Na podstawie art. 169 § 1 oraz art. 172 albo art. 173 Kodeksu postępowania karnego wnoszę o przeprowadzenie czynności wskazanej poniżej.',
    sections: [
      { field: f('czynnosc', 'Czynność', 'Wybierz właściwą czynność.', 'select', true, ['konfrontacja', 'okazanie osoby', 'okazanie wizerunku', 'okazanie rzeczy']) },
      { field: f('osoby', 'Osoby lub przedmiot czynności', 'Kogo skonfrontować albo co i komu okazać.'), heading: 'Osoby / przedmiot' },
      { field: f('okolicznosci', 'Sprzeczności lub cel rozpoznania', 'Wskaż sprzeczne fragmenty zeznań albo cel okazania.'), heading: 'Uzasadnienie' }
    ],
    requests: ['przeprowadzenie wskazanej czynności w celu wyjaśnienia opisanych okoliczności'],
    note: LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-wniosek-czynnosci-sledztwa',
    category: 'Karne',
    title: 'Wniosek o dokonanie czynności w postępowaniu przygotowawczym',
    description: 'Podejrzany, pokrzywdzony oraz ich obrońca lub pełnomocnik mogą wnioskować o czynności śledztwa (art. 315 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('315'), kpk('308')],
    authority: 'Prokurator lub Policja prowadząca postępowanie przygotowawcze',
    deadline: 'Brak jednego terminu; wniosek ma sens przed zamknięciem postępowania przygotowawczego. Sprawdź etap sprawy.',
    risk: 'elevated',
    attachments: ['Dokumenty uzasadniające potrzebę czynności'],
    checklist: [
      'Upewnij się, że jesteś podejrzanym, pokrzywdzonym albo ich obrońcą lub pełnomocnikiem.',
      'Wskaż czynność: przesłuchanie, oględziny, zabezpieczenie nagrania, zwrócenie się o dokumenty.',
      'Jeżeli dowód może zniknąć (np. nagranie monitoringu), napisz to wprost.',
      'Stronie, która złożyła wniosek, nie można odmówić udziału w czynności na jej żądanie (art. 315 § 2 KPK) — sprawdź warunki.'
    ],
    heading: 'WNIOSEK O DOKONANIE CZYNNOŚCI ŚLEDZTWA / DOCHODZENIA',
    intro: 'Na podstawie art. 315 § 1 Kodeksu postępowania karnego wnoszę o dokonanie czynności wskazanych poniżej.',
    sections: [
      { field: ROLA },
      { field: f('czynnosci', 'Wnioskowane czynności', 'Wymień czynności, np. zabezpieczenie nagrania z kamery przy ul. …'), heading: 'Czynności' },
      { field: f('pilnosc', 'Czy dowód może zostać utracony?', 'Np. nagrania monitoringu bywają kasowane po kilku dniach. Opisz, jeżeli wiesz.'), heading: 'Pilność' },
      { field: f('udzial', 'Udział w czynności', 'Czy chcesz uczestniczyć w czynności.', 'select', true, ['tak — żądam dopuszczenia do udziału', 'nie']) }
    ],
    requests: ['dokonanie wymienionych czynności', 'zawiadomienie mnie o terminie czynności, jeżeli żądam udziału w niej'],
    note: 'zabezpieczenie śladów przed ich utratą prokurator lub Policja mogą przeprowadzić w granicach art. 308 KPK. ' + LAWYER,
    addedIn: BATCH
  }),
  // ——— Środki zapobiegawcze ———
  buildTemplate({
    id: 'karne-uchylenie-zmiana-srodka',
    category: 'Karne',
    title: 'Wniosek o uchylenie lub zmianę środka zapobiegawczego',
    description: 'Wniosek oskarżonego o uchylenie albo zmianę środka, np. tymczasowego aresztowania na łagodniejszy (art. 253–254, 257 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('253'), kpk('254'), kpk('257')],
    authority: 'Prokurator, a po wniesieniu aktu oskarżenia — sąd, przed którym sprawa się toczy',
    deadline: 'Wniosek można składać w każdym czasie; organ rozstrzyga najpóźniej w ciągu 3 dni (art. 254 § 1 KPK).',
    risk: 'high',
    attachments: ['Dokumenty o sytuacji osobistej (praca, rodzina, zdrowie)', 'Propozycja poręczenia, jeżeli jest'],
    checklist: [
      'Wskaż, jaki środek stosowano i od kiedy.',
      'Opisz, które przyczyny zastosowania środka ustały albo jakie nowe okoliczności powstały (art. 253 § 1 KPK).',
      'Zaproponuj łagodniejszy środek — areszt nie jest stosowany, gdy wystarczy inny środek (art. 257 § 1 KPK).',
      'Dołącz dowody: zatrudnienie, stałe miejsce zamieszkania, opieka nad dziećmi, stan zdrowia.',
      'Obrońca powinien ocenić treść wniosku przed złożeniem.'
    ],
    heading: 'WNIOSEK O UCHYLENIE LUB ZMIANĘ ŚRODKA ZAPOBIEGAWCZEGO',
    intro: 'Na podstawie art. 254 § 1 w zw. z art. 253 § 1 Kodeksu postępowania karnego wnoszę o uchylenie albo zmianę stosowanego wobec mnie środka zapobiegawczego.',
    sections: [
      { field: f('srodek', 'Stosowany środek', 'Np. tymczasowe aresztowanie, dozór Policji, zakaz opuszczania kraju — z datą postanowienia.'), heading: 'Stosowany środek zapobiegawczy' },
      { field: f('zmiana', 'Czego żądasz', 'Wybierz żądanie.', 'select', true, ['uchylenia środka', 'zmiany na łagodniejszy środek']) },
      { field: f('okolicznosci', 'Okoliczności uzasadniające', 'Co się zmieniło od zastosowania środka. Fakty i dowody.'), heading: 'Uzasadnienie' },
      { field: f('propozycja', 'Proponowany środek (opcjonalnie)', 'Np. dozór Policji, poręczenie majątkowe, zakaz kontaktu.', 'textarea', false), heading: 'Proponowany łagodniejszy środek' }
    ],
    requests: ['uwzględnienie wniosku w zakresie wskazanym wyżej', 'rozpoznanie wniosku w terminie z art. 254 § 1 KPK'],
    note: 'na postanowienie w przedmiocie środka zapobiegawczego przysługuje zażalenie (art. 252 § 1 KPK). Sprawa wysokiego ryzyka — działaj z obrońcą.',
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-zazalenie-srodek-zapobiegawczy',
    category: 'Karne',
    title: 'Zażalenie na postanowienie w przedmiocie środka zapobiegawczego',
    description: 'Zażalenie na zastosowanie, przedłużenie albo odmowę uchylenia środka zapobiegawczego (art. 252 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('252'), kpk('460'), kpk('249')],
    authority: 'Sąd odwoławczy, za pośrednictwem organu, który wydał postanowienie — sprawdź pouczenie',
    deadline: '7 dni od ogłoszenia postanowienia, a gdy ustawa nakazuje doręczenie — od doręczenia (art. 460 KPK).',
    risk: 'high',
    attachments: ['Kopia zaskarżonego postanowienia', 'Dowody na poparcie zarzutów'],
    checklist: [
      'Sprawdź datę ogłoszenia lub doręczenia postanowienia — termin 7 dni.',
      'Wskaż, czy kwestionujesz podstawy (art. 249 § 1 KPK), czy wybór środka.',
      'Zarzuty formułuj na podstawie faktów, nie ocen.',
      'Sprawdź w pouczeniu, kto rozpoznaje zażalenie i za czyim pośrednictwem się je wnosi.',
      'W sprawie aresztowej działaj z obrońcą.'
    ],
    heading: 'ZAŻALENIE',
    intro: 'Na podstawie art. 252 § 1 Kodeksu postępowania karnego wnoszę zażalenie na postanowienie w przedmiocie środka zapobiegawczego.',
    sections: [
      { field: f('postanowienie', 'Zaskarżone postanowienie', 'Organ, data i treść rozstrzygnięcia.'), heading: 'Zaskarżone postanowienie' },
      { field: f('dataDoreczenia', 'Data ogłoszenia lub doręczenia', 'Od niej liczy się 7 dni.', 'date') },
      { field: f('zarzuty', 'Zarzuty i uzasadnienie', 'Dlaczego postanowienie jest błędne. Fakty i dowody.'), heading: 'Zarzuty i uzasadnienie' }
    ],
    requests: ['uchylenie zaskarżonego postanowienia albo jego zmianę przez zastosowanie łagodniejszego środka lub odstąpienie od jego stosowania'],
    note: 'sprawa wysokiego ryzyka. ' + LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-poreczenie-majatkowe',
    category: 'Karne',
    title: 'Wniosek o przyjęcie poręczenia majątkowego',
    description: 'Propozycja poręczenia majątkowego zamiast tymczasowego aresztowania. Poręczenie może złożyć oskarżony albo inna osoba (art. 266 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('266'), kpk('257'), kpk('254')],
    authority: 'Prokurator, a po wniesieniu aktu oskarżenia — sąd',
    deadline: 'Wniosek o zmianę środka można złożyć w każdym czasie (art. 254 § 1 KPK).',
    risk: 'high',
    attachments: ['Dokumenty o źródle środków poręczenia', 'Oświadczenie poręczyciela, jeżeli poręcza inna osoba'],
    checklist: [
      'Wskaż formę poręczenia: pieniądze, papiery wartościowe, zastaw lub hipoteka (art. 266 § 1 KPK).',
      'Przedmiot poręczenia nie może pochodzić z korzyści z przestępstwa (art. 266 § 1a KPK) — przygotuj dowód źródła.',
      'Poręczyciel powinien znać ryzyko przepadku poręczenia.',
      'Kwotę poręczenia określa organ — nie obiecuj jej z góry.'
    ],
    heading: 'WNIOSEK O ZMIANĘ ŚRODKA ZAPOBIEGAWCZEGO NA PORĘCZENIE MAJĄTKOWE',
    intro:
      'Na podstawie art. 254 § 1 w zw. z art. 257 § 1 i art. 266 § 1 Kodeksu postępowania karnego wnoszę o zastosowanie poręczenia majątkowego w miejsce dotychczasowego środka.',
    sections: [
      { field: f('poreczyciel', 'Kto składa poręczenie', 'Oskarżony albo inna osoba — imię, nazwisko, relacja.'), heading: 'Poręczyciel' },
      { field: f('przedmiot', 'Forma i przedmiot poręczenia', 'Pieniądze, papiery wartościowe, zastaw albo hipoteka.', 'select', true, ['pieniądze', 'papiery wartościowe', 'zastaw', 'hipoteka']) },
      { field: f('zrodlo', 'Źródło środków', 'Skąd pochodzą środki lub rzecz (np. wynagrodzenie, oszczędności).'), heading: 'Źródło środków' },
      { field: f('okolicznosci', 'Dlaczego poręczenie wystarczy', 'Fakty: stałe miejsce zamieszkania, praca, rodzina.'), heading: 'Uzasadnienie' }
    ],
    requests: ['zmianę dotychczasowego środka zapobiegawczego na poręczenie majątkowe w wysokości określonej przez organ'],
    note: 'sprawa wysokiego ryzyka. ' + LAWYER,
    addedIn: BATCH
  }),
  // ——— Przebieg postępowania ———
  buildTemplate({
    id: 'karne-wylaczenie-sedziego',
    category: 'Karne',
    title: 'Wniosek o wyłączenie sędziego',
    description: 'Wniosek strony o wyłączenie sędziego z powodu okoliczności, które mogą wywołać uzasadnioną wątpliwość co do bezstronności (art. 41–42 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('40'), kpk('41'), kpk('42')],
    authority: 'Sąd, przed którym toczy się sprawa',
    deadline:
      'Wniosek z art. 41 § 1 złożony po rozpoczęciu przewodu sądowego pozostawia się bez rozpoznania, chyba że przyczyna powstała lub stała się znana później (art. 41 § 2 KPK).',
    risk: 'high',
    attachments: ['Dowody okoliczności uzasadniających wyłączenie'],
    checklist: [
      'Ustal, czy chodzi o wyłączenie z mocy prawa (art. 40 KPK), czy z powodu wątpliwości co do bezstronności (art. 41 KPK).',
      'Opisz konkretne fakty, nie ogólne niezadowolenie z rozstrzygnięć.',
      'Zwróć uwagę na termin z art. 41 § 2 KPK.',
      'Wniosek oczywiście bezzasadny może zostać pozostawiony bez rozpoznania — skonsultuj go z prawnikiem.'
    ],
    heading: 'WNIOSEK O WYŁĄCZENIE SĘDZIEGO',
    intro: 'Na podstawie art. 42 § 1 w zw. z art. 41 § 1 (albo art. 40 § 1) Kodeksu postępowania karnego wnoszę o wyłączenie sędziego od udziału w sprawie.',
    sections: [
      { field: f('sedzia', 'Sędzia', 'Imię i nazwisko sędziego, którego dotyczy wniosek.', 'text'), heading: 'Sędzia' },
      { field: f('podstawa', 'Podstawa wyłączenia', 'Wybierz podstawę.', 'select', true, ['art. 40 § 1 KPK (z mocy prawa)', 'art. 41 § 1 KPK (wątpliwość co do bezstronności)']) },
      { field: f('okolicznosci', 'Okoliczności', 'Fakty, które uzasadniają wyłączenie, i kiedy się o nich dowiedziałeś.'), heading: 'Uzasadnienie' }
    ],
    requests: ['wyłączenie wskazanego sędziego od udziału w sprawie'],
    note: LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-wylaczenie-prokuratora',
    category: 'Karne',
    title: 'Wniosek o wyłączenie prokuratora lub prowadzącego postępowanie',
    description: 'Przepisy o wyłączeniu sędziego stosuje się odpowiednio do prokuratora i innych prowadzących postępowanie przygotowawcze (art. 47 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('47'), kpk('41'), kpk('42')],
    authority: 'Prokuratura prowadząca lub nadzorująca postępowanie — sprawdź, kto rozstrzyga o wyłączeniu',
    deadline: 'Brak jednego terminu; składaj niezwłocznie po ujawnieniu przyczyny. Sprawdź aktualny przepis.',
    risk: 'high',
    attachments: ['Dowody okoliczności uzasadniających wyłączenie'],
    checklist: [
      'Wskaż osobę: prokurator, funkcjonariusz Policji prowadzący dochodzenie, inny oskarżyciel publiczny.',
      'Art. 47 § 2 KPK: wyłączenie także, gdy osoba była obrońcą, pełnomocnikiem lub przedstawicielem strony.',
      'Opisz fakty, a nie niezadowolenie z decyzji.',
      'Zachowaj kopię wniosku.'
    ],
    heading: 'WNIOSEK O WYŁĄCZENIE',
    intro: 'Na podstawie art. 47 § 1 w zw. z art. 41 § 1 i art. 42 Kodeksu postępowania karnego wnoszę o wyłączenie osoby prowadzącej postępowanie.',
    sections: [
      { field: f('osoba', 'Osoba, której dotyczy wniosek', 'Imię, nazwisko, funkcja (prokurator, funkcjonariusz).', 'text'), heading: 'Osoba' },
      { field: f('okolicznosci', 'Okoliczności', 'Fakty uzasadniające wątpliwość co do bezstronności.'), heading: 'Uzasadnienie' }
    ],
    requests: ['wyłączenie wskazanej osoby od udziału w postępowaniu'],
    note: LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-sprostowanie-protokolu',
    category: 'Karne',
    title: 'Wniosek o sprostowanie protokołu rozprawy lub posiedzenia',
    description: 'Strony i osoby mające interes prawny mogą wskazać nieścisłości i opuszczenia w protokole (art. 152 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('152')],
    authority: 'Sąd, przed którym odbyła się rozprawa lub posiedzenie',
    deadline: 'Art. 152 KPK nie wskazuje terminu w treści przepisu w korpusie — złóż niezwłocznie po zapoznaniu się z protokołem i sprawdź aktualny przepis.',
    risk: 'elevated',
    attachments: ['Kopia protokołu z zaznaczonymi fragmentami', 'Zapis dźwięku lub notatki, jeżeli je masz'],
    checklist: [
      'Wskaż datę rozprawy lub posiedzenia i strony protokołu.',
      'Zacytuj brzmienie z protokołu i brzmienie, które uważasz za prawidłowe.',
      'Jeżeli istnieje zapis dźwięku, powołaj się na jego fragment (czas nagrania).',
      'Nie dopisuj treści, które nie padły na sali.'
    ],
    heading: 'WNIOSEK O SPROSTOWANIE PROTOKOŁU',
    intro: 'Na podstawie art. 152 Kodeksu postępowania karnego wnoszę o sprostowanie protokołu z uwagi na nieścisłości lub opuszczenia wskazane poniżej.',
    sections: [
      { field: f('dataRozprawy', 'Data rozprawy lub posiedzenia', 'Data, której dotyczy protokół.', 'date') },
      { field: f('niescislosci', 'Nieścisłości i opuszczenia', 'Fragment protokołu → brzmienie prawidłowe. Wskaż karty lub czas nagrania.'), heading: 'Wskazane nieścisłości i opuszczenia' }
    ],
    requests: ['sprostowanie protokołu w zakresie wskazanym we wniosku'],
    note: 'sąd może nie uwzględnić wniosku, jeżeli zapis jest zgodny z przebiegiem czynności.',
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-zwrot-rzeczy',
    category: 'Karne',
    title: 'Wniosek o zwrot zatrzymanych rzeczy',
    description: 'Rzeczy zatrzymane zwraca się niezwłocznie po stwierdzeniu ich zbędności dla postępowania (art. 230 § 2 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('230'), kpk('236')],
    authority: 'Organ prowadzący postępowanie (prokurator, Policja albo sąd)',
    deadline: 'Brak jednego terminu. Jeżeli zatrzymania nie zatwierdzono w ciągu 7 dni, rzeczy należy zwrócić niezwłocznie (art. 230 § 1 KPK) — sprawdź protokół.',
    risk: 'elevated',
    attachments: ['Kopia protokołu zatrzymania rzeczy lub przeszukania', 'Dowód własności (faktura, umowa)'],
    checklist: [
      'Wskaż rzeczy z protokołu zatrzymania.',
      'Wykaż, że jesteś osobą uprawnioną (dowód własności).',
      'Napisz, dlaczego rzeczy są zbędne dla postępowania (np. zostały już zbadane).',
      'Na postanowienie w przedmiocie dowodów rzeczowych przysługuje zażalenie (art. 236 § 1 KPK).'
    ],
    heading: 'WNIOSEK O ZWROT ZATRZYMANYCH RZECZY',
    intro: 'Na podstawie art. 230 Kodeksu postępowania karnego wnoszę o zwrot rzeczy zatrzymanych w sprawie.',
    sections: [
      { field: f('rzeczy', 'Zatrzymane rzeczy', 'Lista rzeczy z protokołu: nazwa, numer seryjny, data zatrzymania.'), heading: 'Rzeczy' },
      { field: f('uprawnienie', 'Tytuł do rzeczy', 'Dlaczego to Ty jesteś osobą uprawnioną.'), heading: 'Osoba uprawniona' },
      { field: f('zbednosc', 'Dlaczego rzeczy są zbędne', 'Fakty: rzecz zbadana, skopiowana, bez znaczenia dla sprawy.'), heading: 'Uzasadnienie' }
    ],
    requests: ['zwrot wymienionych rzeczy osobie uprawnionej'],
    note: 'spór o własność rzeczy organ może odesłać na drogę procesu cywilnego (art. 230 § 2 KPK).',
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-zazalenie-przeszukanie',
    category: 'Karne',
    title: 'Zażalenie na przeszukanie lub zatrzymanie rzeczy',
    description: 'Zażalenie osoby, której prawa naruszono, na postanowienie lub czynność przeszukania albo zatrzymania rzeczy (art. 236 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('236'), kpk('460')],
    authority: 'W postępowaniu przygotowawczym: sąd rejonowy, w okręgu którego toczy się postępowanie (art. 236 § 1 KPK)',
    deadline: '7 dni od ogłoszenia, a gdy ustawa nakazuje doręczenie — od doręczenia (art. 460 KPK). Sprawdź pouczenie.',
    risk: 'high',
    attachments: ['Kopia postanowienia lub protokołu przeszukania', 'Dowody naruszenia praw'],
    checklist: [
      'Ustal datę czynności i datę doręczenia postanowienia.',
      'Wskaż, które prawa zostały naruszone i w jaki sposób.',
      'Opisz przebieg czynności faktami (godzina, osoby, zakres).',
      'Zachowaj protokół i kopię zażalenia.'
    ],
    heading: 'ZAŻALENIE NA PRZESZUKANIE / ZATRZYMANIE RZECZY',
    intro: 'Na podstawie art. 236 § 1 Kodeksu postępowania karnego wnoszę zażalenie na postanowienie albo czynność wskazaną poniżej.',
    sections: [
      { field: f('czynnosc', 'Zaskarżona czynność lub postanowienie', 'Przeszukanie, zatrzymanie rzeczy — data, miejsce, organ.'), heading: 'Przedmiot zażalenia' },
      { field: f('dataDoreczenia', 'Data czynności lub doręczenia postanowienia', 'Od tej daty liczysz 7 dni.', 'date') },
      { field: f('zarzuty', 'Zarzuty', 'Na czym polegało naruszenie praw: legalność, zasadność, sposób przeprowadzenia.'), heading: 'Zarzuty i uzasadnienie' }
    ],
    requests: ['stwierdzenie nielegalności, niezasadności lub nieprawidłowości czynności albo uchylenie postanowienia', 'zwrot zatrzymanych rzeczy, jeżeli są zbędne dla postępowania'],
    note: LAWYER,
    addedIn: BATCH
  }),
  // ——— Zakończenie sprawy ———
  buildTemplate({
    id: 'karne-wniosek-338a',
    category: 'Karne',
    title: 'Wniosek oskarżonego o wydanie wyroku skazującego bez postępowania dowodowego',
    description:
      'Wniosek z art. 338a KPK — przed doręczeniem zawiadomienia o terminie rozprawy, w sprawach o przestępstwa zagrożone karą nieprzekraczającą 15 lat.',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('338a')],
    authority: 'Sąd, do którego wniesiono akt oskarżenia',
    deadline: 'Przed doręczeniem oskarżonemu zawiadomienia o terminie rozprawy (art. 338a KPK).',
    risk: 'high',
    attachments: ['Kopia aktu oskarżenia (do wglądu obrońcy)'],
    checklist: [
      'To przyznanie się do winy z ustaleniem kary — skutki są poważne i trwałe; skonsultuj z obrońcą.',
      'Sprawdź, czy zarzucane przestępstwo jest zagrożone karą nieprzekraczającą 15 lat.',
      'Sprawdź, czy nie doręczono już zawiadomienia o terminie rozprawy.',
      'Określ proponowaną karę lub środek precyzyjnie.',
      'Wniosek dotyczy też uzgodnień z pokrzywdzonym i prokuratorem — zapytaj obrońcę o procedurę.'
    ],
    heading: 'WNIOSEK O WYDANIE WYROKU SKAZUJĄCEGO (art. 338a KPK)',
    intro:
      'Na podstawie art. 338a Kodeksu postępowania karnego wnoszę o wydanie wyroku skazującego i wymierzenie mi kary lub środka wskazanego poniżej bez przeprowadzenia postępowania dowodowego.',
    sections: [
      { field: f('zarzut', 'Zarzucany czyn', 'Opis i kwalifikacja z aktu oskarżenia.'), heading: 'Zarzut' },
      { field: f('kara', 'Proponowana kara lub środek', 'Rodzaj i wymiar kary, środki karne — uzgodnij z obrońcą.'), heading: 'Proponowane rozstrzygnięcie' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego cele postępowania zostaną osiągnięte bez rozprawy.'), heading: 'Uzasadnienie' }
    ],
    requests: ['uwzględnienie wniosku i wydanie wyroku zgodnie z proponowanym rozstrzygnięciem'],
    note: 'wyrok skazujący wpisuje się do Krajowego Rejestru Karnego. Sprawa wysokiego ryzyka — tylko z obrońcą.',
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-wniosek-387',
    category: 'Karne',
    title: 'Wniosek o skazanie bez przeprowadzenia postępowania dowodowego na rozprawie',
    description: 'Dobrowolne poddanie się karze na rozprawie (art. 387 KPK) — do zakończenia pierwszego przesłuchania wszystkich oskarżonych.',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('387')],
    authority: 'Sąd rozpoznający sprawę',
    deadline: 'Do chwili zakończenia pierwszego przesłuchania wszystkich oskarżonych na rozprawie głównej (art. 387 § 1 KPK).',
    risk: 'high',
    attachments: ['Brak obowiązkowych — przygotuj dokumenty o sytuacji osobistej'],
    checklist: [
      'Wniosek dotyczy przestępstw zagrożonych karą nieprzekraczającą 15 lat (art. 387 § 1 KPK).',
      'Złożenie wniosku oznacza zgodę na skazanie — skutki są trwałe.',
      'Wniosek zwykle składa się ustnie na rozprawie; pismo pomaga go przygotować.',
      'Skonsultuj proponowaną karę z obrońcą.'
    ],
    heading: 'WNIOSEK O WYDANIE WYROKU SKAZUJĄCEGO (art. 387 KPK)',
    intro: 'Na podstawie art. 387 § 1 Kodeksu postępowania karnego wnoszę o wydanie wyroku skazującego i wymierzenie kary bez przeprowadzenia postępowania dowodowego.',
    sections: [
      { field: f('zarzut', 'Zarzucany czyn', 'Opis i kwalifikacja z aktu oskarżenia.'), heading: 'Zarzut' },
      { field: f('kara', 'Proponowana kara lub środek', 'Rodzaj i wymiar — uzgodnij z obrońcą.'), heading: 'Proponowane rozstrzygnięcie' }
    ],
    requests: ['uwzględnienie wniosku i wydanie wyroku skazującego zgodnie z propozycją'],
    note: 'sąd może uwzględnić wniosek tylko przy spełnieniu warunków art. 387 KPK. Sprawa wysokiego ryzyka — tylko z obrońcą.',
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-wniosek-umorzenie',
    category: 'Karne',
    title: 'Wniosek o umorzenie postępowania karnego',
    description: 'Wniosek strony wskazujący przesłankę z art. 17 § 1 KPK (np. czynu nie popełniono, przedawnienie karalności).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('17')],
    authority: 'Prokurator albo sąd prowadzący postępowanie',
    deadline: 'Brak terminu; przesłanki z art. 17 § 1 KPK organ bierze pod uwagę na każdym etapie. Sprawdź etap sprawy.',
    risk: 'high',
    attachments: ['Dowody potwierdzające przesłankę umorzenia'],
    checklist: [
      'Wskaż konkretny punkt art. 17 § 1 KPK.',
      'Przesłanka musi wynikać z faktów i dowodów, nie z oceny „słabości” oskarżenia.',
      'Przy przedawnieniu podaj daty czynu i czynności przerywających bieg.',
      'Skonsultuj wniosek z obrońcą.'
    ],
    heading: 'WNIOSEK O UMORZENIE POSTĘPOWANIA',
    intro: 'Na podstawie art. 17 § 1 Kodeksu postępowania karnego wnoszę o umorzenie postępowania z powodu przesłanki wskazanej poniżej.',
    sections: [
      { field: f('przeslanka', 'Przesłanka z art. 17 § 1 KPK', 'Numer punktu i krótki opis, np. „pkt 6 — przedawnienie karalności”.', 'text'), heading: 'Przesłanka' },
      { field: f('uzasadnienie', 'Uzasadnienie i dowody', 'Fakty i dowody, które ją potwierdzają.'), heading: 'Uzasadnienie' },
      { field: ROLA }
    ],
    requests: ['umorzenie postępowania na podstawie wskazanej przesłanki'],
    note: 'organ ocenia przesłanki samodzielnie; wniosek nie wiąże. ' + LAWYER,
    addedIn: BATCH
  }),
  // ——— Pokrzywdzony ———
  buildTemplate({
    id: 'karne-oskarzyciel-posilkowy',
    category: 'Karne',
    title: 'Oświadczenie o działaniu w charakterze oskarżyciela posiłkowego',
    description: 'Pokrzywdzony może działać jako strona obok prokuratora albo zamiast niego (art. 53–54 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('53'), kpk('54')],
    authority: 'Sąd, do którego wniesiono akt oskarżenia',
    deadline: 'Do czasu rozpoczęcia przewodu sądowego na rozprawie głównej (art. 54 § 1 KPK).',
    risk: 'elevated',
    attachments: ['Pełnomocnictwo, jeżeli działa pełnomocnik', 'Dokumenty potwierdzające status pokrzywdzonego'],
    checklist: [
      'Sprawdź, czy akt oskarżenia wniósł oskarżyciel publiczny.',
      'Pilnuj terminu: do rozpoczęcia przewodu sądowego.',
      'Jako strona masz uprawnienia, ale też obowiązki (stawiennictwo, koszty) — zapytaj prawnika.',
      'Rozważ wniosek o naprawienie szkody (art. 49a KPK).'
    ],
    heading: 'OŚWIADCZENIE POKRZYWDZONEGO',
    intro: 'Na podstawie art. 54 § 1 w zw. z art. 53 Kodeksu postępowania karnego oświadczam, że będę działać w charakterze oskarżyciela posiłkowego.',
    sections: [
      { field: f('oskarzony', 'Oskarżony', 'Imię i nazwisko oskarżonego z aktu oskarżenia.', 'text'), heading: 'Oskarżony' },
      { field: f('pokrzywdzenie', 'Na czym polega pokrzywdzenie', 'Krótko: jakie Twoje dobro prawne zostało naruszone lub zagrożone.'), heading: 'Pokrzywdzenie' }
    ],
    requests: ['dopuszczenie mnie do udziału w sprawie w charakterze oskarżyciela posiłkowego', 'zawiadamianie mnie o terminach rozpraw i posiedzeń'],
    note: LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-naprawienie-szkody',
    category: 'Karne',
    title: 'Wniosek pokrzywdzonego o naprawienie szkody lub zadośćuczynienie',
    description: 'W razie skazania sąd na wniosek pokrzywdzonego orzeka obowiązek naprawienia szkody lub zadośćuczynienia (art. 46 KK, art. 49a KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kk('46'), kpk('49a')],
    authority: 'Sąd rozpoznający sprawę karną',
    deadline: 'Do zamknięcia przewodu sądowego na rozprawie głównej (art. 49a KPK).',
    risk: 'elevated',
    attachments: ['Rachunki, faktury, kosztorysy', 'Dokumentacja medyczna, jeżeli dotyczy'],
    checklist: [
      'Określ kwotę i rodzaj: szkoda majątkowa, zadośćuczynienie za krzywdę albo oba.',
      'Udokumentuj wysokość szkody.',
      'Pilnuj terminu: do zamknięcia przewodu sądowego.',
      'Zapytaj prawnika o relację z ewentualnym procesem cywilnym.'
    ],
    heading: 'WNIOSEK O ORZECZENIE OBOWIĄZKU NAPRAWIENIA SZKODY',
    intro:
      'Na podstawie art. 49a § 1 Kodeksu postępowania karnego w zw. z art. 46 § 1 Kodeksu karnego wnoszę o orzeczenie obowiązku naprawienia szkody lub zadośćuczynienia za doznaną krzywdę.',
    sections: [
      { field: f('zakres', 'Czego żądasz', 'Wybierz zakres.', 'select', true, ['naprawienie szkody', 'zadośćuczynienie za krzywdę', 'naprawienie szkody i zadośćuczynienie']) },
      { field: f('kwota', 'Kwota i sposób wyliczenia', 'Kwota oraz z czego wynika (rachunki, wyceny).'), heading: 'Wysokość' },
      { field: f('dowody', 'Dowody', 'Lista dokumentów potwierdzających szkodę.'), heading: 'Dowody' }
    ],
    requests: ['orzeczenie od oskarżonego na moją rzecz obowiązku naprawienia szkody lub zadośćuczynienia w kwocie wskazanej wyżej'],
    note: 'sąd orzeka ten obowiązek tylko w razie skazania. ' + LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-pelnomocnik-z-urzedu',
    category: 'Karne',
    title: 'Wniosek pokrzywdzonego o wyznaczenie pełnomocnika z urzędu',
    description: 'Strona inna niż oskarżony może ustanowić pełnomocnika; do pełnomocnika stosuje się odpowiednio art. 78 KPK (art. 87–88 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('87'), kpk('88'), kpk('78')],
    authority: 'Prezes sądu lub referendarz sądowy sądu właściwego do rozpoznania sprawy (art. 88 § 1 KPK)',
    deadline: 'Brak jednego terminu; złóż jak najwcześniej. Sprawdź aktualny przepis.',
    risk: 'elevated',
    attachments: ['Oświadczenie o stanie rodzinnym, majątku, dochodach i źródłach utrzymania', 'Dokumenty o dochodach'],
    checklist: [
      'Wykaż w sposób należyty, że nie możesz ponieść kosztów bez uszczerbku dla utrzymania siebie i rodziny (art. 78 § 1 KPK).',
      'Dołącz dowody dochodów i wydatków.',
      'Wskaż swoją rolę: pokrzywdzony, oskarżyciel posiłkowy.',
      'Zachowaj kopię wniosku.'
    ],
    heading: 'WNIOSEK O WYZNACZENIE PEŁNOMOCNIKA Z URZĘDU',
    intro: 'Na podstawie art. 88 § 1 w zw. z art. 78 § 1 Kodeksu postępowania karnego wnoszę o wyznaczenie pełnomocnika z urzędu.',
    sections: [
      { field: ROLA },
      { field: f('sytuacja', 'Sytuacja majątkowa i rodzinna', 'Dochody, wydatki, osoby na utrzymaniu. Same fakty.'), heading: 'Sytuacja majątkowa i rodzinna' }
    ],
    requests: ['wyznaczenie pełnomocnika z urzędu'],
    note: 'podawanie nieprawdy w oświadczeniu majątkowym może mieć skutki prawne.',
    addedIn: BATCH
  }),
  // ——— Środki odwoławcze ———
  buildTemplate({
    id: 'karne-apelacja',
    category: 'Karne',
    title: 'Apelacja od wyroku sądu pierwszej instancji (szkielet)',
    description: 'Szkielet apelacji: zakres zaskarżenia, zarzuty, wnioski. Apelacja od wyroku sądu okręgowego wymaga podpisu adwokata lub radcy (art. 446 KPK).',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('444'), kpk('445'), kpk('425'), kpk('446')],
    authority: 'Sąd odwoławczy, za pośrednictwem sądu, który wydał wyrok — sprawdź pouczenie',
    deadline: '14 dni od doręczenia wyroku z uzasadnieniem (art. 445 § 1 KPK). Najpierw wniosek o uzasadnienie — 7 dni od ogłoszenia (art. 422 § 1 KPK).',
    risk: 'high',
    attachments: ['Kopia wyroku z uzasadnieniem', 'Dowód doręczenia', 'Pełnomocnictwo obrońcy'],
    checklist: [
      'Sprawdź, czy złożono wniosek o uzasadnienie (art. 422 KPK) — bez niego termin na apelację nie biegnie jak zwykle.',
      'Policz 14 dni od doręczenia wyroku z uzasadnieniem.',
      'Jeżeli wyrok wydał sąd okręgowy — apelację sporządza i podpisuje adwokat lub radca prawny (art. 446 § 1 KPK).',
      'Określ zakres zaskarżenia: całość lub część (art. 425 § 2 KPK).',
      'Zarzuty formułuje prawnik; ten szkielet tylko porządkuje pismo.'
    ],
    heading: 'APELACJA',
    intro: 'Na podstawie art. 444 § 1 w zw. z art. 425 Kodeksu postępowania karnego wnoszę apelację od wyroku wskazanego poniżej.',
    sections: [
      { field: f('wyrok', 'Zaskarżony wyrok', 'Sąd, data, sygnatura i rozstrzygnięcie.'), heading: 'Zaskarżony wyrok' },
      { field: f('zakres', 'Zakres zaskarżenia', 'Całość albo część — wskaż którą.', 'text'), heading: 'Zakres zaskarżenia' },
      { field: f('zarzuty', 'Zarzuty', 'Zarzuty sformułowane przez obrońcę lub pełnomocnika.'), heading: 'Zarzuty' },
      { field: f('wnioski', 'Wnioski apelacji', 'Np. zmiana wyroku albo uchylenie i przekazanie do ponownego rozpoznania.'), heading: 'Wnioski' }
    ],
    requests: ['uwzględnienie apelacji zgodnie z wnioskami wskazanymi wyżej'],
    note: 'sprawa wysokiego ryzyka. Ten szkielet nie zastępuje apelacji sporządzonej przez obrońcę.',
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-zazalenie-postanowienie',
    category: 'Karne',
    title: 'Zażalenie na postanowienie w sprawie karnej',
    description: 'Ogólny wzór zażalenia na postanowienie, gdy ustawa je przewiduje (art. 459–460 KPK). Sprawdź pouczenie.',
    sourceUrl: KPK,
    sourceLabel: KPK_LABEL,
    legalBasis: [kpk('459'), kpk('460'), kpk('425')],
    authority: 'Sąd lub organ wskazany w pouczeniu, za pośrednictwem organu, który wydał postanowienie',
    deadline: '7 dni od ogłoszenia postanowienia, a gdy ustawa nakazuje doręczenie — od doręczenia (art. 460 KPK).',
    risk: 'high',
    attachments: ['Kopia zaskarżonego postanowienia', 'Dowód doręczenia'],
    checklist: [
      'Sprawdź w pouczeniu, czy zażalenie przysługuje (art. 459 KPK).',
      'Policz 7 dni od ogłoszenia lub doręczenia.',
      'Wskaż zakres zaskarżenia i zarzuty.',
      'Zachowaj potwierdzenie nadania lub złożenia.'
    ],
    heading: 'ZAŻALENIE',
    intro: 'Na podstawie art. 459 w zw. z art. 460 Kodeksu postępowania karnego wnoszę zażalenie na postanowienie wskazane poniżej.',
    sections: [
      { field: f('postanowienie', 'Zaskarżone postanowienie', 'Organ, data, treść rozstrzygnięcia.'), heading: 'Zaskarżone postanowienie' },
      { field: f('dataDoreczenia', 'Data ogłoszenia lub doręczenia', 'Od tej daty liczysz 7 dni.', 'date') },
      { field: f('zarzuty', 'Zarzuty i uzasadnienie', 'Dlaczego postanowienie jest błędne.'), heading: 'Zarzuty i uzasadnienie' }
    ],
    requests: ['uchylenie albo zmianę zaskarżonego postanowienia'],
    note: LAWYER,
    addedIn: BATCH
  }),
  // ——— Wykonanie kary ———
  buildTemplate({
    id: 'karne-odroczenie-kary',
    category: 'Karne',
    title: 'Wniosek o odroczenie wykonania kary pozbawienia wolności',
    description: 'Odroczenie z powodu choroby (art. 150 KKW) albo zbyt ciężkich skutków dla skazanego lub rodziny (art. 151 KKW).',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('150'), kkw('151'), kkw('6')],
    authority: 'Sąd właściwy w postępowaniu wykonawczym — sprawdź w wezwaniu do stawienia się',
    deadline: 'Art. 151 KKW nie określa terminu złożenia; złóż niezwłocznie po otrzymaniu wezwania. Sprawdź aktualny przepis.',
    risk: 'high',
    attachments: ['Dokumentacja medyczna (przy art. 150 KKW)', 'Dokumenty o sytuacji rodzinnej i zawodowej (przy art. 151 KKW)'],
    checklist: [
      'Wybierz podstawę: choroba uniemożliwiająca wykonanie kary (art. 150) albo zbyt ciężkie skutki (art. 151 § 1).',
      'Art. 151 § 1 KKW: odroczenie na okres do roku; dla kobiety ciężarnej i osoby samotnie opiekującej się dzieckiem — do 3 lat po urodzeniu dziecka.',
      'Udokumentuj każdą okoliczność.',
      'Złożenie wniosku nie zwalnia z obowiązku stawienia się, dopóki sąd nie rozstrzygnie — zapytaj obrońcę.'
    ],
    heading: 'WNIOSEK O ODROCZENIE WYKONANIA KARY',
    intro: 'Na podstawie art. 150 § 1 albo art. 151 § 1 Kodeksu karnego wykonawczego wnoszę o odroczenie wykonania kary pozbawienia wolności.',
    sections: [
      { field: f('wyrok', 'Wyrok', 'Sąd, sygnatura, wymiar kary.'), heading: 'Wyrok' },
      { field: f('podstawa', 'Podstawa', 'Wybierz podstawę.', 'select', true, ['art. 150 KKW — choroba', 'art. 151 § 1 KKW — zbyt ciężkie skutki']) },
      { field: f('okolicznosci', 'Okoliczności', 'Fakty i dokumenty: choroba, opieka, praca, sytuacja rodziny.'), heading: 'Uzasadnienie' },
      { field: f('okres', 'Wnioskowany okres', 'Np. 6 miesięcy — w granicach art. 151 KKW.', 'text') }
    ],
    requests: ['odroczenie wykonania kary na okres wskazany we wniosku'],
    note: 'sprawa wysokiego ryzyka. ' + LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-przerwa-w-karze',
    category: 'Karne',
    title: 'Wniosek o udzielenie przerwy w wykonaniu kary',
    description: 'Sąd penitencjarny udziela przerwy z powodu choroby albo może jej udzielić z ważnych względów rodzinnych lub osobistych (art. 153 KKW).',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('153'), kkw('150'), kkw('6')],
    authority: 'Sąd penitencjarny',
    deadline: 'Art. 153 KKW nie określa terminu złożenia; sprawdź aktualny przepis.',
    risk: 'high',
    attachments: ['Dokumenty potwierdzające względy rodzinne, osobiste lub stan zdrowia'],
    checklist: [
      'Wskaż podstawę: choroba (art. 153 § 1) albo ważne względy rodzinne lub osobiste (art. 153 § 2).',
      'Udokumentuj okoliczności.',
      'Jeżeli prokurator sprzeciwi się przerwie, postanowienie staje się wykonalne dopiero po uprawomocnieniu (art. 154 § 1 KKW).',
      'Skonsultuj wniosek z obrońcą.'
    ],
    heading: 'WNIOSEK O UDZIELENIE PRZERWY W WYKONANIU KARY',
    intro: 'Na podstawie art. 153 Kodeksu karnego wykonawczego wnoszę o udzielenie przerwy w wykonaniu kary pozbawienia wolności.',
    sections: [
      { field: f('wyrok', 'Wyrok i odbywana kara', 'Sygnatura, wymiar kary, zakład karny.'), heading: 'Wyrok' },
      { field: f('podstawa', 'Podstawa', 'Wybierz podstawę.', 'select', true, ['art. 153 § 1 KKW — choroba', 'art. 153 § 2 KKW — ważne względy rodzinne lub osobiste']) },
      { field: f('okolicznosci', 'Okoliczności', 'Fakty i dokumenty.'), heading: 'Uzasadnienie' }
    ],
    requests: ['udzielenie przerwy w wykonaniu kary na czas niezbędny'],
    note: 'sprawa wysokiego ryzyka. ' + LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-warunkowe-zwolnienie',
    category: 'Karne',
    title: 'Wniosek o warunkowe przedterminowe zwolnienie',
    description: 'Wniosek skazanego do sądu penitencjarnego o warunkowe zwolnienie z odbycia reszty kary (art. 77–78 KK, art. 161 KKW).',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kk('77'), kk('78'), kkw('161')],
    authority: 'Sąd penitencjarny',
    deadline:
      'Po odbyciu części kary z art. 78 KK (co do zasady połowy). Po odmowie: przy karze do 5 lat — wniosek przed upływem 6 miesięcy nie jest rozpoznawany; powyżej 5 lat — przed upływem roku (art. 161 § 3–4 KKW).',
    risk: 'high',
    attachments: ['Dokumenty o zatrudnieniu lub nauce po zwolnieniu', 'Potwierdzenie miejsca zamieszkania', 'Opinie, świadectwa ukończonych kursów'],
    checklist: [
      'Sprawdź, czy odbyłeś wymaganą część kary (art. 78 KK — zasady szczególne dla recydywy).',
      'Opisz postawę, zachowanie w czasie kary i plany po zwolnieniu (art. 77 § 1 KK).',
      'Sprawdź, kiedy zapadło ostatnie postanowienie odmowne (art. 161 § 3–4 KKW).',
      'Dołącz dokumenty o pracy i mieszkaniu.',
      'Wniosek może złożyć także obrońca, dyrektor zakładu karnego lub kurator (art. 161 KKW).'
    ],
    heading: 'WNIOSEK O WARUNKOWE PRZEDTERMINOWE ZWOLNIENIE',
    intro: 'Na podstawie art. 77 § 1 i art. 78 Kodeksu karnego w zw. z art. 161 Kodeksu karnego wykonawczego wnoszę o warunkowe zwolnienie z odbycia reszty kary.',
    sections: [
      { field: f('wyrok', 'Wyrok i kara', 'Sygnatura, wymiar kary, data rozpoczęcia odbywania.'), heading: 'Wyrok' },
      { field: f('odbyto', 'Odbyta część kary', 'Ile kary odbyłeś do dnia wniosku.', 'text') },
      { field: f('postawa', 'Postawa i zachowanie', 'Zachowanie w zakładzie, praca, nauka, terapia, kontakty z rodziną.'), heading: 'Postawa i zachowanie' },
      { field: f('plany', 'Plany po zwolnieniu', 'Miejsce zamieszkania, praca, wsparcie rodziny.'), heading: 'Warunki po zwolnieniu' }
    ],
    requests: ['warunkowe przedterminowe zwolnienie z odbycia reszty kary'],
    note: 'sprawa wysokiego ryzyka. ' + LAWYER,
    caseAnchors: [SO_SIERADZ_III_KOW_543_18, SO_SLUPSK_III_KOW_1984_13],
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-dozor-elektroniczny',
    category: 'Karne',
    title: 'Wniosek o odbycie kary w systemie dozoru elektronicznego',
    description: 'Wniosek skazanego do sądu penitencjarnego (art. 43lc–43ld KKW). Wymaga spełnienia warunków z art. 43la KKW i zgody osób z art. 43h KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('43la'), kkw('43lc'), kkw('43ld'), kkw('43h')],
    authority: 'Sąd penitencjarny',
    deadline: 'Przepisy w korpusie nie wskazują jednego terminu złożenia; sprawdź aktualny przepis.',
    risk: 'high',
    attachments: ['Zgoda pełnoletnich osób wspólnie zamieszkujących (art. 43h § 3 KKW)', 'Potwierdzenie miejsca zamieszkania'],
    checklist: [
      'Sprawdź warunki z art. 43la § 1 KKW, w tym wymiar kary.',
      'Wniosek składa się na piśmie z uzasadnieniem (art. 43ld § 1 KKW).',
      'Uzasadnienie wskazuje okoliczności z art. 43la § 1–4 KKW (art. 43ld § 2).',
      'Dołącz zgodę osób, o której mowa w art. 43h § 3 KKW.',
      'Na odmowę przysługuje zażalenie (art. 43lk KKW).'
    ],
    heading: 'WNIOSEK O UDZIELENIE ZEZWOLENIA NA ODBYCIE KARY W SYSTEMIE DOZORU ELEKTRONICZNEGO',
    intro: 'Na podstawie art. 43lc w zw. z art. 43la Kodeksu karnego wykonawczego wnoszę o udzielenie zezwolenia na odbycie kary pozbawienia wolności w systemie dozoru elektronicznego.',
    sections: [
      { field: f('wyrok', 'Wyrok i kara', 'Sygnatura i wymiar kary.'), heading: 'Wyrok' },
      { field: f('warunki', 'Spełnienie warunków z art. 43la KKW', 'Opisz każdy warunek: wymiar kary, miejsce zamieszkania, zgoda domowników.'), heading: 'Uzasadnienie' },
      { field: f('miejsce', 'Miejsce wykonywania dozoru', 'Adres lokalu, w którym będziesz przebywać.', 'text') }
    ],
    requests: ['udzielenie zezwolenia na odbycie kary w systemie dozoru elektronicznego'],
    note: 'sąd ustala też, czy warunki techniczne pozwalają na dozór (art. 43h § 1 KKW). ' + LAWYER,
    caseAnchors: [HFHR_SDE, SA_II_AKZW_979_23],
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-raty-grzywny',
    category: 'Karne',
    title: 'Wniosek o rozłożenie grzywny na raty',
    description: 'Sąd może rozłożyć grzywnę na raty, gdy natychmiastowe wykonanie pociągnęłoby zbyt ciężkie skutki (art. 49 KKW).',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('49')],
    authority: 'Sąd, który orzekał w pierwszej instancji — sprawdź w wezwaniu do zapłaty',
    deadline: 'Art. 49 KKW nie określa terminu złożenia; złóż przed upływem terminu zapłaty z wezwania. Sprawdź aktualny przepis.',
    risk: 'elevated',
    attachments: ['Zaświadczenie o dochodach', 'Dokumenty o wydatkach i osobach na utrzymaniu'],
    checklist: [
      'Raty co do zasady na okres do roku; w wypadkach szczególnych do 3 lat (art. 49 § 1–2 KKW).',
      'Wykaż, że natychmiastowa zapłata pociągnęłaby zbyt ciężkie skutki.',
      'Zaproponuj realną liczbę i wysokość rat.',
      'Pilnuj terminów rat — sprawdź skutki ich niezapłacenia w aktualnych przepisach.'
    ],
    heading: 'WNIOSEK O ROZŁOŻENIE GRZYWNY NA RATY',
    intro: 'Na podstawie art. 49 Kodeksu karnego wykonawczego wnoszę o rozłożenie grzywny na raty.',
    sections: [
      { field: f('grzywna', 'Grzywna', 'Wysokość grzywny i wyrok, którym ją orzeczono.'), heading: 'Grzywna' },
      { field: f('sytuacja', 'Sytuacja majątkowa i rodzinna', 'Dochody, wydatki, osoby na utrzymaniu.'), heading: 'Uzasadnienie' },
      { field: f('propozycja', 'Proponowane raty', 'Np. 12 rat po … zł.', 'text') }
    ],
    requests: ['rozłożenie grzywny na raty zgodnie z propozycją albo w sposób ustalony przez sąd'],
    note: 'przy problemach z zapłatą zapytaj prawnika o inne instytucje KKW.',
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-zatarcie-skazania',
    category: 'Karne',
    title: 'Wniosek o zatarcie skazania po 5 latach',
    description: 'Sąd może na wniosek skazanego zarządzić zatarcie skazania po upływie 5 lat, gdy kara nie przekraczała 3 lat (art. 107 § 2 KK).',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/2026/1342/text.pdf?type=T',
    sourceLabel: 'Kodeks karny — tekst jednolity (API Sejmu)',
    legalBasis: [kk('107')],
    authority: 'Sąd, który wydał wyrok w pierwszej instancji — sprawdź aktualny przepis',
    deadline: 'Po upływie 5 lat — liczonych zgodnie z art. 107 KK (od wykonania, darowania lub przedawnienia wykonania kary).',
    risk: 'elevated',
    attachments: ['Odpis wyroku lub dane sprawy', 'Zaświadczenie o wykonaniu kary', 'Informacja z KRK, jeżeli ją masz'],
    checklist: [
      'Sprawdź, czy kara pozbawienia wolności nie przekraczała 3 lat.',
      'Policz 5 lat od wykonania, darowania lub przedawnienia wykonania kary.',
      'Wykaż przestrzeganie porządku prawnego w tym okresie.',
      'Pamiętaj, że po 10 latach zatarcie następuje z mocy prawa (art. 107 § 1 KK).'
    ],
    heading: 'WNIOSEK O ZARZĄDZENIE ZATARCIA SKAZANIA',
    intro: 'Na podstawie art. 107 § 2 Kodeksu karnego wnoszę o zarządzenie zatarcia skazania.',
    sections: [
      { field: f('wyrok', 'Wyrok', 'Sąd, sygnatura, data, orzeczona kara.'), heading: 'Wyrok' },
      { field: f('wykonanie', 'Data wykonania kary', 'Data wykonania, darowania lub przedawnienia wykonania.', 'date') },
      { field: f('uzasadnienie', 'Przestrzeganie porządku prawnego', 'Fakty: praca, rodzina, brak nowych postępowań.'), heading: 'Uzasadnienie' }
    ],
    requests: ['zarządzenie zatarcia skazania'],
    note: 'zatarcie dotyczy wpisu skazania — skutki sprawdź w aktualnych przepisach.',
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-widzenie-areszt',
    category: 'Karne',
    title: 'Wniosek o zgodę na widzenie z tymczasowo aresztowanym',
    description: 'Tymczasowo aresztowany może uzyskać widzenie po zarządzeniu o zgodzie organu, do którego dyspozycji pozostaje (art. 217 KKW).',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('217')],
    authority: 'Organ, do którego dyspozycji pozostaje tymczasowo aresztowany (prokurator albo sąd)',
    deadline: 'Brak terminu w art. 217 KKW; złóż z wyprzedzeniem przed planowanym widzeniem. Sprawdź regulamin aresztu.',
    risk: 'elevated',
    attachments: ['Kopia dokumentu potwierdzającego pokrewieństwo, jeżeli organ wymaga'],
    checklist: [
      'Ustal, do czyjej dyspozycji pozostaje aresztowany — może być kilka organów.',
      'Podaj dane aresztowanego i swoje.',
      'Określ relację z aresztowanym.',
      'Sprawdź w areszcie zasady umawiania widzeń.'
    ],
    heading: 'WNIOSEK O WYDANIE ZGODY NA WIDZENIE',
    intro: 'Na podstawie art. 217 § 1 Kodeksu karnego wykonawczego wnoszę o wydanie zarządzenia o zgodzie na widzenie z tymczasowo aresztowanym.',
    sections: [
      { field: f('aresztowany', 'Tymczasowo aresztowany', 'Imię, nazwisko, data urodzenia, areszt śledczy.'), heading: 'Tymczasowo aresztowany' },
      { field: f('relacja', 'Relacja z aresztowanym', 'Np. małżonek, rodzic, dziecko.', 'text') }
    ],
    requests: ['wydanie zarządzenia o zgodzie na widzenie'],
    note: 'organ może odmówić zgody; zapytaj obrońcę o tryb kontroli takiej decyzji.',
    addedIn: BATCH
  }),
  // ——— Wykroczenia ———
  buildTemplate({
    id: 'karne-uchylenie-mandatu',
    category: 'Karne',
    title: 'Wniosek o uchylenie prawomocnego mandatu karnego',
    description:
      'Gdy grzywnę nałożono za czyn, który nie jest wykroczeniem, na osobę poniżej 17 lat albo z naruszeniem art. 96 KPKW (art. 101 KPKW). To nie jest odwołanie od każdego mandatu.',
    sourceUrl: KPKW,
    sourceLabel: KPKW_LABEL,
    legalBasis: [kpkw('101'), kpkw('96')],
    authority: 'Sąd właściwy do rozpoznania sprawy w miejscu nałożenia grzywny — sprawdź aktualny przepis',
    deadline: 'Nie później niż w terminie 7 dni od uprawomocnienia się mandatu (art. 101 § 1 KPKW).',
    risk: 'high',
    attachments: ['Kopia mandatu', 'Dowody, że czyn nie był wykroczeniem lub że naruszono art. 96 KPKW'],
    checklist: [
      'To nie jest „odwołanie od mandatu”: art. 101 KPKW obejmuje tylko przesłanki wymienione w przepisie.',
      'Mandat przyjęty staje się prawomocny — policz 7 dni od uprawomocnienia.',
      'Wskaż konkretną przesłankę z art. 101 § 1 lub § 1a KPKW.',
      'Jeżeli mandatu jeszcze nie przyjąłeś — właściwa jest odmowa jego przyjęcia (art. 99 KPKW), nie ten wniosek.'
    ],
    heading: 'WNIOSEK O UCHYLENIE PRAWOMOCNEGO MANDATU KARNEGO',
    intro: 'Na podstawie art. 101 § 1 Kodeksu postępowania w sprawach o wykroczenia wnoszę o uchylenie prawomocnego mandatu karnego.',
    sections: [
      { field: f('mandat', 'Mandat', 'Seria, numer, data, organ, kwota.'), heading: 'Mandat karny' },
      { field: f('przeslanka', 'Przesłanka uchylenia', 'Wybierz przesłankę.', 'select', true, [
        'czyn nie jest wykroczeniem',
        'sprawca nie ukończył 17 lat',
        'sprawca nie popełnia wykroczenia (art. 15–17 KW)',
        'naruszenie zakazów z art. 96 § 2 KPKW',
        'grzywna wyższa niż dopuszczalna (art. 96 § 1–1b KPKW)'
      ]) },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Fakty i dowody dla wybranej przesłanki.'), heading: 'Uzasadnienie' }
    ],
    requests: ['uchylenie prawomocnego mandatu karnego'],
    note: 'nie mieszaj tej instytucji z odmową przyjęcia mandatu (art. 99 KPKW) ani ze sprzeciwem od wyroku nakazowego. ' + LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-apelacja-wykroczenia',
    category: 'Karne',
    title: 'Apelacja od wyroku w sprawie o wykroczenie (szkielet)',
    description: 'Apelacja od wyroku sądu pierwszej instancji w sprawie o wykroczenie (art. 103, 105 KPKW).',
    sourceUrl: KPKW,
    sourceLabel: KPKW_LABEL,
    legalBasis: [kpkw('103'), kpkw('105'), kpkw('82')],
    authority: 'Sąd okręgowy, za pośrednictwem sądu, który wydał wyrok — sprawdź pouczenie',
    deadline: '7 dni od daty otrzymania wyroku wraz z uzasadnieniem, chyba że ustawa stanowi inaczej (art. 105 § 1 KPKW).',
    risk: 'high',
    attachments: ['Kopia wyroku z uzasadnieniem', 'Dowód doręczenia'],
    checklist: [
      'Sprawdź, czy złożono wniosek o uzasadnienie wyroku (art. 82 § 1 KPKW odsyła do art. 422 KPK).',
      'Policz 7 dni od otrzymania wyroku z uzasadnieniem — termin krótszy niż w sprawach karnych.',
      'Wskaż zakres zaskarżenia i zarzuty.',
      'Apelację wnosi się na piśmie.'
    ],
    heading: 'APELACJA',
    intro: 'Na podstawie art. 103 § 2 i art. 105 § 1 Kodeksu postępowania w sprawach o wykroczenia wnoszę apelację od wyroku wskazanego poniżej.',
    sections: [
      { field: f('wyrok', 'Zaskarżony wyrok', 'Sąd, data, sygnatura, rozstrzygnięcie.'), heading: 'Zaskarżony wyrok' },
      { field: f('zakres', 'Zakres zaskarżenia', 'Całość albo część.', 'text'), heading: 'Zakres zaskarżenia' },
      { field: f('zarzuty', 'Zarzuty i uzasadnienie', 'Dlaczego wyrok jest błędny.'), heading: 'Zarzuty i uzasadnienie' }
    ],
    requests: ['zmianę wyroku przez uniewinnienie albo uchylenie wyroku i przekazanie sprawy do ponownego rozpoznania'],
    note: LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'karne-umorzenie-przedawnienie-wykroczenia',
    category: 'Karne',
    title: 'Wniosek o umorzenie postępowania w sprawie o wykroczenie z powodu przedawnienia',
    description: 'Karalność wykroczenia ustaje po upływie terminów z art. 45 § 1 KW; postępowanie umarza się (art. 5 § 1 KPKW).',
    sourceUrl: KPKW,
    sourceLabel: KPKW_LABEL,
    legalBasis: [kw('45'), kpkw('5')],
    authority: 'Sąd albo organ prowadzący postępowanie w sprawie o wykroczenie',
    deadline: 'Brak terminu na wniosek; przedawnienie liczy się według art. 45 § 1 KW (rok od czynu; 2 lata od końca tego okresu, gdy wszczęto postępowanie).',
    risk: 'elevated',
    attachments: ['Dokument z datą czynu (np. wezwanie, notatka)'],
    checklist: [
      'Ustal datę czynu i datę wszczęcia postępowania.',
      'Policz terminy z art. 45 § 1 KW.',
      'Wskaż przesłankę z art. 5 § 1 KPKW.',
      'Nie składaj wyjaśnień merytorycznych bez potrzeby — zapytaj prawnika.'
    ],
    heading: 'WNIOSEK O UMORZENIE POSTĘPOWANIA',
    intro: 'Na podstawie art. 5 § 1 Kodeksu postępowania w sprawach o wykroczenia w zw. z art. 45 § 1 Kodeksu wykroczeń wnoszę o umorzenie postępowania.',
    sections: [
      { field: f('dataCzynu', 'Data zarzucanego czynu', 'Data z wezwania lub wniosku o ukaranie.', 'date') },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Daty czynności i wyliczenie upływu terminu.'), heading: 'Uzasadnienie' }
    ],
    requests: ['umorzenie postępowania z powodu ustania karalności wykroczenia'],
    note: 'organ sam ocenia bieg terminu; sprawdź, czy nie wystąpiły okoliczności wpływające na jego bieg.',
    addedIn: BATCH
  })
];
