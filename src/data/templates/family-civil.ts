import type { LetterTemplate, TemplateField } from '../../lib/types';
import { SN_I_CSK_2625_25, SR_III_RC_5_24 } from '../case-anchors';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 2 sesji 3: sprawy rodzinne, spadkowe i spory o zapłatę.
 * Artykuły sprawdzone w korpusie (KRO, KC, KPC). Instytucje opisane w artykułach z indeksem górnym
 * (np. mediacja 183¹ KPC, separacja 61¹ KRO) nie mają odrębnych rekordów w korpusie — świadomie pominięte.
 * Opłat sądowych nie podajemy: ustawa o kosztach sądowych w sprawach cywilnych nie jest w korpusie.
 */

const BATCH = '2026-12-05-s3';
const KRO = 'https://api.sejm.gov.pl/eli/acts/DU/2026/236/text.pdf?type=T';
const KRO_LABEL = 'Kodeks rodzinny i opiekuńczy — tekst jednolity (API Sejmu)';
const KC = 'https://api.sejm.gov.pl/eli/acts/DU/2026/795/text.pdf?type=T';
const KC_LABEL = 'Kodeks cywilny — tekst jednolity (API Sejmu)';
const KPC = 'https://api.sejm.gov.pl/eli/acts/DU/2026/468/text.pdf?type=T';
const KPC_LABEL = 'Kodeks postępowania cywilnego — tekst jednolity (API Sejmu)';

const kro = (article: string) => ({ actSlug: 'kro', actShort: 'KRO', article });
const kc = (article: string) => ({ actSlug: 'kc', actShort: 'KC', article });
const kpc = (article: string) => ({ actSlug: 'kpc', actShort: 'KPC', article });

function f(id: string, label: string, hint: string, type: TemplateField['type'] = 'textarea', required = true, options?: string[]): TemplateField {
  return { id, label, hint, type, required, ...(options ? { options } : {}) };
}

const FEE = 'Opłatę sądową sprawdź w aktualnej ustawie o kosztach sądowych w sprawach cywilnych (poza korpusem ePapug).';
const LAWYER = 'Sprawa wysokiego ryzyka — skonsultuj pismo z adwokatem lub radcą prawnym.';

const POZWANY = f('pozwany', 'Pozwany / uczestnik', 'Imię, nazwisko i adres drugiej strony. Nie wpisuj danych, których nie znasz.');

