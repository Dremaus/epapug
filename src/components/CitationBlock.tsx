import { Link } from 'react-router-dom';
import type { Citation } from '../lib/types';

export function articleAnchor(article: string): string | null {
  const m = /(\d+\s*[a-z]*)/i.exec(article);
  return m ? `art-${m[1].replace(/\s+/g, '').toLowerCase()}` : null;
}

export default function CitationBlock({ citation, compact = false }: { citation: Citation; compact?: boolean }) {
  const anchor = articleAnchor(citation.article);
  const isRule = citation.actShort.toLowerCase().includes('regulamin');
  return (
    <div className="citation">
      <div>
        <strong>{citation.actShort}</strong>
        {isRule ? ', Rule ' : ', art. '}
        {citation.article}
        {citation.version ? <span> · {citation.version}</span> : null}
      </div>
      {citation.quote ? <blockquote>{citation.quote}</blockquote> : null}
      {!compact ? (
        <div className="small">
          {citation.actSlug ? (
            <Link to={`/akty/${citation.actSlug}${anchor ? `#${anchor}` : ''}`}>Pokaż tekst przepisu</Link>
          ) : null}
          {citation.sourceUrl ? (
            <>
              {citation.actSlug ? ' · ' : null}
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
