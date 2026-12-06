import type { LetterTemplate } from '../../lib/types';
import { NSA_III_OSK_2195_22 } from '../case-anchors';
import { v, COMMON, SIGN } from '../template-helpers';

const KPA_URL = 'https://api.sejm.gov.pl/eli/acts/DU/2025/1691/text.pdf?type=T';
const PPSA_URL = 'https://api.sejm.gov.pl/eli/acts/DU/2026/143/text.pdf?type=T';
const INFO_URL = 'https://api.sejm.gov.pl/eli/acts/DU/2022/902/text.pdf?type=T';

const KPA_LABEL = 'Kodeks postępowania administracyjnego — tekst jednolity (ISAP, Dz.U. 2025 poz. 1691)';
const PPSA_LABEL = 'Prawo o postępowaniu przed sądami administracyjnymi — tekst jednolity (ISAP, Dz.U. 2026 poz. 143)';
const INFO_LABEL = 'Ustawa o dostępie do informacji publicznej — tekst jednolity (ISAP, Dz.U. 2022 poz. 902)';

const LICENSE = 'Treść redakcyjna ePapug; podstawą jest tekst ustawy (akt prawny nieobjęty prawem autorskim).';

/**
 * Wzory redakcyjne z zakresu postępowania administracyjnego.
 * Każdy citation wskazuje akt i artykuł obecny w korpusie ePapug.
 * Wzory nie są pismami gotowymi do automatycznego wysłania — wymagają uzupełnienia i weryfikacji.
 */
export const ADMINISTRATIVE_TEMPLATES: LetterTemplate[] = [
  {
    id: 'adm-odwolanie-od-decyzji',
    category: 'Administracja',
    title: 'Odwołanie od decyzji administracyjnej',
    description:
      'Odwołanie od decyzji organu pierwszej instancji. Wzór obejmuje oznaczenie decyzji, zarzuty i żądanie; nie zastępuje analizy, czy odwołanie jest dopuszczalne.',
    sourceType: 'editorial_derived',
    sourceUrl: KPA_URL,
    sourceLabel: KPA_LABEL,
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpa', actShort: 'KPA', article: '127' },
      { actSlug: 'kpa', actShort: 'KPA', article: '128' },
      { actSlug: 'kpa', actShort: 'KPA', article: '129' },
      { actSlug: 'kpa', actShort: 'KPA', article: '130' }
    ],
    authority: 'Organ wyższego stopnia, za pośrednictwem organu, który wydał decyzję (art. 127 § 2 i art. 129 § 1 KPA)',
    deadline:
      '14 dni od doręczenia decyzji stronie, a gdy decyzję ogłoszono ustnie — od jej ogłoszenia (art. 129 § 2 KPA). Przepis szczególny może przewidywać inny termin (art. 129 § 3 KPA).',
    risk: 'elevated',
    attachments: [
      'Kopia zaskarżonej decyzji',
      'Dowód doręczenia decyzji',
      'Dokumenty potwierdzające zarzuty',
      'Ewentualne pełnomocnictwo'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa strony', hint: 'Strona odwołująca się.', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: 'Adres do korespondencji.', type: 'text', required: true },
      { id: 'telefon', label: 'Telefon', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'email', label: 'E-mail', hint: 'Opcjonalnie.', type: 'text', required: false },
      { id: 'organ', label: 'Organ, który wydał decyzję', hint: 'Nazwa i adres organu pierwszej instancji.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura decyzji', hint: 'Numer widoczny na decyzji.', type: 'text', required: true },
      { id: 'dataDecyzji', label: 'Data decyzji', hint: 'Data wydania decyzji.', type: 'date', required: true },
      { id: 'dataDoreczenia', label: 'Data doręczenia decyzji', hint: 'Od tej daty liczy się termin, chyba że przepis stanowi inaczej.', type: 'date', required: true },
      { id: 'zarzuty', label: 'Zarzuty i uzasadnienie', hint: 'Wskaż konkretne ustalenia lub przepisy, które uważasz za błędne.', type: 'textarea', required: true },
      {
        id: 'zadanie',
        label: 'Żądanie',
        hint: 'Wybierz sposób rozstrzygnięcia, o który wnosisz.',
        type: 'select',
        required: true,
        options: [
          'uchylenie decyzji i przekazanie sprawy do ponownego rozpatrzenia',
          'uchylenie decyzji i rozpatrzenie sprawy co do istoty',
          'zmianę decyzji zgodnie z uzasadnieniem'
        ]
      },
      { id: 'zalaczniki', label: 'Załączniki', hint: 'Lista dokumentów dołączonych do pisma.', type: 'textarea', required: false },
      { id: 'miejscowosc', label: 'Miejscowość', hint: 'Miejscowość złożenia pisma.', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: 'Data złożenia lub wysłania.', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: 'Dokument podpisujesz osobiście.', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ, który wydał decyzję')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura decyzji')}

ODWOŁANIE OD DECYZJI

Na podstawie art. 127 § 1 i art. 129 § 1 Kodeksu postępowania administracyjnego wnoszę odwołanie od decyzji z dnia ${v(values, 'dataDecyzji', 'data decyzji')}, sygn. ${v(values, 'sygnatura', 'sygnatura decyzji')}, doręczonej mi w dniu ${v(values, 'dataDoreczenia', 'data doręczenia')}.

Zaskarżam decyzję w całości.

Zarzuty:
${v(values, 'zarzuty', 'zarzuty i uzasadnienie')}

Wnoszę o ${v(values, 'zadanie', 'sposób rozstrzygnięcia')}.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy decyzja została wydana w pierwszej instancji i czy odwołanie jest dopuszczalne (art. 127 § 1 KPA).',
      'Policz 14 dni od doręczenia; sprawdź, czy przepis szczególny nie przewiduje innego terminu (art. 129 § 2 i 3 KPA).',
      'Wskaż konkretne zarzuty i żądanie; odwołanie nie wymaga szczegółowego uzasadnienia, ale brak zarzutów utrudnia jego ocenę (art. 128 KPA).',
      'Złóż odwołanie za pośrednictwem organu pierwszej instancji i zachowaj dowód złożenia (art. 129 § 1 KPA).',
      'Sprawdź, czy decyzji nadano rygor natychmiastowej wykonalności albo czy podlega natychmiastowemu wykonaniu z mocy ustawy (art. 130 § 3 KPA).'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'adm-zazalenie-na-postanowienie',
    category: 'Administracja',
    title: 'Zażalenie na postanowienie',
    description:
      'Zażalenie na postanowienie wydane w postępowaniu administracyjnym. Wzór ma zastosowanie tylko wtedy, gdy przepis przewiduje zażalenie; nie każde postanowienie jest zaskarżalne.',
    sourceType: 'editorial_derived',
    sourceUrl: KPA_URL,
    sourceLabel: KPA_LABEL,
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpa', actShort: 'KPA', article: '141' },
      { actSlug: 'kpa', actShort: 'KPA', article: '142' },
      { actSlug: 'kpa', actShort: 'KPA', article: '143' },
      { actSlug: 'kpa', actShort: 'KPA', article: '144' }
    ],
    authority: 'Organ wskazany w pouczeniu; w sprawach nieuregulowanych stosuje się odpowiednio przepisy o odwołaniach (art. 144 KPA)',
    deadline: '7 dni od doręczenia postanowienia, a gdy ogłoszono je ustnie — od ogłoszenia (art. 141 § 2 KPA), jeżeli przepis szczególny nie stanowi inaczej.',
    risk: 'elevated',
    attachments: ['Kopia postanowienia', 'Dowód doręczenia', 'Dokumenty potwierdzające zarzuty', 'Ewentualne pełnomocnictwo'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa strony', hint: 'Strona postępowania.', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: 'Adres do korespondencji.', type: 'text', required: true },
      { id: 'organ', label: 'Organ', hint: 'Organ, który wydał postanowienie, i adres.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura postanowienia', hint: 'Numer sprawy.', type: 'text', required: true },
      { id: 'dataPostanowienia', label: 'Data postanowienia', hint: 'Data wydania.', type: 'date', required: true },
      { id: 'dataDoreczenia', label: 'Data doręczenia', hint: 'Od tej daty liczy się 7 dni.', type: 'date', required: true },
      { id: 'podstawaZazalenia', label: 'Przepis przewidujący zażalenie', hint: 'Wskaż artykuł i paragraf, np. art. 74 § 2 KPA. Sprawdź pouczenie.', type: 'text', required: true },
      { id: 'zarzuty', label: 'Uzasadnienie zażalenia', hint: 'Wskaż, dlaczego postanowienie jest błędne.', type: 'textarea', required: true },
      { id: 'zalaczniki', label: 'Załączniki', hint: 'Lista dokumentów.', type: 'textarea', required: false },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: 'Dokument podpisujesz osobiście.', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura postanowienia')}

ZAŻALENIE NA POSTANOWIENIE

Na podstawie art. 141 § 1 Kodeksu postępowania administracyjnego oraz ${v(values, 'podstawaZazalenia', 'przepis przewidujący zażalenie')} wnoszę zażalenie na postanowienie z dnia ${v(values, 'dataPostanowienia', 'data postanowienia')}, sygn. ${v(values, 'sygnatura', 'sygnatura postanowienia')}, doręczone w dniu ${v(values, 'dataDoreczenia', 'data doręczenia')}.

Zaskarżam postanowienie w całości.

Uzasadnienie:
${v(values, 'zarzuty', 'uzasadnienie zażalenia')}

Wnoszę o uchylenie albo zmianę postanowienia.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy przepis rzeczywiście przewiduje zażalenie; art. 141 § 1 KPA nie tworzy go samodzielnie.',
      'Jeżeli zażalenie nie przysługuje, postanowienie można zaskarżyć tylko w odwołaniu od decyzji (art. 142 KPA).',
      'Zweryfikuj 7-dniowy termin i datę doręczenia (art. 141 § 2 KPA).',
      'Wniesienie zażalenia nie wstrzymuje wykonania postanowienia; organ może je wstrzymać (art. 143 KPA).',
      'Zachowaj dowód złożenia lub nadania pisma.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'adm-ponaglenie',
    category: 'Administracja',
    title: 'Ponaglenie organu — bezczynność lub przewlekłość',
    description:
      'Ponaglenie w trybie art. 37 KPA. Wzór obejmuje uzasadnienie i wskazanie dotychczasowego przebiegu sprawy; ponaglenie przed upływem terminu pozostawia się bez rozpoznania.',
    sourceType: 'editorial_derived',
    sourceUrl: KPA_URL,
    sourceLabel: KPA_LABEL,
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpa', actShort: 'KPA', article: '35' },
      { actSlug: 'kpa', actShort: 'KPA', article: '36' },
      { actSlug: 'kpa', actShort: 'KPA', article: '37' },
      { actSlug: 'kpa', actShort: 'KPA', article: '38' }
    ],
    authority: 'Organ wyższego stopnia za pośrednictwem organu prowadzącego postępowanie; jeżeli nie ma organu wyższego stopnia — organ prowadzący (art. 37 § 3 KPA)',
    deadline:
      'Po upływie terminu załatwienia sprawy: co do zasady miesiąc, w sprawie szczególnie skomplikowanej — dwa miesiące, w postępowaniu odwoławczym — miesiąc (art. 35 § 3 KPA); przepis szczególny może określać inny termin (art. 35 § 4 KPA).',
    risk: 'elevated',
    attachments: [
      'Kopia wniosku wszczynającego sprawę',
      'Korespondencja z organem',
      'Dowody nadania lub złożenia pism',
      'Ewentualne pełnomocnictwo'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa strony', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ prowadzący postępowanie', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'organOdwolawczy', label: 'Organ wyższego stopnia', hint: 'Jeżeli istnieje; w przeciwnym razie wpisz „brak”.', type: 'text', required: true },
      { id: 'sygnatura', label: 'Sygnatura sprawy', hint: 'Numer sprawy lub pisma.', type: 'text', required: true },
      { id: 'dataWniosku', label: 'Data złożenia wniosku', hint: 'Data wszczęcia sprawy.', type: 'date', required: true },
      {
        id: 'podstawa',
        label: 'Podstawa ponaglenia',
        hint: 'Wybierz bezczynność albo przewlekłość.',
        type: 'select',
        required: true,
        options: ['bezczynność — sprawa nie została załatwiona w terminie', 'przewlekłość — postępowanie trwa dłużej, niż jest to niezbędne']
      },
      { id: 'przebieg', label: 'Dotychczasowy przebieg sprawy', hint: 'Wskaż pisma, wezwania i dotychczasowe odpowiedzi organu.', type: 'textarea', required: true },
      { id: 'uzasadnienie', label: 'Uzasadnienie ponaglenia', hint: 'Wyjaśnij, dlaczego termin został przekroczony lub dlaczego postępowanie jest przewlekłe.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ prowadzący postępowanie')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura sprawy')}

