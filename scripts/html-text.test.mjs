import { describe, expect, it } from 'vitest';
import { decodeEntities, stripTags } from './lib/html-text.mjs';

describe('html-text', () => {
  it('dekoduje encje jednoprzebiegowo', () => {
    expect(decodeEntities('&amp;lt;')).toBe('&lt;');
    expect(decodeEntities('&oacute;')).toBe('ó');
    expect(decodeEntities('&Oacute;')).toBe('Ó');
    expect(decodeEntities('&#65;&#x42;')).toBe('AB');
  });

  it('nie rzuca na nieprawidłowej encji numerycznej', () => {
    expect(decodeEntities('&#999999999;')).toBe('&#999999999;');
    expect(decodeEntities('&#0;')).toBe('&#0;');
  });

  it('nie traktuje encji jako tagu przed dekodowaniem', () => {
    expect(stripTags('&lt;script&gt;')).toBe('&lt;script&gt;');
    expect(decodeEntities(stripTags('&lt;script&gt;'))).toBe('<script>');
  });

  it('usuwa tagi, ale zachowuje tekst i obsługuje > w atrybucie', () => {
    const norm = (value) => value.replace(/\s+/g, ' ').trim();
    expect(norm(stripTags('<p>Ala <b>ma</b> kota</p>'))).toBe('Ala ma kota');
    expect(norm(stripTags('<a title="1 > 0">x</a>'))).toBe('x');
  });

  it('usuwa komentarz i nie ucina tekstu przy niedomkniętym komentarzu', () => {
    expect(stripTags('a<!-- ukryte -->b')).toBe('ab');
    expect(stripTags('a<!-- bez końca')).toBe('a<!-- bez końca');
  });

  it('nie gubi ogona przy samotnym <', () => {
    expect(stripTags('a < b')).toBe('a < b');
    expect(stripTags('a <')).toBe('a <');
  });

  it('usuwa zagnieżdżone tagi', () => {
    expect(stripTags('<div><span>x</span></div>').replace(/\s+/g, ' ').trim()).toBe('x');
  });
});
