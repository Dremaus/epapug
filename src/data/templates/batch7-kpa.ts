import type { LetterTemplate, TemplateField } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 7 (sesja 7, 2026-12-05): Kodeks postępowania administracyjnego.
 *
 * Zasady partii:
 * - każdy citation wskazuje artykuł obecny w public/corpus/acts/kpa.json;
 * - numery z literą (np. 122f, 127a) zapisujemy bez indeksu górnego;
 * - nie podajemy kwot ani opłat — KPA ich nie reguluje w tych trybach;
 * - ryzyko „standard” przy dowodach, informacji i pismach organizacyjnych,
 *   „elevated” przy pismach dotyczących decyzji, ugody i terminów.
 *
 * Świadome rozróżnienia od istniejących wzorów:
 * - „pełnomocnictwo procesowe” (batch5-official.ts) dotyczy postępowania
 *   cywilnego; tutaj zgłoszenie pełnomocnika w postępowaniu administracyjnym
 *   (art. 32–33 i 40 KPA);
 * - „przesłuchanie świadka” (batch5-kpa.ts) dotyczy świadka; tutaj
 *   przesłuchanie strony (art. 86 KPA);
 * - „przeprowadzenie rozprawy” (batch5-kpa.ts) dotyczy wyznaczenia rozprawy;
 *   tutaj odroczenie już wyznaczonej rozprawy (art. 94 § 2 KPA);
 * - „mediacja” (batch5-kpa.ts) jest odrębną instytucją; tutaj ugoda
 *   administracyjna i termin do jej zawarcia (art. 114–118 KPA);
 * - „cofnięcie odwołania” (batch6-kpa.ts) dotyczy odwołania już wniesionego;
 *   tutaj zrzeczenie się prawa do wniesienia odwołania (art. 127a KPA);
 * - „wniosek dowodowy” (administrative.ts) dotyczy pierwszej instancji; tutaj
 *   dodatkowe postępowanie dowodowe przed organem odwoławczym (art. 136 KPA);
 * - „zwrot kosztów błędnego wezwania” (administrative.ts) dotyczy art. 56 i 266
 *   KPA; tutaj zwolnienie od ponoszenia opłat i kosztów (art. 267 KPA);
 * - „zaświadczenie” (administrative.ts) dotyczy art. 217 KPA; tutaj
 *   zaświadczenie o milczącym załatwieniu sprawy (art. 122f KPA).
 */

const BATCH = '2026-12-05-s7';
const KPA = 'https://api.sejm.gov.pl/eli/acts/DU/2025/1691/text.pdf?type=T';
const KPA_LABEL = 'Kodeks postępowania administracyjnego — tekst jednolity (ISAP, Dz.U. 2025 poz. 1691)';

const kpa = (article: string) => ({ actSlug: 'kpa', actShort: 'KPA', article });

function f(
  id: string,
  label: string,
  hint: string,
  type: TemplateField['type'] = 'textarea',
  options?: string[]
): TemplateField {
  return { id, label, hint, type, required: true, ...(options ? { options } : {}) };
}

