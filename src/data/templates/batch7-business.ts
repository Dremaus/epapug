import type { LetterTemplate, TemplateField } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 7 (sesja 7, 2026-12-05): sprawy gospodarcze — Kodeks spółek handlowych
 * i Prawo przedsiębiorców.
 *
 * Zasady partii:
 * - każda podstawa prawna wskazuje akt i artykuł obecny w public/corpus/acts;
 * - terminy są przepisane z treści artykułów, a nie z pamięci;
 * - opłat i kwot w złotych nie podajemy — ustawy o kosztach sądowych nie ma w korpusie;
 * - treść nie zastępuje urzędowego formularza ani porady prawnej.
 *
 * Świadomie pominięto instrumenty już obecne w business.ts, batch4.ts,
 * batch5-business.ts i batch6-business.ts: uchylenie i nieważność uchwały
 * wspólników, rozwiązanie sp. z o.o., wyłączenie wspólnika, zwołanie
 * zgromadzenia, prawo kontroli wspólnika, rejestrację i zmianę danych w KRS,
 * podwyższenie kapitału, likwidację, podział zysku, pokrycie straty, umorzenie
 * udziałów, dywidendę, CEIDG, koncesje, rejestr działalności regulowanej,
 * informację z art. 15, pouczenie z art. 21a, rezygnację z ZUS oraz kontrolę
 * (sprzeciw, zakłócenie, miejsce kontroli, odpowiedź na wystąpienie, termin).
 *
 * Odrzucono jako duplikaty instrumentu: uchylenie i nieważność uchwały walnego
 * zgromadzenia S.A. (odpowiedniki wzorów dla sp. z o.o.), rozwiązanie spółki
 * jawnej (odpowiednik rozwiązania sp. z o.o.), rejestrację spółki jawnej
 * (odpowiednik rejestracji sp. z o.o.), żądanie zwołania walnego zgromadzenia
 * (odpowiednik żądania zwołania zgromadzenia wspólników) oraz potwierdzenie
 * przyjęcia wniosku z art. 32 Prawa przedsiębiorców (zbieżne z wzorem KPA
 * o potwierdzeniu wniesienia podania).
 */

const BATCH = '2026-12-05-s7';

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