PONAGLENIE

Na podstawie art. 37 § 1 Kodeksu postępowania administracyjnego wnoszę ponaglenie w sprawie wszczętej na moje żądanie w dniu ${v(values, 'dataWniosku', 'data złożenia wniosku')}.

Podstawa ponaglenia: ${v(values, 'podstawa', 'podstawa ponaglenia')}.

Dotychczasowy przebieg sprawy:
${v(values, 'przebieg', 'dotychczasowy przebieg sprawy')}

Uzasadnienie:
${v(values, 'uzasadnienie', 'uzasadnienie ponaglenia')}

Wnoszę o stwierdzenie bezczynności albo przewlekłego prowadzenia postępowania i zobowiązanie organu do załatwienia sprawy w wyznaczonym terminie (art. 37 § 6 KPA).

Ponaglenie kieruję do ${v(values, 'organOdwolawczy', 'organ wyższego stopnia')} za pośrednictwem organu prowadzącego postępowanie (art. 37 § 3 pkt 1 KPA).${SIGN(values)}`,
    checklist: [
      'Nie wnoś ponaglenia przed upływem terminu z art. 35 KPA — organ pozostawi je bez rozpoznania (art. 37 § 3a KPA).',
      'Sprawdź, czy termin nie został wydłużony przez zawieszenie postępowania, mediację lub opóźnienia wyłączone z obliczania (art. 35 § 5 KPA).',
      'Ponaglenie musi zawierać uzasadnienie (art. 37 § 2 KPA).',
      'Organ prowadzący przekazuje ponaglenie organowi wyższego stopnia w terminie 7 dni i ustosunkowuje się do niego (art. 37 § 4 KPA).',
      'Organ rozpatrujący ponaglenie wydaje postanowienie w terminie 7 dni (art. 37 § 5–6 KPA).',
      'Po ponagleniu możliwa jest skarga do WSA na bezczynność lub przewlekłość (art. 53 § 2b PPSA).'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'adm-przywrocenie-terminu',
    category: 'Administracja',
    title: 'Wniosek o przywrócenie terminu',
    description:
      'Wniosek o przywrócenie terminu do czynności w postępowaniu administracyjnym. Wymaga uprawdopodobnienia braku winy i jednoczesnego dopełnienia czynności, której termin uchybiono.',
    sourceType: 'editorial_derived',
    sourceUrl: KPA_URL,
    sourceLabel: KPA_LABEL,
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpa', actShort: 'KPA', article: '58' },
      { actSlug: 'kpa', actShort: 'KPA', article: '59' }
    ],
    authority: 'Organ właściwy w sprawie; o przywróceniu terminu do wniesienia odwołania lub zażalenia rozstrzyga organ właściwy do rozpatrzenia odwołania lub zażalenia (art. 59 KPA)',
    deadline:
      '7 dni od dnia ustania przyczyny uchybienia terminu; jednocześnie z wnioskiem należy dopełnić czynności, dla której termin był określony (art. 58 § 2 KPA). Przywrócenie terminu do złożenia samego wniosku jest niedopuszczalne (art. 58 § 3 KPA).',
    risk: 'elevated',
    attachments: [
      'Dokumenty uprawdopodobniające brak winy',
      'Pismo, które miało być złożone w terminie',
      'Dowód ustania przeszkody',
      'Ewentualne pełnomocnictwo'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa strony', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ', hint: 'Organ prowadzący postępowanie.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura sprawy', hint: '', type: 'text', required: true },
      { id: 'czynnosc', label: 'Czynność, której termin uchybiono', hint: 'np. złożenie odwołania, zażalenia, wniosku dowodowego.', type: 'text', required: true },
      { id: 'pierwotnyTermin', label: 'Pierwotny termin', hint: 'Data, do której czynność miała być wykonana.', type: 'date', required: true },
      { id: 'przyczyna', label: 'Przyczyna uchybienia', hint: 'Opisz konkretne okoliczności; samo zapomnienie zwykle nie wystarcza.', type: 'textarea', required: true },
      { id: 'dataUstania', label: 'Data ustania przyczyny', hint: 'Od tej daty biegnie 7 dni.', type: 'date', required: true },
      { id: 'dowody', label: 'Dowody', hint: 'Wskaż dokumenty lub świadków uprawdopodobniających brak winy.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura sprawy')}

WNIOSEK O PRZYWRÓCENIE TERMINU

Na podstawie art. 58 § 1 Kodeksu postępowania administracyjnego wnoszę o przywrócenie terminu do ${v(values, 'czynnosc', 'czynność, której termin uchybiono')}, którego upływ nastąpił w dniu ${v(values, 'pierwotnyTermin', 'pierwotny termin')}.

Uchybienie terminu nastąpiło bez mojej winy z powodu:
${v(values, 'przyczyna', 'przyczyna uchybienia')}

Przyczyna ustała w dniu ${v(values, 'dataUstania', 'data ustania przyczyny')}. Wniosek składam w terminie 7 dni od jej ustania (art. 58 § 2 KPA).

Jednocześnie dopełniam czynności, dla której termin był określony. Dowody:
${v(values, 'dowody', 'dowody')}

Wnoszę o przywrócenie terminu i rozpatrzenie sprawy.${SIGN(values)}`,
    checklist: [
      'Uprawdopodobnij, że uchybienie nastąpiło bez Twojej winy — ciężar uprawdopodobnienia spoczywa na wnioskującym (art. 58 § 1 KPA).',
      'Złóż wniosek w ciągu 7 dni od ustania przyczyny, nie od pierwotnego terminu (art. 58 § 2 KPA).',
      'Jednocześnie dopełnij czynności, której termin uchybiono; bez tego wniosek jest wadliwy (art. 58 § 2 KPA).',
      'Pamiętaj, że nie można przywrócić terminu do złożenia samego wniosku o przywrócenie (art. 58 § 3 KPA).',
      'Od postanowienia o odmowie przywrócenia terminu służy zażalenie (art. 59 § 1 KPA).'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'adm-dostep-do-akt',
    category: 'Administracja',
    title: 'Wniosek o dostęp do akt sprawy',
    description:
      'Wniosek o wgląd w akta, sporządzanie notatek, kopii lub odpisów oraz o uwierzytelnienie odpisów. Prawo przysługuje stronie również po zakończeniu postępowania.',
    sourceType: 'editorial_derived',
    sourceUrl: KPA_URL,
    sourceLabel: KPA_LABEL,
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpa', actShort: 'KPA', article: '73' },
      { actSlug: 'kpa', actShort: 'KPA', article: '74' }
    ],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline:
      'KPA nie określa sztywnego terminu na udostępnienie akt; czynności powinny być wykonane bez zbędnej zwłoki. Odmowa następuje w drodze postanowienia, na które służy zażalenie (art. 74 § 2 KPA).',
    risk: 'standard',
    attachments: ['Ewentualne pełnomocnictwo', 'Dowód uiszczenia opłaty za kopie, jeżeli jest wymagana'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa strony', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ', hint: 'Nazwa i adres organu prowadzącego sprawę.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura sprawy', hint: '', type: 'text', required: true },
      { id: 'zakres', label: 'Zakres akt', hint: 'Wskaż dokumenty lub części akt, które chcesz przeglądać.', type: 'textarea', required: true },
      { id: 'czynnosci', label: 'Żądane czynności', hint: 'np. wgląd, notatki, kopie, odpisy, uwierzytelnienie.', type: 'textarea', required: true },
      { id: 'interes', label: 'Ważny interes strony (dla uwierzytelnienia)', hint: 'Wypełnij, jeżeli żądasz uwierzytelnienia odpisów lub kopii (art. 73 § 2 KPA).', type: 'textarea', required: false },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura sprawy')}

WNIOSEK O DOSTĘP DO AKT SPRAWY

Na podstawie art. 73 § 1 Kodeksu postępowania administracyjnego wnoszę o umożliwienie mi wglądu w akta sprawy i dokonanie następujących czynności:
${v(values, 'czynnosci', 'żądane czynności')}

Zakres akt:
${v(values, 'zakres', 'zakres akt')}

${values.interes ? `Wnoszę o uwierzytelnienie odpisów lub kopii. Ważny interes strony: ${values.interes} (art. 73 § 2 KPA).` : 'Jeżeli żądam uwierzytelnienia odpisów lub kopii, wskażę ważny interes strony zgodnie z art. 73 § 2 KPA.'}

Wnoszę o wykonanie czynności w lokalu organu w obecności pracownika (art. 73 § 1a KPA) albo w systemie teleinformatycznym, jeżeli organ to zapewnia (art. 73 § 3 KPA).

