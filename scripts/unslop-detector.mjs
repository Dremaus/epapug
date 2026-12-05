#!/usr/bin/env node
/**
 * Detektor „AI slop” dla src, public i index.html.
 * Szuka marketingu, emoji, fioletowych gradientów, obietnic prawnych i placeholderów.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const ROOTS = ['src', 'public', 'index.html'];

const PATTERNS = [
  { id: 'emoji', re: /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u, message: 'emoji w interfejsie' },
  { id: 'purple', re: /#(8b5cf6|a855f7|7c3aed|9333ea|c084fc)\b/i, message: 'fioletowy kolor AI' },
  { id: 'gradient', re: /linear-gradient\([^)]*(purple|violet|#8b5cf6|#a855f7)/i, message: 'fioletowy gradient' },
  { id: 'ai-powered', re: /\bAI[- ]powered\b|\bpowered by AI\b|\bsztuczna inteligencja\b/i, message: 'marketing AI' },
  { id: 'magic', re: /\bmagic\b|\bmagicz\w*/i, message: '„magia” zamiast źródła' },
  { id: 'seamless', re: /\bseamless\b|\bbezszwow\w*/i, message: 'puste słowo marketingowe' },
  { id: 'revolutionary', re: /\brevolutionary\b|\brewolucyjn\w*/i, message: 'hype' },
  { id: 'supercharge', re: /\bsupercharge\b|\bunleash\b|\bgame[- ]changer\b/i, message: 'hype' },
  { id: 'guarantee', re: /\bgwarantujemy\b|\b100%\s*skuteczne\b|\bna pewno wygrasz\b|\bsąd przyzna\b/i, message: 'obietnica lub prognoza' },
  { id: 'you-have-right', re: /\bmasz prawo\b/i, message: 'porada zamiast cytatu' },
  { id: 'best-firm', re: /\bnajlepsza kancelaria\b|\bzaufany partner\b|\bkompleksowe rozwiązania\b/i, message: 'marketing kancelaryjny' },
  { id: 'corporate-speak', re: /\bw dzisiejszych czasach\b|\bwarto zauważyć\b|\bpodsumowując\b|\binnowacyjn\w*/i, message: 'fraza sprawozdawcza' },
  { id: 'lorem', re: /\bLorem ipsum\b|\bJohn Doe\b|\bJane Doe\b/i, message: 'placeholder' },
  { id: 'todo', re: /\bTODO\b|\bTBD\b|\bFIXME\b/, message: 'niedokończona treść' }
];

function walk(p) {
  const out = [];
  const st = statSync(p);
  if (st.isDirectory()) {
    for (const name of readdirSync(p)) {
      // corpus, open-commentary i licenses to treść trzecia (Dz.U. / Apache-2.0),
      // nie copy interfejsu. Nie przepisujemy jej pod własny detektor stylu.
      if (name === 'corpus' || name === 'open-commentary' || name === 'licenses' || name === 'node_modules') continue;
      out.push(...walk(path.join(p, name)));
    }
  } else if (/\.(tsx?|jsx?|css|html|json|webmanifest|svg)$/.test(p)) {
    out.push(p);
  }
  return out;
}

const findings = [];
for (const root of ROOTS) {
  const abs = path.join(ROOT, root);
  if (!existsSync(abs)) continue;
  for (const file of walk(abs)) {
    // Rejestr źródeł zawiera tytuły i cytaty publikacji, nie copy interfejsu.
    if (path.basename(file) === 'sources.json') continue;
    const text = readFileSync(file, 'utf8');
    const lines = text.split('\n');
    for (const pat of PATTERNS) {
      lines.forEach((line, idx) => {
        if (pat.re.test(line)) {
          findings.push({ file: path.relative(ROOT, file), line: idx + 1, id: pat.id, message: pat.message, text: line.trim().slice(0, 160) });
        }
      });
    }
  }
}

if (findings.length) {
  console.error(`Unslop: ${findings.length} findings`);
  for (const f of findings) console.error(`${f.file}:${f.line} [${f.id}] ${f.message} — ${f.text}`);
  process.exit(1);
}

console.log('Unslop: 0 findings w src, public i index.html.');
