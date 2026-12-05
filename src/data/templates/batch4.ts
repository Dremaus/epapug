import type { LetterTemplate, TemplateField } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 4 (sesja 4, 2026-12-05): Kodeks cywilny, Kodeks rodzinny i opiekuńczy, KSH, Prawo przedsiębiorców, Ordynacja podatkowa.
 *
 * Zasady partii:
 * - terminy przepisane z treści artykułów w public/corpus (test: src/data/session4.test.ts, „terminy cytowane z treści”);
 * - artykuły z indeksem górnym (np. 442¹ KC, 70¹ KRO, 640¹ KPC) są w korpusie scalone z artykułem bazowym — nie cytujemy ich;
 * - KRO art. 5–40 nie ma w korpusie (luka parsera) — wzory majątkowe cytują tylko art. 43, 46, 47, 52;
 * - czynny żal (art. 16 KKS) pominięty: Kodeksu karnego skarbowego nie ma w korpusie;
 * - rękojmia z KC tylko dla kupującego niebędącego konsumentem (konsument: ustawa o prawach konsumenta);
 * - opłat nie podajemy: ustawy o kosztach sądowych nie ma w korpusie.
 */

const BATCH = '2026-12-05-s4';

const KC = 'https://api.sejm.gov.pl/eli/acts/DU/2026/795/text.pdf?type=T';
const KC_LABEL = 'Kodeks cywilny — tekst jednolity Dz.U. 2026 poz. 795 (API Sejmu)';
const KRO = 'https://api.sejm.gov.pl/eli/acts/DU/2026/236/text.pdf?type=T';
const KRO_LABEL = 'Kodeks rodzinny i opiekuńczy — tekst jednolity Dz.U. 2026 poz. 236 (API Sejmu)';
const KSH = 'https://api.sejm.gov.pl/eli/acts/DU/2024/18/text.pdf?type=T';
const KSH_LABEL = 'Kodeks spółek handlowych — tekst jednolity Dz.U. 2024 poz. 18 (API Sejmu)';
const PP = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1484/text.pdf?type=T';
const PP_LABEL = 'Prawo przedsiębiorców — tekst jednolity Dz.U. 2026 poz. 1484 (API Sejmu)';
const OP = 'https://api.sejm.gov.pl/eli/acts/DU/2026/622/text.pdf?type=T';
const OP_LABEL = 'Ordynacja podatkowa — tekst jednolity Dz.U. 2026 poz. 622 (API Sejmu)';

const kc = (article: string) => ({ actSlug: 'kc', actShort: 'KC', article });
const kro = (article: string) => ({ actSlug: 'kro', actShort: 'KRO', article });
const kpc = (article: string) => ({ actSlug: 'kpc', actShort: 'KPC', article });
const ksh = (article: string) => ({ actSlug: 'ksh', actShort: 'KSH', article });
const pp = (article: string) => ({ actSlug: 'prawo-przedsiebiorcow', actShort: 'Prawo przedsiębiorców', article });
const op = (article: string) => ({ actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article });

function f(id: string, label: string, hint: string, type: TemplateField['type'] = 'textarea', options?: string[]): TemplateField {
  return { id, label, hint, type, required: true, ...(options ? { options } : {}) };
}

const FEE = 'Opłatę sądową sprawdź w aktualnej ustawie o kosztach sądowych w sprawach cywilnych (poza korpusem ePapug). Nie podajemy kwot bez źródła.';
const LAWYER = 'Sprawa wysokiego ryzyka — skonsultuj pismo z adwokatem lub radcą prawnym.';
const SEND = 'Wyślij listem poleconym za potwierdzeniem odbioru albo złóż osobiście za potwierdzeniem; zachowaj kopię. ePapug niczego nie wysyła.';
const RACHUNEK = f('rachunek', 'Numer rachunku do zapłaty', 'Numer rachunku bankowego, na który ma wpłynąć kwota.', 'text');

