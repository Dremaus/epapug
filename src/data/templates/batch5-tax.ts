import type { LetterTemplate, TemplateField } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 5 (sesja 5, 2026-12-05): Ordynacja podatkowa i Prawo przedsiębiorców.
 *
 * Zasady partii:
 * - każda podstawa prawna wskazuje artykuł obecny w public/corpus/acts — bez indeksów górnych;
 * - terminy i skutki przepisane z treści artykułów, nie z pamięci;
 * - brak kwot i opłat: ustawy o kosztach nie ma w korpusie, a kwoty zmieniają się bez ostrzeżenia;
 * - wzory dotyczą czynności procesowych, których nie pokrywają istniejące szablony podatkowe.
 */

const BATCH = '2026-12-05-s5';

const OP = 'https://api.sejm.gov.pl/eli/acts/DU/2026/622/text.pdf?type=T';
const OP_LABEL = 'Ordynacja podatkowa — tekst jednolity Dz.U. 2026 poz. 622 (API Sejmu)';
const PP = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1484/text.pdf?type=T';
const PP_LABEL = 'Prawo przedsiębiorców — tekst jednolity Dz.U. 2026 poz. 1484 (API Sejmu)';

const op = (article: string) => ({ actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article });
const pp = (article: string) => ({ actSlug: 'prawo-przedsiebiorcow', actShort: 'Prawo przedsiębiorców', article });

function f(id: string, label: string, hint: string, type: TemplateField['type'] = 'textarea', options?: string[]): TemplateField {
  return { id, label, hint, type, required: true, ...(options ? { options } : {}) };
}

