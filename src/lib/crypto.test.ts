import { describe, expect, it } from 'vitest';
import { decryptJson, encryptJson, isEncryptedBlob } from '../lib/crypto';

describe('szyfrowanie sejfu', () => {
  it('szyfruje i odszyfrowuje dane', async () => {
    const data = [{ title: 'Sprawa', note: 'Notatka z polskimi znakami: ąćęłńóśźż' }];
    const blob = await encryptJson('bardzo-tajne-haslo', data);
    expect(isEncryptedBlob(blob)).toBe(true);
    expect(blob.ciphertext).not.toContain('Sprawa');
    const out = await decryptJson<typeof data>('bardzo-tajne-haslo', blob);
    expect(out).toEqual(data);
  });

  it('odrzuca krótkie hasło', async () => {
    await expect(encryptJson('krotkie', {})).rejects.toThrow();
  });

  it('nie odszyfrowuje złym hasłem', async () => {
    const blob = await encryptJson('dobre-haslo-123', { a: 1 });
    await expect(decryptJson('zle-haslo-123', blob)).rejects.toBeTruthy();
  });

  it('używa losowego salt i IV', async () => {
    const a = await encryptJson('haslo-haslo-1', { x: 1 });
    const b = await encryptJson('haslo-haslo-1', { x: 1 });
    expect(a.salt).not.toBe(b.salt);
    expect(a.iv).not.toBe(b.iv);
  });
});
