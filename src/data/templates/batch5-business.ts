import type { LetterTemplate, TemplateField } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 5 (sesja 5, 2026-12-05): sprawy gospodarcze — Kodeks spółek handlowych
 * i Prawo przedsiębiorców.
 *
 * Zasady partii:
 * - każda podstawa prawna wskazuje akt i artykuł obecny w public/corpus/acts;
 * - terminy są przepisane z treści artykułów, a nie z pamięci;
 * - opłat i kwot w złotych nie podajemy — ustawy o kosztach sądowych nie ma w korpusie;
 * - treść nie zastępuje urzędowego formularza ani porady prawnej.
 */

const BATCH = '2026-12-05-s5';

const KSH = 'https://api.sejm.gov.pl/eli/acts/DU/2024/18/text.pdf?type=T';
const KSH_LABEL = 'Kodeks spółek handlowych — tekst jednolity Dz.U. 2024 poz. 18 (API Sejmu)';
const PP = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1484/text.pdf?type=T';
const PP_LABEL = 'Prawo przedsiębiorców — tekst jednolity Dz.U. 2026 poz. 1484 (API Sejmu)';

const ksh = (article: string) => ({ actSlug: 'ksh', actShort: 'KSH', article });
const pp = (article: string) => ({ actSlug: 'prawo-przedsiebiorcow', actShort: 'Prawo przedsiębiorców', article });

function f(id: string, label: string, hint: string, type: TemplateField['type'] = 'textarea', options?: string[]): TemplateField {
  return { id, label, hint, type, required: true, ...(options ? { options } : {}) };
}

const LAWYER = 'Sprawa sporna — skonsultuj pismo z adwokatem lub radcą prawnym przed złożeniem.';
const SEND = 'Wyślij listem poleconym za potwierdzeniem odbioru albo złóż osobiście za potwierdzeniem; zachowaj kopię. ePapug niczego nie wysyła.';

