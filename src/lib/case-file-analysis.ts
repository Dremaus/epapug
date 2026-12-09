/**
 * Lokalne czytanie plików i wstępna analiza dokumentu.
 *
 * Zasady:
 * - plik jest czytany w przeglądarce; nic nie jest wysyłane na serwer,
 * - nie zapisujemy oryginalnego pliku, tylko wyciąg tekstu i wynik analizy,
 * - analiza opiera się na słowach kluczowych, nie na modelu i nie na ocenie prawnej,
 * - każdy wynik ma jawne zastrzeżenie: to informacja, nie porada prawna,
 * - pokrycie jest ograniczone do katalogu rodzin pism; ręczny wybór jest zawsze dostępny.
 */
import {
  CASE_DOCUMENT_TYPES,
  DOCUMENT_CATALOG,
  PROCEEDINGS,
  documentTypesForProceeding,
  type CaseDocumentFamily,
  type CaseDocumentType,
  type ProceedingId
} from '../data/document-taxonomy';

export type { CaseDocumentFamily, CaseDocumentType, ProceedingId };
export { CASE_DOCUMENT_TYPES, PROCEEDINGS, documentTypesForProceeding };

export type CaseFileKind = 'text' | 'pdf' | 'docx' | 'image' | 'unsupported';

export interface CaseFile {
  id: string;
  name: string;
  mime: string;
  size: number;
  kind: CaseFileKind;
  text: string;
  warning?: string;
  addedAt: string;
}

export interface CaseStep {
  title: string;
  detail: string;
  link?: string;
  linkLabel?: string;
}

export type CaseConfidence = 'high' | 'medium' | 'low' | 'none';

export interface CaseAnalysis {
  documentType: CaseDocumentType;
  label: string;
  proceeding: ProceedingId;
  proceedingLabel: string;
  family: CaseDocumentFamily;
  confidence: CaseConfidence;
  signals: string[];
  dates: string[];
  amounts: string[];
  deadlineHints: string[];
  steps: CaseStep[];
  prepare: string[];
  disclaimer: string;
}

export const CASE_ANALYSIS_DISCLAIMER =
  'To tylko informacja, nie porada prawna. ePapug nie ocenia szans, nie przewiduje wyniku i nie zastępuje prawnika. Sprawdź dokument, terminy i właściwy organ z prawnikiem.';

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const MAX_TEXT_FOR_ANALYSIS = 50_000;
export const MAX_TEXT_TO_STORE = 20_000;

const FOLD: Record<string, string> = {
  ą: 'a',
  ć: 'c',
  ę: 'e',
  ł: 'l',
  ń: 'n',
  ó: 'o',
  ś: 's',
  ź: 'z',
  ż: 'z'
};

function fold(value: string): string {
  return value
    .toLowerCase()
    .replace(/[ąćęłńóśźż]/g, (char) => FOLD[char] ?? char);
}

