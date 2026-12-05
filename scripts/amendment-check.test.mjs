import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { TEMPLATES } from '../src/data/templates';
import { GUIDES } from '../src/data/guides';

const file = path.resolve(process.cwd(), 'docs', 'AMENDMENT_CHECK.json');
const report = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : null;

describe.runIf(report)('raport nowelizacji (docs/AMENDMENT_CHECK.json)', () => {
  it('każde trafienie ma dosłowne polecenie zmiany zawierające ten artykuł', () => {
    for (const h of report.hits) {
      expect(h.instruction, `${h.act} ${h.article} ${h.amendment}`).toBeTruthy();
      const base = String(h.article).match(/^\d+[a-z]*/)[0];
      expect(h.instruction, `${h.act} ${h.article}`).toMatch(new RegExp(`art\\.\\s*${base.replace(/^(\d+)/, '$1')}`));
    }
  });

  it('trafienia wskazują istniejące wzory i procedury', () => {
    const ids = new Set([...TEMPLATES.map((t) => `wzór:${t.id}`), ...GUIDES.map((g) => `procedura:${g.id}`)]);
    for (const h of report.hits) for (const who of h.citedBy) expect(ids.has(who), who).toBe(true);
  });

  it('liczby w podsumowaniu zgadzają się z listami', () => {
    expect(report.summary.hits).toBe(report.hits.length);
    expect(report.summary.hitsInForce).toBe(report.hits.filter((h) => h.inForce).length);
    expect(report.summary.amendments).toBe(report.acts.reduce((n, a) => n + a.amendments.length, 0));
  });

  it('raport jest tylko raportem: nie zawiera zmian korpusu', () => {
    expect(report.note).toMatch(/NIE zostały zmienione/);
  });
});
