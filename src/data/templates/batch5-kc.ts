import type { LetterTemplate, TemplateField } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 5 (sesja 5, 2026-12-05): Kodeks cywilny — sprawy cywilne.
 *
 * Zasady partii:
 * - każdy cytowany artykuł istnieje w public/corpus/acts/kc.json (weryfikacja skryptem);
 * - cytujemy wyłącznie przepisy KC — bez KPC i ustaw poza korpusem;
 * - artykuły z indeksem górnym są w korpusie scalone z artykułem bazowym, dlatego ich nie cytujemy;
 * - ryzyko: wysokie przy władaniu rzeczą, tytule prawnym i nieruchomościach; podwyższone przy roszczeniach majątkowych.
 */

const BATCH = '2026-12-05-s5';

const KC = 'https://api.sejm.gov.pl/eli/acts/DU/2026/795/text.pdf?type=T';
const KC_LABEL = 'Kodeks cywilny — tekst jednolity Dz.U. 2026 poz. 795 (API Sejmu)';

const kc = (article: string) => ({ actSlug: 'kc', actShort: 'KC', article });

function f(id: string, label: string, hint: string, type: TemplateField['type'] = 'textarea', options?: string[]): TemplateField {
  return { id, label, hint, type, required: true, ...(options ? { options } : {}) };
}

const SEND = 'Wyślij listem poleconym za potwierdzeniem odbioru albo złóż osobiście za potwierdzeniem; zachowaj kopię. ePapug niczego nie wysyła.';

