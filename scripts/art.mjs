// Pomocnicze: wypisz treść artykułów z korpusu. Użycie: node scripts/art.mjs kc 415 442_1 ...
import { readFileSync } from 'node:fs';
const [slug, ...nums] = process.argv.slice(2);
const act = JSON.parse(readFileSync(`public/corpus/acts/${slug}.json`, 'utf8'));
const max = Number(process.env.MAX ?? 900);
for (const n of nums) {
  const a = act.articles.find((x) => x.number === n);
  console.log(`--- ${slug} art. ${n}: ${a ? a.text.slice(0, max).replace(/\s+/g, ' ') : 'BRAK'}`);
}