export const FAMILY_CIVIL_TEMPLATES: LetterTemplate[] = [
  // ——— Rodzinne ———
  buildTemplate({
    id: 'rod-pozew-alimenty',
    category: 'Rodzinne',
    title: 'Pozew o alimenty na dziecko',
    description: 'Pozew rodzica w imieniu dziecka. Zakres alimentów zależy od potrzeb uprawnionego i możliwości zobowiązanego (art. 135 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('133'), kro('135'), kro('137'), kpc('32'), kpc('187')],
    authority: 'Sąd rejonowy (wydział rodzinny); powództwo można wytoczyć według miejsca zamieszkania uprawnionego (art. 32 KPC)',
    deadline: 'Brak terminu na wniesienie pozwu. Roszczenia o świadczenia alimentacyjne przedawniają się z upływem 3 lat (art. 137 § 1 KRO).',
    risk: 'high',
    attachments: [
      'Odpis skrócony aktu urodzenia dziecka',
      'Zestawienie kosztów utrzymania dziecka z rachunkami',
      'Dokumenty o dochodach rodzica sprawującego opiekę',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wskaż kwotę miesięczną i termin płatności — żądanie musi być dokładnie określone (art. 187 § 1 pkt 1 KPC).',
      'Udokumentuj usprawiedliwione potrzeby dziecka (art. 135 § 1 KRO).',
      'Opisz, co wiesz o możliwościach zarobkowych pozwanego — bez domysłów.',
      'Napisz, czy podjęto próbę mediacji lub innego pozasądowego rozwiązania (art. 187 § 1 pkt 3 KPC).',
      'Rozważ wniosek o zabezpieczenie alimentów na czas procesu (art. 753 KPC).',
      FEE
    ],
    heading: 'POZEW O ALIMENTY',
    intro:
      'Działając w imieniu małoletniego dziecka, na podstawie art. 133 § 1 i art. 135 Kodeksu rodzinnego i opiekuńczego wnoszę pozew o zasądzenie alimentów.',
    sections: [
      { field: POZWANY, heading: 'Pozwany' },
      { field: f('dziecko', 'Dziecko (powód)', 'Imię, nazwisko, data urodzenia dziecka.'), heading: 'Powód — małoletni' },
      { field: f('kwota', 'Żądana kwota', 'Kwota miesięcznie, termin płatności, np. do 10. dnia miesiąca.', 'text') },
      { field: f('potrzeby', 'Usprawiedliwione potrzeby dziecka', 'Wyżywienie, mieszkanie, szkoła, leczenie, zajęcia — z kwotami.'), heading: 'Uzasadnienie — potrzeby uprawnionego' },
      { field: f('mozliwosci', 'Możliwości zarobkowe pozwanego i próba porozumienia', 'Co wiesz o pracy i dochodach pozwanego; czy próbowaliście się porozumieć.'), heading: 'Możliwości zobowiązanego i próba pozasądowa' }
    ],
    requests: [
      'zasądzenie od pozwanego na rzecz małoletniego alimentów w kwocie wskazanej wyżej, płatnych z góry do rąk przedstawiciela ustawowego',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod-zmiana-alimentow',
    category: 'Rodzinne',
    title: 'Pozew o zmianę wysokości alimentów (podwyższenie lub obniżenie)',
    description: 'W razie zmiany stosunków można żądać zmiany orzeczenia lub umowy o alimentach (art. 138 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('138'), kro('135'), kpc('187')],
    authority: 'Sąd rejonowy (wydział rodzinny) — sprawdź właściwość miejscową (art. 27 i 32 KPC)',
    deadline: 'Brak terminu; pozew ma sens, gdy stosunki zmieniły się od poprzedniego orzeczenia lub umowy (art. 138 KRO).',
    risk: 'high',
    attachments: ['Odpis poprzedniego wyroku lub umowy o alimenty', 'Dokumenty potwierdzające zmianę stosunków', 'Odpis pozwu dla pozwanego'],
    checklist: [
      'Wskaż poprzednie orzeczenie lub umowę i ich datę.',
      'Opisz, co zmieniło się od tamtej pory: potrzeby, dochody, sytuacja zdrowotna.',
      'Porównaj stan „wtedy” i „teraz” z dokumentami.',
      'Określ nową kwotę i datę, od której ma obowiązywać.',
      FEE
    ],
    heading: 'POZEW O ZMIANĘ WYSOKOŚCI ALIMENTÓW',
    intro: 'Na podstawie art. 138 Kodeksu rodzinnego i opiekuńczego wnoszę o zmianę wysokości alimentów.',
    sections: [
      { field: POZWANY, heading: 'Pozwany' },
      { field: f('kierunek', 'Rodzaj żądania', 'Podwyższenie albo obniżenie.', 'select', true, ['podwyższenie alimentów', 'obniżenie alimentów']) },
      { field: f('poprzednie', 'Poprzednie orzeczenie lub umowa', 'Sąd, sygnatura, data, dotychczasowa kwota.'), heading: 'Dotychczasowe alimenty' },
      { field: f('zmiana', 'Zmiana stosunków', 'Co zmieniło się od poprzedniego orzeczenia — fakty i dokumenty.'), heading: 'Uzasadnienie — zmiana stosunków' },
      { field: f('kwota', 'Nowa kwota', 'Kwota miesięcznie i data, od której ma obowiązywać.', 'text') }
    ],
    requests: ['zmianę wysokości alimentów zgodnie z żądaniem wskazanym wyżej', 'zasądzenie kosztów postępowania według norm przepisanych'],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel',
    caseAnchors: [SR_III_RC_5_24]
  }),
  buildTemplate({
    id: 'rod-zabezpieczenie-alimentow',
    category: 'Rodzinne',
    title: 'Wniosek o zabezpieczenie alimentów na czas trwania sprawy',
    description: 'W sprawach o alimenty podstawą zabezpieczenia jest jedynie uprawdopodobnienie roszczenia (art. 753 KPC).',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('753'), kpc('730'), kpc('736')],
    authority: 'Sąd rozpoznający sprawę o alimenty (wniosek można zawrzeć w pozwie)',
    deadline: 'Brak jednego terminu; zabezpieczenia można żądać przed wszczęciem postępowania lub w jego toku (art. 730 § 2 KPC).',
    risk: 'high',
    attachments: ['Zestawienie bieżących kosztów utrzymania', 'Dokumenty potwierdzające brak lub niewystarczające świadczenia'],
    checklist: [
      'Wskaż sposób zabezpieczenia: zapłata jednorazowa albo okresowa określonej sumy (art. 753 § 1 KPC).',
      'Uprawdopodobnij roszczenie dokumentami.',
      'Wniosek powinien spełniać wymogi z art. 736 § 1 KPC (sposób zabezpieczenia, suma).',
      'Możesz złożyć wniosek w pozwie albo osobnym pismem.'
    ],
    heading: 'WNIOSEK O UDZIELENIE ZABEZPIECZENIA',
    intro: 'Na podstawie art. 730 i art. 753 § 1 Kodeksu postępowania cywilnego wnoszę o udzielenie zabezpieczenia roszczenia alimentacyjnego na czas trwania postępowania.',
    sections: [
      { field: POZWANY, heading: 'Obowiązany' },
      { field: f('kwota', 'Kwota zabezpieczenia', 'Kwota miesięcznie, płatna do określonego dnia miesiąca.', 'text') },
      { field: f('uprawdopodobnienie', 'Uprawdopodobnienie roszczenia', 'Fakty i dokumenty: potrzeby dziecka, brak łożenia na utrzymanie.'), heading: 'Uzasadnienie' }
    ],
    requests: ['udzielenie zabezpieczenia przez zobowiązanie obowiązanego do płacenia kwoty wskazanej wyżej na czas trwania postępowania'],
    note: LAWYER,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod-pozew-rozwod',
    category: 'Rodzinne',
    title: 'Pozew o rozwód (szkielet)',
    description:
      'Pozew opiera się na zupełnym i trwałym rozkładzie pożycia (art. 56 KRO). Sąd orzeka też o winie, władzy rodzicielskiej, kontaktach i alimentach (art. 57–58 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('56'), kro('57'), kro('58'), kpc('17')],
    authority: 'Sąd okręgowy — sprawy o prawa niemajątkowe (art. 17 pkt 1 KPC); właściwość miejscową sprawdź w aktualnych przepisach',
    deadline: 'Brak terminu. Sprawdź przesłanki negatywne z art. 56 § 2–3 KRO.',
    risk: 'high',
    attachments: ['Odpis zupełny aktu małżeństwa', 'Odpisy skrócone aktów urodzenia małoletnich dzieci', 'Dowody rozkładu pożycia', 'Odpis pozwu dla pozwanego'],
    checklist: [
      'Opisz rozkład pożycia: duchowy, fizyczny, gospodarczy — od kiedy trwa.',
      'Wybierz: rozwód bez orzekania o winie (wymaga zgodnego żądania obojga — art. 57 § 2 KRO) albo z orzekaniem o winie.',
      'Przygotuj propozycje co do władzy rodzicielskiej, kontaktów i alimentów na dzieci (art. 58 § 1 KRO).',
      'Sprawdź przesłanki negatywne z art. 56 § 2–3 KRO (dobro dzieci, zasady współżycia społecznego, sprzeciw małżonka niewinnego).',
      FEE
    ],
    heading: 'POZEW O ROZWÓD',
    intro: 'Na podstawie art. 56 § 1 Kodeksu rodzinnego i opiekuńczego wnoszę o rozwiązanie małżeństwa przez rozwód.',
    sections: [
      { field: POZWANY, heading: 'Pozwany / pozwana' },
      { field: f('malzenstwo', 'Małżeństwo', 'Data i miejsce zawarcia, numer aktu małżeństwa.', 'text') },
      { field: f('wina', 'Orzeczenie o winie', 'Twoje żądanie co do winy.', 'select', true, ['bez orzekania o winie', 'z orzeczeniem o wyłącznej winie pozwanego', 'decyzję pozostawiam po konsultacji z prawnikiem']) },
      { field: f('rozklad', 'Opis rozkładu pożycia', 'Od kiedy nie ma więzi duchowej, fizycznej i gospodarczej. Fakty, nie oceny.'), heading: 'Uzasadnienie — rozkład pożycia' },
      { field: f('dzieci', 'Dzieci: władza rodzicielska, kontakty, alimenty', 'Propozycje co do każdego wspólnego małoletniego dziecka albo „brak wspólnych małoletnich dzieci”.'), heading: 'Wspólne małoletnie dzieci' }
    ],
    requests: [
      'rozwiązanie małżeństwa przez rozwód w zakresie orzeczenia o winie wskazanym wyżej',
      'rozstrzygnięcie o władzy rodzicielskiej, kontaktach i alimentach zgodnie z propozycją',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'szkielet nie zastępuje pozwu przygotowanego przez prawnika. ' + LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod-kontakty-z-dzieckiem',
    category: 'Rodzinne',
    title: 'Wniosek o ustalenie kontaktów z dzieckiem',
    description: 'Rodzice i dziecko mają prawo i obowiązek utrzymywania kontaktów, niezależnie od władzy rodzicielskiej (art. 113 KRO).',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('113'), kro('97')],
    authority: 'Sąd rejonowy (sąd opiekuńczy — wydział rodzinny); właściwość miejscową sprawdź w aktualnych przepisach',
    deadline: 'Brak terminu w art. 113 KRO; sprawdź aktualny przepis.',
    risk: 'high',
    attachments: ['Odpis skrócony aktu urodzenia dziecka', 'Dokumenty o dotychczasowych kontaktach (korespondencja, kalendarz)'],
    checklist: [
      'Zaproponuj konkretny harmonogram: dni, godziny, wakacje, święta.',
      'Opisz dotychczasowe kontakty i przeszkody — bez ocen drugiego rodzica.',
      'Kontakty obejmują też porozumiewanie się na odległość (art. 113 § 2 KRO).',
      'Pamiętaj, że sąd kieruje się dobrem dziecka.'
    ],
    heading: 'WNIOSEK O USTALENIE KONTAKTÓW Z DZIECKIEM',
    intro: 'Na podstawie art. 113 Kodeksu rodzinnego i opiekuńczego wnoszę o ustalenie kontaktów z małoletnim dzieckiem.',
    sections: [
      { field: POZWANY, heading: 'Uczestnik postępowania (drugi rodzic)' },
      { field: f('dziecko', 'Dziecko', 'Imię, nazwisko i data urodzenia dziecka.', 'text') },
      { field: f('harmonogram', 'Proponowane kontakty', 'Dni i godziny, miejsce, wakacje, święta, kontakt telefoniczny.'), heading: 'Proponowany sposób kontaktów' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dotychczasowe kontakty, więź z dzieckiem, przeszkody.'), heading: 'Uzasadnienie' }
    ],
    requests: ['ustalenie kontaktów z małoletnim w sposób wskazany we wniosku'],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'rod-istotne-sprawy-dziecka',
    category: 'Rodzinne',
    title: 'Wniosek o rozstrzygnięcie istotnej sprawy dziecka',
    description: 'O istotnych sprawach dziecka rodzice rozstrzygają wspólnie; w braku porozumienia rozstrzyga sąd opiekuńczy (art. 97 § 2 KRO). Np. zmiana szkoły, wyjazd, leczenie.',
    sourceUrl: KRO,
    sourceLabel: KRO_LABEL,
    legalBasis: [kro('97')],
    authority: 'Sąd opiekuńczy (sąd rejonowy — wydział rodzinny)',
    deadline: 'Brak terminu w art. 97 KRO; jeżeli sprawa jest pilna (np. termin zapisu do szkoły), napisz o tym we wniosku. Sprawdź aktualny przepis.',
    risk: 'high',
    attachments: ['Odpis skrócony aktu urodzenia dziecka', 'Dokumenty dotyczące sprawy (np. oferta szkoły, zalecenie lekarskie)'],
    checklist: [
      'Opisz jedną konkretną sprawę, w której brak porozumienia.',
      'Pokaż próby porozumienia z drugim rodzicem.',
      'Wyjaśnij, dlaczego proponowane rozwiązanie służy dobru dziecka.',
      'Wskaż terminy, które gonią (zapisy, zabiegi).'
    ],
    heading: 'WNIOSEK O ROZSTRZYGNIĘCIE O ISTOTNEJ SPRAWIE DZIECKA',
    intro: 'Na podstawie art. 97 § 2 Kodeksu rodzinnego i opiekuńczego wnoszę o rozstrzygnięcie przez sąd opiekuńczy istotnej sprawy dziecka, w której rodzice nie doszli do porozumienia.',
    sections: [
      { field: POZWANY, heading: 'Uczestnik postępowania (drugi rodzic)' },
      { field: f('sprawa', 'Istotna sprawa dziecka', 'Np. zmiana szkoły, wyjazd za granicę, planowane leczenie.'), heading: 'Sprawa' },
      { field: f('uzasadnienie', 'Uzasadnienie i próby porozumienia', 'Fakty, dokumenty, terminy.'), heading: 'Uzasadnienie' }
    ],
    requests: ['rozstrzygnięcie sprawy w sposób wskazany we wniosku'],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  // ——— Spory o zapłatę ———
  buildTemplate({
    id: 'cyw-wezwanie-do-zaplaty',
    category: 'Cywilne',
    title: 'Przedsądowe wezwanie do zapłaty',
    description: 'Wezwanie dłużnika do spełnienia świadczenia. Gdy termin nie jest oznaczony, świadczenie powinno być spełnione niezwłocznie po wezwaniu (art. 455 KC).',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('455'), kc('476'), kc('481'), kpc('187')],
    authority: 'Dłużnik (pismo do kontrahenta, nie do sądu)',
    deadline: 'Brak terminu ustawowego na wezwanie; sprawdź przedawnienie roszczenia (art. 118 KC).',
    risk: 'elevated',
    attachments: ['Kopia faktury, umowy lub innego dokumentu długu', 'Potwierdzenie wcześniejszych ustaleń (korespondencja)'],
    checklist: [
      'Podaj kwotę, tytuł (faktura, umowa) i numer rachunku.',
      'Wyznacz termin zapłaty — np. 7 lub 14 dni od doręczenia.',
      'Wyślij tak, by mieć dowód doręczenia.',
      'Informacja o próbie pozasądowego rozwiązania sporu jest elementem pozwu (art. 187 § 1 pkt 3 KPC).',
      'Odsetki za opóźnienie: art. 481 KC — wysokość sprawdź w aktualnych przepisach.'
    ],
    heading: 'WEZWANIE DO ZAPŁATY',
    intro: 'Na podstawie art. 455 Kodeksu cywilnego wzywam do zapłaty kwoty wskazanej poniżej.',
    sections: [
      { field: f('kwota', 'Kwota i tytuł', 'Kwota, numer faktury lub umowy, data wymagalności.'), heading: 'Należność' },
      { field: f('termin', 'Termin zapłaty', 'Np. 7 dni od dnia doręczenia wezwania.', 'text') },
      { field: f('rachunek', 'Rachunek do wpłaty', 'Numer rachunku bankowego wierzyciela.', 'text') }
    ],
    requests: ['zapłatę należności w wyznaczonym terminie wraz z odsetkami za opóźnienie liczonymi zgodnie z art. 481 KC'],
    note: 'brak zapłaty może skutkować skierowaniem sprawy do sądu. Nie grozimy działaniami, których nie zamierzamy podjąć.',
    withSygnatura: false,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'cyw-pozew-o-zaplate',
    category: 'Cywilne',
    title: 'Pozew o zapłatę',
    description: 'Pozew w sprawie o świadczenie pieniężne. Musi zawierać m.in. żądanie, wartość przedmiotu sporu, datę wymagalności i fakty (art. 187 KPC).',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('187'), kpc('27'), kc('471'), kc('481')],
    authority: 'Sąd rejonowy albo okręgowy — zależnie od wartości przedmiotu sporu (art. 16–17 KPC); co do zasady sąd miejsca zamieszkania pozwanego (art. 27 KPC)',
    deadline: 'Przed upływem przedawnienia — co do zasady 6 lat, a dla roszczeń okresowych i związanych z działalnością gospodarczą 3 lata (art. 118 KC).',
    risk: 'high',
    attachments: ['Umowa, faktury, korespondencja', 'Wezwanie do zapłaty z dowodem doręczenia', 'Odpis pozwu dla pozwanego'],
    checklist: [
      'Dokładnie określ żądanie i datę wymagalności (art. 187 § 1 pkt 1 i 1¹ KPC — w korpusie scalone z art. 187).',
      'Wskaż fakty i dowody na każdy z nich.',
      'Napisz, czy próbowano mediacji lub innego pozasądowego rozwiązania (art. 187 § 1 pkt 3 KPC).',
      'Sprawdź właściwość rzeczową i miejscową sądu.',
      'Sprawdź, czy sprawa nie podlega postępowaniu uproszczonemu (art. 505 KPC i następne, w korpusie scalone z art. 505).',
      FEE
    ],
    heading: 'POZEW O ZAPŁATĘ',
    intro: 'Na podstawie art. 187 Kodeksu postępowania cywilnego wnoszę pozew o zapłatę.',
    sections: [
      { field: POZWANY, heading: 'Pozwany' },
      { field: f('zadanie', 'Żądanie i wartość przedmiotu sporu', 'Kwota, odsetki od daty, data wymagalności.'), heading: 'Żądanie' },
      { field: f('fakty', 'Fakty i dowody', 'Co się stało, na podstawie jakiej umowy; każdy fakt z dowodem.'), heading: 'Uzasadnienie' },
      { field: f('mediacja', 'Próba pozasądowego rozwiązania', 'Czy była próba mediacji, negocjacji, wezwanie — albo dlaczego jej nie było.'), heading: 'Informacja z art. 187 § 1 pkt 3 KPC' }
    ],
    requests: ['zasądzenie od pozwanego na rzecz powoda kwoty wskazanej wyżej wraz z odsetkami ustawowymi za opóźnienie', 'zasądzenie kosztów procesu według norm przepisanych'],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'cyw-sprzeciw-nakaz-zaplaty',
    category: 'Cywilne',
    title: 'Sprzeciw od nakazu zapłaty (postępowanie upominawcze)',
    description: 'Od nakazu zapłaty w postępowaniu upominawczym pozwany może wnieść sprzeciw; nakaz traci moc w zaskarżonej części (art. 505 KPC).',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('505'), kpc('499')],
    authority: 'Sąd, który wydał nakaz zapłaty',
    deadline:
      'Termin jest wskazany w nakazie i w pouczeniu — co do zasady dwa tygodnie od doręczenia (przepis o terminie, art. 480² KPC, jest w korpusie scalony z rekordem art. 480). Sprawdź pouczenie.',
    risk: 'high',
    attachments: ['Kopia nakazu zapłaty z kopertą lub potwierdzeniem doręczenia', 'Dowody na poparcie zarzutów', 'Odpis sprzeciwu dla powoda'],
    checklist: [
      'Ustal datę doręczenia nakazu — od niej biegnie termin.',
      'Sprawdź, czy to nakaz w postępowaniu upominawczym (sprzeciw), czy nakazowym (zarzuty — inny wzór).',
      'Wskaż, czy zaskarżasz nakaz w całości, czy w części, i przedstaw zarzuty przed wdaniem się w spór co do istoty sprawy.',
      'Podaj fakty i dowody — później może być za późno.',
      'Złóż sprzeciw w formie wskazanej w pouczeniu (np. na urzędowym formularzu lub elektronicznie w EPU).'
    ],
    heading: 'SPRZECIW OD NAKAZU ZAPŁATY',
    intro: 'Na podstawie art. 505 § 1 Kodeksu postępowania cywilnego wnoszę sprzeciw od nakazu zapłaty w postępowaniu upominawczym.',
    sections: [
      { field: f('nakaz', 'Nakaz zapłaty', 'Sąd, data wydania, data doręczenia, kwota.'), heading: 'Zaskarżony nakaz' },
      { field: f('zakres', 'Zakres zaskarżenia', 'W całości albo w części — wskaż którą.', 'select', true, ['w całości', 'w części']) },
      { field: f('zarzuty', 'Zarzuty', 'Np. świadczenie spełnione, kwota zawyżona, roszczenie przedawnione — fakty i dowody.'), heading: 'Zarzuty i uzasadnienie' }
    ],
    requests: ['oddalenie powództwa w zaskarżonej części', 'zasądzenie od powoda kosztów postępowania według norm przepisanych'],
    note: 'sprzeciw nieopłacony lub z brakami może zostać odrzucony — sprawdź wymogi w pouczeniu. ' + LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'cyw-zarzuty-nakaz-nakazowy',
    category: 'Cywilne',
    title: 'Zarzuty od nakazu zapłaty (postępowanie nakazowe)',
    description: 'Od nakazu w postępowaniu nakazowym wnosi się zarzuty, nie sprzeciw (art. 493 KPC). Wymagają wskazania faktów i dowodów na każdy z nich.',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('493'), kpc('485'), kpc('492')],
    authority: 'Sąd, który wydał nakaz zapłaty',
    deadline: 'Termin jest wskazany w nakazie i pouczeniu (przepis o terminie scalony w korpusie z art. 480 KPC). Sprawdź pouczenie.',
    risk: 'high',
    attachments: ['Kopia nakazu zapłaty i dowód doręczenia', 'Dowody na każdy z faktów', 'Odpis zarzutów dla powoda'],
    checklist: [
      'Upewnij się, że to nakaz w postępowaniu nakazowym (art. 485 KPC), nie upominawczym.',
      'Wymień fakty i dowody na każdy z nich (art. 493 § 2 KPC).',
      'Nakaz z chwilą wydania jest tytułem zabezpieczenia (art. 492 § 1 KPC) — zapytaj prawnika o skutki.',
      'Sprawdź opłatę od zarzutów w aktualnych przepisach.'
    ],
    heading: 'ZARZUTY OD NAKAZU ZAPŁATY',
    intro: 'Na podstawie art. 493 § 1 Kodeksu postępowania cywilnego wnoszę zarzuty od nakazu zapłaty wydanego w postępowaniu nakazowym.',
    sections: [
      { field: f('nakaz', 'Nakaz zapłaty', 'Sąd, data wydania, data doręczenia, kwota.'), heading: 'Zaskarżony nakaz' },
      { field: f('zakres', 'Zakres zaskarżenia', 'W całości albo w części.', 'select', true, ['w całości', 'w części']) },
      { field: f('zarzuty', 'Fakty i dowody', 'Każdy fakt z dowodem na jego wykazanie.'), heading: 'Zarzuty, fakty i dowody' }
    ],
    requests: ['uchylenie nakazu zapłaty w zaskarżonej części i oddalenie powództwa', 'zasądzenie kosztów postępowania według norm przepisanych'],
    note: LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'cyw-zabezpieczenie-roszczenia',
    category: 'Cywilne',
    title: 'Wniosek o udzielenie zabezpieczenia roszczenia',
    description: 'W każdej sprawie cywilnej można żądać zabezpieczenia — przed wszczęciem postępowania lub w jego toku (art. 730 KPC).',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('730'), kpc('732'), kpc('736')],
    authority: 'Sąd właściwy do rozpoznania sprawy',
    deadline: 'Przed wszczęciem postępowania lub w jego toku (art. 730 § 2 KPC). Sprawdź skutki złożenia wniosku przed pozwem w aktualnych przepisach.',
    risk: 'high',
    attachments: ['Dowody uprawdopodobniające roszczenie', 'Dowody interesu prawnego w zabezpieczeniu'],
    checklist: [
      'Wskaż sposób zabezpieczenia i — przy roszczeniu pieniężnym — sumę zabezpieczenia (art. 736 § 1 pkt 1 KPC).',
      'Uprawdopodobnij roszczenie i interes prawny w zabezpieczeniu.',
      'Opisz, dlaczego bez zabezpieczenia wykonanie orzeczenia może być utrudnione.',
      'Sprawdź opłatę i obowiązek wniesienia pozwu w terminie po zabezpieczeniu przed procesem.'
    ],
    heading: 'WNIOSEK O UDZIELENIE ZABEZPIECZENIA',
    intro: 'Na podstawie art. 730 § 1 i art. 736 § 1 Kodeksu postępowania cywilnego wnoszę o udzielenie zabezpieczenia roszczenia.',
    sections: [
      { field: POZWANY, heading: 'Obowiązany' },
      { field: f('roszczenie', 'Roszczenie i suma zabezpieczenia', 'Czego dotyczy roszczenie; przy roszczeniu pieniężnym — suma zabezpieczenia.'), heading: 'Roszczenie' },
      { field: f('sposob', 'Sposób zabezpieczenia', 'Np. zajęcie rachunku bankowego, zakaz zbywania rzeczy.'), heading: 'Sposób zabezpieczenia' },
      { field: f('interes', 'Uprawdopodobnienie roszczenia i interesu prawnego', 'Fakty i dowody.'), heading: 'Uzasadnienie' }
    ],
    requests: ['udzielenie zabezpieczenia w sposób wskazany we wniosku'],
    note: LAWYER,
    addedIn: BATCH
  }),
  buildTemplate({
    id: 'cyw-pelnomocnik-z-urzedu',
    category: 'Cywilne',
    title: 'Wniosek o ustanowienie adwokata lub radcy prawnego z urzędu (sprawa cywilna)',
    description: 'Osoba fizyczna niezwolniona od kosztów może żądać pełnomocnika z urzędu po złożeniu oświadczenia o niemożności poniesienia jego kosztów (art. 117 KPC).',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kpc('117')],
    authority: 'Sąd, w którym sprawa ma być wytoczona albo już się toczy — sprawdź aktualny przepis',
    deadline: 'Brak jednego terminu; wniosek nie wstrzymuje biegu terminów procesowych — sprawdź aktualny przepis.',
    risk: 'elevated',
    attachments: ['Oświadczenie o stanie rodzinnym, majątku, dochodach i źródłach utrzymania', 'Dokumenty o dochodach i wydatkach'],
    checklist: [
      'Złóż oświadczenie o stanie rodzinnym, majątku i dochodach (art. 117 § 2 KPC).',
      'Wyjaśnij, dlaczego udział pełnomocnika jest potrzebny w tej sprawie.',
      'Pilnuj terminów procesowych niezależnie od wniosku.',
      'Zachowaj kopię wniosku i oświadczenia.'
    ],
    heading: 'WNIOSEK O USTANOWIENIE PEŁNOMOCNIKA Z URZĘDU',
    intro: 'Na podstawie art. 117 § 2 Kodeksu postępowania cywilnego wnoszę o ustanowienie adwokata lub radcy prawnego z urzędu.',
    sections: [
      { field: f('sprawa', 'Sprawa', 'Czego dotyczy sprawa i czy już się toczy.'), heading: 'Sprawa' },
      { field: f('sytuacja', 'Sytuacja majątkowa', 'Dochody, wydatki, osoby na utrzymaniu — zgodnie z oświadczeniem.'), heading: 'Uzasadnienie' }
    ],
    requests: ['ustanowienie dla mnie adwokata lub radcy prawnego z urzędu'],
    note: 'oświadczenie składa się pod rygorem odpowiedzialności — podawaj prawdziwe dane.',
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  // ——— Spadki ———
  buildTemplate({
    id: 'cyw-stwierdzenie-nabycia-spadku',
    category: 'Cywilne',
    title: 'Wniosek o stwierdzenie nabycia spadku',
    description: 'Sąd na wniosek osoby mającej interes stwierdza nabycie spadku (art. 1025 KC); alternatywą jest akt poświadczenia dziedziczenia u notariusza.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('1025'), kpc('669'), kpc('670')],
    authority: 'Sąd spadku — sąd rejonowy ostatniego miejsca zwykłego pobytu spadkodawcy (sprawdź aktualny przepis)',
    deadline: 'Brak terminu na wniosek. Oświadczenie o przyjęciu lub odrzuceniu spadku — 6 miesięcy (art. 1015 § 1 KC).',
    risk: 'elevated',
    attachments: ['Odpis skrócony aktu zgonu spadkodawcy', 'Odpisy aktów stanu cywilnego wykazujące pokrewieństwo', 'Testament, jeżeli istnieje'],
    checklist: [
      'Wymień wszystkich znanych spadkobierców ustawowych i testamentowych z adresami.',
      'Wskaż, czy spadkodawca zostawił testament.',
      'Sąd bada z urzędu, kto jest spadkobiercą (art. 670 KPC) — podaj pełne informacje.',
      'Rozważ akt poświadczenia dziedziczenia u notariusza (art. 1025 § 1 KC).',
      FEE
    ],
    heading: 'WNIOSEK O STWIERDZENIE NABYCIA SPADKU',
    intro: 'Na podstawie art. 1025 § 1 Kodeksu cywilnego wnoszę o stwierdzenie nabycia spadku.',
    sections: [
      { field: f('spadkodawca', 'Spadkodawca', 'Imię, nazwisko, data i miejsce śmierci, ostatnie miejsce zwykłego pobytu.'), heading: 'Spadkodawca' },
      { field: f('uczestnicy', 'Uczestnicy (spadkobiercy)', 'Imiona, nazwiska, adresy, stopień pokrewieństwa.'), heading: 'Uczestnicy postępowania' },
      { field: f('testament', 'Testament', 'Czy jest testament, gdzie się znajduje.', 'select', true, ['brak testamentu', 'jest testament (dołączam)', 'nie wiem']) }
    ],
    requests: ['stwierdzenie nabycia spadku po spadkodawcy przez spadkobierców zgodnie z ustawą lub testamentem'],
    note: 'spadek może obejmować długi — sprawdź skutki przyjęcia spadku.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'cyw-odrzucenie-spadku',
    category: 'Cywilne',
    title: 'Oświadczenie o odrzuceniu spadku — wniosek o odebranie',
    description: 'Oświadczenie składa się w ciągu 6 miesięcy od dowiedzenia się o tytule powołania (art. 1015 KC), przed notariuszem lub w sądzie rejonowym (art. 640 KPC).',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('1012'), kc('1015'), kpc('640'), kpc('641')],
    authority: 'Notariusz albo sąd rejonowy miejsca zamieszkania lub pobytu składającego (art. 640 § 1 KPC)',
    deadline: '6 miesięcy od dnia, w którym dowiedziałeś się o tytule powołania (art. 1015 § 1 KC). Brak oświadczenia = przyjęcie z dobrodziejstwem inwentarza (art. 1015 § 2 KC).',
    risk: 'high',
    attachments: ['Odpis skrócony aktu zgonu spadkodawcy', 'Dokument potwierdzający datę dowiedzenia się o powołaniu, jeżeli masz'],
    checklist: [
      'Policz 6 miesięcy od dnia, w którym dowiedziałeś się o tytule powołania.',
      'Do zachowania terminu wystarcza złożenie przed jego upływem wniosku do sądu o odebranie oświadczenia (art. 1015 § 1¹ KC — w korpusie w treści art. 1015).',
      'Oświadczenie zawiera dane spadkodawcy, tytuł powołania i treść oświadczenia (art. 641 § 1 KPC).',
      'Odrzucenie przez Ciebie może powołać do spadku Twoje dzieci — zapytaj prawnika.',
      'Za małoletnich odrzucenie może wymagać zezwolenia sądu (art. 1015 § 1² KC).'
    ],
    heading: 'WNIOSEK O ODEBRANIE OŚWIADCZENIA O ODRZUCENIU SPADKU',
    intro: 'Na podstawie art. 1012 i art. 1015 § 1 Kodeksu cywilnego w zw. z art. 640 § 1 Kodeksu postępowania cywilnego wnoszę o odebranie oświadczenia o odrzuceniu spadku.',
    sections: [
      { field: f('spadkodawca', 'Spadkodawca', 'Imię, nazwisko, data i miejsce śmierci, ostatnie miejsce zwykłego pobytu.'), heading: 'Spadkodawca' },
      { field: f('tytul', 'Tytuł powołania', 'Ustawa (stopień pokrewieństwa) albo testament.', 'text') },
      { field: f('dataWiedzy', 'Kiedy dowiedziałeś się o powołaniu', 'Data — od niej liczy się 6 miesięcy.', 'date') },
      { field: f('krag', 'Znane osoby z kręgu spadkobierców', 'Imiona, nazwiska i adresy (art. 641 § 2 KPC).') }
    ],
    requests: ['odebranie ode mnie oświadczenia o odrzuceniu spadku'],
    note: 'oświadczenie jest co do zasady nieodwołalne. ' + LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'cyw-dzial-spadku',
    category: 'Cywilne',
    title: 'Wniosek o dział spadku',
    description: 'Dział spadku może nastąpić umową wszystkich spadkobierców albo orzeczeniem sądu na żądanie któregokolwiek z nich (art. 1037 KC).',
    sourceUrl: KPC,
    sourceLabel: KPC_LABEL,
    legalBasis: [kc('1035'), kc('1037'), kpc('680')],
    authority: 'Sąd spadku',
    deadline: 'Brak terminu na żądanie działu spadku w art. 1037 KC; sprawdź aktualny przepis.',
    risk: 'high',
    attachments: ['Postanowienie o stwierdzeniu nabycia spadku albo zarejestrowany akt poświadczenia dziedziczenia', 'Spis inwentarza lub wykaz inwentarza', 'Dokumenty majątku (księgi wieczyste, dowody rejestracyjne)'],
    checklist: [
      'Powołaj postanowienie o stwierdzeniu nabycia spadku albo akt poświadczenia dziedziczenia (art. 680 § 1 KPC).',
      'Wymień majątek spadkowy i jego proponowaną wartość.',
      'Podaj testamenty i miejsce ich przechowywania, jeżeli są.',
      'Zaproponuj sposób podziału; nieruchomość w umownym dziale wymaga formy aktu notarialnego (art. 1037 § 2 KC).',
      FEE
    ],
    heading: 'WNIOSEK O DZIAŁ SPADKU',
    intro: 'Na podstawie art. 1037 § 1 Kodeksu cywilnego w zw. z art. 680 Kodeksu postępowania cywilnego wnoszę o dział spadku.',
    sections: [
      { field: f('nabycie', 'Podstawa nabycia spadku', 'Postanowienie sądu albo akt poświadczenia dziedziczenia — data i sygnatura/numer.'), heading: 'Stwierdzenie nabycia spadku' },
      { field: f('uczestnicy', 'Uczestnicy (spadkobiercy)', 'Imiona, nazwiska, adresy, udziały.'), heading: 'Uczestnicy' },
      { field: f('majatek', 'Skład i wartość spadku', 'Lista składników z wartością.'), heading: 'Majątek spadkowy' },
      { field: f('podzial', 'Proponowany sposób podziału', 'Kto co otrzymuje, spłaty, dopłaty.'), heading: 'Proponowany podział' }
    ],
    requests: ['dokonanie działu spadku w sposób wskazany we wniosku albo inny zgodny z prawem'],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  }),
  buildTemplate({
    id: 'cyw-pozew-zachowek',
    category: 'Cywilne',
    title: 'Pozew o zapłatę zachowku',
    description: 'Zstępnym, małżonkowi i rodzicom spadkodawcy, którzy byliby powołani do spadku z ustawy, należy się zachowek (art. 991 KC).',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('991'), kc('1007'), kpc('187')],
    authority: 'Sąd rejonowy albo okręgowy — zależnie od wartości przedmiotu sporu (art. 16–17 KPC)',
    deadline: 'Roszczenia z tytułu zachowku przedawniają się z upływem 5 lat od ogłoszenia testamentu (art. 1007 § 1 KC).',
    risk: 'high',
    attachments: ['Odpis aktu zgonu', 'Odpisy aktów stanu cywilnego', 'Testament lub postanowienie o stwierdzeniu nabycia spadku', 'Dowody wartości spadku', 'Odpis pozwu dla pozwanego'],
    checklist: [
      'Sprawdź, czy byłbyś powołany do spadku z ustawy (art. 991 § 1 KC).',
      'Ustal udział: połowa udziału ustawowego, a dwie trzecie przy trwałej niezdolności do pracy lub małoletności (art. 991 § 1 KC).',
      'Policz 5 lat od ogłoszenia testamentu (art. 1007 § 1 KC).',
      'Wylicz wartość substratu zachowku z dowodami — to wymaga analizy prawnej.',
      FEE
    ],
    heading: 'POZEW O ZAPŁATĘ ZACHOWKU',
    intro: 'Na podstawie art. 991 Kodeksu cywilnego wnoszę pozew o zapłatę sumy potrzebnej do pokrycia zachowku.',
    sections: [
      { field: POZWANY, heading: 'Pozwany (spadkobierca lub obdarowany)' },
      { field: f('spadkodawca', 'Spadkodawca i testament', 'Dane spadkodawcy, data ogłoszenia testamentu.'), heading: 'Spadkodawca' },
      { field: f('kwota', 'Żądana kwota i jej wyliczenie', 'Wartość spadku, udział ustawowy, ułamek zachowku.'), heading: 'Żądanie i wyliczenie' },
      { field: f('fakty', 'Fakty i dowody', 'Pokrewieństwo, skład spadku, darowizny.'), heading: 'Uzasadnienie' }
    ],
    requests: ['zasądzenie od pozwanego na rzecz powoda kwoty wskazanej wyżej tytułem zachowku wraz z odsetkami ustawowymi za opóźnienie', 'zasądzenie kosztów procesu według norm przepisanych'],
    note: LAWYER,
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel',
    caseAnchors: [SN_I_CSK_2625_25]
  })
];
