import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { TEMPLATES } from '../data/templates';
import { COLLECTIONS, collectionPath } from '../data/collections';
import {
  catalogCounts,
  filterCatalog,
  groupCatalog,
  KNOWN_CATEGORIES,
  PROGRAM_TARGET_PER_ACT,
  RECENT_BATCH,
  reviewStatus,
  templateAudience,
  type Audience
} from '../data/catalog';
import RiskBadge from '../components/RiskBadge';
import type { LetterTemplate, ReviewStatus, RiskLevel } from '../lib/types';

const RISK_LABEL: Record<RiskLevel, string> = { high: 'wysokie', elevated: 'wymaga weryfikacji', standard: 'standardowe' };
const AUDIENCE_LABEL: Record<Audience, string> = { obywatel: 'obywatel', 'przedsiębiorca': 'przedsiębiorca', oba: 'obywatel i przedsiębiorca' };

export default function CatalogPage() {
  const [params, setParams] = useSearchParams();
  const category = params.get('kategoria') ?? 'all';
  const risk = (params.get('ryzyko') ?? 'all') as RiskLevel | 'all';
  const audience = (params.get('odbiorca') ?? 'all') as Audience | 'all';
  const reviewParam = params.get('przeglad');
  // biała lista: nieznana wartość parametru = brak filtra
  const review: ReviewStatus | 'all' = reviewParam === 'przejrzany' || reviewParam === 'nieprzejrzany' ? reviewParam : 'all';
  const anchoredParam = params.get('kontekst');
  const anchored: 'all' | 'with' | 'without' =
    anchoredParam === 'z-opisem' ? 'with' : anchoredParam === 'bez-opisu' ? 'without' : 'all';
  const q = params.get('q') ?? '';

  function update(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (!value || value === 'all') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  }

  const counts = useMemo(() => catalogCounts(TEMPLATES), []);
  const actName = useMemo(
    () => new Map(TEMPLATES.flatMap((t) => t.legalBasis.filter((c) => c.actSlug).map((c) => [c.actSlug, c.actShort] as const))),
    []
  );
  const results = useMemo(
    () => filterCatalog(TEMPLATES, { category, risk, audience, review, anchored, q }),
    [category, risk, audience, review, anchored, q]
  );
  const groups = useMemo(() => groupCatalog(results), [results]);
  const reviewed = useMemo(() => TEMPLATES.filter((t) => reviewStatus(t) === 'przejrzany').length, []);
  const anchoredCount = useMemo(() => TEMPLATES.filter((t) => Boolean(t.caseAnchors?.length)).length, []);
  const categories = useMemo(() => [...new Set([...KNOWN_CATEGORIES, ...Object.keys(counts.byCategory)])].sort(), [counts]);
  const collectionFor = (cat: string) => COLLECTIONS.find((c) => c.templateCategories.includes(cat));
  const filtered =
    category !== 'all' || risk !== 'all' || audience !== 'all' || review !== 'all' || anchored !== 'all' || q.trim() !== '';

  return (
    <>
      <nav aria-label="Ścieżka" className="small muted" style={{ marginBottom: '0.6rem' }}>
        <Link to="/">Start</Link> / Katalog pism
      </nav>
      <p className="eyebrow">Katalog pism</p>
      <h1>Wszystkie wzory w jednym miejscu</h1>
      <p className="lede">
        {counts.total} wzorów pism z podstawą prawną w korpusie. Filtruj według dziedziny, poziomu ryzyka i odbiorcy. Liczby
        pochodzą z danych aplikacji, nie z deklaracji.
      </p>
      <p className="small">
        <strong>Przegląd prawnika: {reviewed} z {counts.total} wzorów.</strong> Pozostałe są wzorami redakcyjnymi bez zatwierdzenia przez
        adwokata lub radcę prawnego. Przy każdym wzorze podajemy też datę stanu korpusu, z którego pochodzą przepisy.
      </p>

      <div className="stat-row" aria-label="Liczniki katalogu">
        <div className="stat">
          <strong>{counts.total}</strong>
          <span>wzorów</span>
        </div>
        <div className="stat">
          <strong>{counts.byRisk.high}</strong>
          <span>wysokiego ryzyka</span>
        </div>
        <div className="stat">
          <strong>{counts.recent}</strong>
          <span>dodanych w ostatniej partii</span>
        </div>
        <div className="stat">
          <strong>{Object.keys(counts.byCategory).length}</strong>
          <span>kategorii z treścią</span>
        </div>
      </div>

      <section aria-labelledby="catalog-filters" className="card" style={{ marginTop: '1.2rem' }}>
        <h2 id="catalog-filters" className="small" style={{ margin: 0, fontFamily: 'var(--sans)' }}>
          Filtry
        </h2>
        <div className="filters" style={{ marginTop: '0.6rem' }}>
          <div className="field">
            <label htmlFor="cat-category">Kategoria</label>
            <select id="cat-category" value={category} onChange={(e) => update('kategoria', e.target.value)}>
              <option value="all">Wszystkie ({counts.total})</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c} ({counts.byCategory[c] ?? 0})
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="cat-risk">Ryzyko</label>
            <select id="cat-risk" value={risk} onChange={(e) => update('ryzyko', e.target.value)}>
              <option value="all">Każde</option>
              {(['high', 'elevated', 'standard'] as RiskLevel[]).map((r) => (
                <option key={r} value={r}>
                  {RISK_LABEL[r]} ({counts.byRisk[r]})
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="cat-audience">Odbiorca</label>
            <select id="cat-audience" value={audience} onChange={(e) => update('odbiorca', e.target.value)}>
              <option value="all">Każdy</option>
              <option value="obywatel">Obywatel</option>
              <option value="przedsiębiorca">Przedsiębiorca</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="cat-review">Przegląd prawnika</label>
            <select id="cat-review" value={review} onChange={(e) => update('przeglad', e.target.value)}>
              <option value="all">Każdy status</option>
              <option value="przejrzany">Przejrzane ({reviewed})</option>
              <option value="nieprzejrzany">Nieprzejrzane ({counts.total - reviewed})</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="cat-anchored">Kontekst orzeczniczy</label>
            <select id="cat-anchored" value={anchored} onChange={(e) => update('kontekst', e.target.value)}>
              <option value="all">Każdy</option>
              <option value="z-opisem">Z opisanym rozstrzygnięciem ({anchoredCount})</option>
              <option value="bez-opisu">Bez opisanego rozstrzygnięcia ({counts.total - anchoredCount})</option>
            </select>
          </div>
          <div className="field field-wide">
            <label htmlFor="cat-q">Szukaj w katalogu</label>
            <input id="cat-q" type="search" value={q} onChange={(e) => update('q', e.target.value)} placeholder="np. zażalenie, alimenty, KPK 254" />
          </div>
          {filtered ? (
            <button type="button" className="btn btn-secondary" onClick={() => setParams(new URLSearchParams(), { replace: true })}>
              Wyczyść filtry
            </button>
          ) : null}
        </div>
        <p className="small muted" style={{ margin: '0.6rem 0 0' }}>
          Brak opisanego rozstrzygnięcia nie jest decyzją negatywną. Większość pism nie trafia do publikowanych orzeczeń.
        </p>
        <p className="small" role="status" aria-live="polite" style={{ margin: '0.6rem 0 0' }}>
          Wyniki: <strong>{results.length}</strong> z {counts.total}
        </p>
      </section>

      {results.length === 0 ? (
        <div className="empty-state" style={{ marginTop: '1.2rem' }}>
          <h2>Brak wzorów dla tych filtrów</h2>
          {category !== 'all' && !counts.byCategory[category] ? (
            <p>
              <strong>Brak wzorów w kategorii „{category}” — to luka, nie atrapa.</strong> Nie dopisujemy pism bez podstawy w
              korpusie. Sprawdź <Link to="/pokrycie">pokrycie treści</Link> albo poszukaj przepisu w <Link to="/szukaj">wyszukiwarce</Link>.
            </p>
          ) : (
            <p>Zmień filtry albo wyczyść frazę. Możesz też poszukać przepisu w <Link to="/szukaj">wyszukiwarce</Link>.</p>
          )}
        </div>
      ) : (
        groups.map((g) => {
          const headingId = `grupa-${g.category.toLowerCase()}`;
          const col = collectionFor(g.category);
          return (
            <section key={g.category} className="catalog-group" aria-labelledby={headingId}>
              <h2 id={headingId}>
                {g.category} <span className="small muted">({g.items.length})</span>
              </h2>
              {col ? (
                <p className="small" style={{ margin: 0 }}>
                  Kolekcja: <Link to={collectionPath(col.id)}>{col.title}</Link>
                </p>
              ) : null}
              <details open={filtered || groups.length === 1}>
                <summary>
                  Wzory: {g.category.toLowerCase()} ({g.items.length})
                </summary>
                <ul className="catalog-list" aria-label={`Wzory pism — ${g.category}`}>
                  {g.items.map((t) => (
                    <CatalogItem key={t.id} t={t} />
                  ))}
                </ul>
              </details>
            </section>
          );
        })
      )}

      <section aria-labelledby="catalog-coverage" className="card" style={{ marginTop: '2rem' }}>
        <h2 id="catalog-coverage">Ile brakuje do celu programu</h2>
        <p>
          Cel właściciela projektu to {PROGRAM_TARGET_PER_ACT} wzorów na każdy akt, czyli 4 000 dokumentów dla 20 aktów. Każdy wymaga
          podstawy prawnej, organu, terminu i przeglądu prawnego. Dziś katalog ma {counts.total} wzorów. Rozbudowujemy go partiami
          po 20–30 wzorów i nie uzupełniamy liczby kopiami.
        </p>
        <table className="meta-table">
          <caption className="small muted" style={{ textAlign: 'left' }}>
            Wzory cytujące dany akt (jeden wzór może cytować kilka aktów)
          </caption>
          <thead>
            <tr>
              <th scope="col">Akt</th>
              <th scope="col">Wzory</th>
              <th scope="col">Cel programu</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(counts.byAct)
              .sort((a, b) => b[1] - a[1])
              .map(([slug, n]) => (
                <tr key={slug}>
                  <th scope="row">{slug === 'zewnętrzne' ? 'źródła zewnętrzne (RODO, EUR-Lex)' : <Link to={`/akty/${slug}`}>{actName.get(slug) ?? slug}</Link>}</th>
                  <td>{n}</td>
                  <td>{slug === 'zewnętrzne' ? '—' : `${n}/${PROGRAM_TARGET_PER_ACT}`}</td>
                </tr>
              ))}
          </tbody>
        </table>
        <p className="small" style={{ marginBottom: 0 }}>
          Pełna macierz: <Link to="/pokrycie">pokrycie treści</Link>.
        </p>
      </section>
    </>
  );
}

function CatalogItem({ t }: { t: LetterTemplate }) {
  const review = reviewStatus(t);
  return (
    <li className="card catalog-item">
      <div className="tag-row">
        <span className="tag tag-accent">{t.category}</span>
        <RiskBadge risk={t.risk} />
        <span className={review === 'przejrzany' ? 'tag tag-accent' : 'tag review-tag'}>
          {review === 'przejrzany' ? 'przejrzany przez prawnika' : 'nieprzejrzany przez prawnika'}
        </span>
        <span className="tag">{AUDIENCE_LABEL[templateAudience(t)]}</span>
        {t.caseAnchors?.length ? (
          <span className="tag" title="Publicznie opisane rozstrzygnięcie. To nie jest przegląd prawny.">
            kontekst orzeczniczy
          </span>
        ) : null}
        {t.addedIn === RECENT_BATCH ? <span className="tag">nowy</span> : null}
      </div>
      <h3 className="catalog-title">
        <Link to={`/wzory/${t.id}`}>{t.title}</Link>
      </h3>
      <p className="small" style={{ color: 'var(--ink-soft)', margin: '0.2rem 0 0.5rem' }}>
        {t.description}
      </p>
      <dl className="catalog-meta">
        <div>
          <dt>Organ</dt>
          <dd>{t.authority}</dd>
        </div>
        <div>
          <dt>Termin</dt>
          <dd>{t.deadline}</dd>
        </div>
        <div>
          <dt>Podstawa</dt>
          <dd>{t.legalBasis.map((c) => `${c.actShort} art. ${c.article}`).join(', ')}</dd>
        </div>
      </dl>
    </li>
  );
}
