import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { decryptJson, type EncryptedBlob } from './crypto';

/**
 * Fixture wygenerowany na `master` przed migracją do TypeScript 7.
 * Zawiera wyłącznie dane testowe (bez danych osobowych) i ciphertext.
 * Nie regenerować bez nowej wersji formatu — to dowód zgodności wstecznej.
 */
const FIXTURE_PATH = path.join(process.cwd(), 'src/lib/__fixtures__/encrypted-blob.v1.json');
const RAW = readFileSync(FIXTURE_PATH, 'utf8');
const fixture = JSON.parse(RAW) as EncryptedBlob;
const FIXTURE_SHA256 = '9bf006f63bfa7d6b5d1ed84368b605ede69b3d39d83ab95842de23aeb4689def';
const PASSWORD = 'test-migracja-ts7';
const EXPECTED = { test: 'migracja-ts7', liczba: 7, tablica: [1, 2, 3] };

describe('zgodność wsteczna sejfu po migracji TS 7', () => {
  it('nie został zregenerowany', () => {
    expect(createHash('sha256').update(RAW).digest('hex')).toBe(FIXTURE_SHA256);
  });

  it('ma parametry formatu v1', () => {
    expect(fixture.v).toBe(1);
    expect(fixture.kdf).toBe('PBKDF2-SHA256');
    expect(fixture.iterations).toBe(250_000);
    expect(Buffer.from(fixture.salt, 'base64')).toHaveLength(16);
    expect(Buffer.from(fixture.iv, 'base64')).toHaveLength(12);
  });

  it('odszyfrowuje zamrożony blob sprzed migracji', async () => {
    await expect(decryptJson(PASSWORD, fixture)).resolves.toEqual(EXPECTED);
  }, 15_000);

  it('odrzuca złe hasło i uszkodzony ciphertext', async () => {
    await expect(decryptJson('zle-haslo-ts7', fixture)).rejects.toBeTruthy();
    const broken = { ...fixture, ciphertext: fixture.ciphertext.slice(0, -8) + 'AAAAAAAA' };
    await expect(decryptJson(PASSWORD, broken)).rejects.toBeTruthy();
  }, 15_000);
});
