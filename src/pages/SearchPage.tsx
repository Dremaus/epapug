import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import HighRiskBanner from '../components/HighRiskBanner';
import { articleAnchor } from '../components/CitationBlock';
import { formatDate, loadCorpusIndex, loadSearchIndex } from '../lib/corpus';
import { highRiskCategories, searchChunks } from '../lib/search';
import type { CorpusIndex, SearchHit, SearchIndex } from '../lib/types';

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function Highlight({ text, query }: { text: string; query: string }) {
  const terms = query
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 3)
    .slice(0, 6);
  if (terms.length === 0) return <>{text}</>;
  const re = new RegExp(`(${terms.map(escapeRegExp).join('|')})`, 'gi');
  const testRe = new RegExp(`^(${terms.map(escapeRegExp).join('|')})$`, 'i');
  const parts = text.split(re);
  return (
    <>
      {parts.map((part, i) =>
        testRe.test(part) ? <mark key={i}>{part}</mark> : <span key={i}>{part}</span>
      )}
    </>
  );
}

function AnswerFrame({
  query,
  hits,
  corpus,
  elapsed
}: {
  query: string;
  hits: SearchHit[];
  corpus: CorpusIndex | null;
  elapsed: number;
}) {
  const [copied, setCopied] = useState('');
  const actMap = useMemo(() => new Map((corpus?.acts ?? []).map((a) => [a.slug, a])), [corpus]);
  const dates = hits
    .map((h) => actMap.get(h.chunk.act)?.validFrom)
    .filter((d): d is string => Boolean(d))
    .sort();
  const top = hits[0];

  async function copy(hit: SearchHit) {
    const act = actMap.get(hit.chunk.act);
    const text = `${hit.chunk.actShort}, art. ${hit.chunk.art} (${act?.displayAddress ?? hit.chunk.act}), stan prawny na ${formatDate(act?.validFrom)}: „${hit.chunk.text.slice(0, 240)}…”`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied('Skopiowano cytat z artykułu.');
    } catch {
      setCopied('Nie udało się skopiować.');
    }
  }

  return (
    <div className="card" style={{ marginTop: '1.4rem' }}>
      <section>
        <h2 style={{ fontFamily: 'var(--sans)', fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--muted)' }}>
          Odpowiedź
        </h2>
        {hits.length === 0 ? (
          <p>
            <strong>Nie mam wystarczającej podstawy w źródłach</strong>, aby odpowiedzieć na to pytanie. Korpus nie
            zawiera artykułu, który wystarczająco odpowiada zapytaniu. Nie uzupełniam braków domysłem. Skonsultuj się z
            prawnikiem.
          </p>
        ) : (
          <>
            <p>
              W korpusie znaleziono <strong>{hits.length}</strong> artykułów powiązanych z zapytaniem „{query}”. Poniżej
              pierwszy z nich — bez streszczenia prawnego i bez rekomendacji. To treść przepisu, nie porada.
            </p>
            <blockquote>
              <strong>
                {top.chunk.actShort}, art. {top.chunk.art}
              </strong>
              <br />
              {top.chunk.text.slice(0, 520)}
              {top.chunk.text.length > 520 ? '…' : ''}
            </blockquote>
            <p className="small muted">
              Wyszukiwanie deterministyczne: {elapsed} ms. Trafienie: {top.matchedBy === 'article' ? 'numer artykułu' : top.matchedBy === 'phrase' ? 'fraza' : 'tokeny'}.
            </p>
          </>
        )}
      </section>

      <section className="answer-section">
        <h2>Podstawa prawna</h2>
        {hits.length === 0 ? (
          <p>Brak podstawy w korpusie. Nie wskazujemy przepisu, którego nie zweryfikowaliśmy.</p>
        ) : (
          <ol>
            {hits.slice(0, 8).map((hit) => {
              const act = actMap.get(hit.chunk.act);
              return (
                <li key={hit.chunk.id}>
                  <Link to={`/akty/${hit.chunk.act}#${articleAnchor(hit.chunk.art) ?? ''}`}>
                    {hit.chunk.actShort}, art. {hit.chunk.art}
                  </Link>{' '}
                  — {act?.displayAddress ?? hit.chunk.act}, stan prawny na {formatDate(act?.validFrom)}.
                  <div className="small" style={{ marginTop: '0.2rem' }}>
                    <a href={act?.sourceTextUrl} target="_blank" rel="noreferrer">
                      Pokaż źródło tekstu
                    </a>
                    {' · '}
                    <button type="button" className="btn btn-quiet small" onClick={() => copy(hit)}>
                      Kopiuj cytat
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
        {copied ? (
          <p className="small" role="status">
            {copied}
          </p>
        ) : null}
      </section>

      <section className="answer-section">
        <h2>Stan prawny na</h2>
        <p>
          {dates.length ? `${formatDate(dates[0])}${dates.length > 1 ? ` – ${formatDate(dates[dates.length - 1])}` : ''}` : 'brak daty w źródle'}
        </p>
        <p className="small muted">
          Ostatnia synchronizacja korpusu: {corpus ? formatDate(corpus.generatedAt) : 'brak danych'}. Wyniki dotyczą
          tekstów jednolitych w korpusie; nie są wersjami historycznymi z dowolnej daty.
        </p>
      </section>

      <section className="answer-section">
        <h2>Zastrzeżenia</h2>
        <p>
          To nie jest porada prawna ani nie tworzy relacji klient–prawnik. Informacje mogą nie odpowiadać Twojemu stanowi
          faktycznemu i mogą być nieaktualne. Nie przewidujemy wyniku sprawy i nie oceniamy szans. Przed czynnością
          prawną, złożeniem pisma lub wniesieniem środka zaskarżenia skonsultuj się z prawnikiem. W zagrożeniu życia
          dzwoń pod 112.
        </p>
      </section>

      <section className="answer-section">
        <h2>Co dalej</h2>
        <ul>
          <li>
            Przeczytaj pełny artykuł w <Link to={`/akty/${top?.chunk.act ?? ''}`}>czytelni aktu</Link> i sprawdź artykuły
            powiązane.
          </li>
          <li>
            Sprawdź <Link to="/procedury">procedury</Link> — organ, termin, opłatę i tryb odwoławczy.
          </li>
          <li>
            Sprawdź <Link to="/terminy">kalkulator terminów</Link>, jeśli sprawa ma termin ustawowy.
          </li>
          <li>Skonsultuj się z adwokatem, radcą prawnym lub innym uprawnionym profesjonalistą.</li>
        </ul>
      </section>

      <section className="answer-section">
        <h2>Pytania do prawnika</h2>
        <ul>
          <li>Czy ten przepis ma zastosowanie do mojego stanu faktycznego?</li>
          <li>Jaka jest aktualna wersja przepisu na datę mojego zdarzenia?</li>
          <li>Jaki organ lub sąd jest właściwy i jaki termin obowiązuje?</li>
          <li>Czy termin jest zawity i jakie są skutki jego upływu?</li>
          <li>Jakie dokumenty i załączniki są potrzebne?</li>
        </ul>
      </section>
    </div>
  );
}

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const initial = params.get('q') ?? '';
  const [input, setInput] = useState(initial);
  const [query, setQuery] = useState(initial);
  const [corpus, setCorpus] = useState<CorpusIndex | null>(null);
  const [index, setIndex] = useState<SearchIndex | null>(null);
  const [error, setError] = useState('');
  const [actFilter, setActFilter] = useState('all');

  useEffect(() => {
    Promise.all([loadCorpusIndex(), loadSearchIndex()])
      .then(([c, i]) => {
        setCorpus(c);
        setIndex(i);
      })
      .catch((e: Error) => setError(e.message));
  }, []);

  useEffect(() => {
    setInput(initial);
    setQuery(initial);
  }, [initial]);

  const { hits, elapsed } = useMemo(() => {
    if (!index || !query) return { hits: [] as SearchHit[], elapsed: 0 };
    const t0 = performance.now();
    const result = searchChunks(index.chunks, query, {
      act: actFilter === 'all' ? undefined : actFilter,
      limit: 30
    });
    return { hits: result, elapsed: Math.max(1, Math.round(performance.now() - t0)) };
  }, [index, query, actFilter]);

  const risks = useMemo(() => highRiskCategories(query), [query]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const q = input.trim();
    setQuery(q);
    setParams(q ? { q } : {});
  }

  const actMap = useMemo(() => new Map((corpus?.acts ?? []).map((a) => [a.slug, a])), [corpus]);

  return (
    <>
      <p className="eyebrow">Wyszukiwanie</p>
      <h1>Szukaj w prawie</h1>
      <p className="lede">
        Wpisz problem, cytat, numer artykułu lub nazwę aktu. Otrzymasz artykuły z korpusu, ich źródła i datę stanu
        prawnego. Brak trafień to jawna odmowa, nie domysł.
      </p>

      <form onSubmit={submit} role="search" aria-label="Szukaj przepisów" style={{ marginTop: '1.2rem' }}>
        <div className="searchbar">
          <label htmlFor="search-page-q">Szukaj przepisu, problemu lub sygnatury</label>
          <input
            id="search-page-q"
            type="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="np. rozwiązanie umowy o pracę, art. 415 kc, reklamacja"
          />
          <button className="btn" type="submit">
            Szukaj
          </button>
        </div>
      </form>

      <div className="filters">
        <div className="field">
          <label htmlFor="search-act">Ogranicz do aktu</label>
          <select
            id="search-act"
            value={actFilter}
            onChange={(e) => {
              setActFilter(e.target.value);
              setParams(query ? { q: query } : {});
            }}
          >
            <option value="all">Wszystkie akty</option>
            {(corpus?.acts ?? []).map((a) => (
              <option key={a.slug} value={a.slug}>
                {a.shortTitle}
              </option>
            ))}
          </select>
        </div>
        <p className="small muted" style={{ margin: 0 }}>
          {index ? `${index.chunks.length.toLocaleString('pl-PL')} artykułów w indeksie` : 'Wczytywanie indeksu…'}
        </p>
        {query ? (
          <button type="button" className="btn btn-quiet" onClick={() => { setInput(''); setQuery(''); setParams({}); }}>
            Wyczyść
          </button>
        ) : null}
      </div>

      <HighRiskBanner categories={risks} />

      {error ? (
        <div className="error-box" role="alert">
          Nie udało się wczytać indeksu: {error}. Uruchom <code>npm run corpus</code>.
        </div>
      ) : null}

      {!index && !error ? <p className="loading">Wczytywanie artykułów do wyszukiwania…</p> : null}

      {query && index ? (
        <>
          <p className="small muted" role="status" aria-live="polite">
            {hits.length} wyników dla „{query}” · {elapsed} ms
          </p>

          <AnswerFrame query={query} hits={hits} corpus={corpus} elapsed={elapsed} />

          {hits.length > 0 ? (
            <section aria-labelledby="results-title" style={{ marginTop: '2rem' }}>
              <div className="rule" />
              <h2 id="results-title">Wszystkie trafienia</h2>
              <div>
                {hits.map((hit) => {
                  const act = actMap.get(hit.chunk.act);
                  return (
                    <article className="result" key={hit.chunk.id}>
                      <div className="tag-row">
                        <span className="tag tag-accent">{hit.chunk.actShort}</span>
                        <span className="tag">art. {hit.chunk.art}</span>
                        {hit.matchedBy === 'article' ? <span className="tag">trafienie po numerze</span> : null}
                      </div>
                      <h2>
                        <Link to={`/akty/${hit.chunk.act}#${articleAnchor(hit.chunk.art) ?? ''}`}>
                          Art. {hit.chunk.art} — {hit.chunk.actShort}
                        </Link>
                      </h2>
                      {hit.chunk.path.length ? <p className="article-path">{hit.chunk.path.join(' · ')}</p> : null}
                      <p className="result-snippet">
                        <Highlight text={hit.snippet} query={query} />
                      </p>
                      <div className="result-actions">
                        <Link to={`/akty/${hit.chunk.act}#${articleAnchor(hit.chunk.art) ?? ''}`}>Otwórz artykuł</Link>
                        <a href={act?.sourceTextUrl} target="_blank" rel="noreferrer">
                          Pokaż źródło
                        </a>
                        <span className="muted">
                          Stan prawny: {formatDate(act?.validFrom)} · {act?.displayAddress ?? hit.chunk.act}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ) : (
            <div className="empty-state" style={{ marginTop: '1.5rem' }}>
              <h2>Brak wystarczającej podstawy w korpusie</h2>
              <p>
                Nie znaleziono artykułu, który wystarczająco odpowiada zapytaniu. ePapug nie uzupełnia tej luki wiedzą
                ogólną. Zmień frazę, wskaż akt albo skonsultuj się z prawnikiem.
              </p>
              <div className="btn-row" style={{ justifyContent: 'center' }}>
                <Link className="btn btn-secondary" to="/akty">
                  Przejdź do aktów
                </Link>
                <Link className="btn btn-secondary" to="/procedury">
                  Przejdź do procedur
                </Link>
              </div>
            </div>
          )}
        </>
      ) : null}

      {!query ? (
        <div className="grid grid-2" style={{ marginTop: '1.5rem' }}>
          <div className="card">
            <h2>Przykłady zapytań</h2>
            <ul>
              <li>
                <button type="button" className="btn btn-quiet" onClick={() => { setInput('art. 415 kc'); }}>
                  art. 415 kc
                </button>
              </li>
              <li>
                <button type="button" className="btn btn-quiet" onClick={() => { setInput('rozwiązanie umowy o pracę'); }}>
                  rozwiązanie umowy o pracę
                </button>
              </li>
              <li>
                <button type="button" className="btn btn-quiet" onClick={() => { setInput('reklamacja konsument'); }}>
                  reklamacja konsument
                </button>
              </li>
              <li>
                <button type="button" className="btn btn-quiet" onClick={() => { setInput('odwołanie od decyzji'); }}>
                  odwołanie od decyzji
                </button>
              </li>
            </ul>
          </div>
          <div className="card">
            <h2>Jak czytać wynik</h2>
            <p className="small">
              Każde trafienie wskazuje akt i artykuł. „Pokaż źródło” prowadzi do oficjalnego pliku ISAP. Data stanu
              prawnego pochodzi z tekstu jednolitego, a nie z chwili obecnej. Nie mieszamy wersji.
            </p>
            <p className="small">
              Jeśli wyników nie ma, aplikacja odmawia odpowiedzi. To zachowanie zgodne z zasadą: brak źródła = brak
              odpowiedzi.
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
