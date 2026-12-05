const cache = new Map<string, Promise<unknown>>();

function loadJson<T>(url: string): Promise<T> {
  if (!cache.has(url)) {
    cache.set(
      url,
      fetch(url).then((res) => {
        if (!res.ok) throw new Error(`Nie można pobrać ${url}: HTTP ${res.status}`);
        return res.json() as Promise<T>;
      })
    );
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
