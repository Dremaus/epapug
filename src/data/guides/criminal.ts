import type { Guide } from '../../lib/types';

export const CRIMINAL_GUIDES: Guide[] = [
  {
    id: 'zawiadomienie-o-przestepstwie',
    audience: 'obywatel',
    domain: 'karne',
    title: 'Zawiadomienie o przestępstwie i status pokrzywdzonego',
    problem: 'Chcesz zgłosić podejrzenie popełnienia przestępstwa i wiedzieć, jakie masz prawa jako pokrzywdzony.',
    authority: 'Prokurator lub Policja; w sprawach ściganych z oskarżenia prywatnego — sąd.',
    deadline: 'Brak jednego terminu. Zgłoś niezwłocznie; sprawdź termin przedawnienia karalności.',
    fee: 'Brak opłaty za zawiadomienie.',
    form: 'Pisemnie lub ustnie do protokołu. Zawiadomienie powinno opisywać fakty, nie musi zawierać kwalifikacji prawnej.',
    appeal: 'Na odmowę wszczęcia lub umorzenie przysługuje zażalenie do sądu rejonowego (art. 306 KPK).',
    risks: [
      'Zgłoszenie nie gwarantuje wszczęcia postępowania.',
      'Możesz zostać przesłuchany jako świadek; warto skonsultować się z prawnikiem.',
      'Nie ujawniaj danych, których nie chcesz ujawniać, jeśli nie są konieczne.',
      'Fałszywe zawiadomienie może mieć skutki prawne.'
    ],
    steps: [
      {
        title: 'Opisz fakty',
        detail: 'Wskaż czas, miejsce, sposób działania, skutek i znanych sprawców. Nie wymyślaj danych.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '304' }
      },
      {
        title: 'Zbierz dowody',
        detail: 'Zabezpiecz dokumenty, zdjęcia, nagrania i dane świadków. Nie niszcz oryginałów.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '305' }
      },
      {
        title: 'Złóż zawiadomienie',
        detail: 'Złóż pismo w prokuraturze lub Policji albo ustnie do protokołu. Zachowaj kopię i potwierdzenie.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '304' }
      },
      {
        title: 'Sprawdź status pokrzywdzonego',
        detail: 'Pokrzywdzonym jest osoba, której dobro prawne zostało bezpośrednio naruszone lub zagrożone. Status daje uprawnienia procesowe.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '49' }
      },
      {
        title: 'Reaguj na odmowę',
        detail: 'Jeśli postępowanie nie zostanie wszczęte albo zostanie umorzone, sprawdź zażalenie do sądu.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '306' }
      }
    ],
    citations: [
      { actSlug: 'kpk', actShort: 'KPK', article: '304' },
      { actSlug: 'kpk', actShort: 'KPK', article: '305' },
      { actSlug: 'kpk', actShort: 'KPK', article: '49' },
      { actSlug: 'kpk', actShort: 'KPK', article: '306' }
    ],
    risk: 'elevated',
    updatedAt: '2026-12-05'
  },
  {
    id: 'dostep-do-akt-karnych',
    audience: 'oba',
    domain: 'karne',
    title: 'Dostęp do akt sprawy karnej',
    problem: 'Chcesz przejrzeć akta, uzyskać kopie lub odpisy w sprawie karnej.',
    authority: 'Sąd lub prokurator prowadzący postępowanie.',
    deadline: 'Brak sztywnego terminu; wniosek rozpatruje się niezwłocznie. Zakres zależy od etapu i roli procesowej.',
    fee: 'Kopie mogą być odpłatne; samodzielnie wykonane kopie co do zasady bez opłaty. Sprawdź praktykę organu.',
    form: 'Wniosek pisemny z sygnaturą, rolą procesową i zakresem akt.',
    appeal: 'Odmowa może podlegać zaskarżeniu; sprawdź pouczenie i przepis szczególny.',
    risks: [
      'W postępowaniu przygotowawczym dostęp może być ograniczony.',
      'Akta mogą zawierać dane osobowe i materiały niejawne.',
      'Nie kopiuj i nie publikuj danych osób trzecich bez podstawy.',
      'Zakres uprawnień zależy od tego, czy jesteś stroną, obrońcą, pełnomocnikiem czy osobą trzecią.'
    ],
    steps: [
      {
        title: 'Ustal rolę i etap',
        detail: 'Sprawdź, czy jesteś pokrzywdzonym, oskarżonym, podejrzanym, pełnomocnikiem lub obrońcą. Etap wpływa na dostęp.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '156' }
      },
      {
        title: 'Wskaż zakres i formę',
        detail: 'Napisz, czy chcesz wglądu, kopii, odpisów czy dostępu elektronicznego. Wskaż tomy lub dokumenty.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '156' }
      },
      {
        title: 'Złóż wniosek',
        detail: 'Wyślij wniosek do organu prowadzącego sprawę. Zachowaj kopię i potwierdzenie.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '156' }
      }
    ],
    citations: [{ actSlug: 'kpk', actShort: 'KPK', article: '156' }],
    risk: 'elevated',
    updatedAt: '2026-12-05'
  },
  {
    id: 'zazalenie-odmowa-umorzenie',
    audience: 'oba',
    domain: 'karne',
    title: 'Zażalenie na odmowę wszczęcia lub umorzenie',
    problem: 'Prokurator odmówił wszczęcia postępowania albo je umorzył. Chcesz zaskarżyć postanowienie.',
    authority: 'Sąd rejonowy — za pośrednictwem prokuratora, który wydał postanowienie.',
    deadline: '7 dni od doręczenia postanowienia (art. 460 KPK), chyba że przepis szczególny stanowi inaczej.',
    fee: 'Brak opłaty za zażalenie.',
    form: 'Pismo pisemne z sygnaturą, datą doręczenia i zarzutami.',
    appeal: 'Po rozpoznaniu zażalenia sprawa może wrócić do prokuratora; dalsze kroki zależą od decyzji sądu.',
    risks: [
      'Termin 7 dni jest zawity; jego upływ może uniemożliwić zaskarżenie.',
      'Samo niezadowolenie nie wystarcza — trzeba wskazać błędy ustaleń lub naruszenia prawa.',
      'Zażalenie nie gwarantuje wszczęcia ani kontynuowania postępowania.',
      'Sprawa karna jest wysokiego ryzyka — skonsultuj się z prawnikiem.'
    ],
    steps: [
      {
        title: 'Sprawdź postanowienie i datę doręczenia',
        detail: 'Ustal, czy chodzi o odmowę wszczęcia (art. 306 § 1) czy umorzenie (art. 306 § 1a), i policz 7 dni.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '306' }
      },
      {
        title: 'Sformułuj zarzuty',
        detail: 'Wskaż, które ustalenia są błędne i jakie dowody zostały pominięte. Nie kopiuj całego zawiadomienia.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '306' }
      },
      {
        title: 'Złóż zażalenie',
        detail: 'Złóż pismo za pośrednictwem prokuratury. Zachowaj potwierdzenie i kopię.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '460' }
      }
    ],
    citations: [
      { actSlug: 'kpk', actShort: 'KPK', article: '306' },
      { actSlug: 'kpk', actShort: 'KPK', article: '460' }
    ],
    risk: 'high',
    updatedAt: '2026-12-05'
  },
  {
    id: 'zatrzymanie-prawa',
    audience: 'obywatel',
    domain: 'karne',
    title: 'Zatrzymanie — prawa i zażalenie',
    problem: 'Zostałeś zatrzymany przez Policję lub inny organ. Chcesz wiedzieć, jakie masz prawa i jak zaskarżyć zatrzymanie.',
    authority: 'Sąd rejonowy miejsca zatrzymania lub prowadzenia postępowania.',
    deadline: 'Niezwłocznie; przepis nie wskazuje sztywnego terminu, sąd rozpoznaje zażalenie niezwłocznie (art. 246 § 2 KPK).',
    fee: 'Brak opłaty za zażalenie.',
    form: 'Zażalenie pisemne lub ustne; warto sporządzić notatkę z przebiegu zatrzymania.',
    appeal: 'Sąd bada zasadność, legalność i prawidłowość zatrzymania; może zarządzić natychmiastowe zwolnienie.',
    risks: [
      'Zatrzymanie wiąże się z ograniczeniem wolności — działaj szybko i skontaktuj się z prawnikiem.',
      'Nie stawiaj oporu fizycznego; kwestionuj podstawy prawne.',
      'Zapisz dane funkcjonariuszy, godzinę i miejsce.',
      'W zagrożeniu życia lub bezpieczeństwa dzwoń pod 112.'
    ],
    steps: [
      {
        title: 'Zabezpiecz informacje',
        detail: 'Zapisz datę, godzinę, miejsce, dane funkcjonariuszy i jednostki. Poproś o podstawę zatrzymania.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '243' }
      },
      {
        title: 'Skontaktuj się z prawnikiem',
        detail: 'Poproś o kontakt z adwokatem lub radcą prawnym. Jeśli nie masz pełnomocnika, rozważ obrońcę z urzędu.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '246' }
      },
      {
        title: 'Złóż zażalenie',
        detail: 'Wnieś zażalenie do sądu rejonowego. Wskaż, dlaczego zatrzymanie było bezzasadne, nielegalne lub nieprawidłowe.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '246' }
      }
    ],
    citations: [
      { actSlug: 'kpk', actShort: 'KPK', article: '243' },
      { actSlug: 'kpk', actShort: 'KPK', article: '246' }
    ],
    risk: 'high',
    updatedAt: '2026-12-05'
  },
  {
    id: 'obronca-z-urzedu',
    audience: 'obywatel',
    domain: 'karne',
    title: 'Obrońca z urzędu',
    problem: 'Nie stać Cię na obrońcę z wyboru albo sprawa należy do przypadków obrony obowiązkowej.',
    authority: 'Prezes sądu właściwego do rozpoznania sprawy lub referendarz sądowy.',
    deadline: 'Niezwłocznie; wniosek rozpoznaje się niezwłocznie (art. 81a § 2 KPK).',
    fee: 'Brak opłaty za wniosek; koszty obrony z urzędu mogą być rozliczane później — sprawdź przepisy.',
    form: 'Wniosek pisemny z oświadczeniem o sytuacji majątkowej i rodzinnej.',
    appeal: 'Na odmowę wyznaczenia obrońcy przysługuje zażalenie (art. 81 § 1a KPK).',
    risks: [
      'Trzeba wykazać, że nie stać Cię na obrońcę z wyboru.',
      'Podanie nieprawdy w oświadczeniu majątkowym może mieć skutki prawne.',
      'Obrona obowiązkowa nie zależy od Twojego wniosku — sąd wyznacza obrońcę z urzędu.',
      'Sprawa karna jest wysokiego ryzyka; nie prowadź jej samodzielnie.'
    ],
    steps: [
      {
        title: 'Sprawdź, czy obrona jest obowiązkowa',
        detail: 'Obrona obowiązkowa występuje m.in. w sprawach o zbrodnie, przy ograniczonej poczytalności i w innych przypadkach z art. 79 KPK.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '79' }
      },
      {
        title: 'Przygotuj oświadczenie',
        detail: 'Opisz dochody, wydatki, osoby na utrzymaniu i inne obciążenia. Nie podawaj danych zbędnych.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '78' }
      },
      {
        title: 'Złóż wniosek',
        detail: 'Złóż wniosek do prezesa sądu właściwego do rozpoznania sprawy. Zachowaj kopię.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '81' }
      },
      {
        title: 'Reaguj na odmowę',
        detail: 'Na zarządzenie o odmowie przysługuje zażalenie. Sprawdź pouczenie i termin.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '81' }
      }
    ],
    citations: [
      { actSlug: 'kpk', actShort: 'KPK', article: '78' },
      { actSlug: 'kpk', actShort: 'KPK', article: '79' },
      { actSlug: 'kpk', actShort: 'KPK', article: '81' },
      { actSlug: 'kpk', actShort: 'KPK', article: '81a' }
    ],
    risk: 'high',
    updatedAt: '2026-12-05'
  },
  {
    id: 'sprzeciw-wyrok-nakazowy',
    audience: 'obywatel',
    domain: 'karne',
    title: 'Sprzeciw od wyroku nakazowego',
    problem: 'Otrzymałeś wyrok nakazowy w sprawie o wykroczenie i chcesz, żeby sprawa została rozpoznana na rozprawie.',
    authority: 'Sąd, który wydał wyrok nakazowy.',
    deadline: '7 dni od doręczenia wyroku nakazowego (art. 506 § 1 KPK w zw. z art. 94 KPKW).',
    fee: 'Brak opłaty za sprzeciw.',
    form: 'Pismo pisemne; nie trzeba szczegółowo uzasadniać, ale warto opisać stan faktyczny.',
    appeal: 'Sprzeciw powoduje utratę mocy wyroku nakazowego; sprawa jest rozpoznawana na zasadach ogólnych.',
    risks: [
      'Sprzeciw oznacza rozprawę — nie zawsze kończy się korzystnie.',
      'Termin 7 dni jest zawity.',
      'Nie myl wyroku nakazowego z mandatem; od mandatu jest odmowa przyjęcia, nie sprzeciw.',
      'Sprawa wykroczeniowa jest wysokiego ryzyka — skonsultuj się z prawnikiem.'
    ],
    steps: [
      {
        title: 'Sprawdź, co otrzymałeś',
        detail: 'Ustal, czy to wyrok nakazowy, czy mandat. To różne instytucje i różne tryby.',
        citation: { actSlug: 'kpk-wykroczenia', actShort: 'KPKW', article: '94' }
      },
      {
        title: 'Złóż sprzeciw w terminie',
        detail: 'Wnieś sprzeciw do sądu, który wydał wyrok, w terminie 7 dni od doręczenia.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '506' }
      },
      {
        title: 'Przygotuj się do rozprawy',
        detail: 'Po sprzeciwie wyrok traci moc, a sprawa jest rozpoznawana na zasadach ogólnych. Skorzystaj z prawnika.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '506' }
      }
    ],
    citations: [
      { actSlug: 'kpk', actShort: 'KPK', article: '506' },
      { actSlug: 'kpk-wykroczenia', actShort: 'KPKW', article: '94' }
    ],
    risk: 'high',
    updatedAt: '2026-12-05'
  },
  {
    id: 'odpis-wyroku-apelacja',
    audience: 'oba',
    domain: 'karne',
    title: 'Uzasadnienie wyroku i apelacja',
    problem: 'Chcesz zaskarżyć wyrok karny. Najpierw musisz rozważyć wniosek o uzasadnienie, a potem apelację.',
    authority: 'Sąd, który wydał wyrok; apelację rozpoznaje sąd odwoławczy.',
    deadline: 'Wniosek o uzasadnienie: 7 dni od ogłoszenia wyroku (art. 422 KPK). Apelacja: 14 dni od doręczenia wyroku z uzasadnieniem (art. 445 KPK).',
    fee: 'Opłata sądowa od apelacji zależy od sprawy; sprawdź aktualne przepisy.',
    form: 'Wniosek i apelacja na piśmie; apelacja wymaga wskazania zarzutów i uzasadnienia.',
    appeal: 'Apelację rozpoznaje sąd odwoławczy; nie każde naruszenie prowadzi do zmiany wyroku.',
    risks: [
      'Termin 7 dni na wniosek o uzasadnienie jest zawity.',
      'Apelacja ma własny 14-dniowy termin od doręczenia uzasadnienia.',
      'Apelacja bez zarzutów i uzasadnienia może być nieskuteczna.',
      'To sprawa wysokiego ryzyka — koniecznie skonsultuj się z obrońcą.'
    ],
    steps: [
      {
        title: 'Złóż wniosek o uzasadnienie',
        detail: 'W terminie 7 dni od ogłoszenia wyroku wskaż, czy chcesz uzasadnienie całości, określonych czynów czy kary.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '422' }
      },
      {
        title: 'Odbierz uzasadnienie',
        detail: 'Od doręczenia wyroku z uzasadnieniem biegnie 14-dniowy termin do apelacji.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '445' }
      },
      {
        title: 'Przygotuj apelację',
        detail: 'Wskaż zarzuty i uzasadnienie. Skorzystaj z obrońcy — to nie jest pismo, które warto pisać samodzielnie.',
        citation: { actSlug: 'kpk', actShort: 'KPK', article: '425' }
      }
    ],
    citations: [
      { actSlug: 'kpk', actShort: 'KPK', article: '422' },
      { actSlug: 'kpk', actShort: 'KPK', article: '445' },
      { actSlug: 'kpk', actShort: 'KPK', article: '425' }
    ],
    risk: 'high',
    updatedAt: '2026-12-05'
  }
];
