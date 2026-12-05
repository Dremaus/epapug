import { readFileSync } from 'node:fs';
import { EpapugError, parseCdrCsv, type CdrRecord, type TelcoProvider } from '@contracts';

/**
 * Adapter dla legacy operatora bez API: CDR jako pliki CSV przez SFTP.
 * authorize/capture są no-op (operator nalicza sam); prawda przychodzi w CDR.
 * Idempotencja po cdrId. (hexagonal: adapter brzegowy portu TelcoProvider.)
 */
export class FileCdrProvider implements TelcoProvider {
  readonly name = 'file-cdr';
  private readonly seen = new Set<string>();

  constructor(private readonly aniAllowlist: ReadonlySet<string>) {}

  async verifyCall(input: { facilityId: string; ani: string; operatorCallId: string }) {
    if (!this.aniAllowlist.has(input.ani)) {
      return { allowed: false, reason: 'ANI_NOT_ALLOWED' as const };
    }
    return { allowed: true };
  }

  /** Wczytaj CDR z pliku CSV (symulacja pobrania z SFTP). */
  loadFromCsv(filePath: string): CdrRecord[] {
    return parseCdrCsv(readFileSync(filePath, 'utf8'));
  }

  async ingestCdr(records: CdrRecord[]) {
    let accepted = 0;
    let duplicates = 0;
    for (const r of records) {
      if (!r.cdrId) throw new EpapugError('INVALID_INPUT', 'CDR bez cdrId.');
      if (this.seen.has(r.cdrId)) duplicates += 1;
      else {
        this.seen.add(r.cdrId);
        accepted += 1;
      }
    }
    return { accepted, duplicates };
  }

  async health() {
    return { status: 'ok' as const };
  }
}
