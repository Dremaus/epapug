import { beforeEach, describe, expect, it } from 'vitest';
import { getConsent, recordConsent, sha256, withdrawConsent, DISCLAIMER_TEXT, DISCLAIMER_VERSION } from '../lib/disclaimer';

describe('zgoda na zastrzeżenie', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('hashuje tekst zastrzeżenia', async () => {
    const h = await sha256(DISCLAIMER_TEXT);
    expect(h).toMatch(/^[a-f0-9]{64}$/);
  });

  it('zapisuje wersję, datę i hash', async () => {
    const record = await recordConsent();
    expect(record.version).toBe(DISCLAIMER_VERSION);
    expect(record.textHash).toHaveLength(64);
    expect(record.acceptedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    expect(getConsent()?.version).toBe(DISCLAIMER_VERSION);
  });

  it('wycofanie zgody usuwa zapis', async () => {
    await recordConsent();
    withdrawConsent();
    expect(getConsent()).toBeNull();
  });

  it('stara wersja zgody nie jest uznawana', async () => {
    await recordConsent();
    const raw = JSON.parse(localStorage.getItem('epapug.disclaimer.consent')!);
    raw.version = '0.9';
    localStorage.setItem('epapug.disclaimer.consent', JSON.stringify(raw));
    expect(getConsent()).toBeNull();
  });
});
