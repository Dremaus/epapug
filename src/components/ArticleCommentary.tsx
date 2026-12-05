import { Link } from 'react-router-dom';
import type {
  ArticleCommentaryEntry,
  CommentarySource,
  CommentaryStatus,
  OpenCommentaryEntry,
  OpenCommentarySource
} from '../lib/types';

const STATUS_LABEL: Record<CommentaryStatus, string> = {
  expert: 'Komentarz ekspercki',
  official: 'Objaśnienie urzędowe',
  case_law: 'Orzecznictwo',
  pointer: 'Wskazanie publikacji (zakres)'
};

const TIER_LABEL: Record<CommentarySource['tier'], string> = {
  expert: 'publikacja ekspercka',
  official: 'źródło urzędowe',
  case_law: 'orzecznictwo',
  pointer: 'wskazanie'
};

const APACHE_URL = '/licenses/Apache-2.0.txt';

function SourceCard({ source }: { source: CommentarySource }) {
  const meta = [source.author, source.institution, source.year].filter(Boolean).join(' · ');
  return (
    <li className="commentary-source">
      <div className="commentary-source-head">
        <a href={source.url} target="_blank" rel="noreferrer">
          {source.title}
        </a>
        <span className="commentary-badge">{TIER_LABEL[source.tier]}</span>
        {source.scope === 'range' ? <span className="commentary-badge commentary-badge-muted">zakres</span> : null}
      </div>
      {meta ? <p className="small muted commentary-meta">{meta}</p> : null}
      {source.scope === 'range' ? (
        <p className="small commentary-scope">
          Źródło wskazane dla: <span className="mono">{source.matched}</span>. Publikacja obejmuje ten obszar, ale nie
          mamy tezy dotyczącej wyłącznie tego artykułu.
        </p>
      ) : null}
      <blockquote className="commentary-quote">{source.quote}</blockquote>
      {source.analysis ? <p className="small">{source.analysis}</p> : null}
      {source.limitations ? <p className="small muted">Ograniczenia: {source.limitations}</p> : null}
      <p className="small">
        <a href={source.url} target="_blank" rel="noreferrer">
          Otwórz źródło
        </a>
        {source.doiIsbn ? <span className="muted"> · {source.doiIsbn}</span> : null}
      </p>
    </li>
  );
}

function OpenCommentary({
  entry,
  source
}: {
  entry: OpenCommentaryEntry;
  source: OpenCommentarySource;
}) {
  const paragraphs = entry.text.split(/\n{2,}/).filter(Boolean);
  return (
    <section className="commentary-open" aria-label="Komentarz otwarty">
      <div className="commentary-source-head">
        <h4>Komentarz otwarty</h4>
        <span className="commentary-badge">Apache-2.0</span>
      </div>
      <p className="small muted commentary-meta">
        {source.author} · {source.name} · {entry.heading} · {entry.chapter}
      </p>
      <p className="small muted">{source.note}</p>
      <div className="commentary-open-text">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      <p className="small">
        <a href={entry.url} target="_blank" rel="noreferrer">
          Otwórz komentarz w źródle
        </a>
        {' · '}
        <a href={APACHE_URL} target="_blank" rel="noreferrer">
          Licencja Apache-2.0
        </a>
        {' · '}
        <a href={source.url} target="_blank" rel="noreferrer">
          Open Commentary
        </a>
      </p>
    </section>
  );
}

/**
 * Panel komentarza przy każdym artykule.
 *
 * Trzy warstwy są rozdzielone:
 *  1. wskazania z rejestru źródeł eksperckich/urzędowych,
 *  2. otwarty komentarz Apache-2.0 (adwokat + AI, bez recenzji),
 *  3. jawna luka, jeśli nie ma ani jednego, ani drugiego.
 */
export function ArticleCommentary({
  entry,
  openEntry,
  openSource,
  actShort,
  articleNumber,
  sourceUrl,
  registryState = 'ready',
  openState = 'ready'
}: {
  entry?: ArticleCommentaryEntry;
  openEntry?: OpenCommentaryEntry;
  openSource?: OpenCommentarySource;
  actShort: string;
  articleNumber: string;
  sourceUrl: string;
  registryState?: 'loading' | 'ready' | 'error';
  openState?: 'loading' | 'ready' | 'error';
}) {
  const sources = entry?.sources ?? [];
  const status = entry?.status;
  const label =
    registryState === 'loading'
      ? 'Wczytywanie rejestru'
      : registryState === 'error'
        ? 'Rejestr niedostępny'
        : status
          ? STATUS_LABEL[status]
          : openEntry
            ? 'Komentarz otwarty'
            : openState === 'loading'
              ? 'Komentarz otwarty — wczytywanie'
              : openState === 'error'
                ? 'Komentarz otwarty — błąd'
                : 'Brak komentarza';
  const count = registryState === 'ready' && sources.length ? ` (${sources.length})` : '';

  return (
    <details className={`commentary no-print${entry || openEntry || registryState !== 'ready' ? '' : ' commentary-empty'}`}>
      <summary>
        <span>Komentarz i źródła</span>
        <span className="commentary-status">
          {label}
          {count}
        </span>
      </summary>

      {registryState !== 'ready' ? (
        <div className="commentary-gap">
          <p>
            {registryState === 'loading'
              ? 'Wczytywanie rejestru komentarzy…'
              : 'Nie udało się wczytać rejestru komentarzy. To błąd techniczny, nie brak źródła dla tego artykułu.'}
          </p>
          <p className="small">
            <Link to="/komentarze">Otwórz stronę rejestru komentarzy</Link>
          </p>
        </div>
      ) : (
        <>
          {entry ? (
            <>
              <p className="small muted commentary-intro">
                Wskazania z rejestru źródeł dla {actShort}, art. {articleNumber}. Nie kopiujemy treści publikacji.
                Sprawdź cytat, zakres i ograniczenia przed użyciem.
              </p>
              <ul className="commentary-list">
                {sources.map((source) => (
                  <SourceCard key={source.id} source={source} />
                ))}
              </ul>
            </>
          ) : null}

          {openEntry && openSource ? <OpenCommentary entry={openEntry} source={openSource} /> : null}

          {!entry && !openEntry ? (
            <div className="commentary-gap">
              {openState === 'loading' ? (
                <p>Wczytywanie komentarza otwartego…</p>
              ) : openState === 'error' ? (
                <p>
                  Nie udało się wczytać komentarza otwartego. To błąd techniczny, nie brak komentarza dla tego
                  artykułu.
                </p>
              ) : (
                <>
                  <p>
                    Dla tego artykułu nie mamy ani wskazania z rejestru źródeł, ani komentarza otwartego. To luka w
                    pokryciu, a nie twierdzenie, że komentarz nie istnieje.
                  </p>
                  <p className="small muted">
                    Nie uzupełniamy braków tekstem generowanym na żądanie. Otwarty komentarz jest oznaczony jako źródło
                    wtórne i nie zastępuje publikacji recenzowanej.
                  </p>
                </>
              )}
              <p className="small">
                <Link to="/komentarze">Jak działa warstwa komentarzy</Link>
                {' · '}
                <a href={sourceUrl} target="_blank" rel="noreferrer">
                  Rekord źródłowy aktu w ISAP
                </a>
              </p>
            </div>
          ) : null}
        </>
      )}
    </details>
  );
}
