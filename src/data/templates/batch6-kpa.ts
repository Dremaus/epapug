import type { LetterTemplate, TemplateField } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 6 (sesja 6, 2026-12-05): Kodeks postępowania administracyjnego — pisma procesowe.
 *
 * Zasady partii:
 * - każdy citation wskazuje artykuł obecny w public/corpus/acts/kpa.json;
 * - numery z literą (np. 76a, 96a, 145a) zapisujemy bez indeksu górnego;
 * - nie podajemy kwot ani opłat — KPA ich nie reguluje w tych trybach;
 * - ryzyko „standard” przy wglądzie, kopiach i dowodach, „elevated” przy pismach
 *   dotyczących decyzji, zawieszenia i terminów.
 *
 * Świadome rozróżnienia od istniejących wzorów:
 * - „dostęp do akt” (administrative.ts) obejmuje wgląd i kopie łącznie; tutaj
 *   osobno: uwierzytelniona kopia jednego dokumentu oraz wgląd na etapie odwoławczym;
 * - „przesłuchanie świadka” (batch5-kpa.ts) dotyczy zwykłego wezwania; tutaj
 *   przesłuchanie w miejscu pobytu (art. 50 § 3 KPA);
 * - „zawieszenie postępowania” (administrative.ts) opiera się na art. 98 § 1;
 *   tutaj zawieszenie z powodu zagadnienia wstępnego (art. 97 § 1 pkt 4);
 * - „umorzenie postępowania” (administrative.ts) dotyczy art. 105; tutaj
 *   umorzenie postępowania odwoławczego po cofnięciu odwołania (art. 137–138);
 * - „stwierdzenie nieważności decyzji” i „wznowienie postępowania”
 *   (administrative.ts) dotyczą decyzji; tutaj postanowienie (art. 126) oraz
 *   wznowienie na skutek orzeczenia TK (art. 145a);
 * - „uchylenie lub zmiana decyzji” (administrative.ts) dotyczy art. 154–155;
 *   tutaj nadzwyczajny tryb art. 161.
 */

const BATCH = '2026-12-05-s6';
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

