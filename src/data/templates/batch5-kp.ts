import type { LetterTemplate, TemplateField } from '../../lib/types';
import { SN_II_PSK_79_24 } from '../case-anchors';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 5 (sesja 5, 2026-12-05): Kodeks pracy — roszczenia procesowe i wnioski pracownicze.
 *
 * Zasady partii:
 * - podstawą są wyłącznie artykuły obecne w public/corpus/acts/kp.json;
 * - artykuły z indeksem górnym są w korpusie scalone z artykułem bazowym, dlatego
 *   w polu `legalBasis` podajemy numer bazowy (np. „94”, „151”, „186”, „167”), a w treści
 *   pisma — numer z nawiasem (np. „art. 94[3]”, „art. 151[2]”), zgodnie z redakcją korpusu;
 * - nie podajemy kwot w złotych ani opłat; wysokość roszczenia ustala składający;
 * - wzory nie zastępują porady prawnej i nie przesądzają wyniku sprawy.
 */

const BATCH = '2026-12-05-s5';
const KP = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1245/text.pdf?type=T';
const KP_LABEL = 'Kodeks pracy — tekst jednolity Dz.U. 2026 poz. 1245 (API Sejmu)';

const kp = (article: string) => ({ actSlug: 'kp', actShort: 'Kodeks pracy', article });
const SEND =
  'Wyślij listem poleconym za potwierdzeniem odbioru albo złóż osobiście za potwierdzeniem; zachowaj kopię. ePapug niczego nie wysyła.';
const LAWYER = 'Sprawa wysokiego ryzyka — skonsultuj pismo z adwokatem lub radcą prawnym.';

function f(
  id: string,
  label: string,
  hint: string,
  type: TemplateField['type'] = 'textarea',
  options?: string[]
): TemplateField {
  return { id, label, hint, type, required: true, ...(options ? { options } : {}) };
}

