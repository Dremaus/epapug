import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import {
  DISCLAIMER_CONSENT_TEXT,
  DISCLAIMER_EMERGENCY_TEXT,
  DISCLAIMER_HINT_TEXT,
  DISCLAIMER_TEXT,
  DISCLAIMER_TITLE,
  DISCLAIMER_VERSION,
} from './disclaimer';

const html = readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
const block = /<!-- boot-disclaimer:start -->([\s\S]*?)<!-- boot-disclaimer:end -->/.exec(html)?.[1] ?? '';

function plain(value: string): string {
  return value
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Statyczny disclaimer w index.html musi być słowo w słowo taki sam jak komponent React. */
describe('Statyczny disclaimer przed JS', () => {
  it('istnieje w #root i ma dokładnie ten sam tekst prawny', () => {
    expect(block).not.toBe('');
    const body = /<div class="disclaimer-text" id="disclaimer-body">([\s\S]*?)<\/div>/.exec(block)?.[1] ?? '';
    expect(plain(body)).toBe(DISCLAIMER_TEXT);
  });

  it('pozostałe teksty są zgodne z komponentem', () => {
    const text = plain(block);
    expect(text).toContain(DISCLAIMER_TITLE);
    expect(text).toContain(`Zanim zaczniesz — wersja ${DISCLAIMER_VERSION}`);
    expect(text).toContain(DISCLAIMER_CONSENT_TEXT);
    expect(text).toContain(DISCLAIMER_HINT_TEXT);
    expect(text).toContain(DISCLAIMER_EMERGENCY_TEXT);
    expect(text).not.toContain('undefined');
  });

  it('jest ukrywany po zgodzie, żeby nie dublował modala Reacta', () => {
    const css = readFileSync(path.resolve(process.cwd(), 'src/styles.css'), 'utf8');
    expect(css).toContain('html[data-consent="1"] #boot-disclaimer');
    const boot = readFileSync(path.resolve(process.cwd(), 'public/theme-boot.js'), 'utf8');
    expect(boot).toContain("setAttribute('data-consent', '1')");
  });
});
