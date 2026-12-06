import type { CaseAnchor } from '../lib/types';

/**
 * Publiczne rozstrzygnięcia podobnego instrumentu. To nie jest przegląd wzoru,
 * opinia prawna ani obietnica wyniku. Każdy wpis mówi, co pokazuje i czego
 * nie dowodzi.
 */
export default function CaseAnchors({ anchors }: { anchors: CaseAnchor[] }) {
  if (!anchors.length) return null;
  return (
    <section className="case-anchors" aria-labelledby="case-anchors-title">
      <p className="eyebrow">Kontekst, nie ocena</p>
      <h2 id="case-anchors-title">Opisane rozstrzygnięcia</h2>
      <p className="banner banner-warn">
        To publicznie opisane sprawy, w których użyto podobnego instrumentu. Nie są przeglądem tego wzoru, nie
        potwierdzają jego poprawności i nie oznaczają, że podobna sprawa zakończy się tak samo. Wynik zależy od faktów,
        dowodów, organu i prawa właściwego w danej sprawie.
      </p>
      <ul className="case-anchor-list">
        {anchors.map((a) => (
          <li key={a.id} className="case-anchor">
            <div className="case-anchor-meta">
              <strong>{a.label}</strong>
              <span className="tag">{a.court}</span>
              <span className="mono">{a.caseRef}</span>
              <time dateTime={a.date}>{a.date}</time>
            </div>
            <p className="case-anchor-outcome">{a.outcome}</p>
            <p>{a.summary}</p>
            <p className="small">
              <strong>Co to pokazuje:</strong> {a.proves}
            </p>
            <p className="small">
              <strong>Czego to nie dowodzi:</strong> {a.doesNotProve}
            </p>
            <a href={a.url} target="_blank" rel="noreferrer">
              Źródło publiczne
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
