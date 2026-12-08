export interface ActArticle {
  id: string;
  number: string;
  numberBase: number;
  numberSuffix: string;
  title: string;
  text: string;
  path: string[];
  tokens: string[];
}

export interface ActAmendment {
  group: string;
  eli: string;
  date: string | null;
}

export interface ActRecord {
  slug: string;
  eli: string;
  shortTitle: string;
  title: string;
  domain: string;
  status: string | null;
  inForce: string | null;
  announcementDate: string | null;
  promulgation: string | null;
  entryIntoForce: string | null;
  validFrom: string | null;
  changeDate: string | null;
  displayAddress: string | null;
  sourceUrl: string;
  sourceTextUrl: string;
  textSourceEli: string;
  textSourceAddress: string | null;
  textSourceStatusDate: string | null;
  publisher: string;
  accessedAt: string;
  contentHash: string;
  textKind: string;
  coverage: 'structured' | 'fulltext' | 'metadata';
  note: string | null;
  amendments: ActAmendment[];
  articleCount: number;
  articles: ActArticle[];
}

/** public/graph/related.json — generowane przez `npm run graph`. */
export interface RelatedGroup {
  id: string;
  label: string;
  outside: boolean;
  count: number;
  types: Record<string, number>;
  sample: { type: string; from: string; article: string; quote: string };
}

export interface RelatedActsFile {
  corpusDate: string;
  acts: Record<string, { outgoing: RelatedGroup[]; incoming: RelatedGroup[]; gaps: string[] }>;
}

export interface ActIndexEntry {
  slug: string;
  eli: string;
  shortTitle: string;
  title: string;
  domain: string;
  status: string | null;
  validFrom: string | null;
  changeDate: string | null;
  displayAddress: string | null;
  sourceUrl: string;
  sourceTextUrl: string;
  textSourceEli: string;
  textSourceAddress: string | null;
  contentHash: string;
  coverage: string;
  articleCount: number;
  accessedAt: string;
  note: string | null;
}

export interface CorpusIndex {
  generatedAt: string;
  source: string;
  acts: ActIndexEntry[];
  failures: { slug: string; eli: string; error: string }[];
}

export interface SearchChunk {
  id: string;
  act: string;
  actShort: string;
  art: string;
  path: string[];
  text: string;
  tokens?: string[];
}

export interface SearchIndex {
  generatedAt: string;
  chunks: SearchChunk[];
}

export interface SearchHit {
  chunk: SearchChunk;
  score: number;
  snippet: string;
  matchedBy: 'article' | 'phrase' | 'tokens';
}

export interface Citation {
  actSlug: string;
  actShort: string;
  article: string;
  quote?: string;
  sourceUrl?: string;
  version?: string;
}

export type RiskLevel = 'standard' | 'elevated' | 'high';

export interface GuideStep {
  title: string;
  detail: string;
  citation?: Citation;
}

export interface Guide {
  id: string;
  audience: 'obywatel' | 'przedsiębiorca' | 'oba';
  domain: string;
  title: string;
  problem: string;
  authority: string;
  deadline: string;
  fee: string;
  form: string;
  appeal: string;
  risks: string[];
  steps: GuideStep[];
  citations: Citation[];
  risk: RiskLevel;
  updatedAt: string;
  /** Jawne powiązania z wzorami (id z TEMPLATES). */
  templateIds?: string[];
}

export interface TemplateField {
  id: string;
  label: string;
  hint: string;
  type: 'text' | 'textarea' | 'date' | 'select' | 'checkbox';
  required: boolean;
  options?: string[];
  example?: string;
}

/** Opisane publicznie rozstrzygnięcie, w którym użyto podobnego instrumentu. To nie jest przegląd wzoru. */
export interface CaseAnchor {
  id: string;
  label: string;
  court: string;
  caseRef: string;
  date: string;
  outcome: string;
  summary: string;
  proves: string;
  doesNotProve: string;
  url: string;
}

export interface LetterTemplate {
  id: string;
  category: string;
  title: string;
  description: string;
  sourceType: 'official_form' | 'official_guidance' | 'editorial_derived';
  sourceUrl: string;
  sourceLabel: string;
  license: string;
  legalBasis: Citation[];
  authority: string;
  deadline: string;
  risk: RiskLevel;
  attachments: string[];
  fields: TemplateField[];
  body: (values: Record<string, string>) => string;
  checklist: string[];
  version: string;
  lastReviewed: string;
  status: 'current' | 'outdated';
  /** Identyfikator partii, w której dodano wzór (np. „2026-12-05-s3”). */
  addedIn?: string;
  /** Odbiorca; gdy brak — wyliczany z kategorii w src/data/catalog.ts. */
  audience?: 'obywatel' | 'przedsiębiorca' | 'oba';
  /** Przegląd prawnika. Brak pola = „nieprzejrzany”. Status „przejrzany” wymaga recenzenta i daty. */
  review?: TemplateReview;
  /** Publicznie opisane rozstrzygnięcia podobnego instrumentu. Nie zmieniają statusu przeglądu. */
  caseAnchors?: CaseAnchor[];
  /**
   * Twarda blokada eksportu DOCX/PDF do czasu przeglądu prawnego.
   * Dla wzorów o nieodwracalnych skutkach; sam banner i checklista to za mało.
   */
  requiresLegalReviewBeforeExport?: boolean;
}

