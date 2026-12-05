#!/usr/bin/env node
/**
 * npm run graph — generuje docs/GRAPH.json, docs/GRAPH.md i public/graph/related.json.
 * Gdy hash wejścia (dane i źródło parsera) się nie zmienił, bierze graf z pliku (--force przelicza).
 * Nie zmienia public/corpus ani public/sources.json.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';
import { buildGraph, inputHash, relatedByAct } from './lib/graph-core.mjs';
import { loadInput } from './lib/graph-input.mjs';
import { renderDiagram } from './lib/graph-diagram.mjs';
import { renderMarkdown } from './lib/graph-report.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const server = await createServer({ root: ROOT, logLevel: 'error', server: { middlewareMode: true, hmr: false }, appType: 'custom' });
const { TEMPLATES } = await server.ssrLoadModule('/src/data/templates.ts');
const { GUIDES } = await server.ssrLoadModule('/src/data/guides.ts');
await server.close();

const input = loadInput(TEMPLATES, GUIDES);
const out = path.join(ROOT, 'docs', 'GRAPH.json');
const cached = existsSync(out) && !process.argv.includes('--force') ? JSON.parse(readFileSync(out, 'utf8')) : null;
const hit = cached?.meta?.inputHash === inputHash(input);
const graph = hit ? cached : buildGraph(input);
if (hit) console.log('GRAPH: wejście bez zmian, graf z pliku (--force przelicza mimo to)');

// Jedna krawędź w wierszu: czytelny diff w git.
const rows = (list) => `[\n${list.map((x) => JSON.stringify(x)).join(',\n')}\n]`;
const { meta, nodes, edges, unresolved, gaps, pairs, excluded } = graph;
writeFileSync(out, `{\n"meta":${JSON.stringify(meta)},\n"gaps":${JSON.stringify(gaps)},\n"pairs":${JSON.stringify(pairs)},\n"excluded":${JSON.stringify(excluded)},\n"nodes":${rows(nodes)},\n"edges":${rows(edges)},\n"unresolved":${rows(unresolved)}\n}\n`, 'utf8');
writeFileSync(path.join(ROOT, 'docs', 'GRAPH.md'), renderMarkdown(graph), 'utf8');
mkdirSync(path.join(ROOT, 'docs', 'graph'), { recursive: true });
writeFileSync(path.join(ROOT, 'docs', 'graph', 'hierarchy.html'), renderDiagram(graph), 'utf8');
mkdirSync(path.join(ROOT, 'public', 'graph'), { recursive: true });
writeFileSync(path.join(ROOT, 'public', 'graph', 'related.json'), `${JSON.stringify(relatedByAct(graph))}\n`, 'utf8');

const count = (key) => edges.reduce((acc, e) => ({ ...acc, [e[key]]: (acc[e[key]] ?? 0) + 1 }), {});
console.log(`GRAPH: ${nodes.length} węzłów, ${edges.length} krawędzi, nierozstrzygnięte ${unresolved.length}, przypisy pominięte ${excluded.footnotes}`);
console.log(count('type'));
console.log(meta.hash);