export const BATCH5_KP: LetterTemplate[] = [
  // ——— Roszczenia o ustalenie i przywrócenie ———
  buildTemplate({
    id: 'praca5-pozew-ustalenie-stosunku-pracy',
    category: 'Praca',
    title: 'Pozew o ustalenie istnienia stosunku pracy',
    description:
      'Pozew o ustalenie, że zatrudnienie było stosunkiem pracy, mimo że strony podpisały umowę cywilnoprawną. O tym, czy istnieje stosunek pracy, decyduje sposób wykonywania pracy, a nie nazwa umowy (art. 22 § 1[1] Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('2'), kp('11'), kp('22'), kp('29')],
    authority:
      'Sąd rejonowy — sąd pracy właściwy ze względu na miejsce pracy. Właściwość i tryb sprawdź w aktualnym Kodeksie postępowania cywilnego.',
    deadline:
      'Brak ustawowego terminu na wniesienie pozwu o ustalenie stosunku pracy. Sprawdź, czy związane z zatrudnieniem roszczenia majątkowe nie są przedawnione (art. 291 § 1 Kodeksu pracy).',
    risk: 'high',
    attachments: [
      'Umowa cywilnoprawna, którą strony podpisały',
      'Dowody podporządkowania: korespondencja, grafiki, polecenia przełożonego',
      'Dowody wypłat i rozliczeń',
      'Dane świadków współpracujących z powodem',
      'Odpis pozwu i załączników dla pozwanego'
    ],
    checklist: [
      'Opisz, kto wyznaczał miejsce i czas pracy oraz kto wydawał bieżące polecenia.',
      'Wskaż, czy praca była wykonywana osobiście i pod kierownictwem pracodawcy (art. 22 § 1 Kodeksu pracy).',
      'Zbierz dowody, że ryzyko gospodarcze i odpowiedzialność za wynik nie obciążały Ciebie.',
      'Ustal okres, za który żądasz ustalenia — od niego zależą dalsze roszczenia.',
      'Sprawdź, czy nie doszło do przedawnienia roszczeń majątkowych (art. 291 § 1 Kodeksu pracy).',
      SEND
    ],
    heading: 'POZEW O USTALENIE ISTNIENIA STOSUNKU PRACY',
    intro:
      'Na podstawie art. 22 § 1 i § 1[1] oraz art. 2 Kodeksu pracy wnoszę o ustalenie, że w okresie wskazanym niżej łączył mnie z pozwanym stosunek pracy.',
    sections: [
      {
        field: f('okresWspolpracy', 'Okres współpracy', 'Podaj datę początkową i końcową albo „do nadal”.', 'text'),
        heading: 'Okres współpracy'
      },
      {
        field: f('charakterPracy', 'Charakter wykonywanej pracy', 'Jakie czynności wykonywałeś, w jakim miejscu i w jakich godzinach. Same fakty.'),
        heading: 'Charakter pracy'
      },
      {
        field: f('podporzadkowanie', 'Podporządkowanie', 'Kto wydawał polecenia, kto kontrolował obecność i sposób wykonania pracy, kto udzielał urlopów lub zwolnień.'),
        heading: 'Podporządkowanie'
      },
      {
        field: f('wynagrodzenie', 'Wynagrodzenie', 'Jak ustalano i wypłacano wynagrodzenie: stała kwota, stawka godzinowa, faktury. Wskaż dokumenty.'),
        heading: 'Wynagrodzenie'
      },
      {
        field: f('nazwaUmowy', 'Nazwa i treść podpisanej umowy', 'Podaj nazwę umowy oraz postanowienia, które w praktyce nie były przestrzegane.', 'text')
      },
      {
        field: f('dowody', 'Dowody', 'Wymień dokumenty, świadków i inne dowody oraz wskaż, co każdy z nich ma wykazać.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'ustalenie, że w okresie wskazanym wyżej między powodem a pozwanym istniał stosunek pracy',
      'przeprowadzenie dowodów wskazanych w pozwie',
      'zasądzenie od pozwanego kosztów postępowania według norm przepisanych'
    ],
    note:
      'Sąd bada rzeczywisty sposób wykonywania pracy, a nie nazwę umowy (art. 22 § 1[1] Kodeksu pracy). Ustalenie stosunku pracy ma skutki dla składek i stażu, dlatego zabezpiecz pełną dokumentację. ' +
      LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'praca5-pozew-przywrocenie-do-pracy',
    category: 'Praca',
    title: 'Pozew o przywrócenie do pracy po rozwiązaniu umowy bez wypowiedzenia',
    description:
      'Pozew pracownika, z którym pracodawca rozwiązał umowę bez wypowiedzenia z naruszeniem przepisów. Sąd orzeka o przywróceniu na poprzednich warunkach albo o odszkodowaniu (art. 56 § 1 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('45'), kp('47'), kp('51'), kp('56'), kp('264')],
    authority: 'Sąd rejonowy — sąd pracy właściwy ze względu na miejsce pracy.',
    deadline:
      '21 dni od dnia doręczenia zawiadomienia o rozwiązaniu umowy bez wypowiedzenia (art. 264 § 2 Kodeksu pracy). Termin jest zawity; jego uchybienie wymaga wniosku o przywrócenie (art. 265 Kodeksu pracy).',
    risk: 'high',
    attachments: [
      'Kopia zawiadomienia o rozwiązaniu umowy',
      'Dowód doręczenia zawiadomienia',
      'Kopia umowy o pracę',
      'Dokumenty potwierdzające zarzuty wobec pracodawcy',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Sprawdź datę doręczenia zawiadomienia i policz 21 dni (art. 264 § 2 Kodeksu pracy).',
      'Wskaż, jakie przepisy o rozwiązywaniu umów naruszono i jakie fakty to potwierdzają.',
      'Zdecyduj, czy żądasz przywrócenia do pracy, czy odszkodowania — sąd orzeka stosownie do żądania (art. 56 § 1 Kodeksu pracy).',
      'Przygotuj dokumenty o wynagrodzeniu, jeżeli dochodzisz także wynagrodzenia za czas pozostawania bez pracy (art. 47 Kodeksu pracy).',
      'Złóż pozew w sądzie pracy i zachowaj potwierdzenie.',
      LAWYER
    ],
    heading: 'POZEW O PRZYWRÓCENIE DO PRACY',
    intro:
      'Na podstawie art. 56 § 1 w związku z art. 45 § 1 Kodeksu pracy wnoszę o przywrócenie do pracy na poprzednich warunkach.',
    sections: [
      { field: f('dataRozwiazania', 'Data rozwiązania umowy', 'Data wskazana w zawiadomieniu pracodawcy.', 'date') },
      {
        field: f('dataDoreczenia', 'Data doręczenia zawiadomienia', 'Od tej daty liczy się 21 dni (art. 264 § 2 Kodeksu pracy).', 'date'
        )
      },
      {
        field: f('podstawaPodana', 'Podstawa wskazana przez pracodawcę', 'Przepis i przyczyna wskazane w zawiadomieniu. Jeżeli pracodawca ich nie podał — napisz to.', 'text')
      },
      {
        field: f('naruszenia', 'Naruszenia przepisów', 'Wskaż konkretne uchybienia: brak przyczyny, naruszenie procedury, zakaz wypowiedzenia, brak konsultacji.'),
        heading: 'Zarzuty'
      },
      {
        field: f('uzasadnienie', 'Uzasadnienie', 'Fakty i dowody do każdego zarzutu. Bez ogólnych ocen.'),
        heading: 'Uzasadnienie'
      },
      {
        field: f('dowody', 'Dowody', 'Dokumenty, świadkowie, korespondencja — wskaż, co każdy dowód ma wykazać.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'przywrócenie powoda do pracy u pozwanego na poprzednich warunkach',
      'zasądzenie wynagrodzenia za czas pozostawania bez pracy zgodnie z art. 47 Kodeksu pracy',
      'przeprowadzenie dowodów wskazanych w pozwie',
      'zasądzenie od pozwanego kosztów postępowania według norm przepisanych'
    ],
    note:
      'O przywróceniu do pracy albo odszkodowaniu orzeka sąd pracy (art. 56 § 1 Kodeksu pracy). Okres pozostawania bez pracy wlicza się do stażu w zakresie określonym w art. 51 Kodeksu pracy. ' +
      LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel',
    caseAnchors: [SN_II_PSK_79_24]
  }),

  // ——— Mobbing i równe traktowanie ———
  buildTemplate({
    id: 'praca5-pozew-mobbing',
    category: 'Praca',
    title: 'Pozew o zadośćuczynienie lub odszkodowanie za mobbing',
    description:
      'Pozew pracownika, wobec którego pracodawca dopuścił się mobbingu. Przepisy o mobbingu przewidują zadośćuczynienie za krzywdę albo odszkodowanie (art. 94 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('11'), kp('94'), kp('300')],
    authority: 'Sąd rejonowy — sąd pracy właściwy ze względu na miejsce pracy.',
    deadline:
      'Brak odrębnego terminu na wniesienie pozwu. Roszczenie przedawnia się co do zasady z upływem 3 lat od dnia, w którym stało się wymagalne (art. 291 § 1 Kodeksu pracy) — sprawdź aktualny stan prawny.',
    risk: 'high',
    attachments: [
      'Opis zdarzeń z datami, miejscami i osobami',
      'Korespondencja, nagrania lub zrzuty ekranu, jeżeli istnieją',
      'Dokumentacja medyczna, jeżeli mobbing wywołał rozstrój zdrowia',
      'Zgłoszenia do pracodawcy, działu kadr lub Państwowej Inspekcji Pracy',
      'Dane świadków',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Opisz zachowania spełniające definicję mobbingu: uporczywe i powtarzalne nękanie, zastraszanie, poniżanie lub izolowanie (art. 94[3] § 2 Kodeksu pracy).',
      'Wskaż, kto podejmował zachowania i czy pochodziły od przełożonego, współpracowników lub grupy osób.',
      'Udokumentuj skutki: rozstrój zdrowia, leczenie, absencje, obniżenie oceny przydatności zawodowej.',
      'Zabezpiecz dowody, zanim znikną z służbowej poczty lub systemu — rób kopie w dozwolony sposób.',
      'Ustal, czy zgłaszałeś mobbing pracodawcy i jak zareagował.',
      'Sprawdź aktualną wysokość minimalnego wynagrodzenia, do którego ustawa odsyła przy minimalnej kwocie roszczenia.',
      LAWYER
    ],
    heading: 'POZEW O ZADOŚĆUCZYNIENIE LUB ODSZKODOWANIE ZA MOBBING',
    intro:
      'Na podstawie art. 94 Kodeksu pracy (przepisy o mobbingu) oraz art. 11[1] Kodeksu pracy wnoszę o zasądzenie zadośćuczynienia lub odszkodowania z powodu mobbingu.',
    sections: [
      {
        field: f('opisZachowan', 'Opis zachowań', 'Zachowania, daty, miejsca i częstotliwość. Wskaż, na czym polegało nękanie lub zastraszanie.'),
        heading: 'Zachowania'
      },
      {
        field: f('sprawca', 'Osoby odpowiedzialne', 'Kto podejmował zachowania i jaką pełnił funkcję wobec powoda.', 'text')
      },
      {
        field: f('skutki', 'Skutki dla zdrowia i pracy', 'Rozstrój zdrowia, leczenie, absencje, pogorszenie oceny pracy lub izolacja w zespole.'),
        heading: 'Skutki'
      },
      {
        field: f('zgloszenia', 'Zgłoszenia i reakcja pracodawcy', 'Kiedy i komu zgłoszono mobbing oraz jakie działania podjął pracodawca. Jeżeli nie zgłaszano — napisz to.'),
        heading: 'Zgłoszenia'
      },
      {
        field: f('dowody', 'Dowody', 'Dokumenty, świadkowie, nagrania, dokumentacja medyczna — wskaż, co każdy dowód ma wykazać.'),
        heading: 'Dowody'
      },
      {
        field: f('wysokoscRoszczenia', 'Wysokość roszczenia', 'Podaj kwotę zadośćuczynienia albo odszkodowania i sposób jej ustalenia. Sprawdź ustawowe minimum.', 'text')
      }
    ],
    requests: [
      'zasądzenie od pozwanego zadośćuczynienia pieniężnego za doznaną krzywdę w wysokości wskazanej wyżej',
      'ewentualnie zasądzenie od pozwanego odszkodowania w wysokości wskazanej wyżej',
      'przeprowadzenie dowodów wskazanych w pozwie',
      'zasądzenie od pozwanego kosztów postępowania według norm przepisanych'
    ],
    note:
      'Mobbing musi być uporczywy i powtarzalny; pojedyncze zdarzenie nim nie jest (art. 94[3] § 2 i 3 Kodeksu pracy). Przepisy przewidują minimalną wysokość roszczenia powiązaną z minimalnym wynagrodzeniem za pracę — sprawdź aktualny przepis i nie przepisuj kwoty z pamięci. ' +
      LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'praca5-pozew-dyskryminacja',
    category: 'Praca',
    title: 'Pozew o zadośćuczynienie lub odszkodowanie za naruszenie zasady równego traktowania',
    description:
      'Pozew pracownika lub osoby ubiegającej się o pracę, wobec której pracodawca naruszył zasadę równego traktowania w zatrudnieniu. Przepisy przewidują zadośćuczynienie albo odszkodowanie (art. 18 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('11'), kp('18'), kp('94')],
    authority:
      'Sąd rejonowy — sąd pracy właściwy ze względu na miejsce pracy. Sprawdź aktualne przepisy o właściwości w Kodeksie postępowania cywilnego.',
    deadline:
      'Brak odrębnego terminu na wniesienie pozwu. Roszczenie przedawnia się co do zasady z upływem 3 lat od dnia wymagalności (art. 291 § 1 Kodeksu pracy) — sprawdź aktualny przepis.',
    risk: 'high',
    attachments: [
      'Ogłoszenie o pracę, oferta lub korespondencja rekrutacyjna',
      'Dowody różnicowania: maile, decyzje kadrowe, listy płac, grafiki',
      'Dokumenty porównawcze dotyczące innych pracowników',
      'Dane świadków',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wskaż przyczynę różnicowania wymienioną w art. 18 § 1 Kodeksu pracy: płeć, wiek, niepełnosprawność, rasa, religia, narodowość, przekonania, przynależność związkowa, pochodzenie etniczne, wyznanie, orientacja seksualna, rodzaj umowy lub wymiar czasu pracy.',
      'Opisz porównywalną sytuację: jak traktowano Ciebie i jak inną osobę o podobnych kwalifikacjach.',
      'Wskaż skutek: odmowę zatrudnienia, rozwiązanie umowy, niekorzystne wynagrodzenie, pominięcie przy awansie lub szkoleniu.',
      'Pamiętaj, że wystarczy uprawdopodobnienie naruszenia; pracodawca musi wykazać, że do niego nie doszło (art. 18 Kodeksu pracy).',
      'Zabezpiecz dane porównawcze, zanim zostaną usunięte.',
      'Sprawdź aktualną wysokość minimalnego wynagrodzenia, jeżeli przepis określa minimalną kwotę roszczenia.',
      LAWYER
    ],
    heading: 'POZEW O ZADOŚĆUCZYNIENIE LUB ODSZKODOWANIE ZA DYSKRYMINACJĘ',
    intro:
      'Na podstawie art. 18 Kodeksu pracy (rozdział IIa — równe traktowanie w zatrudnieniu) wnoszę o zasądzenie zadośćuczynienia lub odszkodowania za naruszenie zasady równego traktowania.',
    sections: [
      {
        field: f(
          'przyczyna',
          'Przyczyna różnicowania',
          'Wybierz przyczynę wskazaną w art. 18 § 1 Kodeksu pracy.',
          'select',
          [
            'płeć',
            'wiek',
            'niepełnosprawność',
            'rasa',
            'religia',
            'narodowość',
            'przekonania polityczne',
            'przynależność związkowa',
            'pochodzenie etniczne',
            'wyznanie',
            'orientacja seksualna',
            'zatrudnienie na czas określony lub nieokreślony',
            'zatrudnienie w pełnym lub niepełnym wymiarze czasu pracy'
          ]
        ),
        heading: 'Przyczyna'
      },
      {
        field: f('porownanie', 'Porównywalna sytuacja', 'Jak traktowano powoda i jak inną osobę o podobnych kwalifikacjach i obowiązkach.'),
        heading: 'Porównanie'
      },
      {
        field: f('dzialanie', 'Działanie pracodawcy', 'Konkretne decyzje lub zachowania: odmowa, wypowiedzenie, wynagrodzenie, awans, szkolenie.'),
        heading: 'Działanie'
      },
      {
        field: f('skutek', 'Skutek dla powoda', 'Co powód utracił lub czego nie uzyskał wskutek różnicowania.'),
        heading: 'Skutek'
      },
      {
        field: f('dowody', 'Dowody', 'Dokumenty, świadkowie, statystyki zatrudnienia — wskaż, co każdy dowód ma wykazać.'),
        heading: 'Dowody'
      },
      {
        field: f('wysokoscRoszczenia', 'Wysokość roszczenia', 'Podaj kwotę zadośćuczynienia albo odszkodowania i sposób jej ustalenia.', 'text')
      }
    ],
    requests: [
      'zasądzenie od pozwanego zadośćuczynienia lub odszkodowania w wysokości wskazanej wyżej',
      'przeprowadzenie dowodów wskazanych w pozwie',
      'zasądzenie od pozwanego kosztów postępowania według norm przepisanych'
    ],
    note:
      'Nierówne traktowanie musi mieć związek z przyczyną z art. 18 § 1 Kodeksu pracy. Działania obiektywnie uzasadnione nie stanowią dyskryminacji. Ciężar wykazania braku naruszenia spoczywa na pracodawcy po uprawdopodobnieniu naruszenia przez pracownika. ' +
      LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Wypowiedzenie warunków pracy i płacy ———
  buildTemplate({
    id: 'praca5-pozew-wypowiedzenie-warunkow',
    category: 'Praca',
    title: 'Pozew o uznanie wypowiedzenia warunków pracy i płacy za bezskuteczne',
    description:
      'Pozew pracownika, któremu pracodawca wypowiedział wynikające z umowy warunki pracy lub płacy. Przepisy o wypowiedzeniu umowy stosuje się odpowiednio (art. 42 § 1 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('42'), kp('45'), kp('264')],
    authority: 'Sąd rejonowy — sąd pracy właściwy ze względu na miejsce pracy.',
    deadline:
      '21 dni od dnia doręczenia pisma wypowiadającego warunki pracy lub płacy — art. 42 § 1 w związku z art. 264 § 1 Kodeksu pracy. Sprawdź aktualny stan prawny i sposób liczenia terminu.',
    risk: 'high',
    attachments: [
      'Kopia pisma wypowiadającego warunki pracy lub płacy',
      'Dowód doręczenia pisma',
      'Kopia umowy o pracę',
      'Dokumenty potwierdzające dotychczasowe warunki i ich zmianę',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Sprawdź, czy pismo zawierało propozycję nowych warunków na piśmie (art. 42 § 2 Kodeksu pracy).',
      'Ustal, czy pismo zawierało pouczenie o skutkach braku oświadczenia o odmowie; jego brak wydłuża możliwość odmowy do końca okresu wypowiedzenia (art. 42 § 3 Kodeksu pracy).',
      'Policz 21 dni od doręczenia pisma (art. 264 § 1 w związku z art. 42 § 1 Kodeksu pracy).',
      'Wskaż, dlaczego wypowiedzenie warunków jest nieuzasadnione lub narusza przepisy.',
      'Zabezpiecz dokumenty o dotychczasowym i proponowanym wynagrodzeniu oraz zakresie obowiązków.',
      LAWYER
    ],
    heading: 'POZEW O UZNANIE WYPOWIEDZENIA WARUNKÓW PRACY I PŁACY ZA BEZSKUTECZNE',
    intro:
      'Na podstawie art. 42 § 1 w związku z art. 45 § 1 Kodeksu pracy wnoszę o uznanie wypowiedzenia warunków pracy i płacy za bezskuteczne.',
    sections: [
      { field: f('dataWypowiedzenia', 'Data wypowiedzenia warunków', 'Data wskazana w piśmie pracodawcy.', 'date') },
      { field: f('dataDoreczenia', 'Data doręczenia pisma', 'Od tej daty liczy się termin odwołania.', 'date') },
      {
        field: f('dotychczasoweWarunki', 'Dotychczasowe warunki', 'Wynagrodzenie, stanowisko, wymiar czasu pracy i inne składniki, które miały obowiązywać.'),
        heading: 'Dotychczasowe warunki'
      },
      {
        field: f('proponowaneWarunki', 'Zaproponowane warunki', 'Co pracodawca zaproponował i od kiedy. Wskaż, czy propozycja była na piśmie.'),
        heading: 'Zaproponowane warunki'
      },
      {
        field: f('naruszenia', 'Zarzuty', 'Dlaczego wypowiedzenie jest nieuzasadnione lub narusza przepisy. Wskaż fakty i dowody.'),
        heading: 'Zarzuty'
      },
      {
        field: f(
          'zadanie',
          'Żądanie',
          'Wybierz główne żądanie.',
          'select',
          ['uznanie wypowiedzenia warunków za bezskuteczne', 'przywrócenie poprzednich warunków pracy i płacy']
        )
      }
    ],
    requests: [
      'uwzględnienie żądania wskazanego wyżej',
      'przeprowadzenie dowodów wskazanych w pozwie',
      'zasądzenie od pozwanego kosztów postępowania według norm przepisanych'
    ],
    note:
      'Jeżeli nie złożysz oświadczenia o odmowie w terminie, możesz zostać uznany za osobę, która przyjęła nowe warunki (art. 42 § 3 Kodeksu pracy). Sprawdź treść pisma i pouczenie. ' +
      LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Roszczenia wynagrodzeniowe ———
  buildTemplate({
    id: 'praca5-pozew-nadgodziny',
    category: 'Praca',
    title: 'Pozew o wynagrodzenie i dodatek za pracę w godzinach nadliczbowych',
    description:
      'Pozew o zapłatę wynagrodzenia za pracę ponad obowiązujące normy oraz dodatku za godziny nadliczbowe. Ewidencja czasu pracy jest dowodem, którego pracodawca nie może odmówić udostępnić (art. 149 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('80'), kp('85'), kp('149'), kp('151'), kp('291')],
    authority: 'Sąd rejonowy — sąd pracy właściwy ze względu na miejsce pracy.',
    deadline:
      'Roszczenie o wynagrodzenie i dodatek przedawnia się z upływem 3 lat od dnia, w którym stało się wymagalne (art. 291 § 1 Kodeksu pracy). Sprawdź, czy najstarsze okresy nie są przedawnione.',
    risk: 'elevated',
    attachments: [
      'Ewidencja czasu pracy lub jej kopia',
      'Grafiki, polecenia pracy po godzinach, korespondencja służbowa',
      'Listy płac i dowody wypłat',
      'Własne wyliczenie liczby godzin i składników wynagrodzenia',
      'Dane świadków',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Ustal, które godziny były pracą nadliczbową w rozumieniu art. 151 § 1 Kodeksu pracy.',
      'Wskaż, czy praca przypadała w nocy, w niedziele lub święta — od tego zależy stawka dodatku (art. 151[1] § 1 Kodeksu pracy).',
      'Zażądaj udostępnienia ewidencji czasu pracy; pracodawca ma obowiązek ją prowadzić i udostępnić (art. 149 § 1 Kodeksu pracy).',
      'Przygotuj wyliczenie: liczba godzin, stawka, składniki i okresy.',
      'Sprawdź, czy nie upłynął 3-letni termin przedawnienia (art. 291 § 1 Kodeksu pracy).',
      SEND
    ],
    heading: 'POZEW O WYNAGRODZENIE ZA PRACĘ W GODZINACH NADLICZBOWYCH',
    intro:
      'Na podstawie art. 151 w związku z art. 80 i art. 85 Kodeksu pracy wnoszę o zasądzenie wynagrodzenia za pracę w godzinach nadliczbowych wraz z dodatkiem.',
    sections: [
      { field: f('okres', 'Okres', 'Podaj miesiące lub zakres dat, których dotyczy roszczenie.', 'text') },
      { field: f('liczbaGodzin', 'Liczba godzin', 'Łączna liczba godzin nadliczbowych w podanym okresie.', 'text') },
      {
        field: f('rodzajPracy', 'Rodzaj pracy w godzinach nadliczbowych', 'Praca w nocy, w niedziele, w święta, w dniu wolnym — wskaż dni i godziny.'),
        heading: 'Rodzaj pracy'
      },
      {
        field: f('ewidencja', 'Ewidencja i dowody', 'Czy ewidencja czasu pracy istnieje, kto ją prowadzi i czy odmówiono Ci dostępu. Opisz dowody.'),
        heading: 'Ewidencja'
      },
      {
        field: f('wyliczenie', 'Wyliczenie roszczenia', 'Wskaż stawkę, składniki wynagrodzenia i sposób obliczenia kwoty. Nie przepisuj kwot z pamięci.'),
        heading: 'Wyliczenie'
      },
      {
        field: f('dowody', 'Dowody', 'Świadkowie, korespondencja, polecenia, grafiki — wskaż, co każdy dowód ma wykazać.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'zasądzenie od pozwanego kwoty wskazanej wyżej tytułem wynagrodzenia za pracę w godzinach nadliczbowych wraz z dodatkiem',
      'zasądzenie odsetek ustawowych za opóźnienie od dnia wymagalności do dnia zapłaty',
      'przeprowadzenie dowodów wskazanych w pozwie',
      'zasądzenie od pozwanego kosztów postępowania według norm przepisanych'
    ],
    note:
      'Praca w godzinach nadliczbowych jest dopuszczalna tylko w przypadkach z art. 151 § 1 Kodeksu pracy. Jeżeli pracodawca nie prowadzi ewidencji prawidłowo, sąd może oprzeć ustalenia na innych dowodach — dlatego zbierz własne zapisy. ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'praca5-pozew-swiadectwo-odszkodowanie',
    category: 'Praca',
    title: 'Pozew o odszkodowanie za niewydanie lub niewłaściwe świadectwo pracy',
    description:
      'Pozew o naprawienie szkody wyrządzonej przez pracodawcę wskutek niewydania świadectwa pracy w terminie lub wydania świadectwa o niewłaściwej treści (art. 99 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('97'), kp('99'), kp('291')],
    authority: 'Sąd rejonowy — sąd pracy właściwy ze względu na miejsce pracy.',
    deadline:
      'Brak odrębnego terminu na pozew. Roszczenie przedawnia się co do zasady z upływem 3 lat (art. 291 § 1 Kodeksu pracy). Sprawdź też 14-dniowy termin na wniosek o sprostowanie świadectwa (art. 97 § 2[1] Kodeksu pracy).',
    risk: 'elevated',
    attachments: [
      'Kopia świadectwa pracy albo dowód, że go nie wydano',
      'Kopia umowy o pracę i dokument potwierdzający ustanie stosunku pracy',
      'Wniosek o sprostowanie świadectwa i odpowiedź pracodawcy, jeżeli były składane',
      'Dowody pozostawania bez pracy i utraconych zarobków',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Ustal, czy świadectwo nie zostało wydane w terminie, czy zostało wydane z nieprawidłową treścią.',
      'Sprawdź, czy złożyłeś wniosek o sprostowanie w ciągu 14 dni od otrzymania świadectwa (art. 97 § 2[1] Kodeksu pracy).',
      'Wykaż szkodę: czas pozostawania bez pracy i utracone zarobki z powodu wadliwego świadectwa.',
      'Pamiętaj, że odszkodowanie z art. 99 § 2 Kodeksu pracy jest ograniczone do wynagrodzenia za czas pozostawania bez pracy, nie dłuższy niż 6 tygodni.',
      'Dołącz dokumenty potwierdzające, że nowy pracodawca odmówił zatrudnienia lub opóźnił zatrudnienie.',
      SEND
    ],
    heading: 'POZEW O ODSZKODOWANIE ZA ŚWIADECTWO PRACY',
    intro:
      'Na podstawie art. 99 § 1 i § 2 w związku z art. 97 Kodeksu pracy wnoszę o zasądzenie odszkodowania za niewydanie w terminie lub wydanie niewłaściwego świadectwa pracy.',
    sections: [
      { field: f('dataUstania', 'Data ustania stosunku pracy', 'Data rozwiązania lub wygaśnięcia stosunku pracy.', 'date') },
      {
        field: f('dataWydania', 'Data wydania świadectwa', 'Data doręczenia świadectwa. Jeżeli dokumentu nie wydano — wpisz „nie wydano”.', 'date'
        )
      },
      {
        field: f('nieprawidlowosc', 'Nieprawidłowość', 'Co jest błędne lub czego w świadectwie brakuje. Zacytuj zakwestionowany fragment.'),
        heading: 'Nieprawidłowość'
      },
      {
        field: f('czasBezPracy', 'Czas pozostawania bez pracy', 'Od kiedy i jak długo pozostawałeś bez pracy z powodu wadliwego świadectwa.'),
        heading: 'Szkoda'
      },
      {
        field: f('probaSprostowania', 'Próba sprostowania', 'Kiedy złożyłeś wniosek o sprostowanie i jak pracodawca odpowiedział. Jeżeli nie składałeś — wyjaśnij dlaczego.'),
        heading: 'Próba sprostowania'
      },
      {
        field: f('dowody', 'Dowody', 'Odpowiedzi pracodawców, dokumenty rekrutacyjne, świadkowie — wskaż, co każdy dowód ma wykazać.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'zasądzenie od pozwanego odszkodowania w wysokości wynagrodzenia za czas pozostawania bez pracy z powodu niewydania lub wydania niewłaściwego świadectwa pracy, nie dłuższy niż 6 tygodni (art. 99 § 2 Kodeksu pracy)',
      'ustalenie, że orzeczenie o odszkodowaniu stanowi podstawę do zmiany świadectwa pracy (art. 99 § 4 Kodeksu pracy)',
      'przeprowadzenie dowodów wskazanych w pozwie',
      'zasądzenie od pozwanego kosztów postępowania według norm przepisanych'
    ],
    note:
      'Samo wydanie świadectwa o niewłaściwej treści nie wystarcza — trzeba wykazać szkodę i jej związek z wadliwością dokumentu. Sprawdź, czy nie upłynął termin na sprostowanie. ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'praca5-pozew-wynagrodzenie-bez-pracy',
    category: 'Praca',
    title: 'Pozew o wynagrodzenie za czas pozostawania bez pracy po przywróceniu',
    description:
      'Pozew o zapłatę wynagrodzenia za czas pozostawania bez pracy pracownikowi, który podjął pracę w wyniku przywrócenia do pracy (art. 47 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('45'), kp('47'), kp('51'), kp('56')],
    authority: 'Sąd rejonowy — sąd pracy właściwy ze względu na miejsce pracy.',
    deadline:
      'Roszczenie dochodzi się wraz z żądaniem przywrócenia do pracy; sprawdź termin z art. 264 Kodeksu pracy oraz przedawnienie z art. 291 § 1 Kodeksu pracy.',
    risk: 'elevated',
    attachments: [
      'Wyrok przywracający do pracy z klauzulą prawomocności',
      'Dowód zgłoszenia gotowości podjęcia pracy',
      'Kopia umowy o pracę i dokumenty o wynagrodzeniu',
      'Wyliczenie okresu pozostawania bez pracy',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wskaż sygnaturę i datę wyroku przywracającego do pracy.',
      'Ustal okres pozostawania bez pracy i datę faktycznego podjęcia pracy.',
      'Sprawdź ograniczenie z art. 47 Kodeksu pracy: co do zasady nie więcej niż 2 miesiące, a przy 3-miesięcznym okresie wypowiedzenia — 1 miesiąc.',
      'Sprawdź, czy nie zachodzi wyjątek pozwalający na wynagrodzenie za cały okres pozostawania bez pracy.',
      'Zabezpiecz dowód zgłoszenia gotowości niezwłocznego podjęcia pracy.',
      SEND
    ],
    heading: 'POZEW O WYNAGRODZENIE ZA CZAS POZOSTAWANIA BEZ PRACY',
    intro:
      'Na podstawie art. 47 w związku z art. 51 Kodeksu pracy wnoszę o zasądzenie wynagrodzenia za czas pozostawania bez pracy po przywróceniu do pracy.',
    sections: [
      {
        field: f('sygnaturaWyroku', 'Sygnatura i data wyroku', 'Sygnatura sprawy, w której orzeczono przywrócenie, oraz data wyroku.', 'text')
      },
      { field: f('dataPrzywrocenia', 'Data przywrócenia do pracy', 'Data, w której zgłosiłeś gotowość podjęcia pracy albo podjąłeś pracę.', 'date') },
      { field: f('okresBezPracy', 'Okres pozostawania bez pracy', 'Podaj datę początkową i końcową oraz liczbę miesięcy.', 'text') },
      {
        field: f('gotowoscPracy', 'Zgłoszenie gotowości pracy', 'Kiedy i w jaki sposób zgłosiłeś gotowość niezwłocznego podjęcia pracy. Załącz dowód.'),
        heading: 'Gotowość podjęcia pracy'
      },
      {
        field: f('wynagrodzenie', 'Wysokość wynagrodzenia', 'Wskaż miesięczne wynagrodzenie i składniki brane pod uwagę przy wyliczeniu.'),
        heading: 'Wynagrodzenie'
      },
      {
        field: f('dowody', 'Dowody', 'Wyrok, dokumenty płacowe, korespondencja z pracodawcą — wskaż, co każdy dowód ma wykazać.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'zasądzenie od pozwanego wynagrodzenia za czas pozostawania bez pracy w wysokości i za okres wskazane wyżej',
      'wliczenie okresu pozostawania bez pracy do okresu zatrudnienia zgodnie z art. 51 Kodeksu pracy',
      'przeprowadzenie dowodów wskazanych w pozwie',
      'zasądzenie od pozwanego kosztów postępowania według norm przepisanych'
    ],
    note:
      'Wysokość i granice wynagrodzenia za czas pozostawania bez pracy określa art. 47 Kodeksu pracy. Jeżeli pracodawca nie wypłacił wynagrodzenia mimo przywrócenia, sprawę można skierować do sądu pracy. ' +
      SEND,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Termin procesowy ———
  buildTemplate({
    id: 'praca5-wniosek-przywrocenie-terminu',
    category: 'Praca',
    title: 'Wniosek o przywrócenie uchybionego terminu do sądu pracy',
    description:
      'Wniosek o przywrócenie terminu, którego pracownik nie dochował bez swojej winy. Wniosek składa się w ciągu 7 dni od ustania przyczyny uchybienia (art. 265 § 2 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('97'), kp('264'), kp('265')],
    authority: 'Sąd pracy, w którym sprawa się toczy albo miała zostać wszczęta.',
    deadline:
      'Wniosek wnosi się w ciągu 7 dni od dnia ustania przyczyny uchybienia terminowi (art. 265 § 2 Kodeksu pracy). Sprawdź, czy termin nie upłynął.',
    risk: 'elevated',
    attachments: [
      'Pismo, którego termin uchybiono, albo jego kopia',
      'Dowody przyczyny uchybienia: dokumentacja medyczna, korespondencja, zaświadczenia',
      'Dowód, kiedy przyczyna ustała',
      'Potwierdzenie złożenia wniosku'
    ],
    checklist: [
      'Wskaż dokładnie, jaki termin i jaką czynność uchybiono (np. odwołanie od wypowiedzenia — art. 264 Kodeksu pracy).',
      'Opisz przyczynę uchybienia i wyjaśnij, dlaczego nie ponosisz winy (art. 265 § 1 Kodeksu pracy).',
      'Ustal datę ustania przyczyny — od niej liczy się 7 dni (art. 265 § 2 Kodeksu pracy).',
      'Dołącz dowody przyczyny: dokumentację medyczną, korespondencję, zaświadczenia.',
      'Jednocześnie złóż czynność, której termin uchybiono, albo wskaż, że zostanie złożona po przywróceniu terminu.',
      LAWYER
    ],
    heading: 'WNIOSEK O PRZYWRÓCENIE UCHYBIONEGO TERMINU',
    intro:
      'Na podstawie art. 265 § 1 i § 2 Kodeksu pracy wnoszę o przywrócenie terminu do dokonania czynności wskazanej niżej.',
    sections: [
      {
        field: f('termin', 'Uchybiony termin i czynność', 'Podaj, jaki termin uchybiono i jakiej czynności dotyczył (np. odwołanie od wypowiedzenia).', 'text')
      },
      {
        field: f('przyczyna', 'Przyczyna uchybienia', 'Opisz przeszkodę, która uniemożliwiła dochowanie terminu. Konkretne fakty i daty.'),
        heading: 'Przyczyna'
      },
      { field: f('dataUstaniaPrzyczyny', 'Data ustania przyczyny', 'Dzień, w którym przeszkoda ustała — od niego liczy się 7 dni.', 'date') },
      {
        field: f('brakWiny', 'Brak winy', 'Wyjaśnij, dlaczego uchybienie nie wynikało z Twojego zaniedbania. Wskaż dowody.'),
        heading: 'Brak winy'
      },
      {
        field: f('dowody', 'Dowody', 'Dokumentacja medyczna, korespondencja, zaświadczenia, świadkowie — wskaż, co każdy dowód ma wykazać.'),
        heading: 'Dowody'
      }
    ],
    requests: [
      'przywrócenie terminu do dokonania czynności wskazanej wyżej',
      'dopuszczenie czynności po przywróceniu terminu',
      'przeprowadzenie dowodów wskazanych we wniosku'
    ],
    note:
      'Przywrócenie terminu jest możliwe tylko wtedy, gdy uchybienie nastąpiło bez winy pracownika (art. 265 § 1 Kodeksu pracy). Samo przeoczenie terminu zwykle nie wystarcza — potrzebna jest obiektywna przeszkoda i jej dowody. ' +
      LAWYER,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  // ——— Wnioski pracownicze ———
  buildTemplate({
    id: 'praca5-wniosek-urlop-na-zadanie',
    category: 'Praca',
    title: 'Wniosek o urlop na żądanie',
    description:
      'Żądanie udzielenia urlopu wypoczynkowego w trybie art. 167 § 2 Kodeksu pracy. Pracodawca jest obowiązany udzielić nie więcej niż 4 dni w roku kalendarzowym, w terminie wskazanym przez pracownika.',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('167')],
    authority: 'Pracodawca',
    deadline:
      'Żądanie zgłasza się najpóźniej w dniu rozpoczęcia urlopu (art. 167 § 2 Kodeksu pracy). Łączny wymiar urlopu na żądanie nie może przekroczyć 4 dni w roku kalendarzowym (art. 167 § 3 Kodeksu pracy) — sprawdź, ile dni już wykorzystałeś.',
    risk: 'standard',
    attachments: [
      'Potwierdzenie złożenia żądania',
      'Ewentualny grafik lub plan urlopów'
    ],
    checklist: [
      'Sprawdź, ile dni urlopu na żądanie wykorzystałeś już w tym roku (limit 4 dni).',
      'Ustal pierwszy i ostatni dzień urlopu.',
      'Zgłoś żądanie najpóźniej w dniu rozpoczęcia urlopu (art. 167 § 2 Kodeksu pracy).',
      'Złóż żądanie w formie przyjętej u pracodawcy i zachowaj potwierdzenie.',
      'Sprawdź, czy nie masz zaplanowanego urlopu w tym samym terminie.'
    ],
    heading: 'WNIOSEK O URLOP NA ŻĄDANIE',
    intro:
      'Na podstawie art. 167 § 2 Kodeksu pracy wnoszę o udzielenie urlopu wypoczynkowego na żądanie w wymiarze i terminie wskazanych niżej.',
    sections: [
      { field: f('dataOd', 'Urlop od', 'Pierwszy dzień urlopu.', 'date') },
      { field: f('dataDo', 'Urlop do', 'Ostatni dzień urlopu.', 'date') },
      { field: f('liczbaDni', 'Liczba dni', 'Liczba dni roboczych objętych żądaniem.', 'text') },
      { field: f('rok', 'Rok kalendarzowy', 'Rok, w którym wykorzystujesz limit 4 dni.', 'text') },
      {
        field: f('wykorzystaneDni', 'Wykorzystane dni', 'Ile dni urlopu na żądanie wykorzystałeś już w tym roku. Jeżeli zero — wpisz „0”.', 'text')
      }
    ],
    requests: [
      'udzielenie urlopu na żądanie w wymiarze i terminie wskazanych wyżej',
      'potwierdzenie udzielenia urlopu'
    ],
    note:
      'Limit 4 dni obowiązuje niezależnie od liczby pracodawców, z którymi pozostajesz w stosunku pracy w danym roku (art. 167 § 3 Kodeksu pracy). Urlop na żądanie jest częścią urlopu wypoczynkowego, a nie dodatkowym urlopem.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'praca5-wniosek-czas-wolny-nadgodziny',
    category: 'Praca',
    title: 'Wniosek o czas wolny w zamian za pracę w godzinach nadliczbowych',
    description:
      'Wniosek pracownika o udzielenie czasu wolnego w tym samym wymiarze, w jakim przepracował godziny nadliczbowe (art. 151[2] § 1 Kodeksu pracy). W takim przypadku dodatek za godziny nadliczbowe nie przysługuje.',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('149'), kp('151')],
    authority: 'Pracodawca',
    deadline:
      'Brak ustawowego terminu na złożenie wniosku. Czas wolny jest udzielany w tym samym wymiarze na wniosek pracownika (art. 151[2] § 1 Kodeksu pracy) — sprawdź obowiązujący okres rozliczeniowy.',
    risk: 'standard',
    attachments: [
      'Ewidencja czasu pracy lub własne zestawienie godzin nadliczbowych',
      'Polecenia pracy po godzinach albo korespondencja służbowa',
      'Potwierdzenie złożenia wniosku'
    ],
    checklist: [
      'Ustal, ile godzin nadliczbowych przepracowałeś w okresie rozliczeniowym.',
      'Wskaż, w których dniach chcesz odebrać czas wolny.',
      'Pamiętaj, że czas wolny na wniosek pracownika jest udzielany w tym samym wymiarze (art. 151[2] § 1 Kodeksu pracy).',
      'Sprawdź, czy pracodawca nie udzielił już czasu wolnego bez wniosku w wymiarze o połowę wyższym (art. 151[2] § 2 Kodeksu pracy).',
      'Zachowaj potwierdzenie złożenia wniosku.'
    ],
    heading: 'WNIOSEK O CZAS WOLNY ZA PRACĘ W GODZINACH NADLICZBOWYCH',
    intro:
      'Na podstawie art. 151[2] § 1 Kodeksu pracy wnoszę o udzielenie czasu wolnego w zamian za pracę w godzinach nadliczbowych.',
    sections: [
      {
        field: f('okresNadliczbowy', 'Okres, w którym powstały nadgodziny', 'Podaj miesiąc lub zakres dat.', 'text')
      },
      { field: f('liczbaGodzin', 'Liczba godzin do odebrania', 'Liczba godzin nadliczbowych objętych wnioskiem.', 'text') },
      { field: f('terminWolnego', 'Proponowany termin czasu wolnego', 'Podaj daty lub dni, w których chcesz odebrać czas wolny.', 'text') },
      {
        field: f(
          'sposobOdbioru',
          'Sposób odbioru',
          'Wybierz, czy chcesz odebrać czas wolny w dniach, czy w godzinach.',
          'select',
          ['w dniach', 'w godzinach']
        )
      },
      {
        field: f('uzgodnienie', 'Uzgodnienia z pracodawcą', 'Wskaż, czy termin został uzgodniony i z kim. Jeżeli nie — napisz, że proponujesz termin.'),
        heading: 'Uzgodnienia'
      }
    ],
    requests: [
      'udzielenie czasu wolnego w wymiarze wskazanym wyżej, w terminie wskazanym wyżej',
      'potwierdzenie udzielenia czasu wolnego'
    ],
    note:
      'W razie udzielenia czasu wolnego na wniosek pracownika nie przysługuje dodatek za pracę w godzinach nadliczbowych (art. 151[2] § 3 Kodeksu pracy). Złożenie wniosku nie gwarantuje udzielenia czasu wolnego — pracodawca może go udzielić, a odmowę warto uzyskać na piśmie.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),

  buildTemplate({
    id: 'praca5-wniosek-obnizenie-wymiaru',
    category: 'Praca',
    title: 'Wniosek o obniżenie wymiaru czasu pracy w okresie urlopu wychowawczego',
    description:
      'Wniosek pracownika uprawnionego do urlopu wychowawczego o obniżenie wymiaru czasu pracy do wymiaru nie niższego niż połowa pełnego wymiaru. Pracodawca jest obowiązany uwzględnić wniosek (art. 186[7] § 1 Kodeksu pracy).',
    sourceUrl: KP,
    sourceLabel: KP_LABEL,
    legalBasis: [kp('186')],
    authority: 'Pracodawca',
    deadline:
      'Wniosek składa się na 21 dni przed rozpoczęciem pracy w obniżonym wymiarze. Jeżeli złożono go później, pracodawca obniża wymiar nie później niż z upływem 21 dni od złożenia wniosku (art. 186[7] § 2 Kodeksu pracy) — sprawdź aktualny przepis.',
    risk: 'standard',
    attachments: [
      'Odpis aktu urodzenia dziecka lub inny dokument potwierdzający uprawnienie',
      'Dokumenty wymagane przepisami wydanymi na podstawie art. 186[8a] Kodeksu pracy — sprawdź aktualny wykaz',
      'Potwierdzenie złożenia wniosku'
    ],
    checklist: [
      'Sprawdź, czy przysługuje Ci urlop wychowawczy i w jakim wymiarze (art. 186 Kodeksu pracy).',
      'Ustal wymiar obniżenia — nie może być niższy niż połowa pełnego wymiaru czasu pracy (art. 186[7] § 1 Kodeksu pracy).',
      'Wskaż okres, w którym chcesz pracować w obniżonym wymiarze.',
      'Złóż wniosek co najmniej 21 dni przed rozpoczęciem (art. 186[7] § 2 Kodeksu pracy).',
      'Dołącz wymagane dokumenty i zachowaj potwierdzenie złożenia.',
      'Sprawdź ochronę przed wypowiedzeniem w okresie od złożenia wniosku (art. 186[8] Kodeksu pracy).'
    ],
    heading: 'WNIOSEK O OBNIŻENIE WYMIARU CZASU PRACY',
    intro:
      'Na podstawie art. 186[7] § 1 i § 2 Kodeksu pracy wnoszę o obniżenie wymiaru czasu pracy w okresie, w którym mogę korzystać z urlopu wychowawczego.',
    sections: [
      { field: f('dziecko', 'Dziecko', 'Imię, nazwisko i data urodzenia dziecka.', 'text') },
      {
        field: f('podstawaUprawnienia', 'Podstawa uprawnienia', 'Wskaż, że przysługuje Ci urlop wychowawczy, oraz jego wymiar i okres.', 'text')
      },
      {
        field: f('wymiarObnizenia', 'Wymiar obniżenia', 'Podaj wymiar czasu pracy po obniżeniu, np. 1/2, 3/4 pełnego wymiaru.', 'text')
      },
      { field: f('dataOd', 'Okres od', 'Pierwszy dzień pracy w obniżonym wymiarze.', 'date') },
      { field: f('dataDo', 'Okres do', 'Ostatni dzień pracy w obniżonym wymiarze.', 'date') },
      {
        field: f('dokumenty', 'Załączone dokumenty', 'Wymień dokumenty potwierdzające uprawnienie i wymagane przepisami.'),
        heading: 'Dokumenty'
      }
    ],
    requests: [
      'obniżenie wymiaru czasu pracy do wymiaru wskazanego wyżej, na okres wskazany wyżej',
      'potwierdzenie nowego wymiaru i rozkładu czasu pracy'
    ],
    note:
      'Pracodawca jest obowiązany uwzględnić wniosek o obniżenie wymiaru czasu pracy (art. 186[7] § 1 Kodeksu pracy). Korzystanie z obniżonego wymiaru nie obniża wymiaru urlopu wychowawczego (art. 186[7] § 4 Kodeksu pracy). Sprawdź skutki dla wynagrodzenia i składek.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  })
];