export const BATCH7_BUSINESS: LetterTemplate[] = [
  // ——— Kodeks spółek handlowych ———
  buildTemplate({
    id: 'biz7-ksh-pozew-299-czlonek-zarzadu',
    category: 'Gospodarcze',
    title: 'Pozew wierzyciela przeciwko członkowi zarządu sp. z o.o. o zapłatę zobowiązań spółki',
    description:
      'Pozew wierzyciela przeciwko członkowi zarządu spółki z o.o., gdy egzekucja przeciwko spółce okazała się bezskuteczna (art. 299 § 1 KSH). Członek zarządu może uwolnić się od odpowiedzialności w przypadkach z art. 299 § 2 KSH. Art. 300 KSH nie wyłącza roszczeń odszkodowawczych na zasadach ogólnych.',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('299'), ksh('300')],
    authority:
      'Sąd właściwy do rozpoznania sprawy — właściwość rzeczową i miejscową sprawdź w aktualnym KPC. Powodem jest wierzyciel spółki, a pozwanym członek zarządu, przeciwko któremu kierowane jest roszczenie.',
    deadline:
      'Brak terminu w KSH na wytoczenie powództwa. Warunkiem jest bezskuteczność egzekucji przeciwko spółce (art. 299 § 1 KSH). Termin przedawnienia roszczenia sprawdź w przepisach odrębnych — KSH go nie określa.',
    risk: 'elevated',
    attachments: [
      'Tytuł egzekucyjny przeciwko spółce',
      'Postanowienie komornika o bezskuteczności egzekucji wraz z sygnaturą sprawy',
      'Odpis z KRS spółki',
      'Dokumenty potwierdzające zobowiązanie i jego wymagalność',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wykaż bezskuteczność egzekucji przeciwko spółce — dołącz postanowienie komornika i wskaż sygnaturę sprawy egzekucyjnej (art. 299 § 1 KSH).',
      'Ustal, kto był członkiem zarządu w okresie powstania zobowiązania oraz w okresie, w którym powinien zostać zgłoszony wniosek o ogłoszenie upadłości.',
      'Przygotuj się na zarzuty z art. 299 § 2 KSH — pozwany może wykazywać, że wniosek o upadłość zgłoszono w czasie właściwym, że nie zgłoszono go bez jego winy albo że wierzyciel nie poniósł szkody.',
      'Sprawdź, czy nie zachodzi wyłączenie z art. 299 § 4 KSH dotyczące egzekucji przez zarząd przymusowy albo sprzedaż przedsiębiorstwa.',
      'Pamiętaj, że art. 300 KSH nie pozbawia Cię roszczeń odszkodowawczych na zasadach ogólnych — rozważ, czy nie są korzystniejsze.',
      LAWYER
    ],
    heading: 'POZEW O ZAPŁATĘ ZOBOWIĄZAŃ SPÓŁKI',
    intro:
      'Na podstawie art. 299 § 1 Kodeksu spółek handlowych wnoszę pozew o zasądzenie od pozwanego członka zarządu zapłaty zobowiązania spółki, którego egzekucja przeciwko spółce okazała się bezskuteczna.',
    sections: [
      { field: f('spolka', 'Spółka', 'Pełna nazwa, siedziba, adres i numer KRS spółki, przeciwko której egzekucja okazała się bezskuteczna.'), heading: 'Spółka' },
      { field: f('zobowiazanie', 'Zobowiązanie', 'Wskaż tytuł, datę, strony i podstawę zobowiązania oraz kiedy stało się wymagalne.'), heading: 'Zobowiązanie' },
      { field: f('bezskutecznosc', 'Bezskuteczność egzekucji', 'Podaj organ egzekucyjny, sygnaturę sprawy i datę postanowienia o bezskuteczności egzekucji.'), heading: 'Bezskuteczność egzekucji' },
      { field: f('pozwany', 'Pozwany członek zarządu', 'Imię i nazwisko, adres oraz okres pełnienia funkcji w zarządzie, istotny dla zakresu odpowiedzialności.'), heading: 'Pozwany' },
      { field: f('uzasadnienie', 'Uzasadnienie odpowiedzialności', 'Wyjaśnij, dlaczego pozwany odpowiada solidarnie, i odnieś się do okoliczności z art. 299 § 2 KSH.'), heading: 'Uzasadnienie' }
    ],
    requests: [
      'zasądzenie od pozwanego solidarnie z pozostałymi członkami zarządu zapłaty zobowiązania wskazanego wyżej',
      'zasądzenie odsetek ustawowych za opóźnienie od dnia następującego po dniu, w którym zobowiązanie stało się wymagalne',
      'zasądzenie od pozwanego kosztów postępowania według norm przepisanych'
    ],
    note: 'Odpowiedzialność z art. 299 § 1 KSH nie jest automatyczna — wymaga wykazania bezskuteczności egzekucji przeciwko spółce. Zakres i przesłanki egzoneracyjne sprawdź w aktualnym orzecznictwie. ' + LAWYER,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz7-ksh-pozew-295-szkoda-spolki',
    category: 'Gospodarcze',
    title: 'Pozew wspólnika o naprawienie szkody wyrządzonej spółce (actio pro socio)',
    description:
      'Pozew wspólnika o naprawienie szkody wyrządzonej spółce, gdy spółka nie wytoczyła powództwa w terminie roku od ujawnienia czynu wyrządzającego szkodę (art. 295 § 1 KSH). Podstawę odpowiedzialności pozwanego określa art. 293 § 1 KSH.',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('293'), ksh('295')],
    authority:
      'Sąd właściwy do rozpoznania sprawy — właściwość rzeczową i miejscową sprawdź w aktualnym KPC. Powodem jest wspólnik, a pozwanym członek zarządu, rady nadzorczej, komisji rewizyjnej albo likwidator.',
    deadline:
      'Powództwo można wnieść, jeżeli spółka nie wytoczyła powództwa o naprawienie szkody w terminie roku od dnia ujawnienia czynu wyrządzającego szkodę (art. 295 § 1 KSH). Sprawdź, czy spółka nie wytoczyła już powództwa i kiedy ujawniono czyn.',
    risk: 'elevated',
    attachments: [
      'Odpis z KRS spółki',
      'Dokument potwierdzający status wspólnika, np. lista wspólników albo odpis z KRS',
      'Dowody czynu wyrządzającego szkodę i jej wysokości',
      'Dowód bezczynności spółki, np. wezwanie do wytoczenia powództwa',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wykaż, że jesteś wspólnikiem i że spółka nie wytoczyła powództwa w terminie roku od ujawnienia czynu (art. 295 § 1 KSH).',
      'Wskaż czyn wyrządzający szkodę i wykaż jego sprzeczność z prawem lub umową spółki (art. 293 § 1 KSH).',
      'Opisz szkodę wyrządzoną spółce — nie własną szkodę wspólnika.',
      'Pamiętaj, że pozwany może żądać kaucji na zabezpieczenie grożącej mu szkody (art. 295 § 2 KSH); jej niezłożenie w terminie prowadzi do odrzucenia pozwu.',
      'Przygotuj się na zarzut, że powództwo jest nieuzasadnione i wniesione w złej wierze lub z rażącym niedbalstwem — wtedy odpowiadasz za szkodę pozwanego (art. 295 § 4 KSH).',
      LAWYER
    ],
    heading: 'POZEW O NAPRAWIENIE SZKODY WYRZĄDZONEJ SPÓŁCE',
    intro:
      'Na podstawie art. 295 § 1 w związku z art. 293 § 1 Kodeksu spółek handlowych wnoszę pozew o naprawienie szkody wyrządzonej spółce wskazanej niżej, wobec bezczynności spółki w terminie roku od ujawnienia czynu.',
    sections: [
      { field: f('spolka', 'Spółka', 'Pełna nazwa, siedziba, adres i numer KRS spółki, której szkoda dotyczy.'), heading: 'Spółka' },
      { field: f('pozwany', 'Pozwany', 'Imię i nazwisko, adres oraz funkcja, którą pozwany pełnił w spółce.'), heading: 'Pozwany' },
      { field: f('legitymacja', 'Legitymacja wspólnika', 'Wskaż, od kiedy jesteś wspólnikiem i jaka część kapitału zakładowego Ci przysługuje.'), heading: 'Legitymacja' },
      { field: f('czynSzkodowy', 'Czyn szkodowy i szkoda', 'Opisz działanie lub zaniechanie pozwanego, datę ujawnienia czynu oraz szkodę wyrządzoną spółce.'), heading: 'Czyn szkodowy' },
      { field: f('bezczynnosc', 'Bezczynność spółki', 'Wskaż, że spółka nie wytoczyła powództwa w terminie roku, i opisz podejmowane wezwania.'), heading: 'Bezczynność spółki' }
    ],
    requests: [
      'zasądzenie od pozwanego na rzecz spółki naprawienia szkody wskazanej wyżej',
      'zasądzenie od pozwanego na rzecz spółki odsetek ustawowych za opóźnienie od dnia następującego po dniu wymagalności szkody',
      'zasądzenie od pozwanego kosztów postępowania według norm przepisanych'
    ],
    note: 'Świadczenie zasądzone w tym powództwie przypada spółce, a nie wspólnikowi. Pozwany może żądać kaucji (art. 295 § 2 KSH), a powód, który działał w złej wierze lub dopuścił się rażącego niedbalstwa, odpowiada za szkodę pozwanego (art. 295 § 4 KSH). ' + LAWYER,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz7-ksh-wniosek-429-informacje',
    category: 'Gospodarcze',
    title: 'Wniosek akcjonariusza spółki akcyjnej do sądu rejestrowego o zobowiązanie zarządu do udzielenia informacji',
    description:
      'Wniosek akcjonariusza, któremu odmówiono udzielenia informacji podczas walnego zgromadzenia i który zgłosił sprzeciw do protokołu, o zobowiązanie zarządu do udzielenia informacji (art. 429 § 1 KSH). Przesłanki żądania informacji określa art. 428 KSH.',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('428'), ksh('429')],
    authority: 'Sąd rejestrowy właściwy ze względu na siedzibę spółki.',
    deadline:
      'Wniosek należy złożyć w terminie tygodnia od zakończenia walnego zgromadzenia, na którym odmówiono udzielenia informacji (art. 429 § 2 KSH). Termin jest zawity — sprawdź datę zakończenia zgromadzenia i zachowaj dowód złożenia wniosku.',
    risk: 'elevated',
    attachments: [
      'Odpis protokołu walnego zgromadzenia ze zgłoszonym sprzeciwem',
      'Treść żądania informacji zgłoszonego podczas obrad',
      'Odpowiedź zarządu albo dowód odmowy udzielenia informacji',
      'Odpis z KRS spółki',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Wykaż, że żądałeś informacji podczas obrad walnego zgromadzenia i że dotyczyła sprawy objętej porządkiem obrad (art. 428 § 1 KSH).',
      'Wykaż odmowę udzielenia informacji oraz zgłoszenie sprzeciwu do protokołu (art. 429 § 1 KSH).',
      'Złóż wniosek w terminie tygodnia od zakończenia walnego zgromadzenia (art. 429 § 2 KSH).',
      'Wskaż precyzyjnie, jakich informacji lub dokumentów ma dotyczyć zobowiązanie zarządu.',
      'Sprawdź, czy zarząd nie udzielił informacji na piśmie w terminie dwóch tygodni od zgłoszenia żądania (art. 428 § 5 KSH) — to może zmienić ocenę zasadności wniosku.'
    ],
    heading: 'WNIOSEK O ZOBOWIĄZANIE ZARZĄDU DO UDZIELENIA INFORMACJI',
    intro:
      'Na podstawie art. 429 § 1 Kodeksu spółek handlowych wnoszę o zobowiązanie zarządu spółki wskazanej niżej do udzielenia informacji, których odmówiono podczas walnego zgromadzenia.',
    sections: [
      { field: f('spolka', 'Spółka', 'Pełna nazwa, siedziba, adres i numer KRS spółki.'), heading: 'Spółka' },
      { field: f('walneZgromadzenie', 'Walne zgromadzenie', 'Data zgromadzenia, porządek obrad i godzina zakończenia — od niej biegnie termin tygodnia.'), heading: 'Walne zgromadzenie' },
      { field: f('zadanie', 'Żądanie informacji', 'Wskaż, jakich informacji dotyczyło żądanie i dlaczego były istotne dla oceny sprawy z porządku obrad.'), heading: 'Żądanie informacji' },
      { field: f('odmowa', 'Odmowa udzielenia informacji', 'Opisz treść odmowy i jej uzasadnienie podane przez zarząd.'), heading: 'Odmowa' },
      { field: f('sprzeciw', 'Sprzeciw do protokołu', 'Wskaż, kiedy i w jakiej formie zgłosiłeś sprzeciw do protokołu.'), heading: 'Sprzeciw' }
    ],
    requests: [
      'zobowiązanie zarządu do udzielenia informacji wskazanych wyżej',
      'zobowiązanie spółki do ogłoszenia informacji udzielonych innemu akcjonariuszowi poza walnym zgromadzeniem, jeżeli wniosek dotyczy tej sytuacji (art. 429 § 2 KSH)'
    ],
    note: 'Wniosek dotyczy informacji, których odmówiono podczas obrad, a nie każdej informacji o spółce. Bez sprzeciwu do protokołu i zachowania terminu tygodnia wniosek nie ma podstawy ustawowej. ' + LAWYER,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz7-ksh-wypowiedzenie-umowy-spolki-jawnej',
    category: 'Gospodarcze',
    title: 'Oświadczenie wspólnika o wypowiedzeniu umowy spółki jawnej',
    description:
      'Pisemne oświadczenie wspólnika o wypowiedzeniu umowy spółki jawnej zawartej na czas nieoznaczony (art. 61 § 1 i § 3 KSH). Wypowiedzenie jest przyczyną rozwiązania spółki (art. 58 § 1 pkt 5 KSH) i otwiera likwidację (art. 67 § 1 KSH).',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('58'), ksh('61'), ksh('67')],
    authority:
      'Pozostali wspólnicy albo wspólnik uprawniony do reprezentowania spółki — oświadczenie składa się im, a nie sądowi (art. 61 § 3 KSH).',
    deadline:
      'Wypowiedzenia można dokonać na sześć miesięcy przed końcem roku obrotowego (art. 61 § 1 KSH). Oświadczenie musi być pisemne i złożone pozostałym wspólnikom albo wspólnikowi uprawnionemu do reprezentowania spółki (art. 61 § 3 KSH). Sprawdź umowę spółki i datę końca roku obrotowego.',
    risk: 'standard',
    attachments: [
      'Umowa spółki jawnej',
      'Odpis z KRS spółki',
      'Dowód doręczenia oświadczenia pozostałym wspólnikom albo wspólnikowi uprawnionemu do reprezentowania spółki'
    ],
    checklist: [
      'Sprawdź, czy umowa spółki została zawarta na czas nieoznaczony; spółkę zawartą na czas życia wspólnika uważa się za zawartą na czas nieoznaczony (art. 61 § 2 KSH).',
      'Ustal koniec roku obrotowego i złóż oświadczenie co najmniej sześć miesięcy wcześniej (art. 61 § 1 KSH).',
      'Złóż oświadczenie na piśmie pozostałym wspólnikom albo wspólnikowi uprawnionemu do reprezentowania spółki (art. 61 § 3 KSH).',
      'Sprawdź, czy umowa spółki nie przewiduje odmiennych zasad wypowiedzenia — ocena ich skuteczności wymaga analizy prawnej.',
      'Przygotuj się na likwidację: wypowiedzenie jest przyczyną rozwiązania spółki (art. 58 § 1 pkt 5 KSH) i otwiera likwidację (art. 67 § 1 KSH), chyba że wspólnicy uzgodnią inny sposób zakończenia działalności.'
    ],
    heading: 'OŚWIADCZENIE O WYPOWIEDZENIU UMOWY SPÓŁKI JAWNEJ',
    intro:
      'Na podstawie art. 61 § 1 i § 3 Kodeksu spółek handlowych wypowiadam umowę spółki jawnej wskazanej niżej, zawartą na czas nieoznaczony.',
    sections: [
      { field: f('spolka', 'Spółka', 'Pełna nazwa, siedziba, adres i numer KRS spółki jawnej.'), heading: 'Spółka' },
      { field: f('adresaci', 'Adresaci oświadczenia', 'Imiona i nazwiska oraz adresy pozostałych wspólników albo wspólnika uprawnionego do reprezentowania spółki.'), heading: 'Adresaci' },
      { field: f('rokObrotowy', 'Rok obrotowy', 'Wskaż dzień końca roku obrotowego przyjęty w spółce.', 'text') },
      { field: f('terminWypowiedzenia', 'Data złożenia oświadczenia', 'Dzień złożenia oświadczenia; sprawdź, czy przypada co najmniej sześć miesięcy przed końcem roku obrotowego.', 'date') },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Możesz podać przyczynę wypowiedzenia albo wpisać „bez podawania przyczyny”.'), heading: 'Uzasadnienie' }
    ],
    requests: [],
    note: 'Wypowiedzenie dotyczy umowy spółki jawnej, a nie udziału w spółce kapitałowej. Skutkiem jest rozwiązanie spółki i likwidacja, chyba że wspólnicy uzgodnią inny sposób zakończenia działalności (art. 58 § 1 pkt 5 i art. 67 § 1 KSH). ' + SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz7-ksh-doplaty-wezwanie',
    category: 'Gospodarcze',
    title: 'Wezwanie wspólnika do wniesienia dopłat w sp. z o.o.',
    description:
      'Wezwanie wspólnika do wniesienia dopłaty nałożonej uchwałą wspólników, jeżeli umowa spółki zobowiązuje wspólników do dopłat w granicach liczbowo oznaczonej wysokości (art. 177 i art. 178 KSH). Od upływu terminu należą się odsetki ustawowe za opóźnienie (art. 178 § 2 KSH).',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('177'), ksh('178'), ksh('179')],
    authority: 'Spółka — wezwanie kieruje zarząd w imieniu spółki do wspólnika objętego uchwałą o dopłatach.',
    deadline:
      'Brak terminu w KSH na skierowanie wezwania; termin wniesienia dopłaty określa uchwała wspólników (art. 178 § 1 KSH). Od upływu tego terminu wspólnikowi należą się odsetki ustawowe za opóźnienie (art. 178 § 2 KSH). Sprawdź uchwałę i umowę spółki.',
    risk: 'standard',
    attachments: [
      'Umowa spółki z postanowieniem o dopłatach',
      'Uchwała wspólników o wysokości i terminach dopłat',
      'Wyliczenie dopłaty przypadającej na wspólnika',
      'Dowód doręczenia wezwania'
    ],
    checklist: [
      'Sprawdź, czy umowa spółki przewiduje dopłaty i w jakich granicach (art. 177 § 1 KSH).',
      'Wskaż uchwałę określającą wysokość i terminy dopłat (art. 178 § 1 KSH).',
      'Pamiętaj, że dopłaty nakłada się i uiszcza równomiernie w stosunku do udziałów (art. 177 § 2 KSH), chyba że umowa spółki stanowi inaczej (art. 178 § 1 KSH).',
      'Nalicz odsetki ustawowe za opóźnienie od dnia następującego po upływie terminu z uchwały (art. 178 § 2 KSH).',
      'Sprawdź, czy dopłaty nie są przeznaczone na pokrycie straty — od tego zależy możliwość ich późniejszego zwrotu (art. 179 § 1 KSH).'
    ],
    heading: 'WEZWANIE DO WNIESIENIA DOPŁAT',
    intro:
      'Na podstawie art. 177 § 1 i art. 178 § 1 Kodeksu spółek handlowych wzywam do wniesienia dopłaty nałożonej uchwałą wspólników spółki wskazanej niżej.',
    sections: [
      { field: f('spolka', 'Spółka', 'Pełna nazwa, siedziba, adres i numer KRS spółki.'), heading: 'Spółka' },
      { field: f('wspolnik', 'Wspólnik', 'Imię i nazwisko oraz adres wspólnika objętego uchwałą o dopłatach.'), heading: 'Adresat' },
      { field: f('uchwala', 'Uchwała o dopłatach', 'Data i numer uchwały; wskaż, że określa wysokość i terminy dopłat.'), heading: 'Uchwała' },
      { field: f('wysokoscDoplaty', 'Wysokość dopłaty', 'Wskaż kwotę dopłaty przypadającą na wspólnika i sposób jej wyliczenia.'), heading: 'Dopłata' },
      { field: f('terminZaplaty', 'Termin zapłaty', 'Konkretna data albo liczba dni od doręczenia wezwania; wskaż rachunek spółki.', 'text') }
    ],
    requests: [
      'zapłatę dopłaty wskazanej wyżej',
      'zapłatę odsetek ustawowych za opóźnienie od dnia następującego po upływie terminu wskazanego w uchwale',
      'naprawienie szkody wynikłej ze zwłoki, jeżeli została wykazana (art. 178 § 2 KSH)'
    ],
    note: 'Dopłaty nie są wkładem na pokrycie udziałów i nie zwiększają kapitału zakładowego. Zwrot dopłat jest możliwy tylko w granicach art. 179 KSH. ' + SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),

  // ——— Prawo przedsiębiorców ———
  buildTemplate({
    id: 'biz7-pp-odszkodowanie-kontrola',
    category: 'Gospodarcze',
    title: 'Wezwanie do zapłaty odszkodowania za szkodę wyrządzoną czynnościami kontrolnymi',
    description:
      'Wezwanie przedsiębiorcy do zapłaty odszkodowania za szkodę poniesioną na skutek czynności kontrolnych wykonanych z naruszeniem prawa (art. 46 ust. 1 Prawa przedsiębiorców). Dochodzenie następuje na zasadach i w trybie przepisów odrębnych (art. 46 ust. 2), a dowody z wadliwej kontroli mogą nie stanowić dowodu (art. 46 ust. 3).',
    sourceUrl: PP,
    sourceLabel: PP_LABEL,
    legalBasis: [pp('46')],
    authority: 'Organ kontroli, którego czynności wyrządziły szkodę — wezwanie kieruje się do tego organu; roszczenie dochodzi się następnie na zasadach ogólnych.',
    deadline:
      'Brak terminu w Prawie przedsiębiorców na zgłoszenie roszczenia. Termin przedawnienia i tryb dochodzenia określają przepisy odrębne (art. 46 ust. 2 Prawa przedsiębiorców) — sprawdź je przed wniesieniem pozwu.',
    risk: 'elevated',
    attachments: [
      'Upoważnienie do przeprowadzenia kontroli',
      'Protokół kontroli albo notatka z przebiegu czynności',
      'Dowody naruszenia przepisów przez organ kontroli',
      'Dokumenty potwierdzające szkodę i jej wysokość',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Wskaż konkretne czynności kontrolne wykonane z naruszeniem prawa i przepis, który został naruszony.',
      'Wykaż związek przyczynowy między naruszeniem a poniesioną szkodą.',
      'Opisz szkodę i przedstaw dokumenty ją potwierdzające — bez dowodów wezwanie pozostanie bez skutku.',
      'Pamiętaj, że dochodzenie roszczenia następuje na zasadach ogólnych (art. 46 ust. 2 Prawa przedsiębiorców); to wezwanie nie zastępuje pozwu.',
      'Rozważ powołanie art. 46 ust. 3 Prawa przedsiębiorców, jeżeli dowody z kontroli zostały uzyskane z naruszeniem prawa mającym istotny wpływ na wynik.'
    ],
    heading: 'WEZWANIE DO ZAPŁATY ODSZKODOWANIA ZA SZKODĘ WYRZĄDZONĄ KONTROLĄ',
    intro:
      'Na podstawie art. 46 ust. 1 Prawa przedsiębiorców wzywam do zapłaty odszkodowania za szkodę, którą poniosłem na skutek czynności kontrolnych wykonanych z naruszeniem przepisów prawa.',
    sections: [
      { field: f('kontrola', 'Kontrola', 'Organ kontroli, numer i data upoważnienia oraz zakres i okres czynności kontrolnych.'), heading: 'Kontrola' },
      { field: f('naruszenie', 'Naruszenie prawa', 'Wskaż czynności wykonane z naruszeniem przepisów i przepis, który został naruszony.'), heading: 'Naruszenie' },
      { field: f('szkoda', 'Szkoda', 'Opisz szkodę i wskaż dokumenty potwierdzające jej powstanie i wysokość.'), heading: 'Szkoda' },
      { field: f('zwiazek', 'Związek przyczynowy', 'Wyjaśnij, w jaki sposób naruszenie doprowadziło do powstania szkody.'), heading: 'Związek przyczynowy' },
      { field: f('zadanie', 'Żądanie', 'Wskaż wysokość żądanego odszkodowania i termin zapłaty.'), heading: 'Żądanie' }
    ],
    requests: [
      'zapłatę odszkodowania za szkodę wskazaną wyżej',
      'zapłatę odsetek ustawowych za opóźnienie od dnia następującego po upływie terminu wskazanego w wezwaniu'
    ],
    note: 'Odszkodowanie z art. 46 ust. 1 Prawa przedsiębiorców wymaga wykazania szkody i naruszenia prawa. Wezwanie jest przedsądowym wezwaniem do zapłaty, a nie pozwem. ' + LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz7-pp-rownoczesna-kontrola',
    category: 'Gospodarcze',
    title: 'Wniosek o odstąpienie od czynności kontrolnych z uwagi na kontrolę innego organu',
    description:
      'Wniosek przedsiębiorcy o odstąpienie od podjęcia czynności kontrolnych, jeżeli jego działalność jest już objęta kontrolą innego organu (art. 54 ust. 5 Prawa przedsiębiorców). Organ odstępuje od czynności i może ustalić z przedsiębiorcą inny termin kontroli.',
    sourceUrl: PP,
    sourceLabel: PP_LABEL,
    legalBasis: [pp('54')],
    authority: 'Organ kontroli, który zamierza podjąć czynności kontrolne.',
    deadline:
      'Brak terminu w Prawie przedsiębiorców — złóż wniosek przed podjęciem czynności przez drugi organ. Sprawdź, czy kontrola innego organu jest w toku i czy nie zachodzi wyjątek z art. 54 ust. 1 Prawa przedsiębiorców.',
    risk: 'standard',
    attachments: [
      'Upoważnienie albo zawiadomienie o kontroli prowadzonej przez inny organ',
      'Dowód, że kontrola innego organu jest w toku',
      'Zawiadomienie o zamiarze wszczęcia nowej kontroli',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Wskaż organ i kontrolę, która jest już prowadzona, oraz jej zakres przedmiotowy i okres.',
      'Wykaż, że nowa kontrola dotyczy tej samej działalności, zakładu lub wyodrębnionej części przedsiębiorstwa (art. 54 ust. 1 i 2 Prawa przedsiębiorców).',
      'Sprawdź wyjątki z art. 54 ust. 1, w których równoczesne kontrole są dopuszczalne — m.in. zgoda przedsiębiorcy, zagrożenie życia lub zdrowia, przepisy unijne.',
      'Wskaż proponowany nowy termin kontroli; jego ustalenie jest fakultatywne (art. 54 ust. 5 Prawa przedsiębiorców).',
      'Pamiętaj, że art. 54 ust. 5 nie jest wymieniony w art. 59 jako podstawa sprzeciwu — to odrębny wniosek organizacyjny, a nie sprzeciw.'
    ],
    heading: 'WNIOSEK O ODSTĄPIENIE OD CZYNNOŚCI KONTROLNYCH',
    intro:
      'Na podstawie art. 54 ust. 5 Prawa przedsiębiorców wnoszę o odstąpienie od podjęcia czynności kontrolnych, ponieważ moja działalność gospodarcza jest już objęta kontrolą innego organu.',
    sections: [
      { field: f('kontrolaNowa', 'Nowa kontrola', 'Organ, numer i data upoważnienia oraz zakres zamierzonych czynności.'), heading: 'Nowa kontrola' },
      { field: f('kontrolaTrwajaca', 'Kontrola trwająca', 'Organ, sygnatura, zakres i okres kontroli, która jest już prowadzona.'), heading: 'Kontrola trwająca' },
      { field: f('zakres', 'Tożsamość zakresu', 'Wyjaśnij, dlaczego obie kontrole dotyczą tej samej działalności, zakładu lub części przedsiębiorstwa.'), heading: 'Zakres' },
      { field: f('proponowanyTermin', 'Proponowany termin', 'Wskaż termin, w którym kontrola mogłaby się odbyć po zakończeniu kontroli innego organu.'), heading: 'Proponowany termin' }
    ],
    requests: [
      'odstąpienie od podjęcia czynności kontrolnych',
      'ustalenie z przedsiębiorcą innego terminu przeprowadzenia kontroli'
    ],
    note: 'Organ ma obowiązek odstąpić od podjęcia czynności, ale ustalenie innego terminu jest fakultatywne. Wniosek nie wstrzymuje kontroli prowadzonej przez inny organ. ' + SEND,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz7-pp-uzasadnienie-przedluzenia',
    category: 'Gospodarcze',
    title: 'Wniosek o doręczenie uzasadnienia przedłużenia czasu trwania kontroli',
    description:
      'Wniosek o doręczenie pisemnego uzasadnienia przedłużenia czasu trwania kontroli oraz wskazanie materiału dowodowego, jeżeli podstawą jest ujawnienie okoliczności z art. 55 ust. 4 Prawa przedsiębiorców. Przedłużenie wymaga uzasadnienia na piśmie (art. 55 ust. 3), a przy ust. 4 — także zawiadomienia i wskazania dowodów (art. 55 ust. 5).',
    sourceUrl: PP,
    sourceLabel: PP_LABEL,
    legalBasis: [pp('55')],
    authority: 'Organ kontroli, który przedłużył czas trwania kontroli.',
    deadline:
      'Brak terminu w Prawie przedsiębiorców na złożenie wniosku — złóż go niezwłocznie po otrzymaniu informacji o przedłużeniu. Uzasadnienie przedłużenia doręcza się przedsiębiorcy (art. 55 ust. 3 Prawa przedsiębiorców), a przy okolicznościach z ust. 4 — wraz ze wskazaniem materiału dowodowego (art. 55 ust. 5).',
    risk: 'standard',
    attachments: [
      'Zawiadomienie o przedłużeniu czasu trwania kontroli',
      'Upoważnienie do przeprowadzenia kontroli',
      'Dotychczasowa korespondencja z organem kontroli',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Wskaż datę i sposób zawiadomienia o przedłużeniu kontroli oraz organ, który go dokonał.',
      'Sprawdź, czy przedłużenie mieści się w limitach z art. 55 ust. 1 Prawa przedsiębiorców i czy nie przekracza dopuszczalnego czasu.',
      'Zażądaj uzasadnienia na piśmie i wskazania przyczyn niezależnych od organu kontroli (art. 55 ust. 3 Prawa przedsiębiorców).',
      'Jeżeli podstawą jest art. 55 ust. 4, zażądaj wskazania ujawnionych okoliczności i zgromadzonego materiału dowodowego (art. 55 ust. 5).',
      'Pamiętaj, że przedłużenie nie może naruszać terminów z art. 55 ust. 1, a przy ust. 4 nie może przekroczyć dwukrotności tych terminów (art. 55 ust. 6).'
    ],
    heading: 'WNIOSEK O DORĘCZENIE UZASADNIENIA PRZEDŁUŻENIA KONTROLI',
    intro:
      'Na podstawie art. 55 ust. 3 Prawa przedsiębiorców wnoszę o doręczenie pisemnego uzasadnienia przedłużenia czasu trwania kontroli wskazanej niżej.',
    sections: [
      { field: f('kontrola', 'Kontrola', 'Organ kontroli, numer i data upoważnienia oraz zakres kontroli.'), heading: 'Kontrola' },
      { field: f('przedluzenie', 'Przedłużenie', 'Data i forma informacji o przedłużeniu oraz okres, o który przedłużono kontrolę.'), heading: 'Przedłużenie' },
      { field: f('podstawaPrzedluzenia', 'Podstawa przedłużenia', 'Wskaż, czy organ powołał art. 55 ust. 3, czy art. 55 ust. 4 Prawa przedsiębiorców.'), heading: 'Podstawa' },
      { field: f('dokumenty', 'Otrzymane dokumenty', 'Wymień dokumenty doręczone przez organ i wskaż, czego w nich brakuje.'), heading: 'Otrzymane dokumenty' },
      { field: f('zadanie', 'Żądanie', 'Wskaż, jakiego uzasadnienia i jakich dowodów oczekujesz.'), heading: 'Żądanie' }
    ],
    requests: [
      'doręczenie uzasadnienia przedłużenia czasu trwania kontroli',
      'wskazanie przyczyn niezależnych od organu kontroli',
      'wskazanie materiału dowodowego, jeżeli podstawą przedłużenia jest art. 55 ust. 4 Prawa przedsiębiorców'
    ],
    note: 'Wniosek dotyczy uzasadnienia przedłużenia, a nie samego faktu kontroli. Brak doręczenia uzasadnienia nie wstrzymuje czynności kontrolnych, ale może być podstawą dalszych środków. ' + SEND,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz7-pp-ksiazka-kontroli',
    category: 'Gospodarcze',
    title: 'Zawiadomienie o niemożności okazania książki kontroli innemu organowi',
    description:
      'Zawiadomienie organu kontroli, że książka kontroli jest udostępniona innemu organowi, i wskazanie terminu jej okazania w siedzibie organu (art. 57 ust. 8 Prawa przedsiębiorców). Przedsiębiorca okazuje książkę w terminie 3 dni roboczych od dnia jej zwrotu przez inny organ.',
    sourceUrl: PP,
    sourceLabel: PP_LABEL,
    legalBasis: [pp('57')],
    authority: 'Organ kontroli, który żąda okazania książki kontroli.',
    deadline:
      'Książkę kontroli okazuje się w siedzibie organu kontroli w terminie 3 dni roboczych od dnia zwrotu przez inny organ (art. 57 ust. 8 Prawa przedsiębiorców). Zawiadomienie złóż niezwłocznie, przed upływem tego terminu.',
    risk: 'standard',
    attachments: [
      'Pismo organu żądające okazania książki kontroli',
      'Potwierdzenie udostępnienia książki innemu organowi kontroli',
      'Kopia wpisów w książce kontroli albo wydruk z systemu elektronicznego',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Wskaż organ, który aktualnie dysponuje książką kontroli, i podstawę jej udostępnienia.',
      'Wskaż organ żądający okazania oraz datę i formę otrzymania żądania.',
      'Podaj planowany termin okazania w siedzibie organu — nie później niż 3 dni robocze od zwrotu książki (art. 57 ust. 8 Prawa przedsiębiorców).',
      'Pamiętaj, że książkę kontroli prowadzi się w postaci papierowej albo elektronicznej (art. 57 ust. 3), a wpisów w wersji elektronicznej dokonuje przedsiębiorca (art. 57 ust. 4).',
      'Nie odmawiaj okazania bez podstawy — art. 57 ust. 8 dotyczy wyłącznie sytuacji, w której książka jest udostępniona innemu organowi kontroli.'
    ],
    heading: 'ZAWIADOMIENIE O NIEMOŻNOŚCI OKAZANIA KSIĄŻKI KONTROLI',
    intro:
      'Na podstawie art. 57 ust. 8 Prawa przedsiębiorców zawiadamiam, że okazanie książki kontroli jest chwilowo niemożliwe, ponieważ została udostępniona innemu organowi kontroli, i wskazuję termin jej okazania.',
    sections: [
      { field: f('kontrola', 'Kontrola', 'Organ kontroli, numer i data upoważnienia oraz zakres kontroli.'), heading: 'Kontrola' },
      { field: f('ksiazka', 'Książka kontroli', 'Wskaż formę książki — papierowa albo elektroniczna — i okres, którego dotyczy.'), heading: 'Książka kontroli' },
      { field: f('organDysponujacy', 'Organ dysponujący książką', 'Organ kontroli, któremu książka została udostępniona, oraz podstawa i data udostępnienia.'), heading: 'Organ dysponujący' },
      { field: f('zwrotKsiazki', 'Planowany zwrot książki', 'Data, w której książka ma zostać zwrócona przez inny organ.', 'date') },
      { field: f('planowaneOkazanie', 'Planowane okazanie', 'Data i miejsce okazania książki w siedzibie organu, nie później niż 3 dni robocze od zwrotu.', 'date') }
    ],
    requests: [
      'przyjęcie zawiadomienia o niemożności okazania książki kontroli',
      'wyznaczenie terminu okazania książki w siedzibie organu'
    ],
    note: 'Zawiadomienie nie zwalnia z obowiązku okazania książki — przesuwa jedynie miejsce i termin jej okazania. Termin 3 dni roboczych liczy się od dnia zwrotu książki przez inny organ. ' + SEND,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  })
];
