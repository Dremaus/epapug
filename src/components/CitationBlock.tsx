import { Link } from 'react-router-dom';
import type { Citation } from '../lib/types';

export function articleAnchor(article: string): string | null {
  const m = /(\d+\s*[a-z]?)/i.exec(article);
  return m ? `art-${m[1].replace(/\s+/g, '').toLowerCase()}` : null;
}

export default function CitationBlock({ citation, compact = false }: { citation: Citation; compact?: boolean }) {
  const anchor = articleAnchor(citation.article);
  return (
    <div className="citation">
      <div>
        <strong>{citation.actShort}</strong>, art. {citation.article}
        {citation.version ? <span> · {citation.version}</span> : null}
      </div>
      {citation.quote ? <blockquote>{citation.quote}</blockquote> : null}
      {!compact ? (
        <div className="small">
          <Link to={`/akty/${citation.actSlug}${anchor ? `#${anchor}` : ''}`}>Pokaż tekst przepisu</Link>
          {citation.sourceUrl ? (
            <>
              {' · '}
              <a href={citation.sourceUrl} target="_blank" rel="noreferrer">
                Źródło zewnętrzne
              </a>
            </>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
