import type { LetterTemplate } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 7 (sesja 7, 2026-12-05): Kodeks rodzinny i opiekuńczy.
 *
 * Dobór wzorów:
 * - pisma dotyczą instytucji, których nie pokrywają family-civil.ts, batch4.ts,
 *   batch5-kro.ts ani batch6-kro.ts: unieważnienie małżeństwa z przyczyn innych niż
 *   bigamia, alimenty od byłego małżonka, kuratela oraz opieka nad osobą
 *   ubezwłasnowolnioną;
 * - świadomie pominięto tematy już opracowane: rozwód, separację, alimenty na dziecko,
 *   ustalenie i zaprzeczenie ojcostwa, uznanie i bezskuteczność uznania ojcostwa,
 *   przysposobienie, kontakty, władzę rodzicielską, opiekę nad małoletnim,
 *   reprezentanta dziecka, podział majątku i rozdzielność majątkową;
 * - każda podstawa prawna wskazuje artykuł istniejący w public/corpus/acts/kro.json;
 *   artykuły z indeksem górnym są w korpusie scalone z artykułem bazowym, dlatego
 *   cytujemy wyłącznie artykuł bazowy i nie używamy indeksów górnych;
 * - nie podajemy kwot ani opłat: ustawa o kosztach sądowych nie jest częścią korpusu.
 */

const BATCH = '2026-12-05-s7';

const KRO = 'https://api.sejm.gov.pl/eli/acts/DU/2026/236/text.pdf?type=T';
const KRO_LABEL = 'Kodeks rodzinny i opiekuńczy — tekst jednolity Dz.U. 2026 poz. 236 (API Sejmu)';

const kro = (article: string) => ({ actSlug: 'kro', actShort: 'KRO', article });

type FieldType = 'text' | 'textarea' | 'date' | 'select' | 'checkbox';

function f(
  id: string,
  label: string,
  hint: string,
  type: FieldType = 'textarea',
  options?: string[]
): { id: string; label: string; hint: string; type: FieldType; required: boolean; options?: string[] } {
  return { id, label, hint, type, required: true, ...(options ? { options } : {}) };
}

const LAWYER = 'Sprawa wysokiego ryzyka — skonsultuj pismo z adwokatem lub radcą prawnym.';
const CHILD_EMERGENCY =
  'Jeżeli dziecku grozi bezpośrednie niebezpieczeństwo, dzwoń pod 112 — pismo do sądu nie zastępuje interwencji.';

