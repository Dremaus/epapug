import type { Guide, LetterTemplate } from './types';
import { expandTokens, normalize, tokenize } from './search';

export interface ContentHit<T> {
  item: T;
  score: number;
  snippet: string;
}

function snippet(text: string, terms: string[]): string {
  const lower = normalize(text);
  let idx = -1;
  for (const term of terms) {
    const i = lower.indexOf(term);
    if (i >= 0 && (idx < 0 || i < idx)) idx = i;
  }
  if (idx < 0) return text.slice(0, 220) + (text.length > 220 ? '…' : '');
  const start = Math.max(0, idx - 80);
  const end = Math.min(text.length, idx + 180);
  return `${start > 0 ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`;
}

function matches(text: string, query: string, tokens: string[]): { score: number; terms: string[] } {
  const hay = normalize(text);
  const q = normalize(query);
  let score = 0;
  const terms: string[] = [];
  if (q.length >= 4 && hay.includes(q)) {
    score += 12;
    terms.push(q);
  }
  let matched = 0;
  for (const token of tokens) {
    if (hay.includes(token)) {
      matched++;
      score += token.length >= 6 ? 2.2 : 1.4;
      terms.push(token);
    }
  }
  if (tokens.length) score += (matched / tokens.length) * 6;
  return { score, terms };
}

export function searchGuides(guides: Guide[], query: string, limit = 12): ContentHit<Guide>[] {
  const tokens = expandTokens(tokenize(query));
  if (!query.trim()) return [];
  const hits: ContentHit<Guide>[] = [];
  for (const guide of guides) {
    const title = matches(`${guide.title} ${guide.problem} ${guide.domain} ${guide.audience}`, query, tokens);
    const body = matches(
      `${guide.authority} ${guide.deadline} ${guide.form} ${guide.appeal} ${guide.risks.join(' ')} ${guide.steps
        .map((s) => `${s.title} ${s.detail}`)
        .join(' ')} ${guide.citations.map((c) => `${c.actShort} ${c.article}`).join(' ')}`,
      query,
      tokens
    );
    const score = title.score * 1.4 + body.score + (guide.domain === normalize(query) ? 4 : 0);
    if (score >= 3.2) {
      hits.push({ item: guide, score, snippet: snippet(`${guide.problem} ${body.terms.length ? '' : guide.authority}`, [...title.terms, ...body.terms]) });
    }
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}

export function searchTemplates(templates: LetterTemplate[], query: string, limit = 12): ContentHit<LetterTemplate>[] {
  const tokens = expandTokens(tokenize(query));
  if (!query.trim()) return [];
  const hits: ContentHit<LetterTemplate>[] = [];
  for (const template of templates) {
    const title = matches(`${template.title} ${template.description} ${template.category}`, query, tokens);
    const body = matches(
      `${template.authority} ${template.deadline} ${template.attachments.join(' ')} ${template.checklist.join(' ')} ${template.legalBasis
        .map((c) => `${c.actShort} ${c.article}`)
        .join(' ')}`,
      query,
      tokens
    );
    const score = title.score * 1.5 + body.score + (template.category.toLowerCase() === normalize(query) ? 5 : 0);
    if (score >= 3.5) {
      hits.push({
        item: template,
        score,
        snippet: snippet(`${template.description} ${template.authority}`, [...title.terms, ...body.terms])
      });
    }
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}