export const BATCH5_TAX: LetterTemplate[] = [
  // ——— Ordynacja podatkowa: wykonanie decyzji ———
  buildTemplate({
    id: 'pod5-wstrzymanie-164',
    category: 'Podatki',
    title: 'Wniosek o wstrzymanie wykonania decyzji do czasu rozpatrzenia przywrócenia terminu',
    description:
      'Jeżeli złożyłeś podanie o przywrócenie terminu do wniesienia odwołania lub zażalenia, możesz żądać wstrzymania wykonania decyzji albo postanowienia do czasu rozpatrzenia tego podania. Podstawa: art. 164 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('164'), op('162')],
    authority: 'Organ podatkowy pierwszej instancji, który wydał decyzję lub postanowienie.',
    deadline:
      'Brak odrębnego terminu na złożenie żądania — złóż je razem z podaniem o przywrócenie terminu, zanim organ rozpatrzy to podanie (art. 164 Ordynacji podatkowej). Sprawdź pouczenie w decyzji i datę doręczenia.',
    risk: 'elevated',
    attachments: [
      'Kopia decyzji albo postanowienia, którego wykonanie ma zostać wstrzymane',
      'Kopia podania o przywrócenie terminu wraz z dowodem złożenia',
      'Dowód doręczenia decyzji albo postanowienia'
    ],
    checklist: [
      'Ustal, czy złożyłeś już podanie o przywrócenie terminu do odwołania lub zażalenia — bez niego art. 164 nie ma zastosowania.',
      'Wskaż dokładnie decyzję albo postanowienie, którego wykonanie ma być wstrzymane.',
      'Złóż żądanie przed rozpatrzeniem podania o przywrócenie terminu; później organ nie ma podstawy z art. 164.',
      'Pamiętaj, że wstrzymanie jest fakultatywne — organ „może”, a nie „musi” je zastosować.',
      'Zachowaj dowód złożenia obu pism i sprawdzaj korespondencję z organem.'
    ],
    heading: 'WNIOSEK O WSTRZYMANIE WYKONANIA DECYZJI',
    intro:
      'Na podstawie art. 164 Ordynacji podatkowej, w związku ze złożonym podaniem o przywrócenie terminu, wnoszę o wstrzymanie wykonania decyzji wskazanej niżej do czasu rozpatrzenia tego podania.',
    sections: [
      { field: f('decyzja', 'Decyzja albo postanowienie', 'Organ, data wydania, numer i przedmiot rozstrzygnięcia.'), heading: 'Rozstrzygnięcie' },
      { field: f('dataDoreczenia', 'Data doręczenia', 'Dzień, w którym otrzymałeś decyzję albo postanowienie.', 'date') },
      { field: f('przywrocenie', 'Podanie o przywrócenie terminu', 'Data złożenia podania i krótki opis, którego terminu dotyczy.'), heading: 'Podanie o przywrócenie terminu' },
      { field: f('uzasadnienie', 'Uzasadnienie żądania', 'Dlaczego wykonanie przed rozpatrzeniem podania wyrządziłoby Ci nieodwracalną szkodę.'), heading: 'Uzasadnienie' }
    ],
    requests: ['wstrzymanie wykonania decyzji albo postanowienia wskazanego wyżej do czasu rozpatrzenia podania o przywrócenie terminu'],
    note: 'Wstrzymanie nie jest automatyczne i nie przesądza o przywróceniu terminu. Sprawdź, czy organ nie prowadzi już czynności egzekucyjnych.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'pod5-wstrzymanie-239f',
    category: 'Podatki',
    title: 'Wniosek o wstrzymanie wykonania decyzji ostatecznej w związku ze skargą do sądu administracyjnego',
    description:
      'Organ pierwszej instancji wstrzymuje wykonanie decyzji ostatecznej na wniosek, po przyjęciu zabezpieczenia wykonania zobowiązania. Podstawa: art. 239f § 1 pkt 1 i § 2 Ordynacji podatkowej; skutki: art. 239g i 239h.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('239f'), op('239g'), op('239h'), op('33d')],
    authority: 'Organ podatkowy pierwszej instancji, który wydał decyzję ostateczną.',
    deadline:
      'Wniosek złóż razem ze skargą do sądu administracyjnego. Organ załatwia go bez zbędnej zwłoki, nie później niż w terminie 14 dni (art. 239f § 2 Ordynacji podatkowej). Termin na samą skargę sprawdź w aktualnych przepisach o postępowaniu przed sądami administracyjnymi.',
    risk: 'elevated',
    attachments: [
      'Kopia zaskarżonej decyzji ostatecznej',
      'Kopia skargi do sądu administracyjnego wraz z dowodem wniesienia',
      'Dokumenty opisujące proponowaną formę zabezpieczenia'
    ],
    checklist: [
      'Sprawdź, czy decyzja jest ostateczna i czy została już wniesiona skarga do sądu administracyjnego.',
      'Wskaż formę zabezpieczenia, którą oferujesz — organ wstrzymuje wykonanie po jej przyjęciu (art. 239f § 1 pkt 1).',
      'Nie podawaj kwot na pamięć: opis zabezpieczenia musi odpowiadać zobowiązaniu z decyzji.',
      'Pilnuj 14-dniowego terminu załatwienia wniosku; jego niedotrzymanie co do zasady wstrzymuje wykonanie (art. 239f § 2).',
      'Pamiętaj, że wstrzymanie nie wstrzymuje naliczania odsetek za zwłokę (art. 239h).'
    ],
    heading: 'WNIOSEK O WSTRZYMANIE WYKONANIA DECYZJI OSTATECZNEJ',
    intro:
      'Na podstawie art. 239f § 1 pkt 1 Ordynacji podatkowej wnoszę o wstrzymanie wykonania decyzji ostatecznej wskazanej niżej, w związku ze skargą do sądu administracyjnego, po przyjęciu zaproponowanego zabezpieczenia.',
    sections: [
      { field: f('decyzja', 'Decyzja ostateczna', 'Organ, data wydania, numer i przedmiot decyzji.'), heading: 'Decyzja' },
      { field: f('skarga', 'Skarga do sądu administracyjnego', 'Data wniesienia skargi i sąd, do którego ją skierowano.'), heading: 'Skarga' },
      { field: f('zabezpieczenie', 'Proponowane zabezpieczenie', 'Opisz formę zabezpieczenia i składnik majątku, bez podawania kwot na pamięć.'), heading: 'Zabezpieczenie' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego wykonanie decyzji przed rozstrzygnięciem skargi spowodowałoby nieodwracalne skutki.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'przyjęcie zaproponowanego zabezpieczenia wykonania zobowiązania wynikającego z decyzji',
      'wstrzymanie wykonania decyzji ostatecznej do momentu uprawomocnienia się orzeczenia sądu administracyjnego'
    ],
    note: 'Wstrzymanie wykonania nie oznacza uchylenia decyzji ani wstrzymania odsetek za zwłokę. Sprawdź, czy proponowane zabezpieczenie odpowiada wymogom art. 33d Ordynacji podatkowej.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Ordynacja podatkowa: zakończenie i sprostowanie postępowania ———
  buildTemplate({
    id: 'pod5-umorzenie-208',
    category: 'Podatki',
    title: 'Wniosek o umorzenie postępowania podatkowego na żądanie strony',
    description:
      'Organ może umorzyć postępowanie, jeżeli wystąpi o to strona, na której żądanie postępowanie wszczęto, a nie sprzeciwiają się temu inne strony i nie zagraża to interesowi publicznemu. Podstawa: art. 208 § 2 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('208')],
    authority: 'Organ podatkowy prowadzący postępowanie.',
    deadline:
      'Brak terminu — wniosek możesz złożyć w toku postępowania, przed wydaniem decyzji (art. 208 § 2 Ordynacji podatkowej). Sprawdź, czy w sprawie występują inne strony.',
    risk: 'standard',
    attachments: [
      'Kopia pisma wszczynającego postępowanie',
      'Kopia korespondencji z organem, jeżeli dotyczy'
    ],
    checklist: [
      'Ustal, czy postępowanie wszczęto na Twoje żądanie — tylko wtedy działa art. 208 § 2.',
      'Sprawdź, czy w sprawie są inne strony; ich sprzeciw uniemożliwia umorzenie na żądanie.',
      'Wyjaśnij, dlaczego dalsze prowadzenie postępowania nie jest potrzebne.',
      'Pamiętaj, że organ ocenia także interes publiczny — umorzenie nie jest automatyczne.',
      'Zachowaj kopię wniosku i potwierdzenie jego złożenia.'
    ],
    heading: 'WNIOSEK O UMORZENIE POSTĘPOWANIA',
    intro:
      'Na podstawie art. 208 § 2 Ordynacji podatkowej wnoszę o umorzenie postępowania podatkowego wskazanego niżej, ponieważ postępowanie zostało wszczęte na moje żądanie, a jego dalsze prowadzenie nie jest potrzebne.',
    sections: [
      { field: f('postepowanie', 'Postępowanie', 'Przedmiot sprawy, data wszczęcia i numer pisma wszczynającego.'), heading: 'Postępowanie' },
      { field: f('strony', 'Inne strony', 'Wskaż inne strony postępowania albo wpisz „brak”.'), heading: 'Strony' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego wniosek o umorzenie jest zasadny i nie zagraża interesowi publicznemu.'), heading: 'Uzasadnienie' }
    ],
    requests: ['umorzenie postępowania podatkowego wskazanego wyżej'],
    note: 'Umorzenie kończy postępowanie bez rozstrzygnięcia o istocie sprawy. Sprawdź, czy nie potrzebujesz jednak decyzji potwierdzającej Twoje stanowisko.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'pod5-sprostowanie-215',
    category: 'Podatki',
    title: 'Wniosek o sprostowanie oczywistej omyłki lub wyjaśnienie treści decyzji',
    description:
      'Organ może z urzędu lub na żądanie strony sprostować błędy rachunkowe i inne oczywiste omyłki w decyzji oraz wyjaśnić wątpliwości co do jej treści. Podstawa: art. 215 § 1 i § 2 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('215'), op('236')],
    authority: 'Organ podatkowy, który wydał decyzję.',
    deadline:
      'Brak terminu na złożenie żądania — organ prostuje i wyjaśnia z urzędu lub na żądanie strony (art. 215 § 1 i § 2 Ordynacji podatkowej). Na postanowienie w tej sprawie służy zażalenie w terminie 7 dni od doręczenia (art. 215 § 3 w związku z art. 236 § 2). Sprawdź pouczenie.',
    risk: 'standard',
    attachments: [
      'Kopia decyzji, której dotyczy wniosek',
      'Dokumenty wskazujące prawidłowe dane albo obliczenie'
    ],
    checklist: [
      'Wskaż konkretne miejsce w decyzji: stronę, punkt i błędny zapis.',
      'Napisz, jaki zapis jest prawidłowy — bez tego organ nie ma czego sprostować.',
      'Odróżnij oczywistą omyłkę od błędu merytorycznego; spór co do istoty rozstrzyga odwołanie, nie art. 215.',
      'Jeżeli nie rozumiesz treści decyzji, złóż wniosek o jej wyjaśnienie na podstawie art. 215 § 2.',
      'Pamiętaj o terminie 7 dni na zażalenie od postanowienia o odmowie sprostowania lub wyjaśnienia.'
    ],
    heading: 'WNIOSEK O SPROSTOWANIE DECYZJI LUB WYJAŚNIENIE JEJ TREŚCI',
    intro:
      'Na podstawie art. 215 § 1 i § 2 Ordynacji podatkowej wnoszę o sprostowanie oczywistej omyłki w decyzji wskazanej niżej albo o wyjaśnienie wątpliwości co do jej treści.',
    sections: [
      { field: f('decyzja', 'Decyzja', 'Organ, data wydania i numer decyzji.'), heading: 'Decyzja' },
      { field: f('omylka', 'Błąd lub wątpliwość', 'Wskaż błędny fragment i podaj, jaki zapis powinien się w nim znaleźć.'), heading: 'Zakres sprostowania' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego wskazany fragment jest oczywistą omyłką albo wymaga wyjaśnienia.'), heading: 'Uzasadnienie' }
    ],
    requests: ['sprostowanie oczywistej omyłki w decyzji wskazanej wyżej', 'wyjaśnienie wątpliwości co do treści decyzji wskazanej wyżej'],
    note: 'Sprostowanie nie zmienia rozstrzygnięcia co do istoty. Jeżeli kwestionujesz samo rozstrzygnięcie, rozważ odwołanie w terminie z pouczenia.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'pod5-uzupelnienie-213',
    category: 'Podatki',
    title: 'Wniosek o uzupełnienie decyzji podatkowej',
    description:
      'Strona może w terminie 14 dni od doręczenia decyzji żądać jej uzupełnienia co do rozstrzygnięcia albo co do prawa odwołania, skargi do sądu administracyjnego lub pouczenia w tych kwestiach. Podstawa: art. 213 § 1 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('213')],
    authority: 'Organ podatkowy, który wydał decyzję.',
    deadline:
      '14 dni od dnia doręczenia decyzji (art. 213 § 1 Ordynacji podatkowej). Sprawdź dokładną datę doręczenia w potwierdzeniu odbioru.',
    risk: 'elevated',
    attachments: [
      'Kopia decyzji, której dotyczy wniosek',
      'Dowód doręczenia decyzji z datą'
    ],
    checklist: [
      'Sprawdź, czego brakuje: rozstrzygnięcia, prawa odwołania, prawa skargi do sądu administracyjnego czy pouczenia.',
      'Policz 14 dni od doręczenia decyzji, a nie od jej wydania.',
      'Wskaż wprost, w jakim zakresie decyzja ma zostać uzupełniona.',
      'Pamiętaj, że od decyzji uzupełniającej termin do odwołania lub skargi biegnie od jej doręczenia (art. 213 § 4).',
      'Zachowaj dowód złożenia wniosku przed upływem terminu.'
    ],
    heading: 'WNIOSEK O UZUPEŁNIENIE DECYZJI',
    intro:
      'Na podstawie art. 213 § 1 Ordynacji podatkowej wnoszę o uzupełnienie decyzji wskazanej niżej w zakresie wskazanym w tym wniosku.',
    sections: [
      { field: f('decyzja', 'Decyzja', 'Organ, data wydania i numer decyzji.'), heading: 'Decyzja' },
      { field: f('dataDoreczenia', 'Data doręczenia', 'Dzień doręczenia decyzji — od niego biegnie termin 14 dni.', 'date') },
      {
        field: f('zakres', 'Zakres uzupełnienia', 'Co konkretnie ma zostać uzupełnione.', 'select', [
          'rozstrzygnięcie',
          'prawo odwołania',
          'prawo wniesienia skargi do sądu administracyjnego',
          'pouczenie o prawie odwołania lub skargi'
        ])
      },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego wskazany element jest niezbędny i czego brakuje.'), heading: 'Uzasadnienie' }
    ],
    requests: ['uzupełnienie decyzji wskazanej wyżej w zakresie wskazanym w tym wniosku'],
    note: 'Odmowa uzupełnienia następuje w drodze postanowienia, na które służy zażalenie (art. 213 § 5). Sprawdź pouczenie.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Ordynacja podatkowa: bezstronność i dowody ———
  buildTemplate({
    id: 'pod5-wylaczenie-130',
    category: 'Podatki',
    title: 'Wniosek o wyłączenie pracownika organu podatkowego',
    description:
      'Pracownik organu podlega wyłączeniu, gdy zachodzi jedna z przesłanek z art. 130 § 1 Ordynacji podatkowej, a bezpośredni przełożony wyłącza go także wtedy, gdy zostanie uprawdopodobnione istnienie okoliczności budzących wątpliwości co do bezstronności (art. 130 § 3).',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('130')],
    authority: 'Bezpośredni przełożony pracownika albo funkcjonariusza prowadzącego sprawę.',
    deadline:
      'Brak terminu — wniosek składasz, gdy ujawnią się okoliczności uzasadniające wyłączenie (art. 130 § 1 i § 3 Ordynacji podatkowej). Sprawdź, kto jest bezpośrednim przełożonym osoby prowadzącej sprawę.',
    risk: 'standard',
    attachments: [
      'Dokumenty uprawdopodobniające okoliczności wyłączenia',
      'Kopia pism, w których ujawniły się te okoliczności'
    ],
    checklist: [
      'Sprawdź, czy zachodzi przesłanka z art. 130 § 1, np. pokrewieństwo, udział w wydaniu zaskarżonej decyzji albo bycie świadkiem.',
      'Jeżeli przesłanka nie jest wymieniona w § 1, opisz okoliczności, które mogą wywołać wątpliwości co do bezstronności (§ 3).',
      'Wskaż imię i nazwisko oraz stanowisko osoby, której dotyczy wniosek — jeśli je znasz.',
      'Nie musisz udowodnić braku bezstronności; wystarczy uprawdopodobnienie okoliczności.',
      'Zachowaj kopię wniosku i potwierdzenie złożenia.'
    ],
    heading: 'WNIOSEK O WYŁĄCZENIE PRACOWNIKA ORGANU PODATKOWEGO',
    intro:
      'Na podstawie art. 130 § 1 i § 3 Ordynacji podatkowej wnoszę o wyłączenie od udziału w postępowaniu pracownika wskazanego niżej.',
    sections: [
      { field: f('pracownik', 'Pracownik lub funkcjonariusz', 'Imię, nazwisko i stanowisko osoby, której dotyczy wniosek.'), heading: 'Osoba wyłączana' },
      { field: f('podstawa', 'Podstawa wyłączenia', 'Wskaż przesłankę z art. 130 § 1 albo opisz okoliczności z § 3.'), heading: 'Podstawa' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Fakty i dokumenty uprawdopodobniające wyłączenie.'), heading: 'Uzasadnienie' }
    ],
    requests: ['wyłączenie wskazanego pracownika lub funkcjonariusza od udziału w postępowaniu', 'wyznaczenie innej osoby do prowadzenia sprawy'],
    note: 'Wyłączenie dotyczy konkretnej osoby, nie całego organu. Jeżeli wniosek zostanie odrzucony, możesz podnosić zarzut w odwołaniu od decyzji.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'pod5-dowod-188',
    category: 'Podatki',
    title: 'Wniosek o przeprowadzenie dowodu w postępowaniu podatkowym',
    description:
      'Żądanie strony dotyczące przeprowadzenia dowodu należy uwzględnić, jeżeli przedmiotem dowodu są okoliczności mające znaczenie dla sprawy, chyba że są już wystarczająco stwierdzone innym dowodem (art. 188 Ordynacji podatkowej).',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('188'), op('187'), op('190')],
    authority: 'Organ podatkowy prowadzący postępowanie.',
    deadline:
      'Brak terminu — wniosek składaj w toku postępowania, zanim organ wyda decyzję (art. 188 Ordynacji podatkowej). Jeżeli dowód ma być przeprowadzony z zeznań świadków, opinii biegłych lub oględzin, organ zawiadamia o terminie przynajmniej 7 dni wcześniej (art. 190 § 1). Sprawdź etap sprawy.',
    risk: 'standard',
    attachments: [
      'Dokumenty, które mają być przeprowadzone jako dowód',
      'Lista świadków z danymi kontaktowymi, jeżeli ich zgłaszasz',
      'Kopia pism, do których dowód się odnosi'
    ],
    checklist: [
      'Wskaż konkretne fakty, które mają zostać udowodnione — nie samo „wszystko”.',
      'Podaj rodzaj dowodu: dokument, zeznanie świadka, opinia biegłego, oględziny.',
      'Wyjaśnij, dlaczego dany fakt ma znaczenie dla rozstrzygnięcia (art. 188).',
      'Sprawdź, czy fakt nie został już stwierdzony innym dowodem — wtedy organ może wniosek oddalić.',
      'Jeżeli zgłaszasz świadków lub biegłych, podaj ich dane i gotowość do stawiennictwa.'
    ],
    heading: 'WNIOSEK O PRZEPROWADZENIE DOWODU',
    intro:
      'Na podstawie art. 188 Ordynacji podatkowej wnoszę o dopuszczenie i przeprowadzenie dowodów wskazanych niżej na okoliczności mające znaczenie dla sprawy.',
    sections: [
      { field: f('okolicznosci', 'Okoliczności do udowodnienia', 'Konkretne fakty, które mają zostać wykazane.'), heading: 'Okoliczności' },
      { field: f('dowody', 'Dowody', 'Dokumenty, świadkowie, biegli lub oględziny — wskaż każdy dowód osobno.'), heading: 'Dowody' },
      { field: f('znaczenie', 'Znaczenie dla sprawy', 'Dlaczego wskazane fakty są istotne dla rozstrzygnięcia.'), heading: 'Znaczenie dowodów' }
    ],
    requests: [
      'dopuszczenie i przeprowadzenie dowodów wskazanych wyżej',
      'zawiadomienie mnie o terminie przeprowadzenia dowodu z zeznań świadków, opinii biegłych albo oględzin (art. 190 § 1 Ordynacji podatkowej)'
    ],
    note: 'Organ może oddalić wniosek, jeżeli okoliczności są już wystarczająco stwierdzone innym dowodem. Wskaż, czego konkretnie brakuje w materiale dowodowym.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'pod5-biegly-197',
    category: 'Podatki',
    title: 'Wniosek o powołanie biegłego w sprawie podatkowej',
    description:
      'Gdy w sprawie wymagane są wiadomości specjalne, organ może powołać biegłego w celu wydania opinii. Podstawa: art. 197 § 1 Ordynacji podatkowej; do biegłych stosuje się przepisy o przesłuchaniu świadków.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('197'), op('190'), op('187')],
    authority: 'Organ podatkowy prowadzący postępowanie.',
    deadline:
      'Brak terminu — wniosek złóż, zanim organ zamknie materiał dowodowy i wyda decyzję (art. 197 § 1 Ordynacji podatkowej). O terminie czynności z udziałem biegłego organ zawiadamia przynajmniej 7 dni wcześniej (art. 190 § 1). Sprawdź etap sprawy.',
    risk: 'standard',
    attachments: [
      'Dokumentacja techniczna, księgowa lub inna, której dotyczy opinia',
      'Propozycja dziedziny wiedzy specjalnej albo osoby biegłego',
      'Kopia pytań lub zagadnień do opinii'
    ],
    checklist: [
      'Wykaż, że rozstrzygnięcie wymaga wiadomości specjalnych, których organ nie ma.',
      'Sformułuj pytania do biegłego precyzyjnie i w granicach jego dziedziny.',
      'Wskaż dokumenty, na których biegły ma się opierać.',
      'Pamiętaj, że powołanie biegłego jest co do zasady fakultatywne — organ „może”, a nie „musi” go powołać.',
      'Sprawdź, czy opinia biegłego nie jest wymagana wprost przez przepis prawa podatkowego (art. 197 § 2).'
    ],
    heading: 'WNIOSEK O POWOŁANIE BIEGŁEGO',
    intro:
      'Na podstawie art. 197 § 1 Ordynacji podatkowej wnoszę o powołanie biegłego dla wydania opinii w sprawie wskazanej niżej, ponieważ rozstrzygnięcie wymaga wiadomości specjalnych.',
    sections: [
      { field: f('okolicznosci', 'Okoliczności wymagające wiadomości specjalnych', 'Opisz zagadnienie, którego nie da się wyjaśnić bez biegłego.'), heading: 'Zagadnienie' },
      { field: f('pytania', 'Pytania do biegłego', 'Wypisz pytania, na które opinia ma odpowiedzieć.'), heading: 'Pytania' },
      { field: f('dziedzina', 'Dziedzina lub kandydat', 'Wskaż dziedzinę wiedzy albo osobę proponowaną na biegłego.'), heading: 'Biegły' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego opinia jest potrzebna i jakie dokumenty należy zbadać.'), heading: 'Uzasadnienie' }
    ],
    requests: ['powołanie biegłego wskazanego wyżej', 'dopuszczenie i przeprowadzenie dowodu z opinii biegłego', 'zawiadomienie mnie o terminie czynności z udziałem biegłego'],
    note: 'Opinia biegłego nie zastępuje oceny prawnej organu. Sprawdź, czy w sprawie nie wystarczy opinia prywatna złożona jako dokument.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Ordynacja podatkowa: rozprawa i braki podania ———
  buildTemplate({
    id: 'pod5-rozprawa-200a',
    category: 'Podatki',
    title: 'Wniosek o przeprowadzenie rozprawy przed organem odwoławczym',
    description:
      'Organ odwoławczy przeprowadza rozprawę na wniosek strony, jeżeli zachodzi potrzeba wyjaśnienia istotnych okoliczności przy udziale świadków, biegłych albo w drodze oględzin. Podstawa: art. 200a § 1 pkt 2 i § 2 Ordynacji podatkowej.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('200a'), op('200b'), op('200d')],
    authority: 'Organ odwoławczy — dyrektor izby administracji skarbowej albo samorządowe kolegium odwoławcze, stosownie do sprawy.',
    deadline:
      'Brak terminu na złożenie wniosku — składasz go w toku postępowania odwoławczego, przed wyznaczeniem rozprawy (art. 200a § 1 pkt 2 Ordynacji podatkowej). Wezwanie na rozprawę doręcza się najpóźniej na 7 dni przed terminem (art. 200b). Sprawdź etap sprawy.',
    risk: 'standard',
    attachments: [
      'Kopia odwołania od decyzji',
      'Lista świadków lub biegłych wraz z danymi',
      'Dokumenty, które mają być przedmiotem oględzin'
    ],
    checklist: [
      'Uzasadnij potrzebę rozprawy — wskaż, jakie okoliczności mają być wyjaśnione (art. 200a § 2).',
      'Wymień czynności, które mają zostać dokonane: przesłuchanie świadków, opinia biegłego, oględziny.',
      'Sprawdź, czy okoliczności nie zostały już wyjaśnione w postępowaniu pierwszej instancji.',
      'Pamiętaj, że organ może odmówić rozprawy, jeżeli okoliczności nie mają znaczenia dla sprawy (art. 200a § 3).',
      'Na rozprawie możesz składać wyjaśnienia, żądania i zarzuty oraz przedstawiać dowody (art. 200d § 1).'
    ],
    heading: 'WNIOSEK O PRZEPROWADZENIE ROZPRAWY',
    intro:
      'Na podstawie art. 200a § 1 pkt 2 Ordynacji podatkowej wnoszę o przeprowadzenie rozprawy w postępowaniu odwoławczym, ponieważ zachodzi potrzeba wyjaśnienia istotnych okoliczności sprawy.',
    sections: [
      { field: f('decyzja', 'Zaskarżona decyzja', 'Organ, data wydania i numer decyzji.'), heading: 'Decyzja' },
      { field: f('odwolanie', 'Odwołanie', 'Data wniesienia odwołania i organ odwoławczy.'), heading: 'Odwołanie' },
      { field: f('okolicznosci', 'Okoliczności do wyjaśnienia', 'Jakie fakty wymagają wyjaśnienia i dlaczego nie wystarcza materiał dotychczasowy.'), heading: 'Okoliczności' },
      { field: f('czynnosci', 'Czynności na rozprawie', 'Świadkowie, biegli, oględziny — wskaż konkretnie.'), heading: 'Czynności' }
    ],
    requests: ['przeprowadzenie rozprawy w postępowaniu odwoławczym', 'dokonanie na rozprawie czynności wskazanych wyżej'],
    note: 'Rozprawa odbywa się przed organem odwoławczym, nie przed sądem administracyjnym. Sprawdź, czy w sprawie nie jest już wyznaczony termin.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'pod5-przedluzenie-169',
    category: 'Podatki',
    title: 'Wniosek o przedłużenie terminu do usunięcia braków podania',
    description:
      'Jeżeli podanie nie spełnia wymogów prawa, organ wzywa do usunięcia braków w terminie 7 dni pod rygorem pozostawienia podania bez rozpatrzenia (art. 169 § 1 Ordynacji podatkowej). Przed upływem tego terminu możesz wnieść o jego wydłużenie, wskazując przyczyny; przepis nie gwarantuje zgody organu.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('169')],
    authority: 'Organ podatkowy, który wezwał do usunięcia braków.',
    deadline:
      'Termin 7 dni wyznacza organ w wezwaniu (art. 169 § 1 Ordynacji podatkowej). Wniosek o przedłużenie złóż przed upływem tego terminu — sprawdź datę doręczenia wezwania i pouczenie.',
    risk: 'elevated',
    attachments: [
      'Kopia wezwania do usunięcia braków',
      'Dokumenty potwierdzające przyczynę opóźnienia',
      'Kopia podania, którego braki dotyczą'
    ],
    checklist: [
      'Przeczytaj wezwanie: wskaż dokładnie, których braków nie możesz usunąć w terminie.',
      'Policz 7 dni od doręczenia wezwania i złóż wniosek przed jego upływem.',
      'Opisz przyczynę opóźnienia rzeczowo, z datami i dokumentami.',
      'Podaj konkretny nowy termin, którego potrzebujesz — nie proś o „więcej czasu” bez daty.',
      'Pamiętaj, że przedłużenie nie jest gwarantowane; po bezskutecznym upływie terminu organ może pozostawić podanie bez rozpatrzenia (art. 169 § 1).'
    ],
    heading: 'WNIOSEK O PRZEDŁUŻENIE TERMINU DO USUNIĘCIA BRAKÓW PODANIA',
    intro:
      'Na podstawie art. 169 § 1 Ordynacji podatkowej wnoszę o przedłużenie terminu do usunięcia braków podania wskazanego niżej.',
    sections: [
      { field: f('wezwanie', 'Wezwanie', 'Data wezwania, jego numer i organ, który je wydał.'), heading: 'Wezwanie' },
      { field: f('braki', 'Braki do usunięcia', 'Wypisz braki wskazane w wezwaniu.'), heading: 'Braki' },
      { field: f('przyczyna', 'Przyczyna opóźnienia', 'Dlaczego nie możesz usunąć braków w terminie 7 dni.'), heading: 'Uzasadnienie' },
      { field: f('nowyTermin', 'Proponowany nowy termin', 'Konkretna data, do której usuniesz braki.', 'date') }
    ],
    requests: ['przedłużenie terminu do usunięcia braków podania do dnia wskazanego wyżej'],
    note: 'Na postanowienie o pozostawieniu podania bez rozpatrzenia służy zażalenie (art. 169 § 4). Nie czekaj z usunięciem braków do ostatniego dnia.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Prawo przedsiębiorców ———
  buildTemplate({
    id: 'biz5-pp-informacja-15',
    category: 'Podatki',
    title: 'Wniosek o udzielenie informacji o warunkach działalności gospodarczej',
    description:
      'Organ w zakresie swojej właściwości udziela przedsiębiorcy informacji o warunkach podejmowania, wykonywania i zakończenia działalności gospodarczej. Podstawa: art. 15 Prawa przedsiębiorców.',
    sourceUrl: PP,
    sourceLabel: PP_LABEL,
    legalBasis: [pp('15')],
    authority: 'Organ administracji publicznej właściwy dla sprawy, której dotyczy pytanie.',
    deadline:
      'Brak ustawowego terminu na złożenie wniosku. Art. 15 Prawa przedsiębiorców nie określa terminu odpowiedzi — sprawdź przepisy odrębne właściwe dla organu i jego regulamin.',
    risk: 'standard',
    attachments: [
      'Opis planowanej lub wykonywanej działalności',
      'Kopie dokumentów, których dotyczy pytanie, jeżeli są potrzebne'
    ],
    checklist: [
      'Sformułuj pytania konkretnie: wskaż działalność, jej etap i przepis, którego dotyczy wątpliwość.',
      'Ustal, który organ jest właściwy w sprawie — art. 15 działa w zakresie właściwości organu.',
      'Nie pytaj o poradę prawną ani o ocenę konkretnej umowy; pytaj o warunki działalności.',
      'Dołącz dokumenty, które pozwolą organowi zrozumieć stan faktyczny.',
      'Zachowaj kopię wniosku i potwierdzenie jego złożenia.'
    ],
    heading: 'WNIOSEK O UDZIELENIE INFORMACJI',
    intro:
      'Na podstawie art. 15 Prawa przedsiębiorców wnoszę o udzielenie informacji o warunkach podejmowania, wykonywania lub zakończenia działalności gospodarczej wskazanej niżej.',
    sections: [
      { field: f('dzialalnosc', 'Działalność gospodarcza', 'Opisz działalność, jej etap i miejsce wykonywania.'), heading: 'Działalność' },
      { field: f('pytania', 'Pytania', 'Wypisz pytania dotyczące warunków działalności.'), heading: 'Pytania' },
      { field: f('kontekst', 'Kontekst i dokumenty', 'Opisz stan faktyczny i wskaż załączone dokumenty.'), heading: 'Stan faktyczny' }
    ],
    requests: ['udzielenie informacji wskazanej wyżej', 'wskazanie podstawy prawnej odpowiedzi'],
    note: 'Informacja z art. 15 nie jest interpretacją indywidualną i nie wiąże organu w taki sam sposób. Do wiążącej wykładni przepisów podatkowych służy art. 14b Ordynacji podatkowej.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz5-pp-przyjecie-pisma-31',
    category: 'Podatki',
    title: 'Pismo o przyjęcie niekompletnego wniosku i zaprzestanie żądania dokumentów',
    description:
      'Organ nie może odmówić przyjęcia pism i wniosków niekompletnych ani żądać dokumentów lub danych, których obowiązek przedstawienia nie wynika z prawa. Podstawa: art. 31 § 1 i § 2 Prawa przedsiębiorców; art. 29.',
    sourceUrl: PP,
    sourceLabel: PP_LABEL,
    legalBasis: [pp('31'), pp('29')],
    authority: 'Organ, do którego skierowano pismo albo wniosek.',
    deadline:
      'Brak terminu — podnieś zarzut niezwłocznie, gdy organ odmawia przyjęcia pisma albo żąda dodatkowych dokumentów (art. 31 Prawa przedsiębiorców). Sprawdź pouczenie i korespondencję organu.',
    risk: 'standard',
    attachments: [
      'Kopia pisma albo wniosku, którego dotyczy spór',
      'Kopia żądania organu lub odmowy przyjęcia pisma',
      'Kopie dokumentów, które już złożyłeś'
    ],
    checklist: [
      'Wskaż dokładnie, jakiego pisma lub wniosku organ nie chce przyjąć albo jakich dokumentów żąda.',
      'Sprawdź, czy obowiązek złożenia danego dokumentu wynika wprost z przepisu prawa (art. 31 § 1).',
      'Jeżeli dokument jest w posiadaniu organu, powołaj się na tę okoliczność — organ nie może go ponownie żądać.',
      'Pamiętaj, że brak pieczątki albo wydruku z KRS lub zaświadczenia z CEIDG nie jest brakiem formalnym (art. 31 § 2), chyba że przepis stanowi inaczej.',
      'Zachowaj kopię pisma i potwierdzenie jego złożenia.'
    ],
    heading: 'PISMO O PRZYJĘCIE WNIOSKU I ZAPRZESTANIE ŻĄDANIA DOKUMENTÓW',
    intro:
      'Na podstawie art. 31 § 1 i § 2 Prawa przedsiębiorców wnoszę o przyjęcie złożonego pisma albo wniosku oraz o zaprzestanie żądania dokumentów i danych, do których przedstawienia nie ma podstawy prawnej.',
    sections: [
      { field: f('pismo', 'Pismo albo wniosek', 'Data, przedmiot i numer pisma, którego dotyczy sprawa.'), heading: 'Pismo' },
      { field: f('zadanie', 'Żądanie organu', 'Czego organ odmawia albo jakich dokumentów żąda.'), heading: 'Żądanie organu' },
      { field: f('podstawa', 'Brak podstawy prawnej', 'Dlaczego żądanie nie wynika z przepisu albo dotyczy dokumentu, który organ już ma.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'przyjęcie pisma albo wniosku wskazanego wyżej',
      'zaprzestanie żądania dokumentów i danych niemających podstawy w przepisach prawa',
      'potwierdzenie przyjęcia pisma'
    ],
    note: 'Jeżeli organ nadal odmawia przyjęcia pisma, poproś o odmowę na piśmie z podaniem podstawy prawnej. To ułatwia dalsze kroki, w tym skargę.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  })
];
