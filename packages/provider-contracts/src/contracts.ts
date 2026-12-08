/**
 * Jedyne źródło prawdy dla enumów brzegu (contract-first).
 * Te same wartości występują w openapi/ivr.yaml; test kontraktu
 * (services/ivr-gateway/test/contract.test.ts) pilnuje braku dryfu.
 *
 * Zasady twarde: brak LLM na żywo, cena przed naliczeniem,
 * failed call = no charge, tylko segmenty 'przejrzany' są odtwarzane.
 */

export const ERROR_CODES = [
  'INVALID_INPUT',
  'UNAUTHENTICATED',
  'FORBIDDEN',
  'CALL_NOT_FOUND',
  'IDEMPOTENCY_CONFLICT',
  'RATE_LIMITED',
  'ANI_NOT_ALLOWED',
  'CONTENT_NOT_REVIEWED',
  'CONTENT_NOT_FOUND',
  'REPLAY_DETECTED',
  'PROVIDER_UNAVAILABLE',
] as const;
export type ErrorCode = (typeof ERROR_CODES)[number];

export const DTMF_KEYS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '#'] as const;
export type DtmfKey = (typeof DTMF_KEYS)[number];

export const CALL_STATES = [
  'greeting',
  'menu',
  'speech_intro',
  'pick_act',
  'pick_article',
  'offer_price',
  'playing',
  'help_legal',
  'report',
  'ended',
] as const;
export type CallState = (typeof CALL_STATES)[number];

export const SEGMENT_KINDS = [
  'disclaimer',
  'monitoring_notice',
  'price_notice',
  'prompt',
  'legal_summary',
  'legal_fulltext',
  'risk_warning',
  'error',
  'cancel_notice',
] as const;
export type SegmentKind = (typeof SEGMENT_KINDS)[number];

export const REVIEW_STATUSES = ['przejrzany', 'nieprzejrzany'] as const;
export type ReviewStatus = (typeof REVIEW_STATUSES)[number];

export const CHARGE_TYPES = ['SETUP', 'AIRTIME', 'SEGMENT', 'PRINT_PAGE', 'SHIPPING', 'CALLBACK'] as const;
export type ChargeType = (typeof CHARGE_TYPES)[number];

export const LEDGER_ACCOUNTS = [
  'receivable_operator',
  'revenue_epapug',
  'vat_payable',
  'free_tier_contra',
  'adjustment',
  'refund',
] as const;
export type LedgerAccount = (typeof LEDGER_ACCOUNTS)[number];

/**
 * Model rozliczenia to konfiguracja Facility, NIE ładunek HTTP — dlatego
 * świadomie nie występuje w openapi/ivr.yaml ani w teście dryfu kontraktu.
 */
export const SETTLEMENT_MODELS = [
  'revenue_share',
  'prepaid_voucher',
  'facility_contract',
  'ngo_sponsor',
  'premium_rate',
] as const;
export type SettlementModel = (typeof SETTLEMENT_MODELS)[number];

export const RECONCILE_CLASSES = [
  'match',
  'operator_only',
  'ledger_only',
  'amount_mismatch',
  'free_but_charged',
] as const;
export type ReconcileClass = (typeof RECONCILE_CLASSES)[number];

export const REFUND_REASONS = [
  'no_content_delivered',
  'free_tier_charged',
  'duplicate',
  'price_not_announced',
] as const;
export type RefundReason = (typeof REFUND_REASONS)[number];

export const BILLING_ACTIONS = ['none', 'announce_price', 'commit_paid_content', 'cancel_no_charge'] as const;
export type BillingAction = (typeof BILLING_ACTIONS)[number];

// ——— Interfejsy ———

export interface AudioSegment {
  kind: SegmentKind;
  text: string;
  free: boolean;
  actSlug?: string;
  article?: string;
  sourceUrl?: string;
  stateDate?: string;
  version?: string;
  reviewStatus?: ReviewStatus;
}

export interface AudioPlan {
  segments: AudioSegment[];
}

export interface PriceItem {
  chargeType: ChargeType;
  unitNetMinor: number;
  units: number;
}

export interface Price {
  currency: 'PLN';
  items: PriceItem[];
  vatRate: number;
  totalGrossMinor: number;
}

export interface BillingDirective {
  action: BillingAction;
  price?: Price;
}

export interface CallStateResponse {
  callId: string;
  state: CallState;
  audioPlan: AudioPlan;
  billing?: BillingDirective;
}

