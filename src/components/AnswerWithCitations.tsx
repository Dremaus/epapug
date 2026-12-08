import { Link } from 'react-router-dom';
import type { VersusWebCitation } from '../../packages/provider-contracts/src/contracts';

/** Kontrakt Versus 0.1.1: marker [n] wskazuje citations[n-1] (1-based). */
export default function AnswerWithCitations({
  answer,
  citations,
}: {
  answer: string;
  citations: VersusWebCitation[];
}) {
  const parts = answer.split(/(\[\d+\])/g);
  return (
    <p>
      {parts.map((part, index) => {
        const match = /^\[(\d+)\]$/.exec(part);
        if (!match) return part;
        const n = Number(match[1]);
        const citation = citations[n - 1];
        if (!citation) return part;
        const href = `/akty/${encodeURIComponent(citation.actSlug)}#art-${encodeURIComponent(citation.article)}`;
        return (
          <Link
            key={`${part}-${index}`}
            to={href}
            className="citation-marker"
            aria-label={`Cytat ${n}: ${citation.actSlug} art. ${citation.article}`}
          >
            [{n}]
          </Link>
        );
      })}
    </p>
  );
}