export type ReviewStatus = 'przejrzany' | 'nieprzejrzany';

export interface TemplateReview {
  status: ReviewStatus;
  /** Imię, nazwisko i tytuł zawodowy recenzenta (np. „r.pr. …”). */
  reviewer?: string;
  /** Data przeglądu w formacie RRRR-MM-DD. */
  reviewedAt?: string;
}

export interface SourceRecord {
  id: string;
  type: 'scientific' | 'official_act' | 'official_explanation' | 'case_law' | 'interpretation' | 'specialist';
  title: string;
  author: string;
  institution: string;
  year: string;
  url: string;
  doiIsbn: string | null;
  accessedAt: string;
  legalStatus: 'binding' | 'interpretive' | 'informational' | 'persuasive';
  relevantArticles: string[];
  quote: string;
  analysis: string;
  limitations: string;
  usedInRules: string[];
  confidence: 'high' | 'medium' | 'low';
  httpStatus?: number;
  rejected?: boolean;
  rejectionReason?: string;
}

export interface SourcesFile {
  generatedAt: string;
  note: string;
  sources: SourceRecord[];
}

export type CommentaryTier = 'expert' | 'official' | 'case_law' | 'pointer';
export type CommentaryScope = 'single' | 'list' | 'range';
export type CommentaryStatus = 'expert' | 'official' | 'case_law' | 'pointer';

export interface CommentarySource {
  id: string;
  type: SourceRecord['type'];
  tier: CommentaryTier;
  scope: CommentaryScope;
  /** Oryginalny zapis z rejestru, np. „art. 128–135 KRO”. */
  matched: string;
  title: string;
  author: string;
  institution: string;
  year: string;
  url: string;
  doiIsbn: string | null;
  legalStatus: SourceRecord['legalStatus'];
  quote: string;
  analysis: string;
  limitations: string;
}

export interface ArticleCommentaryEntry {
  number: string;
  status: CommentaryStatus;
  /** Czy któreś źródło wskazuje konkretny artykuł, a nie tylko zakres. */
  specific: boolean;
  sources: CommentarySource[];
}

export interface CommentaryActStats {
  shortTitle: string;
  totalArticles: number;
  withAny: number;
  withSpecific: number;
  withExpert: number;
  withOfficial: number;
  withCaseLaw: number;
  pointerOnly: number;
}

export interface CommentaryStats {
  totalArticles: number;
  articlesWithAnySource: number;
  articlesWithSpecificSource: number;
  articlesWithExpertCommentary: number;
  articlesWithOfficialExplanation: number;
  articlesWithCaseLaw: number;
  articlesWithPointerOnly: number;
  sourceMappings: number;
  acts: number;
  actsWithAnySource: number;
}

export interface CommentariesFile {
  generatedAt: string;
  policy: string;
  stats: CommentaryStats;
  actStats: Record<string, CommentaryActStats>;
  byAct: Record<string, Record<string, ArticleCommentaryEntry>>;
}

export interface OpenCommentaryEntry {
  heading: string;
  chapter: string;
  text: string;
  url: string;
}

export interface OpenCommentarySource {
  name: string;
  author: string;
  license: string;
  url: string;
  repo: string;
  note: string;
}

export interface OpenCommentaryActFile {
  slug: string;
  actShort: string;
  source: OpenCommentarySource;
  articles: Record<string, OpenCommentaryEntry>;
}

export interface OpenCommentaryActStats {
  shortTitle: string;
  repo: string;
  totalArticles: number;
  withCommentary: number;
  missing: number;
  /** Klucze artykułów bez komentarza otwartego, np. „178c”. */
  missingKeys: string[];
  skippedHeadings: number;
}

export interface OpenCommentaryIndex {
  generatedAt: string;
  source: Omit<OpenCommentarySource, 'repo'>;
  licenseUrl: string;
  changes: string;
  acts: Record<string, OpenCommentaryActStats>;
  totals: {
    acts: number;
    articles: number;
    withCommentary: number;
    coverage: number;
  };
}
