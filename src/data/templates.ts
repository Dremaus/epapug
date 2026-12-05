import type { LetterTemplate } from '../lib/types';
import { CRIMINAL_TEMPLATES } from './templates/criminal';
import { ADMINISTRATIVE_TEMPLATES } from './templates/administrative';
import { BUSINESS_TEMPLATES } from './templates/business';
import { LABOR_TEMPLATES } from './templates/labor';
import { CRIMINAL_TEMPLATES_S3 } from './templates/criminal-s3';
import { FAMILY_CIVIL_TEMPLATES } from './templates/family-civil';

function v(values: Record<string, string>, key: string, label: string): string {
  const value = values[key]?.trim();
  return value || `[uzupełnij: ${label}]`;
}

const COMMON = (values: Record<string, string>) => `${v(values, 'miejscowosc', 'miejscowość')}, ${v(values, 'data', 'data')}

${v(values, 'imieNazwisko', 'imię i nazwisko / nazwa')}
${v(values, 'adres', 'adres')}
${values.telefon ? `tel. ${values.telefon}` : ''}
${values.email ? `e-mail: ${values.email}` : ''}`;

const SIGN = (values: Record<string, string>) => `

${v(values, 'miejscowosc', 'miejscowość')}, ${v(values, 'data', 'data')}


${v(values, 'podpis', 'podpis')}`;