export const BATCH7_KRO: LetterTemplate[] = [
  buildTemplate({
    id: 'rod7-pozew-uniewaznienie-pokrewienstwo',
    category: 'Rodzinne',
    title: 'Pozew o unieważnienie małżeństwa z powodu pokrewieństwa',
    description:
      'Małżeństwo między krewnymi w linii prostej albo rodzeństwem jest obarczone bezwzględną przeszkodą (art. 14 § 1 KRO). Unieważnienia może żądać każdy, kto ma interes prawny (art. 14 § 2 KRO), także po ustaniu małżeństwa (art. 18 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('14'), kro('17'), kro('18'), kro('20')],
    authority:
      'Sąd okręgowy — sprawy o unieważnienie małżeństwa; właściwość miejscową sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu na wytoczenie powództwa. Sprawdź art. 18 KRO: co do zasady nie można unieważnić małżeństwa po jego ustaniu, jednak wyjątek dotyczy unieważnienia z powodu pokrewieństwa między małżonkami.',
    risk: 'high',
    attachments: [
      'Odpis zupełny aktu małżeństwa, którego dotyczy pozew',
      'Odpisy aktów stanu cywilnego wykazujące pokrewieństwo i wspólnego przodka',
      'Dokumenty wykazujące interes prawny powoda, jeżeli nie jest małżonkiem',
      'Odpis pozwu dla pozwanych'
    ],
    checklist: [
      'Wykaż pokrewieństwo w linii prostej albo rodzeństwo — to bezwzględna przeszkoda z art. 14 § 1 KRO.',
      'Ustal, czy występujesz jako małżonek, czy jako inna osoba z interesem prawnym; legitymacja z art. 14 § 2 KRO jest szeroka.',
      'Pamiętaj, że pokrewieństwo jest wyjątkiem od zakazu unieważnienia po ustaniu małżeństwa (art. 18 KRO).',
      'Wskaż, czy żądasz orzeczenia o złej wierze małżonka (art. 20 KRO).',
      'Pozew kierujesz przeciwko drugiemu małżonkowi, a gdy powodem jest osoba trzecia — przeciwko obojgu małżonkom; sprawdź aktualne przepisy procesowe o stronach postępowania.'
    ],
    heading: 'POZEW O UNIEWAŻNIENIE MAŁŻEŃSTWA',
    intro:
      'Na podstawie art. 14 § 2 w związku z art. 17 Kodeksu rodzinnego i opiekuńczego wnoszę pozew o unieważnienie małżeństwa wskazanego niżej.',
    sections: [
      { field: f('pozwani', 'Pozwani', 'Drugi małżonek, a gdy powodem jest osoba trzecia — oboje małżonkowie. Imiona, nazwiska i adresy.'), heading: 'Pozwani' },
      { field: f('malzenstwo', 'Małżeństwo do unieważnienia', 'Data i miejsce zawarcia oraz numer aktu małżeństwa.'), heading: 'Małżeństwo' },
      {
        field: f('pokrewienstwo', 'Pokrewieństwo między małżonkami', 'Stopień pokrewieństwa, wspólny przodek i dokumenty, które to wykazują. Fakty, nie oceny.'),
        heading: 'Pokrewieństwo'
      },
      {
        field: f('interes', 'Interes prawny powoda', 'Dlaczego masz interes prawny w unieważnieniu. Jeżeli jesteś małżonkiem — wpisz „małżonek”.'),
        heading: 'Interes prawny'
      },
      {
        field: f('zlaWiara', 'Żądanie co do złej wiary', 'Wybierz żądanie odpowiadające stanowisku strony.', 'select', [
          'nie żądam orzeczenia o złej wierze',
          'żądanie orzeczenia, że pozwany zawarł małżeństwo w złej wierze',
          'żądanie orzeczenia o złej wierze obojga małżonków'
        ]),
        heading: 'Zła wiara'
      }
    ],
    requests: [
      'unieważnienie małżeństwa wskazanego wyżej',
      'orzeczenie o złej wierze w zakresie wskazanym we wniosku',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod7-pozew-uniewaznienie-brak-wieku',
    category: 'Rodzinne',
    title: 'Pozew o unieważnienie małżeństwa z powodu braku przepisanego wieku',
    description:
      'Małżeństwo zawarte przez mężczyznę przed ukończeniem osiemnastu lat albo przez kobietę przed ukończeniem szesnastu lat — lub bez zezwolenia sądu — może być unieważnione (art. 10 § 2 KRO). Powództwo wygasa, gdy małżonek przed jego wytoczeniem osiągnął wymagany wiek (art. 10 § 3 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('10'), kro('17'), kro('18'), kro('20')],
    authority:
      'Sąd okręgowy — sprawy o unieważnienie małżeństwa; właściwość miejscową sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu na wytoczenie powództwa, ale sprawdź art. 10 § 3 KRO: nie można unieważnić małżeństwa z powodu braku wieku, jeżeli małżonek przed wytoczeniem powództwa ten wiek osiągnął. Art. 10 § 4 KRO wyłącza żądanie męża, jeżeli kobieta zaszła w ciążę.',
    risk: 'high',
    attachments: [
      'Odpis zupełny aktu małżeństwa',
      'Odpisy skrócone aktów urodzenia obojga małżonków',
      'Odpis orzeczenia o zezwoleniu na zawarcie małżeństwa albo informacja o jego braku',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Ustal dokładny wiek obojga małżonków w chwili zawarcia małżeństwa — na podstawie aktów urodzenia (art. 10 § 1 i 2 KRO).',
      'Sprawdź, czy kobieta miała ukończone szesnaście lat i czy sąd wydał zezwolenie; brak zezwolenia też jest podstawą żądania (art. 10 § 2 KRO).',
      'Zweryfikuj, czy pozwany przed wytoczeniem powództwa osiągnął osiemnaście lat — wtedy unieważnienie jest wyłączone (art. 10 § 3 KRO).',
      'Sprawdź, czy nie zachodzi wyłączenie z art. 10 § 4 KRO — ciąża kobiety wyłącza żądanie jej męża.',
      'Wskaż, czy żądasz orzeczenia o złej wierze małżonka (art. 20 KRO).'
    ],
    heading: 'POZEW O UNIEWAŻNIENIE MAŁŻEŃSTWA',
    intro:
      'Na podstawie art. 10 § 2 w związku z art. 17 Kodeksu rodzinnego i opiekuńczego wnoszę pozew o unieważnienie małżeństwa wskazanego niżej.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Drugi małżonek — imię, nazwisko i adres.'), heading: 'Pozwany' },
      { field: f('malzenstwo', 'Małżeństwo do unieważnienia', 'Data i miejsce zawarcia oraz numer aktu małżeństwa.'), heading: 'Małżeństwo' },
      {
        field: f('wiek', 'Wiek małżonków w chwili zawarcia małżeństwa', 'Daty urodzenia obojga i wiek w dniu ślubu; wskaż, który małżonek nie miał wymaganego wieku.'),
        heading: 'Brak przepisanego wieku'
      },
      {
        field: f('osiagniecieWieku', 'Osiągnięcie wymaganego wieku przed pozwem', 'Czy małżonek osiągnął już osiemnaście lat i kiedy. Jeżeli nie — wpisz „nie osiągnął”.'),
        heading: 'Stan na dzień pozwu'
      },
      {
        field: f('ciaza', 'Ciąża kobiety', 'Czy kobieta zaszła w ciążę. Jeżeli okoliczność nie dotyczy — wpisz „nie dotyczy”.'),
        heading: 'Okoliczność z art. 10 § 4 KRO'
      },
      {
        field: f('zlaWiara', 'Żądanie co do złej wiary', 'Wybierz żądanie odpowiadające stanowisku strony.', 'select', [
          'nie żądam orzeczenia o złej wierze',
          'żądanie orzeczenia o złej wierze pozwanego',
          'żądanie orzeczenia o złej wierze obojga małżonków'
        ]),
        heading: 'Zła wiara'
      }
    ],
    requests: [
      'unieważnienie małżeństwa wskazanego wyżej',
      'orzeczenie o złej wierze w zakresie wskazanym we wniosku',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod7-pozew-uniewaznienie-choroba-psychiczna',
    category: 'Rodzinne',
    title: 'Pozew o unieważnienie małżeństwa z powodu choroby psychicznej',
    description:
      'Małżeństwo osoby dotkniętej chorobą psychiczną albo niedorozwojem umysłowym może być unieważnione na żądanie każdego z małżonków (art. 12 § 2 KRO). Po ustaniu choroby unieważnienie jest niedopuszczalne (art. 12 § 3 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('12'), kro('17'), kro('18'), kro('20')],
    authority:
      'Sąd okręgowy — sprawy o unieważnienie małżeństwa; właściwość miejscową sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu na wytoczenie powództwa, ale sprawdź art. 12 § 3 KRO: po ustaniu choroby psychicznej jednego z małżonków nie można unieważnić małżeństwa z tego powodu. Udokumentuj stan zdrowia z chwili zawarcia małżeństwa.',
    risk: 'high',
    attachments: [
      'Odpis zupełny aktu małżeństwa',
      'Dokumentacja medyczna potwierdzająca rozpoznanie i stan zdrowia w chwili zawarcia małżeństwa',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wskaż rozpoznanie i okres choroby psychicznej albo niedorozwoju umysłowego w chwili zawarcia małżeństwa (art. 12 § 1 i 2 KRO).',
      'Udokumentuj stan zdrowia opinią lekarza psychiatry lub psychologa — sąd nie opiera się na samym oświadczeniu strony.',
      'Sprawdź, czy choroba nie ustała przed wytoczeniem powództwa; w takim wypadku żądanie jest wyłączone (art. 12 § 3 KRO).',
      'Wykaż swoją legitymację jako małżonka — powództwo może wytoczyć każdy z małżonków (art. 12 § 2 KRO).',
      'Wskaż, czy żądasz orzeczenia o złej wierze małżonka (art. 20 KRO).'
    ],
    heading: 'POZEW O UNIEWAŻNIENIE MAŁŻEŃSTWA',
    intro:
      'Na podstawie art. 12 § 2 w związku z art. 17 Kodeksu rodzinnego i opiekuńczego wnoszę pozew o unieważnienie małżeństwa wskazanego niżej.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Drugi małżonek — imię, nazwisko i adres.'), heading: 'Pozwany' },
      { field: f('malzenstwo', 'Małżeństwo do unieważnienia', 'Data i miejsce zawarcia oraz numer aktu małżeństwa.'), heading: 'Małżeństwo' },
      {
        field: f('choroba', 'Choroba psychiczna lub niedorozwój umysłowy', 'Rozpoznanie, okres choroby i dokumentacja medyczna z czasu zawarcia małżeństwa.'),
        heading: 'Podstawa unieważnienia'
      },
      {
        field: f('ustanieChoroby', 'Czy choroba ustała', 'Czy i kiedy stan chorobowy ustał. Jeżeli nie ustał — wpisz „nie ustał”.'),
        heading: 'Okoliczność z art. 12 § 3 KRO'
      },
      {
        field: f('zlaWiara', 'Żądanie co do złej wiary', 'Wybierz żądanie odpowiadające stanowisku strony.', 'select', [
          'nie żądam orzeczenia o złej wierze',
          'żądanie orzeczenia o złej wierze pozwanego',
          'żądanie orzeczenia o złej wierze obojga małżonków'
        ]),
        heading: 'Zła wiara'
      }
    ],
    requests: [
      'unieważnienie małżeństwa wskazanego wyżej',
      'dopuszczenie dowodu z opinii biegłego lekarza psychiatry albo psychologa',
      'orzeczenie o złej wierze w zakresie wskazanym we wniosku',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod7-pozew-alimenty-byly-malzonek',
    category: 'Rodzinne',
    title: 'Pozew o alimenty od byłego małżonka w niedostatku',
    description:
      'Małżonek rozwiedziony, który nie został uznany za wyłącznie winnego rozkładu pożycia i znajduje się w niedostatku, może żądać od drugiego małżonka środków utrzymania (art. 60 § 1 KRO). Zakres zależy od potrzeb i możliwości stron (art. 135 KRO w związku z art. 61 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('60'), kro('61'), kro('135'), kro('137')],
    authority:
      'Sąd rejonowy (wydział rodzinny) — właściwość miejscową sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu na wytoczenie powództwa. Roszczenia alimentacyjne przedawniają się z upływem trzech lat (art. 137 § 1 KRO). Sprawdź art. 60 § 3 KRO: obowiązek wygasa m.in. po zawarciu przez uprawnionego nowego małżeństwa, a w oznaczonych wypadkach po upływie pięciu lat od rozwodu.',
    risk: 'high',
    attachments: [
      'Odpis wyroku rozwodowego z klauzulą prawomocności',
      'Dokumenty o sytuacji majątkowej i dochodach obu stron',
      'Dokumenty potwierdzające niedostatek uprawnionego (wydatki, stan zdrowia, brak dochodów)',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wykaż, że nie zostałeś uznany za wyłącznie winnego rozkładu pożycia (art. 60 § 1 KRO).',
      'Opisz swój niedostatek faktami: brak dochodów, koszty leczenia, niemożność podjęcia pracy — z dokumentami.',
      'Wskaż możliwości zarobkowe i majątkowe pozwanego; nie opieraj się na domysłach (art. 135 § 1 KRO).',
      'Sprawdź, czy nie zachodzi wygaśnięcie obowiązku z art. 60 § 3 KRO — nowe małżeństwo uprawnionego albo upływ pięciu lat.',
      'Przygotuj zestawienie potrzeb i dochodów obu stron jako załącznik do pozwu.'
    ],
    heading: 'POZEW O ALIMENTY OD BYŁEGO MAŁŻONKA',
    intro:
      'Na podstawie art. 60 § 1 w związku z art. 61 Kodeksu rodzinnego i opiekuńczego wnoszę o zasądzenie od pozwanego środków utrzymania na moją rzecz.',
    sections: [
      { field: f('pozwany', 'Pozwany (były małżonek)', 'Imię, nazwisko i adres byłego małżonka.'), heading: 'Pozwany' },
      {
        field: f('rozwod', 'Orzeczenie rozwodu', 'Sąd, sygnatura, data wyroku i data prawomocności; wskaż, jak rozstrzygnięto o winie.'),
        heading: 'Rozwód'
      },
      {
        field: f('niedostatek', 'Niedostatek uprawnionego', 'Sytuacja życiowa, dochody, wydatki i stan zdrowia; dlaczego nie jesteś w stanie utrzymać się samodzielnie.'),
        heading: 'Niedostatek'
      },
      {
        field: f('mozliwosci', 'Możliwości pozwanego', 'Co wiesz o pracy, dochodach i majątku pozwanego; każdy fakt z dowodem.'),
        heading: 'Możliwości zobowiązanego'
      },
      {
        field: f('wykluczenia', 'Okoliczności wyłączające obowiązek', 'Czy zawarłeś nowe małżeństwo, czy upłynęło pięć lat od rozwodu. Jeżeli nie dotyczy — wpisz „brak”.'),
        heading: 'Okoliczności z art. 60 § 3 KRO'
      }
    ],
    requests: [
      'zasądzenie od pozwanego na moją rzecz alimentów w kwocie odpowiadającej usprawiedliwionym potrzebom i możliwościom pozwanego, płatnych miesięcznie z góry',
      'przeprowadzenie dowodów wskazanych w uzasadnieniu',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note:
      'Alimenty od byłego małżonka to inna instytucja niż alimenty na dziecko; przesłanką jest m.in. niedostatek i brak wyłącznej winy w rozkładzie pożycia. ' +
      LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod7-wniosek-kurator-osoba-niepelnosprawna',
    category: 'Rodzinne',
    title: 'Wniosek o ustanowienie kuratora dla pełnoletniej osoby niepełnosprawnej',
    description:
      'Jeżeli pełnoletnia osoba niepełnosprawna potrzebuje wsparcia w prowadzeniu spraw, sąd opiekuńczy ustanawia dla niej kuratora i określa zakres jego obowiązków oraz uprawnień (art. 183 KRO). Kurator reprezentuje osobę tylko wtedy, gdy sąd tak postanowi.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('183'), kro('178'), kro('180')],
    authority:
      'Sąd opiekuńczy (sąd rejonowy — wydział rodzinny), miejsca zamieszkania osoby niepełnosprawnej; właściwość sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — wniosek można złożyć, gdy osoba niepełnosprawna potrzebuje wsparcia (art. 183 § 1 KRO). Sprawdź, czy nie zachodzi pilna potrzeba zabezpieczenia jej spraw lub majątku.',
    risk: 'high',
    attachments: [
      'Orzeczenie o niepełnosprawności, stopniu niepełnosprawności albo inny dokument potwierdzający stan osoby',
      'Dokumenty opisujące sprawy wymagające wsparcia (np. korespondencja urzędowa, umowy, sprawy bankowe)',
      'Oświadczenie kandydata na kuratora o wyrażeniu zgody i gotowości pełnienia funkcji',
      'Odpis wniosku dla uczestników'
    ],
    checklist: [
      'Wykaż, że osoba jest pełnoletnia i niepełnosprawna oraz potrzebuje wsparcia w prowadzeniu spraw (art. 183 § 1 KRO).',
      'Wskaż konkretne sprawy lub rodzaj spraw, w których wsparcie jest potrzebne — nie ograniczaj się do ogólnego opisu.',
      'Zaproponuj kandydata na kuratora; osoba niepełnosprawna może wskazać swojego kandydata (art. 183 KRO).',
      'Wyraźnie rozróżnij wsparcie od reprezentacji: kurator reprezentuje osobę tylko wtedy, gdy sąd tak postanowi (art. 183 KRO).',
      'Sprawdź, czy kuratela nie stała się zbędna albo czy nie zachodzi potrzeba jej uchylenia (art. 180 KRO).'
    ],
    heading: 'WNIOSEK O USTANOWIENIE KURATORA',
    intro:
      'Na podstawie art. 183 § 1 w związku z art. 178 Kodeksu rodzinnego i opiekuńczego wnoszę o ustanowienie kuratora dla pełnoletniej osoby niepełnosprawnej wskazanej niżej.',
    sections: [
      {
        field: f('osoba', 'Osoba niepełnosprawna', 'Imię, nazwisko, data urodzenia, adres i podstawa stwierdzenia niepełnosprawności.'),
        heading: 'Osoba niepełnosprawna'
      },
      {
        field: f('wsparcie', 'Zakres potrzebnego wsparcia', 'Sprawy, w których osoba potrzebuje pomocy: urzędowe, majątkowe, zdrowotne, finansowe.'),
        heading: 'Wsparcie'
      },
      {
        field: f('kandydat', 'Kandydat na kuratora', 'Imię, nazwisko, adres, relacja do osoby i kwalifikacje; dołącz oświadczenie o zgodzie.'),
        heading: 'Kandydat'
      },
      {
        field: f('reprezentacja', 'Żądany zakres reprezentacji', 'Wybierz zakres odpowiadający potrzebom osoby.', 'select', [
          'wsparcie bez reprezentacji',
          'reprezentacja w sprawach wskazanych przez sąd',
          'reprezentacja w sprawach określonego rodzaju'
        ]),
        heading: 'Reprezentacja'
      },
      {
        field: f('stanowisko', 'Stanowisko osoby niepełnosprawnej', 'Czy osoba zgadza się na kuratora i kandydata; jeżeli nie może wyrazić stanowiska — wyjaśnij dlaczego.'),
        heading: 'Stanowisko'
      }
    ],
    requests: [
      'ustanowienie kuratora dla osoby niepełnosprawnej wskazanej we wniosku',
      'określenie zakresu obowiązków i uprawnień kuratora, w tym zakresu reprezentacji',
      'przeprowadzenie dowodów wskazanych w uzasadnieniu'
    ],
    note:
      'Kurator nie zastępuje osoby niepełnosprawnej w całokształcie życia — zakres wsparcia i reprezentacji określa sąd. ' +
      LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod7-wniosek-kurator-osoba-nieobecna',
    category: 'Rodzinne',
    title: 'Wniosek o ustanowienie kuratora dla osoby nieobecnej',
    description:
      'Dla ochrony praw osoby, która z powodu nieobecności nie może prowadzić swoich spraw, a nie ma pełnomocnika, ustanawia się kuratora (art. 184 § 1 KRO). Kurator powinien przede wszystkim ustalić miejsce pobytu osoby i zawiadomić ją o stanie spraw (art. 184 § 2 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('184'), kro('178'), kro('180')],
    authority:
      'Sąd opiekuńczy (sąd rejonowy — wydział rodzinny); właściwość miejscową sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — kuratora ustanawia się dla ochrony praw osoby nieobecnej (art. 184 § 1 KRO). Sprawdź art. 184 § 3 KRO: kuratora nie ustanawia się, jeżeli istnieją przesłanki uznania osoby za zmarłą.',
    risk: 'high',
    attachments: [
      'Dokumenty potwierdzające nieobecność i jej okoliczności (korespondencja, relacje, zawiadomienia)',
      'Dokumenty dotyczące praw i spraw wymagających ochrony (np. nieruchomość, rachunek, postępowanie)',
      'Oświadczenie kandydata na kuratora o zgodzie na pełnienie funkcji',
      'Odpis wniosku dla uczestników'
    ],
    checklist: [
      'Wykaż, że osoba jest nieobecna i z tego powodu nie może prowadzić swoich spraw (art. 184 § 1 KRO).',
      'Wskaż, że osoba nie ma pełnomocnika albo pełnomocnik nie może lub nienależycie wykonuje czynności (art. 184 § 1 KRO).',
      'Opisz, jakie prawa i sprawy wymagają ochrony — z dokumentami i terminami, jeżeli są.',
      'Pamiętaj, że kurator ma najpierw ustalić miejsce pobytu osoby i zawiadomić ją o stanie spraw (art. 184 § 2 KRO).',
      'Sprawdź, czy nie zachodzą przesłanki uznania osoby za zmarłą — wtedy kuratora nie ustanawia się (art. 184 § 3 KRO).'
    ],
    heading: 'WNIOSEK O USTANOWIENIE KURATORA DLA OSOBY NIEOBECNEJ',
    intro:
      'Na podstawie art. 184 § 1 w związku z art. 178 Kodeksu rodzinnego i opiekuńczego wnoszę o ustanowienie kuratora dla osoby nieobecnej wskazanej niżej.',
    sections: [
      {
        field: f('osobaNieobecna', 'Osoba nieobecna', 'Imię, nazwisko, ostatni znany adres i data urodzenia, jeżeli są znane.'),
        heading: 'Osoba nieobecna'
      },
      {
        field: f('nieobecnosc', 'Okoliczności nieobecności', 'Od kiedy osoba jest nieobecna, gdzie widziano ją ostatnio i jakie podjęto próby kontaktu.'),
        heading: 'Nieobecność'
      },
      {
        field: f('sprawy', 'Prawa wymagające ochrony', 'Jakie sprawy nie mogą czekać: terminy, umowy, rachunki, postępowania — z sygnaturami, jeżeli istnieją.'),
        heading: 'Przedmiot ochrony'
      },
      {
        field: f('poszukiwania', 'Próby ustalenia miejsca pobytu', 'Kogo pytano, jakie pisma wysłano i z jakim skutkiem. Jeżeli prób nie było — wyjaśnij dlaczego.'),
        heading: 'Poszukiwania'
      },
      {
        field: f('kandydat', 'Kandydat na kuratora', 'Imię, nazwisko, adres, relacja do osoby nieobecnej i oświadczenie o zgodzie.'),
        heading: 'Kandydat'
      }
    ],
    requests: [
      'ustanowienie kuratora dla osoby nieobecnej wskazanej we wniosku',
      'zobowiązanie kuratora do ustalenia miejsca pobytu osoby nieobecnej i zawiadomienia jej o stanie spraw',
      'przeprowadzenie dowodów wskazanych w uzasadnieniu'
    ],
    note:
      'Kurator działa w granicach określonych przez sąd i nie zastępuje osoby nieobecnej w sprawach, których sąd nie objął kuratelą. ' +
      LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod7-wniosek-opieka-ubezwlasnowolniony',
    category: 'Rodzinne',
    title: 'Wniosek o ustanowienie opieki nad osobą ubezwłasnowolnioną całkowicie',
    description:
      'Do opieki nad ubezwłasnowolnionym całkowicie stosuje się odpowiednio przepisy o opiece nad małoletnim (art. 175 KRO). Opiekunem powinien być przede wszystkim małżonek, a w braku tego — ojciec lub matka (art. 176 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('175'), kro('176'), kro('145'), kro('153')],
    authority:
      'Sąd opiekuńczy (sąd rejonowy — wydział rodzinny), miejsca zamieszkania osoby ubezwłasnowolnionej; właściwość sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — opiekę ustanawia sąd opiekuńczy, skoro tylko poweźmie wiadomość o prawnym powodzie (art. 145 § 2 KRO w związku z art. 175 KRO). Sprawdź, czy nie trzeba zabezpieczyć osoby lub jej majątku do czasu objęcia opieki (art. 147 KRO).',
    risk: 'high',
    attachments: [
      'Odpis prawomocnego postanowienia o ubezwłasnowolnieniu całkowicie',
      'Odpis skrócony aktu urodzenia osoby ubezwłasnowolnionej',
      'Oświadczenie kandydata na opiekuna o zgodzie na objęcie opieki',
      'Dokumenty o relacji kandydata z osobą i jego kwalifikacjach',
      'Odpis wniosku dla uczestników'
    ],
    checklist: [
      'Dołącz prawomocne postanowienie o ubezwłasnowolnieniu całkowicie — bez niego opieka nie może być ustanowiona (art. 175 KRO).',
      'Wskaż kandydata zgodnie z kolejnością z art. 176 KRO: przede wszystkim małżonek, a w braku — ojciec lub matka.',
      'Sprawdź, czy kandydat nie podlega wyłączeniu z art. 148 KRO w związku z art. 175 KRO.',
      'Opisz majątek osoby i wskaż, czy wymaga zabezpieczenia lub inwentarza (art. 147 i art. 160 KRO).',
      'Pamiętaj, że opiekun obejmuje opiekę przez złożenie przyrzeczenia przed sądem (art. 153 KRO w związku z art. 175 KRO).'
    ],
    heading: 'WNIOSEK O USTANOWIENIE OPIEKI',
    intro:
      'Na podstawie art. 175 w związku z art. 176 i art. 145 § 2 Kodeksu rodzinnego i opiekuńczego wnoszę o ustanowienie opieki nad osobą ubezwłasnowolnioną całkowicie wskazaną niżej.',
    sections: [
      {
        field: f('osoba', 'Osoba ubezwłasnowolniona', 'Imię, nazwisko, data urodzenia i adres osoby ubezwłasnowolnionej całkowicie.'),
        heading: 'Osoba pod opieką'
      },
      {
        field: f('orzeczenie', 'Orzeczenie o ubezwłasnowolnieniu', 'Sąd, sygnatura, data i data prawomocności postanowienia o ubezwłasnowolnieniu całkowicie.'),
        heading: 'Orzeczenie'
      },
      {
        field: f('kandydat', 'Kandydat na opiekuna', 'Imię, nazwisko, adres, relacja do osoby (małżonek, rodzic, inna osoba) i kwalifikacje.'),
        heading: 'Kandydat'
      },
      {
        field: f('uzasadnienie', 'Uzasadnienie kandydatury', 'Dlaczego kandydat daje rękojmię należytej opieki i dlaczego wybór jest zgodny z dobrem osoby.'),
        heading: 'Uzasadnienie'
      },
      {
        field: f('majatek', 'Majątek i potrzeby zabezpieczenia', 'Czy osoba ma majątek, czy wymaga inwentarza albo zabezpieczenia do czasu objęcia opieki. Jeżeli brak — wpisz „brak”.'),
        heading: 'Majątek'
      }
    ],
    requests: [
      'ustanowienie opieki nad osobą ubezwłasnowolnioną całkowicie wskazaną we wniosku',
      'wyznaczenie kandydata wskazanego we wniosku na opiekuna',
      'podjęcie czynności zabezpieczających osobę i jej majątek do czasu objęcia opieki, jeżeli są potrzebne'
    ],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod7-wniosek-opiekun-zezwolenie',
    category: 'Rodzinne',
    title: 'Wniosek opiekuna o zezwolenie na ważniejszą czynność dotyczącą małoletniego',
    description:
      'Opiekun powinien uzyskać zezwolenie sądu opiekuńczego we wszelkich ważniejszych sprawach dotyczących osoby lub majątku małoletniego (art. 156 KRO). Do sprawowania opieki stosuje się odpowiednio przepisy o władzy rodzicielskiej (art. 155 § 2 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('156'), kro('155'), kro('159')],
    authority:
      'Sąd opiekuńczy sprawujący nadzór nad opieką; właściwość miejscową sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — zezwolenia udziela sąd opiekuńczy w ważniejszych sprawach dotyczących osoby lub majątku małoletniego (art. 156 KRO). Sprawdź, czy czynność nie wymaga zgody sądu spadku.',
    risk: 'high',
    attachments: [
      'Odpis postanowienia o ustanowieniu opieki',
      'Odpis skrócony aktu urodzenia małoletniego',
      'Dokumenty opisujące planowaną czynność (umowa, oferta, dokumentacja medyczna, projekt)',
      'Odpis wniosku dla uczestników'
    ],
    checklist: [
      'Wskaż, dlaczego czynność jest ważniejsza i przekracza zwykły zarząd (art. 156 KRO).',
      'Opisz korzyść dla małoletniego — nie wystarczy zgoda opiekuna ani drugiego rodzica.',
      'Sprawdź, czy nie zachodzi konflikt interesów z art. 159 KRO; w takim wypadku potrzebny jest kurator lub reprezentant.',
      'Dołącz dokumenty, na których sąd ma się oprzeć: projekt umowy, wycenę, opinię lekarza lub szkoły.',
      'Sprawdź, czy sprawa nie należy do sądu spadku — wtedy wniosek kierujesz do innego sądu.'
    ],
    heading: 'WNIOSEK O ZEZWOLENIE NA WAŻNIEJSZĄ CZYNNOŚĆ',
    intro:
      'Na podstawie art. 156 w związku z art. 155 § 2 Kodeksu rodzinnego i opiekuńczego wnoszę o zezwolenie na dokonanie czynności dotyczącej małoletniego wskazanego niżej.',
    sections: [
      { field: f('osoba', 'Małoletni pod opieką', 'Imię, nazwisko, data urodzenia i adres małoletniego.'), heading: 'Małoletni' },
      {
        field: f('orzeczenie', 'Orzeczenie o ustanowieniu opieki', 'Sąd, sygnatura i data postanowienia o ustanowieniu opieki.'),
        heading: 'Opieka'
      },
      {
        field: f('czynnosc', 'Planowana czynność', 'Na czym polega czynność, kto jest jej stroną, jaki jest jej cel i termin.'),
        heading: 'Czynność'
      },
      {
        field: f('korzysc', 'Korzyść dla małoletniego', 'Dlaczego czynność służy dobru małoletniego i jakie ryzyka zostały wyeliminowane.'),
        heading: 'Uzasadnienie'
      },
      {
        field: f('dokumenty', 'Dokumenty do oceny', 'Umowa, oferta, wycena, opinia lekarza, zaświadczenie ze szkoły — wskaż, co dołączasz.'),
        heading: 'Dokumenty'
      }
    ],
    requests: [
      'zezwolenie na dokonanie czynności wskazanej we wniosku',
      'przeprowadzenie dowodów wskazanych w uzasadnieniu'
    ],
    note: LAWYER,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod7-wniosek-zwolnienie-obowiazku-objecia-opieki',
    category: 'Rodzinne',
    title: 'Wniosek o zwolnienie od obowiązku objęcia opieki',
    description:
      'Każdy, kogo sąd ustanowi opiekunem, obowiązany jest opiekę objąć; z ważnych powodów sąd może zwolnić od tego obowiązku (art. 152 KRO). To inna sytuacja niż zwolnienie z opieki już sprawowanej (art. 169 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('152'), kro('153'), kro('148')],
    authority:
      'Sąd opiekuńczy, który wyznaczył opiekuna; właściwość miejscową sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — wniosek rozpatruje sąd z ważnych powodów (art. 152 KRO). Sprawdź, czy nie upłynął czas na złożenie przyrzeczenia i objęcie opieki (art. 153 KRO).',
    risk: 'high',
    attachments: [
      'Odpis postanowienia o wyznaczeniu na opiekuna',
      'Odpis skrócony aktu urodzenia małoletniego',
      'Dokumenty potwierdzające ważne powody niemożności objęcia opieki',
      'Wskazanie osoby, która może objąć opiekę, albo informacja o osobach bliskich'
    ],
    checklist: [
      'Wskaż ważny powód, dla którego nie możesz objąć opieki: choroba, odległość, przeciążenie obowiązkami, konflikt interesów.',
      'Udokumentuj powód zaświadczeniem lekarskim, dokumentem zatrudnienia lub innym dowodem.',
      'Sprawdź, czy nie zachodzi przeszkoda z art. 148 KRO — niektóre osoby nie mogą być opiekunami.',
      'Wskaż, kto może objąć opiekę po Tobie, albo opisz sytuację rodzinną małoletniego.',
      'Pamiętaj, że do czasu wyznaczenia nowego opiekuna sąd może wydać zarządzenia ochronne (art. 147 KRO).'
    ],
    heading: 'WNIOSEK O ZWOLNIENIE OD OBOWIĄZKU OBJĘCIA OPIEKI',
    intro:
      'Na podstawie art. 152 Kodeksu rodzinnego i opiekuńczego wnoszę o zwolnienie mnie od obowiązku objęcia opieki nad małoletnim wskazanym niżej.',
    sections: [
      {
        field: f('wyznaczenie', 'Postanowienie o wyznaczeniu', 'Sąd, sygnatura i data postanowienia, którym zostałem wyznaczony na opiekuna.'),
        heading: 'Wyznaczenie'
      },
      { field: f('osoba', 'Małoletni', 'Imię, nazwisko, data urodzenia i adres małoletniego.'), heading: 'Małoletni' },
      {
        field: f('powody', 'Ważne powody', 'Fakty i dokumenty uzasadniające niemożność objęcia opieki. Bez ogólnych ocen.'),
        heading: 'Ważne powody'
      },
      {
        field: f('przeszkody', 'Przeszkody z art. 148 KRO', 'Czy zachodzi któraś z przeszkód ustawowych. Jeżeli nie — wpisz „brak”.'),
        heading: 'Przeszkody'
      },
      {
        field: f('przejecie', 'Osoba mogąca objąć opiekę', 'Kto może przejąć opiekę: dane i relacja z małoletnim. Jeżeli nie znasz — opisz sytuację.'),
        heading: 'Przejęcie opieki'
      }
    ],
    requests: [
      'zwolnienie mnie od obowiązku objęcia opieki nad małoletnim wskazanym we wniosku',
      'wyznaczenie innej osoby na opiekuna albo podjęcie czynności potrzebnych do jej wyznaczenia',
      'przeprowadzenie dowodów wskazanych w uzasadnieniu'
    ],
    note:
      'Zwolnienie od objęcia opieki dotyczy sytuacji przed jej objęciem; zwolnienie z opieki już sprawowanej reguluje art. 169 KRO. ' +
      LAWYER,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod7-wniosek-kurator-przemijajaca-przeszkoda',
    category: 'Rodzinne',
    title: 'Wniosek o ustanowienie kuratora dla małoletniego na czas przemijającej przeszkody opiekuna',
    description:
      'Jeżeli opiekun doznaje przemijającej przeszkody w sprawowaniu opieki, sąd opiekuńczy może ustanowić kuratora (art. 157 KRO). Kurator działa w zakresie określonym przez sąd i tylko przez czas przeszkody.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('157'), kro('147'), kro('178')],
    authority:
      'Sąd opiekuńczy (sąd rejonowy — wydział rodzinny), który sprawuje nadzór nad opieką; właściwość sprawdź w aktualnych przepisach procesowych.',
    deadline:
      'Brak terminu — kuratora można ustanowić, gdy opiekun doznaje przemijającej przeszkody (art. 157 KRO). Sprawdź, czy przeszkoda jest przemijająca, a nie trwała; przy trwałej przeszkodzie rozważ zwolnienie opiekuna (art. 169 KRO).',
    risk: 'high',
    attachments: [
      'Odpis postanowienia o ustanowieniu opieki',
      'Odpis skrócony aktu urodzenia małoletniego',
      'Dokumenty potwierdzające przemijającą przeszkodę opiekuna (np. zaświadczenie lekarskie, dokument wyjazdu)',
      'Oświadczenie kandydata na kuratora o zgodzie na pełnienie funkcji'
    ],
    checklist: [
      'Opisz przemijającą przeszkodę opiekuna i jej przewidywany czas trwania (art. 157 KRO).',
      'Wskaż, jakie sprawy małoletniego nie mogą czekać i wymagają działania w czasie przeszkody.',
      'Zaproponuj kandydata na kuratora i dołącz jego oświadczenie; sprawdź przeszkody z art. 148 KRO w związku z art. 178 § 2 KRO.',
      'Pamiętaj, że kurator działa tylko w zakresie określonym przez sąd i przez czas przeszkody.',
      'Jeżeli przeszkoda okaże się trwała, rozważ wniosek o zwolnienie opiekuna (art. 169 KRO) — to inna instytucja.'
    ],
    heading: 'WNIOSEK O USTANOWIENIE KURATORA',
    intro:
      'Na podstawie art. 157 w związku z art. 178 Kodeksu rodzinnego i opiekuńczego wnoszę o ustanowienie kuratora dla małoletniego wskazanego niżej na czas przemijającej przeszkody opiekuna.',
    sections: [
      { field: f('dziecko', 'Małoletni', 'Imię, nazwisko, data urodzenia i adres małoletniego.'), heading: 'Małoletni' },
      {
        field: f('opiekun', 'Opiekun', 'Imię, nazwisko i adres opiekuna; sygnatura postanowienia o ustanowieniu opieki.'),
        heading: 'Opiekun'
      },
      {
        field: f('przeszkoda', 'Przemijająca przeszkoda', 'Na czym polega przeszkoda, od kiedy trwa i kiedy ma się skończyć.'),
        heading: 'Przeszkoda'
      },
      {
        field: f('sprawy', 'Sprawy wymagające działania', 'Jakie sprawy małoletniego wymagają załatwienia w czasie przeszkody — z terminami i dokumentami.'),
        heading: 'Sprawy'
      },
      {
        field: f('kandydat', 'Kandydat na kuratora', 'Imię, nazwisko, adres, relacja do małoletniego i oświadczenie o zgodzie.'),
        heading: 'Kandydat'
      }
    ],
    requests: [
      'ustanowienie kuratora dla małoletniego wskazanego we wniosku na czas przemijającej przeszkody opiekuna',
      'określenie zakresu czynności kuratora',
      'przeprowadzenie dowodów wskazanych w uzasadnieniu'
    ],
    note:
      'Kurator z art. 157 KRO nie zastępuje opiekuna na stałe — działa tylko w czasie przemijającej przeszkody. ' +
      CHILD_EMERGENCY +
      ' ' +
      LAWYER,
    withSygnatura: true,
    addedIn: BATCH,
    audience: 'obywatel'
  })
];
