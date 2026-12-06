/**
 * Lokalne czytanie plików i wstępna analiza dokumentu.
 *
 * Zasady:
 * - plik jest czytany w przeglądarce; nic nie jest wysyłane na serwer,
 * - nie zapisujemy oryginalnego pliku, tylko wyciąg tekstu i wynik analizy,
 * - analiza opiera się na słowach kluczowych, nie na modelu i nie na ocenie prawnej,
 * - każdy wynik ma jawne zastrzeżenie: to informacja, nie porada prawna.
 */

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

export type CaseDocumentType =
  | 'wezwanie-do-zaplaty'
  | 'wypowiedzenie'
  | 'mandat'
  | 'alimenty'
  | 'rozwod'
  | 'decyzja-administracyjna'
  | 'pozew'
  | 'komornik'
  | 'zus'
  | 'najem'
  | 'reklamacja'
  | 'rodo'
  | 'zatrzymanie'
  | 'karne'
  | 'nieznany';

export interface CaseStep {
  title: string;
  detail: string;
  link?: string;
  linkLabel?: string;
}

export interface CaseAnalysis {
  documentType: CaseDocumentType;
  label: string;
  signals: string[];
  dates: string[];
  amounts: string[];
  steps: CaseStep[];
  disclaimer: string;
}

export const CASE_ANALYSIS_DISCLAIMER =
  'To tylko informacja, nie porada prawna. ePapug nie ocenia szans, nie przewiduje wyniku i nie zastępuje prawnika. Sprawdź dokument, terminy i właściwy organ z prawnikiem.';

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const MAX_TEXT_FOR_ANALYSIS = 50_000;
const MAX_TEXT_TO_STORE = 20_000;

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

interface Rule {
  type: CaseDocumentType;
  label: string;
  patterns: string[];
  query: string;
}

const RULES: Rule[] = [
  {
    type: 'wezwanie-do-zaplaty',
    label: 'Wezwanie do zapłaty',
    patterns: [
      'wezwanie do zaplaty',
      'wezwanie do zaplacenia',
      'ostateczne wezwanie',
      'wezwanie przedsadowe',
      'do zaplaty kwoty'
    ],
    query: 'wezwanie'
  },
  {
    type: 'wypowiedzenie',
    label: 'Wypowiedzenie umowy',
    patterns: ['wypowiedzenie umowy', 'wypowiedzenie najmu', 'rozwiazanie umowy', 'okres wypowiedzenia'],
    query: 'wypowiedzenie'
  },
  {
    type: 'mandat',
    label: 'Mandat lub grzywna',
    patterns: ['mandat karny', 'mandat', 'grzywna', 'pouczenie o prawie odmowy'],
    query: 'mandat'
  },
  {
    type: 'alimenty',
    label: 'Alimenty',
    patterns: ['alimenty', 'obowiazek alimentacyjny', 'zasadzenie alimentow', 'podwyzszenie alimentow'],
    query: 'alimenty'
  },
  {
    type: 'rozwod',
    label: 'Rozwód lub separacja',
    patterns: ['rozwod', 'pozew o rozwod', 'separacja'],
    query: 'rozwód'
  },
  {
    type: 'decyzja-administracyjna',
    label: 'Decyzja administracyjna',
    patterns: ['decyzja administracyjna', 'decyzja nr', 'organ administracji', 'odwolanie od decyzji', 'postanowienie'],
    query: 'odwołanie'
  },
  {
    type: 'pozew',
    label: 'Pismo sądowe lub pozew',
    patterns: ['pozew', 'nakaz zaplaty', 'sad rejonowy', 'sad okregowy', 'powodztwo'],
    query: 'pozew'
  },
  {
    type: 'komornik',
    label: 'Postępowanie egzekucyjne',
    patterns: ['komornik', 'egzekucja', 'zajecie', 'licytacja'],
    query: 'komornik'
  },
  {
    type: 'zus',
    label: 'Sprawa ZUS',
    patterns: ['zus', 'renta', 'emerytura', 'odwolanie od decyzji zus', 'niezdolnosc do pracy'],
    query: 'ZUS'
  },
  {
    type: 'najem',
    label: 'Najem lub eksmisja',
    patterns: ['najem', 'czynsz', 'eksmisja', 'lokal mieszkalny', 'wynajmujacy'],
    query: 'najem'
  },
  {
    type: 'reklamacja',
    label: 'Reklamacja konsumencka',
    patterns: ['reklamacja', 'konsument', 'niezgodnosc towaru', 'gwarancja', 'sprzedawca'],
    query: 'reklamacja'
  },
  {
    type: 'rodo',
    label: 'Ochrona danych osobowych',
    patterns: ['uodo', 'dane osobowe', 'rodo', 'administrator danych', 'naruszenie ochrony danych'],
    query: 'UODO'
  },
  {
    type: 'zatrzymanie',
    label: 'Zatrzymanie lub sprawa karna',
    patterns: ['zatrzymanie', 'policja', 'areszt', 'tymczasowe aresztowanie', 'prokurator'],
    query: 'zatrzymanie'
  },
  {
    type: 'karne',
    label: 'Sprawa karna',
    patterns: ['postepowanie karne', 'oskarzony', 'wyrok karny', 'apelacja karna', 'obronca'],
    query: 'karna'
  }
];

