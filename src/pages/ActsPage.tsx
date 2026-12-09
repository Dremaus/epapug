import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { domainLabel, formatDate, loadCorpusIndex } from '../lib/corpus';
import type { CorpusIndex } from '../lib/types';
import LoadErrorNotice from '../components/LoadErrorNotice';

export default function ActsPage() {
  const [corpus, setCorpus] = useState<CorpusIndex | null>(null);
  const [error, setError] = useState<unknown>(null);
  const [domain, setDomain] = useState('all');
  const [q, setQ] = useState('');

  const load = useCallback(() => {
    setError(null);
    loadCorpusIndex()
      .then(setCorpus)
      .catch((e: unknown) => setError(e));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const domains = useMemo(() => {
    const set = new Set((corpus?.acts ?? []).map((a) => a.domain));
    return [...set].sort();
  }, [corpus]);

  const acts = useMemo(() => {
    const list = corpus?.acts ?? [];
    return list.filter((act) => {
      if (domain !== 'all' && act.domain !== domain) return false;
      if (q && !`${act.shortTitle} ${act.title} ${act.displayAddress ?? ''}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [corpus, domain, q]);

  return (
    <>
      <p className="eyebrow">Czytelnia</p>
      <h1>Akty prawne</h1>
      <p className="lede">
        Teksty pobrane z oficjalnego API Sejmu. Dla każdego aktu pokazujemy źródło tekstu jednolitego, datę stanu
        prawnego, hash treści i liczbę artykułów. To nie jest pełny zbiór wszystkich aktów w Polsce.
      </p>

      {corpus?.failures.length ? (
        <div className="banner banner-warn" role="status">
          <h2>Akty, których nie udało się pobrać</h2>
          <ul>
            {corpus.failures.map((f) => (
              <li key={f.slug}>
                <code>{f.eli}</code> — {f.error}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="filters">
        <div className="field">
          <label htmlFor="act-domain">Dziedzina</label>
          <select id="act-domain" value={domain} onChange={(e) => setDomain(e.target.value)}>
            <option value="all">Wszystkie</option>
            {domains.map((d) => (
              <option key={d} value={d}>
                {domainLabel(d)}
              </option>
            ))}
          </select>
        </div>
        <div className="field field-wide">
          <label htmlFor="act-q">Szukaj w tytułach</label>
          <input id="act-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="np. kodeks pracy" />
        </div>
        <p className="small muted" style={{ margin: 0 }}>
          {acts.length} z {corpus?.acts.length ?? 0} aktów
        </p>
      </div>

      {error ? <LoadErrorNotice error={error} onRetry={load} subject="listy aktów" /> : null}
      {!corpus && !error ? <p className="loading">Wczytywanie korpusu…</p> : null}

      <div className="grid grid-2">
        {acts.map((act) => (
          <Link key={act.slug} to={`/akty/${act.slug}`} className="card card-link">
            <div className="tag-row">
              <span className="tag tag-accent">{act.coverage === 'structured' ? 'struktura' : act.coverage}</span>
              <span className="tag">{act.articleCount} artykułów</span>
              <span className="tag">{domainLabel(act.domain)}</span>
            </div>
            <h2 style={{ fontSize: '1.25rem', marginTop: '0.6rem' }}>{act.shortTitle}</h2>
            <p className="small" style={{ color: 'var(--ink-soft)' }}>
              {act.title}
            </p>
            <table className="meta-table">
              <tbody>
                <tr>
                  <th>Dz.U.</th>
                  <td>{act.displayAddress ?? 'brak w metadanych'}</td>
                </tr>
                <tr>
                  <th>Tekst jednolity</th>
                  <td>{act.textSourceAddress ?? '—'}</td>
                </tr>
                <tr>
                  <th>Stan prawny</th>
                  <td>{formatDate(act.validFrom)}</td>
                </tr>
                <tr>
                  <th>Źródło</th>
                  <td>
                    <span className="mono">api.sejm.gov.pl/eli/{act.eli}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </Link>
        ))}
      </div>

      {corpus && acts.length === 0 ? (
        <div className="empty-state">
          <h2>Brak aktów dla tych filtrów</h2>
          <p>Zmień dziedzinę lub wyczyść frazę wyszukiwania.</p>
        </div>
      ) : null}

      <section className="banner" style={{ marginTop: '2rem' }}>
        <h2>Co oznacza pokrycie „struktura”</h2>
        <p>
          Oznacza, że tekst został podzielony na artykuły i jest dostępny w wyszukiwaniu. Nie oznacza, że każdy przepis
          został zweryfikowany przez prawnika ani że akt jest kompletny względem wszystkich nowelizacji. Szczegóły:
          <Link to="/zrodla"> biblioteka źródeł</Link>.
        </p>
      </section>
    </>
  );
}
