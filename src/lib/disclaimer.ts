export const DISCLAIMER_VERSION = '1.0';
export const DISCLAIMER_DATE = '2026-12-05';
export const DISCLAIMER_TITLE = 'To nie jest porada prawna';
export const DISCLAIMER_CONSENT_TEXT =
  'Rozumiem, że ePapug ma charakter wyłącznie informacyjny i edukacyjny, nie stanowi porady prawnej i nie tworzy relacji klient–prawnik. Akceptuję korzystanie z aplikacji na własną odpowiedzialność.';
export const DISCLAIMER_HINT_TEXT =
  'Bez zaznaczenia tej zgody aplikacja pozostaje zablokowana. Data, wersja tekstu i hash zgody zostaną zapisane lokalnie w dzienniku zdarzeń. Nie wysyłamy ich na serwer.';
export const DISCLAIMER_EMERGENCY_TEXT = 'W sytuacji zagrożenia życia lub bezpieczeństwa dzwoń pod 112.';
export const DISCLAIMER_TEXT = `Aplikacja ePapug ma charakter wyłącznie informacyjny i edukacyjny. Nie stanowi porady prawnej ani nie zastępuje adwokata, radcy prawnego, notariusza, komornika, doradcy podatkowego, rzecznika patentowego ani innego uprawnionego profesjonalisty. Nie tworzy relacji klient–prawnik ani nie obejmuje tajemnicy zawodowej. Informacje mogą nie odpowiadać Twojemu stanowi faktycznemu i mogą być nieaktualne. Przed podjęciem czynności prawnej, złożeniem pisma, wniesieniem środka zaskarżenia lub stawieniem się w sądzie skonsultuj się z prawnikiem. W sytuacji zagrożenia życia lub bezpieczeństwa dzwoń pod 112. Korzystasz z aplikacji na własną odpowiedzialność.`;

export const CONSENT_KEY = 'epapug.disclaimer.consent';
export const AUDIT_KEY = 'epapug.audit';
export const CASES_KEY = 'epapug.cases.v1';

export interface ConsentRecord {
  version: string;
  acceptedAt: string;
  textHash: string;
  text: string;
}

export async function sha256(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function getConsent(): ConsentRecord | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ConsentRecord;
    if (parsed.version !== DISCLAIMER_VERSION) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function recordConsent(): Promise<ConsentRecord> {
  const record: ConsentRecord = {
    version: DISCLAIMER_VERSION,
    acceptedAt: new Date().toISOString(),
    textHash: await sha256(DISCLAIMER_TEXT),
    text: DISCLAIMER_TEXT
  };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(record));
  } catch {
    // Tryb prywatny/blokada pamięci: zgoda obowiązuje do końca sesji, bez zapisu.
  }
  appendAudit('disclaimer_accept', { version: record.version, textHash: record.textHash });
  return record;
}

export function withdrawConsent(): void {
  localStorage.removeItem(CONSENT_KEY);
  appendAudit('disclaimer_withdraw', { version: DISCLAIMER_VERSION });
}

export interface AuditEntry {
  at: string;
  event: string;
  detail: Record<string, unknown>;
}

export function appendAudit(event: string, detail: Record<string, unknown> = {}): void {
  try {
    const raw = localStorage.getItem(AUDIT_KEY);
    const log: AuditEntry[] = raw ? JSON.parse(raw) : [];
    log.unshift({ at: new Date().toISOString(), event, detail });
    localStorage.setItem(AUDIT_KEY, JSON.stringify(log.slice(0, 200)));
  } catch {
    // Audyt lokalny nie może blokować podstawowej funkcji.
  }
}

export function getAudit(): AuditEntry[] {
  try {
    return JSON.parse(localStorage.getItem(AUDIT_KEY) ?? '[]') as AuditEntry[];
  } catch {
    return [];
  }
}

export function clearLocalData(): void {
  localStorage.removeItem(CONSENT_KEY);
  localStorage.removeItem(AUDIT_KEY);
  localStorage.removeItem(CASES_KEY);
  localStorage.removeItem('epapug.case.key');
}