const BASE_TEMPLATES: LetterTemplate[] = [
  {
    id: 'odwolanie-decyzja',
    category: 'Administracja',
    title: 'Odwołanie od decyzji administracyjnej',
    description: 'Pismo odwoławcze od decyzji organu pierwszej instancji. Wzór redakcyjny oparty na art. 127–129 KPA.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1960/168/text.pdf?type=T',
    sourceLabel: 'Kodeks postępowania administracyjnego — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy (Dz.U. — akt prawny nieobjęty prawem autorskim).',
    legalBasis: [
      { actSlug: 'kpa', actShort: 'KPA', article: '127' },
      { actSlug: 'kpa', actShort: 'KPA', article: '128' },
      { actSlug: 'kpa', actShort: 'KPA', article: '129' }
    ],
    authority: 'Organ wyższego stopnia, za pośrednictwem organu pierwszej instancji',
    deadline: '14 dni od doręczenia decyzji',
    risk: 'elevated',
    attachments: ['Kopia decyzji', 'Dowód doręczenia decyzji', 'Dokumenty potwierdzające zarzuty'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa strony', hint: 'Dane strony odwołującej się.', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: 'Adres do korespondencji.', type: 'text', required: true },
      { id: 'telefon', label: 'Telefon', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'email', label: 'E-mail', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'organ', label: 'Organ, który wydał decyzję', hint: 'Nazwa i adres organu pierwszej instancji.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura decyzji', hint: 'Numer widoczny na decyzji.', type: 'text', required: true },
      { id: 'dataDecyzji', label: 'Data decyzji', hint: 'Data wydania decyzji.', type: 'date', required: true },
      { id: 'dataDoreczenia', label: 'Data doręczenia decyzji', hint: 'Od tej daty liczy się 14 dni.', type: 'date', required: true },
      { id: 'zarzuty', label: 'Zarzuty i uzasadnienie', hint: 'Wskaż, które ustalenia lub przepisy są błędne. Nie kopiuj całej decyzji.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: 'Miejscowość złożenia pisma.', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: 'Data złożenia lub wysłania.', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: 'Wpisz imię i nazwisko; dokument podpisujesz osobiście.', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ, który wydał decyzję')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura decyzji')}

ODWOŁANIE OD DECYZJI

Na podstawie art. 127 § 1 Kodeksu postępowania administracyjnego wnoszę odwołanie od decyzji z dnia ${v(values, 'dataDecyzji', 'data decyzji')}, sygn. ${v(values, 'sygnatura', 'sygnatura decyzji')}, doręczonej mi w dniu ${v(values, 'dataDoreczenia', 'data doręczenia')}.

Zaskarżam decyzję w całości.

Zarzuty:
${v(values, 'zarzuty', 'zarzuty i uzasadnienie')}

Wnoszę o uchylenie decyzji i przekazanie sprawy do ponownego rozpatrzenia albo o zmianę decyzji zgodnie z żądaniem przedstawionym w uzasadnieniu.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Pouczenie: odwołanie wnosi się w terminie 14 dni od dnia doręczenia decyzji stronie. Odwołanie wnosi się do organu wyższego stopnia za pośrednictwem organu, który wydał decyzję.${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy decyzja zawiera prawidłowe pouczenie o odwołaniu.',
      'Zweryfikuj, czy 14-dniowy termin nie upłynął.',
      'Wskaż konkretne zarzuty, a nie ogólne niezadowolenie.',
      'Dołącz kopię decyzji i dowód doręczenia.',
      'Zachowaj potwierdzenie złożenia lub nadania pisma.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'zazalenie-postanowienie',
    category: 'Administracja',
    title: 'Zażalenie na postanowienie',
    description: 'Wzór zażalenia na postanowienie wydane w postępowaniu administracyjnym. Sprawdź, czy przepis przewiduje zażalenie.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1960/168/text.pdf?type=T',
    sourceLabel: 'Kodeks postępowania administracyjnego — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'kpa', actShort: 'KPA', article: '141' },
      { actSlug: 'kpa', actShort: 'KPA', article: '142' }
    ],
    authority: 'Organ wskazany w pouczeniu / organ, który wydał postanowienie',
    deadline: '7 dni od doręczenia, jeżeli przepis nie stanowi inaczej',
    risk: 'elevated',
    attachments: ['Kopia postanowienia', 'Dowód doręczenia', 'Dokumenty potwierdzające zarzuty'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa', hint: 'Strona postępowania.', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: 'Adres do korespondencji.', type: 'text', required: true },
      { id: 'organ', label: 'Organ', hint: 'Organ, który wydał postanowienie, i adres.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura postanowienia', hint: 'Numer sprawy.', type: 'text', required: true },
      { id: 'dataPostanowienia', label: 'Data postanowienia', hint: 'Data wydania.', type: 'date', required: true },
      { id: 'dataDoreczenia', label: 'Data doręczenia', hint: 'Od tej daty liczy się 7 dni.', type: 'date', required: true },
      { id: 'zarzuty', label: 'Uzasadnienie zażalenia', hint: 'Wskaż, dlaczego postanowienie jest błędne.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: 'Podpisujesz osobiście.', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura')}

ZAŻALENIE NA POSTANOWIENIE

Na podstawie art. 141 Kodeksu postępowania administracyjnego wnoszę zażalenie na postanowienie z dnia ${v(values, 'dataPostanowienia', 'data postanowienia')}, sygn. ${v(values, 'sygnatura', 'sygnatura')}, doręczone w dniu ${v(values, 'dataDoreczenia', 'data doręczenia')}.

Zaskarżam postanowienie w całości.

Uzasadnienie:
${v(values, 'zarzuty', 'uzasadnienie zażalenia')}

Wnoszę o uchylenie albo zmianę postanowienia.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: nie każde postanowienie jest zaskarżalne. Sprawdź pouczenie i przepis szczególny.${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy postanowienie zawiera pouczenie o zażaleniu.',
      'Zweryfikuj 7-dniowy termin.',
      'Wskaż konkretne naruszenia.',
      'Zachowaj dowód złożenia.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'przywrocenie-terminu',
    category: 'Administracja',
    title: 'Wniosek o przywrócenie terminu',
    description: 'Wniosek składany wraz z czynnością, której termin uchybiono. Wymaga uprawdopodobnienia braku winy.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1960/168/text.pdf?type=T',
    sourceLabel: 'Kodeks postępowania administracyjnego — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'kpa', actShort: 'KPA', article: '58' },
      { actSlug: 'kpa', actShort: 'KPA', article: '59' }
    ],
    authority: 'Organ, przed którym należało dokonać czynności',
    deadline: '7 dni od ustania przyczyny uchybienia terminu',
    risk: 'elevated',
    attachments: ['Dowody przyczyny uchybienia', 'Pismo, którego termin uchybiono'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ', hint: 'Organ prowadzący sprawę.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura sprawy', hint: '', type: 'text', required: true },
      { id: 'przyczyna', label: 'Przyczyna uchybienia', hint: 'Opisz konkretne okoliczności i dowody.', type: 'textarea', required: true },
      { id: 'czynnosc', label: 'Czynność do wykonania', hint: 'Jakie pismo składane wraz z wnioskiem?', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura sprawy')}

WNIOSEK O PRZYWRÓCENIE TERMINU

Na podstawie art. 58 § 1 Kodeksu postępowania administracyjnego wnoszę o przywrócenie terminu do dokonania czynności: ${v(values, 'czynnosc', 'czynność do wykonania')}.

Uchybienie terminu nastąpiło bez mojej winy. Przyczyna uchybienia:
${v(values, 'przyczyna', 'przyczyna uchybienia')}

Wnoszę o przywrócenie terminu i przyjęcie czynności opisanej powyżej.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: wniosek składa się w terminie 7 dni od ustania przyczyny uchybienia, razem z czynnością, której termin uchybiono.${SIGN(values)}`,
    checklist: [
      'Opisz konkretną przyczynę, nie ogólne „przeoczenie”.',
      'Dołącz dowody (np. zwolnienie lekarskie, awaria).',
      'Złóż wniosek razem z właściwym pismem.',
      'Zachowaj dowód złożenia.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'ponaglenie',
    category: 'Administracja',
    title: 'Ponaglenie organu',
    description: 'Pismo do organu wyższego stopnia w razie bezczynności organu prowadzącego sprawę.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1960/168/text.pdf?type=T',
    sourceLabel: 'Kodeks postępowania administracyjnego — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'kpa', actShort: 'KPA', article: '35' },
      { actSlug: 'kpa', actShort: 'KPA', article: '37' }
    ],
    authority: 'Organ wyższego stopnia',
    deadline: 'Po upływie terminu załatwienia sprawy (co do zasady miesiąc lub dwa miesiące)',
    risk: 'standard',
    attachments: ['Kopia wniosku wszczynającego sprawę', 'Korespondencja z organem', 'Potwierdzenia nadania'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ, do którego kierujesz ponaglenie', hint: 'Organ wyższego stopnia i adres.', type: 'textarea', required: true },
      { id: 'organPierwszej', label: 'Organ prowadzący sprawę', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura sprawy', hint: '', type: 'text', required: true },
      { id: 'dataWniosku', label: 'Data wniosku wszczynającego sprawę', hint: '', type: 'date', required: true },
      { id: 'przebieg', label: 'Przebieg sprawy', hint: 'Krótko opisz pisma i brak rozstrzygnięcia.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ wyższego stopnia')}

PONAGLENIE

Na podstawie art. 37 Kodeksu postępowania administracyjnego wnoszę ponaglenie na bezczynność ${v(values, 'organPierwszej', 'organ prowadzący sprawę')} w sprawie o sygn. ${v(values, 'sygnatura', 'sygnatura sprawy')}.

Sprawa została wszczęta wnioskiem z dnia ${v(values, 'dataWniosku', 'data wniosku')}. Przebieg:
${v(values, 'przebieg', 'przebieg sprawy')}

Organ nie załatwił sprawy w terminie określonym w art. 35 KPA. Wnoszę o podjęcie działań zmierzających do zakończenia sprawy.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy termin załatwienia sprawy już upłynął.',
      'Dołącz kopię wniosku i korespondencji.',
      'Wyślij ponaglenie do organu wyższego stopnia.',
      'Rozważ skargę do WSA, jeśli bezczynność trwa.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'wniosek-informacja-publiczna',
    category: 'Administracja',
    title: 'Wniosek o udostępnienie informacji publicznej',
    description: 'Wniosek do urzędu lub instytucji publicznej. Nie wymaga uzasadnienia celu.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/2001/1198/text.pdf?type=T',
    sourceLabel: 'Ustawa o dostępie do informacji publicznej — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'dostep-do-informacji-publicznej', actShort: 'Ustawa o dostępie do informacji publicznej', article: '2' },
      { actSlug: 'dostep-do-informacji-publicznej', actShort: 'Ustawa o dostępie do informacji publicznej', article: '10' }
    ],
    authority: 'Organ administracji lub podmiot obowiązany',
    deadline: '14 dni od złożenia wniosku',
    risk: 'standard',
    attachments: ['Ewentualne pełnomocnictwo'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ / instytucja', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'informacja', label: 'Opis informacji', hint: 'Im precyzyjniej, tym lepiej. Wskaż zakres i formę.', type: 'textarea', required: true },
      { id: 'forma', label: 'Forma udostępnienia', hint: 'np. kopia, plik PDF, wgląd.', type: 'text', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ / instytucja')}

WNIOSEK O UDOSTĘPNIENIE INFORMACJI PUBLICZNEJ

Na podstawie art. 2 ust. 1 i art. 10 ustawy o dostępie do informacji publicznej wnoszę o udostępnienie informacji publicznej:

${v(values, 'informacja', 'opis informacji')}

Wnoszę o udostępnienie w formie: ${v(values, 'forma', 'forma udostępnienia')}.

Nie wskazuję celu uzyskania informacji, ponieważ ustawa go nie wymaga.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}${SIGN(values)}`,
    checklist: [
      'Opisz informację precyzyjnie.',
      'Wskaż oczekiwaną formę udostępnienia.',
      'Nie musisz uzasadniać celu.',
      'Zachowaj potwierdzenie złożenia.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'wniosek-zaswiadczenie',
    category: 'Administracja',
    title: 'Wniosek o wydanie zaświadczenia',
    description: 'Wniosek w trybie art. 217 KPA. Sprawdź, czy sprawa nie ma odrębnej procedury.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1960/168/text.pdf?type=T',
    sourceLabel: 'Kodeks postępowania administracyjnego — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [{ actSlug: 'kpa', actShort: 'KPA', article: '217' }],
    authority: 'Organ administracji publicznej właściwy w sprawie',
    deadline: '7 dni od złożenia wniosku, chyba że przepis stanowi inaczej',
    risk: 'standard',
    attachments: ['Dowód uiszczenia opłaty, jeśli wymagana', 'Dokumenty potwierdzające okoliczności'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'zaswiadczenie', label: 'Jakie zaświadczenie', hint: 'Opisz dokładnie treść i cel.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ')}

WNIOSEK O WYDANIE ZAŚWIADCZENIA

Na podstawie art. 217 § 1 Kodeksu postępowania administracyjnego wnoszę o wydanie zaświadczenia:

${v(values, 'zaswiadczenie', 'jakie zaświadczenie')}

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy zaświadczenie nie jest wydawane w innym trybie.',
      'Ustal, czy wymagana jest opłata skarbowa.',
      'Opisz dokładnie oczekiwaną treść zaświadczenia.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'reklamacja-konsumencka',
    category: 'Konsument',
    title: 'Reklamacja konsumencka',
    description: 'Pismo reklamacyjne do sprzedawcy. Wskaż wadę, żądanie i dowody. Podstawa: rękojmia / ustawa o prawach konsumenta.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/2014/827/text.pdf?type=T',
    sourceLabel: 'Ustawa o prawach konsumenta — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy i Kodeksu cywilnego.',
    legalBasis: [
      { actSlug: 'kc', actShort: 'Kodeks cywilny', article: '556' },
      { actSlug: 'kc', actShort: 'Kodeks cywilny', article: '560' },
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '43a' }
    ],
    authority: 'Sprzedawca / usługodawca',
    deadline: 'Zależy od podstawy prawnej — sprawdź aktualny tekst ustawy i Kodeksu cywilnego',
    risk: 'elevated',
    attachments: ['Dowód zakupu', 'Zdjęcia wady', 'Korespondencja ze sprzedawcą'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'sprzedawca', label: 'Sprzedawca', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'towar', label: 'Towar / usługa', hint: 'Nazwa i data zakupu.', type: 'text', required: true },
      { id: 'cena', label: 'Cena', hint: 'Kwota zakupu.', type: 'text', required: true },
      { id: 'wada', label: 'Opis wady', hint: 'Kiedy się ujawniła i na czym polega.', type: 'textarea', required: true },
      { id: 'zadanie', label: 'Żądanie', hint: 'np. naprawa, wymiana, obniżenie ceny, odstąpienie.', type: 'text', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'sprzedawca', 'sprzedawca')}

REKLAMACJA

Reklamuję towar/usługę: ${v(values, 'towar', 'towar / usługa')}, zakupioną za ${v(values, 'cena', 'cena')}.

Wada:
${v(values, 'wada', 'opis wady')}

Żądanie: ${v(values, 'zadanie', 'żądanie')}.

Podstawa prawna: przepisy o rękojmi za wady (art. 556 i nast. Kodeksu cywilnego) oraz ustawa o prawach konsumenta, w zakresie objętym moim statusem konsumenta. Wskazuję, że reklamacja dotyczy wady istniejącej w chwili sprzedaży lub ujawnionej w okresie objętym odpowiedzialnością sprzedawcy.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Proszę o pisemną odpowiedź na reklamację.${SIGN(values)}`,
    checklist: [
      'Ustal, czy występujesz jako konsument.',
      'Wskaż konkretne żądanie i jego podstawę.',
      'Dołącz dowód zakupu i zdjęcia wady.',
      'Zachowaj kopię pisma i dowód nadania.',
      'Nie mieszaj rękojmi z gwarancją.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'odstapienie-umowy',
    category: 'Konsument',
    title: 'Odstąpienie od umowy zawartej na odległość',
    description: 'Oświadczenie o odstąpieniu od umowy. Sprawdź wyłączenia z art. 38 ustawy o prawach konsumenta.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/2014/827/text.pdf?type=T',
    sourceLabel: 'Ustawa o prawach konsumenta — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '27' },
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '28' },
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '38' }
    ],
    authority: 'Sprzedawca / usługodawca',
    deadline: '14 dni od zawarcia umowy lub dostarczenia towaru — zależnie od umowy',
    risk: 'elevated',
    attachments: ['Kopia umowy / potwierdzenie zamówienia', 'Dowód zapłaty'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'sprzedawca', label: 'Sprzedawca', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'umowa', label: 'Umowa / zamówienie', hint: 'Numer i data.', type: 'text', required: true },
      { id: 'dataUmowy', label: 'Data zawarcia umowy', hint: '', type: 'date', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'sprzedawca', 'sprzedawca')}

OŚWIADCZENIE O ODSTĄPIENIU OD UMOWY

Na podstawie art. 27 ustawy o prawach konsumenta odstępuję od umowy: ${v(values, 'umowa', 'umowa / zamówienie')}, zawartej w dniu ${v(values, 'dataUmowy', 'data zawarcia umowy')}.

Oświadczenie składam w terminie 14 dni od zdarzenia wskazanego w ustawie. Nie podaję przyczyny odstąpienia.

Proszę o potwierdzenie przyjęcia oświadczenia oraz o zwrot płatności zgodnie z ustawą. Towar zwrócę w wymaganym terminie, o ile umowa podlega odstąpieniu.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: sprawdź, czy umowa nie należy do wyłączeń z art. 38 ustawy.${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy umowa podlega odstąpieniu (art. 38).',
      'Wyślij oświadczenie przed upływem 14 dni.',
      'Zachowaj dowód wysłania.',
      'Zwróć towar zgodnie z ustawą.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'wypowiedzenie-praca',
    category: 'Praca',
    title: 'Wypowiedzenie umowy o pracę przez pracownika',
    description: 'Oświadczenie pracownika o rozwiązaniu umowy za wypowiedzeniem. Sprawdź okres wypowiedzenia.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1974/141/text.pdf?type=T',
    sourceLabel: 'Kodeks pracy — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '30' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '36' }
    ],
    authority: 'Pracodawca',
    deadline: 'Okres wypowiedzenia zależy od stażu i rodzaju umowy (art. 36 KP)',
    risk: 'high',
    attachments: ['Kopia umowy o pracę', 'Ewentualne zaświadczenie o zatrudnieniu'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'pracodawca', label: 'Pracodawca', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'stanowisko', label: 'Stanowisko', hint: '', type: 'text', required: true },
      { id: 'dataZawarcia', label: 'Data zawarcia umowy', hint: '', type: 'date', required: true },
      { id: 'okres', label: 'Okres wypowiedzenia', hint: 'np. 2 tygodnie, 1 miesiąc, 3 miesiące.', type: 'text', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'pracodawca', 'pracodawca')}

WYPOWIEDZENIE UMOWY O PRACĘ

Na podstawie art. 30 § 1 pkt 2 Kodeksu pracy wypowiadam umowę o pracę zawartą w dniu ${v(values, 'dataZawarcia', 'data zawarcia umowy')} na stanowisku ${v(values, 'stanowisko', 'stanowisko')}.

Okres wypowiedzenia: ${v(values, 'okres', 'okres wypowiedzenia')}, zgodnie z art. 36 Kodeksu pracy.

Proszę o wydanie świadectwa pracy i rozliczenie należności w terminie wynikającym z przepisów.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: sprawdź, czy umowa lub przepisy szczególne nie przewidują innego okresu wypowiedzenia.${SIGN(values)}`,
    checklist: [
      'Sprawdź rodzaj umowy i staż pracy.',
      'Ustal prawidłowy okres wypowiedzenia.',
      'Złóż oświadczenie na piśmie.',
      'Zachowaj kopię i dowód doręczenia.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'wypowiedzenie-najmu',
    category: 'Najem',
    title: 'Wypowiedzenie umowy najmu',
    description: 'Pismo wypowiadające najem. Sprawdź umowę i termin ustawowy.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1964/93/text.pdf?type=T',
    sourceLabel: 'Kodeks cywilny — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [{ actSlug: 'kc', actShort: 'Kodeks cywilny', article: '673' }],
    authority: 'Wynajmujący / najemca',
    deadline: 'Termin z umowy lub ustawowy — sprawdź art. 673 KC',
    risk: 'elevated',
    attachments: ['Kopia umowy najmu', 'Protokół zdania lokalu'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'drugaStrona', label: 'Druga strona umowy', hint: 'Wynajmujący lub najemca — nazwa i adres.', type: 'textarea', required: true },
      { id: 'lokal', label: 'Przedmiot najmu', hint: 'Adres lokalu / opis rzeczy.', type: 'text', required: true },
      { id: 'dataUmowy', label: 'Data umowy najmu', hint: '', type: 'date', required: true },
      { id: 'termin', label: 'Termin wypowiedzenia', hint: 'Wskaż datę zakończenia najmu.', type: 'text', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'drugaStrona', 'druga strona umowy')}

WYPOWIEDZENIE UMOWY NAJMU

Na podstawie art. 673 Kodeksu cywilnego wypowiadam umowę najmu z dnia ${v(values, 'dataUmowy', 'data umowy najmu')} dotyczącą: ${v(values, 'lokal', 'przedmiot najmu')}.

Wypowiedzenie ma skutek na koniec okresu wypowiedzenia: ${v(values, 'termin', 'termin wypowiedzenia')}.

Proszę o potwierdzenie przyjęcia wypowiedzenia i ustalenie terminu zdania przedmiotu najmu.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}${SIGN(values)}`,
    checklist: [
      'Sprawdź termin wypowiedzenia w umowie.',
      'Sprawdź, czy umowa wymaga formy szczególnej.',
      'Doręcz pismo drugiej stronie i zachowaj dowód.',
      'Ustal protokół zdania lokalu.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'wniosek-rodo',
    category: 'RODO',
    title: 'Wniosek o dostęp do danych osobowych',
    description: 'Wniosek na podstawie art. 15 RODO. RODO nie jest w korpusie tekstowym — źródło zewnętrzne EUR-Lex.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
    sourceLabel: 'RODO — EUR-Lex (tekst rozporządzenia)',
    license: 'Treść redakcyjna ePapug; podstawa: RODO (EUR-Lex).',
    legalBasis: [
      { actSlug: '', actShort: 'RODO', article: '15', sourceUrl: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
      { actSlug: '', actShort: 'RODO', article: '12', sourceUrl: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' }
    ],
    authority: 'Administrator danych osobowych',
    deadline: 'Co do zasady miesiąc, z możliwością przedłużenia o dwa miesiące',
    risk: 'standard',
    attachments: ['Dokument potwierdzający tożsamość, jeśli administrator go zażąda'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'administrator', label: 'Administrator', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'zakres', label: 'Zakres danych', hint: 'Jakich danych dotyczy wniosek?', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'administrator', 'administrator')}

WNIOSEK O DOSTĘP DO DANYCH OSOBOWYCH

Na podstawie art. 15 rozporządzenia Parlamentu Europejskiego i Rady (UE) 2016/679 (RODO) wnoszę o:

1) potwierdzenie, czy administrator przetwarza moje dane osobowe;
2) udostępnienie kopii danych podlegających przetwarzaniu;
3) wskazanie celów, kategorii danych, odbiorców, okresu przechowywania i źródła danych — w zakresie przewidzianym w art. 15 RODO.

Zakres danych: ${v(values, 'zakres', 'zakres danych')}.

Proszę o odpowiedź w terminie określonym w art. 12 ust. 3 RODO.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}${SIGN(values)}`,
    checklist: [
      'Wskaż administratora i zakres danych.',
      'Nie podawaj zbędnych danych wrażliwych.',
      'Zachowaj dowód wysłania.',
      'Brak odpowiedzi — rozważ skargę do UODO.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'wniosek-interpretacja',
    category: 'Podatki',
    title: 'Wniosek o interpretację indywidualną',
    description: 'Wniosek do Dyrektora KIS. Wymaga precyzyjnego stanu faktycznego i własnego stanowiska.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1997/926/text.pdf?type=T',
    sourceLabel: 'Ordynacja podatkowa — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [
      { actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '14b' },
      { actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '14d' }
    ],
    authority: 'Dyrektor Krajowej Informacji Skarbowej',
    deadline: 'Organ wydaje interpretację w terminie 3 miesięcy, z możliwością przedłużenia',
    risk: 'elevated',
    attachments: ['Opis stanu faktycznego', 'Dokumenty źródłowe', 'Dowód opłaty'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'stanFaktyczny', label: 'Stan faktyczny', hint: 'Pełny, konkretny opis bez ocen.', type: 'textarea', required: true },
      { id: 'pytanie', label: 'Pytanie', hint: 'Jedno, precyzyjne pytanie podatkowe.', type: 'textarea', required: true },
      { id: 'stanowisko', label: 'Własne stanowisko', hint: 'Wskaż przepis i uzasadnienie.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

Dyrektor Krajowej Informacji Skarbowej

WNIOSEK O WYDANIE INTERPRETACJI INDYWIDUALNEJ

Na podstawie art. 14b Ordynacji podatkowej wnoszę o wydanie interpretacji indywidualnej.

Stan faktyczny:
${v(values, 'stanFaktyczny', 'stan faktyczny')}

Pytanie:
${v(values, 'pytanie', 'pytanie')}

Własne stanowisko:
${v(values, 'stanowisko', 'własne stanowisko')}

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: sprawdź aktualną opłatę i sposób złożenia wniosku.${SIGN(values)}`,
    checklist: [
      'Opisz stan faktyczny wyczerpująco.',
      'Zadaj jedno pytanie.',
      'Wskaż własne stanowisko i przepis.',
      'Sprawdź opłatę i formę złożenia.',
      'Skonsultuj się z doradcą podatkowym — to sprawa wymagająca weryfikacji.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  }
];

/**
 * Podpowiedzi dla typowych pól. Wcześniejsze partie miały puste `hint` przy polach wymaganych;
 * uzupełniamy je jednym mechanizmem zamiast ręcznie w 60 miejscach. Pole z własną podpowiedzią jej nie traci.
 */
const DEFAULT_HINTS: Record<string, string> = {
  imieNazwisko: 'Imię i nazwisko albo nazwa podmiotu, który składa pismo.',
  adres: 'Adres do korespondencji; na ten adres organ doręczy odpowiedź.',
  miejscowosc: 'Miejscowość, w której podpisujesz pismo.',
  data: 'Data podpisania lub nadania pisma.',
  podpis: 'Wpisz imię i nazwisko; dokument podpisujesz osobiście.',
  telefon: 'Opcjonalnie — ułatwia kontakt.',
  email: 'Opcjonalnie — ułatwia kontakt.',
  organ: 'Pełna nazwa i adres organu lub sądu — sprawdź w pouczeniu.',
  sygnatura: 'Sygnatura lub numer sprawy z pisma, które otrzymałeś.',
  pracodawca: 'Pełna nazwa i adres pracodawcy z umowy o pracę.',
  stanowisko: 'Stanowisko zgodnie z umową o pracę albo własne stanowisko w sprawie.',
  administrator: 'Nazwa i adres administratora danych — sprawdź w klauzuli informacyjnej.',
  nip: 'Numer NIP, jeżeli go masz.',
  pesel: 'Podaj tylko, jeżeli organ wymaga PESEL do identyfikacji.',
  uzasadnienie: 'Fakty i okoliczności, które uzasadniają żądanie. Bez ocen.',
  zadanie: 'Czego dokładnie żądasz od organu lub adresata.'
};

function withHints(t: LetterTemplate): LetterTemplate {
  if (t.fields.every((f) => f.hint.trim())) return t;
  return {
    ...t,
    fields: t.fields.map((f) =>
      f.hint.trim() ? f : { ...f, hint: DEFAULT_HINTS[f.id] ?? `Uzupełnij: ${f.label.toLowerCase()}. Wpisz fakty, bez ocen prawnych.` }
    )
  };
}

export const TEMPLATES: LetterTemplate[] = [
  ...BASE_TEMPLATES,
  ...CRIMINAL_TEMPLATES,
  ...CRIMINAL_TEMPLATES_S3,
  ...FAMILY_CIVIL_TEMPLATES,
  ...ADMINISTRATIVE_TEMPLATES,
  ...BUSINESS_TEMPLATES,
  ...LABOR_TEMPLATES
].map(withHints);

export const TEMPLATE_CATEGORIES = [...new Set(TEMPLATES.map((t) => t.category))].sort();