export interface CdrRecord {
  cdrId: string;
  operatorCallId: string;
  ani: string;
  startedAt: string;
  durationSec: number;
  chargedMinor: number;
  currency: 'PLN';
}

export interface LedgerEntry {
  account: LedgerAccount;
  amountMinor: number;
}

export interface LedgerTxn {
  txnId: string;
  idempotencyKey: string;
  entries: LedgerEntry[];
}

export interface ApiError {
  code: ErrorCode;
  message: string;
  details?: unknown;
}

/** Typowany błąd domenowy (error-handling: typed errors, code = część kontraktu). */
export class EpapugError extends Error {
  constructor(
    public readonly code: ErrorCode,
    message: string,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = 'EpapugError';
    Object.setPrototypeOf(this, EpapugError.prototype);
  }
  toApiError(): ApiError {
    return { code: this.code, message: this.message, details: this.details };
  }
}

/** Port telco (hexagonal — outbound). Adaptery: file-cdr, rest. */
export interface TelcoProvider {
  readonly name: string;
  verifyCall(input: { facilityId: string; ani: string; operatorCallId: string }): Promise<{ allowed: boolean; reason?: ErrorCode }>;
  ingestCdr(records: CdrRecord[]): Promise<{ accepted: number; duplicates: number }>;
  health(): Promise<{ status: 'ok' | 'degraded' }>;
}

/** Port źródła treści (hexagonal - outbound). MVP: fixture; prod: public/corpus. */
export interface ContentSource {
  resolveAct(numericCode: string): { actSlug: string; actShort: string } | null;
  getSegment(actSlug: string, article: string): AudioSegment | null;
  /** Surowy/roboczy tekst artykułu do walidacji cytatu (nie do odczytu audio). */
  getArticleText(actSlug: string, article: string): string | null;
  /** Stan prawny artykułu; musi zgadzać się z cytatem Versus. */
  getArticleStateDate(actSlug: string, article: string): string | null;
  /** Etykieta aktu do pytania zamkniętego; opcjonalna (fallback: slug). */
  getActLabel?(actSlug: string): string | null;
}

// ——— Versus: wyłącznie rozumienie mowy i wyszukiwanie, bez tekstu prawnego ———

export const VERSUS_DECISIONS = ['answer', 'refusal', 'timeout'] as const;
export type VersusDecision = (typeof VERSUS_DECISIONS)[number];

export const VERSUS_REFUSAL_REASONS = [
  'no_match',
  'low_confidence',
  'prompt_injection',
  'unsupported_language',
  'as_path_disabled',
  'citation_invalid',
] as const;
export type VersusRefusalReason = (typeof VERSUS_REFUSAL_REASONS)[number];

export const VERSUS_AUTH_MODES = ['hmac', 'mtls'] as const;
export type VersusAuthMode = (typeof VERSUS_AUTH_MODES)[number];

/** Nagłówki HMAC — wyłącznie nazwy, wartości wyłącznie ze środowiska. */
export const VERSUS_HMAC_HEADERS = ['x-versus-timestamp', 'x-versus-signature', 'x-versus-key-id'] as const;

/** Cytat wskazany przez Versus; ePapug sam sprawdza go w korpusie. */
export interface VersusCitation {
  actSlug: string;
  article: string;
  stateDate: string;
  quotedFragment: string;
}

export interface VersusRequest {
  callId: string;
  language: 'pl';
  menuState: string;
  /** Albo audio (base64), albo transkrypt. Nie zapisujemy żadnego z nich. */
  audio?: { mimeType: string; dataBase64: string };
  transcript?: string;
}

/** Osobna operacja dla SPA: pytanie tekstowe, bez callId i audio. */
export interface VersusWebRequest {
  question: string;
  language: 'pl';
}

export type VersusWebResponse = VersusResponse;

/**
 * Odpowiedź Versus: krótki tekst do odczytu + cytaty albo odmowa/timeout.
 * Tekst nie jest prawem; ePapug waliduje każdy cytat przed odtworzeniem.
 */
export interface VersusResponse {
  decision: VersusDecision;
  answerText?: string;
  citations?: VersusCitation[];
  refusalReason?: VersusRefusalReason;
}

/** Port Versus (outbound). Implementacja: mock w testach, adapter HMAC/mTLS w produkcji. */
export interface VersusPort {
  readonly name: string;
  resolve(input: VersusRequest): Promise<VersusResponse>;
  health(): Promise<{ status: 'ok' | 'degraded' }>;
}
