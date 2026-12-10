import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { formatDate, formatDateTime, loadAct, loadCommentaries, loadOpenCommentary } from '../lib/corpus';
import type { ActRecord, CommentariesFile, OpenCommentaryActFile } from '../lib/types';
import { RelatedActs } from '../components/RelatedActs';
import { ArticleCommentary } from '../components/ArticleCommentary';
import LoadErrorNotice from '../components/LoadErrorNotice';
import { completeTutorialStep } from '../tutorial/progress';
import { appendAudit } from '../lib/disclaimer';

function downloadJson(act: ActRecord) {
  const blob = new Blob([JSON.stringify(act, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${act.slug}-${act.validFrom ?? 'tekst'}.json`;
  a.click();
  URL.revokeObjectURL(url);
  appendAudit('act_export_json', { slug: act.slug, validFrom: act.validFrom });
}

export default function ActPage() {
  const { slug } = useParams();
  const location = useLocation();
  const [act, setAct] = useState<ActRecord | null>(null);
  const [commentaries, setCommentaries] = useState<CommentariesFile | null>(null);
  const [commentaryState, setCommentaryState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [openCommentary, setOpenCommentary] = useState<OpenCommentaryActFile | null>(null);
  const [openCommentaryState, setOpenCommentaryState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [error, setError] = useState<unknown>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(150);
  const [copied, setCopied] = useState('');
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!slug) return;
    setAct(null);
    setError('');
    setLimit(150);
    loadAct(slug)
      .then(setAct)
      .catch((e: unknown) => setError(e));
  }, [slug, reloadKey]);

  useEffect(() => {
    let active = true;
    loadCommentaries()
      .then((data) => {
        if (!active) return;
        setCommentaries(data);
        setCommentaryState('ready');
      })
      .catch(() => {
        if (!active) return;
        setCommentaries(null);
        setCommentaryState('error');
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    setOpenCommentary(null);
    setOpenCommentaryState('loading');
    loadOpenCommentary(slug)
      .then((data) => {
        if (!active) return;
        setOpenCommentary(data);
        setOpenCommentaryState('ready');
      })
      .catch(() => {
        if (!active) return;
        setOpenCommentary(null);
        setOpenCommentaryState('error');
      });
    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    if (!act || !location.hash) return;
    const id = decodeURIComponent(location.hash.slice(1));
    const idx = act.articles.findIndex((a) => `art-${a.numberBase}${a.numberSuffix}` === id);
    if (idx >= 150) setLimit(idx + 1);
  }, [act, location.hash]);

  useEffect(() => {
    if (!act || !location.hash) return;
    const id = decodeURIComponent(location.hash.slice(1));
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ block: 'start' });
  }, [act, location.hash, limit]);

  const filtered = useMemo(() => {
    if (!act) return [];
    const q = query.trim().toLowerCase();
    if (!q) return act.articles;
    return act.articles.filter((a) => `${a.number} ${a.path.join(' ')} ${a.text}`.toLowerCase().includes(q));
  }, [act, query]);

  const toc = useMemo(() => {
    if (!act) return [];
    const seen = new Set<string>();
    const out: { label: string; id: string }[] = [];
    for (const a of act.articles) {
      const label = a.path.join(' · ') || 'Treść aktu';
      if (!seen.has(label)) {
        seen.add(label);
        out.push({ label, id: a.id });
      }
    }
    return out;
  }, [act]);

  async function copyCitation() {
    if (!act) return;
    const text = `${act.shortTitle} (${act.displayAddress ?? act.eli}), stan prawny na ${formatDate(act.validFrom)}. Źródło: api.sejm.gov.pl/eli/${act.eli}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied('Skopiowano cytat aktu.');
      appendAudit('citation_copy', { slug: act.slug });
    } catch {
      setCopied('Nie udało się skopiować. Zaznacz tekst ręcznie.');
    }
  }

  if (error) {
    return (
      <div>
        <h1>Nie można wczytać aktu</h1>
        <LoadErrorNotice error={error} onRetry={() => setReloadKey((key) => key + 1)} subject="aktu" />
        <p>
          <Link to="/akty">Wróć do listy aktów</Link>
        </p>
      </div>
    );
  }

  if (!act) return <p className="loading">Wczytywanie aktu…</p>;

  const commentaryStats = commentaries?.actStats[act.slug];
  const commentaryRows = commentaries?.byAct[act.slug];
  const openRows = openCommentary?.articles;
  const openCount = openRows ? Object.keys(openRows).length : 0;

  return (
    <>
      <nav aria-label="Ścieżka" className="small muted" style={{ marginBottom: '0.6rem' }}>
        <Link to="/akty">Akty</Link> / {act.shortTitle}
      </nav>

      <header className="act-head">
        <p className="eyebrow">{act.displayAddress ?? act.eli}</p>
        <h1>{act.shortTitle}</h1>
        <p style={{ maxWidth: '70ch', color: 'var(--ink-soft)' }}>{act.title}</p>
        <div className="act-meta">
          <span>
            Stan prawny: <strong>{formatDate(act.validFrom)}</strong>
          </span>
          <span>
            Tekst jednolity: <strong>{act.textSourceAddress ?? '—'}</strong>
          </span>
          <span>
            Artykułów: <strong>{act.articleCount}</strong>
          </span>
          <span>
            Pobrano: <strong>{formatDate(act.accessedAt)}</strong>
          </span>
        </div>
      </header>

      <div className="banner">
        <h2>Źródło i ograniczenia tekstu</h2>
        <p>
          Tekst pochodzi z <a data-tour="act-source" onClick={() => completeTutorialStep('open-source')} href={act.sourceTextUrl} target="_blank" rel="noreferrer">oficjalnego pliku ISAP</a> (
          {act.textKind === 'pdf-tekst-jednolity' ? 'tekst jednolity' : act.textKind}). Zapis: <span className="mono">{act.contentHash.slice(0, 23)}…</span>. Ekstrakcja z PDF może pozostawić artefakty łamania linii. W razie wątpliwości porównaj z plikiem źródłowym. To nie jest wersja historyczna z każdej daty — pokazujemy tekst jednolity i metadane nowelizacji.
        </p>
      </div>

      <div className="act-toolbar no-print">
        <button className="btn btn-secondary" type="button" onClick={() => window.print()}>
          Drukuj / PDF
        </button>
        <button className="btn btn-secondary" type="button" onClick={() => downloadJson(act)}>
          Eksport JSON
        </button>
        <button className="btn btn-secondary" type="button" onClick={copyCitation}>
          Kopiuj cytat aktu
        </button>
        <a className="btn btn-quiet" href={act.sourceUrl} target="_blank" rel="noreferrer">
          Pokaż rekord źródłowy
        </a>
        {copied ? (
          <span className="small" role="status">
            {copied}
          </span>
        ) : null}
      </div>

      <RelatedActs slug={act.slug} key={act.slug} />

      {commentaryStats ? (
        <div className="banner">
          <h2>Komentarze do artykułów</h2>
          <p>
            Konkretne wskazanie źródła eksperckiego lub urzędowego mamy dla{' '}
            <strong>{commentaryStats.withSpecific}</strong> z {commentaryStats.totalArticles} artykułów tego aktu.
            {commentaryStats.pointerOnly > 0 ? (
              <> Kolejne {commentaryStats.pointerOnly} mają wyłącznie wskazanie zakresu publikacji.</>
            ) : null}
          </p>
          {openCommentaryState === 'ready' ? (
            <p>
              Otwarty komentarz (Apache-2.0) jest dla <strong>{openCount}</strong> z {act.articleCount} artykułów.
              To źródło wtórne: opracowanie adwokata z użyciem AI, bez recenzji naukowej.
            </p>
          ) : null}
          <p className="small">
            <Link to="/komentarze">Metodyka i pełne pokrycie</Link>
          </p>
        </div>
      ) : null}

      <div className="act-layout">
        <aside className="toc no-print" aria-label="Spis treści aktu">
          <h2>Spis treści</h2>
          {act.articles.length > 400 ? (
            <p className="small muted">Akt ma {act.articles.length} artykułów. Spis pokazuje jednostki redakcyjne.</p>
          ) : null}
          <ul>
            {toc.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(item.id)?.scrollIntoView({ block: 'start' });
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="rule" />
          <h2>Nowelizacje</h2>
          <p className="small muted">
            Metadane aktów zmieniających z API Sejmu. Data oznacza wejście w życie, jeśli została podana.
          </p>
          <ul className="timeline">
            {act.amendments
              .filter((a) => a.group.toLowerCase().includes('zmienia'))
              .slice(0, 12)
              .map((a) => (
                <li key={`${a.eli}-${a.date}`}>
                  <time>{a.date ?? 'brak daty'}</time>
                  <span className="mono">{a.eli}</span>
                </li>
              ))}
          </ul>
          {act.amendments.filter((a) => a.group.toLowerCase().includes('zmienia')).length > 12 ? (
            <p className="small muted">…i więcej w rekordzie źródłowym.</p>
          ) : null}
        </aside>

        <div ref={contentRef}>
          <div className="filters no-print" style={{ marginTop: 0 }}>
            <div className="field field-wide">
              <label htmlFor="act-search">Szukaj w tym akcie</label>
              <input
                id="act-search"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setLimit(150);
                }}
                placeholder="np. odwołanie, termin, kara"
              />
            </div>
            <p className="small muted" style={{ margin: 0 }}>
              {filtered.length} z {act.articles.length} artykułów
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <h2>Brak artykułów dla tej frazy</h2>
              <p>Zmień frazę albo przejrzyj spis treści.</p>
            </div>
          ) : (
            <>
              <div className="article-list">
                {filtered.slice(0, limit).map((a) => (
                  <article className="article" id={`art-${a.numberBase}${a.numberSuffix}`} key={a.id}>
                    <div className="article-head">
                      <div>
                        <span className="article-number">Art. {a.number}.</span>
                        {a.path.length ? <div className="article-path">{a.path.join(' · ')}</div> : null}
                      </div>
                      <a
                        className="small no-print"
                        href={`#art-${a.numberBase}${a.numberSuffix}`}
                        onClick={(e) => {
                          e.preventDefault();
                          void navigator.clipboard.writeText(
                            `${act.shortTitle}, art. ${a.number} (${act.displayAddress ?? act.eli}), stan na ${formatDate(act.validFrom)}`
                          );
                        }}
                      >
                        kopiuj cytat
                      </a>
                    </div>
                    <p className="article-text">{a.text}</p>
                    <ArticleCommentary
                      entry={commentaryRows?.[`${a.numberBase}${a.numberSuffix}`]}
                      openEntry={openRows?.[`${a.numberBase}${a.numberSuffix}`]}
                      openSource={openCommentary?.source}
                      actShort={act.shortTitle}
                      articleNumber={a.number}
                      sourceUrl={act.sourceUrl}
                      registryState={commentaryState}
                      openState={openCommentaryState}
                    />
                  </article>
                ))}
              </div>
              {filtered.length > limit ? (
                <div className="btn-row" style={{ marginTop: '1.2rem' }}>
                  <button className="btn btn-secondary" type="button" onClick={() => setLimit((l) => l + 200)}>
                    Pokaż kolejne artykuły ({filtered.length - limit})
                  </button>
                </div>
              ) : null}
            </>
          )}

          <div className="print-only" style={{ marginTop: '2rem', fontSize: '0.8rem' }}>
            <p>
              ePapug — wydruk informacyjny. {act.shortTitle}, {act.displayAddress}, stan prawny na {formatDate(act.validFrom)}.
              Źródło: {act.sourceTextUrl}. Wygenerowano {formatDateTime(new Date().toISOString())}.
            </p>
            <p>
              To nie jest porada prawna. Przed złożeniem pisma lub wniesieniem środka zaskarżenia skonsultuj się z
              prawnikiem. W zagrożeniu życia dzwoń pod 112.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
