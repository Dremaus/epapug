import { useState } from 'react';
import { Link } from 'react-router-dom';
import { loadRelatedActs, formatDate } from '../lib/corpus';
import type { RelatedActsFile, RelatedGroup } from '../lib/types';

const TYPE_LABELS: Record<string, string> = {
  odeslanie: 'odesłania',
  posilkowe: 'posiłkowe',
  odpowiednie: 'odpowiednie stosowanie',
  wylaczenie: '„nie stosuje się”',
  w_zwiazku: '„w związku z”',
  zrodla_prawa: 'źródła prawa',
  pierwszenstwo_umowy_przed_ustawa: 'pierwszeństwo umowy'
};
const PAGE = 8;

function GroupList({ title, groups }: { title: string; groups: RelatedGroup[] }) {
  const [all, setAll] = useState(false);
  return (
    <section className="related-column">
      <h3>
        {title} ({groups.length})
      </h3>
      {groups.length === 0 ? <p className="small muted">Parser nie znalazł takich odesłań.</p> : null}
      <ul>
        {(all ? groups : groups.slice(0, PAGE)).map((g) => (
          <li key={g.id}>
            {g.outside ? (
              <>
                <strong>{g.label}</strong> <span className="small muted">(poza korpusem)</span>
              </>
            ) : (
              <Link to={`/akty/${g.id.slice(4)}`}>{g.label}</Link>
            )}
            <p className="small muted">
              {Object.entries(g.types)
                .map(([type, n]) => `${TYPE_LABELS[type] ?? type}: ${n}`)
                .join(', ')}
            </p>
            <blockquote>
              „{g.sample.quote}”{' '}
              <Link to={`/akty/${g.sample.from}#art-${g.sample.article.replace(/\s/g, '')}`}>art. {g.sample.article}</Link>
            </blockquote>
          </li>
        ))}
      </ul>
      {!all && groups.length > PAGE ? (
        <button className="btn btn-secondary" type="button" onClick={() => setAll(true)}>
          Pokaż wszystkie ({groups.length})
        </button>
      ) : null}
    </section>
  );
}

/** Odesłania między aktami z tekstu przepisów (docs/ADR/0005). Dane pobierane dopiero po rozwinięciu. */
export function RelatedActs({ slug }: { slug: string }) {
  const [data, setData] = useState<RelatedActsFile | null>(null);
  const [error, setError] = useState('');

  function load() {
    if (data) return;
    setError('');
    loadRelatedActs()
      .then(setData)
      .catch((e: Error) => setError(e.message));
  }

  const act = data && Object.hasOwn(data.acts, slug) ? data.acts[slug] : null;

  return (
    <details className="related no-print" onToggle={(e) => e.currentTarget.open && load()}>
      <summary>Powiązane akty</summary>
      {error ? <p role="alert">Nie udało się wczytać powiązań. {error}</p> : null}
      {!data && !error ? <p role="status">Wczytywanie powiązań…</p> : null}
      {data ? (
        <>
          <p className="small">
            Funkcja eksperymentalna. Odesłania wydobyte automatycznie z tekstu przepisów (stan korpusu: {formatDate(data.corpusDate)}), bez przeglądu
            prawnika. Typ pochodzi z frazy w tym samym zdaniu, nie z wykładni. Brak pozycji nie oznacza braku związku.
          </p>
          {act?.gaps.length ? <p className="small">Luka w korpusie tego aktu: {act.gaps.join(', ')}.</p> : null}
          {act ? (
            <div className="related-columns">
              <GroupList title="Ten akt odsyła do" groups={act.outgoing} />
              <GroupList title="Do tego aktu odsyłają" groups={act.incoming} />
            </div>
          ) : (
            <p>Brak danych o powiązaniach tego aktu.</p>
          )}
        </>
      ) : null}
    </details>
  );
}