export const BATCH5_BUSINESS: LetterTemplate[] = [
  // ——— Kodeks spółek handlowych ———
  buildTemplate({
    id: 'biz5-ksh-niewaznosc-uchwaly',
    category: 'Gospodarcze',
    title: 'Pozew o stwierdzenie nieważności uchwały wspólników sp. z o.o.',
    description:
      'Pozew wspólnika lub organu spółki o stwierdzenie, że uchwała wspólników jest sprzeczna z ustawą (art. 252 § 1 KSH). Terminy i skutki: art. 252 § 3–4 oraz art. 254 KSH. To inna czynność niż uchylenie uchwały (art. 249 KSH).',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('250'), ksh('252'), ksh('253'), ksh('254')],
    authority:
      'Sąd właściwy do rozpoznania sprawy — właściwość rzeczową i miejscową sprawdź w aktualnym KPC. Pozwaną jest spółka (art. 252 § 1 KSH); w sporze reprezentuje ją zarząd albo ustanowiony w tym celu pełnomocnik (art. 253 § 1 KSH).',
    deadline:
      'Prawo do wniesienia powództwa wygasa z upływem sześciu miesięcy od dnia otrzymania wiadomości o uchwale, jednakże nie później niż z upływem trzech lat od dnia powzięcia uchwały (art. 252 § 3 KSH). Upływ tych terminów nie wyłącza możliwości podniesienia zarzutu nieważności (art. 252 § 4 KSH).',
    risk: 'elevated',
    attachments: [
      'Odpis uchwały albo protokołu zgromadzenia wspólników',
      'Dowód otrzymania wiadomości o uchwale, np. kopia pisma z datą doręczenia',
      'Umowa spółki',
      'Odpis pozwu dla pozwanej spółki'
    ],
    checklist: [
      'Ustal, czy zaskarżasz uchwałę z powodu sprzeczności z ustawą (art. 252 § 1 KSH), a nie z umową spółki lub dobrymi obyczajami (art. 249 § 1 KSH).',
      'Sprawdź, czy przysługuje Ci legitymacja z art. 250 KSH — m.in. wspólnik, który głosował przeciwko uchwale i zażądał zaprotokołowania sprzeciwu.',
      'Policz termin sześciu miesięcy od otrzymania wiadomości o uchwale i bezwzględny termin trzech lat od jej powzięcia (art. 252 § 3 KSH).',
      'Wskaż konkretny przepis ustawy, z którym uchwała jest sprzeczna — samo powołanie „nieważności” nie wystarcza.',
      'Pamiętaj, że zarzut nieważności można podnieść także po upływie terminów z art. 252 § 3 KSH (art. 252 § 4 KSH).',
      SEND
    ],
    heading: 'POZEW O STWIERDZENIE NIEWAŻNOŚCI UCHWAŁY WSPÓLNIKÓW',
    intro:
      'Na podstawie art. 252 § 1 Kodeksu spółek handlowych wnoszę pozew o stwierdzenie nieważności uchwały wspólników wskazanej niżej jako sprzecznej z ustawą.',
    sections: [
      { field: f('pozwanaSpolka', 'Pozwana spółka', 'Pełna nazwa, siedziba, adres i numer KRS pozwanej spółki.'), heading: 'Pozwana' },
      { field: f('uchwala', 'Zaskarżona uchwała', 'Data zgromadzenia, numer i pełna treść uchwały albo wskazanie protokołu.'), heading: 'Zaskarżona uchwała' },
      { field: f('legitymacja', 'Legitymacja do powództwa', 'Wskaż kategorię z art. 250 KSH, która Ci przysługuje, i opisz fakty ją potwierdzające.'), heading: 'Legitymacja' },
      { field: f('sprzecznosc', 'Sprzeczność z ustawą', 'Wskaż przepis ustawy, z którym uchwała jest sprzeczna, i wyjaśnij na czym polega naruszenie.'), heading: 'Uzasadnienie' },
      { field: f('wiadomosc', 'Data otrzymania wiadomości o uchwale', 'Dzień, w którym dowiedziałeś się o uchwale — od niego biegnie termin sześciu miesięcy.', 'text') }
    ],
    requests: [
      'stwierdzenie nieważności uchwały wskazanej wyżej',
      'zasądzenie od pozwanej spółki kosztów postępowania według norm przepisanych'
    ],
    note: 'Prawomocny wyrok stwierdzający nieważność ma skutek wobec spółki, wspólników i członków organów; zarząd zgłasza go sądowi rejestrowemu w terminie siedmiu dni (art. 254 § 3 i § 4 KSH). ' + LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz5-ksh-rozwiazanie-spolki',
    category: 'Gospodarcze',
    title: 'Pozew o rozwiązanie spółki z o.o. z ważnych przyczyn',
    description:
      'Pozew wspólnika lub członka organu spółki o rozwiązanie spółki, gdy osiągnięcie celu spółki stało się niemożliwe albo zaszły inne ważne przyczyny wywołane stosunkami spółki (art. 271 pkt 1 KSH).',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('270'), ksh('271'), ksh('272'), ksh('276')],
    authority:
      'Sąd właściwy do rozpoznania sprawy — właściwość sprawdź w aktualnym KPC. Pozwaną jest spółka. W wyroku sąd może jednocześnie ustanowić likwidatorów (art. 276 § 3 KSH).',
    deadline:
      'Brak terminu w KSH na wniesienie pozwu. Rozwiązanie spółki następuje po przeprowadzeniu likwidacji, z chwilą wykreślenia spółki z rejestru (art. 272 KSH); do dnia złożenia wniosku o wykreślenie jednomyślna uchwała wszystkich wspólników o dalszym istnieniu spółki może zapobiec rozwiązaniu (art. 273 KSH). Sprawdź aktualny stan prawny.',
    risk: 'elevated',
    attachments: [
      'Odpis z KRS pozwanej spółki',
      'Umowa spółki',
      'Dowody ważnych przyczyn wywołanych stosunkami spółki',
      'Odpis pozwu dla pozwanej spółki'
    ],
    checklist: [
      'Wykaż, że osiągnięcie celu spółki stało się niemożliwe albo że zaszły inne ważne przyczyny wywołane stosunkami spółki (art. 271 pkt 1 KSH).',
      'Sprawdź, czy nie zachodzi przesłanka rozwiązania z art. 21 KSH — tam sąd rejestrowy działa w innym trybie.',
      'Opisz trwały konflikt lub paraliż organów faktami, z datami i dowodami, a nie ogólnymi ocenami.',
      'Wskaż, czy wnosisz o ustanowienie likwidatorów przez sąd (art. 276 § 3 KSH).',
      'Pamiętaj, że do dnia złożenia wniosku o wykreślenie wspólnicy mogą jednomyślnie zdecydować o dalszym istnieniu spółki (art. 273 KSH).',
      LAWYER
    ],
    heading: 'POZEW O ROZWIĄZANIE SPÓŁKI',
    intro:
      'Na podstawie art. 271 pkt 1 Kodeksu spółek handlowych wnoszę pozew o rozwiązanie spółki wskazanej niżej z powodu ważnych przyczyn wywołanych stosunkami spółki.',
    sections: [
      { field: f('pozwanaSpolka', 'Pozwana spółka', 'Pełna nazwa, siedziba, adres i numer KRS.'), heading: 'Pozwana' },
      { field: f('legitymacja', 'Legitymacja do powództwa', 'Wskaż, czy jesteś wspólnikiem, czy członkiem organu spółki, i potwierdź to dokumentem.'), heading: 'Legitymacja' },
      { field: f('celSpolki', 'Cel spółki i jego realizacja', 'Opisz cel spółki z umowy oraz dlaczego jego osiągnięcie stało się niemożliwe.'), heading: 'Cel spółki' },
      { field: f('waznePrzyczyny', 'Ważne przyczyny', 'Opisz konflikt, paraliż organów lub inne przyczyny wywołane stosunkami spółki — z datami i dowodami.'), heading: 'Ważne przyczyny' },
      { field: f('likwidatorzy', 'Wnioskowany likwidator', 'Wskaż osobę proponowaną na likwidatora albo pozostaw zarządowi ustanowienie likwidatorów.', 'text') }
    ],
    requests: [
      'rozwiązanie pozwanej spółki',
      'ustanowienie likwidatora wskazanego wyżej, jeżeli sąd uzna to za uzasadnione (art. 276 § 3 KSH)',
      'zasądzenie od pozwanej kosztów postępowania według norm przepisanych'
    ],
    note: 'Rozwiązanie spółki otwiera likwidację; likwidatorzy ogłaszają o rozwiązaniu i wzywają wierzycieli do zgłoszenia wierzytelności w terminie trzech miesięcy od ogłoszenia (art. 279 KSH). ' + LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz5-ksh-wylaczenie-wspolnika',
    category: 'Gospodarcze',
    title: 'Pozew o wyłączenie wspólnika ze spółki z o.o.',
    description:
      'Pozew pozostałych wspólników o wyłączenie wspólnika z ważnych przyczyn dotyczących tego wspólnika (art. 266 § 1 KSH). Sąd ustala cenę przejęcia udziałów (art. 266 § 3 KSH).',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('266'), ksh('268'), ksh('269')],
    authority:
      'Sąd właściwy do rozpoznania sprawy — właściwość sprawdź w aktualnym KPC. Powodami są pozostali wspólnicy, a pozwanym wspólnik, którego wyłączenie ma nastąpić (art. 266 § 1 KSH).',
    deadline:
      'Brak terminu w KSH. Wyłączenie wymaga prawomocnego wyroku; w celu zabezpieczenia powództwa sąd może, z ważnych powodów, zawiesić wspólnika w wykonywaniu jego praw udziałowych w spółce (art. 268 KSH). Sprawdź aktualny przepis i umowę spółki.',
    risk: 'elevated',
    attachments: [
      'Odpis z KRS spółki i dokument potwierdzający udziały powodów',
      'Umowa spółki',
      'Dowody ważnych przyczyn dotyczących pozwanego wspólnika',
      'Odpis pozwu dla pozwanego wspólnika'
    ],
    checklist: [
      'Sprawdź, czy udziały wspólników żądających wyłączenia stanowią więcej niż połowę kapitału zakładowego (art. 266 § 1 KSH).',
      'Jeżeli umowa spółki dopuszcza żądanie mniejszej liczby wspólników, pozwij wszystkich pozostałych wspólników (art. 266 § 2 KSH).',
      'Opisz ważne przyczyny dotyczące pozwanego wspólnika, a nie ogólny konflikt w spółce.',
      'Wskaż, kto przejmie udziały wspólnika wyłączonego — wspólnicy albo osoby trzecie (art. 266 § 3 KSH).',
      'Rozważ wniosek o zabezpieczenie przez zawieszenie wspólnika w prawach udziałowych (art. 268 KSH).',
      LAWYER
    ],
    heading: 'POZEW O WYŁĄCZENIE WSPÓLNIKA',
    intro:
      'Na podstawie art. 266 § 1 Kodeksu spółek handlowych wnosimy pozew o wyłączenie wspólnika wskazanego niżej ze spółki z powodu ważnych przyczyn jego dotyczących.',
    sections: [
      { field: f('spolka', 'Spółka', 'Pełna nazwa, siedziba, adres i numer KRS spółki.'), heading: 'Spółka' },
      { field: f('pozwanyWspolnik', 'Pozwany wspólnik', 'Imię i nazwisko oraz adres wspólnika, którego dotyczy żądanie.'), heading: 'Pozwany' },
      { field: f('waznePrzyczyny', 'Ważne przyczyny', 'Opisz zachowania i okoliczności dotyczące pozwanego wspólnika, z datami i dowodami.'), heading: 'Uzasadnienie' },
      { field: f('udzialyPowodow', 'Udziały powodów', 'Wskaż, jaki procent kapitału zakładowego reprezentują wspólnicy żądający wyłączenia.'), heading: 'Uprawnienie' },
      { field: f('przejecieUdzialow', 'Przejęcie udziałów', 'Kto ma przejąć udziały pozwanego — wspólnicy albo osoby trzecie.'), heading: 'Przejęcie udziałów' }
    ],
    requests: [
      'wyłączenie pozwanego wspólnika ze spółki',
      'ustalenie ceny przejęcia udziałów według ich rzeczywistej wartości na dzień doręczenia pozwu (art. 266 § 3 KSH)',
      'zabezpieczenie powództwa przez zawieszenie pozwanego w wykonywaniu praw udziałowych (art. 268 KSH)',
      'zasądzenie od pozwanego kosztów postępowania według norm przepisanych'
    ],
    note: 'Wspólnika prawomocnie wyłączonego, za którego przejęte udziały zapłacono w terminie, uważa się za wyłączonego ze spółki już od dnia doręczenia mu pozwu (art. 269 KSH). ' + LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz5-ksh-firma-audytorska',
    category: 'Gospodarcze',
    title: 'Wniosek o wyznaczenie firmy audytorskiej do zbadania rachunkowości spółki',
    description:
      'Wniosek wspólników reprezentujących co najmniej jedną dziesiątą kapitału zakładowego o wyznaczenie przez sąd rejestrowy firmy audytorskiej do zbadania rachunkowości oraz działalności spółki (art. 223 KSH).',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('223'), ksh('226')],
    authority: 'Sąd rejestrowy właściwy ze względu na siedzibę spółki.',
    deadline:
      'Brak terminu w KSH — wniosek można złożyć w każdym czasie. Przed wyznaczeniem firmy audytorskiej sąd wzywa zarząd do złożenia oświadczenia (art. 223 KSH). Sprawdź aktualny przepis.',
    risk: 'standard',
    attachments: [
      'Dokument potwierdzający udziały wnioskodawców, np. lista wspólników albo odpis z KRS',
      'Odpis z KRS spółki',
      'Uzasadnienie potrzeby badania rachunkowości i działalności spółki',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Sprawdź, czy wspólnie z innymi wnioskodawcami reprezentujecie co najmniej jedną dziesiątą kapitału zakładowego (art. 223 KSH).',
      'Opisz konkretne okoliczności budzące wątpliwości co do rachunkowości lub działalności spółki.',
      'Wskaż zakres badania — rachunkowość, działalność spółki albo oba obszary.',
      'Przygotuj się na koszty badania: co do zasady ponosi je żądający (art. 226 § 2 KSH).',
      'Zwrot kosztów od spółki możesz żądać tylko wtedy, gdy badanie wykaże nadużycie, niekorzystne działanie lub rażące naruszenie prawa bądź umowy spółki (art. 226 § 3 KSH).'
    ],
    heading: 'WNIOSEK O WYZNACZENIE FIRMY AUDYTORSKIEJ',
    intro:
      'Na podstawie art. 223 Kodeksu spółek handlowych wnoszę o wyznaczenie przez sąd rejestrowy firmy audytorskiej w celu zbadania rachunkowości oraz działalności spółki wskazanej niżej.',
    sections: [
      { field: f('spolka', 'Spółka', 'Pełna nazwa, siedziba, adres i numer KRS spółki.'), heading: 'Spółka' },
      { field: f('udzialy', 'Udział wnioskodawców w kapitale', 'Wskaż, jaki procent kapitału zakładowego reprezentują wnioskodawcy i na jakiej podstawie.'), heading: 'Uprawnienie' },
      { field: f('przedmiotBadania', 'Zakres badania', 'Wskaż, czy badanie ma objąć rachunkowość, działalność spółki, czy oba obszary.'), heading: 'Zakres badania' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Opisz okoliczności budzące wątpliwości — fakty, daty i dokumenty.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'wyznaczenie firmy audytorskiej do zbadania rachunkowości oraz działalności spółki',
      'przeprowadzenie badania w zakresie wskazanym wyżej',
      'orzeczenie o zwrocie kosztów badania od spółki, jeżeli badanie wykaże nadużycie, niekorzystne dla spółki działanie lub rażące naruszenie prawa bądź umowy spółki (art. 226 § 3 KSH)'
    ],
    note: 'Wynagrodzenie biegłego rewidenta określa sąd rejestrowy (art. 226 § 1 KSH). Wniosek nie gwarantuje wyznaczenia firmy audytorskiej. ' + SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz5-ksh-dominacja-zawiadomienie',
    category: 'Gospodarcze',
    title: 'Zawiadomienie o powstaniu stosunku dominacji',
    description:
      'Zawiadomienie spółki zależnej przez spółkę dominującą o powstaniu stosunku dominacji (art. 6 § 1 KSH). Brak zawiadomienia grozi zawieszeniem prawa głosu i nieważnością uchwał.',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('4'), ksh('6')],
    authority: 'Spółka kapitałowa zależna — zawiadomienie kieruje się do jej zarządu.',
    deadline:
      'Zawiadomienie należy złożyć w terminie dwóch tygodni od dnia powstania tego stosunku (art. 6 § 1 KSH). Sprawdź aktualny stan prawny.',
    risk: 'standard',
    attachments: [
      'Odpis z KRS spółki dominującej i spółki zależnej',
      'Dokument potwierdzający nabycie udziałów albo akcji bądź inną podstawę dominacji',
      'Uchwała albo decyzja organu spółki dominującej, jeżeli dokumentuje powstanie stosunku dominacji'
    ],
    checklist: [
      'Ustal, czy zachodzi przesłanka dominacji z art. 4 § 1 pkt 4 KSH — większość głosów, prawo powoływania zarządu lub inna wskazana w przepisie.',
      'Wskaż datę powstania stosunku dominacji — od niej biegnie termin dwóch tygodni (art. 6 § 1 KSH).',
      'Podaj, jaki procent kapitału zakładowego spółki zależnej reprezentują udziały albo akcje spółki dominującej.',
      'Zawiadomienie kieruj do zarządu spółki zależnej i zachowaj dowód doręczenia.',
      'Pamiętaj o skutkach braku zawiadomienia: zawieszenie prawa głosu powyżej 33% kapitału i nieważność uchwał z art. 6 § 3 KSH.'
    ],
    heading: 'ZAWIADOMIENIE O POWSTANIU STOSUNKU DOMINACJI',
    intro:
      'Na podstawie art. 6 § 1 Kodeksu spółek handlowych zawiadamiam o powstaniu stosunku dominacji wobec spółki wskazanej niżej.',
    sections: [
      { field: f('spolkaZalezna', 'Spółka zależna', 'Pełna nazwa, siedziba, adres i numer KRS spółki zależnej.'), heading: 'Adresat zawiadomienia' },
      { field: f('spolkaDominujaca', 'Spółka dominująca', 'Pełna nazwa, siedziba, adres i numer KRS spółki dominującej.'), heading: 'Zawiadamiający' },
      { field: f('podstawaDominacji', 'Podstawa dominacji', 'Wskaż przesłankę z art. 4 § 1 pkt 4 KSH i opisz stan faktyczny.'), heading: 'Podstawa dominacji' },
      { field: f('dataPowstania', 'Data powstania stosunku dominacji', 'Dzień, w którym powstał stosunek dominacji.', 'date') },
      { field: f('zakresGlosow', 'Zakres prawa głosu', 'Jaki procent kapitału zakładowego i głosów reprezentuje spółka dominująca.'), heading: 'Zakres dominacji' }
    ],
    requests: [],
    note: 'Zawiadomienie jest obowiązkiem spółki dominującej. Skutkiem jego braku jest zawieszenie wykonywania prawa głosu z udziałów albo akcji reprezentujących więcej niż 33% kapitału zakładowego spółki zależnej (art. 6 § 1 KSH). ' + SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz5-ksh-rezygnacja-zarzadu',
    category: 'Gospodarcze',
    title: 'Oświadczenie o rezygnacji z funkcji członka zarządu sp. z o.o.',
    description:
      'Oświadczenie członka zarządu sp. z o.o. o rezygnacji z funkcji (art. 202 § 4–6 KSH). Rezygnacja nie wymaga zgody spółki, ale przy rezygnacji ostatniego członka zarządu uruchamia obowiązek zwołania zgromadzenia.',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('202')],
    authority:
      'Spółka — oświadczenie składa się spółce. Jeżeli rezygnację składa ostatni członek zarządu, składa ją wspólnikom i jednocześnie zwołuje zgromadzenie wspólników (art. 202 § 6 KSH).',
    deadline:
      'Brak terminu — rezygnacja jest skuteczna z chwilą dojścia oświadczenia do spółki. Do złożenia rezygnacji przez członka zarządu stosuje się odpowiednio przepisy o wypowiedzeniu zlecenia przez przyjmującego zlecenie (art. 202 § 5 KSH). Sprawdź § 6, jeżeli jesteś ostatnim członkiem zarządu.',
    risk: 'standard',
    attachments: [
      'Kopia oświadczenia o rezygnacji',
      'Dowód doręczenia oświadczenia spółce, np. potwierdzenie nadania albo przyjęcia',
      'Porządek obrad zgromadzenia wspólników, jeżeli je zwołujesz'
    ],
    checklist: [
      'Złóż oświadczenie na piśmie i zadbaj o dowód jego doręczenia spółce.',
      'Sprawdź, czy po Twojej rezygnacji w zarządzie pozostanie obsadzony co najmniej jeden mandat.',
      'Jeżeli jesteś ostatnim członkiem zarządu, złóż rezygnację wspólnikom i zwołaj zgromadzenie wspólników (art. 202 § 6 KSH).',
      'Wskaż datę, z którą rezygnacja ma być skuteczna — jeżeli ma być inna niż data złożenia.',
      'Po rezygnacji spółka powinna zgłosić zmianę składu zarządu do KRS; sprawdź, kto jest uprawniony do zgłoszenia.'
    ],
    heading: 'OŚWIADCZENIE O REZYGNACJI Z FUNKCJI CZŁONKA ZARZĄDU',
    intro:
      'Na podstawie art. 202 § 4 i § 5 Kodeksu spółek handlowych składam oświadczenie o rezygnacji z funkcji członka zarządu spółki wskazanej niżej.',
    sections: [
      { field: f('spolka', 'Spółka', 'Pełna nazwa, siedziba, adres i numer KRS spółki.'), heading: 'Spółka' },
      { field: f('dataRezygnacji', 'Data rezygnacji', 'Dzień, z którym rezygnacja ma być skuteczna.', 'date') },
      { field: f('powodRezygnacji', 'Przyczyna rezygnacji', 'Możesz podać przyczynę albo wpisać „bez podawania przyczyny”.'), heading: 'Przyczyna' },
      { field: f('skladZarzadu', 'Pozostali członkowie zarządu', 'Wskaż pozostałych członków zarządu albo napisz, że żaden mandat nie pozostanie obsadzony.'), heading: 'Skład zarządu' },
      { field: f('zgromadzenie', 'Zgromadzenie wspólników', 'Jeżeli jesteś ostatnim członkiem zarządu — data i miejsce zwołanego zgromadzenia.', 'text') }
    ],
    requests: [],
    note: 'Rezygnacja jest jednostronna i nie wymaga zgody spółki. Jeżeli w wyniku rezygnacji żaden mandat w zarządzie nie byłby obsadzony, masz obowiązek złożenia oświadczenia wspólnikom i zwołania zgromadzenia (art. 202 § 6 KSH). ' + SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz5-ksh-wyrownanie-wkladu',
    category: 'Gospodarcze',
    title: 'Wezwanie wspólnika do wyrównania wartości wkładu niepieniężnego',
    description:
      'Wezwanie wspólnika, który wniósł wkład niepieniężny o wartości zawyżonej, do wyrównania spółce różnicy między wartością przyjętą w umowie a wartością zbywczą wkładu (art. 14 § 2 i art. 175 KSH).',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('14'), ksh('175')],
    authority: 'Spółka — wezwanie kieruje zarząd w imieniu spółki do wspólnika, który wniósł wkład.',
    deadline:
      'Brak terminu w KSH — wezwanie należy skierować niezwłocznie po stwierdzeniu różnicy; termin zapłaty wyznacza zarząd. Sprawdź art. 14 § 2 i art. 175 KSH.',
    risk: 'elevated',
    attachments: [
      'Umowa spółki z opisem wkładu niepieniężnego',
      'Wycena albo operat szacunkowy przyjęty przy zawarciu umowy',
      'Dokumenty potwierdzające wartość zbywczą wkładu',
      'Uchwała zarządu o wezwaniu do wyrównania'
    ],
    checklist: [
      'Wskaż dokładnie, jaki wkład niepieniężny wniósł wspólnik i jaka wartość została przyjęta w umowie spółki.',
      'Udokumentuj wartość zbywczą wkładu na dzień zawarcia umowy — najlepiej wyceną lub opinią rzeczoznawcy.',
      'Wyznacz wspólnikowi realny termin zapłaty różnicy i wskaż rachunek spółki.',
      'Pamiętaj, że solidarnie ze wspólnikiem odpowiadają członkowie zarządu, którzy wiedząc o zawyżeniu, zgłosili spółkę do rejestru (art. 175 § 1 KSH).',
      'Od obowiązku wyrównania nie można się uwolnić (art. 175 § 2 KSH).',
      LAWYER
    ],
    heading: 'WEZWANIE DO WYRÓWNANIA WARTOŚCI WKŁADU NIEPIENIĘŻNEGO',
    intro:
      'Na podstawie art. 14 § 2 i art. 175 § 1 Kodeksu spółek handlowych wzywam do wyrównania spółce różnicy między wartością przyjętą w umowie spółki a wartością zbywczą wniesionego wkładu niepieniężnego.',
    sections: [
      { field: f('spolka', 'Spółka', 'Pełna nazwa, siedziba, adres i numer KRS spółki.'), heading: 'Spółka' },
      { field: f('wspolnik', 'Wspólnik', 'Imię i nazwisko oraz adres wspólnika, który wniósł wkład.'), heading: 'Adresat' },
      { field: f('aport', 'Wkład niepieniężny', 'Opisz przedmiot wkładu i datę jego wniesienia.'), heading: 'Wkład' },
      { field: f('wartoscPrzyjeta', 'Wartość przyjęta w umowie', 'Wartość wkładu przyjęta w umowie spółki.'), heading: 'Wartość przyjęta' },
      { field: f('wartoscZbywcza', 'Wartość zbywcza', 'Wartość zbywcza wkładu w dniu zawarcia umowy i źródło tej informacji.'), heading: 'Wartość zbywcza' },
      { field: f('terminZaplaty', 'Termin zapłaty', 'Konkretna data albo liczba dni od doręczenia wezwania.', 'text') }
    ],
    requests: [
      'zapłatę różnicy między wartością przyjętą w umowie a wartością zbywczą wkładu',
      'zapłatę odsetek ustawowych za opóźnienie od dnia następującego po upływie terminu wskazanego wyżej'
    ],
    note: 'Roszczenie o wyrównanie wartości wkładu służy spółce, nie poszczególnym wspólnikom. ' + LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),

  // ——— Prawo przedsiębiorców ———
  buildTemplate({
    id: 'biz5-pp-informacja-warunki',
    category: 'Gospodarcze',
    title: 'Wniosek o udzielenie informacji o warunkach wykonywania działalności gospodarczej',
    description:
      'Wniosek o udzielenie przez organ informacji o warunkach podejmowania, wykonywania i zakończenia działalności gospodarczej (art. 15 Prawa przedsiębiorców). To informacja, a nie interpretacja indywidualna.',
    sourceUrl: PP,
    sourceLabel: PP_LABEL,
    legalBasis: [pp('15')],
    authority:
      'Organ właściwy w sprawie — wójt, burmistrz, prezydent miasta, marszałek województwa albo właściwy minister. Sprawdź właściwość organu dla swojej działalności.',
    deadline: 'Brak terminu w Prawie przedsiębiorców. Organ udziela informacji w zakresie swojej właściwości (art. 15). Termin i tryb odpowiedzi sprawdź w przepisach odrębnych.',
    risk: 'standard',
    attachments: [
      'Opis planowanej lub wykonywanej działalności',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Sformułuj pytania konkretnie — wskaż rodzaj działalności i etap, którego dotyczą.',
      'Ustal właściwy organ: gminę, marszałka województwa, wojewodę albo ministra.',
      'Opisz stan faktyczny wystarczająco, by organ mógł udzielić informacji bez dodatkowej korespondencji.',
      'Pamiętaj, że informacja z art. 15 nie jest interpretacją indywidualną i nie wiąże organu w indywidualnej sprawie.',
      'Gdy pytanie dotyczy daniny publicznej lub składek, rozważ odrębny wniosek z art. 34 Prawa przedsiębiorców.'
    ],
    heading: 'WNIOSEK O UDZIELENIE INFORMACJI',
    intro:
      'Na podstawie art. 15 Prawa przedsiębiorców wnoszę o udzielenie informacji o warunkach podejmowania, wykonywania lub zakończenia działalności gospodarczej wskazanej niżej.',
    sections: [
      { field: f('dzialalnosc', 'Działalność', 'Opisz działalność, której dotyczą pytania: przedmiot, miejsce i etap.'), heading: 'Działalność' },
      { field: f('pytania', 'Pytania', 'Wypisz pytania w punktach — każde powinno dotyczyć konkretnej czynności lub obowiązku.'), heading: 'Pytania' },
      { field: f('stanFaktyczny', 'Stan faktyczny', 'Opisz okoliczności, które są istotne dla odpowiedzi.'), heading: 'Stan faktyczny' },
      { field: f('formaOdpowiedzi', 'Forma odpowiedzi', 'Wybierz preferowaną formę.', 'select', ['pisemna', 'elektroniczna']) }
    ],
    requests: [
      'udzielenie informacji w zakresie wskazanym wyżej',
      'wskazanie podstawy prawnej i organu właściwego, jeżeli sprawa należy do innego organu'
    ],
    note: 'Informacja z art. 15 ma charakter ogólny. Nie zastępuje decyzji, zezwolenia ani interpretacji indywidualnej. ' + SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz5-pp-pouczenie-kara',
    category: 'Gospodarcze',
    title: 'Zawiadomienie o usunięciu naruszeń i wniosek o pouczenie zamiast kary',
    description:
      'Zawiadomienie organu o dobrowolnym usunięciu naruszeń w okresie 12 miesięcy od podjęcia działalności po raz pierwszy albo ponownie po co najmniej 36 miesiącach i wniosek o odstąpienie od kary oraz poprzestanie na pouczeniu (art. 21a ust. 5 Prawa przedsiębiorców).',
    sourceUrl: PP,
    sourceLabel: PP_LABEL,
    legalBasis: [pp('21a')],
    authority: 'Organ, który wszczął postępowanie mandatowe albo postępowanie w sprawie administracyjnej kary pieniężnej.',
    deadline:
      'Zawiadomienie złóż w okresie, o którym mowa w art. 21a ust. 1, jeszcze przed wezwaniem tego organu — wtedy organ odstępuje od nałożenia kary i poprzestaje na pouczeniu (art. 21a ust. 5 Prawa przedsiębiorców). Sprawdź wyjątki z art. 21a ust. 8.',
    risk: 'elevated',
    attachments: [
      'Dowody usunięcia naruszeń oraz ich skutków',
      'Kopia pisma organu wszczynającego postępowanie',
      'Dokument potwierdzający datę podjęcia działalności gospodarczej'
    ],
    checklist: [
      'Sprawdź, czy naruszenie nastąpiło w okresie 12 miesięcy od pierwszego podjęcia działalności albo ponownego podjęcia po co najmniej 36 miesiącach (art. 21a ust. 1).',
      'Usuń naruszenia i ich skutki, zanim organ wezwie Cię do ich usunięcia — to warunek pouczenia z art. 21a ust. 5.',
      'Zawiadom organ o usunięciu naruszeń i wskaż datę oraz sposób ich usunięcia.',
      'Sprawdź, czy nie zachodzi wyjątek z art. 21a ust. 8, np. naruszenie rażące, powtórzone albo niemożliwe do usunięcia.',
      'Zachowaj dowód złożenia zawiadomienia i komplet dokumentacji.'
    ],
    heading: 'ZAWIADOMIENIE O USUNIĘCIU NARUSZEŃ I WNIOSEK O POUCZENIE',
    intro:
      'Na podstawie art. 21a ust. 5 Prawa przedsiębiorców zawiadamiam o dobrowolnym usunięciu stwierdzonych naruszeń i ich skutków oraz wnoszę o odstąpienie od nałożenia kary i poprzestanie na pouczeniu.',
    sections: [
      { field: f('naruszenie', 'Stwierdzone naruszenie', 'Opisz naruszenie wskazane przez organ, z datą i numerem pisma.'), heading: 'Naruszenie' },
      { field: f('dataUsuniecia', 'Data usunięcia naruszenia', 'Dzień, w którym usunięto naruszenie i jego skutki.', 'date') },
      { field: f('sposobUsuniecia', 'Sposób usunięcia', 'Opisz czynności podjęte w celu usunięcia naruszenia i jego skutków.'), heading: 'Usunięcie naruszenia' },
      { field: f('okresDzialalnosci', 'Okres działalności', 'Wskaż datę podjęcia działalności i potwierdź, że mieści się w okresie z art. 21a ust. 1.', 'text') }
    ],
    requests: [
      'odstąpienie od nałożenia administracyjnej kary pieniężnej i poprzestanie na pouczeniu',
      'odstąpienie od wymierzenia kary grzywny w postępowaniu mandatowym'
    ],
    note: 'Tryb z art. 21a nie obejmuje m.in. naruszeń rażących, naruszeń popełnionych w przeszłości, naruszeń niemożliwych do usunięcia ani działania bez wymaganej koncesji, zezwolenia lub wpisu (art. 21a ust. 8). ' + LAWYER,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz5-pp-watpliwosci-korzysc',
    category: 'Gospodarcze',
    title: 'Wniosek o rozstrzygnięcie wątpliwości na korzyść przedsiębiorcy',
    description:
      'Pismo procesowe powołujące zasadę rozstrzygania niedających się usunąć wątpliwości na korzyść przedsiębiorcy — co do stanu faktycznego (art. 10 ust. 2) i treści normy prawnej (art. 11 ust. 1 Prawa przedsiębiorców).',
    sourceUrl: PP,
    sourceLabel: PP_LABEL,
    legalBasis: [pp('10'), pp('11')],
    authority: 'Organ prowadzący postępowanie, w którym ma zostać nałożony obowiązek albo ograniczone lub odebrane uprawnienie.',
    deadline:
      'Brak odrębnego terminu — pismo złóż w toku postępowania, przed rozstrzygnięciem. Sprawdź termin przewidziany w przepisach proceduralnych dla danego postępowania.',
    risk: 'elevated',
    attachments: [
      'Pisma organu wydane w postępowaniu',
      'Dowody potwierdzające stan faktyczny',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Wskaż, czy wątpliwość dotyczy stanu faktycznego (art. 10 ust. 2), czy treści normy prawnej (art. 11 ust. 1).',
      'Opisz, dlaczego wątpliwości nie da się usunąć na podstawie dostępnych dowodów lub tekstu przepisu.',
      'Sprawdź wyjątki z art. 10 ust. 3 i art. 11 ust. 2 — sporne interesy, wpływ na osoby trzecie, ważny interes publiczny.',
      'Nie używaj tego pisma do podważania faktów, które sam wcześniej przyznałeś.',
      'Złóż pismo przed wydaniem decyzji — po rozstrzygnięciu pozostaje odwołanie.'
    ],
    heading: 'WNIOSEK O ROZSTRZYGNIĘCIE WĄTPLIWOŚCI NA KORZYŚĆ PRZEDSIĘBIORCY',
    intro:
      'Na podstawie art. 10 ust. 2 i art. 11 ust. 1 Prawa przedsiębiorców wnoszę o rozstrzygnięcie niedających się usunąć wątpliwości na moją korzyść.',
    sections: [
      { field: f('postepowanie', 'Postępowanie', 'Wskaż organ, przedmiot i sygnaturę postępowania.'), heading: 'Postępowanie' },
      { field: f('watpliwoscFaktyczna', 'Wątpliwość faktyczna', 'Opisz fakty, które pozostają sporne lub nieudowodnione, i dlaczego nie da się ich usunąć.'), heading: 'Wątpliwości faktyczne' },
      { field: f('watpliwoscPrawna', 'Wątpliwość prawna', 'Wskaż przepis o niejasnej treści i przedstaw możliwe wykładnie.'), heading: 'Wątpliwości prawne' },
      { field: f('wyjatki', 'Brak przesłanek wyłączających', 'Wyjaśnij, dlaczego nie zachodzi wyjątek z art. 10 ust. 3 albo art. 11 ust. 2.'), heading: 'Przesłanki wyłączające' }
    ],
    requests: [
      'rozstrzygnięcie wątpliwości na korzyść przedsiębiorcy',
      'odstąpienie od nałożenia obowiązku albo ograniczenia lub odebrania uprawnienia'
    ],
    note: 'Zasada rozstrzygania wątpliwości na korzyść przedsiębiorcy nie ma charakteru absolutnego. Nie stosuje się jej m.in. przy spornych interesach podmiotów uczestniczących w postępowaniu. ' + LAWYER,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz5-pp-rezygnacja-zus',
    category: 'Gospodarcze',
    title: 'Oświadczenie o rezygnacji ze zwolnienia z obowiązkowych ubezpieczeń społecznych',
    description:
      'Oświadczenie przedsiębiorcy o rezygnacji ze zwolnienia z obowiązkowych ubezpieczeń społecznych na pierwsze sześć miesięcy działalności (art. 18 ust. 2 Prawa przedsiębiorców). Rezygnacja następuje przez zgłoszenie do ubezpieczeń społecznych.',
    sourceUrl: PP,
    sourceLabel: PP_LABEL,
    legalBasis: [pp('18')],
    authority: 'Zakład Ubezpieczeń Społecznych — oddział właściwy ze względu na miejsce prowadzenia działalności.',
    deadline:
      'Brak terminu w Prawie przedsiębiorców — rezygnacja następuje przez dokonanie zgłoszenia do ubezpieczeń społecznych (art. 18 ust. 2). Sprawdź zasady zgłoszenia i skutki w przepisach o systemie ubezpieczeń społecznych.',
    risk: 'standard',
    attachments: [
      'Formularz zgłoszenia do ubezpieczeń społecznych',
      'Zaświadczenie o wpisie do CEIDG',
      'Potwierdzenie daty podjęcia działalności gospodarczej'
    ],
    checklist: [
      'Sprawdź, czy przysługuje Ci zwolnienie z art. 18 ust. 1 — pierwsze podjęcie działalności albo ponowne po co najmniej 60 miesiącach.',
      'Upewnij się, że nie wykonujesz działalności na rzecz byłego pracodawcy w zakresie czynności ze stosunku pracy z bieżącego lub poprzedniego roku.',
      'Pamiętaj, że rezygnacja następuje przez zgłoszenie do ubezpieczeń społecznych, a nie przez samo oświadczenie woli.',
      'Wskaż datę, od której mają obowiązywać ubezpieczenia, i sprawdź, czy jest zgodna z przepisami o ubezpieczeniach.',
      'Zachowaj potwierdzenie zgłoszenia i sprawdź dane w systemie ZUS.'
    ],
    heading: 'OŚWIADCZENIE O REZYGNACJI ZE ZWOLNIENIA Z UBEZPIECZEŃ SPOŁECZNYCH',
    intro:
      'Na podstawie art. 18 ust. 2 Prawa przedsiębiorców oświadczam, że rezygnuję ze zwolnienia z obowiązkowych ubezpieczeń społecznych i dokonuję zgłoszenia do tych ubezpieczeń.',
    sections: [
      { field: f('dzialalnosc', 'Działalność', 'Firma, NIP i adres wykonywania działalności.'), heading: 'Przedsiębiorca' },
      { field: f('dataPodjecia', 'Data podjęcia działalności', 'Dzień rozpoczęcia działalności wpisany do CEIDG.', 'date') },
      { field: f('podstawaZwolnienia', 'Podstawa zwolnienia', 'Wskaż, dlaczego objęło Cię zwolnienie z art. 18 ust. 1.', 'select', ['pierwsze podjęcie działalności', 'ponowne podjęcie po co najmniej 60 miesiącach']) },
      { field: f('dataRezygnacji', 'Data rezygnacji', 'Dzień, od którego chcesz podlegać ubezpieczeniom.', 'date') }
    ],
    requests: [
      'przyjęcie zgłoszenia do obowiązkowych ubezpieczeń społecznych',
      'objęcie ubezpieczeniami od dnia wskazanego wyżej'
    ],
    note: 'Zwolnienie nie przysługuje m.in. osobom spełniającym warunki z art. 5a ustawy o ubezpieczeniu społecznym rolników (art. 18 ust. 3 Prawa przedsiębiorców). Sprawdź skutki rezygnacji przed złożeniem zgłoszenia.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz5-pp-zaklocenie-kontroli',
    category: 'Gospodarcze',
    title: 'Pismo o istotnym zakłóceniu działalności przez czynności kontrolne',
    description:
      'Pismo przedsiębiorcy wskazujące, że czynności kontrolne istotnie zakłócają działalność gospodarczą; w takim przypadku organ musi uzasadnić w protokole konieczność ich podjęcia (art. 52 Prawa przedsiębiorców).',
    sourceUrl: PP,
    sourceLabel: PP_LABEL,
    legalBasis: [pp('52')],
    authority: 'Organ kontroli wykonujący czynności — pismo składasz kontrolującemu i do akt kontroli.',
    deadline:
      'Brak terminu — pismo złóż, gdy czynności kontrolne zakłócają działalność. Jeżeli przedsiębiorca wskaże na piśmie, że wykonywane czynności zakłócają w sposób istotny działalność gospodarczą przedsiębiorcy, konieczność podjęcia takich czynności uzasadnia się w protokole kontroli (art. 52 Prawa przedsiębiorców). Sprawdź aktualny przepis.',
    risk: 'standard',
    attachments: [
      'Kopia upoważnienia do przeprowadzenia kontroli',
      'Harmonogram działalności pokazujący planowane czynności',
      'Kopia protokołu kontroli albo notatki z przebiegu czynności'
    ],
    checklist: [
      'Wskaż konkretne czynności kontrolne, które zakłócają działalność, i podaj daty oraz godziny.',
      'Opisz skutek zakłócenia — np. wstrzymanie realizacji zamówień, brak dostępu do systemów, nieobecność pracowników.',
      'Złóż pismo na piśmie, bo tylko taki tryb przewiduje art. 52 Prawa przedsiębiorców.',
      'Nie odmawiaj udziału w kontroli — pismo nie wstrzymuje czynności kontrolnych.',
      'Jeżeli doszło do naruszenia art. 48–51, 54, 55, 55a lub 58, rozważ odrębny sprzeciw z art. 59 Prawa przedsiębiorców.'
    ],
    heading: 'PISMO O ISTOTNYM ZAKŁÓCENIU DZIAŁALNOŚCI PRZEZ CZYNNOŚCI KONTROLNE',
    intro:
      'Na podstawie art. 52 Prawa przedsiębiorców wskazuję na piśmie, że wykonywane czynności kontrolne zakłócają w sposób istotny moją działalność gospodarczą, i wnoszę o ograniczenie ich do niezbędnych.',
    sections: [
      { field: f('kontrola', 'Kontrola', 'Organ, numer i data upoważnienia oraz data wszczęcia kontroli.'), heading: 'Kontrola' },
      { field: f('zaklocenie', 'Zakłócenie działalności', 'Opisz, które czynności i w jaki sposób zakłócają działalność.'), heading: 'Zakłócenie' },
      { field: f('skutki', 'Skutki zakłócenia', 'Opisz skutki dla bieżącej działalności, np. przerwy w realizacji zamówień.'), heading: 'Skutki' },
      { field: f('wniosekOrganizacyjny', 'Propozycja organizacyjna', 'Zaproponuj terminy lub sposób przeprowadzenia czynności, który ograniczy zakłócenie.', 'text') }
    ],
    requests: [
      'ograniczenie czynności kontrolnych do niezbędnych',
      'uzasadnienie w protokole kontroli konieczności podjęcia czynności zakłócających działalność',
      'uwzględnienie propozycji organizacyjnej wskazanej wyżej'
    ],
    note: 'Pismo nie wstrzymuje kontroli i nie zastępuje sprzeciwu z art. 59 Prawa przedsiębiorców. ' + SEND,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  })
];
