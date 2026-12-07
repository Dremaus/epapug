// @vitest-environment node
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { findBrokenLinks } from './audit-doc-links.mjs';

const dirs = [];

function fixture(files) {
  const root = mkdtempSync(path.join(os.tmpdir(), 'epapug-links-'));
  dirs.push(root);
  for (const [name, content] of Object.entries(files)) {
    const full = path.join(root, name);
    mkdirSync(path.dirname(full), { recursive: true });
    writeFileSync(full, content, 'utf8');
  }
  return root;
}

afterEach(() => {
  while (dirs.length) rmSync(dirs.pop(), { recursive: true, force: true });
});

describe('audyt linków w dokumentacji', () => {
  it('zgłasza brakujący plik i pomija linki zewnętrzne oraz kotwice', () => {
    const root = fixture({
      'docs/a.md': [
        '[dobry](b.md)',
        '[zły](brak.md)',
        '[zewnętrzny](https://example.com)',
        '[kotwica](#sekcja)'
      ].join('\n'),
      'docs/b.md': '# B'
    });

    const broken = findBrokenLinks(root, ['docs/a.md']);
    expect(broken.map((item) => item.target)).toEqual(['brak.md']);
    expect(broken[0].line).toBe(2);
  });

  it('obsługuje linki zakodowane i ścieżki od katalogu głównego', () => {
    const root = fixture({
      'docs/a.md': '[spacja](b%20c.md)\n[główny](/docs/b%20c.md)',
      'docs/b c.md': '# B'
    });

    expect(findBrokenLinks(root, ['docs/a.md'])).toEqual([]);
  });

  it('zgłasza link do nieistniejącego pliku z katalogu głównego', () => {
    const root = fixture({ 'docs/a.md': '[brak](/docs/nie-ma.md)' });
    const broken = findBrokenLinks(root, ['docs/a.md']);
    expect(broken).toHaveLength(1);
    expect(broken[0].target).toBe('/docs/nie-ma.md');
  });

  it('zgłasza brakujący plik dokumentu zamiast się wywracać', () => {
    const root = fixture({});
    const broken = findBrokenLinks(root, ['docs/nie-ma.md']);
    expect(broken).toEqual([{ file: 'docs/nie-ma.md', line: 0, target: '<missing file>' }]);
  });

  it('obsługuje tytuł linku i pomija bloki kodu', () => {
    const root = fixture({
      'docs/a.md': '[dobry](b.md "Tytuł")\n\n```md\n[przykład](brak.md)\n```\n',
      'docs/b.md': '# B'
    });
    expect(findBrokenLinks(root, ['docs/a.md'])).toEqual([]);
  });

  it('obsługuje link w nawiasach kątowych z tytułem', () => {
    const root = fixture({
      'docs/a.md': '[dobry](<b.md> "Tytuł")',
      'docs/b.md': '# B'
    });
    expect(findBrokenLinks(root, ['docs/a.md'])).toEqual([]);
  });
});
