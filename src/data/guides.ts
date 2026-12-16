import type { Guide } from '../lib/types';
import { CRIMINAL_GUIDES } from './guides/criminal';
import { SESSION3_GUIDES } from './guides/session3';
import { SESSION4_GUIDES } from './guides/session4';
import { CHILDREN_GUIDES } from './guides/children';

/**
 * Przewodniki redakcyjne. Każdy krok wskazuje przepis; test verify-corpus
 * sprawdza, że cytowany akt i artykuł istnieją w pobranym korpusie.
 * Terminy i opłaty są wskazówką — użytkownik musi zweryfikować aktualny stan.
 */
const BASE_GUIDES: Guide[] = [
  {
    id: 'odwolanie-decyzja-administracyjna',
    audience: 'oba',
    domain: 'administracyjne',
    title: 'Odwołanie od decyzji administracyjnej',
    problem: 'Organ wydał decyzję, z którą się nie zgadzasz. Chcesz wnieść odwołanie.',
    authority: 'Organ wyższego stopnia, za pośrednictwem organu, który wydał decyzję.',
    deadline: '14 dni od doręczenia decyzji (art. 129 § 2 KPA). Termin jest terminem ustawowym — jego upływ może uniemożliwić odwołanie.',
    fee: 'Brak opłaty skarbowej za samo odwołanie w typowych sprawach; opłaty mogą wynikać z odrębnych przepisów.',
    form: 'Pismo pisemne lub dokument elektroniczny; w praktyce warto wskazać sygnaturę decyzji i precyzyjnie sformułować zarzuty.',
    appeal: 'Po rozpatrzeniu odwołania możliwa jest skarga do wojewódzkiego sądu administracyjnego w terminie 30 dni od doręczenia decyzji.',
    risks: [
      'Odwołanie wnosi się do organu wyższego stopnia za pośrednictwem organu pierwszej instancji — błędne adresowanie może opóźnić sprawę.',
      'Termin 14 dni może być przywrócony tylko wyjątkowo; nie zakładaj, że zdążysz po terminie.',
      'Samo niezadowolenie z decyzji nie wystarcza — trzeba wskazać naruszenie przepisów lub błąd ustaleń.'
    ],
    steps: [
      { title: 'Ustal organ i sygnaturę', detail: 'Sprawdź, kto wydał decyzję i jaki organ jest wyższy. Zachowaj kopię decyzji z datą doręczenia.', citation: { actSlug: 'kpa', actShort: 'KPA', article: '127' } },
      { title: 'Policz termin', detail: 'Termin licz od dnia doręczenia. Sprawdź, czy koniec terminu nie wypada w dzień wolny — wtedy przesuwa się na następny dzień roboczy.', citation: { actSlug: 'kpa', actShort: 'KPA', article: '57' } },
      { title: 'Sformułuj zarzuty', detail: 'Wskaż, które ustalenia lub przepisy są błędne. Nie musisz powtarzać całej sprawy, ale wskaż zakres zaskarżenia.', citation: { actSlug: 'kpa', actShort: 'KPA', article: '128' } },
      { title: 'Złóż pismo w organie', detail: 'Złóż odwołanie w organie pierwszej instancji. Zachowaj potwierdzenie złożenia albo dowód nadania.', citation: { actSlug: 'kpa', actShort: 'KPA', article: '129' } },
      { title: 'Śledź postępowanie', detail: 'Organ przekazuje sprawę organowi wyższego stopnia. Możesz zostać wezwany do uzupełnienia braków.', citation: { actSlug: 'kpa', actShort: 'KPA', article: '135' } }
    ],
    citations: [
      { actSlug: 'kpa', actShort: 'KPA', article: '127' },
      { actSlug: 'kpa', actShort: 'KPA', article: '128' },
      { actSlug: 'kpa', actShort: 'KPA', article: '129' },
      { actSlug: 'kpa', actShort: 'KPA', article: '57' },
      { actSlug: 'ppsa', actShort: 'PPSA', article: '52' }
    ],
    risk: 'elevated',
    updatedAt: '2026-12-05'
  },
  {
    id: 'zazalenie-postanowienie',
    audience: 'oba',
    domain: 'administracyjne',
    title: 'Zażalenie na postanowienie',
    problem: 'Organ wydał postanowienie (np. o odmowie dopuszczenia dowodu), a nie decyzję. Chcesz je zaskarżyć.',
    authority: 'Organ, który wydał postanowienie, albo organ wyższego stopnia — zależnie od przepisu.',
    deadline: '7 dni od doręczenia postanowienia, jeżeli przepis nie stanowi inaczej (art. 141 § 2 KPA).',
    fee: 'Co do zasady brak opłaty; sprawdź przepisy szczególne.',
    form: 'Pismo pisemne z wskazaniem postanowienia i zarzutów.',
    appeal: 'Na postanowienie kończące postępowanie może przysługiwać zażalenie; sprawdź art. 141 KPA.',
    risks: [
      'Nie każde postanowienie jest zaskarżalne — sprawdź, czy przepis przewiduje zażalenie.',
      'Termin 7 dni jest krótki i liczony od doręczenia.',
      'Zażalenie nie zawsze wstrzymuje wykonanie postanowienia.'
    ],
    steps: [
      { title: 'Sprawdź rodzaj pisma', detail: 'Ustal, czy otrzymałeś decyzję, czy postanowienie. Od decyzji przysługuje odwołanie, od postanowienia — zażalenie, jeśli przepis tak stanowi.', citation: { actSlug: 'kpa', actShort: 'KPA', article: '141' } },
      { title: 'Wskaż podstawę zaskarżenia', detail: 'Opisz, dlaczego postanowienie jest błędne. Dołącz dokumenty, które to potwierdzają.', citation: { actSlug: 'kpa', actShort: 'KPA', article: '141' } },
      { title: 'Złóż w terminie', detail: 'Złóż zażalenie w organie wskazanym w pouczeniu. Zachowaj dowód złożenia.', citation: { actSlug: 'kpa', actShort: 'KPA', article: '141' } }
    ],
    citations: [
      { actSlug: 'kpa', actShort: 'KPA', article: '141' },
      { actSlug: 'kpa', actShort: 'KPA', article: '142' }
    ],
    risk: 'elevated',
    updatedAt: '2026-12-05'
  },
  {
    id: 'przywrocenie-terminu',
    audience: 'oba',
    domain: 'administracyjne',
    title: 'Wniosek o przywrócenie terminu',
    problem: 'Uchybiłeś terminowi do czynności w postępowaniu administracyjnym i chcesz prosić o jego przywrócenie.',
    authority: 'Organ, przed którym należało dokonać czynności.',
    deadline: '7 dni od dnia ustania przyczyny uchybienia terminu (art. 58 § 1 KPA).',
    fee: 'Brak opłaty w typowym przypadku; sprawdź przepisy szczególne.',
    form: 'Pismo z uprawdopodobnieniem braku winy i wskazaniem czynności do wykonania.',
    appeal: 'Odmowa przywrócenia terminu ma formę postanowienia; sprawdź, czy przysługuje zażalenie.',
    risks: [
      'Trzeba uprawdopodobnić, że uchybienie nastąpiło bez winy — samo zapomnienie zwykle nie wystarcza.',
      'Wniosek składa się wraz z czynnością, której termin uchybiono.',
      'Przywrócenie terminu nie gwarantuje merytorycznego sukcesu.'
    ],
    steps: [
      { title: 'Opisz przyczynę', detail: 'Wskaż konkretne okoliczności, które uniemożliwiły dochowanie terminu, i przedstaw dowody.', citation: { actSlug: 'kpa', actShort: 'KPA', article: '58' } },
      { title: 'Dołącz czynność', detail: 'Złóż wniosek razem z pismem, które miało być złożone w terminie.', citation: { actSlug: 'kpa', actShort: 'KPA', article: '58' } },
      { title: 'Zachowaj termin 7 dni', detail: 'Licz termin od ustania przeszkody, nie od pierwotnego terminu.', citation: { actSlug: 'kpa', actShort: 'KPA', article: '58' } }
    ],
    citations: [
      { actSlug: 'kpa', actShort: 'KPA', article: '58' },
      { actSlug: 'kpa', actShort: 'KPA', article: '59' }
    ],
    risk: 'elevated',
    updatedAt: '2026-12-05'
  },
  {
    id: 'ponaglenie-bezczynnosc',
    audience: 'oba',
    domain: 'administracyjne',
    title: 'Ponaglenie organu — bezczynność',
    problem: 'Organ nie załatwia sprawy w terminie i nie wydaje decyzji.',
    authority: 'Organ wyższego stopnia — ponaglenie wnosi się do niego.',
    deadline: 'Po upływie terminu załatwienia sprawy: co do zasady miesiąc, a w sprawach wymagających postępowania wyjaśniającego — dwa miesiące (art. 35 KPA).',
    fee: 'Brak opłaty.',
    form: 'Pismo z wskazaniem sprawy, organu i dotychczasowego przebiegu.',
    appeal: 'Bezczynność można następnie zaskarżyć do sądu administracyjnego; sprawdź art. 3 § 2 pkt 8 PPSA.',
    risks: [
      'Ponaglenie nie zastępuje skargi do sądu administracyjnego.',
      'Termin załatwienia sprawy może być wydłużony przez zawieszenie postępowania lub wezwania.',
      'Brak odpowiedzi organu nie oznacza automatycznego rozstrzygnięcia na Twoją korzyść.'
    ],
    steps: [
      { title: 'Sprawdź termin załatwienia', detail: 'Ustal, od kiedy biegnie termin i czy sprawa wymaga postępowania wyjaśniającego.', citation: { actSlug: 'kpa', actShort: 'KPA', article: '35' } },
      { title: 'Wyślij ponaglenie', detail: 'Wskaż sygnaturę sprawy, datę wniosku i dotychczasowe pisma. Wyślij do organu wyższego stopnia.', citation: { actSlug: 'kpa', actShort: 'KPA', article: '37' } },
      { title: 'Rozważ skargę do WSA', detail: 'Jeśli organ nadal milczy, sprawdź przesłanki skargi na bezczynność.', citation: { actSlug: 'ppsa', actShort: 'PPSA', article: '3' } }
    ],
    citations: [
      { actSlug: 'kpa', actShort: 'KPA', article: '35' },
      { actSlug: 'kpa', actShort: 'KPA', article: '37' },
      { actSlug: 'ppsa', actShort: 'PPSA', article: '3' }
    ],
    risk: 'elevated',
    updatedAt: '2026-12-05'
  },
  {
    id: 'informacja-publiczna',
    audience: 'oba',
    domain: 'administracyjne',
    title: 'Wniosek o udostępnienie informacji publicznej',
    problem: 'Chcesz uzyskać informację od urzędu lub innej instytucji publicznej.',
    authority: 'Organ administracji lub podmiot obowiązany do udostępnienia informacji.',
    deadline: 'Organ udostępnia informację bez zbędnej zwłoki, nie później niż w terminie 14 dni od złożenia wniosku (art. 13 ust. 1 ustawy).',
    fee: 'Co do zasady bez opłaty; jeśli informacja wymaga dodatkowych kosztów, organ może je wskazać.',
    form: 'Wniosek pisemny lub elektroniczny; nie trzeba uzasadniać, po co potrzebna jest informacja.',
    appeal: 'Odmowa udostępnienia może być zaskarżona do sądu administracyjnego.',
    risks: [
      'Nie każda informacja jest informacją publiczną.',
      'Organ może odmówić ze względu na ochronę danych osobowych, tajemnicę prawnie chronioną lub inne wyłączenia.',
      'Wniosek powinien precyzyjnie opisywać informację — zbyt ogólny może zostać pozostawiony bez rozpatrzenia.'
    ],
    steps: [
      { title: 'Opisz informację', detail: 'Wskaż, jakiej informacji szukasz i w jakiej formie ma być udostępniona.', citation: { actSlug: 'dostep-do-informacji-publicznej', actShort: 'Ustawa o dostępie do informacji publicznej', article: '2' } },
      { title: 'Złóż wniosek', detail: 'Możesz złożyć go pisemnie, elektronicznie lub ustnie do protokołu — forma zależy od organu.', citation: { actSlug: 'dostep-do-informacji-publicznej', actShort: 'Ustawa o dostępie do informacji publicznej', article: '10' } },
      { title: 'Czekaj na odpowiedź', detail: 'Organ ma 14 dni. Brak odpowiedzi w terminie może być podstawą do skargi.', citation: { actSlug: 'dostep-do-informacji-publicznej', actShort: 'Ustawa o dostępie do informacji publicznej', article: '13' } }
    ],
    citations: [
      { actSlug: 'dostep-do-informacji-publicznej', actShort: 'Ustawa o dostępie do informacji publicznej', article: '2' },
      { actSlug: 'dostep-do-informacji-publicznej', actShort: 'Ustawa o dostępie do informacji publicznej', article: '10' },
      { actSlug: 'dostep-do-informacji-publicznej', actShort: 'Ustawa o dostępie do informacji publicznej', article: '13' }
    ],
    risk: 'standard',
    updatedAt: '2026-12-05'
  },
  {
    id: 'zaswiadczenie-kpa',
    audience: 'oba',
    domain: 'administracyjne',
    title: 'Wniosek o wydanie zaświadczenia',
    problem: 'Potrzebujesz zaświadczenia od organu, np. o zameldowaniu, niekaralności w zakresie administracyjnym lub innym fakcie.',
    authority: 'Organ administracji publicznej właściwy dla sprawy.',
    deadline: 'Organ wydaje zaświadczenie w terminie 7 dni od złożenia wniosku, chyba że przepis stanowi inaczej (art. 217 § 1 KPA).',
    fee: 'Zależy od rodzaju zaświadczenia; sprawdź przepisy szczególne i opłatę skarbową.',
    form: 'Wniosek pisemny z wskazaniem zaświadczenia i okoliczności.',
    appeal: 'Odmowa wydania zaświadczenia ma formę postanowienia; sprawdź tryb zaskarżenia.',
    risks: [
      'Organ wydaje zaświadczenie tylko w zakresie, w jakim wynika to z przepisów.',
      'Nie każde zaświadczenie jest wydawane w trybie KPA — część ma odrębne procedury.',
      'Opłata może zależeć od treści zaświadczenia.'
    ],
    steps: [
      { title: 'Ustal właściwy organ', detail: 'Sprawdź, który organ prowadzi rejestr lub dysponuje danymi.', citation: { actSlug: 'kpa', actShort: 'KPA', article: '217' } },
      { title: 'Złóż wniosek', detail: 'Wskaż dokładnie, jakie zaświadczenie jest potrzebne i w jakim celu.', citation: { actSlug: 'kpa', actShort: 'KPA', article: '217' } },
      { title: 'Odbierz dokument', detail: 'Zaświadczenie powinno być wydane w terminie 7 dni, o ile przepis szczególny nie stanowi inaczej.', citation: { actSlug: 'kpa', actShort: 'KPA', article: '217' } }
    ],
    citations: [
      { actSlug: 'kpa', actShort: 'KPA', article: '217' },
      { actSlug: 'kpa', actShort: 'KPA', article: '219' }
    ],
    risk: 'standard',
    updatedAt: '2026-12-05'
  },
  {
    id: 'reklamacja-konsumencka',
    audience: 'obywatel',
    domain: 'konsumenckie',
    title: 'Reklamacja towaru lub usługi',
    problem: 'Kupiony towar ma wadę lub usługa została wykonana nieprawidłowo. Chcesz złożyć reklamację.',
    authority: 'Sprzedawca lub usługodawca — w pierwszej kolejności do niego składasz reklamację.',
    deadline: 'Terminy zależą od podstawy: rękojmia i gwarancja mają odrębne reżimy. Sprawdź aktualny tekst ustawy o prawach konsumenta i Kodeksu cywilnego.',
    fee: 'Brak opłaty za złożenie reklamacji.',
    form: 'Pismo pisemne lub elektroniczne; warto opisać wadę, żądanie i dołączyć dowód zakupu.',
    appeal: 'Jeśli sprzedawca odrzuci reklamację, możesz rozważyć pozew, mediację lub pomoc miejskiego rzecznika konsumentów.',
    risks: [
      'Rękojmia i gwarancja to różne instytucje — nie mieszaj ich.',
      'Nie każda wada jest wadą prawną; zużycie eksploatacyjne może nie być podstawą reklamacji.',
      'Termin na odpowiedź i skutki reklamacji zależą od podstawy prawnej.'
    ],
    steps: [
      { title: 'Zbierz dowody', detail: 'Zachowaj paragon, fakturę, zdjęcia wady i korespondencję ze sprzedawcą.', citation: { actSlug: 'kc', actShort: 'Kodeks cywilny', article: '556' } },
      { title: 'Sformułuj żądanie', detail: 'Wskaż, czego oczekujesz: naprawy, wymiany, obniżenia ceny lub odstąpienia od umowy — zależnie od podstawy.', citation: { actSlug: 'kc', actShort: 'Kodeks cywilny', article: '560' } },
      { title: 'Złóż reklamację', detail: 'Wyślij pismo do sprzedawcy i zachowaj dowód nadania. Opisz wadę i żądanie.', citation: { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '43a' } },
      { title: 'Rozważ dalsze kroki', detail: 'Jeśli reklamacja zostanie odrzucona, zasięgnij informacji o mediacji, rzeczniku konsumentów lub pozwie.', citation: { actSlug: 'kc', actShort: 'Kodeks cywilny', article: '561' } }
    ],
    citations: [
      { actSlug: 'kc', actShort: 'Kodeks cywilny', article: '556' },
      { actSlug: 'kc', actShort: 'Kodeks cywilny', article: '560' },
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '43a' }
    ],
    risk: 'elevated',
    updatedAt: '2026-12-05'
  },
  {
    id: 'odstapienie-umowa-odleglosc',
    audience: 'obywatel',
    domain: 'konsumenckie',
    title: 'Odstąpienie od umowy zawartej na odległość',
    problem: 'Kupiłeś produkt przez internet lub telefon i chcesz odstąpić od umowy bez podania przyczyny.',
    authority: 'Sprzedawca lub usługodawca.',
    deadline: '14 dni od dnia zawarcia umowy lub od dnia dostarczenia towaru — zależnie od rodzaju umowy (art. 27 ustawy o prawach konsumenta).',
    fee: 'Brak opłaty za odstąpienie; koszt zwrotu towaru co do zasady ponosi konsument.',
    form: 'Oświadczenie w dowolnej formie, np. e-mail lub pismo; warto zachować potwierdzenie wysłania.',
    appeal: 'Brak zgody sprzedawcy nie blokuje skutecznego odstąpienia, jeśli zostały spełnione przesłanki ustawowe; spór rozstrzyga sąd.',
    risks: [
      'Nie każda umowa podlega odstąpieniu — wyłączenia są w art. 38 ustawy.',
      'Termin 14 dni jest liczony od zdarzenia wskazanego w ustawie; spóźnienie może pozbawić prawa.',
      'Towar nie może być nadmiernie używany; sprzedawca może żądać zmniejszenia wartości.'
    ],
    steps: [
      { title: 'Sprawdź, czy umowa podlega odstąpieniu', detail: 'Nie wszystkie umowy na odległość objęte są prawem odstąpienia. Sprawdź wyłączenia.', citation: { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '38' } },
      { title: 'Złóż oświadczenie', detail: 'Wyślij jednoznaczne oświadczenie o odstąpieniu. Nie musisz podawać przyczyny.', citation: { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '27' } },
      { title: 'Zachowaj dowód', detail: 'Zachowaj potwierdzenie wysłania i kopię oświadczenia. Termin liczy się od wysłania, nie od odpowiedzi sprzedawcy.', citation: { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '28' } },
      { title: 'Zwróć towar', detail: 'Zwróć towar w terminie wskazanym w ustawie i na koszt wskazany w umowie.', citation: { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '34' } }
    ],
    citations: [
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '27' },
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '28' },
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '38' }
    ],
    risk: 'elevated',
    updatedAt: '2026-12-05'
  },
  {
    id: 'rozwiazanie-umowy-o-prace',
    audience: 'oba',
    domain: 'praca',
    title: 'Rozwiązanie umowy o pracę za wypowiedzeniem',
    problem: 'Pracodawca lub pracownik chce zakończyć umowę o pracę z zachowaniem okresu wypowiedzenia.',
    authority: 'Pracodawca i pracownik; w sporze — sąd pracy.',
    deadline: 'Okres wypowiedzenia zależy od stażu pracy i rodzaju umowy (art. 36 Kodeksu pracy). Oświadczenie o wypowiedzeniu powinno być złożone na piśmie.',
    fee: 'Brak opłaty za złożenie wypowiedzenia; pozew do sądu pracy może być zwolniony od opłat w części spraw.',
    form: 'Oświadczenie pisemne z wskazaniem przyczyny (jeśli wymagana) i pouczeniem o odwołaniu.',
    appeal: 'Pracownik może wnieść odwołanie do sądu pracy w ciągu 21 dni od doręczenia pisma z wypowiedzeniem (art. 44 i 264 § 1 Kodeksu pracy).',
    risks: [
      'Wypowiedzenie przez pracodawcę umowy na czas określony lub nieokreślony wymaga podania przyczyny (art. 30 § 4 Kodeksu pracy), a w określonych przypadkach także konsultacji z organizacją związkową (art. 38).',
      'Termin odwołania do sądu pracy jest krótki — 21 dni.',
      'Nie każda umowa i nie każdy pracownik są objęci takim samym trybem ochrony.'
    ],
    steps: [
      { title: 'Ustal rodzaj umowy i okres', detail: 'Sprawdź, czy umowa jest na czas określony, nieokreślony czy próbny, i jaki okres wypowiedzenia obowiązuje.', citation: { actSlug: 'kp', actShort: 'Kodeks pracy', article: '36' } },
      { title: 'Sprawdź wymogi formalne', detail: 'Wypowiedzenie powinno być pisemne i zawierać pouczenie o odwołaniu. W określonych przypadkach wymagana jest konsultacja ze związkami.', citation: { actSlug: 'kp', actShort: 'Kodeks pracy', article: '30' } },
      { title: 'Złóż oświadczenie', detail: 'Doręcz oświadczenie drugiej stronie. Zachowaj kopię i dowód doręczenia.', citation: { actSlug: 'kp', actShort: 'Kodeks pracy', article: '38' } },
      { title: 'Rozważ odwołanie', detail: 'Pracownik może odwołać się do sądu pracy w ciągu 21 dni od doręczenia wypowiedzenia. Skonsultuj się z prawnikiem — to sprawa wysokiego ryzyka.', citation: { actSlug: 'kp', actShort: 'Kodeks pracy', article: '264' } }
    ],
    citations: [
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '30' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '36' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '44' },
      { actSlug: 'kp', actShort: 'Kodeks pracy', article: '264' }
    ],
    risk: 'high',
    updatedAt: '2026-12-05'
  },
  {
    id: 'wypowiedzenie-najmu',
    audience: 'oba',
    domain: 'cywilne',
    title: 'Wypowiedzenie umowy najmu',
    problem: 'Chcesz zakończyć umowę najmu lokalu lub rzeczy.',
    authority: 'Wynajmujący i najemca; w sporze — sąd cywilny.',
    deadline: 'Zależy od umowy i rodzaju najmu. Przy najmie na czas nieoznaczony ustawowe terminy wypowiedzenia wynikają z Kodeksu cywilnego — sprawdź art. 673.',
    fee: 'Brak opłaty za samo wypowiedzenie; ewentualny pozew wiąże się z opłatą sądową.',
    form: 'Pismo pisemne z zachowaniem terminu wypowiedzenia; umowa może wymagać formy szczególnej.',
    appeal: 'Spór o skuteczność wypowiedzenia rozstrzyga sąd cywilny.',
    risks: [
      'Umowa najmu może przewidywać dłuższe terminy niż ustawowe — sprawdź postanowienia.',
      'Wypowiedzenie najmu okazjonalnego ma odrębne wymogi formalne.',
      'Nieprawidłowe wypowiedzenie może być nieskuteczne i narazić na roszczenia odszkodowawcze.'
    ],
    steps: [
      { title: 'Przeczytaj umowę', detail: 'Sprawdź, czy umowa dopuszcza wypowiedzenie i jakie terminy przewiduje.', citation: { actSlug: 'kc', actShort: 'Kodeks cywilny', article: '673' } },
      { title: 'Ustal termin', detail: 'Przy najmie na czas nieoznaczony zastosowanie mają terminy ustawowe, chyba że umowa stanowi inaczej.', citation: { actSlug: 'kc', actShort: 'Kodeks cywilny', article: '673' } },
      { title: 'Złóż pismo', detail: 'Doręcz wypowiedzenie drugiej stronie i zachowaj dowód. Wskaż datę zakończenia najmu.', citation: { actSlug: 'kc', actShort: 'Kodeks cywilny', article: '673' } }
    ],
    citations: [
      { actSlug: 'kc', actShort: 'Kodeks cywilny', article: '673' },
      { actSlug: 'kc', actShort: 'Kodeks cywilny', article: '659' }
    ],
    risk: 'elevated',
    updatedAt: '2026-12-05'
  },
  {
    id: 'stwierdzenie-nabycia-spadku',
    audience: 'obywatel',
    domain: 'cywilne',
    title: 'Stwierdzenie nabycia spadku',
    problem: 'Po śmierci osoby bliskiej trzeba ustalić, kto dziedziczy. Chcesz złożyć wniosek do sądu.',
    authority: 'Sąd rejonowy właściwy dla ostatniego miejsca zamieszkania spadkodawcy.',
    deadline: 'Brak uniwersalnego terminu na złożenie wniosku, ale sprawę warto przeprowadzić szybko — mogą wystąpić terminy związane z zachowkiem i podatkiem.',
    fee: 'Opłata stała zależy od aktualnego taryfikatora; sprawdź aktualne przepisy o kosztach sądowych.',
    form: 'Wniosek pisemny z aktem zgonu, wskazaniem spadkobierców i testamentu, jeśli istnieje.',
    appeal: 'Postanowienie o stwierdzeniu nabycia spadku można zaskarżyć w trybie przewidzianym w KPC.',
    risks: [
      'Krąg spadkobierców i ważność testamentu mogą być sporne.',
      'Zachowek ma odrębne terminy i przesłanki.',
      'Podatki od spadku mają własne terminy — sprawdź obowiązki podatkowe.'
    ],
    steps: [
      { title: 'Ustal sąd', detail: 'Właściwy jest sąd rejonowy ostatniego miejsca zamieszkania spadkodawcy.', citation: { actSlug: 'kpc', actShort: 'KPC', article: '669' } },
      { title: 'Zbierz dokumenty', detail: 'Przygotuj akt zgonu, dane spadkobierców i testament, jeśli istnieje.', citation: { actSlug: 'kpc', actShort: 'KPC', article: '670' } },
      { title: 'Złóż wniosek', detail: 'Wskaż spadkobierców i ich dane. Sąd może wezwać do uzupełnienia.', citation: { actSlug: 'kpc', actShort: 'KPC', article: '669' } },
      { title: 'Odbierz postanowienie', detail: 'Po uprawomocnieniu postanowienia możesz prowadzić dalsze czynności, np. dział spadku.', citation: { actSlug: 'kc', actShort: 'Kodeks cywilny', article: '1025' } }
    ],
    citations: [
      { actSlug: 'kpc', actShort: 'KPC', article: '669' },
      { actSlug: 'kc', actShort: 'Kodeks cywilny', article: '1025' },
      { actSlug: 'kc', actShort: 'Kodeks cywilny', article: '926' }
    ],
    risk: 'elevated',
    updatedAt: '2026-12-05'
  },
  {
    id: 'alimenty-pozew',
    audience: 'obywatel',
    domain: 'rodzinne',
    title: 'Pozew o alimenty',
    problem: 'Dziecko lub inna osoba uprawniona nie otrzymuje należnego utrzymania.',
    authority: 'Sąd rejonowy — wydział rodzinny i nieletnich.',
    deadline: 'Brak uniwersalnego terminu, ale roszczenia alimentacyjne przedawniają się — sprawdź przepisy i nie zwlekaj.',
    fee: 'Sprawy o alimenty mogą być zwolnione od opłat w określonym zakresie; sprawdź aktualne przepisy o kosztach sądowych.',
    form: 'Pozew pisemny z wskazaniem stron, żądania, uzasadnienia i dowodów.',
    appeal: 'Od wyroku przysługuje apelacja w terminie 14 dni — sprawa wysokiego ryzyka, wymaga prawnika.',
    risks: [
      'Wysokość alimentów zależy od usprawiedliwionych potrzeb i możliwości zarobkowych zobowiązanego.',
      'Pozew musi zawierać prawidłowe żądanie i dowody — błędy mogą wydłużyć sprawę.',
      'Sprawy rodzinne i alimentacyjne są wysokiego ryzyka; aplikacja nie zastępuje prawnika.'
    ],
    steps: [
      { title: 'Ustal uprawnionego i zobowiązanego', detail: 'Sprawdź, kto jest uprawniony do alimentów i kto ma obowiązek ich płacenia.', citation: { actSlug: 'kro', actShort: 'KRO', article: '128' } },
      { title: 'Określ potrzeby i możliwości', detail: 'Zbierz dowody wydatków, dochodów i możliwości zarobkowych obu stron.', citation: { actSlug: 'kro', actShort: 'KRO', article: '135' } },
      { title: 'Przygotuj pozew', detail: 'Pozew składa się do sądu rejonowego. Skorzystaj z pomocy prawnika — to sprawa wysokiego ryzyka.', citation: { actSlug: 'kpc', actShort: 'KPC', article: '187' } },
      { title: 'Rozważ zabezpieczenie', detail: 'W sprawach o alimenty możliwe jest zabezpieczenie roszczenia. Sprawdź przesłanki.', citation: { actSlug: 'kpc', actShort: 'KPC', article: '730' } }
    ],
    citations: [
      { actSlug: 'kro', actShort: 'KRO', article: '128' },
      { actSlug: 'kro', actShort: 'KRO', article: '133' },
      { actSlug: 'kro', actShort: 'KRO', article: '135' },
      { actSlug: 'kpc', actShort: 'KPC', article: '187' }
    ],
    risk: 'high',
    updatedAt: '2026-12-05'
  },
  {
    id: 'sprzeciw-mandat',
    audience: 'obywatel',
    domain: 'karne',
    title: 'Odmowa przyjęcia mandatu karnego',
    problem: 'Otrzymałeś mandat karny i nie zgadzasz się z nim. Możesz odmówić jego przyjęcia — sprawa trafi do sądu.',
    authority: 'Organ, którego funkcjonariusz nałożył mandat; po odmowie — sąd rejonowy.',
    deadline: 'Brak ustawowego terminu 7 dni na „sprzeciw od mandatu”. Odmowę oświadczasz przy przyjęciu mandatu; przy mandacie zaocznym sprawdź pouczenie i działaj niezwłocznie.',
    fee: 'Brak opłaty za odmowę; po odmowie sprawa trafia do sądu.',
    form: 'Odmowa ustna przy przyjęciu mandatu albo pisemne oświadczenie do organu; zachowaj kopię i potwierdzenie.',
    appeal: 'Po odmowie organ kieruje do sądu wniosek o ukaranie (art. 99 KPKW). W sprawie sądowej przysługują środki przewidziane w KPKW.',
    risks: [
      'Odmowa nie oznacza uniewinnienia — sprawa trafi do sądu i może zakończyć się karą.',
      'Nie ma ustawowego „sprzeciwu od mandatu” z 7-dniowym terminem. Nie myl go ze sprzeciwem od wyroku nakazowego (art. 506 KPK).',
      'Sprawa wykroczeniowa jest wysokiego ryzyka — skonsultuj się z prawnikiem.'
    ],
    steps: [
      { title: 'Sprawdź mandat', detail: 'Ustal rodzaj mandatu (gotówkowy, kredytowany, zaoczny), organ i pouczenie. Zachowaj dokument.', citation: { actSlug: 'kpk-wykroczenia', actShort: 'KPKW', article: '98' } },
      { title: 'Oświadcz odmowę', detail: 'Odmów przyjęcia mandatu albo złóż pisemne oświadczenie do organu. Wskaż przyczyny, jeśli je znasz.', citation: { actSlug: 'kpk-wykroczenia', actShort: 'KPKW', article: '99' } },
      { title: 'Przygotuj się do sądu', detail: 'Organ skieruje sprawę do sądu z wnioskiem o ukaranie. Skorzystaj z pomocy prawnika; to sprawa wysokiego ryzyka.', citation: { actSlug: 'kpk-wykroczenia', actShort: 'KPKW', article: '99' } }
    ],
    citations: [
      { actSlug: 'kpk-wykroczenia', actShort: 'KPKW', article: '98' },
      { actSlug: 'kpk-wykroczenia', actShort: 'KPKW', article: '99' },
      { actSlug: 'kpk-wykroczenia', actShort: 'KPKW', article: '94' }
    ],
    risk: 'high',
    updatedAt: '2026-12-05'
  },
  {
    id: 'wniosek-interpretacja-podatkowa',
    audience: 'przedsiębiorca',
    domain: 'podatkowe',
    title: 'Wniosek o interpretację indywidualną',
    problem: 'Chcesz uzyskać urzędową interpretację przepisów podatkowych dla swojej sytuacji.',
    authority: 'Dyrektor Krajowej Informacji Skarbowej.',
    deadline: 'Brak terminu na złożenie wniosku; organ wydaje interpretację w terminie 3 miesięcy, z możliwością przedłużenia.',
    fee: 'Opłata zależy od stanu prawnego; sprawdź aktualny taryfikator i przepisy Ordynacji podatkowej.',
    form: 'Wniosek pisemny lub elektroniczny z opisem stanu faktycznego, pytaniem i własnym stanowiskiem.',
    appeal: 'Na interpretację przysługuje skarga do sądu administracyjnego; sprawdź tryb i termin.',
    risks: [
      'Wniosek musi precyzyjnie opisywać stan faktyczny — braki mogą skutkować pozostawieniem bez rozpatrzenia.',
      'Interpretacja wiąże organ tylko w odniesieniu do opisanego stanu faktycznego.',
      'Opłata i terminy mogą się zmieniać — zweryfikuj aktualny tekst.'
    ],
    steps: [
      { title: 'Opisz stan faktyczny', detail: 'Przedstaw wszystkie istotne okoliczności, z których wynika pytanie podatkowe.', citation: { actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '14b' } },
      { title: 'Sformułuj pytanie i stanowisko', detail: 'Wskaż przepis, którego interpretacji oczekujesz, i przedstaw własne stanowisko.', citation: { actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '14b' } },
      { title: 'Złóż wniosek i opłać', detail: 'Sprawdź aktualną opłatę i sposób złożenia. Zachowaj potwierdzenie.', citation: { actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '14d' } }
    ],
    citations: [
      { actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '14b' },
      { actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '14d' }
    ],
    risk: 'elevated',
    updatedAt: '2026-12-05'
  },
  {
    id: 'rejestracja-dzialalnosci',
    audience: 'przedsiębiorca',
    domain: 'gospodarcze',
    title: 'Rejestracja jednoosobowej działalności gospodarczej',
    problem: 'Chcesz rozpocząć jednoosobową działalność gospodarczą w Polsce.',
    authority: 'CEIDG — wpis przez internet lub w urzędzie gminy.',
    deadline: 'Wpis jest dokonywany niezwłocznie, nie później niż w terminie 7 dni od złożenia wniosku.',
    fee: 'Wpis do CEIDG jest wolny od opłaty.',
    form: 'Wniosek elektroniczny CEIDG-1 lub w formie papierowej.',
    appeal: 'Odmowa wpisu ma formę decyzji; sprawdź tryb odwoławczy.',
    risks: [
      'Wpis nie zwalnia z obowiązków podatkowych, ZUS i innych rejestracji.',
      'Kody PKD i opis działalności muszą odpowiadać rzeczywistemu zakresowi.',
      'Brak wpisu lub błędne dane mogą powodować odpowiedzialność.'
    ],
    steps: [
      { title: 'Sprawdź warunki', detail: 'Ustal, czy działalność wymaga koncesji, zezwolenia lub wpisu do innego rejestru.', citation: { actSlug: 'prawo-przedsiebiorcow', actShort: 'Prawo przedsiębiorców', article: '3' } },
      { title: 'Przygotuj dane', detail: 'Przygotuj dane osobowe, adres, PKD i informacje podatkowe.', citation: { actSlug: 'prawo-przedsiebiorcow', actShort: 'Prawo przedsiębiorców', article: '3' } },
      { title: 'Złóż wniosek CEIDG-1', detail: 'Złóż wniosek elektronicznie lub w urzędzie. Zachowaj potwierdzenie.', citation: { actSlug: 'prawo-przedsiebiorcow', actShort: 'Prawo przedsiębiorców', article: '3' } },
      { title: 'Dopełnij rejestracji', detail: 'Zarejestruj się w ZUS i urzędzie skarbowym zgodnie z przepisami.', citation: { actSlug: 'system-ubezpieczen-spolecznych', actShort: 'Ustawa o systemie ubezpieczeń społecznych', article: '36' } }
    ],
    citations: [
      { actSlug: 'prawo-przedsiebiorcow', actShort: 'Prawo przedsiębiorców', article: '3' },
      { actSlug: 'system-ubezpieczen-spolecznych', actShort: 'Ustawa o systemie ubezpieczeń społecznych', article: '36' }
    ],
    risk: 'standard',
    updatedAt: '2026-12-05'
  },
  {
    id: 'powolanie-spolki-z-ograniczona-odpowiedzialnoscia',
    audience: 'przedsiębiorca',
    domain: 'gospodarcze',
    title: 'Założenie spółki z ograniczoną odpowiedzialnością',
    problem: 'Chcesz założyć spółkę z o.o. i zarejestrować ją w KRS.',
    authority: 'Sąd rejestrowy (KRS) — rejestracja przez system S24 lub w sądzie.',
    deadline: 'Postępowanie rejestrowe powinno zakończyć się w terminie 7 dni od złożenia wniosku, o ile dokumenty są kompletne.',
    fee: 'Opłata sądowa i opłata za ogłoszenie w Monitorze Sądowym i Gospodarczym — sprawdź aktualny taryfikator.',
    form: 'Umowa spółki w formie aktu notarialnego, wniosek do KRS, dokumenty finansowe.',
    appeal: 'Odmowa wpisu do KRS podlega zaskarżeniu; sprawa wymaga prawnika.',
    risks: [
      'Umowa spółki i wkłady muszą być prawidłowo określone — błędy mogą opóźnić rejestrację.',
      'Kapitał zakładowy i wkłady podlegają przepisom KSH.',
      'Sprawa rejestrowa i odpowiedzialność zarządu są wysokiego ryzyka — skonsultuj się z prawnikiem.'
    ],
    steps: [
      { title: 'Przygotuj umowę spółki', detail: 'Ustal firmę, siedzibę, przedmiot działalności, kapitał i wspólników. Umowa wymaga aktu notarialnego.', citation: { actSlug: 'ksh', actShort: 'KSH', article: '157' } },
      { title: 'Wnieś wkłady', detail: 'Wspólnicy obejmują udziały i wnoszą wkłady zgodnie z umową.', citation: { actSlug: 'ksh', actShort: 'KSH', article: '158' } },
      { title: 'Zgłoś do KRS', detail: 'Złóż wniosek wraz z umową i dokumentami. Korzystaj z pomocy prawnej.', citation: { actSlug: 'ksh', actShort: 'KSH', article: '163' } }
    ],
    citations: [
      { actSlug: 'ksh', actShort: 'KSH', article: '157' },
      { actSlug: 'ksh', actShort: 'KSH', article: '163' }
    ],
    risk: 'high',
    updatedAt: '2026-12-05'
  },
  {
    id: 'rodo-wniosek-dostep',
    audience: 'oba',
    domain: 'rodo',
    title: 'Wniosek o dostęp do swoich danych (RODO)',
    problem: 'Chcesz dowiedzieć się, jakie dane przetwarza o Tobie administrator, i otrzymać ich kopię.',
    authority: 'Administrator danych osobowych.',
    deadline: 'Administrator odpowiada co do zasady w terminie miesiąca od otrzymania wniosku; termin może być przedłużony o dwa miesiące w uzasadnionych przypadkach (art. 12 ust. 3 RODO).',
    fee: 'Co do zasady bezpłatnie; w razie oczywiście nieuzasadnionych lub nadmiernych żądań administrator może pobrać uzasadnioną opłatę.',
    form: 'Wniosek w dowolnej formie, najlepiej pisemnie lub e-mailem, z jednoznaczną identyfikacją.',
    appeal: 'Brak odpowiedzi lub odmowa — skarga do Prezesa UODO.',
    risks: [
      'Administrator może żądać dodatkowych informacji potrzebnych do identyfikacji.',
      'Nie wszystkie dane podlegają udostępnieniu — istnieją wyjątki.',
      'RODO nie jest w korpusie tekstowym; źródło zewnętrzne: EUR-Lex.'
    ],
    steps: [
      { title: 'Zidentyfikuj administratora', detail: 'Sprawdź, kto jest administratorem danych i jaki jest adres korespondencyjny.', citation: { actSlug: '', actShort: 'RODO', article: '4', sourceUrl: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' } },
      { title: 'Złóż wniosek', detail: 'Wskaż, że działasz na podstawie art. 15 RODO, i podaj dane potrzebne do identyfikacji.', citation: { actSlug: '', actShort: 'RODO', article: '15', sourceUrl: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' } },
      { title: 'Czekaj na odpowiedź', detail: 'Administrator ma miesiąc; przedłużenie wymaga uzasadnienia.', citation: { actSlug: '', actShort: 'RODO', article: '12', sourceUrl: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' } },
      { title: 'Rozważ skargę', detail: 'Jeśli administrator nie odpowie, możesz złożyć skargę do Prezesa UODO.', citation: { actSlug: 'uodo', actShort: 'Ustawa o ochronie danych osobowych', article: '60' } }
    ],
    citations: [
      { actSlug: '', actShort: 'RODO', article: '15', sourceUrl: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
      { actSlug: '', actShort: 'RODO', article: '12', sourceUrl: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
      { actSlug: 'uodo', actShort: 'Ustawa o ochronie danych osobowych', article: '60' }
    ],
    risk: 'standard',
    updatedAt: '2026-12-05'
  }
];

export const GUIDES: Guide[] = [...BASE_GUIDES, ...CRIMINAL_GUIDES, ...SESSION3_GUIDES, ...SESSION4_GUIDES, ...CHILDREN_GUIDES];

export const GUIDE_DOMAINS = [...new Set(GUIDES.map((g) => g.domain))].sort();
