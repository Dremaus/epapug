import type { LetterTemplate, TemplateField } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 6 (sesja 6, 2026-12-05): sprawy gospodarcze — Kodeks spółek handlowych
 * i Prawo przedsiębiorców.
 *
 * Zasady partii:
 * - każda podstawa prawna wskazuje akt i artykuł obecny w public/corpus/acts;
 * - terminy są przepisane z treści artykułów, a nie z pamięci;
 * - opłat i kwot w złotych nie podajemy — ustawy o kosztach sądowych nie ma w korpusie;
 * - treść nie zastępuje urzędowego formularza ani porady prawnej.
 *
 * Świadomie pominięto tematy, które mają już wzór w business.ts, batch4.ts
 * albo batch5-business.ts: wyłączenie wspólnika, rozwiązanie spółki, prawo
 * kontroli wspólnika, zwołanie zgromadzenia, uchylenie uchwały i sprzeciw
 * wobec kontroli. Duplikaty nie są tu powtarzane pod inną nazwą.
 */

const BATCH = '2026-12-05-s6';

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
const KEEP = 'Zachowaj uchwałę wraz z protokołem i załącznikami w dokumentacji spółki; udostępnij ją wspólnikom na ich żądanie.';

export const BATCH6_BUSINESS: LetterTemplate[] = [
  // ——— Kodeks spółek handlowych ———
  buildTemplate({
    id: 'biz6-ksh-zaplata-wkladu',
    category: 'Gospodarcze',
    title: 'Pozew o zapłatę wkładu na pokrycie udziałów w sp. z o.o.',
    description:
      'Pozew spółki przeciwko wspólnikowi, który objął udziały, ale nie wniósł wkładu w terminie z umowy spółki albo z oświadczenia o objęciu udziałów w podwyższonym kapitale. Podstawa: art. 154 § 3, art. 158, art. 163 pkt 2 oraz art. 261 i art. 262 KSH; art. 14 § 4 KSH wyłącza potrącenie.',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('14'), ksh('154'), ksh('158'), ksh('163'), ksh('261'), ksh('262')],
    authority:
      'Sąd właściwy do rozpoznania sprawy — właściwość rzeczową i miejscową sprawdź w aktualnym KPC. Powodem jest spółka, pozwanym wspólnik, który nie wniósł wkładu.',
    deadline:
      'Brak terminu w KSH na wytoczenie powództwa. Termin wniesienia wkładu określa umowa spółki albo oświadczenie o objęciu udziałów; przy spółce zawiązanej przy wykorzystaniu wzorca umowy pokrycie kapitału zakładowego powinno nastąpić nie później niż w terminie siedmiu dni od wpisu do rejestru (art. 158 KSH). Sprawdź termin przedawnienia w przepisach odrębnych.',
    risk: 'elevated',
    attachments: [
      'Odpis z KRS spółki',
      'Umowa spółki albo oświadczenie o objęciu udziałów w podwyższonym kapitale',
      'Dowód objęcia udziałów i wezwania do zapłaty',
      'Odpis pozwu dla pozwanego wspólnika'
    ],
    checklist: [
      'Wykaż, że pozwany objął udziały i nie wniósł wkładu w terminie wynikającym z umowy spółki albo z oświadczenia o objęciu udziałów.',
      'Wskaż liczbę i wartość nominalną objętych udziałów oraz wysokość brakującego wkładu.',
      'Pamiętaj, że wspólnik nie może potrącić swojej wierzytelności wobec spółki z należną wpłatą na poczet udziałów; dopuszczalne jest tylko potrącenie umowne (art. 14 § 4 KSH).',
      'Sprawdź, czy umowa spółki przewiduje odsetki albo inne skutki opóźnienia i czy zostały naliczone prawidłowo.',
      'Ustal, czy roszczenie nie jest przedawnione, i zabezpiecz dowód doręczenia wezwania do zapłaty.',
      LAWYER
    ],
    heading: 'POZEW O ZAPŁATĘ WKŁADU',
    intro:
      'Na podstawie umowy spółki oraz art. 163 pkt 2 Kodeksu spółek handlowych wnoszę pozew o zapłatę wkładu na pokrycie udziałów objętych przez pozwanego wspólnika.',
    sections: [
      { field: f('powodSpolka', 'Powód — spółka', 'Pełna nazwa, siedziba, adres i numer KRS spółki.'), heading: 'Powód' },
      { field: f('pozwanyWspolnik', 'Pozwany wspólnik', 'Imię i nazwisko oraz adres wspólnika, który nie wniósł wkładu.'), heading: 'Pozwany' },
      { field: f('udzialy', 'Objęte udziały', 'Liczba i wartość nominalna udziałów objętych przez pozwanego oraz podstawa objęcia.'), heading: 'Udziały' },
      { field: f('brakWkladu', 'Brakujący wkład', 'Czego i w jakim terminie pozwany nie wniósł; wskaż dowody i wyliczenie.'), heading: 'Stan faktyczny' },
      { field: f('wezwanie', 'Wezwanie do zapłaty', 'Data, sposób doręczenia i termin zapłaty wskazany w wezwaniu.'), heading: 'Wezwanie' }
    ],
    requests: [
      'zasądzenie od pozwanego na rzecz powoda wkładu wskazanego wyżej',
      'zasądzenie odsetek ustawowych za opóźnienie od dnia następującego po upływie terminu wskazanego w umowie albo w wezwaniu',
      'zasądzenie od pozwanego kosztów postępowania według norm przepisanych'
    ],
    note: 'Roszczenie o wniesienie wkładu służy spółce, a nie poszczególnym wspólnikom. Odpowiedzialność wspólnika za zobowiązania spółki jest odrębna od obowiązku wniesienia wkładu. ' + LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz6-ksh-podwyzszenie-kapitalu',
    category: 'Gospodarcze',
    title: 'Wniosek o wpis podwyższenia kapitału zakładowego do KRS',
    description:
      'Pismo przewodnie do zgłoszenia podwyższenia kapitału zakładowego sp. z o.o. Podstawa: art. 260, art. 261 i art. 262 KSH. Podwyższenie następuje z chwilą wpisu do rejestru.',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('260'), ksh('261'), ksh('262')],
    authority: 'Sąd rejestrowy właściwy ze względu na siedzibę spółki.',
    deadline:
      'Brak terminu w KSH na zgłoszenie. Podwyższenie kapitału zakładowego następuje z chwilą wpisania do rejestru (art. 262 § 4 KSH). Sprawdź aktualny formularz KRS i wymagane opłaty.',
    risk: 'standard',
    attachments: [
      'Uchwała o podwyższeniu kapitału zakładowego',
      'Oświadczenia o objęciu udziałów w podwyższonym kapitale zakładowym',
      'Oświadczenie wszystkich członków zarządu o wniesieniu wkładów w całości',
      'Tekst jednolity umowy spółki po zmianie',
      'Dowód opłaty sądowej'
    ],
    checklist: [
      'Sprawdź, czy uchwała o podwyższeniu określa wysokość podwyższenia, sposób objęcia udziałów i czy jest zgodna z umową spółki.',
      'Dołącz oświadczenia o objęciu udziałów i oświadczenie zarządu o wniesieniu wkładów; przy podwyższeniu ze środków spółki te dwa dokumenty nie są wymagane (art. 262 § 3 KSH).',
      'Pamiętaj, że podwyższenie następuje dopiero z chwilą wpisu do rejestru (art. 262 § 4 KSH).',
      'Sprawdź, czy zmiana umowy wymaga formy notarialnej i czy uchwała jest objęta protokołem notarialnym.',
      'Zweryfikuj aktualny formularz i opłatę w sądzie rejestrowym.'
    ],
    heading: 'WNIOSEK O WPIS PODWYŻSZENIA KAPITAŁU ZAKŁADOWEGO',
    intro:
      'Na podstawie art. 262 § 1 Kodeksu spółek handlowych zgłaszam do sądu rejestrowego podwyższenie kapitału zakładowego spółki wskazanej niżej.',
    sections: [
      { field: f('spolka', 'Spółka', 'Pełna nazwa, siedziba, adres i numer KRS spółki.'), heading: 'Spółka' },
      { field: f('uchwala', 'Uchwała o podwyższeniu', 'Data i numer uchwały oraz tryb podwyższenia — objęcie nowych udziałów albo środki z kapitału zapasowego lub rezerwowego.'), heading: 'Uchwała' },
      { field: f('kapital', 'Kapitał przed i po podwyższeniu', 'Wysokość kapitału zakładowego przed podwyższeniem i po podwyższeniu.'), heading: 'Kapitał zakładowy' },
      { field: f('objecie', 'Objęcie udziałów', 'Kto objął nowe udziały, w jakiej liczbie i o jakiej wartości nominalnej.'), heading: 'Objęcie udziałów' },
      { field: f('wklady', 'Wniesienie wkładów', 'Potwierdź wniesienie wkładów w całości albo wskaż, że podwyższenie następuje ze środków spółki.'), heading: 'Wkłady' }
    ],
    requests: [
      'wpisanie do rejestru przedsiębiorców podwyższenia kapitału zakładowego wskazanego wyżej',
      'wpisanie związanych z podwyższeniem zmian w umowie spółki'
    ],
    note: 'Podwyższenie kapitału nie działa wstecz — do chwili wpisu kapitał pozostaje na dotychczasowym poziomie. ' + SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz6-ksh-wykreslenie-spolki',
    category: 'Gospodarcze',
    title: 'Wniosek o wykreślenie spółki z o.o. z rejestru po likwidacji',
    description:
      'Wniosek likwidatorów o wykreślenie spółki z rejestru po zatwierdzeniu sprawozdania likwidencyjnego i zakończeniu likwidacji. Podstawa: art. 272, art. 286 i art. 288 KSH.',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('272'), ksh('286'), ksh('288')],
    authority: 'Sąd rejestrowy właściwy ze względu na siedzibę spółki.',
    deadline:
      'Brak terminu w KSH na złożenie wniosku. Wniosek składa się po zatwierdzeniu sprawozdania likwidencyjnego i zakończeniu likwidacji (art. 288 § 1 KSH). Podział majątku między wspólników nie może nastąpić przed upływem sześciu miesięcy od ogłoszenia o otwarciu likwidacji (art. 286 § 1 KSH). Sprawdź aktualny formularz.',
    risk: 'standard',
    attachments: [
      'Sprawozdanie likwidencyjne',
      'Uchwała zgromadzenia wspólników o zatwierdzeniu sprawozdania likwidencyjnego',
      'Dowód ogłoszenia o otwarciu likwidacji i wezwania wierzycieli',
      'Wskazanie przechowawcy ksiąg i dokumentów',
      'Dowód opłaty sądowej'
    ],
    checklist: [
      'Sprawdź, czy likwidacja została zakończona, a znani wierzyciele zaspokojeni lub zabezpieczeni.',
      'Zgromadzenie wspólników powinno zatwierdzić sprawozdanie likwidencyjne; jeżeli nie odbyło się z powodu braku kworum, likwidatorzy wykonują czynności bez zatwierdzenia (art. 288 § 2 KSH).',
      'Wskaż osobę, której powierzono księgi i dokumenty rozwiązanej spółki; w braku wskazania przechowawcę wyznacza sąd rejestrowy (art. 288 § 3 KSH).',
      'Dołącz dowód ogłoszenia o otwarciu likwidacji — bez niego nie wykażesz dochowania terminu z art. 286 § 1 KSH.',
      'Pamiętaj, że rozwiązanie spółki następuje z chwilą wykreślenia z rejestru (art. 272 KSH).'
    ],
    heading: 'WNIOSEK O WYKREŚLENIE SPÓŁKI Z REJESTRU',
    intro:
      'Na podstawie art. 288 § 1 Kodeksu spółek handlowych, po zakończeniu likwidacji i zatwierdzeniu sprawozdania likwidencyjnego, wnoszę o wykreślenie spółki z rejestru przedsiębiorców.',
    sections: [
      { field: f('spolka', 'Spółka', 'Pełna nazwa, siedziba, adres i numer KRS spółki w likwidacji.'), heading: 'Spółka' },
      { field: f('likwidatorzy', 'Likwidatorzy', 'Imiona, nazwiska i adresy likwidatorów oraz podstawa ich ustanowienia.'), heading: 'Likwidatorzy' },
      { field: f('otwarcieLikwidacji', 'Otwarcie likwidacji', 'Data uchwały albo orzeczenia o rozwiązaniu oraz data ogłoszenia o otwarciu likwidacji.'), heading: 'Otwarcie likwidacji' },
      { field: f('sprawozdanie', 'Sprawozdanie likwidencyjne', 'Data sporządzenia i data zatwierdzenia sprawozdania przez zgromadzenie wspólników.'), heading: 'Sprawozdanie' },
      { field: f('przechowawca', 'Przechowawca ksiąg', 'Imię i nazwisko albo nazwa oraz adres osoby, której powierzono księgi i dokumenty.'), heading: 'Przechowawca ksiąg' }
    ],
    requests: [
      'wykreślenie spółki z rejestru przedsiębiorców',
      'wpisanie zakończenia likwidacji',
      'wyznaczenie przechowawcy ksiąg i dokumentów, jeżeli nie został wskazany'
    ],
    note: 'Po wykreśleniu spółka traci osobowość prawną. Wierzyciele, którzy nie zgłosili roszczeń w terminie i nie byli spółce znani, mogą żądać zaspokojenia z majątku jeszcze niepodzielonego (art. 287 KSH). ' + SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz6-ksh-otwarcie-likwidacji',
    category: 'Gospodarcze',
    title: 'Zgłoszenie otwarcia likwidacji spółki z o.o. do KRS',
    description:
      'Zgłoszenie otwarcia likwidacji, danych likwidatorów i sposobu reprezentacji spółki w okresie likwidacji. Podstawa: art. 274, art. 276, art. 277 i art. 279 KSH.',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('274'), ksh('276'), ksh('277'), ksh('279')],
    authority: 'Sąd rejestrowy właściwy ze względu na siedzibę spółki.',
    deadline:
      'Brak terminu w KSH na samo zgłoszenie, ale każdy likwidator ma prawo i obowiązek dokonania zgłoszenia (art. 277 § 1 KSH). Likwidatorzy ogłaszają o rozwiązaniu spółki i otwarciu likwidacji, wzywając wierzycieli do zgłoszenia wierzytelności w terminie trzech miesięcy od ogłoszenia (art. 279 KSH). Sprawdź aktualny formularz.',
    risk: 'standard',
    attachments: [
      'Uchwała wspólników o rozwiązaniu spółki albo odpis orzeczenia sądu',
      'Oświadczenia likwidatorów o przyjęciu funkcji',
      'Wskazanie sposobu reprezentacji spółki w okresie likwidacji',
      'Dowód opłaty sądowej'
    ],
    checklist: [
      'Wskaż podstawę otwarcia likwidacji: uchwałę wspólników, orzeczenie sądu albo inną przyczynę rozwiązania (art. 274 § 1 KSH).',
      'Zgłoś nazwiska, imiona i adresy likwidatorów oraz sposób reprezentowania spółki przez likwidatorów (art. 277 § 1 KSH).',
      'Pamiętaj, że likwidatorami są co do zasady członkowie zarządu, chyba że umowa spółki lub uchwała wspólników stanowi inaczej (art. 276 § 1 KSH).',
      'Ogłoś o rozwiązaniu i otwarciu likwidacji oraz wezwij wierzycieli do zgłoszenia wierzytelności w terminie trzech miesięcy (art. 279 KSH).',
      'Od otwarcia likwidacji spółka działa pod firmą z dodatkiem „w likwidacji” (art. 274 § 2 KSH).'
    ],
    heading: 'ZGŁOSZENIE OTWARCIA LIKWIDACJI',
    intro:
      'Na podstawie art. 277 § 1 Kodeksu spółek handlowych zgłaszam do sądu rejestrowego otwarcie likwidacji spółki wskazanej niżej oraz dane likwidatorów i sposób reprezentacji.',
    sections: [
      { field: f('spolka', 'Spółka', 'Pełna nazwa, siedziba, adres i numer KRS spółki.'), heading: 'Spółka' },
      { field: f('podstawaRozwiazania', 'Podstawa rozwiązania', 'Data i numer uchwały wspólników albo data i sygnatura orzeczenia o rozwiązaniu.'), heading: 'Podstawa rozwiązania' },
      { field: f('likwidatorzy', 'Likwidatorzy', 'Imiona, nazwiska i adresy likwidatorów oraz podstawa ich ustanowienia.'), heading: 'Likwidatorzy' },
      { field: f('reprezentacja', 'Sposób reprezentacji', 'Jak likwidatorzy reprezentują spółkę — samodzielnie, łącznie albo w innym trybie.'), heading: 'Reprezentacja' },
      { field: f('ogloszenie', 'Ogłoszenie o likwidacji', 'Data i miejsce ogłoszenia o rozwiązaniu oraz wezwania wierzycieli.'), heading: 'Ogłoszenie' }
    ],
    requests: [
      'wpisanie otwarcia likwidacji',
      'wpisanie likwidatorów i sposobu reprezentacji spółki w okresie likwidacji'
    ],
    note: 'Zgłoszenie otwarcia likwidacji nie kończy bytu spółki — spółka zachowuje osobowość prawną do chwili wykreślenia (art. 274 § 3 KSH). ' + SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz6-ksh-podzial-zysku',
    category: 'Gospodarcze',
    title: 'Projekt uchwały o podziale zysku w sp. z o.o.',
    description:
      'Projekt uchwały zgromadzenia wspólników o przeznaczeniu zysku za rok obrotowy do podziału między wspólników. Podstawa: art. 191, art. 192 i art. 193 KSH oraz art. 231 § 2 pkt 2 KSH.',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('191'), ksh('192'), ksh('193'), ksh('231')],
    authority: 'Zgromadzenie wspólników spółki z ograniczoną odpowiedzialnością.',
    deadline:
      'Brak terminu w KSH na podjęcie uchwały, ale zwyczajne zgromadzenie wspólników powinno odbyć się w terminie sześciu miesięcy po upływie roku obrotowego (art. 231 § 1 KSH). Dzień dywidendy wyznacza się w ciągu dwóch miesięcy od powzięcia uchwały, a jeżeli uchwała go nie określa, jest nim dzień powzięcia uchwały (art. 193 § 3 KSH).',
    risk: 'standard',
    attachments: [
      'Sprawozdanie finansowe za rok obrotowy',
      'Sprawozdanie zarządu z działalności spółki',
      'Projekt uchwały o podziale zysku',
      'Lista wspólników na dzień powzięcia uchwały'
    ],
    checklist: [
      'Sprawdź, czy kwota przeznaczona do podziału nie przekracza limitu z art. 192 KSH — zysku za ostatni rok obrotowy powiększonego o niepodzielone zyski i kwoty z kapitałów zapasowego i rezerwowych, pomniejszonego o niepokryte straty, udziały własne i obowiązkowe odpisy.',
      'Ustal, czy umowa spółki przewiduje inny sposób podziału zysku niż proporcjonalny do udziałów (art. 191 § 2 i § 3 KSH).',
      'Wskaż dzień dywidendy i termin jej wypłaty; jeżeli ich nie określisz, stosuje się art. 193 § 3 i § 4 KSH.',
      'Pamiętaj, że uprawnieni do dywidendy są wspólnicy, którym udziały przysługiwały w dniu powzięcia uchwały (art. 193 § 1 KSH).',
      'Zatwierdź sprawozdanie finansowe przed podziałem zysku — kolejność obrad wynika z art. 231 § 2 KSH.'
    ],
    heading: 'PROJEKT UCHWAŁY O PODZIALE ZYSKU',
    intro:
      'Na podstawie art. 191 § 1 i art. 231 § 2 pkt 2 Kodeksu spółek handlowych przedkładam zgromadzeniu wspólników projekt uchwały o podziale zysku za rok obrotowy wskazany niżej.',
    sections: [
      { field: f('spolka', 'Spółka', 'Pełna nazwa, siedziba, adres i numer KRS spółki.'), heading: 'Spółka' },
      { field: f('rokObrotowy', 'Rok obrotowy', 'Rok, którego dotyczy zysk przeznaczony do podziału.', 'text') },
      { field: f('kwotaDoPodzialu', 'Kwota przeznaczona do podziału', 'Wpisz kwotę wynikającą z zatwierdzonego sprawozdania finansowego i z projektu uchwały.'), heading: 'Kwota do podziału' },
      { field: f('sposobPodzialu', 'Sposób podziału', 'Proporcjonalnie do udziałów albo inny sposób przewidziany umową spółki.'), heading: 'Sposób podziału' },
      { field: f('dzienDywidendy', 'Dzień dywidendy i termin wypłaty', 'Data, według której ustala się listę uprawnionych, oraz termin wypłaty.'), heading: 'Dzień dywidendy' }
    ],
    requests: ['podjęcie uchwały o treści wskazanej wyżej'],
    note: 'Uchwała powinna wskazywać kwotę przeznaczoną do podziału i dzień wypłaty; sam projekt nie tworzy jeszcze roszczenia o dywidendę. ' + KEEP,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz6-ksh-pokrycie-straty',
    category: 'Gospodarcze',
    title: 'Projekt uchwały o pokryciu straty w sp. z o.o.',
    description:
      'Projekt uchwały zgromadzenia wspólników o pokryciu straty za rok obrotowy ze wskazanych źródeł. Podstawa: art. 192, art. 231 § 2 pkt 2 i art. 233 KSH.',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('191'), ksh('192'), ksh('231'), ksh('233')],
    authority: 'Zgromadzenie wspólników spółki z ograniczoną odpowiedzialnością.',
    deadline:
      'Brak terminu w KSH na podjęcie uchwały; sprawę pokrycia straty rozpatruje zwyczajne zgromadzenie wspólników (art. 231 § 2 pkt 2 KSH), chyba że umowa spółki wyłączyła tę sprawę spod kompetencji zgromadzenia (art. 191 § 2 KSH), a zgromadzenie powinno odbyć się w terminie sześciu miesięcy po upływie roku obrotowego (art. 231 § 1 KSH). Jeżeli strata przewyższa sumę kapitałów zapasowego i rezerwowych oraz połowę kapitału zakładowego, zarząd niezwłocznie zwołuje zgromadzenie w celu powzięcia uchwały o dalszym istnieniu spółki (art. 233 § 1 KSH).',
    risk: 'standard',
    attachments: [
      'Sprawozdanie finansowe za rok obrotowy',
      'Sprawozdanie zarządu z działalności spółki',
      'Projekt uchwały o pokryciu straty',
      'Informacja o wysokości kapitałów zapasowego i rezerwowych'
    ],
    checklist: [
      'Wskaż wysokość straty za rok obrotowy i źródło jej pokrycia: zysk z lat ubiegłych, kapitał zapasowy albo kapitały rezerwowe.',
      'Sprawdź, czy po pokryciu straty pozostała kwota nadająca się do podziału — limit określa art. 192 KSH.',
      'Jeżeli strata przewyższa sumę kapitałów zapasowego i rezerwowych oraz połowę kapitału zakładowego, zarząd ma obowiązek zwołania zgromadzenia w celu powzięcia uchwały o dalszym istnieniu spółki (art. 233 § 1 KSH).',
      'Pamiętaj, że uchwała o pokryciu straty nie może obejmować kwot, które zgodnie z ustawą lub umową spółki muszą być przekazane na kapitały zapasowy lub rezerwowe.',
      'Zatwierdź sprawozdanie finansowe przed rozpatrzeniem pokrycia straty — kolejność obrad wynika z art. 231 § 2 KSH.'
    ],
    heading: 'PROJEKT UCHWAŁY O POKRYCIU STRATY',
    intro:
      'Na podstawie art. 231 § 2 pkt 2 Kodeksu spółek handlowych przedkładam zgromadzeniu wspólników projekt uchwały o pokryciu straty za rok obrotowy wskazany niżej.',
    sections: [
      { field: f('spolka', 'Spółka', 'Pełna nazwa, siedziba, adres i numer KRS spółki.'), heading: 'Spółka' },
      { field: f('rokObrotowy', 'Rok obrotowy', 'Rok, którego dotyczy strata.', 'text') },
      { field: f('wysokoscStraty', 'Wysokość straty', 'Wpisz kwotę straty wynikającą z zatwierdzonego sprawozdania finansowego.'), heading: 'Strata' },
      { field: f('zrodloPokrycia', 'Źródło pokrycia', 'Wskaż, z jakich kapitałów lub zysków strata ma zostać pokryta.'), heading: 'Źródło pokrycia' },
      { field: f('dalszeIstnienie', 'Dalsze istnienie spółki', 'Jeżeli zachodzi przesłanka z art. 233 § 1 KSH — wskaż proponowane rozstrzygnięcie.'), heading: 'Dalsze istnienie spółki' }
    ],
    requests: ['podjęcie uchwały o treści wskazanej wyżej'],
    note: 'Pokrycie straty nie może być utożsamiane z podziałem zysku; uchwała powinna jasno wskazywać źródło pokrycia i jego skutki dla kapitałów spółki. ' + KEEP,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz6-ksh-umorzenie-udzialow',
    category: 'Gospodarcze',
    title: 'Projekt uchwały o umorzeniu udziałów w sp. z o.o.',
    description:
      'Projekt uchwały zgromadzenia wspólników o umorzeniu udziałów — dobrowolnym za zgodą wspólnika albo przymusowym na podstawie umowy spółki. Podstawa: art. 199 KSH, a przy obniżeniu kapitału — art. 263 i art. 264 KSH.',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('199'), ksh('263'), ksh('264')],
    authority: 'Zgromadzenie wspólników spółki z ograniczoną odpowiedzialnością.',
    deadline:
      'Brak terminu w KSH na podjęcie uchwały. Umorzenie wymaga uchwały zgromadzenia wspólników (art. 199 § 2 KSH). Jeżeli umorzenie wymaga obniżenia kapitału zakładowego, zarząd niezwłocznie ogłasza o obniżeniu, wzywając wierzycieli do wniesienia sprzeciwu w terminie trzech miesięcy (art. 264 § 1 KSH), a umorzenie następuje z chwilą obniżenia kapitału (art. 199 § 7 KSH). Sprawdź umowę spółki.',
    risk: 'standard',
    attachments: [
      'Umowa spółki z postanowieniami o umorzeniu udziałów',
      'Oświadczenie wspólnika o zgodzie na umorzenie, jeżeli umorzenie jest dobrowolne',
      'Sprawozdanie finansowe za ostatni rok obrotowy',
      'Uchwała o obniżeniu kapitału zakładowego, jeżeli jest wymagana'
    ],
    checklist: [
      'Sprawdź, czy umowa spółki dopuszcza umorzenie udziału — bez takiego postanowienia umorzenie nie jest dopuszczalne (art. 199 § 1 KSH).',
      'Wskaż podstawę umorzenia: dobrowolne za zgodą wspólnika albo przymusowe na podstawie umowy spółki.',
      'W uchwale określ podstawę prawną umorzenia i wysokość wynagrodzenia za umorzony udział (art. 199 § 2 KSH).',
      'Przy umorzeniu przymusowym uzasadnij uchwałę i sprawdź, czy wynagrodzenie nie jest niższe od wartości przypadających na udział aktywów netto (art. 199 § 2 KSH).',
      'Jeżeli umorzenie wymaga obniżenia kapitału, zaplanuj ogłoszenie i trzymiesięczny termin na sprzeciwy wierzycieli (art. 264 § 1 KSH).'
    ],
    heading: 'PROJEKT UCHWAŁY O UMORZENIU UDZIAŁÓW',
    intro:
      'Na podstawie art. 199 § 2 Kodeksu spółek handlowych przedkładam zgromadzeniu wspólników projekt uchwały o umorzeniu udziałów wskazanych niżej.',
    sections: [
      { field: f('spolka', 'Spółka', 'Pełna nazwa, siedziba, adres i numer KRS spółki.'), heading: 'Spółka' },
      { field: f('udzialy', 'Udziały objęte umorzeniem', 'Wskaż wspólnika, liczbę i wartość nominalną udziałów oraz ich numery, jeżeli są oznaczone.'), heading: 'Udziały' },
      { field: f('trybUmorzenia', 'Tryb umorzenia', 'Wybierz tryb umorzenia.', 'select', ['dobrowolne za zgodą wspólnika', 'przymusowe na podstawie umowy spółki']) },
      { field: f('wynagrodzenie', 'Wynagrodzenie za umorzone udziały', 'Wskaż wysokość wynagrodzenia albo wskaż, że umorzenie następuje bez wynagrodzenia za zgodą wspólnika.'), heading: 'Wynagrodzenie' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Przy umorzeniu przymusowym uzasadnij przesłanki wynikające z umowy spółki.'), heading: 'Uzasadnienie' }
    ],
    requests: ['podjęcie uchwały o treści wskazanej wyżej'],
    note: 'Umorzenie udziału wymaga wpisu spółki do rejestru i podstawy w umowie spółki; przy umorzeniu przymusowym uchwała musi zawierać uzasadnienie. ' + KEEP,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz6-ksh-dywidenda-pozew',
    category: 'Gospodarcze',
    title: 'Pozew o zapłatę dywidendy od sp. z o.o.',
    description:
      'Pozew wspólnika o zapłatę dywidendy wynikającej z uchwały o podziale zysku. Podstawa: art. 191 § 1 i art. 193 KSH. Uchwała powinna określać kwotę przypadającą na udziały; termin wypłaty wynika z art. 193 § 4 KSH.',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('191'), ksh('193')],
    authority:
      'Sąd właściwy do rozpoznania sprawy — właściwość rzeczową i miejscową sprawdź w aktualnym KPC. Pozwaną jest spółka.',
    deadline:
      'Brak terminu w KSH na wytoczenie powództwa. Dywidendę wypłaca się w dniu określonym w uchwale wspólników, a jeżeli uchwała takiego dnia nie określa — niezwłocznie po dniu dywidendy (art. 193 § 4 KSH). Sprawdź termin przedawnienia w przepisach odrębnych.',
    risk: 'elevated',
    attachments: [
      'Odpis uchwały o podziale zysku',
      'Odpis z KRS albo dokument potwierdzający udziały powoda na dzień powzięcia uchwały',
      'Wezwanie do zapłaty dywidendy wraz z dowodem doręczenia',
      'Odpis pozwu dla pozwanej spółki'
    ],
    checklist: [
      'Sprawdź, czy uchwała o podziale zysku wskazuje kwotę przypadającą na udziały powoda i termin wypłaty.',
      'Wykaż, że w dniu powzięcia uchwały przysługiwały Ci udziały, z którymi wiąże się prawo do dywidendy (art. 193 § 1 KSH).',
      'Ustal dzień dywidendy i termin wypłaty; jeżeli uchwała ich nie określa, zastosuj art. 193 § 3 i § 4 KSH.',
      'Wyślij wezwanie do zapłaty i zachowaj dowód doręczenia — od niego liczysz opóźnienie.',
      'Pamiętaj, że uchwała sprzeczna z prawem lub umową spółki może być zaskarżona odrębnym powództwem; nie zastępuje go pozew o dywidendę.',
      LAWYER
    ],
    heading: 'POZEW O ZAPŁATĘ DYWIDENDY',
    intro:
      'Na podstawie art. 191 § 1 i art. 193 Kodeksu spółek handlowych wnoszę pozew o zapłatę dywidendy należnej mi na podstawie uchwały o podziale zysku.',
    sections: [
      { field: f('pozwanaSpolka', 'Pozwana spółka', 'Pełna nazwa, siedziba, adres i numer KRS spółki.'), heading: 'Pozwana' },
      { field: f('uchwala', 'Uchwała o podziale zysku', 'Data i numer uchwały oraz wskazanie kwoty przeznaczonej do podziału.'), heading: 'Uchwała' },
      { field: f('uprawnienie', 'Uprawnienie do dywidendy', 'Liczba i wartość nominalna udziałów oraz potwierdzenie, że przysługiwały w dniu powzięcia uchwały.'), heading: 'Uprawnienie' },
      { field: f('naleznosc', 'Należna dywidenda', 'Kwota przypadająca na udziały powoda i sposób jej wyliczenia.'), heading: 'Należność' },
      { field: f('wezwanie', 'Wezwanie do zapłaty', 'Data, sposób doręczenia i termin zapłaty wskazany w wezwaniu.'), heading: 'Wezwanie' }
    ],
    requests: [
      'zasądzenie od pozwanej spółki na rzecz powoda dywidendy wskazanej wyżej',
      'zasądzenie odsetek ustawowych za opóźnienie od dnia następującego po terminie wypłaty wskazanym w uchwale albo w wezwaniu',
      'zasądzenie od pozwanej kosztów postępowania według norm przepisanych'
    ],
    note: 'Dywidenda jest wypłacana w dniu określonym w uchwale, a jeżeli uchwała go nie określa — niezwłocznie po dniu dywidendy (art. 193 § 4 KSH). Uchwała o podziale zysku, która nie wskazuje kwoty przypadającej na udziały, może nie wystarczyć do dochodzenia roszczenia. ' + LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz6-ksh-zmiana-adresu',
    category: 'Gospodarcze',
    title: 'Zawiadomienie kontrahentów o zmianie adresu siedziby spółki',
    description:
      'Zawiadomienie kontrahentów, banków i innych partnerów o zmianie adresu siedziby spółki. Nie zastępuje zgłoszenia zmiany do KRS, które zarząd składa na podstawie art. 168 KSH w związku z art. 166 § 1 pkt 1 KSH.',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('166'), ksh('168')],
    authority: 'Kontrahenci, banki i inni partnerzy handlowi spółki.',
    deadline:
      'Brak terminu w KSH na rozesłanie zawiadomień. Zmianę adresu siedziby zarząd zgłasza sądowi rejestrowemu (art. 168 KSH w związku z art. 166 § 1 pkt 1 KSH); sprawdź, czy umowy wymagają odrębnego powiadomienia i od kiedy nowy adres obowiązuje.',
    risk: 'standard',
    attachments: [
      'Odpis z KRS potwierdzający wpis zmiany adresu, jeżeli został już dokonany',
      'Uchwała albo dokument potwierdzający zmianę adresu',
      'Pełnomocnictwo, jeżeli zawiadomienie podpisuje pełnomocnik'
    ],
    checklist: [
      'Sprawdź, czy zmiana adresu została już wpisana do KRS — wobec osób trzecich rozstrzygający jest wpis, a nie samo zawiadomienie.',
      'Wskaż stary i nowy adres oraz datę, od której nowy adres obowiązuje.',
      'Zawiadom kontrahentów, banki i ubezpieczycieli, z którymi wiążą Cię umowy wymagające powiadomienia o zmianie danych.',
      'Zachowaj dowody wysyłki i potwierdzenia odbioru; przy umowach oznaczonych numerem dodaj numer umowy.',
      'Pamiętaj, że to pismo nie zastępuje zgłoszenia zmiany do KRS ani aktualizacji danych w CEIDG.'
    ],
    heading: 'ZAWIADOMIENIE O ZMIANIE ADRESU SIEDZIBY SPÓŁKI',
    intro:
      'W związku ze zmianą adresu siedziby spółki wskazanej niżej zawiadamiam o nowym adresie i wnoszę o aktualizację danych w dokumentacji oraz korespondencji.',
    sections: [
      { field: f('spolka', 'Spółka', 'Pełna nazwa, numer KRS i NIP spółki.'), heading: 'Spółka' },
      { field: f('adresStary', 'Dotychczasowy adres', 'Adres siedziby albo adres do korespondencji przed zmianą.'), heading: 'Dotychczasowy adres' },
      { field: f('adresNowy', 'Nowy adres', 'Pełny nowy adres: ulica, numer, kod pocztowy i miejscowość.'), heading: 'Nowy adres' },
      { field: f('dataZmiany', 'Data obowiązywania nowego adresu', 'Dzień, od którego nowy adres ma być używany w korespondencji.', 'date') },
      { field: f('zakresZmiany', 'Zakres zmiany', 'Wskaż, czy zmienia się siedziba, adres do korespondencji, adres do doręczeń elektronicznych, czy kilka danych.'), heading: 'Zakres zmiany' }
    ],
    requests: [
      'aktualizację danych adresowych w dokumentacji i korespondencji',
      'potwierdzenie przyjęcia zawiadomienia'
    ],
    note: 'Zmiana adresu w rejestrze następuje z chwilą wpisu do KRS; do tego czasu posługuj się dotychczasowym adresem w kontaktach urzędowych. ' + SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),

  // ——— Prawo przedsiębiorców ———
  buildTemplate({
    id: 'biz6-pp-termin-30',
    category: 'Gospodarcze',
    title: 'Wniosek o wyznaczenie dłuższego terminu na czynność wskazaną przez organ',
    description:
      'Wniosek przedsiębiorcy o wydłużenie terminu wyznaczonego przez organ na dokonanie czynności. Podstawa: art. 30 Prawa przedsiębiorców — organ uwzględnia czas niezbędny do wykonania czynności, ważny interes publiczny oraz słuszny interes przedsiębiorcy.',
    sourceUrl: PP,
    sourceLabel: PP_LABEL,
    legalBasis: [pp('30'), pp('12')],
    authority: 'Organ, który wyznaczył termin na dokonanie czynności.',
    deadline:
      'Brak terminu w Prawie przedsiębiorców na złożenie wniosku. Złóż go przed upływem terminu wyznaczonego przez organ; organ, wyznaczając termin, uwzględnia czas niezbędny do wykonania czynności, ważny interes publiczny oraz słuszny interes przedsiębiorcy (art. 30 Prawa przedsiębiorców). Sprawdź termin i pouczenie w piśmie organu.',
    risk: 'standard',
    attachments: [
      'Kopia pisma organu z wyznaczonym terminem',
      'Dokumenty potwierdzające przyczyny potrzeby dłuższego terminu',
      'Harmonogram planowanych czynności',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Wskaż dokładnie czynność, której dotyczy termin, oraz datę jego upływu.',
      'Opisz przeszkody, które uniemożliwiają dochowanie terminu — np. brak dokumentów od kontrahenta, chorobę, konieczność uzyskania ekspertyzy.',
      'Uzasadnij, dlaczego dotychczasowy termin nie uwzględnia czasu niezbędnego do wykonania czynności (art. 30 Prawa przedsiębiorców).',
      'Zaproponuj konkretny nowy termin i wyjaśnij, jaki ma związek z opisanymi przeszkodami.',
      'Złóż wniosek przed upływem dotychczasowego terminu i zachowaj dowód jego złożenia.'
    ],
    heading: 'WNIOSEK O WYZNACZENIE DŁUŻSZEGO TERMINU',
    intro:
      'Na podstawie art. 30 w związku z art. 12 Prawa przedsiębiorców wnoszę o wyznaczenie dłuższego terminu na dokonanie czynności wskazanej niżej, z uwzględnieniem czasu niezbędnego do jej wykonania oraz mojego słusznego interesu.',
    sections: [
      { field: f('pismoOrganu', 'Pismo organu', 'Data, znak i przedmiot pisma, w którym wyznaczono termin.'), heading: 'Pismo organu' },
      { field: f('czynnosc', 'Czynność i dotychczasowy termin', 'Jakiej czynności dotyczy termin i kiedy upływa.'), heading: 'Czynność' },
      { field: f('przeszkody', 'Przyczyny potrzeby dłuższego terminu', 'Opisz przeszkody i ich wpływ na możliwość wykonania czynności, z datami i dowodami.'), heading: 'Uzasadnienie' },
      { field: f('proponowanyTermin', 'Proponowany nowy termin', 'Wskaż konkretną datę albo liczbę dni potrzebnych na wykonanie czynności.', 'text') },
      { field: f('interesPubliczny', 'Interes publiczny i słuszny interes', 'Wyjaśnij, dlaczego wydłużenie terminu nie narusza ważnego interesu publicznego.'), heading: 'Interes publiczny' }
    ],
    requests: [
      'wyznaczenie dłuższego terminu na dokonanie czynności wskazanej wyżej',
      'uwzględnienie proponowanego terminu przy ocenie możliwości wykonania czynności'
    ],
    note: 'Wniosek nie wstrzymuje biegu dotychczasowego terminu ani nie przedłuża go z mocy prawa; o zmianie terminu organ rozstrzyga odrębnie. ' + SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz6-pp-odpowiedz-wystapienie',
    category: 'Gospodarcze',
    title: 'Odpowiedź na wystąpienie organu — stanowisko przedsiębiorcy',
    description:
      'Stanowisko przedsiębiorcy w odpowiedzi na wystąpienie organu w sprawach związanych z wykonywaną działalnością gospodarczą (art. 28a Prawa przedsiębiorców). Termin wyznacza organ, nie krócej niż 14 dni.',
    sourceUrl: PP,
    sourceLabel: PP_LABEL,
    legalBasis: [pp('28a')],
    authority: 'Organ, który skierował wystąpienie do przedsiębiorcy.',
    deadline:
      'Termin wskazany przez organ, nie krótszy niż 14 dni od dnia otrzymania wystąpienia (art. 28a Prawa przedsiębiorców). Brak ustawowego terminu na samo pismo — sprawdź termin podany w wystąpieniu i zachowaj dowód odpowiedzi.',
    risk: 'standard',
    attachments: [
      'Kopia wystąpienia organu',
      'Dokumenty potwierdzające opisany stan faktyczny',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Wskaż datę i znak wystąpienia oraz organ, który je skierował.',
      'Odpowiedz na każde pytanie organu albo wyraźnie wskaż, którego punktu nie dotyczy wystąpienie.',
      'Opisz stan faktyczny dokumentami; nie przedstawiaj ocen prawnych jako faktów.',
      'Złóż odpowiedź w terminie z wystąpienia — nie krótszym niż 14 dni od jego otrzymania (art. 28a Prawa przedsiębiorców).',
      'Zachowaj potwierdzenie złożenia albo nadania odpowiedzi.'
    ],
    heading: 'ODPOWIEDŹ NA WYSTĄPIENIE ORGANU — STANOWISKO PRZEDSIĘBIORCY',
    intro:
      'Na podstawie art. 28a Prawa przedsiębiorców przekazuję stanowisko w sprawie wystąpienia organu wskazanego niżej.',
    sections: [
      { field: f('wystapienie', 'Wystąpienie organu', 'Data, znak i przedmiot wystąpienia oraz organ, który je skierował.'), heading: 'Wystąpienie' },
      { field: f('stanowisko', 'Stanowisko', 'Wskaż, czy potwierdzasz stan opisany przez organ, czy go kwestionujesz, i w jakim zakresie.'), heading: 'Stanowisko' },
      { field: f('wyjasnienia', 'Wyjaśnienia faktyczne', 'Opisz okoliczności i wskaż dokumenty potwierdzające Twoje stanowisko.'), heading: 'Wyjaśnienia' },
      { field: f('wnioski', 'Propozycje dalszego postępowania', 'Wskaż, jakie czynności proponujesz albo jakiego rozstrzygnięcia oczekujesz.'), heading: 'Dalsze postępowanie' }
    ],
    requests: [
      'przyjęcie stanowiska do akt sprawy',
      'uwzględnienie wyjaśnień przy dalszych czynnościach organu'
    ],
    note: 'Wystąpienie z art. 28a nie jest wszczęciem postępowania administracyjnego; odpowiedź nie zastępuje pism procesowych w toczącej się sprawie. ' + SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz6-pp-miejsce-kontroli',
    category: 'Gospodarcze',
    title: 'Wniosek o przeprowadzenie kontroli w miejscu przechowywania dokumentacji',
    description:
      'Wniosek przedsiębiorcy o przeprowadzenie kontroli w miejscu przechowywania dokumentacji, w tym ksiąg podatkowych, innym niż siedziba lub miejsce wykonywania działalności (art. 51 ust. 2 Prawa przedsiębiorców).',
    sourceUrl: PP,
    sourceLabel: PP_LABEL,
    legalBasis: [pp('51')],
    authority: 'Organ kontroli, który przeprowadza kontrolę działalności gospodarczej przedsiębiorcy.',
    deadline:
      'Brak terminu w Prawie przedsiębiorców. Kontrolę w miejscu przechowywania dokumentacji przeprowadza się za zgodą lub na wniosek przedsiębiorcy, jeżeli może to usprawnić prowadzenie kontroli (art. 51 ust. 2). Złóż wniosek przed rozpoczęciem czynności albo gdy okaże się, że dotychczasowe miejsce jest niepraktyczne. Sprawdź aktualny przepis.',
    risk: 'standard',
    attachments: [
      'Kopia upoważnienia do przeprowadzenia kontroli',
      'Wykaz dokumentów przechowywanych w proponowanym miejscu',
      'Zgoda właściciela lokalu, jeżeli dokumentacja jest przechowywana poza siedzibą',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    checklist: [
      'Wskaż, jaka dokumentacja i księgi są przechowywane w proponowanym miejscu oraz dlaczego nie ma jej w siedzibie.',
      'Uzasadnij, że kontrola w tym miejscu usprawni jej przeprowadzenie — np. skróci czas potrzebny na udostępnienie dokumentów.',
      'Pamiętaj, że organ przeprowadza kontrolę w tym miejscu za zgodą lub na wniosek przedsiębiorcy (art. 51 ust. 2 Prawa przedsiębiorców); samo złożenie wniosku nie gwarantuje zgody.',
      'Zapewnij dostęp do lokalu, miejsce do pracy i warunki bezpiecznego przechowywania dokumentów.',
      'Nie przenoś dokumentacji w celu utrudnienia kontroli — to odrębne ryzyko prawne.'
    ],
    heading: 'WNIOSEK O PRZEPROWADZENIE KONTROLI W MIEJSCU PRZECHOWYWANIA DOKUMENTACJI',
    intro:
      'Na podstawie art. 51 ust. 2 Prawa przedsiębiorców wnoszę o przeprowadzenie kontroli w miejscu przechowywania dokumentacji wskazanym niżej, innym niż siedziba lub miejsce wykonywania działalności gospodarczej.',
    sections: [
      { field: f('kontrola', 'Kontrola', 'Organ kontroli, numer i data upoważnienia oraz zakres przedmiotowy kontroli.'), heading: 'Kontrola' },
      { field: f('miejscePrzechowywania', 'Miejsce przechowywania dokumentacji', 'Pełny adres lokalu, w którym przechowywana jest dokumentacja, oraz jej zakres.'), heading: 'Miejsce przechowywania' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Wyjaśnij, dlaczego kontrola w tym miejscu usprawni jej przeprowadzenie.'), heading: 'Uzasadnienie' },
      { field: f('warunkiDostepu', 'Warunki dostępu', 'Wskaż godziny dostępności, osobę kontaktową i sposób udostępnienia dokumentów.'), heading: 'Warunki dostępu' }
    ],
    requests: [
      'przeprowadzenie kontroli w miejscu przechowywania dokumentacji wskazanym wyżej',
      'wyznaczenie terminu czynności kontrolnych po uzgodnieniu dostępu do lokalu'
    ],
    note: 'Wniosek dotyczy miejsca czynności kontrolnych, a nie ich zakresu ani terminu. Organ zachowuje prawo oceny, czy przeprowadzenie kontroli w tym miejscu jest uzasadnione. ' + SEND,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  })
];
