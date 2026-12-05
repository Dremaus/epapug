import type { LetterTemplate, TemplateField } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 5 (sesja 5, 2026-12-05): Kodeks postępowania administracyjnego.
 *
 * Zasady partii:
 * - każdy citation wskazuje artykuł obecny w public/corpus/acts/kpa.json;
 * - numery z literą (np. 76a, 96a) zapisujemy bez indeksu górnego;
 * - nie podajemy kwot ani opłat — KPA ich nie reguluje w tych trybach;
 * - wzory dowodowe mają ryzyko „standard”, a pisma dotyczące decyzji i terminów — „elevated”.
 */

const BATCH = '2026-12-05-s5';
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

export const BATCH5_KPA: LetterTemplate[] = [
  buildTemplate({
    id: 'adm5-kpa-wniosek-opinia-bieglego',
    category: 'Administracja',
    title: 'Wniosek o dopuszczenie dowodu z opinii biegłego',
    description:
      'Wniosek o powołanie biegłego, gdy rozstrzygnięcie wymaga wiadomości specjalnych. Wskaż dziedzinę, fakty wymagające opinii i pytania; organ ocenia, czy dowód jest potrzebny.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('78'), kpa('79'), kpa('80'), kpa('84')],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline:
      'Brak sztywnego terminu — zgłoś dowód przed zamknięciem postępowania dowodowego. Organ może odmówić, jeżeli okoliczność została już udowodniona innymi dowodami (art. 78 § 2 KPA), a biegłego powołuje, gdy potrzebne są wiadomości specjalne (art. 84 § 1 KPA).',
    risk: 'standard',
    attachments: [
      'Dokumentacja techniczna, medyczna lub finansowa związana z opinią',
      'Propozycja pytań do biegłego',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż wiadomości specjalne, których nie może zastąpić wiedza organu ani strony (art. 84 § 1 KPA).',
      'Sformułuj pytania do biegłego tak, aby dotyczyły faktów istotnych dla rozstrzygnięcia (art. 78 § 1 KPA).',
      'Sprawdź, czy biegły nie podlega wyłączeniu na zasadach z art. 24 KPA (art. 84 § 2 KPA).',
      'Zażądaj zawiadomienia o czynnościach biegłego i umożliwienia udziału, jeżeli dowód przeprowadza się poza rozprawą (art. 79 § 2 KPA).',
      'Pamiętaj, że opinia nie wiąże organu; ocena należy do organu na podstawie całokształtu materiału (art. 80 KPA).'
    ],
    heading: 'WNIOSEK O DOPUSZCZENIE DOWODU Z OPINII BIEGŁEGO',
    intro:
      'Na podstawie art. 78 § 1 i art. 84 § 1 Kodeksu postępowania administracyjnego wnoszę o dopuszczenie dowodu z opinii biegłego.',
    sections: [
      {
        field: f('dziedzina', 'Dziedzina wiedzy specjalnej', 'Np. budownictwo, mechanika, medycyna, rachunkowość — wskaż konkretną specjalność.', 'text'),
        heading: 'Dziedzina opinii'
      },
      {
        field: f('okolicznosci', 'Fakty wymagające wiadomości specjalnych', 'Opisz okoliczności, których organ nie może ocenić bez wiedzy specjalisty.'),
        heading: 'Okoliczności sprawy'
      },
      {
        field: f('pytania', 'Pytania do biegłego', 'Sformułuj pytania numerowo; każde powinno dotyczyć jednego zagadnienia.'),
        heading: 'Pytania'
      },
      {
        field: f('biegly', 'Proponowany biegły', 'Imię i nazwisko, specjalność i dane kontaktowe albo wskaż, że wybór pozostawiasz organowi.', 'text'),
        heading: 'Propozycja biegłego'
      },
      {
        field: f('uzasadnienie', 'Znaczenie dowodu', 'Wyjaśnij, dlaczego dotychczasowe dowody nie wyjaśniają faktów i dlaczego opinia jest potrzebna.'),
        heading: 'Uzasadnienie'
      }
    ],
    requests: [
      'dopuszczenie dowodu z opinii biegłego w dziedzinie wskazanej wyżej',
      'wyznaczenie biegłego i doręczenie mi odpisu opinii',
      'umożliwienie mi udziału w czynnościach biegłego oraz zadawania pytań (art. 79 § 2 KPA)',
      'umożliwienie ustosunkowania się do opinii przed wydaniem decyzji'
    ],
    note: 'Opinia biegłego jest środkiem dowodowym, a nie rozstrzygnięciem sprawy; organ może zlecić opinię uzupełniającą.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm5-kpa-wniosek-przesluchanie-swiadka',
    category: 'Administracja',
    title: 'Wniosek o przesłuchanie świadka w postępowaniu administracyjnym',
    description:
      'Wniosek o dopuszczenie dowodu z zeznań świadka. Wskaż dane kontaktowe, fakty do potwierdzenia oraz relację świadka do stron, aby organ mógł ocenić ewentualne wyłączenia i prawo odmowy zeznań.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('78'), kpa('79'), kpa('82'), kpa('83')],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline:
      'Brak sztywnego terminu — zgłoś przed zamknięciem postępowania dowodowego. Organ może nie uwzględnić dowodu, jeżeli okoliczność została już stwierdzona (art. 78 § 2 KPA), a świadka przesłuchuje się na wniosek strony (art. 78 § 1 KPA).',
    risk: 'standard',
    attachments: [
      'Dane kontaktowe świadka',
      'Dokumenty potwierdzające okoliczności, o których ma zeznawać świadek',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Sprawdź, czy osoba nie jest wyłączona z grona świadków (art. 82 KPA).',
      'Uwzględnij prawo odmowy zeznań i odpowiedzi na pytania; nie wywieraj nacisku (art. 83 § 1 i 2 KPA).',
      'Podaj dane kontaktowe świadka i wskaż fakty, które ma potwierdzić (art. 78 § 1 KPA).',
      'Zażądaj zawiadomienia o terminie przesłuchania i umożliwienia udziału (art. 79 KPA).',
      'Przygotuj pytania; świadek jest pouczany o odpowiedzialności za fałszywe zeznania (art. 83 § 3 KPA).'
    ],
    heading: 'WNIOSEK O PRZESŁUCHANIE ŚWIADKA',
    intro:
      'Na podstawie art. 78 § 1 i art. 79 Kodeksu postępowania administracyjnego wnoszę o dopuszczenie dowodu z zeznań świadka.',
    sections: [
      {
        field: f('swiadek', 'Świadek', 'Imię i nazwisko, adres oraz telefon; wskaż, czy świadek jest osobą bliską stronie.', 'text'),
        heading: 'Dane świadka'
      },
      {
        field: f('okolicznosci', 'Fakty do potwierdzenia', 'Opisz konkretne fakty, które świadek ma potwierdzić — bez ocen i przypuszczeń.'),
        heading: 'Zakres zeznań'
      },
      {
        field: f('zwiazek', 'Relacja świadka do stron i sprawy', 'Wskaż okoliczności mogące uzasadniać odmowę zeznań lub wyłączenie (art. 82 i 83 KPA).'),
        heading: 'Relacja świadka'
      },
      {
        field: f('uzasadnienie', 'Znaczenie dowodu', 'Wyjaśnij, dlaczego zeznania są potrzebne i czego nie wyjaśniają dokumenty.'),
        heading: 'Uzasadnienie'
      }
    ],
    requests: [
      'przeprowadzenie dowodu z zeznań świadka wskazanego wyżej',
      'wezwanie świadka na termin wyznaczony przez organ',
      'zawiadomienie mnie o terminie i miejscu przesłuchania (art. 79 KPA)',
      'umożliwienie mi zadawania pytań oraz utrwalenie zeznań w protokole'
    ],
    note: 'Świadek może skorzystać z prawa odmowy zeznań; organ ocenia, czy jego zeznania są potrzebne.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm5-kpa-wniosek-ogledziny',
    category: 'Administracja',
    title: 'Wniosek o przeprowadzenie oględzin',
    description:
      'Wniosek o oględziny miejsca, rzeczy lub stanu, w tym przedmiotu znajdującego się u osoby trzeciej. Wskaż przedmiot, miejsce, dysponenta i fakty, które mają zostać ustalone.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('78'), kpa('79'), kpa('85')],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline:
      'Brak sztywnego terminu — zgłoś przed zamknięciem postępowania dowodowego. Oględziny przeprowadza się w razie potrzeby (art. 85 § 1 KPA), a osoba trzecia jest obowiązana okazać przedmiot na wezwanie organu (art. 85 § 2 KPA).',
    risk: 'standard',
    attachments: [
      'Mapa, szkic lub zdjęcia miejsca',
      'Wskazanie dysponenta przedmiotu u osoby trzeciej',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Określ przedmiot i miejsce oględzin; organ przeprowadza je w razie potrzeby (art. 85 § 1 KPA).',
      'Jeżeli przedmiot znajduje się u osoby trzeciej, wskaż ją i żądaj wezwania do okazania (art. 85 § 2 KPA).',
      'Zażądaj zawiadomienia o terminie i umożliwienia udziału (art. 79 KPA).',
      'Wskaż, jakie fakty mają zostać ustalone; oględziny nie zastępują opinii biegłego, gdy potrzebna jest wiedza specjalna.',
      'Poproś o udokumentowanie wyniku oględzin w protokole lub adnotacji.'
    ],
    heading: 'WNIOSEK O PRZEPROWADZENIE OGLĘDZIN',
    intro:
      'Na podstawie art. 78 § 1 i art. 85 § 1 Kodeksu postępowania administracyjnego wnoszę o przeprowadzenie oględzin.',
    sections: [
      {
        field: f('przedmiot', 'Przedmiot oględzin', 'Opisz miejsce, rzecz lub stan, które mają być przedmiotem oględzin.'),
        heading: 'Przedmiot'
      },
      {
        field: f('miejsce', 'Miejsce oględzin', 'Adres lub dokładna lokalizacja; wskaż, jak uzyskać dostęp.', 'text'),
        heading: 'Miejsce'
      },
      {
        field: f('dysponent', 'Dysponent przedmiotu', 'Osoba lub podmiot, u którego znajduje się przedmiot; wpisz „brak”, jeżeli przedmiot jest u strony.', 'text'),
        heading: 'Osoba trzecia'
      },
      {
        field: f('okolicznosci', 'Fakty do ustalenia', 'Wskaż, co ma zostać stwierdzone podczas oględzin i dlaczego ma to znaczenie.'),
        heading: 'Okoliczności'
      },
      {
        field: f('uzasadnienie', 'Uzasadnienie wniosku', 'Wyjaśnij, dlaczego oględziny są potrzebne i dlaczego nie wystarczą dokumenty lub zdjęcia.'),
        heading: 'Uzasadnienie'
      }
    ],
    requests: [
      'przeprowadzenie oględzin wskazanego miejsca lub przedmiotu',
      'wezwanie dysponenta do okazania przedmiotu, jeżeli znajduje się u osoby trzeciej (art. 85 § 2 KPA)',
      'zawiadomienie mnie o terminie oględzin i umożliwienie udziału (art. 79 KPA)',
      'udokumentowanie wyniku oględzin w protokole'
    ],
    note: 'Oględziny mają charakter dowodowy; organ decyduje o ich zakresie i sposobie przeprowadzenia.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm5-kpa-wniosek-dokument-od-organu',
    category: 'Administracja',
    title: 'Wniosek o zobowiązanie do przedstawienia dokumentu',
    description:
      'Wniosek o zwrócenie się przez organ do innego organu lub podmiotu o odpis albo wyciąg z dokumentu, którego strona nie może uzyskać samodzielnie. Wskaż dokument, jego posiadacza i przeszkodę w uzyskaniu.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('73'), kpa('76'), kpa('76a')],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline:
      'Brak sztywnego terminu — złóż wniosek, zanim organ zamknie postępowanie dowodowe. Organ żąda odpisu lub wyciągu, jeżeli strona sama nie może go uzyskać (art. 76a § 1 KPA).',
    risk: 'standard',
    attachments: [
      'Wskazanie dokumentu i organu, który go posiada',
      'Dowód, że nie możesz uzyskać dokumentu samodzielnie',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż dokument precyzyjnie; organ musi wiedzieć, o jaki dokument chodzi (art. 76a § 1 KPA).',
      'Wykaż, że sam nie możesz uzyskać odpisu lub wyciągu; wtedy organ występuje o niego (art. 76a § 1 KPA).',
      'Wskaż organ lub podmiot przechowujący dokument; dokument urzędowy korzysta z domniemania z art. 76 § 1 KPA.',
      'Jeżeli potrzebny jest oryginał, uzasadnij, dlaczego odpis nie wystarcza (art. 76a § 1 KPA).',
      'Sprawdź, czy dokument nie znajduje się już w aktach sprawy — wtedy wystarczy wgląd (art. 73 KPA).'
    ],
    heading: 'WNIOSEK O ZOBOWIĄZANIE DO PRZEDSTAWIENIA DOKUMENTU',
    intro:
      'Na podstawie art. 76a § 1 Kodeksu postępowania administracyjnego wnoszę o zwrócenie się do organu lub podmiotu przechowującego dokument o jego odpis albo wyciąg.',
    sections: [
      {
        field: f('dokument', 'Dokument', 'Wskaż nazwę, datę, numer, wytwórcę i czego dokument dotyczy.'),
        heading: 'Opis dokumentu'
      },
      {
        field: f('organPosiadajacy', 'Organ lub podmiot przechowujący dokument', 'Nazwa i adres organu albo podmiotu, który ma dokument.', 'text'),
        heading: 'Posiadacz dokumentu'
      },
      {
        field: f('probaUzyskania', 'Przeszkoda w samodzielnym uzyskaniu', 'Wyjaśnij, dlaczego nie możesz sam uzyskać odpisu lub wyciągu.'),
        heading: 'Przeszkoda'
      },
      {
        field: f('okolicznosci', 'Fakty, które dokument ma udowodnić', 'Wskaż okoliczności istotne dla rozstrzygnięcia i związek dokumentu z nimi.'),
        heading: 'Znaczenie dokumentu'
      }
    ],
    requests: [
      'zwrócenie się do wskazanego organu lub podmiotu o urzędowo poświadczony odpis albo wyciąg z dokumentu',
      'dopuszczenie dokumentu jako dowodu w sprawie',
      'wystąpienie o oryginał, jeżeli organ uzna to za konieczne (art. 76a § 1 KPA)',
      'poinformowanie mnie o odpowiedzi organu lub podmiotu'
    ],
    note: 'Jeżeli dokument znajduje się w aktach sprawy, prostszy może być wniosek o wgląd w akta (art. 73 KPA).',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm5-kpa-wniosek-wylaczenie-organu',
    category: 'Administracja',
    title: 'Wniosek o wyłączenie organu',
    description:
      'Wniosek o wyłączenie całego organu, gdy sprawa dotyczy interesów majątkowych jego kierownika albo kierownika organu bezpośrednio wyższego stopnia lub osób bliskich. To wąska podstawa z art. 25 KPA, różna od wyłączenia pracownika.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('24'), kpa('25'), kpa('26')],
    authority:
      'Organ wyższego stopnia nad organem załatwiającym sprawę; gdy wyłączony jest minister albo prezes samorządowego kolegium odwoławczego — Prezes Rady Ministrów (art. 26 § 2 KPA)',
    deadline:
      'Brak sztywnego terminu — zgłoś, gdy tylko dowiesz się o okoliczności. Do czasu rozstrzygnięcia organ może podejmować tylko czynności niecierpiące zwłoki (art. 25 § 2 w związku z art. 24 § 4 KPA).',
    risk: 'elevated',
    attachments: [
      'Dokumenty uprawdopodobniające powiązanie majątkowe lub rodzinne',
      'Kopia pism organu w sprawie',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Sprawdź, czy podstawa dotyczy organu (art. 25 KPA), a nie pracownika (art. 24 KPA).',
      'Wskaż osobę i jej stanowisko; art. 25 obejmuje kierownika organu oraz kierownika organu bezpośrednio wyższego stopnia.',
      'Opisz interes majątkowy i powiązanie; samo przekonanie o stronniczości nie wystarcza.',
      'Pamiętaj, że do czasu wyłączenia organ może podejmować tylko czynności niecierpiące zwłoki (art. 25 § 2 w związku z art. 24 § 4 KPA).',
      'Sprawę przejmuje organ wyższego stopnia; gdy wyłączony jest minister albo prezes SKO, organ wyznacza Prezes Rady Ministrów (art. 26 § 2 KPA).'
    ],
    heading: 'WNIOSEK O WYŁĄCZENIE ORGANU',
    intro:
      'Na podstawie art. 25 § 1 Kodeksu postępowania administracyjnego wnoszę o wyłączenie organu od załatwienia sprawy.',
    sections: [
      {
        field: f('organWykluczany', 'Organ podlegający wyłączeniu', 'Nazwa organu, który ma zostać wyłączony, i jego siedziba.', 'text'),
        heading: 'Organ wyłączany'
      },
      {
        field: f('kierownik', 'Kierownik organu', 'Imię i nazwisko oraz stanowisko kierownika organu albo kierownika organu bezpośrednio wyższego stopnia.', 'text'),
        heading: 'Osoba, której dotyczy podstawa'
      },
      {
        field: f('okolicznosci', 'Okoliczności wyłączenia', 'Opisz powiązanie i wskaż, jak sprawa dotyczy interesów majątkowych osoby wymienionej w art. 25 § 1 KPA.'),
        heading: 'Okoliczności'
      },
      {
        field: f('dowody', 'Dowody', 'Wskaż dokumenty, wpisy lub inne dowody uprawdopodobniające powiązanie i interes majątkowy.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'wyłączenie wskazanego organu od załatwienia sprawy',
      'przekazanie sprawy organowi wyższego stopnia (art. 26 § 2 KPA)',
      'wstrzymanie czynności do czasu rozstrzygnięcia o wyłączeniu, z wyjątkiem czynności niecierpiących zwłoki',
      'wyznaczenie innego organu, jeżeli wyłączony jest minister albo prezes samorządowego kolegium odwoławczego'
    ],
    note: 'Wyłączenie całego organu jest wąskie; jeżeli podstawy dotyczą konkretnego pracownika, rozważ wniosek z art. 24 KPA.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm5-kpa-wniosek-rozprawa',
    category: 'Administracja',
    title: 'Wniosek o przeprowadzenie rozprawy',
    description:
      'Wniosek o wyznaczenie rozprawy, gdy zapewni ona przyspieszenie lub uproszczenie postępowania albo gdy potrzebne jest uzgodnienie interesów stron lub wyjaśnienie sprawy z udziałem świadków, biegłych lub oględzin.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('89'), kpa('90'), kpa('92')],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline:
      'Brak sztywnego terminu — złóż wniosek przed zamknięciem postępowania. Organ wyznacza rozprawę, gdy zapewni to przyspieszenie lub uproszczenie postępowania albo wymaga tego przepis (art. 89 § 1 KPA). Termin rozprawy musi być wyznaczony tak, aby wezwania doręczono co najmniej 7 dni wcześniej (art. 92 KPA).',
    risk: 'standard',
    attachments: [
      'Lista dowodów do przeprowadzenia na rozprawie',
      'Wskazanie świadków i biegłych wraz z danymi kontaktowymi',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż przesłankę z art. 89 § 1 lub § 2 KPA: przyspieszenie, uproszczenie, uzgodnienie interesów albo wyjaśnienie sprawy z udziałem świadków, biegłych lub oględzin.',
      'Podaj listę dowodów i osób do wezwania; organ wzywa strony, świadków i biegłych (art. 90 KPA).',
      'Pamiętaj, że wezwania i ogłoszenie o rozprawie muszą być doręczone co najmniej 7 dni przed rozprawą (art. 92 KPA).',
      'Przygotuj pytania i stanowisko; na rozprawie można składać wyjaśnienia, żądania i dowody.',
      'Zachowaj kopię wniosku; brak rozprawy nie zamyka możliwości zgłoszenia dowodów w innej formie.'
    ],
    heading: 'WNIOSEK O PRZEPROWADZENIE ROZPRAWY',
    intro:
      'Na podstawie art. 89 § 1 Kodeksu postępowania administracyjnego wnoszę o przeprowadzenie rozprawy w sprawie.',
    sections: [
      {
        field: f('cel', 'Cel rozprawy', 'Wyjaśnij, w jaki sposób rozprawa przyspieszy lub uprości postępowanie albo dlaczego jest potrzebna do uzgodnienia interesów stron.'),
        heading: 'Cel'
      },
      {
        field: f('dowody', 'Dowody do przeprowadzenia', 'Wskaż świadków, biegłych, dokumenty lub oględziny, które mają być przedmiotem rozprawy.'),
        heading: 'Dowody'
      },
      {
        field: f('uczestnicy', 'Osoby do wezwania', 'Wskaż osoby, które powinny zostać wezwane, oraz ich dane kontaktowe.'),
        heading: 'Uczestnicy'
      },
      {
        field: f('okolicznosci', 'Fakty sporne', 'Opisz kwestie wymagające wyjaśnienia lub uzgodnienia na rozprawie.'),
        heading: 'Okoliczności'
      }
    ],
    requests: [
      'wyznaczenie rozprawy w sprawie',
      'wezwanie stron, świadków i biegłych wskazanych we wniosku (art. 90 KPA)',
      'zawiadomienie mnie o terminie, miejscu i przedmiocie rozprawy',
      'przeprowadzenie na rozprawie wskazanych dowodów oraz sporządzenie protokołu'
    ],
    note: 'Organ decyduje o przeprowadzeniu rozprawy; wniosek nie gwarantuje jej wyznaczenia.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm5-kpa-wniosek-potwierdzenie-podania',
    category: 'Administracja',
    title: 'Wniosek o potwierdzenie wniesienia podania',
    description:
      'Żądanie pisemnego potwierdzenia wniesienia podania, gdy liczy się data i godzina złożenia. Potwierdzenie jest dowodem w razie sporu o termin i nie zastępuje rozstrzygnięcia sprawy.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('63')],
    authority: 'Organ administracji publicznej, do którego wniesiono podanie',
    deadline:
      'Brak terminu ustawowego — organ potwierdza wniesienie podania na żądanie wnoszącego (art. 63 § 4 KPA). Złóż żądanie równocześnie z podaniem albo niezwłocznie po jego wniesieniu.',
    risk: 'standard',
    attachments: [
      'Kopia podania, którego dotyczy żądanie',
      'Dowód wniesienia (potwierdzenie elektroniczne, wydruk, zdjęcie)',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Złóż żądanie razem z podaniem albo niezwłocznie po jego wniesieniu; organ potwierdza wniesienie na żądanie (art. 63 § 4 KPA).',
      'Wskaż datę i sposób wniesienia; przy podaniu elektronicznym zachowaj urzędowe poświadczenie odbioru.',
      'Poproś o potwierdzenie z datą, godziną i podpisem pracownika; to dowód w razie sporu o termin.',
      'Dołącz kopię podania; przechowuj potwierdzenie razem z kopią.',
      'Pamiętaj, że potwierdzenie nie jest decyzją ani postanowieniem; nie zastępuje rozstrzygnięcia sprawy.'
    ],
    heading: 'WNIOSEK O POTWIERDZENIE WNIESIENIA PODANIA',
    intro:
      'Na podstawie art. 63 § 4 Kodeksu postępowania administracyjnego wnoszę o potwierdzenie wniesienia podania.',
    sections: [
      {
        field: f('dataPodania', 'Data wniesienia podania', 'Data, której potwierdzenie ma dotyczyć.', 'date'),
        heading: 'Data podania'
      },
      {
        field: f(
          'sposob',
          'Sposób wniesienia',
          'Wybierz sposób, w jaki podanie zostało wniesione.',
          'select',
          [
            'osobiście w siedzibie organu',
            'listem poleconym',
            'przez e-Doręczenia',
            'przez konto w systemie teleinformatycznym organu',
            'faksem',
            'ustnie do protokołu'
          ]
        ),
        heading: 'Sposób wniesienia'
      },
      {
        field: f('zakres', 'Zakres potwierdzenia', 'Wskaż, jakie dane ma zawierać potwierdzenie: data i godzina wniesienia, sygnatura, podpis pracownika.'),
        heading: 'Zakres żądania'
      }
    ],
    requests: [
      'potwierdzenie wniesienia wskazanego podania',
      'wydanie pisemnego potwierdzenia z datą i godziną wniesienia',
      'wskazanie sygnatury nadanej podaniu oraz osoby przyjmującej'
    ],
    note: 'Potwierdzenie wniesienia podania służy dowodzeniu daty; nie przesądza o wszczęciu postępowania.',
    withSygnatura: false,
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm5-kpa-wniosek-organizacja-spoleczna',
    category: 'Administracja',
    title: 'Wniosek organizacji społecznej o dopuszczenie do udziału w postępowaniu',
    description:
      'Wniosek organizacji społecznej o dopuszczenie do postępowania, jeżeli jest to uzasadnione celami statutowymi i przemawia za tym interes społeczny. Po dopuszczeniu organizacja działa na prawach strony. W polu imienia i nazwiska wpisz przedstawiciela organizacji.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('31')],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline:
      'Brak sztywnego terminu — złóż wniosek, gdy tylko dowiesz się o postępowaniu. Organ rozstrzyga postanowieniem, na które służy zażalenie (art. 31 § 2 KPA).',
    risk: 'standard',
    attachments: [
      'Statut organizacji',
      'Uchwała zarządu o przystąpieniu do postępowania',
      'Wskazanie interesu społecznego',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż podstawę z art. 31 § 1 pkt 2 KPA; samo istnienie organizacji nie wystarcza.',
      'Dołącz statut i wskaż cele statutowe związane ze sprawą.',
      'Wykaż interes społeczny; organ ocenia go samodzielnie.',
      'Organ rozstrzyga postanowieniem; na odmowę służy zażalenie (art. 31 § 2 KPA).',
      'Po dopuszczeniu organizacja działa na prawach strony (art. 31 § 3 KPA); w polu imię i nazwisko wpisz przedstawiciela.'
    ],
    heading: 'WNIOSEK O DOPUSZCZENIE ORGANIZACJI SPOŁECZNEJ DO UDZIAŁU W POSTĘPOWANIU',
    intro:
      'Na podstawie art. 31 § 1 pkt 2 Kodeksu postępowania administracyjnego wnoszę o dopuszczenie organizacji społecznej do udziału w postępowaniu.',
    sections: [
      {
        field: f('organizacja', 'Organizacja społeczna', 'Pełna nazwa, siedziba oraz numer w KRS lub innym rejestrze.', 'text'),
        heading: 'Dane organizacji'
      },
      {
        field: f('celeStatutowe', 'Cele statutowe', 'Wskaż konkretne postanowienia statutu i cele, które uzasadniają udział w sprawie.'),
        heading: 'Cele statutowe'
      },
      {
        field: f('interesSpoleczny', 'Interes społeczny', 'Wyjaśnij, dlaczego udział organizacji jest uzasadniony interesem społecznym.'),
        heading: 'Interes społeczny'
      },
      {
        field: f('zwiazekSprawy', 'Związek sprawy z celami organizacji', 'Opisz, czego dotyczy sprawa i jak wiąże się z celami statutowymi organizacji.'),
        heading: 'Związek ze sprawą'
      }
    ],
    requests: [
      'dopuszczenie organizacji do udziału w postępowaniu na podstawie art. 31 § 1 pkt 2 KPA',
      'doręczanie organizacji wszystkich pism i rozstrzygnięć w sprawie',
      'umożliwienie organizacji udziału w postępowaniu na prawach strony (art. 31 § 3 KPA)'
    ],
    note: 'Wniosek składa organizacja, nie strona postępowania; podpisuje go osoba uprawniona do reprezentacji.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm5-kpa-wniosek-wyjasnienie-decyzji',
    category: 'Administracja',
    title: 'Wniosek o wyjaśnienie wątpliwości co do treści decyzji',
    description:
      'Wniosek o wyjaśnienie treści decyzji, gdy jej sformułowania budzą wątpliwości praktyczne. Organ wyjaśnia je w drodze postanowienia; to nie jest wniosek o zmianę rozstrzygnięcia ani o sprostowanie omyłki.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('111'), kpa('113')],
    authority: 'Organ administracji publicznej, który wydał decyzję',
    deadline:
      'Brak terminu ustawowego — złóż wniosek, gdy tylko pojawią się wątpliwości. Organ wyjaśnia treść decyzji w drodze postanowienia, na które służy zażalenie (art. 113 § 2 i § 3 KPA).',
    risk: 'standard',
    attachments: [
      'Kopia decyzji',
      'Wskazanie fragmentów budzących wątpliwość',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Art. 113 § 2 KPA służy wyjaśnieniu treści decyzji, a nie jej zmianie.',
      'Wskaż konkretny fragment i opisz wątpliwość; ogólne stwierdzenie, że decyzja jest niejasna, nie wystarcza.',
      'Odróżnij ten wniosek od sprostowania oczywistej omyłki (art. 113 § 1 KPA) i uzupełnienia decyzji (art. 111 KPA).',
      'Organ wydaje postanowienie; na postanowienie o wyjaśnieniu służy zażalenie (art. 113 § 3 KPA).',
      'Nie używaj tego wniosku do podważania ustaleń faktycznych; od tego są środki zaskarżenia.'
    ],
    heading: 'WNIOSEK O WYJAŚNIENIE WĄTPLIWOŚCI CO DO TREŚCI DECYZJI',
    intro:
      'Na podstawie art. 113 § 2 Kodeksu postępowania administracyjnego wnoszę o wyjaśnienie wątpliwości co do treści decyzji.',
    sections: [
      {
        field: f('dataDecyzji', 'Data decyzji', 'Data wydania decyzji, której dotyczy wniosek.', 'date'),
        heading: 'Decyzja'
      },
      {
        field: f('fragment', 'Fragment budzący wątpliwość', 'Wskaż cytat lub numer części decyzji, która budzi wątpliwość.'),
        heading: 'Fragment'
      },
      {
        field: f('watpliwosc', 'Opis wątpliwości', 'Opisz, na czym polega niejasność i jakie skutki praktyczne wywołuje.'),
        heading: 'Wątpliwość'
      },
      {
        field: f('oczekiwane', 'Oczekiwane wyjaśnienie', 'Wskaż, jakiego wyjaśnienia oczekujesz; nie żądaj zmiany rozstrzygnięcia.'),
        heading: 'Oczekiwane wyjaśnienie'
      }
    ],
    requests: [
      'wyjaśnienie treści decyzji w zakresie wskazanym wyżej',
      'wydanie postanowienia o wyjaśnieniu (art. 113 § 2 KPA)',
      'doręczenie postanowienia wraz z pouczeniem o zażaleniu'
    ],
    note: 'Wyjaśnienie nie zmienia decyzji; jeśli kwestionujesz rozstrzygnięcie, rozważ odwołanie lub inny środek.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm5-kpa-wniosek-doreczenie-decyzji',
    category: 'Administracja',
    title: 'Wniosek o doręczenie decyzji',
    description:
      'Wniosek o doręczenie decyzji, której wydanie zostało zasygnalizowane, ale której strona nie otrzymała. Doręczenie uruchamia i porządkuje termin odwołania; wskaż prawidłowy adres i sposób dowiedzenia się o decyzji.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('40'), kpa('109'), kpa('129')],
    authority: 'Organ administracji publicznej, który wydał decyzję',
    deadline:
      'Brak terminu ustawowego na złożenie wniosku. Decyzję doręcza się stronom na piśmie (art. 109 § 1 KPA), a termin odwołania liczy się od doręczenia (art. 129 § 2 KPA).',
    risk: 'elevated',
    attachments: [
      'Kopia pisma, z którego wynika wydanie decyzji',
      'Dowód wniesienia podania lub korespondencja z organem',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Decyzję doręcza się stronom na piśmie (art. 109 § 1 KPA); żądaj odpisu z pouczeniem.',
      'Wskaż prawidłowy adres; przy pełnomocniku pisma doręcza się pełnomocnikowi (art. 40 § 2 KPA).',
      'Termin odwołania liczy się od doręczenia decyzji (art. 129 § 2 KPA); nie licz go od dowiedzenia się o jej wydaniu.',
      'Zachowaj dowód nadania wniosku i kopię korespondencji.',
      'Jeżeli organ twierdzi, że doręczył decyzję, żądaj dowodu doręczenia i daty.'
    ],
    heading: 'WNIOSEK O DORĘCZENIE DECYZJI',
    intro:
      'Na podstawie art. 109 § 1 Kodeksu postępowania administracyjnego wnoszę o doręczenie decyzji wydanej w sprawie.',
    sections: [
      {
        field: f('dataDecyzji', 'Data decyzji', 'Znana lub przypuszczalna data wydania decyzji.', 'date'),
        heading: 'Decyzja'
      },
      {
        field: f('sposobPowiadomienia', 'Skąd wiesz o decyzji', 'Wskaż pismo, rozmowę, BIP, system teleinformatyczny lub inne źródło informacji.'),
        heading: 'Źródło informacji'
      },
      {
        field: f('adresDoreczenia', 'Adres doręczenia', 'Wskaż adres, na który decyzja ma zostać doręczona; przy pełnomocniku podaj jego dane.'),
        heading: 'Adres doręczenia'
      }
    ],
    requests: [
      'doręczenie mi decyzji wraz z pouczeniem o środkach zaskarżenia',
      'wskazanie daty doręczenia decyzji',
      'przekazanie dowodu doręczenia, jeżeli organ twierdzi, że decyzja została już doręczona'
    ],
    note: 'Wniosek nie wstrzymuje biegu terminów; jeżeli decyzja została doręczona, licz termin od daty doręczenia.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm5-kpa-wniosek-mediacja',
    category: 'Administracja',
    title: 'Wniosek o przeprowadzenie mediacji',
    description:
      'Wniosek o mediację w toku postępowania administracyjnego, gdy charakter sprawy na to pozwala. Mediacja jest dobrowolna; strona może wskazać mediatora, a organ kieruje sprawę do mediacji postanowieniem.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('96a'), kpa('96b'), kpa('96d'), kpa('96e'), kpa('96n')],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline:
      'Brak sztywnego terminu — mediację można przeprowadzić w toku postępowania, jeżeli pozwala na to charakter sprawy (art. 96a § 1 KPA). Organ może zawiadomić o możliwości mediacji na każdym etapie (art. 96b § 1 KPA); na zgodę i wybór mediatora jest 14 dni od zawiadomienia (art. 96b § 3 KPA).',
    risk: 'standard',
    attachments: [
      'Wskazanie mediatora lub jego danych kontaktowych',
      'Dokumenty istotne dla możliwych ustaleń',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Sprawdź, czy charakter sprawy pozwala na mediację (art. 96a § 1 i § 1a KPA).',
      'Pamiętaj, że mediacja jest dobrowolna; potrzebna jest zgoda uczestników (art. 96a § 2 KPA).',
      'Możesz wskazać mediatora we wniosku (art. 96b § 2 KPA); organ i tak ocenia jego kwalifikacje.',
      'Na wyrażenie zgody i wybór mediatora jest 14 dni od zawiadomienia (art. 96b § 3 KPA).',
      'Organ kieruje sprawę do mediacji postanowieniem i odracza rozpatrzenie sprawy do dwóch miesięcy (art. 96d i 96e KPA).'
    ],
    heading: 'WNIOSEK O PRZEPROWADZENIE MEDIACJI',
    intro:
      'Na podstawie art. 96a § 1 i art. 96b § 1 Kodeksu postępowania administracyjnego wnoszę o przeprowadzenie mediacji.',
    sections: [
      {
        field: f('charakterSprawy', 'Charakter sprawy', 'Wyjaśnij, dlaczego charakter sprawy pozwala na mediację; wskaż, czy dotyczy uznania administracyjnego lub dziedziny z art. 96a § 1a KPA.'),
        heading: 'Charakter sprawy'
      },
      {
        field: f('mediator', 'Proponowany mediator', 'Imię i nazwisko, adres i kwalifikacje mediatora; wpisz „brak”, jeżeli wybór pozostawiasz organowi.', 'text'),
        heading: 'Mediator'
      },
      {
        field: f('oczekiwania', 'Możliwe ustalenia', 'Opisz możliwe ustalenia lub warunki ugody; pamiętaj, że mediacja nie może wykraczać poza prawo.'),
        heading: 'Możliwe ustalenia'
      },
      {
        field: f('stanowiskoStron', 'Stanowisko innych stron', 'Wskaż, czy inne strony są gotowe do mediacji; jeżeli nie wiesz, napisz to wprost.'),
        heading: 'Stanowisko stron'
      }
    ],
    requests: [
      'zawiadomienie stron o możliwości przeprowadzenia mediacji (art. 96b § 1 KPA)',
      'skierowanie sprawy do mediacji postanowieniem (art. 96d KPA)',
      'wyznaczenie wskazanego mediatora albo mediatora wybranego przez organ',
      'odroczenie rozpatrzenia sprawy na okres mediacji (art. 96e KPA)'
    ],
    note: 'Mediacja nie gwarantuje ugody; ustalenia wiążą tylko w granicach prawa (art. 96n KPA).',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm5-kpa-wniosek-wygaśniecie-decyzji',
    category: 'Administracja',
    title: 'Wniosek o stwierdzenie wygaśnięcia decyzji',
    description:
      'Wniosek do organu pierwszej instancji o stwierdzenie wygaśnięcia decyzji bezprzedmiotowej albo wydanej z zastrzeżeniem niewykonanego warunku. To odrębny tryb od stwierdzenia nieważności i wznowienia postępowania.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('145'), kpa('156'), kpa('162')],
    authority: 'Organ administracji publicznej, który wydał decyzję w pierwszej instancji (art. 162 § 1 KPA)',
    deadline:
      'Brak terminu ustawowego — złóż wniosek, gdy tylko wystąpi przesłanka wygaśnięcia. Organ stwierdza wygaśnięcie w drodze decyzji (art. 162 § 1 i § 3 KPA).',
    risk: 'elevated',
    attachments: [
      'Kopia decyzji',
      'Dowody wystąpienia przesłanki wygaśnięcia',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż organ, który wydał decyzję w pierwszej instancji; tylko ten organ stwierdza wygaśnięcie (art. 162 § 1 KPA).',
      'Wybierz konkretną przesłankę z art. 162 § 1 lub § 2 KPA; nie mieszaj jej z nieważnością (art. 156 KPA) ani wznowieniem (art. 145 KPA).',
      'Opisz bezprzedmiotowość albo niewykonanie warunku; dołącz dowody.',
      'Przy art. 162 § 1 pkt 1 wskaż interes społeczny lub interes strony, jeżeli nie nakazuje tego przepis prawa.',
      'Rozstrzygnięcie następuje w drodze decyzji (art. 162 § 3 KPA), a nie postanowienia.'
    ],
    heading: 'WNIOSEK O STWIERDZENIE WYGAŚNIĘCIA DECYZJI',
    intro:
      'Na podstawie art. 162 § 1 Kodeksu postępowania administracyjnego wnoszę o stwierdzenie wygaśnięcia decyzji.',
    sections: [
      {
        field: f('dataDecyzji', 'Data decyzji', 'Data wydania decyzji, której dotyczy wniosek.', 'date'),
        heading: 'Decyzja'
      },
      {
        field: f(
          'podstawa',
          'Podstawa wygaśnięcia',
          'Wybierz właściwą przesłankę z art. 162 KPA.',
          'select',
          [
            'art. 162 § 1 pkt 1 — decyzja bezprzedmiotowa, a stwierdzenie wygaśnięcia nakazuje prawo albo leży w interesie społecznym lub strony',
            'art. 162 § 1 pkt 2 — strona nie dopełniła warunku zastrzeżonego w decyzji',
            'art. 162 § 2 — uchylenie decyzji wydanej z zastrzeżeniem czynności, których strona nie dopełniła'
          ]
        ),
        heading: 'Podstawa'
      },
      {
        field: f('okolicznosci', 'Okoliczności uzasadniające', 'Opisz fakty uzasadniające wygaśnięcie albo uchylenie; wskaż daty i dowody.'),
        heading: 'Okoliczności'
      },
      {
        field: f('interes', 'Interes społeczny lub interes strony', 'Wypełnij, jeżeli opierasz wniosek na art. 162 § 1 pkt 1 KPA; wskaż, na czym polega interes.'),
        heading: 'Interes'
      }
    ],
    requests: [
      'stwierdzenie wygaśnięcia decyzji na podstawie wskazanej przesłanki',
      'ewentualnie uchylenie decyzji, jeżeli zachodzi podstawa z art. 162 § 2 KPA',
      'doręczenie decyzji kończącej postępowanie wraz z pouczeniem'
    ],
    note: 'Wygaśnięcie dotyczy decyzji, która stała się bezprzedmiotowa lub której warunek nie został spełniony; to nie jest unieważnienie decyzji.',
    addedIn: BATCH
  })
];
