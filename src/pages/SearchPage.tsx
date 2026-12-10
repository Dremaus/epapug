import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import HighRiskBanner from '../components/HighRiskBanner';
import CitationBlock, { articleAnchor } from '../components/CitationBlock';
import RiskBadge from '../components/RiskBadge';
import LoadErrorNotice from '../components/LoadErrorNotice';
import { formatDate, loadCorpusIndex, loadSearchIndex } from '../lib/corpus';
import { highRiskCategories, searchChunks } from '../lib/search';
import { completeTutorialStep } from '../tutorial/progress';
import { searchGuides, searchTemplates, type ContentHit } from '../lib/contentSearch';
import { GUIDES } from '../data/guides';
import { CATEGORY_DOMAIN, lawyerQuestionsFor } from '../data/relations';
import { TEMPLATES } from '../data/templates';
import type { CorpusIndex, Guide, LetterTemplate, SearchHit, SearchIndex } from '../lib/types';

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
      {parts.map((part, i) => (testRe.test(part) ? <mark key={i}>{part}</mark> : <span key={i}>{part}</span>))}
    </>
  );
}

function AnswerFrame({
  query,
  hits,
  guideHits,
  templateHits,
  corpus,
  elapsed
}: {
  query: string;
  hits: SearchHit[];
  guideHits: ContentHit<Guide>[];
  templateHits: ContentHit<LetterTemplate>[];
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
  const topGuide = guideHits[0]?.item;
  const topTemplate = templateHits[0]?.item;
  const hasContent = guideHits.length + templateHits.length > 0;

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
        <h2 className="answer-heading">Odpowiedź</h2>
        {hits.length === 0 && !hasContent ? (
          <p>
            <strong>Nie mam wystarczającej podstawy w źródłach</strong>, aby odpowiedzieć na to pytanie. Korpus nie
            zawiera artykułu ani procedury, które wystarczająco odpowiadają zapytaniu. Nie uzupełniam braków domysłem.
            Skonsultuj się z prawnikiem.
          </p>
        ) : hits.length === 0 && hasContent ? (
          <>
            <p>
              W korpusie aktów nie ma bezpośredniego trafienia dla „{query}”. Są natomiast powiązane materiały
              redakcyjne — to nie jest porada prawna, tylko punkt wyjścia. Najbliższe:
            </p>
            <ul>
              {topGuide ? (
                <li>
                  Procedura: <Link to={`/procedury/${topGuide.id}`}>{topGuide.title}</Link>
                </li>
              ) : null}
              {topTemplate ? (
                <li>
                  Wzór: <Link to={`/wzory/${topTemplate.id}`}>{topTemplate.title}</Link>
                </li>
              ) : null}
            </ul>
          </>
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
              Wyszukiwanie deterministyczne: {elapsed} ms. Trafienie:{' '}
              {top.matchedBy === 'article' ? 'numer artykułu' : top.matchedBy === 'phrase' ? 'fraza' : 'tokeny'}.
            </p>
          </>
        )}
      </section>

      <section className="answer-section">
        <h2>Podstawa prawna</h2>
        {hits.length > 0 ? (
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
        ) : hasContent ? (
          <>
            <p className="small muted">Brak bezpośredniej podstawy w aktach. Podstawy wskazane w materiałach:</p>
            {[...(topGuide?.citations ?? []), ...(topTemplate?.legalBasis ?? [])].slice(0, 6).map((citation, i) => (
              <CitationBlock key={`${citation.actSlug}-${citation.article}-${i}`} citation={citation} />
            ))}
          </>
        ) : (
          <p>Brak podstawy w korpusie. Nie wskazujemy przepisu, którego nie zweryfikowaliśmy.</p>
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
          {dates.length
            ? `${formatDate(dates[0])}${dates.length > 1 ? ` – ${formatDate(dates[dates.length - 1])}` : ''}`
            : 'brak aktu w wynikach'}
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
          {topGuide ? (
            <li>
              Przeczytaj procedurę: <Link to={`/procedury/${topGuide.id}`}>{topGuide.title}</Link>.
            </li>
          ) : null}
          {topTemplate ? (
            <li>
              Otwórz wzór: <Link to={`/wzory/${topTemplate.id}`}>{topTemplate.title}</Link>.
            </li>
          ) : null}
          {top ? (
            <li>
              Przeczytaj pełny artykuł w <Link to={`/akty/${top.chunk.act}`}>czytelni aktu</Link>.
            </li>
          ) : null}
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
          {lawyerQuestionsFor(topGuide?.domain ?? (topTemplate ? CATEGORY_DOMAIN[topTemplate.category] : '') ?? '').map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

type TypeFilter = 'all' | 'acts' | 'guides' | 'templates';

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const initial = params.get('q') ?? '';
  const [input, setInput] = useState(initial);
  const [query, setQuery] = useState(initial);
  const [corpus, setCorpus] = useState<CorpusIndex | null>(null);
  const [index, setIndex] = useState<SearchIndex | null>(null);
  const [error, setError] = useState<unknown>(null);
  const [actFilter, setActFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');

  const load = useCallback(() => {
    setError(null);
    Promise.all([loadCorpusIndex(), loadSearchIndex()])
      .then(([c, i]) => {
        setCorpus(c);
        setIndex(i);
      })
      .catch((e: unknown) => setError(e));
  }, []);

  useEffect(() => {
    if (initial.trim()) load();
  }, [initial, load]);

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

  const guideHits = useMemo(() => (query ? searchGuides(GUIDES, query) : []), [query]);
  const templateHits = useMemo(() => (query ? searchTemplates(TEMPLATES, query) : []), [query]);
  const risks = useMemo(() => highRiskCategories(query), [query]);
  const actMap = useMemo(() => new Map((corpus?.acts ?? []).map((a) => [a.slug, a])), [corpus]);
  const answerHits = typeFilter === 'all' || typeFilter === 'acts' ? hits : [];
  const hasAny = hits.length + guideHits.length + templateHits.length > 0;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    runSearch(input);
  }

  function runSearch(value: string) {
    const q = value.trim();
    setInput(value);
    setQuery(q);
    setParams(q ? { q } : {});
    if (q) completeTutorialStep('search-415');
  }

  function clear() {
    setInput('');
    setQuery('');
    setActFilter('all');
    setTypeFilter('all');
    setParams({});
  }

  return (
    <>
      <p className="eyebrow">Wyszukiwanie</p>
      <h1>Szukaj w prawie</h1>
      <p className="lede">
        Wpisz problem, cytat, numer artykułu lub nazwę aktu. Otrzymasz artykuły, procedury i wzory z korpusu — z
        źródłem i datą stanu prawnego. Brak trafień to jawna odmowa, nie domysł.
      </p>

      <form onSubmit={submit} role="search" aria-label="Szukaj przepisów" data-tour="search-form" tabIndex={-1} style={{ marginTop: '1.2rem' }}>
        <div className="searchbar">
          <label htmlFor="search-page-q">Szukaj przepisu, problemu, procedury lub wzoru</label>
          <input
            id="search-page-q"
            type="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="np. sprawa karna, zawiadomienie o przestępstwie, art. 415 kc, reklamacja"
          />
          <button className="btn" type="submit">
            Szukaj
          </button>
        </div>
      </form>

      <div className="filters">
        <div className="field">
          <label htmlFor="search-type">Pokaż</label>
          <select id="search-type" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value as TypeFilter)}>
            <option value="all">Wszystko</option>
            <option value="acts">Przepisy</option>
            <option value="guides">Procedury</option>
            <option value="templates">Wzory</option>
          </select>
        </div>
        {typeFilter === 'all' || typeFilter === 'acts' ? (
          <div className="field">
            <label htmlFor="search-act">Ogranicz przepisy do aktu</label>
            <select id="search-act" value={actFilter} onChange={(e) => setActFilter(e.target.value)}>
              <option value="all">Wszystkie akty</option>
              {(corpus?.acts ?? []).map((a) => (
                <option key={a.slug} value={a.slug}>
                  {a.shortTitle}
                </option>
              ))}
            </select>
          </div>
        ) : null}
        <p className="small muted" style={{ margin: 0 }}>
          {index ? `${index.chunks.length.toLocaleString('pl-PL')} artykułów` : 'Wczytywanie indeksu…'} · {GUIDES.length} procedur ·{' '}
          {TEMPLATES.length} wzorów
        </p>
        {query ? (
          <button type="button" className="btn btn-quiet" onClick={clear}>
            Wyczyść
          </button>
        ) : null}
      </div>

      <HighRiskBanner categories={risks} />

      {error ? <LoadErrorNotice error={error} onRetry={load} subject="indeksu wyszukiwania" /> : null}

      {!index && !error ? <p className="loading">Wczytywanie artykułów do wyszukiwania…</p> : null}

      {query && index ? (
        <>
          <p className="small muted" role="status" aria-live="polite">
            {hits.length} przepisów · {guideHits.length} procedur · {templateHits.length} wzorów dla „{query}” · {elapsed} ms
          </p>

          <AnswerFrame
            query={query}
            hits={answerHits}
            guideHits={guideHits}
            templateHits={templateHits}
            corpus={corpus}
            elapsed={elapsed}
          />

          {hasAny ? (
            <>
              {hits.length > 0 && (typeFilter === 'all' || typeFilter === 'acts') ? (
                <section aria-labelledby="results-title" style={{ marginTop: '2rem' }}>
                  <div className="rule" />
                  <h2 id="results-title">Przepisy ({hits.length})</h2>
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
              ) : null}

              {guideHits.length > 0 && (typeFilter === 'all' || typeFilter === 'guides') ? (
                <section aria-labelledby="guides-results" style={{ marginTop: '2rem' }}>
                  <div className="rule" />
                  <h2 id="guides-results">Procedury ({guideHits.length})</h2>
                  <div className="grid grid-2">
                    {guideHits.slice(0, 8).map((hit) => (
                      <Link key={hit.item.id} to={`/procedury/${hit.item.id}`} className="card card-link">
                        <div className="tag-row">
                          <span className="tag tag-accent">{hit.item.domain}</span>
                          <RiskBadge risk={hit.item.risk} />
                        </div>
                        <h3 style={{ marginTop: '0.6rem' }}>{hit.item.title}</h3>
                        <p className="small" style={{ color: 'var(--ink-soft)' }}>
                          {hit.item.problem}
                        </p>
                        <p className="small muted" style={{ marginBottom: 0 }}>
                          Organ: {hit.item.authority}
                        </p>
                      </Link>
                    ))}
                  </div>
                </section>
              ) : null}

              {templateHits.length > 0 && (typeFilter === 'all' || typeFilter === 'templates') ? (
                <section aria-labelledby="templates-results" style={{ marginTop: '2rem' }}>
                  <div className="rule" />
                  <div className="result-group-heading">
                    <h2 id="templates-results">Wzory pism ({templateHits.length})</h2>
                    <Link to={`/katalog-pism?q=${encodeURIComponent(query)}`}>Szukaj w katalogu pism →</Link>
                  </div>
                  <div className="grid grid-2">
                    {templateHits.slice(0, 8).map((hit) => (
                      <Link key={hit.item.id} to={`/wzory/${hit.item.id}`} className="card card-link">
                        <div className="tag-row">
                          <span className="tag tag-accent">{hit.item.category}</span>
                          <RiskBadge risk={hit.item.risk} />
                          <span className="tag">wersja {hit.item.version}</span>
                        </div>
                        <h3 style={{ marginTop: '0.6rem' }}>{hit.item.title}</h3>
                        <p className="small" style={{ color: 'var(--ink-soft)' }}>
                          {hit.item.description}
                        </p>
                        <p className="small muted" style={{ marginBottom: 0 }}>
                          Organ: {hit.item.authority} · Termin: {hit.item.deadline}
                        </p>
                      </Link>
                    ))}
                  </div>
                </section>
              ) : null}
            </>
          ) : (
            <div className="empty-state" style={{ marginTop: '1.5rem' }}>
              <h2>Brak wystarczającej podstawy w korpusie</h2>
              <p>
                Nie znaleziono artykułu, procedury ani wzoru, który wystarczająco odpowiada zapytaniu. ePapug nie
                uzupełnia tej luki wiedzą ogólną. Zmień frazę, wskaż akt albo skonsultuj się z prawnikiem.
              </p>
              <div className="btn-row" style={{ justifyContent: 'center' }}>
                <Link className="btn btn-secondary" to="/akty">
                  Przejdź do aktów
                </Link>
                <Link className="btn btn-secondary" to="/procedury">
                  Przejdź do procedur
                </Link>
                <Link className="btn btn-secondary" to="/sprawy-karne">
                  Sprawy karne
                </Link>
              </div>
            </div>
          )}
        </>
      ) : null}

      {!query ? (
        <>
          <div className="grid grid-2" style={{ marginTop: '1.5rem' }}>
            <div className="card">
              <h2>Przykłady zapytań</h2>
              <ul>
                {[
                  'sprawa karna',
                  'zawiadomienie o przestępstwie',
                  'dostęp do akt karnych',
                  'art. 415 kc',
                  'rozwiązanie umowy o pracę',
                  'reklamacja konsument',
                  'odwołanie od decyzji'
                ].map((example) => (
                  <li key={example}>
                    <button type="button" className="btn btn-quiet" onClick={() => runSearch(example)}>
                      {example}
                    </button>
                  </li>
                ))}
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
              <Link className="btn btn-secondary" to="/sprawy-karne">
                Otwórz kolekcję „Sprawy karne”
              </Link>
            </div>
          </div>
          <div className="banner" style={{ marginTop: '1rem' }}>
            <h2>Szukasz wniosku do sprawy karnej?</h2>
            <p>
              Zawiadomienie o przestępstwie, dostęp do akt, zażalenia, obrońca, zatrzymanie i sprzeciw od wyroku
              nakazowego są w kolekcji <Link to="/sprawy-karne">Sprawy karne</Link>. To wzory i procedury, nie porada
              prawna.
            </p>
          </div>
        </>
      ) : null}
    </>
  );
}