W razie odmowy proszę o wydanie postanowienia z pouczeniem o zażaleniu (art. 74 § 2 KPA).${SIGN(values)}`,
    checklist: [
      'Wskaż sygnaturę sprawy i precyzyjnie opisz zakres akt; im szerszy zakres, tym większe ryzyko odmowy lub opóźnienia.',
      'Pamiętaj, że prawo wglądu przysługuje również po zakończeniu postępowania (art. 73 § 1 KPA).',
      'Sprawdź, czy akta nie zawierają informacji niejawnych lub innych wyłączeń z art. 74 § 1 KPA.',
      'Uwierzytelnienie odpisów lub kopii wymaga ważnego interesu strony (art. 73 § 2 KPA).',
      'Od odmowy służy zażalenie na postanowienie (art. 74 § 2 KPA).'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'adm-wniosek-o-zaswiadczenie',
    category: 'Administracja',
    title: 'Wniosek o wydanie zaświadczenia',
    description:
      'Wniosek o zaświadczenie urzędowe w trybie art. 217 KPA. Wskaż, jaki fakt lub stan prawny ma być potwierdzony oraz podstawa wymogu albo interes prawny.',
    sourceType: 'editorial_derived',
    sourceUrl: KPA_URL,
    sourceLabel: KPA_LABEL,
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpa', actShort: 'KPA', article: '217' },
      { actSlug: 'kpa', actShort: 'KPA', article: '220' }
    ],
    authority: 'Organ administracji publicznej właściwy w sprawie',
    deadline: 'Bez zbędnej zwłoki, nie później niż w terminie 7 dni od złożenia wniosku (art. 217 § 3 KPA), chyba że przepis szczególny stanowi inaczej.',
    risk: 'standard',
    attachments: ['Dokumenty potwierdzające okoliczności', 'Dowód uiszczenia opłaty, jeżeli jest wymagana', 'Ewentualne pełnomocnictwo'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'zaswiadczenie', label: 'Treść zaświadczenia', hint: 'Opisz dokładnie fakt lub stan prawny, który ma być potwierdzony.', type: 'textarea', required: true },
      { id: 'podstawa', label: 'Podstawa wymogu lub interes prawny', hint: 'Wskaż przepis wymagający zaświadczenia albo swój interes prawny (art. 217 § 2 KPA).', type: 'textarea', required: true },
      { id: 'dokumenty', label: 'Dokumenty', hint: 'Wskaż dokumenty dołączone do wniosku.', type: 'textarea', required: false },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ')}

WNIOSEK O WYDANIE ZAŚWIADCZENIA

Na podstawie art. 217 § 1 Kodeksu postępowania administracyjnego wnoszę o wydanie zaświadczenia potwierdzającego:
${v(values, 'zaswiadczenie', 'treść zaświadczenia')}

Podstawa wymogu lub interes prawny:
${v(values, 'podstawa', 'podstawa wymogu lub interes prawny')}

Dokumenty:
${v(values, 'dokumenty', 'dokumenty')}

Wnoszę o wydanie zaświadczenia bez zbędnej zwłoki, nie później niż w terminie 7 dni (art. 217 § 3 KPA).${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy zaświadczenie nie jest wydawane w odrębnym trybie lub na urzędowym formularzu.',
      'Wskaż przepis, który wymaga urzędowego potwierdzenia, albo swój interes prawny (art. 217 § 2 KPA).',
      'Opisz oczekiwaną treść zaświadczenia precyzyjnie; organ nie domyśli się zakresu.',
      'Ustal, czy wymagana jest opłata skarbowa — KPA jej nie reguluje.',
      'Jeżeli organ żąda od Ciebie zaświadczenia, którego sam może udzielić, sprawdź art. 220 KPA.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'adm-wniosek-o-informacje-publiczna',
    category: 'Administracja',
    title: 'Wniosek o udostępnienie informacji publicznej',
    description:
      'Wniosek o informację publiczną. Nie wymaga wykazania interesu prawnego ani faktycznego; przy informacji przetworzonej trzeba wskazać szczególnie istotny interes publiczny.',
    sourceType: 'editorial_derived',
    sourceUrl: INFO_URL,
    sourceLabel: INFO_LABEL,
    license: LICENSE,
    legalBasis: [
      { actSlug: 'dostep-do-informacji-publicznej', actShort: 'Ustawa o dostępie do informacji publicznej', article: '2' },
      { actSlug: 'dostep-do-informacji-publicznej', actShort: 'Ustawa o dostępie do informacji publicznej', article: '3' },
      { actSlug: 'dostep-do-informacji-publicznej', actShort: 'Ustawa o dostępie do informacji publicznej', article: '10' },
      { actSlug: 'dostep-do-informacji-publicznej', actShort: 'Ustawa o dostępie do informacji publicznej', article: '13' },
      { actSlug: 'dostep-do-informacji-publicznej', actShort: 'Ustawa o dostępie do informacji publicznej', article: '14' }
    ],
    authority: 'Podmiot obowiązany do udostępnienia informacji publicznej (art. 4 ustawy)',
    deadline:
      'Bez zbędnej zwłoki, nie później niż 14 dni od złożenia wniosku (art. 13 ust. 1 ustawy). Jeżeli informacja nie może być udostępniona w tym terminie, podmiot powiadamia o powodach opóźnienia i terminie nie dłuższym niż 2 miesiące (art. 13 ust. 2 ustawy).',
    risk: 'standard',
    attachments: ['Ewentualne pełnomocnictwo', 'Dowód uiszczenia opłaty, jeżeli została naliczona'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Podmiot obowiązany', hint: 'Nazwa i adres urzędu lub instytucji.', type: 'textarea', required: true },
      { id: 'informacja', label: 'Opis informacji', hint: 'Wskaż zakres, okres i dokumenty. Im precyzyjniej, tym lepiej.', type: 'textarea', required: true },
      {
        id: 'rodzaj',
        label: 'Rodzaj informacji',
        hint: 'Informacja przetworzona wymaga wskazania szczególnie istotnego interesu publicznego (art. 3 ust. 1 pkt 1 ustawy).',
        type: 'select',
        required: true,
        options: ['informacja prosta', 'informacja przetworzona']
      },
      { id: 'interesPubliczny', label: 'Interes publiczny (dla informacji przetworzonej)', hint: 'Wyjaśnij, dlaczego informacja jest szczególnie istotna dla interesu publicznego.', type: 'textarea', required: false },
      { id: 'forma', label: 'Forma udostępnienia', hint: 'np. kopia, plik PDF, wgląd, przesłanie na adres e-mail.', type: 'text', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'podmiot obowiązany')}

WNIOSEK O UDOSTĘPNIENIE INFORMACJI PUBLICZNEJ

Na podstawie art. 2 ust. 1 i art. 10 ust. 1 ustawy o dostępie do informacji publicznej wnoszę o udostępnienie informacji publicznej:
${v(values, 'informacja', 'opis informacji')}

Rodzaj informacji: ${v(values, 'rodzaj', 'rodzaj informacji')}.
${values.rodzaj === 'informacja przetworzona' ? `Wskazuję, że informacja jest szczególnie istotna dla interesu publicznego: ${v(values, 'interesPubliczny', 'interes publiczny')} (art. 3 ust. 1 pkt 1 ustawy).` : ''}

Wnoszę o udostępnienie w formie: ${v(values, 'forma', 'forma udostępnienia')} (art. 14 ust. 1 ustawy).

Nie wskazuję interesu prawnego ani faktycznego, ponieważ ustawa nie wymaga jego wykazania (art. 2 ust. 2 ustawy).

Jeżeli udostępnienie wiąże się z dodatkowymi kosztami, proszę o powiadomienie o ich wysokości zgodnie z art. 15 ust. 2 ustawy.${SIGN(values)}`,
    checklist: [
      'Opisz informację precyzyjnie: wskaż okres, dokumenty, komórkę organizacyjną i oczekiwaną formę.',
      'Nie musisz wykazywać interesu prawnego ani faktycznego (art. 2 ust. 2 ustawy).',
      'Jeżeli informacja wymaga przetworzenia, wskaż szczególnie istotny interes publiczny (art. 3 ust. 1 pkt 1 ustawy).',
      'Sprawdź, czy informacja nie jest już dostępna w BIP lub portalu danych (art. 10 ust. 1 ustawy).',
      'Termin odpowiedzi to 14 dni; opóźnienie wymaga powiadomienia i nie może przekroczyć 2 miesięcy (art. 13 ustawy).',
      'Zachowaj dowód złożenia wniosku i korespondencję.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'adm-odwolanie-odmowa-informacji',
    category: 'Administracja',
    title: 'Odwołanie od odmowy udostępnienia informacji publicznej',
    description:
      'Środek zaskarżenia od decyzji o odmowie udostępnienia informacji publicznej lub umorzeniu postępowania. Dla podmiotów niebędących organami władzy publicznej ustawa przewiduje wniosek o ponowne rozpatrzenie sprawy.',
    sourceType: 'editorial_derived',
    sourceUrl: INFO_URL,
    sourceLabel: INFO_LABEL,
    license: LICENSE,
    legalBasis: [
      { actSlug: 'dostep-do-informacji-publicznej', actShort: 'Ustawa o dostępie do informacji publicznej', article: '16' },
      { actSlug: 'dostep-do-informacji-publicznej', actShort: 'Ustawa o dostępie do informacji publicznej', article: '17' },
      { actSlug: 'kpa', actShort: 'KPA', article: '127' },
      { actSlug: 'kpa', actShort: 'KPA', article: '129' }
    ],
    authority: 'Organ wyższego stopnia za pośrednictwem organu, który wydał decyzję; przy podmiocie niebędącym organem — ten podmiot (art. 16–17 ustawy)',
    deadline:
      '14 dni od doręczenia decyzji o odmowie lub umorzeniu (art. 16 ust. 2 pkt 1 ustawy w związku z art. 129 § 2 KPA). Odwołanie od decyzji organu rozpoznaje się w terminie 14 dni (art. 16 ust. 2 pkt 1 ustawy).',
    risk: 'elevated',
    attachments: ['Kopia decyzji o odmowie', 'Kopia wniosku o informację', 'Dowód doręczenia decyzji', 'Ewentualne pełnomocnictwo'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Podmiot, który wydał decyzję', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      {
        id: 'podmiot',
        label: 'Rodzaj podmiotu',
        hint: 'Od tego zależy tryb: odwołanie albo wniosek o ponowne rozpatrzenie.',
        type: 'select',
        required: true,
        options: ['organ władzy publicznej', 'podmiot niebędący organem władzy publicznej']
      },
      { id: 'sygnatura', label: 'Sygnatura decyzji', hint: '', type: 'text', required: true },
      { id: 'dataDecyzji', label: 'Data decyzji', hint: '', type: 'date', required: true },
      { id: 'dataDoreczenia', label: 'Data doręczenia decyzji', hint: '', type: 'date', required: true },
      { id: 'informacja', label: 'Czego dotyczył wniosek', hint: 'Krótko opisz żądaną informację.', type: 'textarea', required: true },
      { id: 'zarzuty', label: 'Zarzuty', hint: 'Wskaż, dlaczego odmowa jest niezgodna z ustawą, np. brak podstawy z art. 5 ustawy.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => {
      const podmiot = values.podmiot || 'organ władzy publicznej';
      const tytul = podmiot === 'organ władzy publicznej' ? 'ODWOŁANIE OD DECYZJI O ODMOWIE UDOSTĘPNIENIA INFORMACJI PUBLICZNEJ' : 'WNIOSEK O PONOWNE ROZPATRZENIE SPRAWY';
      const podstawa = podmiot === 'organ władzy publicznej'
        ? 'art. 16 ust. 1 ustawy o dostępie do informacji publicznej w związku z art. 127 § 1 i art. 129 § 1 Kodeksu postępowania administracyjnego'
        : 'art. 17 ust. 2 ustawy o dostępie do informacji publicznej w związku z przepisami Kodeksu postępowania administracyjnego dotyczącymi odwołania';
      return `${COMMON(values)}

${v(values, 'organ', 'podmiot, który wydał decyzję')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura decyzji')}

${tytul}

Na podstawie ${podstawa} wnoszę ${podmiot === 'organ władzy publicznej' ? 'odwołanie' : 'o ponowne rozpatrzenie sprawy'} od decyzji z dnia ${v(values, 'dataDecyzji', 'data decyzji')}, sygn. ${v(values, 'sygnatura', 'sygnatura decyzji')}, doręczonej w dniu ${v(values, 'dataDoreczenia', 'data doręczenia')}.

Sprawa dotyczy wniosku o udostępnienie informacji publicznej:
${v(values, 'informacja', 'czego dotyczył wniosek')}

Zarzuty:
${v(values, 'zarzuty', 'zarzuty')}

Wnoszę o uchylenie decyzji i udostępnienie informacji publicznej zgodnie z wnioskiem.${SIGN(values)}`;
    },
    checklist: [
      'Ustal, czy decyzję wydał organ władzy publicznej, czy inny podmiot obowiązany; tryb zaskarżenia jest różny (art. 16 i 17 ustawy).',
      'Zweryfikuj 14-dniowy termin od doręczenia decyzji (art. 16 ust. 2 pkt 1 ustawy i art. 129 § 2 KPA).',
      'Wskaż konkretną podstawę odmowy i wykaż, dlaczego jest błędna; powołaj art. 5 ustawy, jeżeli organ się na niego powołał.',
      'Pamiętaj, że odwołanie od decyzji organu rozpoznaje się w terminie 14 dni (art. 16 ust. 2 pkt 1 ustawy).',
      'Zachowaj kopię decyzji i dowód jej doręczenia.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'adm-wznowienie-postepowania',
    category: 'Administracja',
    title: 'Wniosek o wznowienie postępowania',
    description:
      'Podanie o wznowienie postępowania zakończonego decyzją ostateczną. Wzór wymaga wskazania konkretnej przesłanki z art. 145 § 1 KPA; nie jest odwołaniem ani wnioskiem o stwierdzenie nieważności.',
    sourceType: 'editorial_derived',
    sourceUrl: KPA_URL,
    sourceLabel: KPA_LABEL,
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpa', actShort: 'KPA', article: '145' },
      { actSlug: 'kpa', actShort: 'KPA', article: '146' },
      { actSlug: 'kpa', actShort: 'KPA', article: '147' },
      { actSlug: 'kpa', actShort: 'KPA', article: '148' },
      { actSlug: 'kpa', actShort: 'KPA', article: '149' },
      { actSlug: 'kpa', actShort: 'KPA', article: '150' },
      { actSlug: 'kpa', actShort: 'KPA', article: '152' }
    ],
    authority:
      'Podanie wnosi się do organu, który wydał decyzję w pierwszej instancji (art. 148 § 1 KPA); o wznowieniu rozstrzyga organ, który wydał decyzję w ostatniej instancji (art. 150 § 1 KPA)',
    deadline:
      '1 miesiąc od dnia, w którym strona dowiedziała się o okoliczności stanowiącej podstawę wznowienia (art. 148 § 1 KPA); dla przesłanki z art. 145 § 1 pkt 4 — od dnia dowiedzenia się o decyzji (art. 148 § 2 KPA). Limity: 10 lat dla pkt 1–2 i 5 lat dla pkt 3–8 (art. 146 § 1 KPA).',
    risk: 'high',
    attachments: [
      'Kopia decyzji ostatecznej',
      'Dowody nowych okoliczności lub wad',
      'Dowód zachowania terminu',
      'Ewentualne pełnomocnictwo'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa strony', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ pierwszej instancji', hint: 'Organ, który wydał decyzję w pierwszej instancji.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura decyzji', hint: '', type: 'text', required: true },
      { id: 'dataDecyzji', label: 'Data decyzji', hint: 'Data wydania decyzji ostatecznej.', type: 'date', required: true },
      {
        id: 'podstawa',
        label: 'Przesłanka wznowienia',
        hint: 'Wybierz konkretną przesłankę z art. 145 § 1 KPA.',
        type: 'select',
        required: true,
        options: [
          'pkt 1 — dowody okazały się fałszywe',
          'pkt 2 — decyzja wydana w wyniku przestępstwa',
          'pkt 3 — decyzja wydana przez pracownika lub organ podlegający wyłączeniu',
          'pkt 4 — strona bez własnej winy nie brała udziału w postępowaniu',
          'pkt 5 — nowe okoliczności faktyczne lub nowe dowody',
          'pkt 6 — decyzja wydana bez wymaganego stanowiska innego organu',
          'pkt 7 — zagadnienie wstępne rozstrzygnięte odmiennie',
          'pkt 8 — decyzja oparta na uchylonej lub zmienionej decyzji albo orzeczeniu'
        ]
      },
      { id: 'okolicznosci', label: 'Okoliczności uzasadniające', hint: 'Opisz fakty i dowody; nie powtarzaj całej sprawy.', type: 'textarea', required: true },
      { id: 'dataDowiedzenia', label: 'Data dowiedzenia się o podstawie', hint: 'Od tej daty biegnie miesięczny termin (art. 148 § 1 KPA).', type: 'date', required: true },
      { id: 'zadanie', label: 'Żądanie', hint: 'np. uchylenie decyzji i ponowne rozstrzygnięcie sprawy.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ pierwszej instancji')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura decyzji')}

PODANIE O WZNOWIENIE POSTĘPOWANIA

Na podstawie art. 145 § 1 ${v(values, 'podstawa', 'przesłanka wznowienia')} Kodeksu postępowania administracyjnego wnoszę o wznowienie postępowania zakończonego decyzją ostateczną z dnia ${v(values, 'dataDecyzji', 'data decyzji')}, sygn. ${v(values, 'sygnatura', 'sygnatura decyzji')}.

Okoliczności uzasadniające:
${v(values, 'okolicznosci', 'okoliczności uzasadniające')}

O podstawie wznowienia dowiedziałem się w dniu ${v(values, 'dataDowiedzenia', 'data dowiedzenia się o podstawie')}; podanie składam w terminie z art. 148 § 1 KPA.

${v(values, 'zadanie', 'żądanie')}

Wnoszę o przeprowadzenie postępowania co do przyczyn wznowienia i rozstrzygnięcie istoty sprawy (art. 149 § 2 KPA).${SIGN(values)}`,
    checklist: [
      'Wskaż konkretną przesłankę z art. 145 § 1 KPA; ogólne niezadowolenie z decyzji nie wystarcza.',
      'Decyzja musi być ostateczna; wznowienie nie jest odwołaniem od decyzji nieostatecznej.',
      'Zachowaj miesięczny termin od dowiedzenia się o podstawie (art. 148 § 1 KPA); dla pkt 4 — od dowiedzenia się o decyzji (art. 148 § 2 KPA).',
      'Sprawdź limity czasowe: 10 lat dla pkt 1–2 i 5 lat dla pkt 3–8 (art. 146 § 1 KPA).',
      'Pamiętaj, że wznowienie nie jest stwierdzeniem nieważności z art. 156 KPA — to odrębne tryby.',
      'Rozważ wniosek o wstrzymanie wykonania decyzji (art. 152 KPA); odmowa wznowienia to postanowienie, na które służy zażalenie (art. 149 § 4 KPA).'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'adm-stwierdzenie-niewaznosci',
    category: 'Administracja',
    title: 'Wniosek o stwierdzenie nieważności decyzji',
    description:
      'Wniosek o stwierdzenie nieważności decyzji z powodu wad z art. 156 § 1 KPA. To odrębny tryb od wznowienia postępowania; obowiązują limity z art. 156 § 2 i art. 158 § 3 KPA.',
    sourceType: 'editorial_derived',
    sourceUrl: KPA_URL,
    sourceLabel: KPA_LABEL,
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpa', actShort: 'KPA', article: '156' },
      { actSlug: 'kpa', actShort: 'KPA', article: '157' },
      { actSlug: 'kpa', actShort: 'KPA', article: '158' },
      { actSlug: 'kpa', actShort: 'KPA', article: '159' }
    ],
    authority: 'Organ wyższego stopnia; gdy decyzję wydał minister lub samorządowe kolegium odwoławcze — ten organ (art. 157 § 1 KPA)',
    deadline:
      'Ustawa nie wyznacza terminu na złożenie wniosku, ale stwierdzenie nieważności nie następuje po 10 latach od doręczenia lub ogłoszenia decyzji, a w razie nieodwracalnych skutków prawnych — także wcześniej (art. 156 § 2 KPA). Po 30 latach nie wszczyna się postępowania (art. 158 § 3 KPA).',
    risk: 'high',
    attachments: [
      'Kopia decyzji, której dotyczy wniosek',
      'Dowód doręczenia lub ogłoszenia decyzji',
      'Dokumenty potwierdzające wadę',
      'Ewentualne pełnomocnictwo'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa strony', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ, do którego kierujesz wniosek', hint: 'Organ wyższego stopnia albo minister/SKO.', type: 'textarea', required: true },
      { id: 'organWydal', label: 'Organ, który wydał decyzję', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura decyzji', hint: '', type: 'text', required: true },
      { id: 'dataDecyzji', label: 'Data decyzji', hint: '', type: 'date', required: true },
      { id: 'dataDoreczenia', label: 'Data doręczenia lub ogłoszenia', hint: 'Od tej daty liczą się limity z art. 156 § 2 KPA.', type: 'date', required: true },
      {
        id: 'podstawa',
        label: 'Wada decyzji',
        hint: 'Wybierz konkretną przesłankę z art. 156 § 1 KPA.',
        type: 'select',
        required: true,
        options: [
          'pkt 1 — naruszenie przepisów o właściwości',
          'pkt 2 — brak podstawy prawnej lub rażące naruszenie prawa',
          'pkt 3 — sprawa już rozstrzygnięta inną decyzją ostateczną albo milcząco',
          'pkt 4 — decyzja skierowana do osoby niebędącej stroną',
          'pkt 5 — decyzja niewykonalna w dniu wydania, trwale',
          'pkt 6 — wykonanie wywołałoby czyn zagrożony karą',
          'pkt 7 — wada powodująca nieważność z mocy prawa'
        ]
      },
      { id: 'uzasadnienie', label: 'Uzasadnienie', hint: 'Opisz wadę i jej wpływ na decyzję; nie ograniczaj się do stwierdzenia, że decyzja jest niesprawiedliwa.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ, do którego kierujesz wniosek')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura decyzji')}

WNIOSEK O STWIERDZENIE NIEWAŻNOŚCI DECYZJI

Na podstawie art. 156 § 1 ${v(values, 'podstawa', 'wada decyzji')} Kodeksu postępowania administracyjnego wnoszę o stwierdzenie nieważności decyzji z dnia ${v(values, 'dataDecyzji', 'data decyzji')}, sygn. ${v(values, 'sygnatura', 'sygnatura decyzji')}, wydanej przez ${v(values, 'organWydal', 'organ, który wydał decyzję')} i doręczonej lub ogłoszonej w dniu ${v(values, 'dataDoreczenia', 'data doręczenia lub ogłoszenia')}.

Uzasadnienie:
${v(values, 'uzasadnienie', 'uzasadnienie')}

Wnoszę o stwierdzenie nieważności decyzji w całości. Jednocześnie wnoszę o wstrzymanie jej wykonania, jeżeli zachodzi prawdopodobieństwo, że jest dotknięta wadą z art. 156 § 1 KPA (art. 159 KPA).${SIGN(values)}`,
    checklist: [
      'Nie mieszaj stwierdzenia nieważności (art. 156 KPA) z wznowieniem postępowania (art. 145 KPA) — to odrębne tryby i przesłanki.',
      'Wskaż konkretną wadę z art. 156 § 1 KPA; nie wystarczy ogólne stwierdzenie, że decyzja jest błędna.',
      'Sprawdź limit 10 lat od doręczenia lub ogłoszenia oraz nieodwracalne skutki prawne (art. 156 § 2 KPA).',
      'Po 30 latach od doręczenia lub ogłoszenia nie wszczyna się postępowania (art. 158 § 3 KPA).',
      'Rozważ wniosek o wstrzymanie wykonania decyzji (art. 159 KPA).',
      'Rozstrzygnięcie następuje w drodze decyzji, nie postanowienia (art. 158 § 1 KPA).'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'adm-uchylenie-zmiana-decyzji',
    category: 'Administracja',
    title: 'Wniosek o uchylenie lub zmianę decyzji ostatecznej',
    description:
      'Wniosek oparty na art. 154 lub 155 KPA. Art. 154 dotyczy decyzji, w której żadna strona nie nabyła prawa; art. 155 — decyzji, w której strona nabyła prawo i wyraża zgodę na uchylenie lub zmianę.',
    sourceType: 'editorial_derived',
    sourceUrl: KPA_URL,
    sourceLabel: KPA_LABEL,
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpa', actShort: 'KPA', article: '154' },
      { actSlug: 'kpa', actShort: 'KPA', article: '155' },
      { actSlug: 'kpa', actShort: 'KPA', article: '155a' }
    ],
    authority: 'Organ administracji publicznej, który wydał decyzję',
    deadline:
      'W każdym czasie, jeżeli spełnione są przesłanki z art. 154 lub 155 KPA. Przepis szczególny może sprzeciwiać się uchyleniu lub zmianie decyzji (art. 155 KPA).',
    risk: 'elevated',
    attachments: ['Kopia decyzji', 'Dokumenty wykazujące interes społeczny lub słuszny interes strony', 'Ewentualne pełnomocnictwo'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa strony', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ, który wydał decyzję', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura decyzji', hint: '', type: 'text', required: true },
      { id: 'dataDecyzji', label: 'Data decyzji', hint: '', type: 'date', required: true },
      {
        id: 'podstawa',
        label: 'Podstawa',
        hint: 'Wybierz właściwy tryb.',
        type: 'select',
        required: true,
        options: ['art. 154 § 1 — żadna strona nie nabyła prawa', 'art. 155 — strona nabyła prawo i wyraża zgodę']
      },
      {
        id: 'zadanie',
        label: 'Żądanie',
        hint: 'Uchylenie albo zmiana decyzji.',
        type: 'select',
        required: true,
        options: ['uchylenie decyzji', 'zmiana decyzji']
      },
      { id: 'uzasadnienie', label: 'Uzasadnienie', hint: 'Wykaż interes społeczny lub słuszny interes strony; przy art. 155 wskaż zgodę strony.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ, który wydał decyzję')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura decyzji')}

WNIOSEK O UCHYLENIE LUB ZMIANĘ DECYZJI

Na podstawie ${v(values, 'podstawa', 'podstawa')} Kodeksu postępowania administracyjnego wnoszę o ${v(values, 'zadanie', 'żądanie')} decyzji z dnia ${v(values, 'dataDecyzji', 'data decyzji')}, sygn. ${v(values, 'sygnatura', 'sygnatura decyzji')}.

Uzasadnienie:
${v(values, 'uzasadnienie', 'uzasadnienie')}

${values.podstawa === 'art. 155 — strona nabyła prawo i wyraża zgodę' ? 'Wyrażam zgodę na uchylenie lub zmianę decyzji w trybie art. 155 KPA.' : ''}${SIGN(values)}`,
    checklist: [
      'To nie jest odwołanie — decyzja musi być ostateczna, a tryb opiera się na art. 154 lub 155 KPA.',
      'Art. 154 dotyczy decyzji, w której żadna strona nie nabyła prawa; art. 155 — decyzji, w której strona nabyła prawo i wyraża zgodę.',
      'Wykaż interes społeczny lub słuszny interes strony; samo niezadowolenie nie wystarcza.',
      'Sprawdź, czy przepis szczególny nie sprzeciwia się uchyleniu lub zmianie (art. 155 KPA).',
      'Pamiętaj, że w sprawach z art. 154 i 155 nie stosuje się milczącego załatwienia sprawy (art. 155a KPA).'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'adm-wylaczenie-pracownika',
    category: 'Administracja',
    title: 'Wniosek o wyłączenie pracownika organu',
    description:
      'Wniosek o wyłączenie pracownika od udziału w postępowaniu z powodu okoliczności z art. 24 § 1 KPA albo innych okoliczności mogących wywołać wątpliwości co do bezstronności (art. 24 § 3 KPA).',
    sourceType: 'editorial_derived',
    sourceUrl: KPA_URL,
    sourceLabel: KPA_LABEL,
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpa', actShort: 'KPA', article: '24' },
      { actSlug: 'kpa', actShort: 'KPA', article: '26' }
    ],
    authority: 'Bezpośredni przełożony pracownika; w razie wyłączenia pracownika wyznacza innego pracownika do prowadzenia sprawy (art. 26 § 1 KPA)',
    deadline: 'Brak sztywnego terminu; zgłoś wniosek przed czynnością, której bezstronność może być kwestionowana.',
    risk: 'elevated',
    attachments: ['Dokumenty uprawdopodobniające okoliczności', 'Ewentualne pełnomocnictwo'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa strony', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura sprawy', hint: '', type: 'text', required: true },
      { id: 'pracownik', label: 'Pracownik, którego dotyczy wniosek', hint: 'Imię, nazwisko i stanowisko, jeżeli są znane.', type: 'text', required: true },
      {
        id: 'podstawa',
        label: 'Podstawa wyłączenia',
        hint: 'Wybierz okoliczność z art. 24 § 1 KPA albo art. 24 § 3 KPA.',
        type: 'select',
        required: true,
        options: [
          'art. 24 § 1 pkt 1 — pracownik jest stroną lub pozostaje ze stroną w stosunku prawnym',
          'art. 24 § 1 pkt 2 — małżonek, krewny lub powinowaty do drugiego stopnia',
          'art. 24 § 1 pkt 3 — przysposobienie, opieka lub kuratela',
          'art. 24 § 1 pkt 4 — świadek, biegły lub przedstawiciel strony',
          'art. 24 § 1 pkt 5 — udział w wydaniu zaskarżonej decyzji',
          'art. 24 § 1 pkt 6 — dochodzenie służbowe, postępowanie dyscyplinarne lub karne',
          'art. 24 § 1 pkt 7 — stosunek nadrzędności służbowej',
          'art. 24 § 3 — inne okoliczności mogące wywołać wątpliwości co do bezstronności'
        ]
      },
      { id: 'okolicznosci', label: 'Opis okoliczności', hint: 'Wskaż fakty i dowody; przy art. 24 § 3 trzeba uprawdopodobnić istnienie okoliczności.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura sprawy')}

WNIOSEK O WYŁĄCZENIE PRACOWNIKA

Na podstawie ${v(values, 'podstawa', 'podstawa wyłączenia')} Kodeksu postępowania administracyjnego wnoszę o wyłączenie ${v(values, 'pracownik', 'pracownik, którego dotyczy wniosek')} od udziału w postępowaniu w sprawie o sygn. ${v(values, 'sygnatura', 'sygnatura sprawy')}.

Okoliczności:
${v(values, 'okolicznosci', 'opis okoliczności')}

Wnoszę o wyznaczenie innego pracownika do prowadzenia sprawy (art. 26 § 1 KPA).${SIGN(values)}`,
    checklist: [
      'Wskaż konkretną okoliczność z art. 24 § 1 KPA albo uprawdopodobnij okoliczności z art. 24 § 3 KPA.',
      'Samo przekonanie o stronniczości nie wystarcza — przedstaw fakty i dowody.',
      'Zgłoś wniosek przed czynnością, której bezstronność może być kwestionowana.',
      'Pamiętaj, że wyłączony pracownik może podejmować tylko czynności niecierpiące zwłoki (art. 24 § 4 KPA).',
      'Od wyłączenia pracownika przełożony wyznacza innego pracownika (art. 26 § 1 KPA).'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'adm-wniosek-dowodowy',
    category: 'Administracja',
    title: 'Wniosek dowodowy',
    description:
      'Wniosek o przeprowadzenie dowodu w postępowaniu administracyjnym. Wskaż okoliczność mającą znaczenie dla sprawy, środek dowodowy i uzasadnienie jego przydatności.',
    sourceType: 'editorial_derived',
    sourceUrl: KPA_URL,
    sourceLabel: KPA_LABEL,
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpa', actShort: 'KPA', article: '78' },
      { actSlug: 'kpa', actShort: 'KPA', article: '79' },
      { actSlug: 'kpa', actShort: 'KPA', article: '80' }
    ],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline: 'Brak sztywnego terminu; zgłoś dowód przed zamknięciem postępowania dowodowego, najlepiej przed wydaniem decyzji.',
    risk: 'standard',
    attachments: ['Dokumenty, jeżeli dowód ma charakter dokumentowy', 'Dane kontaktowe świadka, jeżeli dowód ma charakter osobowy', 'Ewentualne pełnomocnictwo'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa strony', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura sprawy', hint: '', type: 'text', required: true },
      {
        id: 'rodzajDowodu',
        label: 'Rodzaj dowodu',
        hint: '',
        type: 'select',
        required: true,
        options: ['dokument', 'świadek', 'biegły', 'oględziny', 'inne']
      },
      { id: 'dowod', label: 'Środek dowodowy', hint: 'Opisz dokument, wskaż świadka i jego adres albo zakres opinii biegłego.', type: 'textarea', required: true },
      { id: 'okolicznosc', label: 'Okoliczność, która ma być udowodniona', hint: 'Wskaż fakt istotny dla sprawy.', type: 'textarea', required: true },
      { id: 'uzasadnienie', label: 'Znaczenie dowodu dla sprawy', hint: 'Wyjaśnij, dlaczego dowód jest potrzebny i czego nie wyjaśniają dotychczasowe dowody.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura sprawy')}

WNIOSEK DOWODOWY

Na podstawie art. 78 § 1 Kodeksu postępowania administracyjnego wnoszę o przeprowadzenie dowodu z ${v(values, 'rodzajDowodu', 'rodzaj dowodu')}:
${v(values, 'dowod', 'środek dowodowy')}

Dowód ma wykazać:
${v(values, 'okolicznosc', 'okoliczność, która ma być udowodniona')}

Znaczenie dowodu dla sprawy:
${v(values, 'uzasadnienie', 'znaczenie dowodu dla sprawy')}

Wnoszę o zawiadomienie mnie o miejscu i terminie przeprowadzenia dowodu oraz o umożliwienie udziału (art. 79 § 1 i 2 KPA).${SIGN(values)}`,
    checklist: [
      'Wskaż okoliczność mającą znaczenie dla sprawy; dowód niemający znaczenia może nie zostać uwzględniony (art. 78 § 1 KPA).',
      'Nie zgłaszaj dowodu zbyt późno — organ może odmówić, jeżeli okoliczność została już stwierdzona innymi dowodami (art. 78 § 2 KPA).',
      'Przy dowodzie ze świadka podaj dane kontaktowe i wskaż, jakie fakty ma potwierdzić.',
      'Przy dowodzie z dokumentu dołącz kopię lub wskaż, gdzie dokument się znajduje.',
      'Pamiętaj o prawie udziału w przeprowadzeniu dowodu (art. 79 § 2 KPA).'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'adm-wezwanie-usuniecie-naruszenia',
    category: 'Administracja',
    title: 'Wezwanie do usunięcia naruszenia prawa (skarga w trybie KPA)',
    description:
      'Pismo przedprocesowe sformułowane jako skarga lub wniosek w trybie art. 221 KPA. Obecny PPSA nie przewiduje ogólnego obowiązku wezwania organu do usunięcia naruszenia prawa przed skargą do WSA; pismo nie zastępuje środków zaskarżenia.',
    sourceType: 'editorial_derived',
    sourceUrl: KPA_URL,
    sourceLabel: KPA_LABEL,
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpa', actShort: 'KPA', article: '221' },
      { actSlug: 'kpa', actShort: 'KPA', article: '222' },
      { actSlug: 'kpa', actShort: 'KPA', article: '227' },
      { actSlug: 'kpa', actShort: 'KPA', article: '229' },
      { actSlug: 'kpa', actShort: 'KPA', article: '237' }
    ],
    authority: 'Organ właściwy do rozpatrzenia skargi zgodnie z art. 229 KPA; jeżeli przepis szczególny nie stanowi inaczej',
    deadline:
      'Organ właściwy powinien załatwić skargę bez zbędnej zwłoki, nie później niż w ciągu miesiąca (art. 237 § 1 KPA). Termin nie jest terminem do wniesienia skargi do WSA.',
    risk: 'elevated',
    attachments: ['Dokumenty potwierdzające naruszenie', 'Korespondencja z organem', 'Ewentualne pełnomocnictwo'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ', hint: 'Organ, do którego kierujesz pismo.', type: 'textarea', required: true },
      { id: 'sprawa', label: 'Sprawa', hint: 'Sygnatura lub krótki opis.', type: 'text', required: true },
      { id: 'naruszenie', label: 'Opis naruszenia', hint: 'Wskaż konkretne działanie, zaniechanie lub przewlekłość.', type: 'textarea', required: true },
      { id: 'zadanie', label: 'Żądanie', hint: 'Czego oczekujesz: usunięcia naruszenia, rozpatrzenia sprawy, odpowiedzi.', type: 'textarea', required: true },
      { id: 'dowody', label: 'Dowody', hint: 'Wskaż dokumenty i korespondencję.', type: 'textarea', required: false },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ')}

Sprawa: ${v(values, 'sprawa', 'sprawa')}

WEZWANIE DO USUNIĘCIA NARUSZENIA PRAWA

Na podstawie art. 221 § 1 Kodeksu postępowania administracyjnego wnoszę o usunięcie naruszenia prawa opisanego poniżej. Ze względu na treść pisma (art. 222 KPA) proszę traktować je jako skargę w rozumieniu art. 227 KPA.

Opis naruszenia:
${v(values, 'naruszenie', 'opis naruszenia')}

Żądanie:
${v(values, 'zadanie', 'żądanie')}

Dowody:
${v(values, 'dowody', 'dowody')}

Wnoszę o rozpatrzenie skargi i zawiadomienie o sposobie jej załatwienia w terminie z art. 237 § 1 KPA.${SIGN(values)}`,
    checklist: [
      'Nie traktuj tego pisma jako warunku skargi do WSA — obecny PPSA nie przewiduje ogólnego obowiązku wezwania do usunięcia naruszenia prawa. Sprawdź aktualny tekst ustawy.',
      'Wskaż organ właściwy do rozpatrzenia skargi (art. 229 KPA); błędny adres może wydłużyć sprawę.',
      'Opisz konkretne naruszenie lub przewlekłość; ogólna krytyka nie jest skargą w rozumieniu art. 227 KPA.',
      'Pamiętaj, że pismo nie zastępuje odwołania, zażalenia, ponaglenia ani skargi do WSA.',
      'Zachowaj dowód złożenia i kopię pisma.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'adm-skarga-do-wsa',
    category: 'Administracja',
    title: 'Skarga do wojewódzkiego sądu administracyjnego',
    description:
      'Skarga na decyzję lub postanowienie do WSA, wnoszona za pośrednictwem organu. Wymaga wyczerpania środków zaskarżenia, jeżeli przysługiwały, i zachowania 30-dniowego terminu.',
    sourceType: 'editorial_derived',
    sourceUrl: PPSA_URL,
    sourceLabel: PPSA_LABEL,
    license: LICENSE,
    legalBasis: [
      { actSlug: 'ppsa', actShort: 'PPSA', article: '3' },
      { actSlug: 'ppsa', actShort: 'PPSA', article: '52' },
      { actSlug: 'ppsa', actShort: 'PPSA', article: '53' },
      { actSlug: 'ppsa', actShort: 'PPSA', article: '54' },
      { actSlug: 'ppsa', actShort: 'PPSA', article: '57' },
      { actSlug: 'ppsa', actShort: 'PPSA', article: '145' }
    ],
    authority: 'Wojewódzki sąd administracyjny właściwy ze względu na siedzibę organu (art. 13 § 2 PPSA); skargę wnosi się za pośrednictwem organu (art. 54 § 1 PPSA)',
    deadline:
      '30 dni od doręczenia skarżącemu rozstrzygnięcia w sprawie (art. 53 § 1 PPSA). Skargę można wnieść po wyczerpaniu środków zaskarżenia, jeżeli służyły (art. 52 § 1 PPSA).',
    risk: 'high',
    attachments: [
      'Kopia zaskarżonej decyzji lub postanowienia',
      'Dowód doręczenia rozstrzygnięcia',
      'Kopia decyzji organu odwoławczego, jeżeli była wydana',
      'Ewentualne pełnomocnictwo',
      'Dowód uiszczenia wpisu, jeżeli jest wymagany'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa skarżącego', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'sad', label: 'Wojewódzki sąd administracyjny', hint: 'Sąd właściwy ze względu na siedzibę organu (art. 13 § 2 PPSA).', type: 'text', required: true },
      { id: 'organ', label: 'Organ', hint: 'Organ, którego działanie jest przedmiotem skargi, i adres.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura zaskarżonego rozstrzygnięcia', hint: '', type: 'text', required: true },
      { id: 'dataDecyzji', label: 'Data rozstrzygnięcia', hint: '', type: 'date', required: true },
      { id: 'dataDoreczenia', label: 'Data doręczenia', hint: 'Od tej daty liczy się 30 dni.', type: 'date', required: true },
      { id: 'zarzuty', label: 'Zarzuty', hint: 'Wskaż naruszenie prawa materialnego, przepisów postępowania lub błędy ustaleń.', type: 'textarea', required: true },
      { id: 'zadanie', label: 'Żądanie', hint: 'np. uchylenie decyzji w całości, stwierdzenie nieważności.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

Do Wojewódzkiego Sądu Administracyjnego w ${v(values, 'sad', 'sąd')}
za pośrednictwem ${v(values, 'organ', 'organ')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura zaskarżonego rozstrzygnięcia')}

SKARGA DO WOJEWÓDZKIEGO SĄDU ADMINISTRACYJNEGO

Na podstawie art. 3 § 2 pkt 1, art. 52 § 1, art. 53 § 1 i art. 54 § 1 Prawa o postępowaniu przed sądami administracyjnymi wnoszę skargę na decyzję z dnia ${v(values, 'dataDecyzji', 'data rozstrzygnięcia')}, sygn. ${v(values, 'sygnatura', 'sygnatura zaskarżonego rozstrzygnięcia')}, doręczoną mi w dniu ${v(values, 'dataDoreczenia', 'data doręczenia')}.

Zaskarżam decyzję w całości.

Zarzuty:
${v(values, 'zarzuty', 'zarzuty')}

Żądanie:
${v(values, 'zadanie', 'żądanie')}

Wnoszę o uchylenie zaskarżonej decyzji na podstawie art. 145 § 1 pkt 1 PPSA albo o stwierdzenie jej nieważności na podstawie art. 145 § 1 pkt 2 PPSA, jeżeli zachodzą przesłanki z art. 156 KPA.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy wyczerpałeś środki zaskarżenia: odwołanie, zażalenie lub ponaglenie, jeżeli przysługiwały (art. 52 § 1 i 2 PPSA).',
      'Policz 30 dni od doręczenia rozstrzygnięcia (art. 53 § 1 PPSA); termin może być zachowany także przy wniesieniu skargi wprost do sądu (art. 53 § 4 PPSA).',
      'Wskaż sąd właściwy ze względu na siedzibę organu (art. 13 § 2 PPSA).',
      'Złóż skargę za pośrednictwem organu, którego działanie zaskarżasz (art. 54 § 1 PPSA).',
      'Pamiętaj, że wniesienie skargi nie wstrzymuje wykonania aktu lub czynności (art. 61 § 1 PPSA); rozważ odrębny wniosek o wstrzymanie.',
      'Sprawdź wymagania pisma i opłatę sądową; możliwe jest zwolnienie lub prawo pomocy (art. 230 i 239–247 PPSA).'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'adm-wstrzymanie-wykonania',
    category: 'Administracja',
    title: 'Wniosek o wstrzymanie wykonania decyzji',
    description:
      'Wniosek o wstrzymanie wykonania decyzji w zależności od trybu: odwołanie, zażalenie, wznowienie, stwierdzenie nieważności albo skarga do WSA. Wybierz właściwy tryb i sprawdź, czy wstrzymanie jest dopuszczalne.',
    sourceType: 'editorial_derived',
    sourceUrl: KPA_URL,
    sourceLabel: KPA_LABEL,
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpa', actShort: 'KPA', article: '130' },
      { actSlug: 'kpa', actShort: 'KPA', article: '135' },
      { actSlug: 'kpa', actShort: 'KPA', article: '143' },
      { actSlug: 'kpa', actShort: 'KPA', article: '152' },
      { actSlug: 'kpa', actShort: 'KPA', article: '159' },
      { actSlug: 'ppsa', actShort: 'PPSA', article: '61' }
    ],
    authority: 'Organ prowadzący postępowanie lub organ, który wydał decyzję; po przekazaniu skargi do WSA — sąd (art. 61 § 2–3 PPSA)',
    deadline:
      'Złóż wniosek niezwłocznie po powstaniu potrzeby wstrzymania. W odwołaniu terminowe wniesienie odwołania samo wstrzymuje wykonanie, chyba że zachodzą wyjątki z art. 130 § 3 KPA.',
    risk: 'high',
    attachments: ['Kopia decyzji', 'Dowód złożenia odwołania, zażalenia lub skargi', 'Dokumenty wykazujące ryzyko szkody', 'Ewentualne pełnomocnictwo'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa strony', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ', hint: 'Organ, do którego kierujesz wniosek.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura decyzji', hint: '', type: 'text', required: true },
      { id: 'dataDecyzji', label: 'Data decyzji', hint: '', type: 'date', required: true },
      {
        id: 'tryb',
        label: 'Tryb',
        hint: 'Wybierz etap, na którym jesteś.',
        type: 'select',
        required: true,
        options: ['odwołanie', 'zażalenie', 'wznowienie postępowania', 'stwierdzenie nieważności', 'skarga do WSA']
      },
      { id: 'okolicznosci', label: 'Okoliczności uzasadniające', hint: 'Opisz ryzyko szkody lub trudnych do odwrócenia skutków.', type: 'textarea', required: true },
      { id: 'szkoda', label: 'Rodzaj szkody', hint: 'Wskaż, jaka szkoda powstanie, jeżeli decyzja zostanie wykonana.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => {
      const tryb = values.tryb || 'odwołanie';
      let podstawa = 'art. 135 Kodeksu postępowania administracyjnego';
      let wyjasnienie = 'Wnoszę o wstrzymanie natychmiastowego wykonania decyzji. Jeżeli decyzji nie nadano rygoru natychmiastowej wykonalności i nie podlega ona natychmiastowemu wykonaniu z mocy ustawy, wykonanie jest już wstrzymane na podstawie art. 130 § 2 KPA.';
      if (tryb === 'zażalenie') {
        podstawa = 'art. 143 Kodeksu postępowania administracyjnego';
        wyjasnienie = 'Wnoszę o wstrzymanie wykonania postanowienia. Wniesienie zażalenia nie wstrzymuje wykonania, ale organ, który wydał postanowienie, może je wstrzymać, gdy uzna to za uzasadnione.';
      } else if (tryb === 'wznowienie postępowania') {
        podstawa = 'art. 152 Kodeksu postępowania administracyjnego';
        wyjasnienie = 'Wnoszę o wstrzymanie wykonania decyzji, ponieważ okoliczności sprawy wskazują na prawdopodobieństwo jej uchylenia w wyniku wznowienia postępowania.';
      } else if (tryb === 'stwierdzenie nieważności') {
        podstawa = 'art. 159 Kodeksu postępowania administracyjnego';
        wyjasnienie = 'Wnoszę o wstrzymanie wykonania decyzji, ponieważ zachodzi prawdopodobieństwo, że jest dotknięta wadą z art. 156 § 1 KPA.';
      } else if (tryb === 'skarga do WSA') {
        podstawa = 'art. 61 § 2 i § 3 Prawa o postępowaniu przed sądami administracyjnymi';
        wyjasnienie = 'Wnoszę o wstrzymanie wykonania decyzji. Wniesienie skargi samo nie wstrzymuje wykonania (art. 61 § 1 PPSA); organ może wstrzymać wykonanie na podstawie art. 61 § 2, a po przekazaniu skargi sąd może to uczynić na podstawie art. 61 § 3 PPSA.';
      }
      return `${COMMON(values)}

${v(values, 'organ', 'organ')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura decyzji')}

WNIOSEK O WSTRZYMANIE WYKONANIA DECYZJI

Na podstawie ${podstawa} wnoszę o wstrzymanie wykonania decyzji z dnia ${v(values, 'dataDecyzji', 'data decyzji')}, sygn. ${v(values, 'sygnatura', 'sygnatura decyzji')}.

${wyjasnienie}

Okoliczności uzasadniające:
${v(values, 'okolicznosci', 'okoliczności uzasadniające')}

Rodzaj szkody:
${v(values, 'szkoda', 'rodzaj szkody')}${SIGN(values)}`;
    },
    checklist: [
      'Sprawdź, czy decyzji nadano rygor natychmiastowej wykonalności albo czy podlega natychmiastowemu wykonaniu z mocy ustawy (art. 130 § 3 KPA).',
      'W odwołaniu terminowe wniesienie odwołania zwykle wstrzymuje wykonanie; nie składaj wniosku bez sprawdzenia tego skutku (art. 130 § 2 KPA).',
      'W skardze do WSA wskaż niebezpieczeństwo wyrządzenia znacznej szkody lub trudnych do odwrócenia skutków (art. 61 § 3 PPSA).',
      'Pamiętaj, że odmowa wstrzymania przez organ nie pozbawia możliwości złożenia wniosku do sądu (art. 61 § 3 PPSA).',
      'W wznowieniu i stwierdzeniu nieważności wskaż prawdopodobieństwo uchylenia decyzji (art. 152 i 159 KPA).'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'adm-sprzeciw-od-decyzji',
    category: 'Administracja',
    title: 'Sprzeciw od decyzji wydanej na podstawie art. 138 § 2 KPA',
    description:
      'Sprzeciw od decyzji organu odwoławczego wydanej na podstawie art. 138 § 2 KPA. To nie jest skarga do WSA; od takiej decyzji skarga nie przysługuje, a sprzeciw rozpoznaje sąd administracyjny.',
    sourceType: 'editorial_derived',
    sourceUrl: PPSA_URL,
    sourceLabel: PPSA_LABEL,
    license: LICENSE,
    legalBasis: [
      { actSlug: 'ppsa', actShort: 'PPSA', article: '3' },
      { actSlug: 'ppsa', actShort: 'PPSA', article: '64a' },
      { actSlug: 'ppsa', actShort: 'PPSA', article: '64b' },
      { actSlug: 'ppsa', actShort: 'PPSA', article: '64c' },
      { actSlug: 'ppsa', actShort: 'PPSA', article: '64e' },
      { actSlug: 'kpa', actShort: 'KPA', article: '138' }
    ],
    authority: 'Wojewódzki sąd administracyjny; sprzeciw wnosi się za pośrednictwem organu, którego decyzja jest przedmiotem sprzeciwu (art. 64c § 2 PPSA)',
    deadline: '14 dni od dnia doręczenia decyzji (art. 64c § 1 PPSA).',
    risk: 'high',
    attachments: ['Kopia decyzji', 'Dowód doręczenia', 'Kopia decyzji pierwszej instancji', 'Ewentualne pełnomocnictwo'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa strony', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'sad', label: 'Wojewódzki sąd administracyjny', hint: 'Sąd właściwy dla organu.', type: 'text', required: true },
      { id: 'organ', label: 'Organ, który wydał decyzję', hint: 'Organ odwoławczy, który wydał decyzję na podstawie art. 138 § 2 KPA.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura decyzji', hint: '', type: 'text', required: true },
      { id: 'dataDecyzji', label: 'Data decyzji', hint: '', type: 'date', required: true },
      { id: 'dataDoreczenia', label: 'Data doręczenia', hint: 'Od tej daty liczy się 14 dni.', type: 'date', required: true },
      { id: 'uzasadnienie', label: 'Uzasadnienie', hint: 'Wskaż, dlaczego nie było podstaw do wydania decyzji na podstawie art. 138 § 2 KPA.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

Do Wojewódzkiego Sądu Administracyjnego w ${v(values, 'sad', 'sąd')}
za pośrednictwem ${v(values, 'organ', 'organ, który wydał decyzję')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura decyzji')}

SPRZECIW OD DECYZJI

Na podstawie art. 64a Prawa o postępowaniu przed sądami administracyjnymi wnoszę sprzeciw od decyzji z dnia ${v(values, 'dataDecyzji', 'data decyzji')}, sygn. ${v(values, 'sygnatura', 'sygnatura decyzji')}, doręczonej mi w dniu ${v(values, 'dataDoreczenia', 'data doręczenia')}, wydanej przez ${v(values, 'organ', 'organ, który wydał decyzję')} na podstawie art. 138 § 2 Kodeksu postępowania administracyjnego.

Uzasadnienie:
${v(values, 'uzasadnienie', 'uzasadnienie')}

Wnoszę o uchylenie zaskarżonej decyzji.${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy decyzja została wydana na podstawie art. 138 § 2 KPA; tylko od takiej decyzji przysługuje sprzeciw (art. 64a PPSA).',
      'Nie wnoś skargi do WSA — od tej decyzji skarga nie przysługuje (art. 64a PPSA).',
      'Zachowaj 14-dniowy termin od doręczenia decyzji (art. 64c § 1 PPSA).',
      'Wnieś sprzeciw za pośrednictwem organu, którego decyzja jest przedmiotem sprzeciwu (art. 64c § 2 PPSA).',
      'Sąd ocenia jedynie istnienie przesłanek do wydania decyzji z art. 138 § 2 KPA (art. 64e PPSA).',
      'Zachowaj kopię decyzji i dowód doręczenia.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'adm-wniosek-o-zwrot-wpisu',
    category: 'Administracja',
    title: 'Wniosek o zwrot wpisu sądowego',
    description:
      'Wniosek o zwrot wpisu sądowego w postępowaniu przed WSA. Dotyczy wpisu, nie opłaty skarbowej; zwrot następuje z urzędu w przypadkach z art. 232 § 1 PPSA.',
    sourceType: 'editorial_derived',
    sourceUrl: PPSA_URL,
    sourceLabel: PPSA_LABEL,
    license: LICENSE,
    legalBasis: [
      { actSlug: 'ppsa', actShort: 'PPSA', article: '230' },
      { actSlug: 'ppsa', actShort: 'PPSA', article: '232' }
    ],
    authority: 'Wojewódzki sąd administracyjny, który pobrał wpis',
    deadline: 'Brak terminu ustawowego na złożenie przypomnienia; zwrot następuje z urzędu w przypadkach z art. 232 § 1 PPSA. Złóż pismo po cofnięciu, odrzuceniu albo uwzględnieniu zażalenia.',
    risk: 'standard',
    attachments: ['Dowód uiszczenia wpisu', 'Kopia pisma, od którego pobrano wpis', 'Postanowienie o odrzuceniu, cofnięciu albo uwzględnieniu zażalenia'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa strony', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'sad', label: 'Wojewódzki sąd administracyjny', hint: 'Sąd, który pobrał wpis.', type: 'text', required: true },
      { id: 'sygnatura', label: 'Sygnatura sprawy', hint: '', type: 'text', required: true },
      {
        id: 'podstawa',
        label: 'Podstawa zwrotu',
        hint: 'Wybierz właściwy przypadek z art. 232 § 1 PPSA.',
        type: 'select',
        required: true,
        options: ['odrzucenie skargi', 'cofnięcie skargi przed rozpoczęciem rozprawy', 'uwzględnienie zażalenia']
      },
      { id: 'dataPisma', label: 'Data pisma, od którego pobrano wpis', hint: '', type: 'date', required: true },
      { id: 'kwota', label: 'Kwota wpisu', hint: 'Wpisz kwotę ui szczoną tytułem wpisu.', type: 'text', required: true },
      { id: 'dowod', label: 'Dowód uiszczenia', hint: 'Opisz dowód wpłaty dołączony do pisma.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => {
      const podstawa = values.podstawa || 'odrzucenie skargi';
      let opis = 'skarga została odrzucona';
      let punkt = '1';
      if (podstawa === 'cofnięcie skargi przed rozpoczęciem rozprawy') {
        opis = 'skarga została cofnięta przed dniem rozpoczęcia rozprawy';
        punkt = '1';
      } else if (podstawa === 'uwzględnienie zażalenia') {
        opis = 'zażalenie zostało uwzględnione';
        punkt = '2';
      }
      return `${COMMON(values)}

Do Wojewódzkiego Sądu Administracyjnego w ${v(values, 'sad', 'sąd')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura sprawy')}

WNIOSEK O ZWROT WPISU SĄDOWEGO

Na podstawie art. 232 § 1 pkt ${punkt} Prawa o postępowaniu przed sądami administracyjnymi wnoszę o zwrot wpisu sądowego w kwocie ${v(values, 'kwota', 'kwota wpisu')}, uiszczonego od pisma z dnia ${v(values, 'dataPisma', 'data pisma, od którego pobrano wpis')}, ponieważ ${opis}.

Dowód uiszczenia:
${v(values, 'dowod', 'dowód uiszczenia')}${SIGN(values)}`;
    },
    checklist: [
      'Sprawdź, czy wpis został rzeczywiście uiszczony; bez wpłaty nie ma czego zwracać.',
      'Wskaż właściwą podstawę z art. 232 § 1 PPSA: odrzucenie/cofnięcie przed rozprawą albo uwzględnienie zażalenia.',
      'Dołącz dowód uiszczenia wpisu i kopię pisma, od którego go pobrano.',
      'Pamiętaj, że to nie jest wniosek o zwrot opłaty skarbowej — PPSA reguluje wpis sądowy.',
      'Zachowaj kopię wniosku i potwierdzenie złożenia.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'adm-skarga-na-bezczynnosc',
    category: 'Administracja',
    title: 'Skarga do WSA na bezczynność lub przewlekłe prowadzenie postępowania',
    description:
      'Skarga na bezczynność lub przewlekłość po wniesieniu ponaglenia. Wzór obejmuje żądania z art. 149 PPSA; skargę można wnieść w każdym czasie po ponagleniu.',
    sourceType: 'editorial_derived',
    sourceUrl: PPSA_URL,
    sourceLabel: PPSA_LABEL,
    license: LICENSE,
    legalBasis: [
      { actSlug: 'ppsa', actShort: 'PPSA', article: '3' },
      { actSlug: 'ppsa', actShort: 'PPSA', article: '53' },
      { actSlug: 'ppsa', actShort: 'PPSA', article: '149' },
      { actSlug: 'kpa', actShort: 'KPA', article: '37' }
    ],
    authority: 'Wojewódzki sąd administracyjny właściwy ze względu na siedzibę organu; skargę wnosi się za pośrednictwem organu (art. 13 § 2 i art. 54 § 1 PPSA)',
    deadline:
      'Skargę na bezczynność lub przewlekłe prowadzenie postępowania można wnieść w każdym czasie po wniesieniu ponaglenia do właściwego organu (art. 53 § 2b PPSA).',
    risk: 'high',
    attachments: ['Kopia wniosku wszczynającego sprawę', 'Kopia ponaglenia', 'Dowód wniesienia ponaglenia', 'Korespondencja z organem', 'Ewentualne pełnomocnictwo'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa skarżącego', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'sad', label: 'Wojewódzki sąd administracyjny', hint: 'Sąd właściwy dla siedziby organu.', type: 'text', required: true },
      { id: 'organ', label: 'Organ', hint: 'Organ, którego bezczynność jest przedmiotem skargi.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura sprawy', hint: '', type: 'text', required: true },
      { id: 'dataWniosku', label: 'Data wniosku wszczynającego sprawę', hint: '', type: 'date', required: true },
      { id: 'dataPonaglenia', label: 'Data ponaglenia', hint: 'Skarga jest możliwa po wniesieniu ponaglenia.', type: 'date', required: true },
      { id: 'bezczynnosc', label: 'Opis bezczynności lub przewlekłości', hint: 'Wskaż, jakie czynności organu brakuje i od kiedy.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

Do Wojewódzkiego Sądu Administracyjnego w ${v(values, 'sad', 'sąd')}
za pośrednictwem ${v(values, 'organ', 'organ')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura sprawy')}

SKARGA NA BEZCZYNNOŚĆ LUB PRZEWLEKŁE PROWADZENIE POSTĘPOWANIA

Na podstawie art. 3 § 2 pkt 8, art. 53 § 2b i art. 149 Prawa o postępowaniu przed sądami administracyjnymi wnoszę skargę na bezczynność albo przewlekłe prowadzenie postępowania przez ${v(values, 'organ', 'organ')} w sprawie o sygn. ${v(values, 'sygnatura', 'sygnatura sprawy')}, wszczętej na moje żądanie w dniu ${v(values, 'dataWniosku', 'data wniosku wszczynającego sprawę')}.

Ponaglenie wniosłem w dniu ${v(values, 'dataPonaglenia', 'data ponaglenia')}.

Opis bezczynności lub przewlekłości:
${v(values, 'bezczynnosc', 'opis bezczynności lub przewlekłości')}

Wnoszę o:
1) stwierdzenie, że organ dopuścił się bezczynności albo przewlekłego prowadzenia postępowania (art. 149 § 1 pkt 3 PPSA);
2) zobowiązanie organu do wydania decyzji albo dokonania czynności w określonym terminie (art. 149 § 1 pkt 1 PPSA);
3) stwierdzenie, czy bezczynność lub przewlekłość miały miejsce z rażącym naruszeniem prawa (art. 149 § 1a PPSA);
4) rozważenie grzywny lub sumy pieniężnej na podstawie art. 149 § 2 PPSA.${SIGN(values)}`,
    checklist: [
      'Najpierw złóż ponaglenie do właściwego organu; skarga na bezczynność jest możliwa po jego wniesieniu (art. 53 § 2b PPSA).',
      'Wskaż, jakiej konkretnej czynności organ nie dokonał i od kiedy; nie wystarczy ogólne stwierdzenie, że sprawa trwa długo.',
      'Dołącz kopię ponaglenia i dowód jego wniesienia.',
      'Pamiętaj, że sąd nie zawsze zastępuje organ w rozstrzygnięciu sprawy; może zobowiązać organ do działania (art. 149 § 1 PPSA).',
      'Sprawdź, czy nie zachodzą szczególne wyłączenia lub terminy wynikające z przepisów odrębnych.',
      'Zachowaj komplet korespondencji z organem.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current',
    caseAnchors: [NSA_III_OSK_2195_22]
  },
  {
    id: 'adm-wniosek-o-ponowne-rozpatrzenie',
    category: 'Administracja',
    title: 'Wniosek o ponowne rozpatrzenie sprawy',
    description:
      'Wniosek dla decyzji wydanej w pierwszej instancji przez ministra lub samorządowe kolegium odwoławcze, od której nie służy odwołanie. Do wniosku stosuje się odpowiednio przepisy o odwołaniach.',
    sourceType: 'editorial_derived',
    sourceUrl: KPA_URL,
    sourceLabel: KPA_LABEL,
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpa', actShort: 'KPA', article: '127' },
      { actSlug: 'kpa', actShort: 'KPA', article: '129' }
    ],
    authority: 'Ten sam organ, który wydał decyzję (art. 127 § 3 KPA)',
    deadline:
      'Do wniosku stosuje się odpowiednio przepisy o odwołaniach (art. 127 § 3 KPA), w tym 14-dniowy termin z art. 129 § 2 KPA, chyba że przepis szczególny stanowi inaczej (art. 129 § 3 KPA).',
    risk: 'elevated',
    attachments: ['Kopia decyzji', 'Dowód doręczenia', 'Dokumenty potwierdzające zarzuty', 'Ewentualne pełnomocnictwo'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa strony', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ, który wydał decyzję', hint: 'Minister albo samorządowe kolegium odwoławcze.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura decyzji', hint: '', type: 'text', required: true },
      { id: 'dataDecyzji', label: 'Data decyzji', hint: '', type: 'date', required: true },
      { id: 'dataDoreczenia', label: 'Data doręczenia', hint: '', type: 'date', required: true },
      { id: 'zarzuty', label: 'Zarzuty i uzasadnienie', hint: 'Wskaż, dlaczego decyzja jest błędna.', type: 'textarea', required: true },
      { id: 'zadanie', label: 'Żądanie', hint: 'np. uchylenie albo zmiana decyzji.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ, który wydał decyzję')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura decyzji')}

WNIOSEK O PONOWNE ROZPATRZENIE SPRAWY

Na podstawie art. 127 § 3 Kodeksu postępowania administracyjnego wnoszę o ponowne rozpatrzenie sprawy zakończonej decyzją z dnia ${v(values, 'dataDecyzji', 'data decyzji')}, sygn. ${v(values, 'sygnatura', 'sygnatura decyzji')}, doręczoną mi w dniu ${v(values, 'dataDoreczenia', 'data doręczenia')}.

Zarzuty:
${v(values, 'zarzuty', 'zarzuty i uzasadnienie')}

Wnoszę o ${v(values, 'zadanie', 'żądanie')}.${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy decyzję wydał minister albo samorządowe kolegium odwoławcze; tylko wtedy art. 127 § 3 KPA wyłącza odwołanie.',
      'Nie składaj tego wniosku od zwykłej decyzji organu gminy — tam przysługuje odwołanie.',
      'Zachowaj 14-dniowy termin, chyba że przepis szczególny stanowi inaczej (art. 127 § 3 i art. 129 KPA).',
      'Pamiętaj, że skarga do WSA na decyzję ministra lub SKO jest możliwa bez tego wniosku (art. 52 § 3 PPSA), z wyjątkami wskazanymi w tym przepisie.',
      'Wskaż konkretne zarzuty; samo niezadowolenie nie wystarcza.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'adm-uzupelnienie-sprostowanie-decyzji',
    category: 'Administracja',
    title: 'Wniosek o uzupełnienie lub sprostowanie decyzji',
    description:
      'Wniosek o uzupełnienie decyzji lub sprostowanie pouczenia (art. 111 KPA) albo o sprostowanie oczywistej omyłki (art. 113 KPA). Nie służy do zmiany merytorycznego rozstrzygnięcia.',
    sourceType: 'editorial_derived',
    sourceUrl: KPA_URL,
    sourceLabel: KPA_LABEL,
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpa', actShort: 'KPA', article: '111' },
      { actSlug: 'kpa', actShort: 'KPA', article: '112' },
      { actSlug: 'kpa', actShort: 'KPA', article: '113' }
    ],
    authority: 'Organ administracji publicznej, który wydał decyzję',
    deadline:
      'Uzupełnienie decyzji lub sprostowanie pouczenia — 14 dni od doręczenia lub ogłoszenia decyzji (art. 111 § 1 KPA). Sprostowanie oczywistej omyłki — złóż niezwłocznie; art. 113 KPA nie określa terminu.',
    risk: 'standard',
    attachments: ['Kopia decyzji', 'Dowód doręczenia', 'Dokumenty wskazujące omawianą omyłkę lub brak'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa strony', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ', hint: 'Organ, który wydał decyzję.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura decyzji', hint: '', type: 'text', required: true },
      { id: 'dataDecyzji', label: 'Data decyzji', hint: '', type: 'date', required: true },
      {
        id: 'rodzaj',
        label: 'Rodzaj wniosku',
        hint: 'Wybierz właściwy tryb.',
        type: 'select',
        required: true,
        options: [
          'uzupełnienie rozstrzygnięcia decyzji (art. 111 § 1 KPA)',
          'sprostowanie pouczenia o odwołaniu lub skardze (art. 111 § 1 KPA)',
          'sprostowanie oczywistej omyłki (art. 113 § 1 KPA)'
        ]
      },
      { id: 'omowienie', label: 'Czego dotyczy wniosek', hint: 'Wskaż brakujące rozstrzygnięcie, błędne pouczenie albo omyłkę.', type: 'textarea', required: true },
      { id: 'uzasadnienie', label: 'Uzasadnienie', hint: 'Wyjaśnij, dlaczego poprawka jest konieczna.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => {
      const rodzaj = values.rodzaj || 'uzupełnienie rozstrzygnięcia decyzji (art. 111 § 1 KPA)';
      const podstawa = rodzaj.includes('art. 113') ? 'art. 113 § 1' : 'art. 111 § 1';
      return `${COMMON(values)}

${v(values, 'organ', 'organ')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura decyzji')}

WNIOSEK O UZUPEŁNIENIE LUB SPROSTOWANIE DECYZJI

Na podstawie ${podstawa} Kodeksu postępowania administracyjnego wnoszę o ${v(values, 'rodzaj', 'rodzaj wniosku')} w decyzji z dnia ${v(values, 'dataDecyzji', 'data decyzji')}, sygn. ${v(values, 'sygnatura', 'sygnatura decyzji')}.

Czego dotyczy wniosek:
${v(values, 'omowienie', 'czego dotyczy wniosek')}

Uzasadnienie:
${v(values, 'uzasadnienie', 'uzasadnienie')}

${rodzaj.includes('art. 113') ? 'Wnoszę o wydanie postanowienia o sprostowaniu; na postanowienie służy zażalenie (art. 113 § 3 KPA).' : 'Wnoszę o wydanie postanowienia o uzupełnieniu albo odmowie uzupełnienia; termin odwołania biegnie od doręczenia postanowienia (art. 111 § 1b i § 2 KPA).'}${SIGN(values)}`;
    },
    checklist: [
      'Art. 111 KPA służy uzupełnieniu rozstrzygnięcia lub sprostowaniu pouczenia, a nie zmianie treści decyzji.',
      'Zachowaj 14-dniowy termin z art. 111 § 1 KPA, liczony od doręczenia lub ogłoszenia decyzji.',
      'Art. 113 KPA dotyczy błędów pisarskich, rachunkowych i innych oczywistych omyłek — nie zmiany rozstrzygnięcia.',
      'Pamiętaj, że uzupełnienie lub odmowa uzupełnienia następuje w formie postanowienia (art. 111 § 1b KPA).',
      'Na postanowienie o sprostowaniu lub wyjaśnieniu służy zażalenie (art. 113 § 3 KPA).'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'adm-wniosek-o-zawieszenie-postepowania',
    category: 'Administracja',
    title: 'Wniosek o zawieszenie postępowania',
    description:
      'Wniosek o zawieszenie postępowania na żądanie strony w trybie art. 98 § 1 KPA. Organ może zawiesić postępowanie, jeżeli nie sprzeciwiają się temu inne strony i nie zagraża to interesowi społecznemu.',
    sourceType: 'editorial_derived',
    sourceUrl: KPA_URL,
    sourceLabel: KPA_LABEL,
    license: LICENSE,
    legalBasis: [{ actSlug: 'kpa', actShort: 'KPA', article: '98' }],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline:
      'Brak sztywnego terminu; złóż wniosek przed rozstrzygnięciem sprawy. Jeżeli w ciągu 3 lat od zawieszenia żadna strona nie zwróci się o podjęcie postępowania, żądanie wszczęcia uważa się za wycofane (art. 98 § 2 KPA).',
    risk: 'standard',
    attachments: ['Ewentualne pełnomocnictwo', 'Dokumenty wskazujące przyczynę zawieszenia'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa strony', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura sprawy', hint: '', type: 'text', required: true },
      { id: 'przyczyna', label: 'Przyczyna zawieszenia', hint: 'Wyjaśnij, dlaczego zawieszenie jest uzasadnione.', type: 'textarea', required: true },
      { id: 'stanowiska', label: 'Stanowiska innych stron', hint: 'Wskaż, czy inne strony się sprzeciwiają; jeżeli nie wiesz, napisz to wprost.', type: 'textarea', required: false },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura sprawy')}

WNIOSEK O ZAWIESZENIE POSTĘPOWANIA

Na podstawie art. 98 § 1 Kodeksu postępowania administracyjnego wnoszę o zawieszenie postępowania wszczętego na moje żądanie.

Przyczyna zawieszenia:
${v(values, 'przyczyna', 'przyczyna zawieszenia')}

Stanowiska innych stron:
${v(values, 'stanowiska', 'stanowiska innych stron')}

Wnoszę o zawieszenie postępowania. Jeżeli organ stwierdzi sprzeciw innej strony albo zagrożenie interesu społecznego, proszę o odmowę z uzasadnieniem.${SIGN(values)}`,
    checklist: [
      'Pamiętaj, że organ może zawiesić postępowanie tylko na żądanie strony, która wszczęła sprawę, jeżeli inne strony się nie sprzeciwiają i nie zagraża to interesowi społecznemu (art. 98 § 1 KPA).',
      'Wskaż konkretną przyczynę zawieszenia; ogólne stwierdzenie, że sprawa może poczekać, nie wystarcza.',
      'Sprawdź stanowiska innych stron; jeżeli nie są znane, napisz to wprost.',
      'Po 3 latach od zawieszenia bez wniosku o podjęcie postępowania żądanie wszczęcia uważa się za wycofane (art. 98 § 2 KPA).',
      'Zachowaj kopię wniosku i potwierdzenie złożenia.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'adm-wniosek-o-umorzenie-postepowania',
    category: 'Administracja',
    title: 'Wniosek o umorzenie postępowania',
    description:
      'Wniosek o umorzenie postępowania z powodu bezprzedmiotowości (art. 105 § 1 KPA) albo na żądanie strony (art. 105 § 2 KPA). W drugim przypadku potrzebne jest stanowisko innych stron i brak sprzeczności z interesem społecznym.',
    sourceType: 'editorial_derived',
    sourceUrl: KPA_URL,
    sourceLabel: KPA_LABEL,
    license: LICENSE,
    legalBasis: [{ actSlug: 'kpa', actShort: 'KPA', article: '105' }],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline: 'Brak sztywnego terminu; złóż wniosek przed rozstrzygnięciem sprawy.',
    risk: 'standard',
    attachments: ['Ewentualne pełnomocnictwo', 'Dokumenty wskazujące bezprzedmiotowość lub stanowiska stron'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa strony', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura sprawy', hint: '', type: 'text', required: true },
      {
        id: 'podstawa',
        label: 'Podstawa umorzenia',
        hint: 'Wybierz właściwy tryb.',
        type: 'select',
        required: true,
        options: ['art. 105 § 1 — postępowanie stało się bezprzedmiotowe', 'art. 105 § 2 — wniosek strony, bez sprzeciwu innych stron']
      },
      { id: 'uzasadnienie', label: 'Uzasadnienie', hint: 'Przy § 1 opisz bezprzedmiotowość; przy § 2 wskaż brak sprzeciwu i interes społeczny.', type: 'textarea', required: true },
      { id: 'stanowiska', label: 'Stanowiska innych stron', hint: 'Wskaż, czy inne strony się sprzeciwiają; jeżeli nie wiesz, napisz to wprost.', type: 'textarea', required: false },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura sprawy')}

WNIOSEK O UMORZENIE POSTĘPOWANIA

Na podstawie ${v(values, 'podstawa', 'podstawa umorzenia')} Kodeksu postępowania administracyjnego wnoszę o umorzenie postępowania w sprawie o sygn. ${v(values, 'sygnatura', 'sygnatura sprawy')}.

Uzasadnienie:
${v(values, 'uzasadnienie', 'uzasadnienie')}

Stanowiska innych stron:
${v(values, 'stanowiska', 'stanowiska innych stron')}

Wnoszę o wydanie decyzji o umorzeniu postępowania.${SIGN(values)}`,
    checklist: [
      'Art. 105 § 1 KPA dotyczy bezprzedmiotowości postępowania; § 2 — umorzenia na wniosek strony.',
      'Przy art. 105 § 2 wskaż, że inne strony się nie sprzeciwiają i że umorzenie nie jest sprzeczne z interesem społecznym.',
      'Pamiętaj, że umorzenie na wniosek nie jest automatyczne — organ ocenia przesłanki.',
      'Wskaż konkretne fakty; ogólne stwierdzenie, że nie chcesz dalej prowadzić sprawy, nie wystarcza.',
      'Zachowaj kopię wniosku i potwierdzenie złożenia.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'adm-zwrot-kosztow-blednego-wezwania',
    category: 'Administracja',
    title: 'Wniosek o zwrot kosztów błędnego wezwania',
    description:
      'Wniosek o przyznanie kosztów podróży i innych należności z powodu osobistego stawiennictwa, do którego strona została błędnie wezwana bez własnej winy. Nie obejmuje opłaty skarbowej ani innych opłat o odrębnej podstawie.',
    sourceType: 'editorial_derived',
    sourceUrl: KPA_URL,
    sourceLabel: KPA_LABEL,
    license: LICENSE,
    legalBasis: [
      { actSlug: 'kpa', actShort: 'KPA', article: '56' },
      { actSlug: 'kpa', actShort: 'KPA', article: '266' }
    ],
    authority: 'Organ administracji publicznej, przed którym toczy się postępowanie',
    deadline:
      'Żądanie przyznania należności należy zgłosić przed wydaniem decyzji, pod rygorem utraty roszczenia (art. 56 § 2 KPA).',
    risk: 'standard',
    attachments: ['Kopia wezwania', 'Dowody kosztów (bilety, rachunki, potwierdzenia opłat)', 'Dowód stawiennictwa', 'Ewentualne pełnomocnictwo'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa strony', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ', hint: 'Organ, który wezwał.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura sprawy', hint: '', type: 'text', required: true },
      { id: 'dataWezwania', label: 'Data wezwania', hint: '', type: 'date', required: true },
      { id: 'trescWezwania', label: 'Treść wezwania', hint: 'Wskaż, dlaczego wezwanie było błędne.', type: 'textarea', required: true },
      { id: 'koszt', label: 'Kwota i rodzaj kosztów', hint: 'np. koszt podróży, noclegu, utraconego zarobku — tylko należności przewidziane przepisami.', type: 'textarea', required: true },
      { id: 'dowody', label: 'Dowody kosztów', hint: 'Wskaż bilety, rachunki i potwierdzenia.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura sprawy')}

WNIOSEK O ZWROT KOSZTÓW BŁĘDNEGO WEZWANIA

Na podstawie art. 56 § 1 Kodeksu postępowania administracyjnego wnoszę o przyznanie kosztów podróży i innych należności związanych z osobistym stawiennictwem, do którego zostałam/em błędnie wezwana/y bez własnej winy.

Wezwanie z dnia ${v(values, 'dataWezwania', 'data wezwania')}:
${v(values, 'trescWezwania', 'treść wezwania')}

Poniesione koszty:
${v(values, 'koszt', 'kwota i rodzaj kosztów')}

Dowody:
${v(values, 'dowody', 'dowody kosztów')}

Żądanie zgłaszam przed wydaniem decyzji (art. 56 § 2 KPA).${SIGN(values)}`,
    checklist: [
      'Wskaż, dlaczego wezwanie było błędne i że stawiennictwo nastąpiło bez Twojej winy (art. 56 § 1 KPA).',
      'Zgłoś żądanie przed wydaniem decyzji; po tym terminie roszczenie może wygasnąć (art. 56 § 2 KPA).',
      'Dołącz dowody kosztów: bilety, rachunki, potwierdzenia opłat.',
      'Pamiętaj, że wzór dotyczy kosztów błędnego wezwania, a nie zwrotu opłaty skarbowej — ta ma odrębną podstawę.',
      'Organ może dochodzić zwrotu od pracownika w trybie art. 266 KPA; to nie zastępuje Twojego żądania wobec organu.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  }
];