export const BATCH5_KC: LetterTemplate[] = [
  // ——— Wydanie rzeczy ———
  buildTemplate({
    id: 'cyw5-kc-wezwanie-wydanie-rzeczy',
    category: 'Cywilne',
    title: 'Wezwanie do wydania rzeczy',
    description:
      'Przedsądowe żądanie wydania rzeczy przez osobę, która włada nią bez skutecznego uprawnienia (art. 222 § 1 KC). Rozliczenia z posiadaczem: art. 224–226 KC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('222'), kc('224'), kc('225'), kc('226')],
    authority: 'Osoba władająca rzeczą (pismo przedsądowe, nie do sądu). Jeżeli rzecz jest nieruchomością, skonsultuj pismo z prawnikiem.',
    deadline: 'Brak ustawowego terminu na wezwanie — termin wydania rzeczy wyznaczasz sam (art. 222 § 1 KC).',
    risk: 'high',
    attachments: [
      'Dowód własności rzeczy: faktura, umowa, dowód rejestracyjny albo odpis księgi wieczystej',
      'Opis i zdjęcia rzeczy oraz jej stanu',
      'Kopia wezwania dla siebie'
    ],
    checklist: [
      'Wykaż własność rzeczy — art. 222 § 1 KC chroni właściciela.',
      'Wskaż, kto włada rzeczą i od kiedy; opisz rzecz tak, by nie było wątpliwości, o co chodzi.',
      'Sprawdź, czy adresat ma skuteczne uprawnienie do władania rzeczą (najem, użyczenie, zastaw) — wtedy żądanie może być bezskuteczne.',
      'Rozliczenia z posiadaczem w dobrej i złej wierze regulują art. 224–226 KC; nie obiecuj zwrotu nakładów bez analizy.',
      SEND
    ],
    heading: 'WEZWANIE DO WYDANIA RZECZY',
    intro: 'Na podstawie art. 222 § 1 Kodeksu cywilnego wzywam do wydania rzeczy wskazanej niżej.',
    sections: [
      { field: f('rzecz', 'Rzecz', 'Opis pozwalający zidentyfikować rzecz: rodzaj, marka, numer seryjny, adres nieruchomości.'), heading: 'Przedmiot żądania' },
      { field: f('wladanie', 'Władanie rzeczą', 'Kto, od kiedy i w jakich okolicznościach włada rzeczą.'), heading: 'Władanie rzeczą' },
      { field: f('uprawnienie', 'Uprawnienie do władania', 'Twoja podstawa własności oraz informacja, czy adresat ma jakiekolwiek uprawnienie do rzeczy.'), heading: 'Uprawnienie' },
      { field: f('terminWydania', 'Termin i miejsce wydania', 'Konkretna data i miejsce wydania rzeczy.', 'text') }
    ],
    requests: ['wydanie rzeczy wskazanej wyżej w terminie i miejscu wskazanych wyżej'],
    note: 'Brak wydania rzeczy w terminie pozwala wystąpić do sądu z powództwem windykacyjnym.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'cyw5-kc-pozew-wydanie-rzeczy',
    category: 'Cywilne',
    title: 'Pozew o wydanie rzeczy',
    description:
      'Pozew windykacyjny właściciela przeciwko osobie, która włada rzeczą bez skutecznego uprawnienia (art. 222 § 1 KC). Żądania uzupełniające: art. 224–226 KC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('222'), kc('224'), kc('225'), kc('226')],
    authority: 'Sąd rejonowy albo okręgowy — zależnie od wartości przedmiotu sporu; właściwość miejscową sprawdź w KPC.',
    deadline: 'Brak terminu na wniesienie pozwu; sprawdź aktualne przepisy o przedawnieniu roszczeń.',
    risk: 'high',
    attachments: [
      'Odpis księgi wieczystej albo inny dowód własności rzeczy',
      'Dowody władania rzeczą przez pozwanego',
      'Odpis pozwu i załączników dla pozwanego'
    ],
    checklist: [
      'Określ rzecz jednoznacznie — pozew musi pozwalać na jej identyfikację.',
      'Wykaż własność; w przypadku nieruchomości sprawdź aktualny wpis w księdze wieczystej.',
      'Wskaż, że pozwany włada rzeczą i nie ma skutecznego uprawnienia (art. 222 § 1 KC).',
      'Rozważ żądania uzupełniające: wynagrodzenie za korzystanie, zwrot pożytków, rozliczenie nakładów (art. 224–226 KC).',
      'Sprawdź właściwość sądu i wartość przedmiotu sporu.'
    ],
    heading: 'POZEW O WYDANIE RZECZY',
    intro: 'Na podstawie art. 222 § 1 Kodeksu cywilnego wnoszę pozew o wydanie rzeczy wskazanej niżej.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię i nazwisko (nazwa) oraz adres pozwanego.'), heading: 'Pozwany' },
      { field: f('rzecz', 'Rzecz', 'Opis pozwalający zidentyfikować rzecz: rodzaj, marka, numer seryjny, adres nieruchomości.'), heading: 'Przedmiot powództwa' },
      { field: f('wladanie', 'Władanie rzeczą przez pozwanego', 'Od kiedy i w jakich okolicznościach pozwany włada rzeczą.'), heading: 'Władanie rzeczą' },
      { field: f('brakUprawnienia', 'Brak uprawnienia pozwanego', 'Dlaczego pozwany nie ma skutecznego uprawnienia do władania rzeczą.'), heading: 'Brak uprawnienia' }
    ],
    requests: [
      'nakazanie pozwanemu wydania powodowi rzeczy wskazanej wyżej',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Pozew wymaga dowodu własności i dokładnego opisu rzeczy.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Ochrona dóbr osobistych i zadośćuczynienie ———
  buildTemplate({
    id: 'cyw5-kc-pozew-zadoscuczynienie',
    category: 'Cywilne',
    title: 'Pozew o zadośćuczynienie za krzywdę',
    description:
      'Pozew o zadośćuczynienie pieniężne za krzywdę przy uszkodzeniu ciała lub rozstroju zdrowia (art. 445 § 1 KC) albo naruszeniu dóbr osobistych (art. 448 KC).',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('444'), kc('445'), kc('448'), kc('361')],
    authority: 'Sąd rejonowy albo okręgowy — zależnie od wartości przedmiotu sporu; właściwość sprawdź w KPC.',
    deadline: 'Brak terminu na wniesienie pozwu, ale roszczenie się przedawnia — sprawdź aktualne przepisy o przedawnieniu roszczeń z czynu niedozwolonego.',
    risk: 'elevated',
    attachments: [
      'Dokumentacja medyczna i dowody rozmiaru krzywdy',
      'Dowody zdarzenia i odpowiedzialności pozwanego',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wskaż, jaka krzywda została wyrządzona i w jakim zakresie — art. 445 § 1 KC dotyczy uszkodzenia ciała lub rozstroju zdrowia.',
      'Przy naruszeniu dobra osobistego podstawą jest art. 448 KC; wskaż dobro i sposób naruszenia.',
      'Koszty leczenia i inne szkody majątkowe opisz osobno (art. 444 KC), a zadośćuczynienie — osobno.',
      'Uzasadnij wysokość żądania — sąd ma swobodę, ale potrzebuje punktów odniesienia.',
      'Sprawdź, czy nie zachodzi przedawnienie, i przygotuj dowody na każdy fakt.'
    ],
    heading: 'POZEW O ZADOŚĆUCZYNIENIE',
    intro: 'Na podstawie art. 445 § 1 w związku z art. 444 Kodeksu cywilnego wnoszę pozew o zadośćuczynienie pieniężne za doznaną krzywdę.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię i nazwisko (nazwa) oraz adres pozwanego.'), heading: 'Pozwany' },
      { field: f('zdarzenie', 'Zdarzenie', 'Data, miejsce i przebieg zdarzenia. Same fakty, bez ocen.'), heading: 'Opis zdarzenia' },
      { field: f('krzywda', 'Krzywda', 'Na czym polega uszkodzenie ciała, rozstrój zdrowia albo naruszenie dobra osobistego.'), heading: 'Krzywda' },
      { field: f('wysokosc', 'Uzasadnienie wysokości', 'Okoliczności wpływające na rozmiar krzywdy i wysokość żądania.'), heading: 'Wysokość zadośćuczynienia' },
      { field: f('dowody', 'Dowody', 'Dokumenty, świadkowie, opinie lekarskie — wskaż, co każdy dowód ma wykazać.'), heading: 'Dowody' }
    ],
    requests: [
      'zasądzenie od pozwanego na rzecz powoda kwoty wskazanej wyżej tytułem zadośćuczynienia wraz z odsetkami ustawowymi za opóźnienie',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Wysokość zadośćuczynienia zależy od oceny sądu — skonsultuj pozew z prawnikiem.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'cyw5-kc-wezwanie-dobra-osobiste',
    category: 'Cywilne',
    title: 'Wezwanie do usunięcia naruszenia dóbr osobistych',
    description:
      'Przedsądowe żądanie zaniechania naruszenia dobra osobistego i usunięcia jego skutków, w tym złożenia oświadczenia (art. 24 § 1 KC). Katalog dóbr: art. 23 KC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('23'), kc('24'), kc('448')],
    authority: 'Osoba, która dopuściła się naruszenia (pismo przedsądowe).',
    deadline: 'Brak ustawowego terminu na wezwanie; działaj niezwłocznie, zwłaszcza gdy naruszenie trwa (art. 24 KC).',
    risk: 'elevated',
    attachments: [
      'Dowody naruszenia: zrzuty ekranu, nagrania, publikacje, korespondencja',
      'Opis skutków naruszenia',
      'Kopia wezwania dla siebie'
    ],
    checklist: [
      'Wskaż dobro osobiste, które zostało naruszone (art. 23 KC).',
      'Opisz konkretne działanie: datę, miejsce, treść i autora.',
      'Żądaj zaniechania i usunięcia skutków, np. sprostowania, przeprosin, usunięcia publikacji (art. 24 § 1 KC).',
      'Nie żądaj więcej, niż jest potrzebne do usunięcia skutków — nadmierne żądanie może osłabić pismo.',
      SEND
    ],
    heading: 'WEZWANIE DO USUNIĘCIA NARUSZENIA DÓBR OSOBISTYCH',
    intro: 'Na podstawie art. 23 i art. 24 § 1 Kodeksu cywilnego wzywam do zaniechania naruszenia moich dóbr osobistych i usunięcia jego skutków.',
    sections: [
      { field: f('dobro', 'Naruszone dobro osobiste', 'Np. cześć, wizerunek, nazwisko, tajemnica korespondencji, nietykalność mieszkania.'), heading: 'Dobro osobiste' },
      { field: f('naruszenie', 'Naruszenie', 'Kto, kiedy, gdzie i w jaki sposób naruszył dobro. Fakty i dowody.'), heading: 'Opis naruszenia' },
      { field: f('zadanie', 'Żądane czynności', 'Np. usunięcie publikacji, przeprosiny, sprostowanie, zaniechanie dalszych działań.'), heading: 'Żądanie' },
      { field: f('termin', 'Termin wykonania', 'Konkretna data albo liczba dni od doręczenia wezwania.', 'text') }
    ],
    requests: [
      'zaniechanie naruszenia wskazanego wyżej',
      'dokonanie czynności wskazanych wyżej w terminie wskazanym wyżej'
    ],
    note: 'Brak reakcji w terminie pozwala wystąpić do sądu o ochronę dóbr osobistych.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'cyw5-kc-pozew-dobra-osobiste',
    category: 'Cywilne',
    title: 'Pozew o ochronę dóbr osobistych',
    description:
      'Pozew o zaniechanie naruszenia, usunięcie skutków i zadośćuczynienie za naruszenie dóbr osobistych (art. 24 i 448 KC). Katalog dóbr: art. 23 KC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('23'), kc('24'), kc('448')],
    authority: 'Sąd rejonowy albo okręgowy — zależnie od wartości przedmiotu sporu; właściwość sprawdź w KPC.',
    deadline: 'Brak terminu na wniesienie pozwu; roszczenia majątkowe się przedawniają — sprawdź aktualne przepisy.',
    risk: 'elevated',
    attachments: [
      'Dowody naruszenia i jego rozprzestrzenienia',
      'Dowody krzywdy i skutków naruszenia',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wskaż dobro osobiste i konkretne naruszenie (art. 23 KC).',
      'Wykaż bezprawność działania; pozwany może bronić się, że działanie było zgodne z prawem (art. 24 § 1 KC).',
      'Sformułuj żądania niemajątkowe: zaniechanie, usunięcie skutków, złożenie oświadczenia (art. 24 § 1 KC).',
      'Zadośćuczynienie lub suma na cel społeczny — art. 448 KC; uzasadnij wysokość.',
      'Sprawdź właściwość sądu i przygotuj dowody na każdy fakt.'
    ],
    heading: 'POZEW O OCHRONĘ DÓBR OSOBISTYCH',
    intro: 'Na podstawie art. 23, art. 24 i art. 448 Kodeksu cywilnego wnoszę pozew o ochronę dóbr osobistych.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię i nazwisko (nazwa) oraz adres pozwanego.'), heading: 'Pozwany' },
      { field: f('dobro', 'Naruszone dobro osobiste', 'Np. cześć, wizerunek, nazwisko, tajemnica korespondencji, nietykalność mieszkania.'), heading: 'Dobro osobiste' },
      { field: f('naruszenie', 'Naruszenie', 'Kto, kiedy, gdzie i w jaki sposób naruszył dobro. Fakty i dowody.'), heading: 'Opis naruszenia' },
      { field: f('zadania', 'Żądania', 'Zaniechanie, usunięcie skutków, oświadczenie, zadośćuczynienie — w punktach.'), heading: 'Żądania' },
      { field: f('dowody', 'Dowody', 'Dokumenty, nagrania, publikacje, świadkowie — wskaż, co każdy dowód ma wykazać.'), heading: 'Dowody' }
    ],
    requests: [
      'zaniechanie naruszenia dóbr osobistych wskazanych wyżej',
      'nakazanie pozwanemu usunięcia skutków naruszenia w sposób wskazany wyżej',
      'zasądzenie od pozwanego na rzecz powoda zadośćuczynienia wskazanego wyżej',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Sprawa wymaga starannego uzasadnienia bezprawności i wysokości żądań.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Przeniesienie własności ———
  buildTemplate({
    id: 'cyw5-kc-pozew-oswiadczenie-woli',
    category: 'Cywilne',
    title: 'Pozew o zobowiązanie do złożenia oświadczenia woli',
    description:
      'Pozew, gdy druga strona odmawia złożenia oświadczenia woli przenoszącego własność; prawomocny wyrok zastępuje oświadczenie (art. 64 KC). Podstawa zobowiązania: art. 155 KC, forma: art. 158 KC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('64'), kc('155'), kc('158')],
    authority: 'Sąd rejonowy albo okręgowy — zależnie od wartości przedmiotu sporu; właściwość sprawdź w KPC.',
    deadline: 'Brak terminu na wniesienie pozwu; sprawdź, czy roszczenie nie jest przedawnione, oraz czy umowa spełnia wymóg formy z art. 158 KC.',
    risk: 'high',
    attachments: [
      'Umowa zobowiązująca do przeniesienia własności',
      'Dowód zapłaty ceny lub spełnienia warunków umowy',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wskaż umowę, z której wynika obowiązek przeniesienia własności.',
      'Wykaż, że spełniłeś swoje świadczenie albo jesteś gotów je spełnić.',
      'Sprawdź formę umowy: przeniesienie własności nieruchomości wymaga aktu notarialnego (art. 158 KC).',
      'Prawomocny wyrok zastępuje oświadczenie woli (art. 64 KC), ale nie zastępuje wpisu do księgi wieczystej — sprawdź dalsze kroki.',
      'Sprawdź właściwość sądu i wartość przedmiotu sporu.'
    ],
    heading: 'POZEW O ZOBOWIĄZANIE DO ZŁOŻENIA OŚWIADCZENIA WOLI',
    intro: 'Na podstawie art. 64 w związku z art. 155 Kodeksu cywilnego wnoszę o zobowiązanie pozwanego do złożenia oświadczenia woli przenoszącego własność.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię i nazwisko (nazwa) oraz adres pozwanego.'), heading: 'Pozwany' },
      { field: f('umowa', 'Umowa', 'Data, strony i przedmiot umowy zobowiązującej do przeniesienia własności.'), heading: 'Umowa' },
      { field: f('swiadczenie', 'Spełnienie świadczenia', 'Co już spełniłeś albo dlaczego jesteś gotów spełnić świadczenie.'), heading: 'Spełnienie świadczenia' },
      { field: f('oswiadczenie', 'Treść żądanego oświadczenia', 'Dokładna treść oświadczenia woli, które pozwany ma złożyć.'), heading: 'Treść oświadczenia' },
      { field: f('forma', 'Forma i dalsze czynności', 'Czy umowa była w formie aktu notarialnego; co trzeba zrobić po wyroku (np. wpis w księdze wieczystej).'), heading: 'Forma i dalsze czynności' }
    ],
    requests: [
      'zobowiązanie pozwanego do złożenia oświadczenia woli o treści wskazanej wyżej',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Wyrok zastępuje oświadczenie woli, ale czynności rejestrowe wykonaj odrębnie.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Zasiedzenie ———
  buildTemplate({
    id: 'cyw5-kc-wniosek-zasiedzenie',
    category: 'Cywilne',
    title: 'Wniosek o stwierdzenie zasiedzenia',
    description:
      'Wniosek o stwierdzenie nabycia własności nieruchomości albo rzeczy ruchomej przez zasiedzenie (art. 172–176 KC).',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('172'), kc('173'), kc('174'), kc('175'), kc('176')],
    authority: 'Sąd — postępowanie nieprocesowe; właściwość i tryb sprawdź w KPC.',
    deadline: 'Brak terminu na wniosek; zasiedzenie nieruchomości następuje po 20 latach w dobrej wierze albo 30 latach w złej wierze (art. 172 KC), a rzeczy ruchomej po 3 latach (art. 174 KC).',
    risk: 'high',
    attachments: [
      'Dowody nieprzerwanego samoistnego posiadania: umowy, rachunki, podatki, zeznania świadków',
      'Odpis księgi wieczystej albo opis stanu prawnego nieruchomości',
      'Mapa lub szkic z oznaczeniem granic, jeżeli dotyczy'
    ],
    checklist: [
      'Wskaż, czy posiadanie jest samoistne i nieprzerwane — to przesłanki z art. 172 KC.',
      'Ustal, czy byłeś w dobrej, czy w złej wierze; od tego zależy 20 albo 30 lat.',
      'Policz okres posiadania i sprawdź, czy możesz doliczyć posiadanie poprzednika (art. 176 KC).',
      'Zbierz dowody władania: rachunki, podatki, umowy, świadkowie, zdjęcia.',
      'Sprawdź, czy nie zachodzi przypadek z art. 173 KC (małoletni właściciel).'
    ],
    heading: 'WNIOSEK O STWIERDZENIE ZASIEDZENIA',
    intro: 'Na podstawie art. 172 Kodeksu cywilnego wnoszę o stwierdzenie, że nabyłem własność przez zasiedzenie.',
    sections: [
      { field: f('przedmiot', 'Przedmiot zasiedzenia', 'Nieruchomość (adres, numer działki) albo rzecz ruchoma (opis).'), heading: 'Przedmiot zasiedzenia' },
      { field: f('posiadanie', 'Sposób posiadania', 'Jak i od kiedy władasz rzeczą; czy posiadanie jest samoistne i nieprzerwane.'), heading: 'Sposób posiadania' },
      { field: f('okres', 'Okres posiadania', 'Od kiedy do kiedy posiadasz; czy doliczasz posiadanie poprzednika.', 'text') },
      { field: f('wiara', 'Dobra lub zła wiara', 'Wybierz stan, który odpowiada faktom.', 'select', ['dobra wiara', 'zła wiara', 'nie wiem — do oceny sądu']) },
      { field: f('dowody', 'Dowody', 'Dokumenty, świadkowie, zdjęcia — wskaż, co każdy dowód ma wykazać.'), heading: 'Dowody' }
    ],
    requests: ['stwierdzenie, że nabyłem przez zasiedzenie własność przedmiotu wskazanego wyżej'],
    note: 'Postępowanie wymaga dokładnego ustalenia stanu prawnego i okresu posiadania — skonsultuj wniosek z prawnikiem.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Spółka cywilna ———
  buildTemplate({
    id: 'cyw5-kc-pozew-rozwiazanie-spolki',
    category: 'Cywilne',
    title: 'Pozew o rozwiązanie spółki cywilnej',
    description:
      'Pozew wspólnika o rozwiązanie spółki cywilnej z ważnych powodów (art. 874 § 1 KC). Skutki rozwiązania: art. 875 KC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('860'), kc('874'), kc('875')],
    authority: 'Sąd — właściwość i tryb sprawdź w KPC. Pozwanymi są pozostali wspólnicy.',
    deadline: 'Brak terminu na wniesienie pozwu; sprawdź umowę spółki, czy nie przewiduje innego trybu rozwiązania.',
    risk: 'elevated',
    attachments: [
      'Umowa spółki',
      'Dowody ważnych powodów: korespondencja, uchwały, rozliczenia',
      'Odpis pozwu dla pozwanych'
    ],
    checklist: [
      'Wskaż ważny powód, np. trwały konflikt uniemożliwiający realizację celu spółki.',
      'Pozwanymi są pozostali wspólnicy, a nie spółka — sprawdź skład.',
      'Opisz, jak długo trwa konflikt i jakie próby porozumienia podjęto.',
      'Po rozwiązaniu stosuje się odpowiednio przepisy o współwłasności i zwrocie wkładów (art. 875 KC).',
      'Sprawdź, czy umowa nie przewiduje sądu polubownego albo innego trybu.'
    ],
    heading: 'POZEW O ROZWIĄZANIE SPÓŁKI CYWILNEJ',
    intro: 'Na podstawie art. 874 § 1 Kodeksu cywilnego wnoszę o rozwiązanie spółki cywilnej wskazanej niżej z ważnych powodów.',
    sections: [
      { field: f('pozwani', 'Pozwani (pozostali wspólnicy)', 'Imiona, nazwiska i adresy wszystkich pozwanych.'), heading: 'Pozwani' },
      { field: f('spolka', 'Spółka i umowa', 'Nazwa spółki, data i forma umowy, przedmiot działalności.'), heading: 'Spółka' },
      { field: f('powod', 'Ważne powody', 'Fakty uzasadniające rozwiązanie, z datami i dowodami.'), heading: 'Ważne powody' },
      { field: f('proby', 'Próby porozumienia', 'Co zrobiłeś, by rozwiązać konflikt bez sądu.'), heading: 'Próby porozumienia' }
    ],
    requests: [
      'rozwiązanie spółki cywilnej wskazanej wyżej',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Rozwiązanie spółki nie kończy rozliczeń — przygotuj się do podziału majątku.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'przedsiębiorca'
  }),

  // ——— Nieważność umowy ———
  buildTemplate({
    id: 'cyw5-kc-pozew-niewaznosc-umowy',
    category: 'Cywilne',
    title: 'Pozew o stwierdzenie nieważności umowy',
    description:
      'Pozew o stwierdzenie nieważności czynności prawnej sprzecznej z ustawą lub zasadami współżycia społecznego (art. 58 KC). Oświadczenie woli dotknięte brakiem świadomości jest nieważne (art. 82 KC).',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('58'), kc('82'), kc('88')],
    authority: 'Sąd rejonowy albo okręgowy — zależnie od wartości przedmiotu sporu; właściwość sprawdź w KPC.',
    deadline: 'Brak terminu na pozew o ustalenie nieważności; przy uchyleniu się od oświadczenia woli terminy z art. 88 KC — sprawdź aktualny przepis.',
    risk: 'elevated',
    attachments: [
      'Umowa, której dotyczy pozew',
      'Dowody okoliczności wskazanych jako podstawa nieważności',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Rozróżnij nieważność (art. 58 KC) od uchylenia się od oświadczenia woli (art. 88 KC) — skutki i terminy są inne.',
      'Wskaż konkretną podstawę: sprzeczność z ustawą, obejście ustawy albo zasady współżycia społecznego.',
      'Przy braku świadomości wskaż art. 82 KC i opisz stan faktyczny.',
      'Sprawdź, czy nieważność dotyczy całej umowy, czy tylko części (art. 58 § 3 KC).',
      'Zbierz dowody i sprawdź, czy roszczenie nie jest przedawnione.'
    ],
    heading: 'POZEW O STWIERDZENIE NIEWAŻNOŚCI UMOWY',
    intro: 'Na podstawie art. 58 Kodeksu cywilnego wnoszę o stwierdzenie nieważności umowy wskazanej niżej.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię i nazwisko (nazwa) oraz adres pozwanego.'), heading: 'Pozwany' },
      { field: f('umowa', 'Umowa', 'Data, strony i przedmiot umowy, której dotyczy pozew.'), heading: 'Zaskarżona umowa' },
      { field: f('podstawa', 'Podstawa nieważności', 'Wybierz podstawę, która odpowiada faktom.', 'select', ['sprzeczność z ustawą', 'obejście ustawy', 'sprzeczność z zasadami współżycia społecznego', 'brak świadomości przy składaniu oświadczenia woli (art. 82 KC)']) },
      { field: f('fakty', 'Fakty', 'Okoliczności, które mają wykazać podstawę nieważności. Fakty i dowody.'), heading: 'Uzasadnienie' },
      { field: f('skutki', 'Skutki i rozliczenie', 'Co ma się stać po stwierdzeniu nieważności; jakie świadczenia trzeba zwrócić.'), heading: 'Skutki dla stron' },
      { field: f('dowody', 'Dowody', 'Dokumenty, świadkowie, korespondencja — wskaż, co każdy dowód ma wykazać.'), heading: 'Dowody' }
    ],
    requests: [
      'stwierdzenie nieważności umowy wskazanej wyżej',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Stwierdzenie nieważności rodzi obowiązek zwrotu świadczeń — zaplanuj rozliczenie.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Pożyczka i czynsz ———
  buildTemplate({
    id: 'cyw5-kc-pozew-zwrot-pozyczki',
    category: 'Cywilne',
    title: 'Pozew o zwrot pożyczki',
    description:
      'Pozew dającego pożyczkę o zwrot przedmiotu pożyczki (art. 720 KC). Gdy termin zwrotu nie jest oznaczony — art. 723 KC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('720'), kc('723')],
    authority: 'Sąd rejonowy albo okręgowy — zależnie od wartości przedmiotu sporu; właściwość sprawdź w KPC.',
    deadline: 'Brak terminu na wniesienie pozwu; roszczenie się przedawnia — sprawdź aktualny przepis. Jeżeli termin zwrotu nie jest oznaczony, dłużnik ma sześć tygodni po wypowiedzeniu (art. 723 KC).',
    risk: 'elevated',
    attachments: [
      'Umowa pożyczki lub potwierdzenie przelewu',
      'Dowód wypowiedzenia i wezwania do zwrotu',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wykaż zawarcie umowy i przekazanie przedmiotu pożyczki — dowód przelewu lub pokwitowanie.',
      'Wskaż termin zwrotu; jeżeli go nie ma, sprawdź, czy wypowiedziałeś umowę (art. 723 KC).',
      'Sprawdź formę umowy — art. 720 § 2 KC wymaga formy dokumentowej dla wyższych kwot.',
      'Sprawdź, czy roszczenie nie jest przedawnione.',
      'Przygotuj dowody i sprawdź właściwość sądu.'
    ],
    heading: 'POZEW O ZWROT POŻYCZKI',
    intro: 'Na podstawie art. 720 Kodeksu cywilnego wnoszę o zwrot pożyczki wskazanej niżej.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię i nazwisko (nazwa) oraz adres pozwanego.'), heading: 'Pozwany' },
      { field: f('umowa', 'Umowa pożyczki', 'Data, strony i przedmiot pożyczki.'), heading: 'Umowa' },
      { field: f('przekazanie', 'Przekazanie przedmiotu pożyczki', 'Kiedy i w jaki sposób przekazałeś pieniądze albo rzeczy; dowód.'), heading: 'Przekazanie' },
      { field: f('termin', 'Termin zwrotu i wypowiedzenie', 'Termin z umowy albo data wypowiedzenia, jeżeli termin nie był oznaczony.'), heading: 'Termin zwrotu' },
      { field: f('dowody', 'Dowody', 'Przelew, pokwitowanie, korespondencja, świadkowie.'), heading: 'Dowody' }
    ],
    requests: [
      'zasądzenie od pozwanego na rzecz powoda zwrotu świadczenia wskazanego wyżej wraz z odsetkami wskazanymi wyżej',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Bez dowodu przekazania pożyczki pozew może być trudny do udowodnienia.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),
  buildTemplate({
    id: 'cyw5-kc-pozew-czynsz-najmu',
    category: 'Cywilne',
    title: 'Pozew o zapłatę czynszu najmu',
    description:
      'Pozew wynajmującego o zapłatę zaległego czynszu (art. 659 i 669 KC). Gdy umowa nie określa terminu płatności — art. 669 § 2 KC.',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('659'), kc('669')],
    authority: 'Sąd rejonowy albo okręgowy — zależnie od wartości przedmiotu sporu; właściwość sprawdź w KPC.',
    deadline: 'Brak terminu na wniesienie pozwu; roszczenia o czynsz przedawniają się — sprawdź aktualny przepis. Gdy umowa nie określa terminu, czynsz jest płatny miesięcznie do 10. dnia (art. 669 § 2 KC).',
    risk: 'elevated',
    attachments: [
      'Umowa najmu',
      'Zestawienie zaległości i dowody wpłat',
      'Wezwanie do zapłaty z dowodem doręczenia',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wskaż umowę najmu i wysokość czynszu.',
      'Zestaw zaległe okresy i dokonane wpłaty — bez kwot, których nie potrafisz udowodnić.',
      'Sprawdź termin płatności z umowy; gdy go brak — art. 669 § 2 KC.',
      'Dołącz wezwanie do zapłaty i dowód doręczenia.',
      'Sprawdź, czy nie doszło do przedawnienia i czy właściwy jest sąd.'
    ],
    heading: 'POZEW O ZAPŁATĘ CZYNSZU NAJMU',
    intro: 'Na podstawie art. 659 i art. 669 Kodeksu cywilnego wnoszę o zapłatę czynszu najmu wskazanego niżej.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię i nazwisko (nazwa) oraz adres pozwanego.'), heading: 'Pozwany' },
      { field: f('umowa', 'Umowa najmu', 'Data, strony i przedmiot najmu; wysokość czynszu i termin płatności.'), heading: 'Umowa' },
      { field: f('zaleglosc', 'Zaległy czynsz', 'Okresy, za które czynsz nie został zapłacony, i dokonane wpłaty.'), heading: 'Zaległość' },
      { field: f('wezwanie', 'Wezwanie do zapłaty', 'Data wezwania, wyznaczony termin i dowód doręczenia.'), heading: 'Wezwanie' },
      { field: f('dowody', 'Dowody', 'Umowa, zestawienie, potwierdzenia wpłat, korespondencja.'), heading: 'Dowody' }
    ],
    requests: [
      'zasądzenie od pozwanego na rzecz powoda kwoty wskazanej wyżej tytułem czynszu wraz z odsetkami ustawowymi za opóźnienie',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Zaległości dokumentuj zestawieniem i dowodami wpłat.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'oba'
  }),

  // ——— Najem lokalu mieszkalnego ———
  buildTemplate({
    id: 'cyw5-kc-pozew-wstapienie-najem',
    category: 'Cywilne',
    title: 'Pozew o ustalenie wstąpienia w stosunek najmu',
    description:
      'Pozew osoby bliskiej najemcy o ustalenie, że wstąpiła w stosunek najmu lokalu mieszkalnego po śmierci najemcy (art. 691 KC).',
    sourceUrl: KC,
    sourceLabel: KC_LABEL,
    legalBasis: [kc('691'), kc('659')],
    authority: 'Sąd rejonowy — właściwość miejscową sprawdź w KPC.',
    deadline: 'Brak terminu na wniesienie pozwu; sprawdź aktualne przepisy o przedawnieniu i działaj niezwłocznie po odmowie uznania wstąpienia.',
    risk: 'high',
    attachments: [
      'Odpis aktu zgonu najemcy',
      'Umowa najmu lub dokument potwierdzający status najemcy',
      'Dowody stałego zamieszkiwania z najemcą: meldunek, rachunki, korespondencja, zeznania świadków',
      'Odpis pozwu dla pozwanego'
    ],
    checklist: [
      'Wykaż, że należysz do kręgu osób z art. 691 § 1 KC.',
      'Wykaż, że stale zamieszkiwałeś z najemcą do chwili jego śmierci (art. 691 § 2 KC).',
      'Wskaż, kto obecnie kwestionuje Twoje wstąpienie w najem — wynajmujący czy inni spadkobiercy.',
      'Zbierz dowody zamieszkiwania: meldunek, rachunki, korespondencję, świadków.',
      'Sprawdź, czy lokal jest lokalem mieszkalnym — art. 691 KC dotyczy lokalu mieszkalnego.'
    ],
    heading: 'POZEW O USTALENIE WSTĄPIENIA W STOSUNEK NAJMU',
    intro: 'Na podstawie art. 691 § 1 Kodeksu cywilnego wnoszę o ustalenie, że wstąpiłem w stosunek najmu lokalu mieszkalnego wskazanego niżej.',
    sections: [
      { field: f('pozwany', 'Pozwany', 'Imię i nazwisko (nazwa) oraz adres pozwanego.'), heading: 'Pozwany' },
      { field: f('lokal', 'Lokal mieszkalny', 'Adres lokalu i jego opis.'), heading: 'Lokal' },
      { field: f('najemca', 'Najemca i data śmierci', 'Imię i nazwisko najemcy oraz data śmierci.'), heading: 'Najemca' },
      { field: f('zamieszkiwanie', 'Stałe zamieszkiwanie', 'Od kiedy i z kim mieszkałeś w lokalu; fakty i dowody.'), heading: 'Stałe zamieszkiwanie' },
      { field: f('dowody', 'Dowody', 'Meldunek, rachunki, korespondencja, świadkowie — wskaż, co każdy dowód ma wykazać.'), heading: 'Dowody' }
    ],
    requests: [
      'ustalenie, że wstąpiłem w stosunek najmu lokalu wskazanego wyżej',
      'zasądzenie kosztów postępowania według norm przepisanych'
    ],
    note: 'Sprawa zależy od oceny stanu faktycznego — skonsultuj pozew z prawnikiem.',
    withSygnatura: false,
    addedIn: BATCH,
    audience: 'obywatel'
  })
];