export const BATCH4_TEMPLATES: LetterTemplate[] = [
  // ——— Cywilne (KC) ———
  buildTemplate({
    id: 'cyw-wezwanie-odszkodowanie',
    category: 'Cywilne',
    title: 'Wezwanie do naprawienia szkody (czyn niedozwolony)',
    description: 'Przedsądowe wezwanie osoby, która z winy wyrządziła szkodę. Podstawa: art. 415 KC; zakres odszkodowania: art. 361 i 363 KC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('415'), kc('361'), kc('362'), kc('363'), kc('455')],
    authority: 'Osoba odpowiedzialna za szkodę (pismo przedsądowe, nie do sądu). Gdy sprawca ma ubezpieczenie OC, zgłoś szkodę także ubezpieczycielowi.',
    deadline:
      'Brak ustawowego terminu na wezwanie. Świadczenie bez oznaczonego terminu powinno być spełnione niezwłocznie po wezwaniu (art. 455 KC). Przedawnienie roszczeń z czynu niedozwolonego — sprawdź aktualny przepis KC.',
    risk: 'elevated',
    attachments: ['Dokumentacja szkody: zdjęcia, protokoły, notatka policji', 'Rachunki, faktury, kosztorysy', 'Kopia wezwania dla siebie'],
    checklist: [
      'Opisz fakty: kto, kiedy, gdzie i co się stało. Art. 415 KC wymaga, by szkoda powstała z winy sprawcy.',
      'Wylicz szkodę: poniesione straty i korzyści, które mógłbyś osiągnąć (art. 361 § 2 KC). Dołącz rachunki.',
      'Jeżeli sam przyczyniłeś się do szkody, odszkodowanie może zostać zmniejszone (art. 362 KC).',
      'Wybierz sposób naprawienia: przywrócenie stanu poprzedniego albo zapłata (art. 363 § 1 KC).',
      SEND
    ],
    heading: 'WEZWANIE DO NAPRAWIENIA SZKODY',
    intro: 'Na podstawie art. 415 w związku z art. 361 i art. 363 Kodeksu cywilnego wzywam do naprawienia szkody opisanej niżej.',
    sections: [
      { field: f('zdarzenie', 'Zdarzenie', 'Data, miejsce i przebieg zdarzenia. Same fakty, bez ocen.'), heading: 'Opis zdarzenia' },
      { field: f('szkoda', 'Szkoda i jej wysokość', 'Co zostało zniszczone lub utracone, jaki koszt naprawy, jakie utracone korzyści — z wyliczeniem.'), heading: 'Szkoda' },
      { field: f('wina', 'Dlaczego odpowiada adresat', 'Fakty wskazujące, że szkodę wyrządził adresat i że mógł jej uniknąć.'), heading: 'Odpowiedzialność adresata' },
      { field: f('terminZaplaty', 'Termin zapłaty', 'Np. 14 dni od doręczenia wezwania. Termin wyznaczasz sam.', 'text') },
      { field: RACHUNEK }
    ],
    requests: ['zapłatę kwoty odszkodowania wskazanej wyżej w terminie wskazanym wyżej na podany rachunek bankowy'],
    note: 'Brak zapłaty w terminie pozwala skierować sprawę do sądu.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'cyw-pozew-odszkodowanie',
    category: 'Cywilne',
    title: 'Pozew o odszkodowanie z czynu niedozwolonego',
    description: 'Pozew o naprawienie szkody wyrządzonej z winy pozwanego (art. 415 KC). Struktura pozwu według art. 187 KPC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('415'), kc('361'), kc('363'), kpc('187'), kpc('27'), kpc('35')],
    authority:
      'Sąd rejonowy albo okręgowy — zależnie od wartości przedmiotu sporu (sprawdź art. 17 KPC). Miejscowo: sąd pozwanego (art. 27 KPC) albo sąd miejsca zdarzenia wywołującego szkodę (art. 35 KPC).',
    deadline:
      'Brak terminu na wniesienie pozwu, ale roszczenie może się przedawnić — sprawdź aktualny przepis KC o przedawnieniu roszczeń z czynu niedozwolonego. Pozew wskazuje datę wymagalności roszczenia (art. 187 § 1 pkt 1¹ KPC).',
    risk: 'elevated',
    attachments: ['Dowody szkody i jej wysokości', 'Kopia przedsądowego wezwania do zapłaty', 'Odpis pozwu i załączników dla pozwanego'],
    checklist: [
      'Żądanie musi być dokładnie określone, a w sprawach majątkowych z wartością przedmiotu sporu (art. 187 § 1 pkt 1 KPC).',
      'Opisz, czy próbowaliście rozwiązać spór pozasądowo, np. mediacją (art. 187 § 1 pkt 3 KPC).',
      'Wskaż dowody przy każdym fakcie — świadków, dokumenty, zdjęcia, opinię rzeczoznawcy.',
      'Sprawdź, czy roszczenie nie jest przedawnione, zanim wniesiesz pozew.',
      FEE
    ],
    heading: 'POZEW O ZAPŁATĘ ODSZKODOWANIA',
    intro: 'Na podstawie art. 415 w związku z art. 361 Kodeksu cywilnego wnoszę pozew o zapłatę odszkodowania.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię i nazwisko (nazwa) oraz adres pozwanego.'), heading: 'Pozwany' },
      { field: f('zadanie', 'Żądana kwota i data wymagalności', 'Kwota odszkodowania i dzień, od którego żądasz odsetek (np. dzień po terminie z wezwania).', 'text') },
      { field: f('wartoscSporu', 'Wartość przedmiotu sporu', 'Zwykle równa żądanej kwocie.', 'text') },
      { field: f('fakty', 'Fakty', 'Zdarzenie, szkoda, wina pozwanego, związek przyczynowy — w punktach.'), heading: 'Uzasadnienie' },
      { field: f('dowody', 'Dowody', 'Wymień dowody i wskaż, co każdy z nich ma wykazać.'), heading: 'Dowody' },
      { field: f('mediacja', 'Próba pozasądowego rozwiązania', 'Czy wzywałeś do zapłaty, czy proponowano mediację — a jeśli nie, dlaczego.'), heading: 'Informacja o próbie mediacji' }
    ],
    requests: [
      'zasądzenie od pozwanego na rzecz powoda kwoty wskazanej wyżej wraz z odsetkami ustawowymi za opóźnienie od dnia wskazanego wyżej do dnia zapłaty',
      'przeprowadzenie dowodów wskazanych w pozwie',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Pozew to pismo procesowe; braki formalne mogą spowodować jego zwrot.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'cyw-zarzut-przedawnienia',
    category: 'Cywilne',
    title: 'Odpowiedź na wezwanie do zapłaty z zarzutem przedawnienia',
    description: 'Odmowa zapłaty długu, którego termin przedawnienia upłynął (art. 117 § 2 KC). Terminy ogólne: art. 118 KC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('117'), kc('118'), kc('120'), kc('123')],
    authority: 'Wierzyciel albo firma windykacyjna, która wysłała wezwanie. W sprawie sądowej zarzut podnosisz w piśmie do sądu (np. w sprzeciwie).',
    deadline:
      'Zarzut podnosisz w odpowiedzi na wezwanie albo w sprawie sądowej. Jeżeli przepis szczególny nie stanowi inaczej, termin przedawnienia wynosi sześć lat, a dla roszczeń o świadczenia okresowe oraz roszczeń związanych z prowadzeniem działalności gospodarczej – trzy lata (art. 118 KC).',
    risk: 'elevated',
    attachments: ['Kopia wezwania do zapłaty', 'Dokumenty wskazujące datę wymagalności (umowa, faktura, harmonogram)'],
    checklist: [
      'Ustal, kiedy roszczenie stało się wymagalne — od tego dnia biegnie przedawnienie (art. 120 § 1 KC).',
      'Koniec terminu przypada na ostatni dzień roku kalendarzowego, chyba że termin przedawnienia jest krótszy niż dwa lata (art. 118 KC).',
      'Sprawdź, czy bieg nie został przerwany: sprawa w sądzie lub u komornika albo uznanie długu (art. 123 § 1 KC).',
      'Nie płać „części na dobry początek” i nie podpisuj ugody przed sprawdzeniem — może to zostać uznane za uznanie roszczenia.',
      'Konsument: po upływie terminu nie można domagać się zaspokojenia roszczenia przeciwko konsumentowi (art. 117 § 2¹ KC); w wyjątkowych przypadkach sąd może nie uwzględnić upływu terminu — sprawdź aktualny przepis.',
      'Jeżeli dostałeś nakaz zapłaty z sądu, zarzut zgłaszasz w sprzeciwie (wzór „Sprzeciw od nakazu zapłaty”) w terminie z pouczenia.'
    ],
    heading: 'ODPOWIEDŹ NA WEZWANIE DO ZAPŁATY',
    intro: 'Na podstawie art. 117 § 2 Kodeksu cywilnego podnoszę zarzut przedawnienia roszczenia opisanego niżej i odmawiam jego zaspokojenia.',
    sections: [
      { field: f('roszczenie', 'Roszczenie z wezwania', 'Czego dotyczy wezwanie: kwota, tytuł, numer wezwania lub umowy.'), heading: 'Roszczenie' },
      { field: f('wymagalnosc', 'Data wymagalności', 'Dzień, w którym dług stał się wymagalny (termin płatności z umowy lub faktury).', 'text') },
      { field: f('uplyw', 'Upływ terminu przedawnienia', 'Który termin stosujesz (np. 3 lub 6 lat) i kiedy upłynął.'), heading: 'Upływ terminu' },
      { field: f('przerwanie', 'Brak przerwania biegu', 'Czy była sprawa w sądzie, egzekucja, ugoda albo uznanie długu. Jeśli nie — napisz to.'), heading: 'Przerwanie biegu przedawnienia' }
    ],
    requests: [],
    note: 'Zarzut przedawnienia nie usuwa długu, ale pozwala odmówić zapłaty.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'cyw-wezwanie-termin-dodatkowy',
    category: 'Cywilne',
    title: 'Wezwanie do wykonania umowy wzajemnej z wyznaczeniem dodatkowego terminu',
    description: 'Gdy druga strona umowy wzajemnej jest w zwłoce, możesz wyznaczyć jej odpowiedni dodatkowy termin z zagrożeniem odstąpienia (art. 491 § 1 KC).',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('491'), kc('476'), kc('471')],
    authority: 'Druga strona umowy (kontrahent).',
    deadline: 'Brak ustawowego terminu na wezwanie. Termin dodatkowy wyznaczasz sam; ma być odpowiedni (art. 491 § 1 KC).',
    risk: 'elevated',
    attachments: ['Kopia umowy', 'Korespondencja potwierdzająca zwłokę'],
    checklist: [
      'Sprawdź, czy to umowa wzajemna (obie strony mają świadczyć, np. sprzedaż, dzieło, usługa).',
      'Zwłoka to niespełnienie świadczenia w terminie z przyczyn, za które dłużnik odpowiada (art. 476 KC).',
      'Wyznacz realny termin — zbyt krótki może zostać uznany za nieodpowiedni.',
      'Zamiast odstąpienia możesz żądać wykonania umowy i naprawienia szkody ze zwłoki (art. 491 § 1 KC).',
      SEND
    ],
    heading: 'WEZWANIE DO WYKONANIA UMOWY',
    intro: 'Na podstawie art. 491 § 1 Kodeksu cywilnego wzywam do wykonania zobowiązania z umowy wskazanej niżej w dodatkowym terminie.',
    sections: [
      { field: f('umowa', 'Umowa', 'Data zawarcia, strony i przedmiot umowy.'), heading: 'Umowa' },
      { field: f('zwloka', 'Na czym polega zwłoka', 'Co miało zostać wykonane, w jakim terminie i czego nie wykonano.'), heading: 'Zwłoka' },
      { field: f('terminDodatkowy', 'Dodatkowy termin', 'Konkretna data albo liczba dni od doręczenia wezwania.', 'text') }
    ],
    requests: [
      'wykonanie zobowiązania w dodatkowym terminie wskazanym wyżej, z zastrzeżeniem, że po jego bezskutecznym upływie będę uprawniony do odstąpienia od umowy (art. 491 § 1 KC)'
    ],
    note: 'Zachowaj dowód doręczenia — od niego liczysz termin dodatkowy.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'cyw-odstapienie-umowa-wzajemna',
    category: 'Cywilne',
    title: 'Oświadczenie o odstąpieniu od umowy wzajemnej z powodu zwłoki',
    description: 'Odstąpienie po bezskutecznym upływie dodatkowego terminu (art. 491 § 1 KC) albo bez niego w przypadkach z art. 492 KC. Rozliczenie: art. 494 KC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('491'), kc('492'), kc('494')],
    authority: 'Druga strona umowy (kontrahent).',
    deadline:
      'Po bezskutecznym upływie dodatkowego terminu (art. 491 § 1 KC); bez terminu dodatkowego tylko w przypadkach z art. 492 KC. Sprawdź też terminy w umowie.',
    risk: 'elevated',
    attachments: ['Kopia umowy', 'Kopia wezwania z dodatkowym terminem i dowód doręczenia'],
    checklist: [
      'Upewnij się, że dodatkowy termin minął bezskutecznie albo zachodzi przypadek z art. 492 KC (termin ściśle określony, utrata znaczenia świadczenia).',
      'Po odstąpieniu strony zwracają sobie to, co otrzymały (art. 494 § 1 KC).',
      'Możesz żądać także naprawienia szkody wynikłej z niewykonania zobowiązania (art. 494 § 1 KC).',
      'Odstąpienie jest jednostronne i zwykle nieodwracalne — sprawdź, czy nie wolisz żądać wykonania umowy.',
      SEND
    ],
    heading: 'OŚWIADCZENIE O ODSTĄPIENIU OD UMOWY',
    intro: 'Na podstawie art. 491 § 1 Kodeksu cywilnego odstępuję od umowy wskazanej niżej z powodu zwłoki drugiej strony.',
    sections: [
      { field: f('umowa', 'Umowa', 'Data zawarcia, strony i przedmiot umowy.'), heading: 'Umowa' },
      { field: f('wezwanie', 'Dodatkowy termin albo podstawa z art. 492 KC', 'Kiedy wyznaczono termin dodatkowy i kiedy upłynął; albo dlaczego termin nie był potrzebny.'), heading: 'Podstawa odstąpienia' },
      { field: f('zwrot', 'Świadczenia do zwrotu', 'Co już świadczyłeś (np. zaliczka) i co oddajesz drugiej stronie.'), heading: 'Rozliczenie świadczeń' }
    ],
    requests: ['zwrot świadczeń wskazanych wyżej (art. 494 § 1 KC)'],
    note: 'Odstąpienie powinno dotrzeć do drugiej strony — zachowaj dowód doręczenia.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'cyw-rekojmia-przedsiebiorca',
    category: 'Cywilne',
    title: 'Rękojmia za wady — zawiadomienie i żądanie (kupujący niebędący konsumentem)',
    description:
      'Dla kupującego, który nie jest konsumentem (np. przedsiębiorca kupujący od przedsiębiorcy). Przepisy o rękojmi: art. 556–576 KC. Konsument korzysta z ustawy o prawach konsumenta.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('556'), kc('558'), kc('560'), kc('561'), kc('563'), kc('568')],
    authority: 'Sprzedawca.',
    deadline:
      'Przy sprzedaży między przedsiębiorcami kupujący traci uprawnienia z tytułu rękojmi, jeżeli nie zbadał rzeczy w czasie i w sposób przyjęty przy rzeczach tego rodzaju i nie zawiadomił niezwłocznie sprzedawcy o wadzie (art. 563 § 1 KC). Sprzedawca odpowiada, jeżeli wada fizyczna zostanie stwierdzona przed upływem dwóch lat, a przy nieruchomości — pięciu lat od wydania rzeczy (art. 568 § 1 KC).',
    risk: 'elevated',
    attachments: ['Faktura lub umowa sprzedaży', 'Zdjęcia lub opis wady', 'Protokół odbioru lub badania rzeczy, jeżeli istnieje'],
    checklist: [
      'Jeżeli kupujesz jako konsument, nie używaj tego wzoru — skorzystaj z wzoru „Reklamacja konsumencka — niezgodność towaru z umową” (ustawa o prawach konsumenta).',
      'Do zachowania terminu wystarczy wysłanie zawiadomienia o wadzie przed jego upływem (art. 563 § 2 KC).',
      'Sprawdź umowę: strony mogą rękojmię rozszerzyć, ograniczyć lub wyłączyć (art. 558 § 1 KC).',
      'Sprzedawca może zamiast obniżenia ceny lub odstąpienia niezwłocznie wymienić rzecz albo usunąć wadę (art. 560 § 1 KC).',
      'Nie można odstąpić od umowy, jeżeli wada jest nieistotna (art. 560 § 4 KC).',
      'Roszczenie o usunięcie wady lub wymianę przedawnia się z upływem roku od stwierdzenia wady (art. 568 § 2 KC).'
    ],
    heading: 'ZAWIADOMIENIE O WADZIE I ŻĄDANIE Z TYTUŁU RĘKOJMI',
    intro: 'Na podstawie art. 556 i art. 563 Kodeksu cywilnego zawiadamiam o wadzie rzeczy sprzedanej i składam żądanie wskazane niżej.',
    sections: [
      { field: f('umowa', 'Umowa sprzedaży', 'Data zakupu, numer faktury, opis rzeczy.'), heading: 'Umowa' },
      { field: f('wada', 'Opis wady', 'Na czym polega wada i kiedy ją stwierdziłeś.'), heading: 'Wada' },
      { field: f('zbadanie', 'Zbadanie rzeczy', 'Kiedy i jak zbadałeś rzecz po odbiorze.'), heading: 'Zbadanie rzeczy' },
      {
        field: f('zadanieRekojmia', 'Żądanie', 'Wybierz jedno żądanie.', 'select', ['wymiana rzeczy na wolną od wad', 'usunięcie wady', 'obniżenie ceny', 'odstąpienie od umowy']),
        heading: 'Żądanie'
      }
    ],
    requests: ['ustosunkowanie się do żądania wskazanego wyżej i jego wykonanie'],
    note: 'Przy zakupie od osoby prywatnej wymóg niezwłocznego zawiadomienia z art. 563 KC nie ma zastosowania, ale pozostałe przepisy o rękojmi tak — sprawdź z prawnikiem.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'cyw-dzielo-wezwanie-wady',
    category: 'Cywilne',
    title: 'Wezwanie wykonawcy dzieła do zmiany sposobu wykonania',
    description: 'Gdy przyjmujący zamówienie wykonuje dzieło wadliwie albo sprzecznie z umową, zamawiający może wezwać go do zmiany i wyznaczyć termin (art. 636 § 1 KC).',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('627'), kc('636'), kc('638')],
    authority: 'Przyjmujący zamówienie (wykonawca dzieła).',
    deadline:
      'Odpowiedni termin wyznacza zamawiający w wezwaniu (art. 636 § 1 KC). Za wady dzieła już wydanego stosuje się odpowiednio przepisy o rękojmi przy sprzedaży (art. 638 § 1 KC) — sprawdź aktualny przepis.',
    risk: 'standard',
    attachments: ['Kopia umowy o dzieło', 'Zdjęcia lub opis wad', 'Korespondencja z wykonawcą'],
    checklist: [
      'Wezwanie dotyczy dzieła w trakcie wykonywania; wady dzieła oddanego oceniaj według art. 638 KC.',
      'Po bezskutecznym upływie terminu możesz odstąpić od umowy albo powierzyć poprawienie lub dalsze wykonanie innej osobie na koszt wykonawcy (art. 636 § 1 KC).',
      'Jeżeli sam dostarczyłeś materiał, możesz żądać jego zwrotu (art. 636 § 2 KC).',
      'Konsument zamawiający dzieło będące rzeczą ruchomą: mogą mieć zastosowanie przepisy o sprzedaży konsumenckiej — sprawdź aktualny przepis.',
      SEND
    ],
    heading: 'WEZWANIE DO ZMIANY SPOSOBU WYKONANIA DZIEŁA',
    intro: 'Na podstawie art. 636 § 1 Kodeksu cywilnego wzywam do zmiany sposobu wykonania dzieła i wyznaczam termin wskazany niżej.',
    sections: [
      { field: f('umowa', 'Umowa o dzieło', 'Data, strony, opis dzieła i umówiony termin.'), heading: 'Umowa' },
      { field: f('wady', 'Wadliwe lub sprzeczne z umową wykonanie', 'Co jest wykonywane źle i czym różni się od umowy.'), heading: 'Uchybienia' },
      { field: f('termin', 'Termin na zmianę', 'Konkretna data albo liczba dni od doręczenia.', 'text') }
    ],
    requests: [
      'zmianę sposobu wykonania dzieła w terminie wskazanym wyżej; po jego bezskutecznym upływie mogę od umowy odstąpić albo powierzyć poprawienie lub dalsze wykonanie dzieła innej osobie na koszt i niebezpieczeństwo przyjmującego zamówienie (art. 636 § 1 KC)'
    ],
    note: 'Dokumentuj stan dzieła przed powierzeniem poprawek innej osobie.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'cyw-wypowiedzenie-zlecenia',
    category: 'Cywilne',
    title: 'Wypowiedzenie umowy zlecenia lub umowy o świadczenie usług',
    description: 'Każda strona może wypowiedzieć zlecenie w każdym czasie (art. 746 KC); do umów o usługi stosuje się przepisy o zleceniu (art. 750 KC).',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('734'), kc('746'), kc('750')],
    authority: 'Druga strona umowy.',
    deadline: 'Wypowiedzenie możliwe w każdym czasie (art. 746 § 1–2 KC). Sprawdź umowę: może przewidywać okres wypowiedzenia.',
    risk: 'standard',
    attachments: ['Kopia umowy'],
    checklist: [
      'Dający zlecenie zwraca wydatki i — przy zleceniu odpłatnym — część wynagrodzenia za dotychczasowe czynności (art. 746 § 1 KC).',
      'Wypowiedzenie bez ważnego powodu może rodzić obowiązek naprawienia szkody (art. 746 § 1–2 KC).',
      'Nie można zrzec się z góry prawa do wypowiedzenia zlecenia z ważnych powodów (art. 746 § 3 KC).',
      'Jeżeli w praktyce pracujesz jak pracownik (podporządkowanie, stałe godziny), sprawdź przepisy Kodeksu pracy — to nie jest ten wzór.',
      SEND
    ],
    heading: 'WYPOWIEDZENIE UMOWY',
    intro: 'Na podstawie art. 746 Kodeksu cywilnego (w związku z art. 750 KC, jeżeli umowa dotyczy usług) wypowiadam umowę wskazaną niżej.',
    sections: [
      { field: f('umowa', 'Umowa', 'Data zawarcia, strony i przedmiot umowy.'), heading: 'Umowa' },
      { field: f('strona', 'Składam wypowiedzenie jako', 'Wybierz swoją rolę w umowie.', 'select', ['dający zlecenie', 'przyjmujący zlecenie']) },
      { field: f('powod', 'Ważny powód', 'Jeżeli wypowiadasz z ważnego powodu — opisz go. Jeżeli nie — wpisz „bez podawania przyczyny”.'), heading: 'Przyczyna' },
      { field: f('dataRozwiazania', 'Data rozwiązania umowy', 'Dzień, z którym umowa ma się zakończyć (uwzględnij okres z umowy).', 'text') }
    ],
    requests: ['potwierdzenie otrzymania wypowiedzenia', 'rozliczenie umowy zgodnie z art. 746 KC'],
    note: 'Okres wypowiedzenia z umowy sprawdź przed wysłaniem.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'cyw-zwrot-nienaleznego',
    category: 'Cywilne',
    title: 'Wezwanie do zwrotu nienależnego świadczenia',
    description: 'Żądanie zwrotu tego, co świadczyłeś bez podstawy prawnej (art. 405 i 410 KC), np. podwójnej wpłaty albo zaliczki z nieważnej umowy.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('405'), kc('409'), kc('410'), kc('411'), kc('455')],
    authority: 'Osoba, która otrzymała świadczenie.',
    deadline:
      'Brak terminu na wezwanie; świadczenie powinno być spełnione niezwłocznie po wezwaniu (art. 455 KC). Przedawnienie — co do zasady art. 118 KC; sprawdź aktualny przepis.',
    risk: 'standard',
    attachments: ['Potwierdzenie przelewu lub wydania rzeczy', 'Dokumenty wskazujące brak podstawy świadczenia'],
    checklist: [
      'Wskaż jedną z sytuacji z art. 410 § 2 KC — to ona przesądza, że świadczenie było nienależne.',
      'Sprawdź wyjątki: nie można żądać zwrotu m.in., gdy świadczący wiedział, że nie był zobowiązany (art. 411 pkt 1 KC).',
      'Obowiązek zwrotu wygasa, gdy odbiorca zużył korzyść i nie jest już wzbogacony, chyba że powinien był liczyć się ze zwrotem (art. 409 KC).',
      'Wyznacz termin zapłaty i podaj numer rachunku.',
      SEND
    ],
    heading: 'WEZWANIE DO ZWROTU NIENALEŻNEGO ŚWIADCZENIA',
    intro: 'Na podstawie art. 405 w związku z art. 410 Kodeksu cywilnego wzywam do zwrotu świadczenia opisanego niżej.',
    sections: [
      { field: f('swiadczenie', 'Świadczenie', 'Co, kiedy i komu świadczyłeś (np. przelew z datą i tytułem).'), heading: 'Świadczenie' },
      {
        field: f('podstawa', 'Dlaczego świadczenie było nienależne', 'Wybierz sytuację z art. 410 § 2 KC.', 'select', [
          'nie byłem w ogóle zobowiązany',
          'nie byłem zobowiązany względem tej osoby',
          'podstawa świadczenia odpadła',
          'zamierzony cel świadczenia nie został osiągnięty',
          'czynność prawna zobowiązująca do świadczenia była nieważna'
        ])
      },
      { field: f('terminZwrotu', 'Termin zwrotu', 'Np. 14 dni od doręczenia wezwania.', 'text') },
      { field: RACHUNEK }
    ],
    requests: ['zwrot świadczenia wskazanego wyżej w terminie wskazanym wyżej na podany rachunek bankowy'],
    note: 'Brak zwrotu w terminie pozwala skierować sprawę do sądu.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Rodzinne (KRO) ———
  buildTemplate({
    id: 'rod-ustalenie-ojcostwa',
    category: 'Rodzinne',
    title: 'Pozew o ustalenie ojcostwa',
    description: 'Sądowe ustalenie ojcostwa, gdy nie działa domniemanie pochodzenia od męża matki (art. 72 i 84 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('72'), kro('73'), kro('84'), kro('85'), kro('93'), kpc('17'), kpc('32')],
    authority:
      'Sąd rejonowy (wydział rodzinny) — sprawy o ustalenie pochodzenia dziecka są wyłączone z właściwości sądów okręgowych (art. 17 pkt 1 KPC). Powództwo można wytoczyć według miejsca zamieszkania uprawnionego (art. 32 KPC).',
    deadline:
      'Matka ani domniemany ojciec nie mogą wytoczyć powództwa o ustalenie ojcostwa po osiągnięciu przez dziecko pełnoletności (art. 84 § 2 KRO). Termin dla dziecka — sprawdź aktualny przepis.',
    risk: 'high',
    attachments: ['Odpis zupełny aktu urodzenia dziecka', 'Dowody kontaktów stron w okresie poczęcia (korespondencja, zdjęcia, świadkowie)', 'Odpis pozwu dla pozwanego'],
    checklist: [
      'Ustalenie jest możliwe, gdy nie zachodzi domniemanie, że ojcem jest mąż matki, albo zostało ono obalone (art. 72 § 1 KRO).',
      'Jeżeli mężczyzna się zgadza, szybszą drogą jest uznanie ojcostwa przed kierownikiem USC (art. 73 KRO). W toku sprawy o ustalenie uznanie nie jest możliwe (art. 72 § 2 KRO).',
      'Domniemanie z art. 85 § 1 KRO dotyczy obcowania między 300. a 181. dniem przed urodzeniem dziecka — podaj fakty, nie oceny.',
      'Razem z ustaleniem możesz dochodzić roszczeń związanych, np. alimentów (art. 32 KPC) — ustal to z prawnikiem.',
      'Sąd może w wyroku orzec o władzy rodzicielskiej (art. 93 § 2 KRO).',
      FEE
    ],
    heading: 'POZEW O USTALENIE OJCOSTWA',
    intro: 'Na podstawie art. 72 § 1 i art. 84 Kodeksu rodzinnego i opiekuńczego wnoszę pozew o ustalenie ojcostwa.',
    sections: [
      { field: f('pozwany', 'Pozwany (domniemany ojciec)', 'Imię, nazwisko i adres. Nie wpisuj danych, których nie znasz.'), heading: 'Pozwany' },
      { field: f('dziecko', 'Dziecko', 'Imię, nazwisko, data i miejsce urodzenia dziecka.'), heading: 'Dziecko' },
      { field: f('okolicznosci', 'Okoliczności', 'Fakty o związku stron w okresie poczęcia. Bez ocen.'), heading: 'Uzasadnienie' },
      { field: f('dowody', 'Dowody', 'Świadkowie, dokumenty; wniosek o opinię biegłego z badań DNA.'), heading: 'Dowody' }
    ],
    requests: [
      'ustalenie, że pozwany jest ojcem dziecka wskazanego wyżej',
      'przeprowadzenie dowodu z opinii biegłego z zakresu badań genetycznych (DNA)',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod-zaprzeczenie-ojcostwa',
    category: 'Rodzinne',
    title: 'Pozew męża matki o zaprzeczenie ojcostwa',
    description: 'Obalenie domniemania, że mąż matki jest ojcem dziecka (art. 62, 63 i 67 KRO). Inne terminy mają matka (art. 69 KRO) i dziecko (art. 70 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('62'), kro('63'), kro('66'), kro('67'), kro('69'), kro('70'), kro('99'), kpc('17')],
    authority: 'Sąd rejonowy (wydział rodzinny) — sprawy o zaprzeczenie pochodzenia dziecka są wyłączone z właściwości sądów okręgowych (art. 17 pkt 1 KPC).',
    deadline:
      'Mąż matki może wytoczyć powództwo w ciągu roku od dnia, w którym dowiedział się, że dziecko od niego nie pochodzi, nie później jednak niż do dnia osiągnięcia przez dziecko pełnoletności (art. 63 KRO). Przegapienie terminu zamyka tę drogę.',
    risk: 'high',
    attachments: ['Odpis zupełny aktu urodzenia dziecka', 'Odpis aktu małżeństwa', 'Dowody, kiedy dowiedziałeś się o pochodzeniu dziecka', 'Odpisy pozwu dla pozwanych'],
    checklist: [
      'Termin roczny liczysz od dnia, w którym dowiedziałeś się, że dziecko od Ciebie nie pochodzi — udokumentuj tę datę.',
      'Pozew kierujesz przeciwko dziecku i matce, a jeżeli matka nie żyje — przeciwko dziecku (art. 66 KRO).',
      'Musisz wykazać, że nie jesteś ojcem dziecka (art. 67 KRO); zwykle służy temu opinia z badań DNA.',
      'Gdy żadne z rodziców nie może reprezentować dziecka, sąd opiekuńczy ustanawia reprezentanta dziecka (art. 99 § 1 KRO).',
      FEE
    ],
    heading: 'POZEW O ZAPRZECZENIE OJCOSTWA',
    intro: 'Na podstawie art. 63 i art. 67 Kodeksu rodzinnego i opiekuńczego wnoszę pozew o zaprzeczenie ojcostwa.',
    sections: [
      { field: f('pozwani', 'Pozwani (dziecko i matka)', 'Imiona, nazwiska i adresy dziecka oraz matki.'), heading: 'Pozwani' },
      { field: f('malzenstwo', 'Małżeństwo i urodzenie dziecka', 'Data zawarcia małżeństwa, data urodzenia dziecka, ewentualnie data rozwodu.'), heading: 'Domniemanie ojcostwa' },
      { field: f('wiedza', 'Kiedy dowiedziałeś się', 'Data i okoliczności, w których dowiedziałeś się, że dziecko od Ciebie nie pochodzi.'), heading: 'Zachowanie terminu' },
      { field: f('dowody', 'Dowody', 'Dokumenty, świadkowie; wniosek o opinię biegłego z badań DNA.'), heading: 'Dowody' }
    ],
    requests: [
      'zaprzeczenie, że powód jest ojcem dziecka wskazanego wyżej',
      'przeprowadzenie dowodu z opinii biegłego z zakresu badań genetycznych (DNA)',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod-wladza-rodzicielska-zmiana',
    category: 'Rodzinne',
    title: 'Wniosek o zmianę rozstrzygnięcia o władzy rodzicielskiej',
    description: 'Sąd opiekuńczy może zmienić orzeczenie o władzy rodzicielskiej i sposobie jej wykonywania, jeżeli wymaga tego dobro dziecka (art. 106 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('95'), kro('106'), kro('107'), kpc('568'), kpc('569')],
    authority: 'Sąd opiekuńczy, czyli sąd rodzinny (art. 568 KPC), miejsca zamieszkania dziecka (art. 569 § 1 KPC).',
    deadline: 'Brak terminu — sąd może zmienić orzeczenie, jeżeli wymaga tego dobro dziecka (art. 106 KRO).',
    risk: 'high',
    attachments: ['Odpis orzeczenia, które ma zostać zmienione', 'Odpis aktu urodzenia dziecka', 'Dowody zmiany okoliczności (szkoła, lekarz, korespondencja)'],
    checklist: [
      'Wskaż, co i kiedy orzeczono (wyrok rozwodowy, separacyjny albo postanowienie sądu opiekuńczego) i podaj sygnaturę.',
      'Opisz zmianę okoliczności od poprzedniego orzeczenia — fakty, daty, dowody.',
      'Pisemne porozumienie rodziców zgodne z dobrem dziecka sąd uwzględnia (art. 107 § 1 KRO).',
      'Władza rodzicielska ma być wykonywana tak, jak wymaga dobro dziecka (art. 95 § 3 KRO) — to kryterium oceny wniosku.',
      'Jeżeli dziecku grozi niebezpieczeństwo, dzwoń pod 112 — wniosek do sądu nie zastępuje interwencji.'
    ],
    heading: 'WNIOSEK O ZMIANĘ ORZECZENIA O WŁADZY RODZICIELSKIEJ',
    intro: 'Na podstawie art. 106 Kodeksu rodzinnego i opiekuńczego wnoszę o zmianę orzeczenia o władzy rodzicielskiej nad dzieckiem wskazanym niżej.',
    sections: [
      { field: f('dziecko', 'Dziecko', 'Imię, nazwisko i data urodzenia dziecka.'), heading: 'Dziecko' },
      { field: f('uczestnik', 'Drugi rodzic (uczestnik)', 'Imię, nazwisko i adres drugiego rodzica.'), heading: 'Uczestnik' },
      { field: f('dotychczas', 'Dotychczasowe orzeczenie', 'Co sąd orzekł o władzy rodzicielskiej i kontaktach.'), heading: 'Dotychczasowe rozstrzygnięcie' },
      { field: f('zmiana', 'Wnioskowana zmiana', 'Jak ma brzmieć nowe rozstrzygnięcie.'), heading: 'Żądanie' },
      { field: f('dobroDziecka', 'Dobro dziecka', 'Fakty, które pokazują, że zmiana jest potrzebna dla dobra dziecka.'), heading: 'Uzasadnienie' }
    ],
    requests: ['zmianę orzeczenia o władzy rodzicielskiej w sposób wskazany wyżej', 'przeprowadzenie dowodów wskazanych w uzasadnieniu'],
    note: LAWYER,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod-rozdzielnosc-majatkowa',
    category: 'Rodzinne',
    title: 'Pozew o ustanowienie rozdzielności majątkowej',
    description: 'Z ważnych powodów każdy z małżonków może żądać ustanowienia przez sąd rozdzielności majątkowej (art. 52 § 1 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('52'), kro('47'), kpc('187')],
    authority: 'Sąd — właściwość rzeczową i miejscową sprawdź w aktualnym KPC; ePapug jej nie przesądza.',
    deadline:
      'Brak terminu na wniesienie pozwu. Rozdzielność powstaje z dniem oznaczonym w wyroku; w wyjątkowych wypadkach sąd może ustanowić ją z dniem wcześniejszym niż dzień wytoczenia powództwa (art. 52 § 2 KRO).',
    risk: 'high',
    attachments: ['Odpis skrócony aktu małżeństwa', 'Dowody ważnych powodów (np. dokumenty długów, korespondencja)', 'Odpis pozwu dla pozwanego'],
    checklist: [
      'Jeżeli małżonek się zgadza, rozdzielność można ustanowić umową u notariusza, bez sądu (art. 47 § 1 KRO).',
      'Wykaż ważne powody faktami: np. długotrwałe życie w rozłączeniu, trwonienie majątku, długi małżonka.',
      'Jeżeli żądasz rozdzielności z datą wsteczną, uzasadnij wyjątkowy wypadek (art. 52 § 2 KRO).',
      'Wierzyciel jednego z małżonków może żądać rozdzielności na innej podstawie (art. 52 § 1a KRO) — to nie ten wzór.',
      FEE
    ],
    heading: 'POZEW O USTANOWIENIE ROZDZIELNOŚCI MAJĄTKOWEJ',
    intro: 'Na podstawie art. 52 § 1 Kodeksu rodzinnego i opiekuńczego wnoszę o ustanowienie rozdzielności majątkowej między mną a pozwanym małżonkiem.',
    sections: [
      { field: f('pozwany', 'Pozwany (małżonek)', 'Imię, nazwisko i adres małżonka.'), heading: 'Pozwany' },
      { field: f('malzenstwo', 'Małżeństwo', 'Data i miejsce zawarcia małżeństwa (urząd stanu cywilnego).'), heading: 'Małżeństwo' },
      { field: f('waznePowody', 'Ważne powody', 'Fakty uzasadniające rozdzielność, z datami i dowodami.'), heading: 'Ważne powody' },
      { field: f('dzienRozdzielnosci', 'Dzień powstania rozdzielności', 'Data, od której żądasz rozdzielności (zwykle dzień wyroku).', 'text') }
    ],
    requests: ['ustanowienie rozdzielności majątkowej między stronami z dniem wskazanym wyżej', 'zasądzenie kosztów postępowania według norm przepisanych'],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod-podzial-majatku',
    category: 'Rodzinne',
    title: 'Wniosek o podział majątku wspólnego po ustaniu wspólności',
    description: 'Podział majątku małżonków po rozwodzie, separacji albo ustanowieniu rozdzielności. Do podziału stosuje się odpowiednio przepisy o dziale spadku (art. 46 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('43'), kro('46'), kpc('566'), kpc('567')],
    authority: 'Sąd miejsca położenia majątku, a gdy wspólność ustała przez śmierć jednego z małżonków — sąd spadku (art. 566 KPC).',
    deadline: 'Brak ustawowego terminu na złożenie wniosku o podział. Terminy dla roszczeń o zwrot nakładów i wydatków — sprawdź aktualny przepis.',
    risk: 'high',
    attachments: ['Odpis wyroku rozwodowego, separacyjnego albo o rozdzielności z klauzulą prawomocności', 'Dokumenty składników majątku (odpis księgi wieczystej, dowód rejestracyjny, umowy)', 'Wyceny lub dowody wartości', 'Odpis wniosku dla uczestnika'],
    checklist: [
      'Oboje małżonkowie mają równe udziały w majątku wspólnym (art. 43 § 1 KRO).',
      'Nierówne udziały sąd ustala tylko z ważnych powodów, z uwzględnieniem stopnia przyczynienia się do powstania majątku (art. 43 § 2 KRO).',
      'Sąd rozstrzyga także o wydatkach i nakładach z majątku wspólnego na majątek osobisty i odwrotnie (art. 567 § 1 KPC).',
      'Majątek możecie podzielić także umową — formę sprawdź z notariuszem lub prawnikiem.',
      FEE
    ],
    heading: 'WNIOSEK O PODZIAŁ MAJĄTKU WSPÓLNEGO',
    intro: 'Na podstawie art. 46 Kodeksu rodzinnego i opiekuńczego oraz art. 567 Kodeksu postępowania cywilnego wnoszę o podział majątku wspólnego.',
    sections: [
      { field: f('uczestnik', 'Uczestnik (były małżonek)', 'Imię, nazwisko i adres.'), heading: 'Uczestnik' },
      { field: f('ustanie', 'Ustanie wspólności', 'Kiedy i jak ustała wspólność: rozwód, separacja, rozdzielność — z sygnaturą i datą prawomocności.'), heading: 'Ustanie wspólności' },
      { field: f('sklad', 'Skład i wartość majątku', 'Wymień składniki majątku wspólnego z wartością każdego.'), heading: 'Skład majątku wspólnego' },
      { field: f('sposob', 'Proponowany sposób podziału', 'Kto ma otrzymać które składniki i ewentualne spłaty.'), heading: 'Sposób podziału' },
      { field: f('udzialy', 'Udziały', 'Czy żądasz nierównych udziałów i z jakich ważnych powodów. Jeżeli nie — wpisz „równe udziały”.'), heading: 'Udziały' },
      { field: f('naklady', 'Nakłady i wydatki', 'Nakłady z majątku wspólnego na osobisty i odwrotnie. Jeżeli brak — wpisz „brak”.'), heading: 'Nakłady i wydatki' }
    ],
    requests: [
      'ustalenie, że w skład majątku wspólnego wchodzą składniki wskazane wyżej',
      'dokonanie podziału majątku wspólnego w sposób wskazany wyżej',
      'rozliczenie nakładów i wydatków wskazanych wyżej'
    ],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod-zezwolenie-majatek-dziecka',
    category: 'Rodzinne',
    title: 'Wniosek o zezwolenie sądu opiekuńczego na czynność dotyczącą majątku dziecka',
    description: 'Rodzice nie mogą bez zezwolenia sądu opiekuńczego dokonywać czynności przekraczających zakres zwykłego zarządu majątkiem dziecka (art. 101 § 3 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('101'), kro('98'), kpc('568'), kpc('569'), kc('1015')],
    authority: 'Sąd opiekuńczy, czyli sąd rodzinny (art. 568 KPC), miejsca zamieszkania dziecka (art. 569 § 1 KPC); w przypadkach wskazanych w KPC — sąd spadku (art. 101 § 3 KRO).',
    deadline:
      'Brak terminu na wniosek, ale zezwolenie musi zostać wydane przed dokonaniem czynności (art. 101 § 3 KRO). Przy odrzuceniu spadku pilnuj terminu sześciu miesięcy z art. 1015 § 1 KC.',
    risk: 'high',
    attachments: ['Odpis aktu urodzenia dziecka', 'Dokumenty dotyczące składnika majątku (np. odpis księgi wieczystej, akt poświadczenia dziedziczenia)', 'Projekt umowy lub wycena, jeżeli dotyczy'],
    checklist: [
      'Czynności przekraczające zwykły zarząd to np. sprzedaż mieszkania dziecka, obciążenie hipoteką, odrzucenie spadku w imieniu dziecka.',
      'Wykaż, że czynność leży w interesie dziecka i wskaż, co stanie się z uzyskanymi pieniędzmi.',
      'Rodzic nie może reprezentować dziecka przy czynności między dzieckiem a sobą lub swoim małżonkiem (art. 98 § 2 KRO).',
      'Odrzucenie spadku: złożenie wniosku o zezwolenie zawiesza bieg terminu do złożenia oświadczenia (art. 1015 KC) — sprawdź szczegóły z prawnikiem.',
      LAWYER
    ],
    heading: 'WNIOSEK O ZEZWOLENIE NA DOKONANIE CZYNNOŚCI',
    intro: 'Na podstawie art. 101 § 3 Kodeksu rodzinnego i opiekuńczego wnoszę o zezwolenie na dokonanie w imieniu małoletniego czynności opisanej niżej.',
    sections: [
      { field: f('dziecko', 'Dziecko', 'Imię, nazwisko, data urodzenia i adres dziecka.'), heading: 'Małoletni' },
      { field: f('drugiRodzic', 'Drugi rodzic', 'Dane drugiego rodzica i jego stanowisko (zgoda albo sprzeciw).'), heading: 'Uczestnik' },
      { field: f('czynnosc', 'Czynność', 'Jaka czynność, jakiego składnika majątku dotyczy, za jaką cenę lub na jakich warunkach.'), heading: 'Czynność' },
      { field: f('interes', 'Interes dziecka', 'Dlaczego czynność jest korzystna dla dziecka i jak zostaną zabezpieczone środki.'), heading: 'Uzasadnienie' }
    ],
    requests: ['udzielenie zezwolenia na dokonanie w imieniu małoletniego czynności wskazanej wyżej'],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Gospodarcze (KSH, Prawo przedsiębiorców) ———
  buildTemplate({
    id: 'biz-ksh-kontrola-wspolnika',
    category: 'Gospodarcze',
    title: 'Żądanie wglądu w księgi i wyjaśnień — prawo kontroli wspólnika sp. z o.o.',
    description: 'Wspólnik może w każdym czasie przeglądać księgi i dokumenty spółki oraz żądać wyjaśnień od zarządu (art. 212 § 1 KSH).',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('212')],
    authority: 'Zarząd spółki z ograniczoną odpowiedzialnością.',
    deadline:
      'Wgląd i wyjaśnienia — w każdym czasie (art. 212 § 1 KSH). Po odmowie: uchwała wspólników w terminie miesiąca od zgłoszenia żądania (art. 212 § 3 KSH), a wniosek do sądu rejestrowego w terminie siedmiu dni od otrzymania zawiadomienia o uchwale albo od upływu terminu na jej powzięcie (art. 212 § 4 KSH).',
    risk: 'standard',
    attachments: ['Dokument potwierdzający status wspólnika (np. odpis z KRS, lista wspólników)', 'Upoważnienie dla osoby towarzyszącej, jeżeli dotyczy'],
    checklist: [
      'Wskaż konkretnie, które księgi, dokumenty lub wyjaśnienia Cię interesują.',
      'Zarząd może odmówić przy uzasadnionej obawie wykorzystania informacji sprzecznie z interesem spółki (art. 212 § 2 KSH).',
      'Po odmowie możesz żądać rozstrzygnięcia uchwałą wspólników (art. 212 § 3 KSH).',
      'Pilnuj siedmiodniowego terminu na wniosek do sądu rejestrowego (art. 212 § 4 KSH).',
      'Sprawdź umowę spółki — może zawierać postanowienia o prawie kontroli.'
    ],
    heading: 'ŻĄDANIE UDOSTĘPNIENIA KSIĄG I DOKUMENTÓW ORAZ UDZIELENIA WYJAŚNIEŃ',
    intro: 'Jako wspólnik spółki wskazanej niżej, na podstawie art. 212 § 1 Kodeksu spółek handlowych żądam udostępnienia do wglądu ksiąg i dokumentów spółki oraz udzielenia wyjaśnień.',
    sections: [
      { field: f('spolka', 'Spółka', 'Pełna nazwa spółki i numer KRS.', 'text'), heading: 'Spółka' },
      { field: f('zakres', 'Zakres żądania', 'Księgi, dokumenty i pytania do zarządu — w punktach.'), heading: 'Zakres' },
      { field: f('osoba', 'Osoba upoważniona', 'Dane osoby, która będzie Ci towarzyszyć. Jeżeli nikt — wpisz „brak”.', 'text') },
      { field: f('terminWgladu', 'Proponowany termin i miejsce wglądu', 'Np. data, godzina, siedziba spółki.', 'text') }
    ],
    requests: ['udostępnienie do wglądu ksiąg i dokumentów wskazanych wyżej', 'udzielenie wyjaśnień w zakresie wskazanym wyżej'],
    note: 'Zachowaj dowód doręczenia żądania zarządowi — od niego liczą się terminy z art. 212 § 3 KSH.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz-ksh-zwolanie-zgromadzenia',
    category: 'Gospodarcze',
    title: 'Żądanie zwołania nadzwyczajnego zgromadzenia wspólników',
    description: 'Wspólnicy reprezentujący co najmniej jedną dziesiątą kapitału zakładowego mogą żądać zwołania nadzwyczajnego zgromadzenia (art. 236 § 1 KSH).',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('235'), ksh('236'), ksh('237')],
    authority: 'Zarząd spółki z ograniczoną odpowiedzialnością.',
    deadline:
      'Żądanie należy złożyć na piśmie zarządowi najpóźniej na miesiąc przed proponowanym terminem zgromadzenia wspólników (art. 236 § 1 KSH). Jeżeli w ciągu dwóch tygodni zgromadzenie nie zostanie zwołane, sąd rejestrowy może upoważnić wspólnika do jego zwołania (art. 237 § 1 KSH).',
    risk: 'standard',
    attachments: ['Dokument potwierdzający udział w kapitale zakładowym (lista wspólników, odpis z KRS)', 'Projekty uchwał, jeżeli są przygotowane'],
    checklist: [
      'Sprawdź, czy reprezentujesz co najmniej 1/10 kapitału zakładowego — samodzielnie albo z innymi wspólnikami.',
      'Wymień sprawy, które mają się znaleźć w porządku obrad.',
      'Zachowaj dowód doręczenia — od niego biegną dwa tygodnie z art. 237 § 1 KSH.',
      'Zgromadzenie zwołuje zarząd (art. 235 § 1 KSH); umowa spółki może przyznać to prawo także innym osobom (art. 235 § 3 KSH).'
    ],
    heading: 'ŻĄDANIE ZWOŁANIA NADZWYCZAJNEGO ZGROMADZENIA WSPÓLNIKÓW',
    intro: 'Na podstawie art. 236 § 1 Kodeksu spółek handlowych żądam zwołania nadzwyczajnego zgromadzenia wspólników spółki wskazanej niżej i umieszczenia w porządku obrad spraw wskazanych niżej.',
    sections: [
      { field: f('spolka', 'Spółka', 'Pełna nazwa spółki i numer KRS.', 'text'), heading: 'Spółka' },
      { field: f('udzial', 'Udział w kapitale zakładowym', 'Jaką część kapitału reprezentujesz (sam lub z innymi wspólnikami — wymień ich).'), heading: 'Uprawnienie' },
      { field: f('porzadek', 'Proponowany porządek obrad', 'Sprawy do rozpatrzenia, w punktach.'), heading: 'Porządek obrad' },
      { field: f('terminZgromadzenia', 'Proponowany termin zgromadzenia', 'Data co najmniej miesiąc od złożenia żądania.', 'text') }
    ],
    requests: ['zwołanie nadzwyczajnego zgromadzenia wspólników na termin wskazany wyżej', 'umieszczenie w porządku obrad spraw wskazanych wyżej'],
    note: 'Żądanie podpisują wszyscy wspólnicy, którzy je składają.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz-ksh-uchylenie-uchwaly',
    category: 'Gospodarcze',
    title: 'Pozew o uchylenie uchwały wspólników sp. z o.o.',
    description: 'Uchwała sprzeczna z umową spółki bądź dobrymi obyczajami i godząca w interesy spółki lub mająca na celu pokrzywdzenie wspólnika (art. 249 § 1 KSH).',
    sourceUrl: KSH,
    sourceLabel: KSH_LABEL,
    legalBasis: [ksh('249'), ksh('250'), ksh('251'), ksh('252'), kpc('187')],
    authority: 'Sąd (wydział gospodarczy) — właściwość rzeczową i miejscową sprawdź w aktualnym KPC. Pozwaną jest spółka (art. 249 § 1 KSH).',
    deadline:
      'Powództwo należy wnieść w terminie miesiąca od dnia otrzymania wiadomości o uchwale, nie później jednak niż w terminie sześciu miesięcy od dnia powzięcia uchwały (art. 251 KSH).',
    risk: 'high',
    attachments: ['Odpis uchwały lub protokołu zgromadzenia', 'Dowód zgłoszenia sprzeciwu do protokołu, jeżeli dotyczy', 'Umowa spółki', 'Odpis pozwu dla pozwanej spółki'],
    checklist: [
      'Legitymację do powództwa określa art. 250 KSH, np. wspólnik, który głosował przeciwko uchwale, a po jej powzięciu zażądał zaprotokołowania sprzeciwu.',
      'Uchwała sprzeczna z ustawą to inna sprawa — powództwo o stwierdzenie nieważności (art. 252 KSH) ma inne terminy.',
      'Wykaż obie przesłanki: sprzeczność z umową spółki lub dobrymi obyczajami oraz godzenie w interes spółki lub cel pokrzywdzenia wspólnika.',
      'Zaskarżenie nie wstrzymuje postępowania rejestrowego (art. 249 § 2 KSH).',
      FEE
    ],
    heading: 'POZEW O UCHYLENIE UCHWAŁY WSPÓLNIKÓW',
    intro: 'Na podstawie art. 249 § 1 Kodeksu spółek handlowych wnoszę pozew o uchylenie uchwały wspólników wskazanej niżej.',
    sections: [
      { field: f('pozwanaSpolka', 'Pozwana spółka', 'Pełna nazwa, siedziba, adres i numer KRS.'), heading: 'Pozwana' },
      { field: f('uchwala', 'Uchwała', 'Data zgromadzenia, numer i treść uchwały.'), heading: 'Zaskarżona uchwała' },
      { field: f('legitymacja', 'Prawo do powództwa', 'Która sytuacja z art. 250 KSH Ciebie dotyczy — z faktami.'), heading: 'Legitymacja' },
      { field: f('zarzuty', 'Zarzuty', 'Dlaczego uchwała jest sprzeczna z umową lub dobrymi obyczajami i godzi w interes spółki albo ma pokrzywdzić wspólnika.'), heading: 'Uzasadnienie' },
      { field: f('wiadomosc', 'Kiedy dowiedziałeś się o uchwale', 'Data otrzymania wiadomości o uchwale — od niej biegnie termin miesiąca.', 'text') }
    ],
    requests: ['uchylenie uchwały wskazanej wyżej', 'zasądzenie od pozwanej kosztów postępowania według norm przepisanych'],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz-pp-zawieszenie',
    category: 'Gospodarcze',
    title: 'Zawieszenie lub wznowienie działalności gospodarczej — pismo przewodnie',
    description: 'Przedsiębiorca niezatrudniający pracowników może zawiesić wykonywanie działalności (art. 22–25 Prawa przedsiębiorców). Wniosek składa się na urzędowym formularzu; to pismo jest przewodnie.',
    sourceUrl: PP,
    sourceLabel: PP_LABEL,
    legalBasis: [pp('22'), pp('23'), pp('24'), pp('25')],
    authority: 'CEIDG (wniosek elektroniczny lub w urzędzie gminy) albo — dla spółek — sąd rejestrowy. Tryb złożenia sprawdź na stronie biznes.gov.pl; ePapug nie wysyła wniosków.',
    deadline:
      'Przedsiębiorca wpisany do CEIDG może zawiesić działalność na czas nieokreślony albo określony, nie krótszy niż 30 dni; wpisany do KRS — na okres od 30 dni do 24 miesięcy (art. 23 ust. 1–2 Prawa przedsiębiorców).',
    risk: 'standard',
    attachments: ['Wypełniony urzędowy wniosek (CEIDG albo KRS)'],
    checklist: [
      'Zawiesić może przedsiębiorca niezatrudniający pracowników albo zatrudniający wyłącznie pracowników na urlopach wymienionych w art. 22 ust. 2.',
      'Okres zawieszenia biegnie od dnia wskazanego we wniosku (art. 24 ust. 2).',
      'W czasie zawieszenia nie wolno wykonywać działalności ani osiągać bieżących przychodów z niej (art. 25 ust. 1).',
      'Możesz wykonywać czynności niezbędne do zachowania źródła przychodów i przyjmować należności (art. 25 ust. 2).',
      'Skutki w ZUS i podatkach sprawdź w aktualnych przepisach o ubezpieczeniach społecznych i podatkach.'
    ],
    heading: 'PISMO PRZEWODNIE — ZAWIESZENIE LUB WZNOWIENIE DZIAŁALNOŚCI',
    intro: 'Na podstawie art. 23 i art. 24 Prawa przedsiębiorców przekazuję wniosek dotyczący zawieszenia albo wznowienia wykonywania działalności gospodarczej.',
    sections: [
      { field: f('przedsiebiorca', 'Przedsiębiorca', 'Firma, NIP, numer KRS (jeżeli dotyczy).', 'text'), heading: 'Przedsiębiorca' },
      { field: f('rodzajWniosku', 'Rodzaj wniosku', 'Wybierz, czego dotyczy wniosek.', 'select', ['zawieszenie wykonywania działalności', 'wznowienie wykonywania działalności']) },
      { field: f('okres', 'Okres', 'Data początku i — jeżeli określony — końca zawieszenia; przy wznowieniu: data wznowienia.', 'text') },
      { field: f('pracownicy', 'Oświadczenie o pracownikach', 'Np. „nie zatrudniam pracowników” albo „zatrudniam wyłącznie pracowników na urlopach z art. 22 ust. 2”.') }
    ],
    requests: ['wpisanie informacji wskazanej wyżej do właściwego rejestru'],
    note: 'Pismo przewodnie nie zastępuje urzędowego formularza.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),
  buildTemplate({
    id: 'biz-pp-sprzeciw-kontrola',
    category: 'Gospodarcze',
    title: 'Sprzeciw wobec podjęcia i wykonywania kontroli przedsiębiorcy',
    description: 'Sprzeciw wobec czynności kontrolnych podjętych z naruszeniem m.in. art. 48 lub art. 54 Prawa przedsiębiorców (art. 59).',
    sourceUrl: PP,
    sourceLabel: PP_LABEL,
    legalBasis: [pp('59'), pp('48'), pp('54')],
    authority: 'Organ kontroli, którego czynności sprzeciw dotyczy; o wniesieniu sprzeciwu zawiadamiasz na piśmie kontrolującego (art. 59 ust. 3).',
    deadline:
      'Sprzeciw wnosi się w terminie 3 dni roboczych od dnia wszczęcia kontroli przez organ kontroli lub wystąpienia przesłanki do wniesienia sprzeciwu (art. 59 ust. 4 Prawa przedsiębiorców).',
    risk: 'elevated',
    attachments: ['Kopia upoważnienia do kontroli', 'Kopia zawiadomienia o zamiarze wszczęcia kontroli albo informacja o jego braku', 'Kopia zawiadomienia kontrolującego o wniesieniu sprzeciwu'],
    checklist: [
      'Sprzeciw wymaga uzasadnienia — wskaż konkretny naruszony przepis (art. 59 ust. 1).',
      'Typowe podstawy: brak zawiadomienia o zamiarze kontroli albo wszczęcie poza terminem 7–30 dni (art. 48), równoczesne kontrole (art. 54).',
      'Wniesienie sprzeciwu zwykle wstrzymuje czynności kontrolne (art. 59 ust. 5), ale nie w przypadkach z art. 59 ust. 5a.',
      'Organ może zabezpieczyć dowody na czas rozpatrzenia sprzeciwu (art. 59 ust. 6).',
      'Policz 3 dni robocze — weekendy i święta się nie liczą.'
    ],
    heading: 'SPRZECIW WOBEC PODJĘCIA I WYKONYWANIA KONTROLI',
    intro: 'Na podstawie art. 59 ust. 1 Prawa przedsiębiorców wnoszę sprzeciw wobec podjęcia i wykonywania czynności kontrolnych opisanych niżej.',
    sections: [
      { field: f('kontrola', 'Kontrola', 'Organ, numer i data upoważnienia, data wszczęcia kontroli.'), heading: 'Kontrola' },
      { field: f('naruszenie', 'Naruszony przepis', 'Który przepis Prawa przedsiębiorców naruszono (np. art. 48 ust. 1, art. 54 ust. 1).', 'text') },
      { field: f('uzasadnienieSprzeciwu', 'Uzasadnienie', 'Fakty pokazujące naruszenie, z datami.'), heading: 'Uzasadnienie' }
    ],
    requests: ['uwzględnienie sprzeciwu i odstąpienie od czynności kontrolnych objętych sprzeciwem'],
    note: 'O wniesieniu sprzeciwu zawiadom na piśmie kontrolującego.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),

  // ——— Podatki (Ordynacja podatkowa) ———
  buildTemplate({
    id: 'pod-przywrocenie-terminu',
    category: 'Podatki',
    title: 'Wniosek o przywrócenie terminu w sprawie podatkowej',
    description: 'Przywrócenie terminu procesowego, jeżeli uchybienie nastąpiło bez winy strony (art. 162 Ordynacji podatkowej).',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('162'), op('163')],
    authority: 'Organ podatkowy właściwy w sprawie; o przywróceniu terminu do odwołania lub zażalenia postanawia organ odwoławczy (art. 163 Ordynacji podatkowej).',
    deadline:
      'Podanie należy wnieść w ciągu 7 dni od dnia ustania przyczyny uchybienia terminowi i jednocześnie dopełnić czynności, dla której był określony termin (art. 162 § 2 Ordynacji podatkowej).',
    risk: 'elevated',
    attachments: ['Dowody braku winy (np. zaświadczenie lekarskie)', 'Pismo, którego termin minął (np. odwołanie)'],
    checklist: [
      'Uprawdopodobnij, że uchybienie nastąpiło bez Twojej winy (art. 162 § 1).',
      'Dołącz pismo, którego dotyczył termin — wniosek bez niego jest niekompletny (art. 162 § 2).',
      'Termin 7 dni liczysz od ustania przyczyny, nie od pierwotnego terminu.',
      'Przywrócenie terminu do złożenia tego wniosku jest niedopuszczalne (art. 162 § 3).',
      'Na postanowienie w sprawie przywrócenia terminu służy zażalenie (art. 163 § 3).'
    ],
    heading: 'WNIOSEK O PRZYWRÓCENIE TERMINU',
    intro: 'Na podstawie art. 162 § 1 Ordynacji podatkowej wnoszę o przywrócenie terminu wskazanego niżej.',
    sections: [
      { field: f('uchybionyTermin', 'Uchybiony termin', 'Jaki termin minął (np. na odwołanie od decyzji z dnia …).', 'text') },
      { field: f('przyczyna', 'Przyczyna uchybienia', 'Okoliczności, które uniemożliwiły dotrzymanie terminu, i dlaczego nie ponosisz winy.'), heading: 'Brak winy' },
      { field: f('ustanie', 'Ustanie przyczyny', 'Dzień, w którym przyczyna ustała.', 'text') },
      { field: f('czynnosc', 'Dopełniana czynność', 'Jakie pismo składasz razem z wnioskiem.', 'text') }
    ],
    requests: ['przywrócenie terminu wskazanego wyżej', 'przyjęcie załączonego pisma jako złożonego w terminie'],
    note: 'Złóż wniosek razem z pismem, którego dotyczył termin.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'pod-odroczenie-terminu-48',
    category: 'Podatki',
    title: 'Wniosek o odroczenie terminu przewidzianego w przepisach prawa podatkowego',
    description:
      'Organ może odroczyć termin z przepisów prawa podatkowego w przypadkach uzasadnionych ważnym interesem podatnika lub interesem publicznym (art. 48 § 1 Ordynacji podatkowej). Odroczenie płatności podatku to inny wzór (art. 67a).',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('48')],
    authority: 'Organ podatkowy właściwy rzeczowo — sprawdź rozporządzenie wydane na podstawie art. 48 § 3 Ordynacji podatkowej.',
    deadline:
      'Złóż wniosek przed upływem terminu, którego dotyczy — sprawdź aktualny przepis. Odroczenie nie obejmuje terminów wymienionych w art. 48 § 1 Ordynacji podatkowej (m.in. art. 68–71 i art. 118).',
    risk: 'standard',
    attachments: ['Dowody ważnego interesu (np. dokumentacja choroby, zdarzenia losowego)'],
    checklist: [
      'Wskaż dokładnie, który termin i z jakiego przepisu chcesz odroczyć.',
      'Sprawdź, czy termin nie należy do wyjątków z art. 48 § 1 — tych nie można odroczyć.',
      'Opisz ważny interes podatnika albo interes publiczny faktami, nie ogólnikami.',
      'Jeżeli chodzi o zapłatę podatku, użyj wzoru o uldze z art. 67a (raty, odroczenie, umorzenie).'
    ],
    heading: 'WNIOSEK O ODROCZENIE TERMINU',
    intro: 'Na podstawie art. 48 § 1 Ordynacji podatkowej wnoszę o odroczenie terminu wskazanego niżej.',
    sections: [
      { field: f('termin', 'Termin do odroczenia', 'Jaki termin i z jakiego przepisu (np. termin złożenia zeznania).', 'text') },
      { field: f('nowyTermin', 'Proponowany nowy termin', 'Data, do której wnosisz o odroczenie.', 'text') },
      { field: f('interes', 'Ważny interes', 'Fakty uzasadniające odroczenie.'), heading: 'Uzasadnienie' }
    ],
    requests: ['odroczenie terminu wskazanego wyżej do dnia wskazanego wyżej'],
    note: 'Do czasu decyzji organu termin biegnie — nie zakładaj, że został odroczony.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'pod-zazalenie-postanowienie',
    category: 'Podatki',
    title: 'Zażalenie na postanowienie organu podatkowego',
    description: 'Zażalenie przysługuje na postanowienie wydane w toku postępowania, gdy ustawa tak stanowi (art. 236 Ordynacji podatkowej).',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('236'), op('237'), op('239'), op('223')],
    authority: 'Organ odwoławczy za pośrednictwem organu, który wydał postanowienie (art. 239 w zw. z art. 223 § 1 Ordynacji podatkowej) — sprawdź pouczenie.',
    deadline:
      'Zażalenie wnosi się w terminie 7 dni od dnia doręczenia postanowienia stronie (art. 236 § 2 Ordynacji podatkowej).',
    risk: 'elevated',
    attachments: ['Kopia zaskarżanego postanowienia', 'Dowody na poparcie zarzutów'],
    checklist: [
      'Sprawdź w pouczeniu, czy na to postanowienie służy zażalenie (art. 236 § 1).',
      'Postanowienie bez zażalenia zaskarżasz dopiero w odwołaniu od decyzji (art. 237).',
      'Termin 7 dni liczysz od doręczenia postanowienia.',
      'Do zażaleń stosuje się odpowiednio przepisy o odwołaniach (art. 239).'
    ],
    heading: 'ZAŻALENIE NA POSTANOWIENIE',
    intro: 'Na podstawie art. 236 § 1 Ordynacji podatkowej wnoszę zażalenie na postanowienie wskazane niżej.',
    sections: [
      { field: f('postanowienie', 'Postanowienie', 'Organ, data i przedmiot postanowienia.', 'text') },
      { field: f('dataDoreczenia', 'Data doręczenia', 'Dzień doręczenia postanowienia.', 'date') },
      { field: f('zarzuty', 'Zarzuty i uzasadnienie', 'Co jest błędne w postanowieniu — fakty i przepisy.'), heading: 'Uzasadnienie' },
      { field: f('wniosekZazalenia', 'Czego żądasz', 'Np. uchylenia postanowienia albo zmiany w określony sposób.', 'text') }
    ],
    requests: ['rozpoznanie zażalenia i rozstrzygnięcie zgodnie z żądaniem wskazanym wyżej'],
    note: 'Sprawdź pouczenie w postanowieniu — wskazuje organ i tryb.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'pod-wglad-akta',
    category: 'Podatki',
    title: 'Wniosek o wgląd w akta sprawy podatkowej i kopie dokumentów',
    description: 'Strona ma prawo wglądu w akta, sporządzania notatek, odpisów i kopii, także po zakończeniu postępowania (art. 178 Ordynacji podatkowej).',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('178'), op('179')],
    authority: 'Organ podatkowy prowadzący sprawę.',
    deadline: 'Brak terminu — prawo przysługuje również po zakończeniu postępowania (art. 178 § 1 Ordynacji podatkowej).',
    risk: 'standard',
    attachments: ['Pełnomocnictwo, jeżeli działa pełnomocnik'],
    checklist: [
      'Wgląd odbywa się w lokalu organu w obecności pracownika (art. 178 § 2) albo w systemie teleinformatycznym (art. 178 § 4).',
      'Możesz żądać kopii lub uwierzytelnionych odpisów (art. 178 § 3).',
      'Organ może wyłączyć dokumenty niejawne lub ze względu na interes publiczny; odmowa następuje postanowieniem, na które służy zażalenie (art. 179).',
      'Możesz robić kopie własnym telefonem lub aparatem (art. 178 § 1).'
    ],
    heading: 'WNIOSEK O UDOSTĘPNIENIE AKT SPRAWY',
    intro: 'Na podstawie art. 178 Ordynacji podatkowej wnoszę o udostępnienie akt sprawy wskazanej niżej.',
    sections: [
      { field: f('zakres', 'Zakres', 'Całe akta albo konkretne dokumenty.'), heading: 'Zakres' },
      {
        field: f('forma', 'Forma udostępnienia', 'Wybierz formę.', 'select', ['wgląd w lokalu organu', 'kopie akt sprawy', 'uwierzytelnione odpisy', 'udostępnienie w systemie teleinformatycznym'])
      },
      { field: f('terminWgladu', 'Proponowany termin', 'Np. dzień i godzina wizyty w urzędzie.', 'text') }
    ],
    requests: ['udostępnienie akt sprawy w zakresie i formie wskazanej wyżej'],
    note: 'Zabierz dokument tożsamości na wizytę w urzędzie.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'pod-ponaglenie',
    category: 'Podatki',
    title: 'Ponaglenie organu podatkowego (niezałatwienie sprawy w terminie)',
    description: 'Na niezałatwienie sprawy w terminie stronie służy ponaglenie do organu wyższego stopnia (art. 141 Ordynacji podatkowej). Terminy załatwienia: art. 139.',
    sourceUrl: OP,
    sourceLabel: OP_LABEL,
    legalBasis: [op('139'), op('140'), op('141')],
    authority: 'Organ podatkowy wyższego stopnia; w sprawach dyrektora KIS albo dyrektora izby administracji skarbowej — Szef KAS (art. 141 § 1 Ordynacji podatkowej).',
    deadline:
      'Ponaglenie przysługuje po upływie terminu załatwienia sprawy: co do zasady nie później niż w ciągu miesiąca, a sprawy szczególnie skomplikowanej – nie później niż w ciągu 2 miesięcy od dnia wszczęcia postępowania (art. 139 § 1 Ordynacji podatkowej); sprawdź też nowy termin z zawiadomienia (art. 140).',
    risk: 'standard',
    attachments: ['Kopia wniosku wszczynającego postępowanie', 'Kopie zawiadomień organu o zmianie terminu, jeżeli były'],
    checklist: [
      'Sprawdź, czy organ zawiadomił Cię o nowym terminie załatwienia sprawy (art. 140).',
      'Policz termin od dnia wszczęcia postępowania (art. 139 § 1).',
      'Opisz krótko przebieg sprawy i brak rozstrzygnięcia.',
      'Organ uznający ponaglenie wyznacza dodatkowy termin załatwienia sprawy (art. 141 § 2).'
    ],
    heading: 'PONAGLENIE',
    intro: 'Na podstawie art. 141 § 1 Ordynacji podatkowej wnoszę ponaglenie w związku z niezałatwieniem sprawy w terminie.',
    sections: [
      { field: f('organProwadzacy', 'Organ prowadzący sprawę', 'Nazwa i adres organu, który nie załatwił sprawy.', 'text') },
      { field: f('wszczecie', 'Wszczęcie postępowania', 'Data wniosku albo wszczęcia postępowania.', 'text') },
      { field: f('przebieg', 'Przebieg sprawy', 'Pisma, wezwania, odpowiedzi — krótko, z datami.'), heading: 'Przebieg sprawy' }
    ],
    requests: ['uznanie ponaglenia za uzasadnione i wyznaczenie dodatkowego terminu załatwienia sprawy'],
    note: 'Ponaglenie składasz do organu wyższego stopnia.',
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'oba'
  })
];