const GENERIC_STEPS: CaseStep[] = [
  {
    title: 'Zapisz dokument i jego źródło',
    detail: 'Zanotuj, kto wysłał pismo, kiedy je otrzymałeś i czego dotyczy. To podstawa do dalszych kroków.'
  },
  {
    title: 'Sprawdź termin',
    detail: 'Znajdź w piśmie termin odpowiedzi, zapłaty albo odwołania. Nie licz go samodzielnie, jeśli nie masz pewności.',
    link: '/terminy',
    linkLabel: 'Kalkulator terminów'
  },
  {
    title: 'Nie ignoruj pisma',
    detail: 'Brak reakcji może pogorszyć sytuację. Rozważ odpowiedź na piśmie i zachowaj potwierdzenie nadania.'
  },
  {
    title: 'Skonsultuj się z prawnikiem',
    detail: 'Jeżeli sprawa jest sporna, kwota jest duża albo chodzi o wolność, dziecko lub mieszkanie, skontaktuj się z adwokatem lub radcą prawnym.'
  }
];

function stepsFor(rule: Rule): CaseStep[] {
  const catalog: CaseStep = {
    title: 'Zobacz powiązane wzory',
    detail: 'W katalogu sprawdź wzory i procedury. To materiały informacyjne, nie gotowa porada dla Twojej sprawy.',
    link: `/katalog-pism?q=${encodeURIComponent(rule.query)}`,
    linkLabel: 'Zobacz powiązane wzory'
  };
  const common: CaseStep[] = [
    {
      title: 'Ustal, kto wysłał dokument',
      detail: 'Sprawdź nazwę, adres i pełnomocnika. To wpływa na to, gdzie i jak odpowiedzieć.'
    },
    {
      title: 'Sprawdź kwotę i podstawę',
      detail: 'Porównaj kwotę z umową, fakturą, decyzją lub innym dokumentem. Nie zakładaj, że roszczenie jest zasadne.'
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
    },
    catalog
  ];
  return common;
}

export function analyzeCaseText(text: string): CaseAnalysis {
  const normalized = clean(text);
  const folded = fold(normalized);
  let bestRule: Rule | null = null;
  let bestSignals: string[] = [];
  let bestScore = 0;

  for (const rule of RULES) {
    const signals = rule.patterns.filter((pattern) => folded.includes(fold(pattern)));
    if (signals.length > bestScore) {
      bestRule = rule;
      bestSignals = signals;
      bestScore = signals.length;
    }
  }

  const documentType = bestRule?.type ?? 'nieznany';
  const label = bestRule?.label ?? 'Nieznany typ dokumentu';
  const steps = bestRule ? stepsFor(bestRule) : GENERIC_STEPS;

  return {
    documentType,
    label,
    signals: bestSignals,
    dates: extractDates(normalized),
    amounts: extractAmounts(normalized),
    steps,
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
    return { ...base, kind: 'text', text: truncate(raw, MAX_TEXT_TO_STORE) };
  }

  if (name.endsWith('.pdf') || file.type === 'application/pdf') {
    try {
      const raw = await extractPdf(file);
      return { ...base, kind: 'pdf', text: truncate(raw, MAX_TEXT_TO_STORE) };
    } catch {
      return {
        ...base,
        kind: 'pdf',
        text: '',
        warning: 'Nie udało się odczytać tekstu z PDF. Może to być skan. Wklej treść ręcznie.'
      };
    }
  }

  if (name.endsWith('.docx') || file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    try {
      const raw = await extractDocx(file);
      return { ...base, kind: 'docx', text: truncate(raw, MAX_TEXT_TO_STORE) };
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
    .map((file) => `--- ${file.name} ---\n${file.text}`)
    .join('\n\n');
  return truncate(clean(`${fromFiles}\n\n${manualText}`), MAX_TEXT_FOR_ANALYSIS);
}
