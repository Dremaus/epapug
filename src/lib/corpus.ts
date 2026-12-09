import { DataLoadError } from './load-error';

const cache = new Map<string, Promise<unknown>>();
const LOAD_TIMEOUT_MS = 8000;

function loadJson<T>(url: string): Promise<T> {
  if (!cache.has(url)) {
    const promise = (async () => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), LOAD_TIMEOUT_MS);
      try {
        let response: Response;
        try {
          response = await fetch(url, { signal: controller.signal });
        } catch (error) {
          if ((error as Error)?.name === 'AbortError') {
            throw new DataLoadError('timeout', `Timeout ${url}`);
          }
          throw new DataLoadError('offline', `Brak sieci ${url}`);
        }
        if (!response.ok) throw new DataLoadError('http', `HTTP ${response.status} ${url}`, response.status);
        try {
          return (await response.json()) as T;
        } catch {
          throw new DataLoadError('parse', `Nieprawidłowy JSON ${url}`);
        }
      } finally {
        clearTimeout(timer);
      }
    })().catch((error) => {
      cache.delete(url);
      throw error;
    });
    cache.set(url, promise);
  }
  return cache.get(url) as Promise<T>;
}

export function loadCorpusIndex() {
  return loadJson<import('./types').CorpusIndex>('/corpus/index.json');
}

export function loadAct(slug: string) {
  return loadJson<import('./types').ActRecord>(`/corpus/acts/${encodeURIComponent(slug)}.json`);
}

export function loadSearchIndex() {
  return loadJson<import('./types').SearchIndex>('/corpus/search.json');
}

export function loadRelatedActs() {
  return loadJson<import('./types').RelatedActsFile>('/graph/related.json');
}

export function loadSources() {
  return loadJson<import('./types').SourcesFile>('/sources.json');
}

export function loadCommentaries() {
  return loadJson<import('./types').CommentariesFile>('/commentaries.json');
}

export function loadOpenCommentary(slug: string) {
  return loadJson<import('./types').OpenCommentaryActFile>(
    `/open-commentary/${encodeURIComponent(slug)}.json`
  );
}

export function loadOpenCommentaryIndex() {
  return loadJson<import('./types').OpenCommentaryIndex>('/open-commentary/index.json');
}

export function formatDate(iso: string | null | undefined): string {
  if (!iso) return 'brak daty w źródle';
  const d = new Date(iso.length <= 10 ? `${iso}T12:00:00` : iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat('pl-PL', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(d);
}

export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return 'brak daty w źródle';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat('pl-PL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(d);
}

export function domainLabel(domain: string): string {
  const map: Record<string, string> = {
    ustrojowe: 'Ustrój państwa',
    cywilne: 'Prawo cywilne i postępowanie',
    karne: 'Prawo karne i wykroczenia',
    praca: 'Prawo pracy i ubezpieczenia',
    administracyjne: 'Prawo administracyjne',
    gospodarcze: 'Prawo gospodarcze',
    rodzinne: 'Prawo rodzinne',
    podatkowe: 'Prawo podatkowe',
    konsumenckie: 'Prawo konsumenckie',
    rodo: 'Ochrona danych'
  };
  return map[domain] ?? domain;
}
