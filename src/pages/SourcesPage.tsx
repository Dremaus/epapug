import { useEffect, useMemo, useState } from 'react';
import { loadSources } from '../lib/corpus';
import type { SourceRecord, SourcesFile } from '../lib/types';

const TYPE_LABEL: Record<string, string> = {
  scientific: 'publikacja naukowa',
  official_act: 'akt oficjalny',
  official_explanation: 'objaśnienie oficjalne',
  case_law: 'orzecznictwo',
  interpretation: 'interpretacja',
  specialist: 'publikacja specjalistyczna'
};

const STATUS_LABEL: Record<string, string> = {
  binding: 'wiążące',
  interpretive: 'interpretacyjne',
  informational: 'informacyjne',
  persuasive: 'perswazyjne'
};

export default function SourcesPage() {
  const [file, setFile] = useState<SourcesFile | null>(null);
  const [error, setError] = useState('');
  const [type, setType] = useState('all');
  const [q, setQ] = useState('');

  useEffect(() => {
    loadSources()
      .then(setFile)
      .catch((e: Error) => setError(e.message));
  }, []);

  const sources = useMemo(() => {
    const list = file?.sources ?? [];
    return list.filter((s) => {
      if (type !== 'all' && s.type !== type) return false;
      if (q && !`${s.title} ${s.author} ${s.institution} ${s.analysis}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [file, type, q]);

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const s of file?.sources ?? []) c[s.type] = (c[s.type] ?? 0) + 1;
    return c;
  }, [file]);

  return (
    <>
      <p className="eyebrow">Biblioteka źródeł</p>
      <h1>Skąd wiemy, co wiemy</h1>
      <p className="lede">
        Rejestr źródeł z notatką analityczną, ograniczeniami i statusem. Akty prawne pochodzą z API Sejmu. Źródła
        interpretacyjne i doktrynalne nie są traktowane jak tekst ustawy.
      </p>

      {error ? (
        <div className="banner banner-warn">
          <h2>Brak pliku źródeł</h2>
          <p>
            Nie znaleziono <code>public/sources.json</code> ({error}). Rejestr źródeł jest częścią repozytorium; w tej
            wersji aplikacji może być jeszcze nieopublikowany.
          </p>
        </div>
      ) : null}

      {file ? (
        <>
          <div className="stat-row">
            <div className="stat">
              <strong>{file.sources.length}</strong>
              <span>źródeł w rejestrze</span>
            </div>
            <div className="stat">
              <strong>{file.sources.filter((s) => s.rejected).length}</strong>
              <span>odrzuconych</span>
            </div>
            <div className="stat">
              <strong>{file.generatedAt.slice(0, 10)}</strong>
              <span>data rejestru</span>
            </div>
          </div>
          <p className="small muted">{file.note}</p>

          <div className="filters">
            <div className="field">
              <label htmlFor="source-type">Typ źródła</label>
              <select id="source-type" value={type} onChange={(e) => setType(e.target.value)}>
                <option value="all">Wszystkie ({file.sources.length})</option>
                {Object.entries(counts).map(([k, n]) => (
                  <option key={k} value={k}>
                    {TYPE_LABEL[k] ?? k} ({n})
                  </option>
                ))}
              </select>
            </div>
            <div className="field field-wide">
              <label htmlFor="source-q">Szukaj w źródłach</label>
              <input id="source-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="np. RODO, alimenty, KPA" />
            </div>
            <p className="small muted" style={{ margin: 0 }}>
              {sources.length} wyników
            </p>
          </div>

          <div className="grid grid-2">
            {sources.map((s: SourceRecord) => (
              <article className="card" key={s.id}>
                <div className="tag-row">
                  <span className="tag tag-accent">{TYPE_LABEL[s.type] ?? s.type}</span>
                  <span className="tag">{STATUS_LABEL[s.legalStatus] ?? s.legalStatus}</span>
                  {s.rejected ? <span className="tag tag-danger">odrzucone</span> : null}
                  <span className="tag">pewność: {s.confidence}</span>
                </div>
                <h2 style={{ fontSize: '1.15rem', marginTop: '0.6rem' }}>{s.title}</h2>
                <p className="small" style={{ marginBottom: '0.3rem' }}>
                  {s.author} · {s.institution} · {s.year}
                </p>
                <p className="small" style={{ color: 'var(--ink-soft)' }}>
                  {s.analysis}
                </p>
                {s.quote ? <blockquote className="small">{s.quote}</blockquote> : null}
                <p className="small muted">
                  <strong>Ograniczenia:</strong> {s.limitations}
                </p>
                {s.usedInRules.length ? (
                  <p className="small">
                    <strong>Użyte w:</strong> {s.usedInRules.join(', ')}
                  </p>
                ) : null}
                {s.rejectionReason ? <p className="small" style={{ color: 'var(--danger)' }}>{s.rejectionReason}</p> : null}
                <div className="result-actions">
                  <a href={s.url} target="_blank" rel="noreferrer">
                    Otwórz źródło
                  </a>
                  <span className="muted">dostęp: {s.accessedAt}</span>
                  {s.doiIsbn ? <span className="mono">{s.doiIsbn}</span> : null}
                  {s.httpStatus ? <span className="muted">HTTP {s.httpStatus}</span> : null}
                </div>
              </article>
            ))}
          </div>

          {sources.length === 0 ? (
            <div className="empty-state">
              <h2>Brak źródeł dla tych filtrów</h2>
              <p>Zmień typ lub wyczyść frazę.</p>
            </div>
          ) : null}
        </>
      ) : !error ? (
        <p className="loading">Wczytywanie rejestru źródeł…</p>
      ) : null}

      <section className="card" style={{ marginTop: '1.5rem' }}>
        <h2>Zasady rejestru</h2>
        <ul>
          <li>Każde źródło ma notatkę: co wnosi, jakie twierdzenia potwierdza i jakie ma ograniczenia.</li>
          <li>Oficjalne objaśnienia nie są źródłem prawa i nie zastępują ustawy.</li>
          <li>Orzecznictwo i interpretacje są oznaczone jako perswazyjne, chyba że przepis stanowi inaczej.</li>
          <li>Źródła nieotwarte, martwe lub bez autora są oznaczane jako odrzucone i nie są używane w regułach.</li>
          <li>Rejestr nie jest kompletny. Liczba źródeł jest jawna; brak deklaracji „1000 źródeł” bez audytu.</li>
        </ul>
      </section>
    </>
  );
}
