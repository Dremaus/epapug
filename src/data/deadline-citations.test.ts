import { describe, expect, it } from 'vitest';
import { GUIDES } from './guides';
import { TEMPLATES } from './templates';

/** Teksty z terminami, które czyta użytkownik: przewodniki i wzory. */
const TEXTS = [
  ...GUIDES.map((g) => ({
    id: g.id,
    texts: [g.deadline, g.appeal, g.fee, ...g.risks, ...g.steps.map((s) => s.detail)]
  })),
  ...TEMPLATES.map((t) => ({ id: t.id, texts: [t.deadline, t.description, ...t.checklist] }))
];

describe('terminy i ich podstawa prawna', () => {
  it('odwołanie od wypowiedzenia umowy o pracę: 21 dni z art. 264 KP', () => {
    const guide = GUIDES.find((g) => g.id === 'rozwiazanie-umowy-o-prace');
    const text = JSON.stringify(guide);
    expect(text).not.toMatch(/\b7 dni/);
    expect(guide?.appeal).toContain('21 dni');
    expect(guide?.citations.some((c) => c.actSlug === 'kp' && c.article === '264')).toBe(true);
  });

  it('14 dni na odwołanie od decyzji ma podstawę w art. 129 KPA, nie w art. 127', () => {
    const near = /KPA art\. 127\b.{0,20}14 dni|14 dni od doręczenia decyzji \(art\. 127\b/;
    const wrong = TEXTS.filter(({ texts }) => texts.some((text) => near.test(text))).map(({ id }) => id);
    expect(wrong).toEqual([]);
  });
});