export const BATCH6_KPA: LetterTemplate[] = [
  buildTemplate({
    id: 'adm6-kpa-wniosek-uzupelnienie-akt',
    category: 'Administracja',
    title: 'Wniosek o uzupełnienie akt sprawy przed wydaniem decyzji',
    description:
      'Wniosek o włączenie do akt stanowiska strony i wskazanych dokumentów oraz o umożliwienie wypowiedzenia się co do zebranego materiału przed wydaniem decyzji. Art. 10 § 1 KPA daje stronie czynny udział w każdym stadium postępowania — to inny cel niż sam wgląd w akta.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('10'), kpa('77'), kpa('78')],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline:
      'Brak sztywnego terminu — złóż wniosek przed wydaniem decyzji, ponieważ art. 10 § 1 KPA wymaga umożliwienia stronie wypowiedzenia się co do zebranych dowodów i materiałów. Odstąpienie od tej zasady jest dopuszczalne tylko w przypadkach z art. 10 § 2 KPA i musi zostać utrwalone w aktach (art. 10 § 3 KPA).',
    risk: 'standard',
    attachments: [
      'Dokumenty, które mają zostać włączone do akt',
      'Projekt stanowiska strony',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż dokumenty lub okoliczności, które mają zostać dodane do akt; ogólne żądanie uaktualnienia akt nie wystarcza (art. 77 § 1 KPA).',
      'Powtórz żądanie przed wydaniem decyzji — art. 10 § 1 KPA obejmuje wypowiedzenie się co do zebranych dowodów i zgłoszonych żądań.',
      'Jeżeli organ odstąpił od zasady z art. 10 § 1 KPA, żądaj adnotacji o przyczynach odstąpienia (art. 10 § 3 KPA).',
      'Nie mieszaj tego wniosku z żądaniem przeprowadzenia dowodu; dowód zgłaszasz na podstawie art. 78 § 1 KPA.',
      'Zachowaj kopię wniosku i potwierdzenie jego złożenia.'
    ],
    heading: 'WNIOSEK O UZUPEŁNIENIE AKT SPRAWY',
    intro:
      'Na podstawie art. 10 § 1 i art. 77 § 1 Kodeksu postępowania administracyjnego wnoszę o uzupełnienie akt sprawy i umożliwienie mi wypowiedzenia się przed wydaniem decyzji.',
    sections: [
      {
        field: f('zakresAkt', 'Zakres uzupełnienia akt', 'Wskaż dokumenty, pisma lub stanowiska, które mają zostać włączone do akt sprawy.'),
        heading: 'Zakres uzupełnienia'
      },
      {
        field: f('stanowisko', 'Stanowisko strony', 'Przedstaw swoje stanowisko co do dotychczas zebranych dowodów i materiałów.'),
        heading: 'Stanowisko'
      },
      {
        field: f('dowody', 'Dokumenty do dołączenia', 'Wymień dokumenty i wskaż, czego dotyczą; dołącz ich kopie.'),
        heading: 'Dokumenty'
      },
      {
        field: f('uzasadnienie', 'Znaczenie dla rozstrzygnięcia', 'Wyjaśnij, dlaczego uzupełnienie akt jest istotne przed wydaniem decyzji.'),
        heading: 'Uzasadnienie'
      }
    ],
    requests: [
      'włączenie wskazanych dokumentów i stanowiska do akt sprawy',
      'umożliwienie mi wypowiedzenia się co do zebranych dowodów i materiałów przed wydaniem decyzji (art. 10 § 1 KPA)',
      'potwierdzenie, które dokumenty zostały włączone do akt',
      'utrwalenie w aktach ewentualnego odstąpienia od zasady z art. 10 § 1 KPA (art. 10 § 3 KPA)'
    ],
    note: 'Uzupełnienie akt nie jest równoznaczne z uwzględnieniem dowodu; organ ocenia cały materiał na podstawie art. 80 KPA.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm6-kpa-wniosek-kopia-uwierzytelniona',
    category: 'Administracja',
    title: 'Wniosek o wydanie uwierzytelnionej kopii dokumentu z akt',
    description:
      'Wniosek o wydanie uwierzytelnionego odpisu lub kopii jednego wskazanego dokumentu z akt sprawy, gdy kopia ma być przedstawiona innemu organowi, sądowi lub kontrahentowi. Podstawa: art. 73 § 2 KPA; to nie jest ogólny wgląd w akta.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('73'), kpa('74')],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline:
      'Brak terminu ustawowego — złóż wniosek, gdy dokument jest potrzebny. Uwierzytelnienie odpisu lub kopii wymaga ważnego interesu strony (art. 73 § 2 KPA); odmowa następuje w drodze postanowienia, na które służy zażalenie (art. 74 § 2 KPA).',
    risk: 'standard',
    attachments: [
      'Kopia dokumentu, jeżeli jest w Twoim posiadaniu',
      'Wskazanie organu lub podmiotu, któremu kopia ma być przedstawiona',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż jeden konkretny dokument: nazwę, datę, autora i miejsce w aktach.',
      'Uzasadnij ważny interes strony — na przykład konieczność przedstawienia dokumentu innemu organowi (art. 73 § 2 KPA).',
      'Odróżnij uwierzytelnioną kopię (art. 73 § 2 KPA) od zwykłej kopii lub wglądu (art. 73 § 1 KPA).',
      'Sprawdź, czy dokument nie jest objęty wyłączeniem z art. 74 § 1 KPA.',
      'Od odmowy służy zażalenie na postanowienie (art. 74 § 2 KPA).'
    ],
    heading: 'WNIOSEK O WYDANIE UWIERZYTELNIONEJ KOPII DOKUMENTU',
    intro:
      'Na podstawie art. 73 § 2 Kodeksu postępowania administracyjnego wnoszę o wydanie uwierzytelnionego odpisu lub kopii wskazanego dokumentu z akt sprawy.',
    sections: [
      {
        field: f('dokument', 'Opis dokumentu', 'Podaj nazwę, datę, autora, numer i krótką treść dokumentu.'),
        heading: 'Dokument'
      },
      {
        field: f('interes', 'Ważny interes strony', 'Wyjaśnij, do czego kopia jest potrzebna i dlaczego zwykła kopia nie wystarcza.'),
        heading: 'Interes strony'
      },
      {
        field: f('odbiorca', 'Odbiorca uwierzytelnionej kopii', 'Organ, sąd lub podmiot, któremu dokument ma być przedstawiony.', 'text'),
        heading: 'Odbiorca'
      },
      {
        field: f(
          'forma',
          'Forma wydania',
          'Wybierz formę, w jakiej kopia ma zostać wydana.',
          'select',
          [
            'kopia papierowa poświadczona za zgodność z oryginałem',
            'odpis uwierzytelniony',
            'kopia w postaci elektronicznej'
          ]
        ),
        heading: 'Forma'
      }
    ],
    requests: [
      'wydanie uwierzytelnionej kopii lub odpisu wskazanego dokumentu (art. 73 § 2 KPA)',
      'poświadczenie zgodności kopii z oryginałem',
      'wydanie dokumentu w formie wskazanej we wniosku',
      'w razie odmowy — wydanie postanowienia z pouczeniem o zażaleniu (art. 74 § 2 KPA)'
    ],
    note: 'Uwierzytelnienie dotyczy zgodności kopii z aktami, a nie mocy dowodowej dokumentu.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm6-kpa-wniosek-wglad-akta-odwolawcze',
    category: 'Administracja',
    title: 'Wniosek o wgląd do akt w postępowaniu odwoławczym',
    description:
      'Wniosek o umożliwienie wglądu w akta sprawy przed organem odwoławczym, w tym w akta przekazane przez organ pierwszej instancji. Do postępowania odwoławczego stosuje się przepisy o postępowaniu pierwszoinstancyjnym (art. 140 KPA), więc prawo z art. 73 § 1 KPA działa także na tym etapie.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('73'), kpa('74'), kpa('133'), kpa('140')],
    authority: 'Organ odwoławczy — organ administracji publicznej wyższego stopnia',
    deadline:
      'Brak terminu ustawowego — złóż wniosek przed rozpatrzeniem odwołania. Prawo wglądu wynika z art. 73 § 1 KPA w związku z art. 140 KPA; odmowa następuje w drodze postanowienia, na które służy zażalenie (art. 74 § 2 KPA).',
    risk: 'standard',
    attachments: [
      'Kopia odwołania',
      'Kopia decyzji pierwszej instancji',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż organ odwoławczy i sygnaturę sprawy odwoławczej.',
      'Zażądaj wglądu także w akta przekazane przez organ pierwszej instancji (art. 133 KPA).',
      'Pamiętaj, że art. 73 § 1 KPA stosuje się w postępowaniu odwoławczym przez art. 140 KPA.',
      'Wskaż, czy chcesz także sporządzać notatki lub kopie.',
      'Od odmowy służy zażalenie (art. 74 § 2 KPA).'
    ],
    heading: 'WNIOSEK O WGLĄD DO AKT W POSTĘPOWANIU ODWOŁAWCZYM',
    intro:
      'Na podstawie art. 73 § 1 w związku z art. 140 Kodeksu postępowania administracyjnego wnoszę o umożliwienie mi wglądu w akta sprawy przed organem odwoławczym.',
    sections: [
      {
        field: f('etap', 'Etap postępowania', 'Wskaż, że sprawa jest w postępowaniu odwoławczym, i podaj sygnaturę odwołania.'),
        heading: 'Etap'
      },
      {
        field: f('zakres', 'Zakres akt', 'Wskaż dokumenty lub części akt, które chcesz przeglądać.'),
        heading: 'Zakres akt'
      },
      {
        field: f('czynnosci', 'Żądane czynności', 'Wskaż, czy chcesz tylko wglądu, czy także notatek, kopii lub odpisów.'),
        heading: 'Czynności'
      },
      {
        field: f('termin', 'Proponowany termin', 'Podaj termin lub przedział, w którym możesz stawić się w siedzibie organu.', 'text'),
        heading: 'Termin'
      }
    ],
    requests: [
      'umożliwienie wglądu w akta sprawy przed organem odwoławczym',
      'udostępnienie akt przekazanych przez organ pierwszej instancji',
      'umożliwienie sporządzania notatek i kopii (art. 73 § 1 KPA)',
      'w razie odmowy — wydanie postanowienia z pouczeniem o zażaleniu (art. 74 § 2 KPA)'
    ],
    note: 'Wgląd odbywa się w lokalu organu w obecności pracownika (art. 73 § 1a KPA); organ może też udostępnić akta w systemie teleinformatycznym (art. 73 § 3 KPA).',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm6-kpa-wniosek-swiadek-miejsce-pobytu',
    category: 'Administracja',
    title: 'Wniosek o przesłuchanie świadka w miejscu jego pobytu',
    description:
      'Wniosek o przesłuchanie świadka, który z powodu choroby, kalectwa lub innej nie dającej się pokonać przeszkody nie może stawić się w siedzibie organu. Art. 50 § 3 KPA pozwala organowi dokonać czynności w miejscu pobytu osoby.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('50'), kpa('78'), kpa('79'), kpa('83')],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline:
      'Brak sztywnego terminu — złóż wniosek, gdy tylko wiadomo, że świadek nie może się stawić. Organ może przesłuchać osobę w miejscu jej pobytu, jeżeli pozwalają na to okoliczności (art. 50 § 3 KPA), a o terminie dowodu trzeba zawiadomić stronę co najmniej 7 dni wcześniej (art. 79 § 1 KPA).',
    risk: 'standard',
    attachments: [
      'Zaświadczenie lekarskie lub inny dowód przeszkody',
      'Dane kontaktowe świadka',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż przeszkodę z art. 50 § 3 KPA: chorobę, kalectwo lub inną nie dającą się pokonać przeszkodę.',
      'Dołącz dowód przeszkody, na przykład zaświadczenie lekarskie.',
      'Podaj adres miejsca pobytu świadka i wskaż, czy warunki pozwalają na przesłuchanie.',
      'Zażądaj zawiadomienia o terminie i umożliwienia udziału (art. 79 § 1 i 2 KPA).',
      'Pamiętaj o pouczeniu świadka o prawie odmowy zeznań (art. 83 § 3 KPA).'
    ],
    heading: 'WNIOSEK O PRZESŁUCHANIE ŚWIADKA W MIEJSCU JEGO POBYTU',
    intro:
      'Na podstawie art. 50 § 3 i art. 78 § 1 Kodeksu postępowania administracyjnego wnoszę o przesłuchanie świadka w miejscu jego pobytu.',
    sections: [
      {
        field: f('swiadek', 'Świadek', 'Imię i nazwisko, adres miejsca pobytu i telefon.', 'text'),
        heading: 'Dane świadka'
      },
      {
        field: f('przeszkoda', 'Przeszkoda w stawiennictwie', 'Opisz chorobę, kalectwo lub inną przeszkodę i wskaż dowód.'),
        heading: 'Przeszkoda'
      },
      {
        field: f('okolicznosci', 'Fakty do potwierdzenia', 'Wskaż okoliczności, o których świadek ma zeznawać.'),
        heading: 'Zakres zeznań'
      },
      {
        field: f('warunki', 'Warunki przesłuchania', 'Wskaż, czy w miejscu pobytu są warunki do przeprowadzenia czynności i kto będzie obecny.'),
        heading: 'Warunki'
      }
    ],
    requests: [
      'przeprowadzenie dowodu z zeznań świadka w miejscu jego pobytu (art. 50 § 3 KPA)',
      'zawiadomienie mnie o terminie i miejscu przesłuchania (art. 79 § 1 KPA)',
      'umożliwienie mi udziału i zadawania pytań (art. 79 § 2 KPA)',
      'sporządzenie protokołu przesłuchania (art. 67 § 2 pkt 2 KPA)'
    ],
    note: 'Przesłuchanie w miejscu pobytu jest formą przeprowadzenia dowodu, a nie odrębnym dowodem; organ ocenia, czy okoliczności na to pozwalają.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm6-kpa-wniosek-zajecie-stanowiska',
    category: 'Administracja',
    title: 'Wniosek o zwrócenie się do innego organu o zajęcie stanowiska',
    description:
      'Wniosek o to, aby organ prowadzący sprawę wystąpił do innego organu o opinię, zgodę albo inne stanowisko wymagane prawem. Art. 106 KPA określa tryb i dwutygodniowy termin na zajęcie stanowiska; to inna instytucja niż żądanie dokumentu z art. 76a KPA.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('106')],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline:
      'Brak terminu na złożenie wniosku, ale organ, do którego zwrócono się o stanowisko, ma je przedstawić niezwłocznie, nie później niż w terminie dwóch tygodni (art. 106 § 3 KPA). Stronę zawiadamia się o zwróceniu się do innego organu (art. 106 § 2 KPA).',
    risk: 'standard',
    attachments: [
      'Wskazanie przepisu wymagającego stanowiska innego organu',
      'Projekt pytania lub zakresu opinii',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż przepis prawa, który uzależnia wydanie decyzji od zajęcia stanowiska przez inny organ (art. 106 § 1 KPA).',
      'Podaj nazwę i adres organu, do którego organ ma wystąpić.',
      'Sformułuj pytania lub zakres stanowiska precyzyjnie.',
      'Zażądaj zawiadomienia o wystąpieniu do innego organu (art. 106 § 2 KPA).',
      'Pamiętaj, że stanowisko następuje w drodze postanowienia, na które służy zażalenie (art. 106 § 5 KPA).'
    ],
    heading: 'WNIOSEK O ZWRÓCENIE SIĘ DO INNEGO ORGANU O ZAJĘCIE STANOWISKA',
    intro:
      'Na podstawie art. 106 § 1 Kodeksu postępowania administracyjnego wnoszę o zwrócenie się do wskazanego organu o zajęcie stanowiska wymaganego do wydania decyzji.',
    sections: [
      {
        field: f('organStanowisko', 'Organ, którego stanowisko jest wymagane', 'Nazwa i adres organu.', 'text'),
        heading: 'Organ'
      },
      {
        field: f('przepis', 'Przepis wymagający stanowiska', 'Wskaż artykuł i jednostkę redakcyjną przepisu.', 'text'),
        heading: 'Podstawa wymogu'
      },
      {
        field: f('zakres', 'Zakres stanowiska', 'Opisz, jakiej opinii, zgody lub stanowiska dotyczy sprawa.'),
        heading: 'Zakres'
      },
      {
        field: f('znaczenie', 'Znaczenie dla rozstrzygnięcia', 'Wyjaśnij, dlaczego bez stanowiska nie można wydać decyzji.'),
        heading: 'Znaczenie'
      }
    ],
    requests: [
      'zwrócenie się do wskazanego organu o zajęcie stanowiska (art. 106 § 1 KPA)',
      'zawiadomienie mnie o wystąpieniu (art. 106 § 2 KPA)',
      'doręczenie postanowienia o zajęciu stanowiska wraz z pouczeniem o zażaleniu (art. 106 § 5 KPA)',
      'podjęcie sprawy po otrzymaniu stanowiska'
    ],
    note: 'Jeżeli inny organ nie zajmie stanowiska w terminie, stosuje się przepisy o ponagleniu (art. 106 § 6 KPA).',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm6-kpa-wniosek-zawieszenie-zagadnienie-wstepne',
    category: 'Administracja',
    title: 'Wniosek o zawieszenie postępowania z powodu zagadnienia wstępnego',
    description:
      'Wniosek o zawieszenie postępowania, gdy rozpatrzenie sprawy zależy od uprzedniego rozstrzygnięcia zagadnienia wstępnego przez inny organ lub sąd. To odrębna podstawa od zawieszenia na żądanie strony z art. 98 § 1 KPA.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('97'), kpa('100'), kpa('101'), kpa('103')],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline:
      'Brak terminu na złożenie wniosku. Organ zawiesza postępowanie, gdy rozstrzygnięcie zależy od zagadnienia wstępnego (art. 97 § 1 pkt 4 KPA) i równocześnie występuje do organu lub sądu albo wzywa stronę do wystąpienia (art. 100 § 1 KPA). Zawieszenie wstrzymuje bieg terminów (art. 103 KPA).',
    risk: 'elevated',
    attachments: [
      'Dowód wszczęcia postępowania przed innym organem lub sądem',
      'Wskazanie zagadnienia wstępnego',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż konkretne zagadnienie wstępne i organ lub sąd, który ma je rozstrzygnąć (art. 97 § 1 pkt 4 KPA).',
      'Dołącz dowód, że postępowanie przed innym organem lub sądem zostało wszczęte.',
      'Pamiętaj, że organ może załatwić sprawę samodzielnie, jeżeli zawieszenie groziłoby niebezpieczeństwem lub poważną szkodą (art. 100 § 2 KPA).',
      'Zawieszenie wstrzymuje bieg terminów z KPA (art. 103 KPA).',
      'O zawieszeniu organ zawiadamia strony; na postanowienie służy zażalenie (art. 101 KPA).'
    ],
    heading: 'WNIOSEK O ZAWIESZENIE POSTĘPOWANIA Z POWODU ZAGADNIENIA WSTĘPNEGO',
    intro:
      'Na podstawie art. 97 § 1 pkt 4 Kodeksu postępowania administracyjnego wnoszę o zawieszenie postępowania do czasu rozstrzygnięcia zagadnienia wstępnego.',
    sections: [
      {
        field: f('zagadnienie', 'Zagadnienie wstępne', 'Opisz pytanie prawne lub faktyczne, od którego zależy rozstrzygnięcie.'),
        heading: 'Zagadnienie'
      },
      {
        field: f('organSad', 'Organ lub sąd rozstrzygający', 'Nazwa, sygnatura i etap postępowania.', 'text'),
        heading: 'Organ rozstrzygający'
      },
      {
        field: f('stanSprawy', 'Stan postępowania wstępnego', 'Wskaż, jakie czynności już podjęto i kiedy spodziewane jest rozstrzygnięcie.'),
        heading: 'Stan sprawy'
      },
      {
        field: f('wplyw', 'Wpływ na sprawę', 'Wyjaśnij, dlaczego bez rozstrzygnięcia wstępnego nie można wydać decyzji.'),
        heading: 'Wpływ'
      }
    ],
    requests: [
      'zawieszenie postępowania z powodu zagadnienia wstępnego (art. 97 § 1 pkt 4 KPA)',
      'wystąpienie do wskazanego organu lub sądu o rozstrzygnięcie zagadnienia (art. 100 § 1 KPA)',
      'zawiadomienie mnie o zawieszeniu (art. 101 § 1 KPA)',
      'podjęcie postępowania po ustaniu przyczyny zawieszenia (art. 97 § 2 KPA)'
    ],
    note: 'Zawieszenie nie zwalnia organu z obowiązku podejmowania czynności niezbędnych do zapobieżenia niebezpieczeństwu lub poważnym szkodom (art. 102 KPA).',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm6-kpa-wniosek-podjecie-postepowania',
    category: 'Administracja',
    title: 'Wniosek o podjęcie zawieszonego postępowania',
    description:
      'Wniosek o podjęcie postępowania, gdy ustała przyczyna zawieszenia. Organ podejmuje postępowanie z urzędu lub na żądanie strony (art. 97 § 2 KPA); na odmowę podjęcia służy zażalenie (art. 101 § 3 KPA).',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('97'), kpa('101')],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline:
      'Brak sztywnego terminu — złóż wniosek niezwłocznie po ustaniu przyczyny zawieszenia. Organ podejmuje postępowanie z urzędu lub na żądanie strony (art. 97 § 2 KPA); od odmowy podjęcia służy zażalenie (art. 101 § 3 KPA).',
    risk: 'elevated',
    attachments: [
      'Postanowienie o zawieszeniu',
      'Dowody ustania przyczyny zawieszenia',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż przyczynę zawieszenia i dowód, że ustała (art. 97 § 2 KPA).',
      'Jeżeli postępowanie zawieszono na żądanie strony, pamiętaj o 3-letnim terminie z art. 98 § 2 KPA.',
      'Zażądaj zawiadomienia o podjęciu postępowania (art. 101 § 1 KPA).',
      'Od odmowy podjęcia służy zażalenie (art. 101 § 3 KPA).',
      'Po podjęciu postępowania terminy biegną dalej; sprawdź nowy termin załatwienia sprawy.'
    ],
    heading: 'WNIOSEK O PODJĘCIE ZAWIESZONEGO POSTĘPOWANIA',
    intro:
      'Na podstawie art. 97 § 2 Kodeksu postępowania administracyjnego wnoszę o podjęcie zawieszonego postępowania.',
    sections: [
      {
        field: f('dataZawieszenia', 'Data zawieszenia', 'Data postanowienia o zawieszeniu postępowania.', 'date'),
        heading: 'Zawieszenie'
      },
      {
        field: f('przyczyna', 'Przyczyna zawieszenia', 'Wskaż podstawę z postanowienia o zawieszeniu.'),
        heading: 'Przyczyna'
      },
      {
        field: f('ustanie', 'Ustanie przyczyny', 'Opisz, co się zmieniło i kiedy przyczyna ustała.'),
        heading: 'Ustanie przyczyny'
      },
      {
        field: f('dowody', 'Dowody', 'Wskaż dokumenty potwierdzające ustanie przyczyny.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'podjęcie zawieszonego postępowania (art. 97 § 2 KPA)',
      'zawiadomienie mnie o podjęciu postępowania (art. 101 § 1 KPA)',
      'wyznaczenie nowego terminu załatwienia sprawy',
      'w razie odmowy — wydanie postanowienia z pouczeniem o zażaleniu (art. 101 § 3 KPA)'
    ],
    note: 'Podjęcie postępowania nie oznacza, że decyzja zostanie wydana natychmiast; organ prowadzi dalsze czynności.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm6-kpa-wniosek-umorzenie-odwolawcze',
    category: 'Administracja',
    title: 'Wniosek o umorzenie postępowania odwoławczego po cofnięciu odwołania',
    description:
      'Oświadczenie o cofnięciu odwołania połączone z wnioskiem o umorzenie postępowania odwoławczego. Strona może cofnąć odwołanie przed wydaniem decyzji przez organ odwoławczy (art. 137 KPA); organ umarza postępowanie odwoławcze (art. 138 § 1 pkt 3 KPA).',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('137'), kpa('138')],
    authority: 'Organ odwoławczy — organ administracji publicznej wyższego stopnia',
    deadline:
      'Brak terminu ustawowego — cofnij odwołanie przed wydaniem decyzji przez organ odwoławczy (art. 137 KPA). Organ nie uwzględni cofnięcia, jeżeli prowadziłoby do utrzymania w mocy decyzji naruszającej prawo lub interes społeczny (art. 137 KPA).',
    risk: 'elevated',
    attachments: [
      'Kopia odwołania',
      'Kopia decyzji pierwszej instancji',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Złóż oświadczenie przed wydaniem decyzji przez organ odwoławczy (art. 137 KPA).',
      'Wyraźnie wskaż, że cofasz odwołanie w całości; przy części podaj zakres.',
      'Pamiętaj, że organ może nie uwzględnić cofnięcia, jeżeli utrzymałoby decyzję naruszającą prawo lub interes społeczny (art. 137 KPA).',
      'Wskaż, czy cofnięcie jest wynikiem ugody lub zmiany decyzji przez organ pierwszej instancji.',
      'Zachowaj dowód złożenia oświadczenia.'
    ],
    heading: 'OŚWIADCZENIE O COFNIĘCIU ODWOŁANIA I WNIOSEK O UMORZENIE POSTĘPOWANIA ODWOŁAWCZEGO',
    intro:
      'Na podstawie art. 137 Kodeksu postępowania administracyjnego cofam odwołanie i wnoszę o umorzenie postępowania odwoławczego.',
    sections: [
      {
        field: f('dataOdwolania', 'Data wniesienia odwołania', 'Data, w której odwołanie zostało wniesione.', 'date'),
        heading: 'Odwołanie'
      },
      {
        field: f('zakresCofniecia', 'Zakres cofnięcia', 'Wskaż, czy cofasz odwołanie w całości, czy w części; przy części opisz zakres.'),
        heading: 'Zakres'
      },
      {
        field: f('przyczyna', 'Przyczyna cofnięcia', 'Wyjaśnij, dlaczego cofasz odwołanie.'),
        heading: 'Przyczyna'
      },
      {
        field: f('oswiadczenie', 'Treść oświadczenia', 'Powtórz treść oświadczenia o cofnięciu odwołania.'),
        heading: 'Oświadczenie'
      }
    ],
    requests: [
      'przyjęcie oświadczenia o cofnięciu odwołania (art. 137 KPA)',
      'umorzenie postępowania odwoławczego (art. 138 § 1 pkt 3 KPA)',
      'doręczenie decyzji o umorzeniu wraz z pouczeniem',
      'zwrot akt organowi pierwszej instancji'
    ],
    note: 'Cofnięcie odwołania nie zawsze oznacza, że decyzja pierwszej instancji się uprawomocni; organ odwoławczy może odmówić uwzględnienia cofnięcia.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm6-kpa-wniosek-niewaznosc-postanowienia',
    category: 'Administracja',
    title: 'Wniosek o stwierdzenie nieważności postanowienia',
    description:
      'Wniosek o stwierdzenie nieważności postanowienia, od którego służy zażalenie. Art. 126 KPA nakazuje odpowiednie stosowanie przepisów o nieważności decyzji (art. 156–159 KPA) do postanowień; to odrębny tryb od wniosku dotyczącego decyzji.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('126'), kpa('156'), kpa('157'), kpa('158')],
    authority:
      'Organ wyższego stopnia; gdy postanowienie wydał minister lub samorządowe kolegium odwoławcze — ten organ (art. 157 § 1 w związku z art. 126 KPA)',
    deadline:
      'Brak terminu na złożenie wniosku, ale nie stwierdza się nieważności po 10 latach od doręczenia lub ogłoszenia, a po 30 latach nie wszczyna się postępowania (art. 156 § 2 i art. 158 § 3 KPA w związku z art. 126 KPA). Sprawdź datę doręczenia postanowienia.',
    risk: 'elevated',
    attachments: [
      'Kopia postanowienia',
      'Dowód doręczenia',
      'Dokumenty potwierdzające wadę',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Sprawdź, czy postanowienie podlega zaskarżeniu zażaleniem; art. 126 KPA odsyła do przepisów o nieważności tylko w tym zakresie.',
      'Wskaż konkretną wadę z art. 156 § 1 KPA, stosowaną odpowiednio.',
      'Uwzględnij limit 10 lat i nieodwracalne skutki prawne (art. 156 § 2 KPA).',
      'Po 30 latach nie wszczyna się postępowania (art. 158 § 3 KPA).',
      'Rozstrzygnięcie następuje w drodze postanowienia, a nie decyzji (art. 126 KPA).'
    ],
    heading: 'WNIOSEK O STWIERDZENIE NIEWAŻNOŚCI POSTANOWIENIA',
    intro:
      'Na podstawie art. 126 w związku z art. 156 § 1 Kodeksu postępowania administracyjnego wnoszę o stwierdzenie nieważności postanowienia.',
    sections: [
      {
        field: f('dataPostanowienia', 'Data postanowienia', 'Data wydania postanowienia, którego dotyczy wniosek.', 'date'),
        heading: 'Postanowienie'
      },
      {
        field: f('organWydal', 'Organ, który wydał postanowienie', 'Nazwa i adres organu.', 'text'),
        heading: 'Organ'
      },
      {
        field: f(
          'wada',
          'Wada postanowienia',
          'Wybierz przesłankę z art. 156 § 1 KPA, stosowaną odpowiednio do postanowień.',
          'select',
          [
            'pkt 1 — naruszenie przepisów o właściwości',
            'pkt 2 — brak podstawy prawnej lub rażące naruszenie prawa',
            'pkt 3 — sprawa już rozstrzygnięta innym rozstrzygnięciem ostatecznym',
            'pkt 4 — postanowienie skierowane do osoby niebędącej stroną',
            'pkt 5 — postanowienie niewykonalne w dniu wydania, trwale',
            'pkt 6 — wykonanie wywołałoby czyn zagrożony karą',
            'pkt 7 — wada powodująca nieważność z mocy prawa'
          ]
        ),
        heading: 'Wada'
      },
      {
        field: f('uzasadnienie', 'Uzasadnienie', 'Opisz wadę i jej wpływ na postanowienie; nie ograniczaj się do stwierdzenia, że jest niesprawiedliwe.'),
        heading: 'Uzasadnienie'
      }
    ],
    requests: [
      'stwierdzenie nieważności postanowienia w całości',
      'wstrzymanie wykonania postanowienia, jeżeli zachodzi prawdopodobieństwo wady (art. 159 KPA w związku z art. 126 KPA)',
      'doręczenie rozstrzygnięcia wraz z pouczeniem'
    ],
    note: 'Art. 126 KPA stosuje art. 156–159 do postanowień odpowiednio; nie każda wada decyzji ma odpowiednik w postanowieniu.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm6-kpa-wniosek-wznowienie-tk',
    category: 'Administracja',
    title: 'Wniosek o wznowienie postępowania na skutek orzeczenia Trybunału Konstytucyjnego',
    description:
      'Żądanie wznowienia postępowania zakończonego decyzją ostateczną wydaną na podstawie aktu normatywnego uznanego przez Trybunał Konstytucyjny za niezgodny z Konstytucją, umową międzynarodową lub ustawą. Podstawa: art. 145a KPA; termin jest krótszy niż przy wznowieniu z art. 145 § 1 KPA.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('145a'), kpa('146'), kpa('148')],
    authority:
      'Organ, który wydał decyzję w pierwszej instancji (art. 148 § 1 KPA); o wznowieniu rozstrzyga organ ostatniej instancji (art. 150 § 1 KPA)',
    deadline:
      '1 miesiąc od dnia wejścia w życie orzeczenia Trybunału Konstytucyjnego (art. 145a § 2 KPA). Uchylenie decyzji nie może nastąpić po 5 latach od jej doręczenia lub ogłoszenia (art. 146 § 1 KPA). Sprawdź datę publikacji orzeczenia.',
    risk: 'elevated',
    attachments: [
      'Kopia decyzji ostatecznej',
      'Kopia orzeczenia TK lub wskazanie jego sygnatury',
      'Dowód daty wejścia w życie orzeczenia',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż sygnaturę orzeczenia TK i datę jego wejścia w życie (art. 145a § 2 KPA).',
      'Wykaż, że decyzja została wydana na podstawie aktu uznanego za niezgodny z Konstytucją, umową międzynarodową lub ustawą (art. 145a § 1 KPA).',
      'Zachowaj miesięczny termin od wejścia w życie orzeczenia (art. 145a § 2 KPA).',
      'Sprawdź limit 5 lat od doręczenia lub ogłoszenia decyzji (art. 146 § 1 KPA).',
      'Pamiętaj, że wznowienie z art. 145a KPA to odrębna podstawa od wznowienia z art. 145 § 1 KPA.'
    ],
    heading: 'WNIOSEK O WZNOWIENIE POSTĘPOWANIA NA SKUTEK ORZECZENIA TRYBUNAŁU KONSTYTUCYJNEGO',
    intro:
      'Na podstawie art. 145a § 1 Kodeksu postępowania administracyjnego wnoszę o wznowienie postępowania zakończonego decyzją ostateczną wydaną na podstawie aktu normatywnego uznanego przez Trybunał Konstytucyjny za niezgodny z Konstytucją, umową międzynarodową lub ustawą.',
    sections: [
      {
        field: f('sygnaturaTk', 'Sygnatura orzeczenia TK', 'Podaj sygnaturę, na przykład K 1/24.', 'text'),
        heading: 'Orzeczenie TK'
      },
      {
        field: f('dataWejscia', 'Data wejścia w życie orzeczenia', 'Data publikacji lub wejścia w życie orzeczenia.', 'date'),
        heading: 'Data'
      },
      {
        field: f('akt', 'Akt normatywny uznany za niezgodny', 'Wskaż akt i przepis, na którym oparto decyzję.'),
        heading: 'Akt normatywny'
      },
      {
        field: f('zwiazek', 'Związek z decyzją', 'Wyjaśnij, w jaki sposób decyzja opierała się na zakwestionowanym przepisie.'),
        heading: 'Związek'
      }
    ],
    requests: [
      'wznowienie postępowania na podstawie art. 145a KPA',
      'uchylenie decyzji i wydanie nowej decyzji rozstrzygającej istotę sprawy (art. 151 § 1 pkt 2 KPA)',
      'wstrzymanie wykonania decyzji, jeżeli zachodzi prawdopodobieństwo uchylenia (art. 152 KPA)',
      'doręczenie rozstrzygnięcia wraz z pouczeniem'
    ],
    note: 'Wznowienie na skutek orzeczenia TK nie jest automatyczne; trzeba wykazać związek między zakwestionowanym przepisem a treścią decyzji.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm6-kpa-wniosek-uchylenie-zmiana-art161',
    category: 'Administracja',
    title: 'Wniosek o uchylenie lub zmianę decyzji w trybie art. 161 KPA',
    description:
      'Wniosek do ministra lub wojewody o uchylenie albo zmianę decyzji ostatecznej w niezbędnym zakresie, gdy w inny sposób nie można usunąć stanu zagrażającego życiu lub zdrowiu albo zapobiec poważnym szkodom. To nadzwyczajny tryb z art. 161 KPA, różny od trybu z art. 154 i 155 KPA.',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('161'), kpa('163a')],
    authority:
      'Minister właściwy dla sprawy; w sprawach z zakresu administracji rządowej należących do zadań jednostek samorządu terytorialnego — wojewoda (art. 161 § 1 i 2 KPA)',
    deadline:
      'Brak terminu na złożenie wniosku. Przesłanką jest niemożność usunięcia stanu zagrażającego życiu lub zdrowiu ludzkiemu albo zapobieżenia poważnym szkodom w inny sposób (art. 161 § 1 KPA). Sprawdź, czy sprawa należy do właściwości ministra lub wojewody.',
    risk: 'elevated',
    attachments: [
      'Kopia decyzji ostatecznej',
      'Dowody zagrożenia lub szkody',
      'Wskazanie wyczerpania innych środków',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wykaż, że w inny sposób nie można usunąć stanu zagrażającego życiu lub zdrowiu albo zapobiec poważnym szkodom (art. 161 § 1 KPA).',
      'Wskaż właściwy organ: ministra albo wojewodę w sprawach z zakresu administracji rządowej (art. 161 § 2 KPA).',
      'Uzasadnij niezbędny zakres uchylenia lub zmiany.',
      'Pamiętaj, że art. 161 KPA nie jest zwykłym trybem wzruszenia decyzji; nie zastępuje odwołania ani stwierdzenia nieważności.',
      'Sprawdź, czy nie przysługuje odszkodowanie z art. 161 § 3 KPA.'
    ],
    heading: 'WNIOSEK O UCHYLENIE LUB ZMIANĘ DECYZJI W TRYBIE ART. 161 KPA',
    intro:
      'Na podstawie art. 161 § 1 Kodeksu postępowania administracyjnego wnoszę o uchylenie albo zmianę decyzji ostatecznej w niezbędnym zakresie.',
    sections: [
      {
        field: f('dataDecyzji', 'Data decyzji', 'Data wydania decyzji ostatecznej.', 'date'),
        heading: 'Decyzja'
      },
      {
        field: f('organWydal', 'Organ, który wydał decyzję', 'Nazwa i adres organu.', 'text'),
        heading: 'Organ'
      },
      {
        field: f('zagrozenie', 'Zagrożenie lub szkoda', 'Opisz stan zagrażający życiu, zdrowiu lub powodujący poważne szkody.'),
        heading: 'Zagrożenie'
      },
      {
        field: f(
          'zakres',
          'Zakres rozstrzygnięcia',
          'Wybierz, czy żądasz uchylenia, czy zmiany decyzji.',
          'select',
          ['uchylenie decyzji', 'zmiana decyzji w niezbędnym zakresie']
        ),
        heading: 'Zakres'
      }
    ],
    requests: [
      'uchylenie albo zmiana decyzji w niezbędnym zakresie (art. 161 § 1 KPA)',
      'wskazanie zakresu zmiany i jej skutków',
      'rozstrzygnięcie o odszkodowaniu, jeżeli poniosłem szkodę (art. 161 § 3 KPA)'
    ],
    note: 'Tryb z art. 161 KPA służy usuwaniu nadzwyczajnych zagrożeń, a nie korekcie błędów decyzji; do tego służą środki zaskarżenia.',
    addedIn: BATCH
  }),

  buildTemplate({
    id: 'adm6-kpa-wniosek-udzial-w-dowodzie',
    category: 'Administracja',
    title: 'Wniosek o zawiadomienie o przeprowadzeniu dowodu i umożliwienie udziału',
    description:
      'Wniosek o zawiadomienie strony o miejscu i terminie dowodu ze świadków, biegłych lub oględzin oraz o umożliwienie udziału i zadawania pytań. Art. 79 KPA wymaga zawiadomienia co najmniej 7 dni wcześniej; naruszenie tego obowiązku ma znaczenie dla oceny dowodów (art. 81 KPA).',
    sourceUrl: KPA,
    sourceLabel: KPA_LABEL,
    legalBasis: [kpa('79'), kpa('81')],
    authority: 'Organ administracji publicznej prowadzący postępowanie',
    deadline:
      'Brak terminu na złożenie wniosku. Organ powinien zawiadomić stronę o miejscu i terminie dowodu ze świadków, biegłych lub oględzin przynajmniej 7 dni wcześniej (art. 79 § 1 KPA); strona ma prawo udziału i zadawania pytań (art. 79 § 2 KPA).',
    risk: 'standard',
    attachments: [
      'Kopia zawiadomienia lub wezwania, jeżeli je otrzymano',
      'Wskazanie dowodu, którego dotyczy wniosek',
      'Ewentualne pełnomocnictwo'
    ],
    checklist: [
      'Wskaż dowód i termin, którego dotyczy wniosek; jeżeli zawiadomienia nie było, napisz to wprost.',
      'Zażądaj zawiadomienia co najmniej 7 dni przed terminem (art. 79 § 1 KPA).',
      'Zażądaj umożliwienia udziału i zadawania pytań świadkom, biegłym i stronom (art. 79 § 2 KPA).',
      'Wskaż, dlaczego Twój udział jest istotny dla oceny dowodów (art. 81 KPA).',
      'Zachowaj kopię wniosku i potwierdzenie złożenia.'
    ],
    heading: 'WNIOSEK O ZAWIADOMIENIE O PRZEPROWADZENIU DOWODU I UMOŻLIWIENIE UDZIAŁU',
    intro:
      'Na podstawie art. 79 § 1 i 2 Kodeksu postępowania administracyjnego wnoszę o zawiadomienie mnie o przeprowadzeniu dowodu i umożliwienie udziału.',
    sections: [
      {
        field: f('dowod', 'Dowód', 'Wskaż świadka, biegłego lub oględziny oraz sygnaturę sprawy.'),
        heading: 'Dowód'
      },
      {
        field: f('termin', 'Znany termin lub miejsce', 'Podaj termin i miejsce, jeżeli zostały wskazane; w przeciwnym razie wpisz brak.', 'text'),
        heading: 'Termin'
      },
      {
        field: f('udzial', 'Zakres udziału', 'Wskaż, czy chcesz być obecny, zadawać pytania lub zgłosić uwagi.'),
        heading: 'Udział'
      },
      {
        field: f('znaczenie', 'Znaczenie udziału', 'Wyjaśnij, dlaczego obecność jest istotna dla rozstrzygnięcia.'),
        heading: 'Znaczenie'
      }
    ],
    requests: [
      'zawiadomienie mnie o miejscu i terminie przeprowadzenia dowodu (art. 79 § 1 KPA)',
      'umożliwienie mi udziału w przeprowadzeniu dowodu (art. 79 § 2 KPA)',
      'umożliwienie zadawania pytań świadkom, biegłym i stronom (art. 79 § 2 KPA)',
      'odnotowanie w protokole moich uwag i pytań'
    ],
    note: 'Brak zawiadomienia nie zawsze powoduje nieważność postępowania, ale może wpływać na ocenę, czy strona miała możność wypowiedzenia się (art. 81 KPA).',
    addedIn: BATCH
  })
];
