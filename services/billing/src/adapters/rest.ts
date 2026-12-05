import { createHmac, timingSafeEqual } from 'node:crypto';
import { EpapugError, type CdrRecord, type TelcoProvider } from '@contracts';

/**
 * Adapter REST dla nowoczesnego operatora: webhooki z HMAC-SHA256,
 * ochrona przed replay (nonce + okno czasowe). (security: ZK-T1, ZK-T3, ZK-T4.)
 */
export class RestProvider implements TelcoProvider {
  readonly name = 'rest';
  private readonly seenCdr = new Set<string>();
  private readonly usedNonces = new Set<string>();

  constructor(
    private readonly secret: string,
    private readonly aniAllowlist: ReadonlySet<string>,
    private readonly nowMs: () => number = () => Date.now(),
    private readonly windowMs = 5 * 60 * 1000,
  ) {}

  private sign(body: string, nonce: string, tsMs: number): string {
    return createHmac('sha256', this.secret).update(`${tsMs}.${nonce}.${body}`).digest('hex');
  }

  /** Weryfikacja podpisu i replay. Rzuca EpapugError przy naruszeniu (fail-closed). */
  verifySignature(body: string, headers: { signature: string; nonce: string; tsMs: number }): void {
    if (Math.abs(this.nowMs() - headers.tsMs) > this.windowMs) {
      throw new EpapugError('REPLAY_DETECTED', 'Żądanie poza oknem czasowym.');
    }
    if (this.usedNonces.has(headers.nonce)) {
      throw new EpapugError('REPLAY_DETECTED', 'Nonce już użyty.');
    }
    const expected = this.sign(body, headers.nonce, headers.tsMs);
    const a = Buffer.from(expected, 'hex');
    const b = Buffer.from(headers.signature, 'hex');
    if (a.length !== b.length || !timingSafeEqual(a, b)) {
      throw new EpapugError('UNAUTHENTICATED', 'Błędny podpis HMAC.');
    }
    this.usedNonces.add(headers.nonce);
  }

  async verifyCall(input: { facilityId: string; ani: string; operatorCallId: string }) {
    if (!this.aniAllowlist.has(input.ani)) return { allowed: false, reason: 'ANI_NOT_ALLOWED' as const };
    return { allowed: true };
  }

  /** Ingest przez webhook: najpierw weryfikacja podpisu, potem parsowanie. */
  ingestWebhook(body: string, headers: { signature: string; nonce: string; tsMs: number }) {
    this.verifySignature(body, headers);
    const parsed = JSON.parse(body) as { records: CdrRecord[] };
    return this.ingestCdr(parsed.records);
  }

  async ingestCdr(records: CdrRecord[]) {
    let accepted = 0;
    let duplicates = 0;
    for (const r of records) {
      if (this.seenCdr.has(r.cdrId)) duplicates += 1;
      else {
        this.seenCdr.add(r.cdrId);
        accepted += 1;
      }
    }
    return { accepted, duplicates };
  }

  async health() {
    return { status: 'ok' as const };
  }

  /** Pomocniczo dla testów/klienta: policz nagłówki podpisu dla ciała. */
  signHeaders(body: string, nonce: string, tsMs: number) {
    return { signature: this.sign(body, nonce, tsMs), nonce, tsMs };
  }
}
