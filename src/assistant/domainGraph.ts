import rawGraph from '../../assistant/graph.json';

/**
 * Nawigator po grafie zbiorów ePapug.
 *
 * Graf opisuje wyłącznie kolekcje, reguły i pojęcia redakcyjne. Nie zawiera
 * treści aktów ani danych osobowych. Ten moduł nie wywołuje modelu i nie jest
 * podłączony do interfejsu użytkownika — to fundament pod przyszłe narzędzie
 * autora (ADR 0002: brak LLM w ustalaniu przepisów i brak AI widocznego dla
 * użytkownika).
 */

export type NodeKind = 'collection' | 'rule' | 'concept';

export interface GraphNode {
  id: string;
  kind: NodeKind;
  label: string;
  description: string;
  use: string[];
  cite?: string;
}

export interface GraphEdge {
  from: string;
  to: string;
}

export interface GraphTask {
  id: string;
  label: string;
  entry: string[];
  depth: number;
  max_nodes: number;
}

export interface DomainGraph {
  version: 1;
  nodes: GraphNode[];
  edges: GraphEdge[];
  tasks: GraphTask[];
}

export interface CollectedSlice {
  nodes: GraphNode[];
  edges: GraphEdge[];
  /** Limit węzłów został osiągnięty, więc wycinek jest niepełny. */
  truncated: boolean;
}

export interface GraphSlice extends CollectedSlice {
  task: GraphTask;
}

const NODE_PREFIX: Record<NodeKind, string> = {
  collection: 'collection:',
  rule: 'rule:',
  concept: 'concept:'
};

const FORBIDDEN_NODE_KEYS = new Set(['text', 'content', 'body', 'articles', 'documents', 'personalData', 'daneOsobowe']);
const MAX_DESCRIPTION_LENGTH = 500;
const MAX_USE_LENGTH = 300;
const MAX_CITE_LENGTH = 240;
const MAX_DEPTH = 4;

