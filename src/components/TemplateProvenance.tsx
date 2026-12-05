import { Link } from 'react-router-dom';
import type { CorpusState } from '../data/corpus-state';
import type { ReviewStatus } from '../lib/types';

interface Props {
  review: ReviewStatus;
  reviewer?: string;
  reviewedAt?: string;
  editedAt: string;
  corpus: CorpusState | null;
  corpusError: string;
}

/** Pochodzenie wzoru: status przeglądu prawnika i stan korpusu, z którego pochodzą cytowane przepisy. */
export default function TemplateProvenance({ review, reviewer, reviewedAt, editedAt, corpus, corpusError }: Props) {
  return (
    <section aria-labelledby="provenance-title" className="card provenance">
      <h2 id="provenance-title">Pochodzenie wzoru</h2>
      <dl className="catalog-meta">
        <div>
          <dt>Przegląd prawnika</dt>
          <dd>
            {review === 'przejrzany' ? (
              <span className="tag tag-accent">przejrzany — {reviewer}, {reviewedAt}</span>
            ) : (
              <>
                <span className="tag review-tag">nieprzejrzany przez prawnika</span>{' '}
                <span className="small">Wzór redakcyjny ePapug. Nikt z uprawnieniami zawodowymi go nie zatwierdził.</span>
              </>
            )}
          </dd>
        </div>
        <div>
          <dt>Redakcja</dt>
          <dd>{editedAt}</dd>
        </div>
        <div>
          <dt>Stan korpusu</dt>
          <dd>
            {corpusError ? (
              <span>Nie udało się wczytać daty korpusu: {corpusError}</span>
            ) : !corpus ? (
              <span role="status">Wczytywanie daty korpusu…</span>
            ) : (
              <ul className="provenance-list">
                {corpus.acts.map((a) => (
                  <li key={a.slug}>
                    <Link to={`/akty/${a.slug}`}>{a.actShort}</Link>: tekst jednolity {a.address}, stan prawny z {a.validFrom}, pobrano{' '}
                    {a.accessedAt}
                  </li>
                ))}
                {corpus.external ? <li>Źródło zewnętrzne poza korpusem (EUR-Lex) — sprawdź wersję u źródła.</li> : null}
                {corpus.missing.length ? <li>Brak w korpusie: {corpus.missing.join(', ')}.</li> : null}
              </ul>
            )}
          </dd>
        </div>
      </dl>
      <p className="small" style={{ marginBottom: 0 }}>
        Przepisy mogły się zmienić po dacie stanu korpusu. Przed użyciem sprawdź aktualny tekst w ISAP.
      </p>
    </section>
  );
}
