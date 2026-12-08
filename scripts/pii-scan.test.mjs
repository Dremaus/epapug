import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { isValidPesel, scanMatches, scanText, scanValue } from './lib/pii-scan.mjs';

const sha = (value) => `sha256:${createHash('sha256').update(String(value)).digest('hex')}`;

describe('skan danych osobowych', () => {
  it('rozpoznaje PESEL tylko z poprawną sumą kontrolną i datą', () => {
    expect(isValidPesel('44051401359')).toBe(true);
    expect(isValidPesel('44051401358')).toBe(false);
    expect(scanText('PESEL 44051401359')).toContain('pesel');
    expect(scanText('44051401358')).not.toContain('pesel');
  });

  it('rozpoznaje imię i nazwisko, ale pomija sędziego i instytucje', () => {
    expect(scanText('Jan Kowalski złożył wniosek')).toContain('imię_i_nazwisko');
    expect(scanText('Sędzia Jan Kowalski')).not.toContain('imię_i_nazwisko');
    expect(scanText('Sąd Rejonowy w Warszawie')).not.toContain('imię_i_nazwisko');
  });

  it('rozpoznaje adres, telefon i rachunek bankowy', () => {
    expect(scanText('ul. Marszałkowska 12, 00-001 Warszawa')).toContain('adres');
    expect(scanText('tel. 600 123 456')).toContain('telefon');
    expect(scanText('PL61 1090 1014 0000 0712 1981 2874')).toContain('rachunek_bankowy');
    expect(scanText('61109010140000071219812874')).toContain('rachunek_bankowy');
  });

  it('nie zwraca dopasowanego tekstu, tylko typy', () => {
    expect(scanValue('Jan Kowalski, ul. Testowa 1, 00-001 Warszawa')).toEqual(
      expect.arrayContaining(['imię_i_nazwisko', 'adres'])
    );
  });
});

describe('rejestr SAOS bez danych osobowych poza allowlistą', () => {
  const data = JSON.parse(readFileSync('docs/CHILDREN_SOURCES.json', 'utf8'));
  const allowlist = JSON.parse(readFileSync('docs/CHILDREN_PII_ALLOWLIST.json', 'utf8'));
  const fields = ['id', 'type', 'publisher', 'caseNumber', 'documentDate', 'accessedAt', 'url', 'apiUrl', 'quote', 'note', 'termLabel'];
  const allowedKeys = new Set(allowlist.entries.map((e) => `${e.id}|${e.field}|${e.type}|${e.matchSha256}`));
  const allowedHashes = new Set(allowlist.entries.map((e) => `${e.type}|${e.matchSha256}`));

  it('każde trafienie w JSON jest albo w allowliście, albo go nie ma', () => {
    const unallowed = [];
    for (const [index, record] of data.records.entries()) {
      for (const field of fields) {
        for (const match of scanMatches(record[field])) {
          const key = `${record.id}|${field}|${match.type}|${sha(match.value)}`;
          if (!allowedKeys.has(key)) unallowed.push(`${index + 1}:${record.id}:${field}:${match.type}`);
        }
      }
    }
    expect(unallowed, unallowed.join(', ')).toEqual([]);
  });

  it('wygenerowana tabela Markdown nie zawiera trafień poza allowlistą', () => {
    const lines = readFileSync('docs/CHILDREN_SOURCES.md', 'utf8').split(/\r?\n/);
    const unallowed = [];
    for (const [i, line] of lines.entries()) {
      if (!line.startsWith('|') || /^\|\s*-+/.test(line)) continue;
      const cells = line.split('|').slice(1, -1);
      for (const [cellIndex, cell] of cells.entries()) {
        if (cellIndex === 5) continue;
        for (const match of scanMatches(cell)) {
          if (!allowedHashes.has(`${match.type}|${sha(match.value)}`)) unallowed.push(`${i + 1}:${match.type}`);
        }
      }
    }
    expect(unallowed, unallowed.join(', ')).toEqual([]);
  });

  it('rekord z klasą b ma znacznik redakcji i hash wersji zredagowanej', () => {
    const record = data.records.find((r) => r.id === 'saos-357629');
    expect(record?.redacted).toBe(true);
    expect(record?.redactedTypes).toContain('imię_i_nazwisko');
    expect(record?.quote).toContain('[osoba]');
    expect(record?.quoteSha256).toBe(sha(record?.quote));
  });
});