function fail(message: string): never {
  throw new Error(`assistant/graph.json: ${message}`);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readString(record: Record<string, unknown>, key: string, where: string): string {
  const value = record[key];
  if (typeof value !== 'string' || !value.trim()) fail(`${where}: pole „${key}” musi być niepustym tekstem`);
  return value.trim();
}

function parseNode(value: unknown, index: number): GraphNode {
  const where = `nodes[${index}]`;
  if (!isRecord(value)) fail(`${where} musi być obiektem`);
  for (const key of Object.keys(value)) {
    if (FORBIDDEN_NODE_KEYS.has(key)) fail(`${where}: pole „${key}” jest zabronione (treść aktu lub dane osobowe)`);
  }

  const id = readString(value, 'id', where);
  const kind = value.kind;
  if (kind !== 'collection' && kind !== 'rule' && kind !== 'concept') {
    fail(`${where}: kind musi być collection, rule albo concept`);
  }
  if (!id.startsWith(NODE_PREFIX[kind])) {
    fail(`${where}: id „${id}” musi zaczynać się od „${NODE_PREFIX[kind]}”`);
  }

  const label = readString(value, 'label', where);
  const description = readString(value, 'description', where);
  if (description.length > MAX_DESCRIPTION_LENGTH) {
    fail(`${where}: description przekracza ${MAX_DESCRIPTION_LENGTH} znaków`);
  }

  if (!Array.isArray(value.use) || value.use.length === 0) {
    fail(`${where}: use musi być niepustą tablicą sposobów użycia`);
  }
  const use = value.use.map((item, itemIndex) => {
    if (typeof item !== 'string' || !item.trim()) fail(`${where}.use[${itemIndex}] musi być niepustym tekstem`);
    const trimmed = item.trim();
    if (trimmed.length > MAX_USE_LENGTH) fail(`${where}.use[${itemIndex}] przekracza ${MAX_USE_LENGTH} znaków`);
    return trimmed;
  });

  const node: GraphNode = { id, kind, label, description, use };
  if (value.cite !== undefined) {
    const cite = readString(value, 'cite', where);
    if (cite.length > MAX_CITE_LENGTH) fail(`${where}: cite przekracza ${MAX_CITE_LENGTH} znaków`);
    node.cite = cite;
  }
  return node;
}

function parseEdge(value: unknown, index: number, ids: Set<string>): GraphEdge {
  const where = `edges[${index}]`;
  if (!isRecord(value)) fail(`${where} musi być obiektem`);
  const from = readString(value, 'from', where);
  const to = readString(value, 'to', where);
  if (from === to) fail(`${where}: krawędź nie może łączyć węzła z samym sobą`);
  if (!ids.has(from)) fail(`${where}: nieznany węzeł źródłowy „${from}”`);
  if (!ids.has(to)) fail(`${where}: nieznany węzeł docelowy „${to}”`);
  return { from, to };
}

function parseTask(value: unknown, index: number, ids: Set<string>): GraphTask {
  const where = `tasks[${index}]`;
  if (!isRecord(value)) fail(`${where} musi być obiektem`);
  const id = readString(value, 'id', where);
  const label = readString(value, 'label', where);

  if (!Array.isArray(value.entry) || value.entry.length === 0) {
    fail(`${where}: entry musi być niepustą tablicą identyfikatorów węzłów`);
  }
  const entry = value.entry.map((item, entryIndex) => {
    if (typeof item !== 'string' || !ids.has(item)) {
      fail(`${where}.entry[${entryIndex}] wskazuje nieznany węzeł`);
    }
    return item;
  });

  const depth = value.depth;
  if (!Number.isInteger(depth) || (depth as number) < 1 || (depth as number) > MAX_DEPTH) {
    fail(`${where}: depth musi być liczbą całkowitą od 1 do ${MAX_DEPTH}`);
  }
  const maxNodes = value.max_nodes;
  if (!Number.isInteger(maxNodes) || (maxNodes as number) < 1) {
    fail(`${where}: max_nodes musi być dodatnią liczbą całkowitą`);
  }
  if (entry.length > (maxNodes as number)) {
    fail(`${where}: entry nie mieści się w max_nodes`);
  }

  return { id, label, entry, depth: depth as number, max_nodes: maxNodes as number };
}

/** Waliduje surowy graf i zwraca jego typowany odpowiednik. Rzuca przy pierwszym błędzie. */
export function validateGraph(input: unknown): DomainGraph {
  if (!isRecord(input)) fail('korzeń musi być obiektem');
  if (input.version !== 1) fail('version musi wynosić 1');

  if (!Array.isArray(input.nodes) || input.nodes.length === 0) fail('nodes musi być niepustą tablicą');
  const nodes = input.nodes.map(parseNode);
  const ids = new Set<string>();
  for (const node of nodes) {
    if (ids.has(node.id)) fail(`duplikat węzła „${node.id}”`);
    ids.add(node.id);
  }

  if (!Array.isArray(input.edges)) fail('edges musi być tablicą');
  const edges: GraphEdge[] = [];
  const seenEdges = new Set<string>();
  input.edges.forEach((edge, index) => {
    const parsed = parseEdge(edge, index, ids);
    const key = `${parsed.from}->${parsed.to}`;
    if (seenEdges.has(key)) fail(`duplikat krawędzi „${key}”`);
    seenEdges.add(key);
    edges.push(parsed);
  });

  if (!Array.isArray(input.tasks) || input.tasks.length === 0) fail('tasks musi być niepustą tablicą');
  const tasks = input.tasks.map((task, index) => parseTask(task, index, ids));
  const taskIds = new Set<string>();
  for (const task of tasks) {
    if (taskIds.has(task.id)) fail(`duplikat zadania „${task.id}”`);
    taskIds.add(task.id);
  }

  return { version: 1, nodes, edges, tasks };
}

/**
 * BFS po krawędziach skierowanych. Kolejność jest deterministyczna: najpierw
 * entry, potem krawędzie w kolejności z pliku. Limit obejmuje także entry.
 */
export function collectSlice(
  graph: DomainGraph,
  entry: string[],
  depth: number,
  maxNodes: number
): CollectedSlice {
  if (!Number.isInteger(depth) || depth < 0) fail('depth musi być nieujemną liczbą całkowitą');
  if (!Number.isInteger(maxNodes) || maxNodes < 1) fail('maxNodes musi być dodatnią liczbą całkowitą');
  if (entry.length === 0) fail('entry nie może być puste');
  if (entry.length > maxNodes) fail('entry nie mieści się w limicie węzłów');

  const byId = new Map(graph.nodes.map((node) => [node.id, node]));
  for (const id of entry) {
    if (!byId.has(id)) fail(`nieznany węzeł wejściowy „${id}”`);
  }

  const adjacency = new Map<string, string[]>();
  for (const edge of graph.edges) {
    adjacency.set(edge.from, [...(adjacency.get(edge.from) ?? []), edge.to]);
  }

  const selected = new Set<string>(entry);
  const order = [...entry];
  const queue = entry.map((id) => ({ id, level: 0 }));
  let head = 0;
  let truncated = false;

  while (head < queue.length) {
    const current = queue[head++];
    if (current.level >= depth) continue;

    for (const next of adjacency.get(current.id) ?? []) {
      if (selected.has(next)) continue;
      if (selected.size >= maxNodes) {
        truncated = true;
        break;
      }
      selected.add(next);
      order.push(next);
      queue.push({ id: next, level: current.level + 1 });
    }
    if (truncated) break;
  }

  return {
    nodes: order.map((id) => byId.get(id) as GraphNode),
    edges: graph.edges.filter((edge) => selected.has(edge.from) && selected.has(edge.to)),
    truncated
  };
}

/** Zwraca wycinek grafu dla zadania z `tasks`; nieznane zadanie to błąd, nie pusty wynik. */
export function graphSlice(graph: DomainGraph, taskId: string): GraphSlice {
  const task = graph.tasks.find((candidate) => candidate.id === taskId);
  if (!task) throw new Error(`assistant/graph.json: nieznane zadanie „${taskId}”`);
  return { task, ...collectSlice(graph, task.entry, task.depth, task.max_nodes) };
}

const KIND_HEADINGS: Record<NodeKind, string> = {
  collection: 'KOLEKCJE',
  rule: 'REGUŁY',
  concept: 'POJĘCIA'
};

/**
 * Buduje deterministyczny prompt nawigacyjny z wycinka grafu. To tekst dla
 * narzędzia autora, nie odpowiedź dla użytkownika i nie wywołanie modelu.
 */
export function graphPrompt(slice: GraphSlice): string {
  const lines: string[] = [
    `Zadanie: ${slice.task.label} (${slice.task.id})`,
    `Wycinek: ${slice.nodes.length} węzłów, głębokość ${slice.task.depth}, limit ${slice.task.max_nodes}.${
      slice.truncated ? ' Limit węzłów osiągnięty — brakuje części połączeń.' : ''
    }`,
    ''
  ];

  for (const kind of ['collection', 'rule', 'concept'] as NodeKind[]) {
    const nodes = slice.nodes.filter((node) => node.kind === kind);
    if (nodes.length === 0) continue;
    lines.push(`${KIND_HEADINGS[kind]}:`);
    for (const node of nodes) {
      lines.push(`- ${node.id} — ${node.label}: ${node.description}`);
      lines.push(`  Użycie: ${node.use.join(' ')}`);
      if (node.cite) lines.push(`  Cytowanie: ${node.cite}`);
    }
    lines.push('');
  }

  if (slice.edges.length > 0) {
    lines.push('POŁĄCZENIA:');
    for (const edge of slice.edges) lines.push(`- ${edge.from} -> ${edge.to}`);
    lines.push('');
  }

  lines.push(
    'Granica: to graf dla asystenta autora. Nie dodawaj AI widocznego dla użytkownika, nie generuj treści aktów, nie cytuj bez identyfikatora źródła i nie przenoś danych ze spraw użytkownika.'
  );
  return lines.join('\n');
}

/** Zwalidowany graf z assistant/graph.json. */
export const DOMAIN_GRAPH: DomainGraph = validateGraph(rawGraph);