function clean(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

function truncate(value: string, max: number): string {
  return value.length > max ? `${value.slice(0, max)}\n…` : value;
}

function unique(values: string[]): string[] {
  return [...new Set(values.map(clean).filter(Boolean))];
}

function newId(): string {
  const uuid = globalThis.crypto?.randomUUID;
  if (typeof uuid === 'function') return uuid.call(globalThis.crypto);
  return `file-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function extractDates(text: string): string[] {
  const matches = text.match(/\b(?:\d{1,2}[./-]\d{1,2}[./-]\d{2,4}|\d{4}-\d{2}-\d{2})\b/g) ?? [];
  return unique(matches);
}

function extractAmounts(text: string): string[] {
  const matches = text.match(/\d+(?:[ .\u00a0]\d{3})*(?:,\d{2})?\s*(?:zł|PLN|EUR)(?=\s|[.,;)]|$)/gi) ?? [];
  return unique(matches.map((m) => m.replace(/\u00a0/g, ' ')));
}

function extractDeadlineHints(text: string): string[] {
  const matches =
    text.match(
      /\b(?:w terminie|w ciągu|w ciagu|do dnia|do)\s+\d{1,3}\s*(?:dni|dnia|tygodni|tygodnia|miesięcy|miesiecy|miesiąca|miesiaca|lat|roku)\b/gi
    ) ?? [];
  return unique(matches);
}

interface Guidance {
  steps: CaseStep[];
  prepare: string[];
}

const GENERIC_GUIDANCE: Guidance = {
  steps: [
    {
      title: 'Ustal, kto wysłał dokument',
      detail: 'Sprawdź nazwę, adres i pełnomocnika. To wpływa na to, gdzie i jak odpowiedzieć.'
    },
    {
      title: 'Sprawdź termin',
      detail: 'Znajdź w piśmie termin odpowiedzi, zapłaty albo odwołania. Sprawdź pouczenie i aktualny przepis.',
      link: '/terminy',
      linkLabel: 'Kalkulator terminów'
    },
    {
      title: 'Nie ignoruj pisma',
      detail: 'Brak reakcji może pogorszyć sytuację. Rozważ odpowiedź na piśmie i zachowaj potwierdzenie nadania.'
    },
    {
      title: 'Skonsultuj się z prawnikiem',
      detail: 'Jeżeli sprawa jest sporna albo kwota jest duża, skontaktuj się z adwokatem lub radcą prawnym.'
    }
  ],
  prepare: ['Pismo i koperta z datą doręczenia', 'Dokumenty, których pismo dotyczy', 'Dotychczasowa korespondencja', 'Dokument tożsamości']
};

const FAMILY_GUIDANCE: Record<CaseDocumentFamily, Guidance> = {
  payment: {
    steps: [
      { title: 'Ustal nadawcę i podstawę', detail: 'Sprawdź, kto żąda zapłaty i na jakiej podstawie: umowa, faktura, decyzja czy wyrok.' },
      { title: 'Porównaj kwotę z dokumentami', detail: 'Nie zakładaj, że kwota jest należna. Sprawdź, czy odpowiada umowie, fakturze lub naliczeniu.' },
      { title: 'Sprawdź termin', detail: 'Znajdź termin zapłaty lub odpowiedzi. Nie licz go samodzielnie, jeśli nie masz pewności.', link: '/terminy', linkLabel: 'Kalkulator terminów' },
      { title: 'Rozważ odpowiedź na piśmie', detail: 'Możesz zapłacić, zakwestionować roszczenie albo poprosić o wyjaśnienia. Zachowaj kopię.' },
      { title: 'Skonsultuj się z prawnikiem', detail: 'Przy dużej kwocie lub sporze o zasadność roszczenia skontaktuj się z adwokatem lub radcą prawnym.' }
    ],
    prepare: ['Wezwanie do zapłaty', 'Umowa, faktura lub inne źródło roszczenia', 'Dowody zapłaty', 'Korespondencja', 'Potwierdzenie doręczenia']
  },
  contract: {
    steps: [
      { title: 'Ustal strony i przedmiot umowy', detail: 'Sprawdź, kto jest stroną, czego dotyczy umowa i jakie są jej postanowienia.' },
      { title: 'Sprawdź klauzulę wypowiedzenia', detail: 'Znajdź sposób, przyczyny i okres wypowiedzenia. Sprawdź, czy pismo spełnia wymogi umowy i ustawy.' },
      { title: 'Zachowaj oryginał i kopertę', detail: 'Data doręczenia może mieć znaczenie dla terminu. Nie wyrzucaj koperty.' },
      { title: 'Rozważ odpowiedź', detail: 'Możesz zaakceptować, zakwestionować albo negocjować. Odpowiedź złóż na piśmie.' },
      { title: 'Skonsultuj się z prawnikiem', detail: 'Przy najmie, pracy lub dużej umowie sprawdź skutki z prawnikiem.' }
    ],
    prepare: ['Umowa i aneksy', 'Pismo o wypowiedzeniu lub zmianie', 'Potwierdzenie doręczenia', 'Dowody płatności', 'Korespondencja']
  },
  labor: {
    steps: [
      { title: 'Ustal rodzaj rozwiązania', detail: 'Sprawdź, czy to wypowiedzenie, rozwiązanie bez wypowiedzenia, porozumienie czy wygaśnięcie.' },
      { title: 'Sprawdź przyczynę i termin', detail: 'Pracodawca musi wskazać przyczynę. Sprawdź pouczenie o terminie odwołania do sądu pracy.' },
      { title: 'Zbierz dokumenty', detail: 'Umowa, świadectwo pracy, wynagrodzenia, korespondencja i dokumenty potwierdzające zarzuty.' },
      { title: 'Nie podpisuj bez zrozumienia', detail: 'Nie podpisuj dokumentów, których skutków nie rozumiesz. Możesz poprosić o czas na konsultację.' },
      { title: 'Skonsultuj się z prawnikiem', detail: 'Terminy w sprawach pracowniczych są krótkie. Skontaktuj się z adwokatem lub radcą prawnym.' }
    ],
    prepare: ['Umowa o pracę', 'Pismo rozwiązujące', 'Świadectwo pracy', 'Wynagrodzenia i dodatki', 'Korespondencja', 'Dowody dotyczące przyczyny']
  },
  family: {
    steps: [
      { title: 'Ustal uczestników sprawy', detail: 'Sprawdź, kogo dotyczy pismo: małżonków, dzieci, spadkobierców lub innych uczestników.' },
      { title: 'Zbierz dane o dochodach i wydatkach', detail: 'Przy alimentach i podziale majątku potrzebne są dokumenty finansowe.' },
      { title: 'Sprawdź istniejące orzeczenia', detail: 'Sprawdź, czy jest już wyrok, ugoda lub postanowienie, którego pismo dotyczy.' },
      { title: 'Rozważ mediację', detail: 'W sprawach rodzinnych mediacja może być szybsza i mniej konfliktowa.' },
      { title: 'Skonsultuj się z prawnikiem', detail: 'Sprawy rodzinne wymagają oceny stanu faktycznego. Skontaktuj się z prawnikiem.' }
    ],
    prepare: ['Akt małżeństwa lub urodzenia', 'Dokumenty dochodów i wydatków', 'Poprzednie orzeczenia lub ugody', 'Korespondencja', 'Dokumenty dotyczące dzieci']
  },
  admin: {
    steps: [
      { title: 'Przeczytaj decyzję i pouczenie', detail: 'Sprawdź organ, datę doręczenia, pouczenie o środku zaskarżenia i termin.' },
      { title: 'Ustal termin', detail: 'Termin odwołania co do zasady wynosi 14 dni, ale sprawdź pouczenie i przepis szczególny.', link: '/terminy', linkLabel: 'Kalkulator terminów' },
      { title: 'Przygotuj zarzuty i dowody', detail: 'Wskaż, co jest błędne: fakty, prawo, procedura. Dołącz dokumenty.' },
      { title: 'Złóż pismo za pośrednictwem organu', detail: 'Odwołanie co do zasady wnosi się za pośrednictwem organu, który wydał decyzję.' },
      { title: 'Skonsultuj się z prawnikiem', detail: 'Przy dużej sprawie lub terminie blisko granicy skontaktuj się z prawnikiem.' }
    ],
    prepare: ['Decyzja lub postanowienie', 'Potwierdzenie doręczenia', 'Wniosek lub pismo, którego sprawa dotyczy', 'Dowody', 'Korespondencja']
  },
  court: {
    steps: [
      { title: 'Ustal sąd i sygnaturę', detail: 'Sprawdź, który sąd wydał pismo, jaki jest numer sprawy i czego dotyczy.' },
      { title: 'Sprawdź termin odpowiedzi', detail: 'Pismo sądowe może wymagać odpowiedzi w krótkim terminie. Sprawdź pouczenie.' },
      { title: 'Przygotuj stanowisko i dowody', detail: 'Opisz fakty, wskaż dowody i ustosunkuj się do twierdzeń przeciwnika.' },
      { title: 'Nie ignoruj pisma', detail: 'Brak odpowiedzi może prowadzić do niekorzystnego rozstrzygnięcia.' },
      { title: 'Skonsultuj się z prawnikiem', detail: 'Sprawy sądowe wymagają oceny prawnej i strategii. Skontaktuj się z pełnomocnikiem.' }
    ],
    prepare: ['Pismo sądowe', 'Sygnatura i sąd', 'Umowa lub dokument źródłowy', 'Dowody', 'Korespondencja', 'Pełnomocnictwo, jeżeli działa pełnomocnik']
  },
  enforcement: {
    steps: [
      { title: 'Ustal podstawę egzekucji', detail: 'Sprawdź tytuł wykonawczy, wierzyciela i kwotę objętą egzekucją.' },
      { title: 'Sprawdź, co zostało zajęte', detail: 'Zidentyfikuj zajęte wynagrodzenie, rachunek lub mienie.' },
      { title: 'Rozważ środki zaskarżenia', detail: 'Sprawdź, czy przysługuje skarga na czynność komornika lub powództwo opozycyjne.' },
      { title: 'Nie ignoruj korespondencji', detail: 'Terminy w egzekucji są krótkie. Zachowaj wszystkie pisma.' },
      { title: 'Skonsultuj się z prawnikiem', detail: 'Egzekucja może dotyczyć ważnych źródeł utrzymania. Skontaktuj się z prawnikiem.' }
    ],
    prepare: ['Pismo komornika', 'Tytuł wykonawczy lub wyrok', 'Korespondencja', 'Dowody dochodów i majątku', 'Potwierdzenia przelewów']
  },
  social: {
    steps: [
      { title: 'Przeczytaj decyzję i pouczenie', detail: 'Sprawdź organ, datę doręczenia i termin odwołania.' },
      { title: 'Zbierz dokumenty medyczne i zawodowe', detail: 'Przy rentach i emeryturach liczą się zaświadczenia, historia zatrudnienia i dokumentacja leczenia.' },
      { title: 'Przygotuj zarzuty', detail: 'Wskaż, jakie ustalenia lub oceny są błędne i jakie dowody to potwierdzają.' },
      { title: 'Złóż odwołanie', detail: 'Odwołanie składa się za pośrednictwem organu, który wydał decyzję. Sprawdź pouczenie.' },
      { title: 'Skonsultuj się z prawnikiem', detail: 'Sprawy ZUS wymagają często opinii specjalisty. Skontaktuj się z prawnikiem.' }
    ],
    prepare: ['Decyzja ZUS lub KRUS', 'Potwierdzenie doręczenia', 'Dokumentacja medyczna', 'Historia zatrudnienia', 'Korespondencja']
  },
  tax: {
    steps: [
      { title: 'Przeczytaj decyzję lub interpretację', detail: 'Sprawdź organ, okres, kwotę i pouczenie o środku zaskarżenia.' },
      { title: 'Sprawdź termin', detail: 'Termin odwołania lub skargi zależy od rodzaju pisma. Sprawdź pouczenie.', link: '/terminy', linkLabel: 'Kalkulator terminów' },
      { title: 'Przygotuj argumenty i dowody', detail: 'Wskaż błędy w ustaleniach, wykładni lub procedurze. Dołącz deklaracje i dokumenty.' },
      { title: 'Złóż pismo w właściwym trybie', detail: 'Odwołanie, skarga do WSA lub wniosek o interpretację mają różne tryby.' },
      { title: 'Skonsultuj się z prawnikiem', detail: 'Sprawy podatkowe są techniczne. Skonsultuj się z doradcą podatkowym lub prawnikiem.' }
    ],
    prepare: ['Decyzja lub interpretacja', 'Deklaracje podatkowe', 'Dokumenty księgowe', 'Korespondencja', 'Potwierdzenie doręczenia']
  },
  consumer: {
    steps: [
      { title: 'Przeczytaj reklamację i odpowiedź', detail: 'Sprawdź, czego dotyczy spór, jakie żądanie zgłoszono i co odpowiedział sprzedawca.' },
      { title: 'Sprawdź termin odpowiedzi', detail: 'Przedsiębiorca ma co do zasady 14 dni na odpowiedź na reklamację. Sprawdź aktualny przepis.', link: '/terminy', linkLabel: 'Kalkulator terminów' },
      { title: 'Zbierz dowody', detail: 'Dowód zakupu, zdjęcia wady, korespondencja i protokoły serwisowe.' },
      { title: 'Rozważ pomoc konsumencką', detail: 'Możesz skorzystać z pomocy rzecznika konsumentów lub UOKiK. To nie zastępuje prawnika.' },
      { title: 'Skonsultuj się z prawnikiem', detail: 'Przy dużej kwocie lub sporze o wadę skontaktuj się z prawnikiem.' }
    ],
    prepare: ['Dowód zakupu', 'Reklamacja i odpowiedź', 'Zdjęcia lub opis wady', 'Korespondencja', 'Protokół serwisowy']
  },
  data: {
    steps: [
      { title: 'Ustal administratora i żądanie', detail: 'Sprawdź, kto przetwarza dane i czego dotyczy Twoje żądanie.' },
      { title: 'Sprawdź odpowiedź i termin', detail: 'Administrator co do zasady odpowiada w ciągu miesiąca. Sprawdź aktualny przepis.' },
      { title: 'Zbierz dowody', detail: 'Zachowaj żądanie, odpowiedź i dowody przetwarzania.' },
      { title: 'Rozważ skargę do UODO', detail: 'Skarga do Prezesa UODO jest bezpłatna. To nie zastępuje pozwu o odszkodowanie.' },
      { title: 'Skonsultuj się z prawnikiem', detail: 'Przy naruszeniu praw lub danych wrażliwych skontaktuj się z prawnikiem.' }
    ],
    prepare: ['Żądanie do administratora', 'Odpowiedź administratora', 'Korespondencja', 'Dowody przetwarzania', 'Dokument tożsamości']
  },
  criminal: {
    steps: [
      { title: 'Zadbaj o bezpieczeństwo', detail: 'W zagrożeniu życia lub bezpieczeństwa dzwoń pod 112.' },
      { title: 'Ustal organ i sprawę', detail: 'Sprawdź, czy pismo pochodzi od policji, prokuratury, sądu lub zakładu karnego.' },
      { title: 'Skontaktuj się z obrońcą', detail: 'W sprawie karnej możesz skorzystać z obrońcy. Nie składaj wyjaśnień bez zrozumienia pouczenia.' },
      { title: 'Nie podpisuj bez zrozumienia', detail: 'Możesz poprosić o czas na zapoznanie się z dokumentem. Zachowaj kopię.' },
      { title: 'Zbierz dokumenty', detail: 'Pismo, pouczenie, korespondencja i dowody. Zanotuj daty i godziny.' }
    ],
    prepare: ['Pismo i pouczenie', 'Dokument tożsamości', 'Korespondencja', 'Dowody', 'Kontakt do obrońcy']
  },
  'human-rights': {
    steps: [
      { title: 'Ustal etap sprawy', detail: 'Sprawdź, czy sprawa jest przed sądem krajowym, ETPC czy Komitetem Ministrów.' },
      { title: 'Sprawdź terminy', detail: 'Termin na skargę do ETPC wynosi co do zasady 4 miesiące od ostatecznej decyzji. Sprawdź aktualny przepis.', link: '/terminy', linkLabel: 'Kalkulator terminów' },
      { title: 'Zbierz decyzje krajowe', detail: 'Potrzebne są kopie decyzji i dowód wyczerpania środków krajowych.' },
      { title: 'Przygotuj opis naruszenia', detail: 'Wskaż artykuł Konwencji, fakty i dowody. Nie kopiuj gotowych szablonów bez weryfikacji.' },
      { title: 'Skonsultuj się z prawnikiem', detail: 'Skarga do ETPC wymaga oceny dopuszczalności. Skontaktuj się z prawnikiem lub organizacją.' }
    ],
    prepare: ['Decyzje krajowe', 'Potwierdzenie doręczenia', 'Opis faktów i chronologia', 'Dowody', 'Informacja o innych postępowaniach']
  },
  generic: GENERIC_GUIDANCE
};

function guidanceFor(family: CaseDocumentFamily, query: string): Guidance {
  const base = FAMILY_GUIDANCE[family] ?? GENERIC_GUIDANCE;
  return {
    steps: [
      ...base.steps,
      {
        title: 'Zobacz powiązane wzory',
        detail: 'W katalogu sprawdź wzory i procedury. To materiały informacyjne, nie gotowa porada dla Twojej sprawy.',
        link: `/katalog-pism?q=${encodeURIComponent(query)}`,
        linkLabel: 'Zobacz powiązane wzory'
      }
    ],
    prepare: base.prepare
  };
}

function proceedingLabel(id: ProceedingId): string {
  return PROCEEDINGS.find((proceeding) => proceeding.id === id)?.label ?? 'Inne dokumenty';
}

export function analyzeCaseText(text: string, forcedType?: CaseDocumentType): CaseAnalysis {
  const normalized = clean(text);
  const folded = fold(normalized);
  let bestRule: (typeof DOCUMENT_CATALOG)[number] | null = null;
  let bestSignals: string[] = [];
  let bestScore = 0;

  if (forcedType && forcedType !== 'nieznany') {
    bestRule = DOCUMENT_CATALOG.find((rule) => rule.type === forcedType) ?? null;
    if (bestRule) {
      bestSignals = bestRule.patterns.filter((pattern) => folded.includes(fold(pattern)));
      bestScore = bestSignals.length;
    }
  } else if (!forcedType) {
    for (const rule of DOCUMENT_CATALOG) {
      const signals = rule.patterns.filter((pattern) => folded.includes(fold(pattern)));
      if (signals.length > bestScore) {
        bestRule = rule;
        bestSignals = signals;
        bestScore = signals.length;
      }
    }
  }

  const documentType: CaseDocumentType = bestRule?.type ?? 'nieznany';
  const label = bestRule?.label ?? 'Nieznany / inne pismo';
  const family: CaseDocumentFamily = bestRule?.family ?? 'generic';
  const proceeding: ProceedingId = bestRule?.proceeding ?? 'dokumenty';
  const guidance = guidanceFor(family, bestRule?.query ?? 'pismo');
  const confidence: CaseConfidence =
    forcedType && bestRule
      ? 'high'
      : bestScore >= 3
        ? 'high'
        : bestScore === 2
          ? 'medium'
          : bestScore === 1
            ? 'low'
            : 'none';

  return {
    documentType,
    label,
    proceeding,
    proceedingLabel: proceedingLabel(proceeding),
    family,
    confidence,
    signals: bestSignals,
    dates: extractDates(normalized),
    amounts: extractAmounts(normalized),
    deadlineHints: extractDeadlineHints(normalized),
    steps: guidance.steps,
    prepare: guidance.prepare,
    disclaimer: CASE_ANALYSIS_DISCLAIMER
  };
}

async function readFileText(file: File): Promise<string> {
  if (typeof file.text === 'function') return file.text();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(reader.error ?? new Error('Nie udało się odczytać pliku.'));
    reader.readAsText(file);
  });
}

async function extractPdf(file: File): Promise<string> {
  const pdfjs = await import('pdfjs-dist');
  const worker = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
  const data = new Uint8Array(await file.arrayBuffer());
  const pdf = await pdfjs.getDocument({ data }).promise;
  const pages: string[] = [];
  const limit = Math.min(pdf.numPages, 20);
  for (let i = 1; i <= limit; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const line = content.items
      .map((item) => ('str' in item ? item.str : ''))
      .join(' ');
    if (line.trim()) pages.push(line);
  }
  return pages.join('\n\n');
}

export function pdfWarning(error: unknown): string {
  const name = (error as { name?: string } | null)?.name ?? '';
  if (name === 'PasswordException') {
    return 'PDF jest zabezpieczony hasłem. Usuń hasło i dodaj plik ponownie albo wklej treść ręcznie.';
  }
  if (name === 'InvalidPDFException' || name === 'MissingPDFException') {
    return 'Nie udało się odczytać PDF: plik jest uszkodzony albo nie jest poprawnym PDF-em. Wklej treść ręcznie.';
  }
  return 'Nie udało się odczytać tekstu z PDF. Może to być skan. Wklej treść ręcznie.';
}

async function extractDocx(file: File): Promise<string> {
  const mammoth = await import('mammoth');
  const result = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
  return result.value;
}

export async function extractTextFromFile(file: File): Promise<CaseFile> {
  const id = newId();
  const base = {
    id,
    name: file.name,
    mime: file.type || 'application/octet-stream',
    size: file.size,
    addedAt: new Date().toISOString()
  };

  if (file.size > MAX_FILE_BYTES) {
    return {
      ...base,
      kind: 'unsupported',
      text: '',
      warning: 'Plik jest większy niż 10 MB. Dodaj krótszy dokument albo wklej treść ręcznie.'
    };
  }

  const name = file.name.toLowerCase();

  if (name.endsWith('.txt') || name.endsWith('.md') || name.endsWith('.csv') || name.endsWith('.json')) {
    const raw = await readFileText(file);
    const text = truncate(raw, MAX_TEXT_TO_STORE);
    return {
      ...base,
      kind: 'text',
      text,
      ...(text.trim() ? {} : { warning: 'Plik nie zawiera tekstu. Wklej treść ręcznie.' })
    };
  }

  if (name.endsWith('.pdf') || file.type === 'application/pdf') {
    try {
      const raw = await extractPdf(file);
      const text = truncate(raw, MAX_TEXT_TO_STORE);
      return {
        ...base,
        kind: 'pdf',
        text,
        ...(text.trim() ? {} : { warning: 'PDF nie zawiera tekstu. Może to być skan — wklej treść ręcznie.' })
      };
    } catch (error) {
      return {
        ...base,
        kind: 'pdf',
        text: '',
        warning: pdfWarning(error)
      };
    }
  }

  if (name.endsWith('.docx') || file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    try {
      const raw = await extractDocx(file);
      const text = truncate(raw, MAX_TEXT_TO_STORE);
      return {
        ...base,
        kind: 'docx',
        text,
        ...(text.trim() ? {} : { warning: 'DOCX nie zawiera tekstu. Wklej treść ręcznie.' })
      };
    } catch {
      return {
        ...base,
        kind: 'docx',
        text: '',
        warning: 'Nie udało się odczytać tekstu z DOCX. Wklej treść ręcznie.'
      };
    }
  }

  if (file.type.startsWith('image/')) {
    return {
      ...base,
      kind: 'image',
      text: '',
      warning: 'Nie odczytujemy tekstu z obrazów w tej wersji. Dodaj PDF lub tekst, albo wklej treść ręcznie.'
    };
  }

  return {
    ...base,
    kind: 'unsupported',
    text: '',
    warning: 'Ten format nie jest jeszcze obsługiwany. Obsługujemy TXT, MD, CSV, JSON, PDF i DOCX.'
  };
}

export function combineFileText(files: CaseFile[], manualText = ''): string {
  const fromFiles = files
    .filter((file) => file.text.trim())
    .map((file) => file.text.trim())
    .join('\n\n');
  return truncate(clean(`${fromFiles}\n\n${manualText}`), MAX_TEXT_FOR_ANALYSIS);
}