export const BATCH7_KPA: LetterTemplate[] = [
  buildTemplate({
    id: 'adm7-kpa-zgloszenie-pelnomocnika',
    category: 'Administracja',
    title: 'Zgłoszenie pełnomocnika w postępowaniu administracyjnym',
    description:
      'Pismo zgłaszające pełnomocnika do udziału w postępowaniu i wskazujące adres do doręczeń. Pełnomocnictwo musi być udzielone na piśmie lub zgłoszone do protokołu, a pełnomocnik dołącza oryginał albo urzędowo poświadczony odpis (art. 33 KPA).',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('32'), kpa('33'), kpa('40')],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline:
      'Brak sztywnego terminu — złóż zgłoszenie przed czynnością, w której pełnomocnik ma brać udział. Pełnomocnictwo powinno być udzielone na piśmie lub zgłoszone do protokołu, a pełnomocnik dołącza oryginał albo urzędowo poświadczony odpis (art. 33 § 2 i § 3 KPA). Po ustanowieniu pełnomocnika pisma doręcza się pełnomocnikowi (art. 40 § 2 KPA).',
    risk: 'standard',
    attachments: [
      'Oryginał lub urzędowo poświadczony odpis pełnomocnictwa',
      'Dokumenty potwierdzające umocowanie, jeżeli są wymagane',
      'Wskazanie adresu do doręczeń pełnomocnika'
    ],
    checklist: [
      'Wskaż, kogo ustanawiasz pełnomocnikiem, i podaj jego dane oraz adres do doręczeń (art. 33 § 1 i art. 40 § 2 KPA).',
      'Dołącz oryginał lub urzędowo poświadczony odpis pełnomocnictwa; adwokat, radca prawny, rzecznik patentowy i doradca podatkowy mogą sami uwierzytelnić odpis (art. 33 § 3 KPA).',
      'Opisz zakres umocowania precyzyjnie; nie zakładaj, że pełnomocnictwo ogólne obejmuje wszystkie czynności.',
      'Pamiętaj, że po ustanowieniu pełnomocnika pisma doręcza się pełnomocnikowi, a nie stronie (art. 40 § 2 KPA).',
      'Sprawdź, czy charakter czynności nie wymaga osobistego działania strony (art. 32 KPA).'
    ],
    heading: 'ZGŁOSZENIE PEŁNOMOCNIKA',
    intro:
      'Na podstawie art. 32 i art. 33 Kodeksu postępowania administracyjnego zgłaszam pełnomocnika do udziału w postępowaniu i wnoszę o doręczanie mu pism w sprawie.',
    sections: [
      {
        field: f('pelnomocnik', 'Pełnomocnik', 'Imię i nazwisko, adres, telefon i e-mail pełnomocnika.', 'text'),
        heading: 'Dane pełnomocnika'
      },
      {
        field: f(
          'zakres',
          'Zakres umocowania',
          'Wskaż sprawę i czynności, do których pełnomocnik jest umocowany; wpisz „wszystkie czynności w sprawie”, jeżeli umocowanie jest pełne.'
        ),
        heading: 'Zakres umocowania'
      },
      {
        field: f('adresDoreczen', 'Adres do doręczeń', 'Adres, na który organ ma doręczać pisma pełnomocnikowi.', 'text'),
        heading: 'Adres do doręczeń'
      },
      {
        field: f(
          'podstawaUmocowania',
          'Podstawa umocowania',
          'Wskaż, czy pełnomocnik jest adwokatem, radcą prawnym, rzecznikiem patentowym, doradcą podatkowym, czy inną osobą fizyczną.',
          'text'
        ),
        heading: 'Podstawa umocowania'
      }
    ],
    requests: [
      'przyjęcie zgłoszenia pełnomocnika do akt sprawy',
      'doręczanie pism pełnomocnikowi na wskazany adres (art. 40 § 2 KPA)',
      'zawiadamianie pełnomocnika o terminach czynności i rozpraw'
    ],
    note: 'Zgłoszenie pełnomocnika nie zmienia zakresu sprawy; pełnomocnik działa w granicach umocowania.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm7-kpa-wniosek-uznanie-za-strone',
    category: 'Administracja',
    title: 'Wniosek o uznanie za stronę postępowania administracyjnego',
    description:
      'Wniosek osoby, której interes prawny lub obowiązek może być dotknięty postępowaniem, o uznanie jej za stronę i doręczanie pism. Art. 28 KPA definiuje stronę; organ może odmówić, jeżeli interes jest tylko faktyczny.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('28'), kpa('29'), kpa('40')],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline:
      'Brak sztywnego terminu — złóż wniosek, gdy tylko dowiesz się o postępowaniu. Status strony wynika z art. 28 KPA; organ powinien zbadać, czy Twojego interesu prawnego lub obowiązku dotyczy postępowanie, i zawiadomić Cię o czynnościach.',
    risk: 'standard',
    attachments: [
      'Dokumenty wykazujące interes prawny lub obowiązek',
      'Kopia pisma lub ogłoszenia o postępowaniu',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wykaż interes prawny lub obowiązek, a nie tylko interes faktyczny; art. 28 KPA wymaga związku z Twoim interesem prawnym albo obowiązkiem.',
      'Wskaż, jakiej czynności organu żądasz albo jakie postępowanie Cię dotyczy.',
      'Dołącz dokumenty potwierdzające tytuł prawny, na przykład umowę, decyzję albo wpis w rejestrze.',
      'Zażądaj doręczania wszystkich pism i rozstrzygnięć; strona ma prawo udziału w postępowaniu.',
      'Jeżeli organ odmówi uznania za stronę, sprawdź, czy przysługuje zażalenie na postanowienie.'
    ],
    heading: 'WNIOSEK O UZNANIE ZA STRONĘ POSTĘPOWANIA',
    intro:
      'Na podstawie art. 28 Kodeksu postępowania administracyjnego wnoszę o uznanie mnie za stronę postępowania i doręczanie mi pism w sprawie.',
    sections: [
      {
        field: f('interes', 'Interes prawny lub obowiązek', 'Opisz, jaki interes prawny lub obowiązek łączy Cię ze sprawą; wskaż przepis lub stosunek prawny.'),
        heading: 'Interes prawny'
      },
      {
        field: f('zwiazek', 'Związek ze sprawą', 'Opisz, czego dotyczy postępowanie i w jaki sposób dotyka Twojej sytuacji prawnej.'),
        heading: 'Związek ze sprawą'
      },
      {
        field: f('dowody', 'Dowody', 'Wskaż dokumenty, wpisy i inne dowody potwierdzające interes prawny lub obowiązek.'),
        heading: 'Dowody'
      },
      {
        field: f('zadanie', 'Żądanie', 'Wskaż, czy żądasz uznania za stronę, doręczania pism, czy dopuszczenia do konkretnej czynności.'),
        heading: 'Żądanie'
      }
    ],
    requests: [
      'uznanie mnie za stronę postępowania (art. 28 KPA)',
      'doręczanie mi wszystkich pism i rozstrzygnięć w sprawie',
      'umożliwienie udziału w czynnościach i wypowiedzenia się co do zebranego materiału',
      'wydanie postanowienia w razie odmowy uznania za stronę'
    ],
    note: 'Status strony zależy od interesu prawnego lub obowiązku, a nie od samego zainteresowania sprawą.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm7-kpa-wniosek-przesluchanie-strony',
    category: 'Administracja',
    title: 'Wniosek o przesłuchanie strony w postępowaniu administracyjnym',
    description:
      'Wniosek o przesłuchanie strony, gdy po wyczerpaniu środków dowodowych lub z powodu ich braku pozostały niewyjaśnione fakty istotne dla rozstrzygnięcia. Art. 86 KPA pozwala organowi przesłuchać stronę; do przesłuchania stosuje się przepisy o świadkach z wyłączeniem środków przymusu.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('86'), kpa('78'), kpa('80')],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline:
      'Brak sztywnego terminu — zgłoś wniosek, gdy pojawią się fakty niewyjaśnione dotychczasowymi dowodami. Przesłuchanie strony jest możliwe, jeżeli po wyczerpaniu środków dowodowych lub z powodu ich braku pozostały niewyjaśnione fakty istotne dla rozstrzygnięcia (art. 86 KPA).',
    risk: 'standard',
    attachments: [
      'Wskazanie faktów wymagających wyjaśnienia',
      'Dokumenty, które mają być przedmiotem przesłuchania',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż fakty, które pozostają niewyjaśnione po przeprowadzeniu dotychczasowych dowodów (art. 86 KPA).',
      'Wyjaśnij, dlaczego przesłuchanie strony, a nie kolejny dowód z dokumentu lub świadka, jest potrzebne.',
      'Przygotuj pytania; przesłuchanie strony ma służyć wyjaśnieniu faktów, a nie ocenie prawnej.',
      'Pamiętaj, że do przesłuchania strony stosuje się przepisy o świadkach z wyłączeniem środków przymusu (art. 86 KPA).',
      'Zażądaj zawiadomienia o terminie i umożliwienia udziału pełnomocnika.'
    ],
    heading: 'WNIOSEK O PRZESŁUCHANIE STRONY',
    intro:
      'Na podstawie art. 86 Kodeksu postępowania administracyjnego wnoszę o przesłuchanie mnie jako strony w zakresie faktów niewyjaśnionych dotychczasowymi dowodami.',
    sections: [
      {
        field: f('fakty', 'Fakty niewyjaśnione', 'Opisz fakty istotne dla rozstrzygnięcia, których nie wyjaśniły dotychczasowe dowody.'),
        heading: 'Fakty'
      },
      {
        field: f('dotychczasoweDowody', 'Dotychczasowe dowody', 'Wskaż przeprowadzone dowody i wyjaśnij, dlaczego nie wystarczają.'),
        heading: 'Dotychczasowe dowody'
      },
      {
        field: f('pytania', 'Pytania do strony', 'Sformułuj pytania dotyczące faktów; każde powinno dotyczyć jednego zagadnienia.'),
        heading: 'Pytania'
      },
      {
        field: f('znaczenie', 'Znaczenie dla rozstrzygnięcia', 'Wyjaśnij, jak wyjaśnienie faktów wpłynie na rozstrzygnięcie sprawy.'),
        heading: 'Znaczenie'
      }
    ],
    requests: [
      'przeprowadzenie dowodu z przesłuchania strony (art. 86 KPA)',
      'zawiadomienie mnie o terminie i miejscu przesłuchania',
      'umożliwienie udziału pełnomocnika i zadawania pytań',
      'odnotowanie przebiegu przesłuchania w protokole'
    ],
    note: 'Przesłuchanie strony jest dowodem uzupełniającym; organ ocenia cały materiał na podstawie art. 80 KPA.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm7-kpa-wniosek-odroczenie-rozprawy',
    category: 'Administracja',
    title: 'Wniosek o odroczenie rozprawy administracyjnej',
    description:
      'Wniosek o odroczenie rozprawy z powodu przeszkody trudnej do przezwyciężenia albo innej ważnej przyczyny. Art. 94 § 2 KPA pozwala kierującemu rozprawą odroczyć ją także wtedy, gdy niestawienie się strony było spowodowane taką przeszkodą.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('94'), kpa('92'), kpa('89')],
    authority: 'Organ administracji publicznej prowadzący rozprawę',
    deadline:
      'Brak sztywnego terminu — złóż wniosek niezwłocznie po powzięciu informacji o przeszkodzie, najlepiej przed terminem rozprawy. Kierujący rozprawą odroczy ją, jeżeli niestawienie się strony zostało spowodowane przeszkodą trudną do przezwyciężenia albo z innej ważnej przyczyny (art. 94 § 2 KPA).',
    risk: 'standard',
    attachments: [
      'Dowód przeszkody, na przykład zaświadczenie lekarskie, wezwanie lub dokument służbowy',
      'Kopia zawiadomienia o rozprawie',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż termin rozprawy i przeszkodę, która uniemożliwia stawiennictwo (art. 94 § 2 KPA).',
      'Dołącz dowód przeszkody; samo oświadczenie może nie wystarczyć.',
      'Wskaż nowy termin lub przedział, w którym możesz wziąć udział w rozprawie.',
      'Pamiętaj, że nieobecność należycie wezwanej strony nie stanowi przeszkody do przeprowadzenia rozprawy (art. 94 § 1 KPA).',
      'Złóż wniosek przed rozprawą; po jej rozpoczęciu kierujący rozprawą ocenia, czy ją odroczyć.'
    ],
    heading: 'WNIOSEK O ODROCZENIE ROZPRAWY',
    intro:
      'Na podstawie art. 94 § 2 Kodeksu postępowania administracyjnego wnoszę o odroczenie rozprawy wyznaczonej w sprawie.',
    sections: [
      {
        field: f('terminRozprawy', 'Termin rozprawy', 'Data i godzina rozprawy wskazane w zawiadomieniu.', 'date'),
        heading: 'Termin rozprawy'
      },
      {
        field: f('przeszkoda', 'Przeszkoda', 'Opisz chorobę, kolizję terminów, obowiązki służbowe lub inną ważną przyczynę.'),
        heading: 'Przeszkoda'
      },
      {
        field: f('dowod', 'Dowód przeszkody', 'Wskaż dokument potwierdzający przeszkodę i dołącz jego kopię.'),
        heading: 'Dowód'
      },
      {
        field: f('nowyTermin', 'Proponowany nowy termin', 'Podaj termin lub przedział, w którym możesz stawić się na rozprawie.', 'text'),
        heading: 'Nowy termin'
      }
    ],
    requests: [
      'odroczenie rozprawy wyznaczonej na wskazany termin (art. 94 § 2 KPA)',
      'wyznaczenie nowego terminu rozprawy i zawiadomienie mnie o nim',
      'umożliwienie udziału w rozprawie w nowym terminie'
    ],
    note: 'Odroczenie rozprawy nie zwalnia strony z obowiązku stawiennictwa w nowym terminie.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm7-kpa-wniosek-ugoda-termin',
    category: 'Administracja',
    title: 'Wniosek o odroczenie wydania decyzji i wyznaczenie terminu do zawarcia ugody',
    description:
      'Wniosek o umożliwienie zawarcia ugody administracyjnej, gdy charakter sprawy na to pozwala i nie sprzeciwiają się temu przepisy szczególne. Art. 116 § 1 KPA nakazuje organowi odroczyć wydanie decyzji i wyznaczyć stronom termin do zawarcia ugody, jeżeli istnieją przesłanki do jej zawarcia.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('114'), kpa('115'), kpa('116'), kpa('117'), kpa('118')],
    authority:
      'Organ administracji publicznej, przed którym toczy się postępowanie w pierwszej instancji lub postępowanie odwoławcze',
    deadline:
      'Brak sztywnego terminu — złóż wniosek przed wydaniem decyzji. Ugodę można zawrzeć do czasu wydania decyzji przez organ pierwszej instancji lub organ odwoławczy (art. 115 KPA), a organ wyznacza stronom termin do zawarcia ugody (art. 116 § 1 KPA).',
    risk: 'elevated',
    attachments: [
      'Projekt warunków ugody',
      'Dokumenty istotne dla przedmiotu ugody',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wykaż, że charakter sprawy pozwala na ugodę i nie sprzeciwiają się temu przepisy szczególne (art. 114 KPA).',
      'Wskaż, że ugoda jest możliwa przed wydaniem decyzji przez organ pierwszej instancji albo odwoławczy (art. 115 KPA).',
      'Przedstaw propozycję warunków ugody; organ wyznaczy stronom termin do jej zawarcia (art. 116 § 1 KPA).',
      'Pamiętaj, że ugoda wymaga zatwierdzenia przez organ w drodze postanowienia (art. 118 § 1 KPA).',
      'Sprawdź, czy inne strony są gotowe do ugody; bez zgodnych oświadczeń ugoda nie powstanie.'
    ],
    heading: 'WNIOSEK O ODROCZENIE WYDANIA DECYZJI I WYZNACZENIE TERMINU DO ZAWARCIA UGODY',
    intro:
      'Na podstawie art. 114 i art. 116 § 1 Kodeksu postępowania administracyjnego wnoszę o odroczenie wydania decyzji i wyznaczenie stronom terminu do zawarcia ugody.',
    sections: [
      {
        field: f('przedmiot', 'Przedmiot ugody', 'Opisz kwestie sporne, które mają zostać rozstrzygnięte w ugodzie.'),
        heading: 'Przedmiot'
      },
      {
        field: f('warunki', 'Proponowane warunki', 'Przedstaw propozycję ustaleń; wskaż, co każda ze stron ma zrobić lub zaniechać.'),
        heading: 'Warunki'
      },
      {
        field: f('stanowiska', 'Stanowisko innych stron', 'Wskaż, czy inne strony są gotowe do zawarcia ugody; jeżeli nie wiesz, napisz to wprost.'),
        heading: 'Stanowiska'
      },
      {
        field: f('zgodnosc', 'Zgodność z prawem', 'Wyjaśnij, dlaczego proponowane ustalenia nie naruszają prawa ani interesu społecznego.'),
        heading: 'Zgodność z prawem'
      }
    ],
    requests: [
      'odroczenie wydania decyzji i wyznaczenie terminu do zawarcia ugody (art. 116 § 1 KPA)',
      'wezwanie stron do udziału w czynności zawarcia ugody',
      'zatwierdzenie ugody, jeżeli zostanie zawarta (art. 118 § 1 KPA)',
      'doręczenie postanowienia w sprawie zatwierdzenia ugody'
    ],
    note: 'Ugoda administracyjna wymaga zgodnych oświadczeń stron i zatwierdzenia przez organ; nie zastępuje decyzji, lecz wywiera skutki zbliżone do decyzji.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm7-kpa-oswiadczenie-zrzeczenie-odwolania',
    category: 'Administracja',
    title: 'Oświadczenie o zrzeczeniu się prawa do wniesienia odwołania',
    description:
      'Oświadczenie strony o zrzeczeniu się prawa do wniesienia odwołania, składane przed upływem terminu do jego wniesienia. Po doręczeniu organowi oświadczenia przez ostatnią ze stron decyzja staje się ostateczna i prawomocna (art. 127a § 2 KPA).',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('127a'), kpa('127'), kpa('129')],
    authority: 'Organ administracji publicznej, który wydał decyzję',
    deadline:
      'Oświadczenie można złożyć przed upływem terminu do wniesienia odwołania (art. 127a § 1 KPA); termin wynosi 14 dni od doręczenia decyzji, chyba że przepis szczególny stanowi inaczej (art. 129 § 2 i § 3 KPA). Sprawdź datę doręczenia.',
    risk: 'elevated',
    attachments: [
      'Kopia decyzji',
      'Dowód doręczenia decyzji',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Złóż oświadczenie przed upływem terminu do wniesienia odwołania (art. 127a § 1 KPA).',
      'Wyraźnie wskaż, że zrzekasz się prawa do wniesienia odwołania; nie używaj sformułowań sugerujących cofnięcie już wniesionego odwołania.',
      'Pamiętaj, że po doręczeniu oświadczenia przez ostatnią ze stron decyzja staje się ostateczna i prawomocna (art. 127a § 2 KPA).',
      'Sprawdź, czy nie przysługuje Ci inny środek, na przykład wniosek o ponowne rozpatrzenie sprawy albo skarga do WSA.',
      'Zachowaj dowód złożenia oświadczenia.'
    ],
    heading: 'OŚWIADCZENIE O ZRZECZENIU SIĘ PRAWA DO WNIESIENIA ODWOŁANIA',
    intro:
      'Na podstawie art. 127a § 1 Kodeksu postępowania administracyjnego oświadczam, że zrzekam się prawa do wniesienia odwołania od decyzji wskazanej niżej.',
    sections: [
      {
        field: f('dataDecyzji', 'Data decyzji', 'Data wydania decyzji, której dotyczy oświadczenie.', 'date'),
        heading: 'Decyzja'
      },
      {
        field: f('dataDoreczenia', 'Data doręczenia decyzji', 'Od tej daty biegnie termin do wniesienia odwołania.', 'date'),
        heading: 'Doręczenie'
      },
      {
        field: f('oswiadczenie', 'Treść oświadczenia', 'Wpisz, że zrzekasz się prawa do wniesienia odwołania od wskazanej decyzji.'),
        heading: 'Oświadczenie'
      },
      {
        field: f('skutki', 'Znane skutki', 'Potwierdź, że rozumiesz, iż decyzja stanie się ostateczna i prawomocna.'),
        heading: 'Skutki'
      }
    ],
    requests: [
      'przyjęcie oświadczenia o zrzeczeniu się prawa do wniesienia odwołania',
      'dołączenie oświadczenia do akt sprawy',
      'potwierdzenie daty doręczenia oświadczenia organowi'
    ],
    note: 'Zrzeczenie się odwołania jest nieodwracalne; przed złożeniem oświadczenia rozważ, czy nie przysługuje Ci inny środek zaskarżenia.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm7-kpa-wniosek-dodatkowe-postepowanie-odwolawcze',
    category: 'Administracja',
    title: 'Wniosek o przeprowadzenie dodatkowego postępowania dowodowego w postępowaniu odwoławczym',
    description:
      'Wniosek do organu odwoławczego o przeprowadzenie dodatkowego postępowania w celu uzupełnienia dowodów i materiałów albo o zlecenie go organowi pierwszej instancji. Art. 136 § 1 KPA pozwala organowi odwoławczemu działać na żądanie strony.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('136'), kpa('133'), kpa('140')],
    authority: 'Organ odwoławczy — organ administracji publicznej wyższego stopnia',
    deadline:
      'Brak sztywnego terminu — złóż wniosek przed rozpatrzeniem odwołania. Organ odwoławczy może przeprowadzić dodatkowe postępowanie na żądanie strony lub z urzędu (art. 136 § 1 KPA); do postępowania odwoławczego stosuje się odpowiednio przepisy o postępowaniu pierwszoinstancyjnym (art. 140 KPA).',
    risk: 'elevated',
    attachments: [
      'Kopia odwołania',
      'Kopia decyzji pierwszej instancji',
      'Wskazanie dowodów do uzupełnienia',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż dowody i materiały, które mają zostać uzupełnione, oraz fakty, których dotyczą (art. 136 § 1 KPA).',
      'Wyjaśnij, dlaczego dowody nie zostały przeprowadzone w pierwszej instancji i dlaczego są istotne.',
      'Wskaż, czy wnosisz o przeprowadzenie dowodu przez organ odwoławczy, czy o zlecenie czynności organowi pierwszej instancji.',
      'Pamiętaj, że organ odwoławczy może odmówić, jeżeli dowód nie jest potrzebny do rozstrzygnięcia.',
      'Sprawdź, czy w odwołaniu wskazano już te dowody; wniosek powinien je doprecyzować.'
    ],
    heading: 'WNIOSEK O PRZEPROWADZENIE DODATKOWEGO POSTĘPOWANIA DOWODOWEGO',
    intro:
      'Na podstawie art. 136 § 1 Kodeksu postępowania administracyjnego wnoszę o przeprowadzenie dodatkowego postępowania dowodowego w celu uzupełnienia dowodów i materiałów w sprawie odwoławczej.',
    sections: [
      {
        field: f('odwolanie', 'Odwołanie', 'Data wniesienia odwołania i sygnatura sprawy odwoławczej.', 'text'),
        heading: 'Odwołanie'
      },
      {
        field: f('dowody', 'Dowody do uzupełnienia', 'Wymień dokumenty, świadków lub inne dowody, które mają zostać przeprowadzone.'),
        heading: 'Dowody'
      },
      {
        field: f('fakty', 'Fakty do wyjaśnienia', 'Wskaż okoliczności, które mają zostać ustalone, i ich znaczenie dla rozstrzygnięcia.'),
        heading: 'Fakty'
      },
      {
        field: f('przyczyna', 'Przyczyna nieprzeprowadzenia dowodów', 'Wyjaśnij, dlaczego dowody nie zostały zgłoszone lub przeprowadzone w pierwszej instancji.'),
        heading: 'Przyczyna'
      }
    ],
    requests: [
      'przeprowadzenie dodatkowego postępowania dowodowego przez organ odwoławczy (art. 136 § 1 KPA)',
      'ewentualnie zlecenie przeprowadzenia wskazanych czynności organowi pierwszej instancji',
      'zawiadomienie mnie o terminie czynności dowodowych i umożliwienie udziału',
      'uwzględnienie wyników postępowania w rozstrzygnięciu odwołania'
    ],
    note: 'Dodatkowe postępowanie dowodowe służy uzupełnieniu materiału; nie zastępuje zarzutów odwołania.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm7-kpa-wniosek-zwolnienie-kosztow',
    category: 'Administracja',
    title: 'Wniosek o zwolnienie od ponoszenia opłat i kosztów postępowania',
    description:
      'Wniosek o zwolnienie w całości lub w części od opłat, kosztów i należności związanych z postępowaniem z powodu niewątpliwej niemożności ich poniesienia. Art. 267 KPA pozostawia zwolnienie do oceny organu; nie dotyczy opłat skarbowych, do których stosuje się odrębne przepisy.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('267'), kpa('262'), kpa('263')],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline:
      'Brak sztywnego terminu — złóż wniosek, gdy tylko pojawi się należność, której nie możesz ponieść. Organ może zwolnić w całości lub w części, jeżeli zachodzi niewątpliwa niemożność poniesienia opłat, kosztów i należności (art. 267 KPA). Sprawdź, czy należność nie jest opłatą skarbową o odrębnym trybie.',
    risk: 'standard',
    attachments: [
      'Dokumenty potwierdzające sytuację majątkową i rodzinną',
      'Wskazanie należności, której dotyczy wniosek',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż rodzaj opłaty, kosztu lub należności, której dotyczy wniosek; nie podawaj kwot, jeżeli nie są znane.',
      'Uprawdopodobnij niewątpliwą niemożność poniesienia należności; dołącz dokumenty o dochodach i wydatkach.',
      'Pamiętaj, że zwolnienie dotyczy opłat, kosztów i należności związanych z tokiem postępowania (art. 267 KPA).',
      'Sprawdź, czy należność jest opłatą skarbową; jej zwolnienie następuje na podstawie odrębnych przepisów.',
      'Wskaż, czy wnosisz o zwolnienie w całości, czy w części.'
    ],
    heading: 'WNIOSEK O ZWOLNIENIE OD PONOSZENIA OPŁAT I KOSZTÓW POSTĘPOWANIA',
    intro:
      'Na podstawie art. 267 Kodeksu postępowania administracyjnego wnoszę o zwolnienie mnie w całości albo w części od ponoszenia opłat, kosztów i należności związanych z postępowaniem.',
    sections: [
      {
        field: f('naleznosc', 'Należność objęta wnioskiem', 'Opisz rodzaj opłaty, kosztu lub należności i etap postępowania, na którym powstała.'),
        heading: 'Należność'
      },
      {
        field: f('sytuacja', 'Sytuacja majątkowa', 'Opisz dochody, wydatki, obciążenia rodzinne i inne okoliczności uniemożliwiające poniesienie należności.'),
        heading: 'Sytuacja majątkowa'
      },
      {
        field: f('dowody', 'Dowody', 'Wskaż dokumenty potwierdzające sytuację majątkową, na przykład zaświadczenia, wyciągi lub oświadczenia.'),
        heading: 'Dowody'
      },
      {
        field: f(
          'zakres',
          'Zakres zwolnienia',
          'Wskaż, czy wnosisz o zwolnienie w całości, czy w części.',
          'select',
          ['zwolnienie w całości', 'zwolnienie w części']
        ),
        heading: 'Zakres'
      }
    ],
    requests: [
      'zwolnienie mnie w całości albo w części od ponoszenia wskazanej należności (art. 267 KPA)',
      'rozpatrzenie wniosku przed podjęciem czynności uzależnionych od uiszczenia należności',
      'poinformowanie o sposobie rozliczenia należności'
    ],
    note: 'Zwolnienie nie obejmuje automatycznie opłat skarbowych; te podlegają odrębnym przepisom.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm7-kpa-wniosek-zaswiadczenie-milczace',
    category: 'Administracja',
    title: 'Wniosek o wydanie zaświadczenia o milczącym załatwieniu sprawy',
    description:
      'Wniosek o wydanie zaświadczenia potwierdzającego, że sprawa została załatwiona milcząco. Art. 122f KPA przewiduje wydanie zaświadczenia w drodze postanowienia na wniosek strony; odmowa również następuje w postanowieniu, na które służy zażalenie.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('122f'), kpa('122a'), kpa('122c')],
    authority: 'Organ administracji publicznej, który prowadził sprawę załatwianą milcząco',
    deadline:
      'Brak terminu na złożenie wniosku. Zaświadczenie wydaje się na wniosek strony w drodze postanowienia (art. 122f § 1 KPA); milczące załatwienie sprawy następuje w dniu następującym po dniu, w którym upływa termin do wydania decyzji, postanowienia kończącego postępowanie albo wniesienia sprzeciwu (art. 122c § 1 KPA). Sprawdź, czy przepis szczególny dopuszcza milczące załatwienie.',
    risk: 'elevated',
    attachments: [
      'Kopia żądania strony wniesionego do organu',
      'Dowód doręczenia żądania',
      'Kopia korespondencji z organem',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Sprawdź, czy przepis szczególny przewiduje milczące załatwienie sprawy (art. 122a § 1 KPA).',
      'Wskaż datę doręczenia żądania i termin, po którym sprawę uznaje się za załatwioną milcząco (art. 122a § 2 i art. 122c § 1 KPA).',
      'Pamiętaj, że zaświadczenie wydaje się na wniosek strony w drodze postanowienia (art. 122f § 1 KPA).',
      'Wskaż treść rozstrzygnięcia, która ma być potwierdzona; zaświadczenie zawiera jej opis (art. 122f § 3 KPA).',
      'Na odmowę wydania zaświadczenia służy zażalenie (art. 122f § 2 KPA).'
    ],
    heading: 'WNIOSEK O WYDANIE ZAŚWIADCZENIA O MILCZĄCYM ZAŁATWIENIU SPRAWY',
    intro:
      'Na podstawie art. 122f § 1 Kodeksu postępowania administracyjnego wnoszę o wydanie zaświadczenia o milczącym załatwieniu sprawy.',
    sections: [
      {
        field: f('przepisSzczegolny', 'Przepis szczególny', 'Wskaż przepis, który dopuszcza milczące załatwienie sprawy.', 'text'),
        heading: 'Podstawa'
      },
      {
        field: f('dataZadania', 'Data doręczenia żądania', 'Data, w której organ otrzymał żądanie strony.', 'date'),
        heading: 'Żądanie'
      },
      {
        field: f('termin', 'Termin załatwienia', 'Wskaż termin z przepisu szczególnego albo termin miesięczny z art. 122a § 2 KPA.', 'text'),
        heading: 'Termin'
      },
      {
        field: f('tresc', 'Treść rozstrzygnięcia', 'Opisz, jakie żądanie zostało uwzględnione i jaka treść ma być potwierdzona.'),
        heading: 'Treść'
      },
      {
        field: f('dataMilczaca', 'Data milczącego załatwienia', 'Wskaż datę, w której sprawa została uznana za załatwioną milcząco.', 'date'),
        heading: 'Data'
      }
    ],
    requests: [
      'wydanie zaświadczenia o milczącym załatwieniu sprawy (art. 122f § 1 KPA)',
      'wskazanie treści rozstrzygnięcia i daty milczącego załatwienia sprawy',
      'doręczenie zaświadczenia wszystkim stronom (art. 122f § 4 KPA)',
      'w razie odmowy — wydanie postanowienia z pouczeniem o zażaleniu (art. 122f § 2 KPA)'
    ],
    note: 'Zaświadczenie potwierdza milczące załatwienie sprawy, ale nie tworzy nowego rozstrzygnięcia; sprawdź, czy termin i przepis szczególny rzeczywiście pozwalają na taki tryb.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm7-kpa-uzupelnienie-brakow-podania',
    category: 'Administracja',
    title: 'Uzupełnienie braków podania',
    description:
      'Pismo uzupełniające braki podania w odpowiedzi na wezwanie organu. Art. 64 § 2 KPA nakazuje wezwać wnoszącego do usunięcia braków w terminie nie krótszym niż siedem dni, z pouczeniem, że nieusunięcie braków spowoduje pozostawienie podania bez rozpoznania.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('64'), kpa('63'), kpa('61')],
    authority: 'Organ administracji publicznej, który wezwał do usunięcia braków',
    deadline:
      'Termin wyznacza organ w wezwaniu; nie może być krótszy niż siedem dni (art. 64 § 2 KPA). Sprawdź datę doręczenia wezwania i licz termin od dnia następnego.',
    risk: 'standard',
    attachments: [
      'Kopia wezwania do usunięcia braków',
      'Uzupełnione podanie lub brakujące dokumenty',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż datę i sygnaturę wezwania oraz braki, których dotyczy uzupełnienie (art. 64 § 2 KPA).',
      'Złóż pismo w terminie wyznaczonym przez organ; termin nie może być krótszy niż siedem dni (art. 64 § 2 KPA).',
      'Dołącz wszystkie dokumenty wymagane w wezwaniu; brak jednego dokumentu może spowodować pozostawienie podania bez rozpoznania.',
      'Jeżeli nie możesz usunąć braku w terminie, wyjaśnij przyczynę i wskaż, kiedy to zrobisz.',
      'Zachowaj dowód złożenia uzupełnienia.'
    ],
    heading: 'UZUPEŁNIENIE BRAKÓW PODANIA',
    intro:
      'W odpowiedzi na wezwanie organu do usunięcia braków podania, na podstawie art. 64 § 2 Kodeksu postępowania administracyjnego, uzupełniam braki wskazane niżej.',
    sections: [
      {
        field: f('wezwanie', 'Wezwanie organu', 'Data, sygnatura i treść wezwania do usunięcia braków.', 'text'),
        heading: 'Wezwanie'
      },
      {
        field: f('braki', 'Braki wskazane przez organ', 'Wymień braki wskazane w wezwaniu.'),
        heading: 'Braki'
      },
      {
        field: f('uzupelnienie', 'Sposób uzupełnienia', 'Opisz, jakie dokumenty lub informacje dołączasz i w jaki sposób usuwają braki.'),
        heading: 'Uzupełnienie'
      },
      {
        field: f(
          'trudnosci',
          'Trudności w uzupełnieniu',
          'Wskaż przeszkody, jeżeli nie możesz uzupełnić wszystkich braków od razu; wpisz „brak”, jeżeli nie występują.'
        ),
        heading: 'Trudności'
      }
    ],
    requests: [
      'przyjęcie uzupełnienia braków podania',
      'kontynuowanie postępowania na podstawie uzupełnionego podania',
      'potwierdzenie, że braki zostały usunięte'
    ],
    note: 'Nieusunięcie braków w terminie może spowodować pozostawienie podania bez rozpoznania (art. 64 § 2 KPA).',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm7-kpa-wniosek-dolaczenie-dokumentu-protokol',
    category: 'Administracja',
    title: 'Wniosek o dołączenie dokumentu do protokołu',
    description:
      'Wniosek o zezwolenie na dołączenie do protokołu zeznania na piśmie albo innych dokumentów mających znaczenie dla sprawy. Art. 70 KPA pozwala organowi zezwolić na takie dołączenie; dokument staje się częścią materiału dowodowego.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('70'), kpa('67'), kpa('68')],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline:
      'Brak sztywnego terminu — złóż wniosek w toku czynności lub niezwłocznie po jej zakończeniu. Organ może zezwolić na dołączenie do protokołu zeznania na piśmie oraz innych dokumentów mających znaczenie dla sprawy (art. 70 KPA).',
    risk: 'standard',
    attachments: [
      'Dokument, który ma zostać dołączony do protokołu',
      'Kopia protokołu lub wskazanie czynności',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż protokół i czynność, do której dokument ma zostać dołączony (art. 67 KPA).',
      'Opisz znaczenie dokumentu dla rozstrzygnięcia sprawy; art. 70 KPA wymaga, aby dokument miał znaczenie dla sprawy.',
      'Dołącz dokument w oryginale lub kopii; wskaż, czy żądasz zwrotu oryginału.',
      'Pamiętaj, że dołączenie wymaga zezwolenia organu; nie zastępuje wniosku dowodowego.',
      'Sprawdź, czy protokół został podpisany i czy dokument został w nim wymieniony (art. 68 KPA).'
    ],
    heading: 'WNIOSEK O DOŁĄCZENIE DOKUMENTU DO PROTOKOŁU',
    intro:
      'Na podstawie art. 70 Kodeksu postępowania administracyjnego wnoszę o zezwolenie na dołączenie wskazanego dokumentu do protokołu czynności w sprawie.',
    sections: [
      {
        field: f('protokol', 'Protokół lub czynność', 'Wskaż datę i przedmiot czynności oraz sygnaturę sprawy.', 'text'),
        heading: 'Protokół'
      },
      {
        field: f('dokument', 'Dokument', 'Opisz dokument: nazwę, datę, autora i treść.'),
        heading: 'Dokument'
      },
      {
        field: f('znaczenie', 'Znaczenie dla sprawy', 'Wyjaśnij, jakie fakty dokument potwierdza i dlaczego są istotne.'),
        heading: 'Znaczenie'
      },
      {
        field: f(
          'forma',
          'Forma dołączenia',
          'Wskaż, czy dołączasz oryginał, czy kopię, i czy żądasz zwrotu oryginału.',
          'select',
          ['oryginał', 'kopia poświadczona za zgodność', 'kopia zwykła']
        ),
        heading: 'Forma'
      }
    ],
    requests: [
      'zezwolenie na dołączenie wskazanego dokumentu do protokołu (art. 70 KPA)',
      'odnotowanie dokumentu w protokole i w aktach sprawy',
      'zwrot oryginału dokumentu, jeżeli został dołączony'
    ],
    note: 'Dołączenie dokumentu do protokołu nie przesądza o jego mocy dowodowej; organ ocenia cały materiał.',
    addedIn: BATCH
  })
];
