import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { GUIDES } from '../data/guides';
import CitationBlock from '../components/CitationBlock';
import HighRiskBanner from '../components/HighRiskBanner';
import RiskBadge from '../components/RiskBadge';
import NextSteps from '../components/NextSteps';
import { explicitTemplateIds, relatedTemplatesForGuide } from '../data/relations';
import { COLLECTIONS, collectionPath } from '../data/collections';
import { completeTutorialStep } from '../tutorial/progress';


export default function GuidePage() {
  const { id } = useParams();
  const guide = GUIDES.find((g) => g.id === id);

  useEffect(() => {
    if (guide) completeTutorialStep('open-guide');
  }, [guide]);

  if (!guide) {
    return (
      <div className="empty-state">
        <h1>Nie znaleziono procedury</h1>
        <p>Sprawdź adres lub wróć do listy procedur.</p>
        <Link className="btn" to="/procedury">
          Wróć do procedur
        </Link>
      </div>
    );
  }

  const relatedTemplates = relatedTemplatesForGuide(guide);
  const explicit = new Set(explicitTemplateIds(guide));
  const collection = COLLECTIONS.find((c) => c.guideDomains.includes(guide.domain));

  return (
    <>
      <nav aria-label="Ścieżka" className="small muted" style={{ marginBottom: '0.6rem' }}>
        <Link to="/procedury">Procedury</Link> / {guide.title}
      </nav>

      <div className="tag-row">
        <span className="tag tag-accent">{guide.audience}</span>
        <span className="tag">{guide.domain}</span>
        <RiskBadge risk={guide.risk} />
      </div>
      <h1 style={{ marginTop: '0.6rem' }}>{guide.title}</h1>
      <p className="lede">{guide.problem}</p>

      {guide.risk === 'high' ? (
        <HighRiskBanner categories={['sprawa wysokiego ryzyka — wymaga weryfikacji prawnika']} />
      ) : null}

      <div className="grid grid-2" style={{ marginTop: '1.2rem' }}>
        <div className="card">
          <h2>Najważniejsze informacje</h2>
          <table className="meta-table">
            <tbody>
              <tr>
                <th>Właściwy organ / sąd</th>
                <td>{guide.authority}</td>
              </tr>
              <tr>
                <th>Termin</th>
                <td>{guide.deadline}</td>
              </tr>
              <tr>
                <th>Opłata</th>
                <td>{guide.fee}</td>
              </tr>
              <tr>
                <th>Forma</th>
                <td>{guide.form}</td>
              </tr>
              <tr>
                <th>Tryb odwoławczy</th>
                <td>{guide.appeal}</td>
              </tr>
              <tr>
                <th>Weryfikacja</th>
                <td>{guide.updatedAt}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="card">
          <h2>Ryzyka i ograniczenia</h2>
          <ul>
            {guide.risks.map((risk) => (
              <li key={risk}>{risk}</li>
            ))}
          </ul>
          <p className="small muted" style={{ marginBottom: 0 }}>
            Opis nie uwzględnia Twojego stanu faktycznego. Termin liczony jest wg przepisów, ale jego zachowanie zależy od
            sposobu doręczenia i innych okoliczności.
          </p>
        </div>
      </div>

      <section data-tour="guide-steps" tabIndex={-1} style={{ marginTop: '2rem' }} aria-labelledby="steps-title">
        <div className="rule" />
        <p className="eyebrow">Krok po kroku</p>
        <h2 id="steps-title">Co obejmuje procedura</h2>
        <ol className="steps">
          {guide.steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
              {step.citation ? <CitationBlock citation={step.citation} compact /> : null}
            </li>
          ))}
        </ol>
      </section>

      <section className="card" style={{ marginTop: '1.4rem' }} aria-labelledby="basis-title">
        <h2 id="basis-title">Podstawa prawna</h2>
        <p className="small muted">
          Wskazujemy przepisy, na których opiera się procedura. Każdy odnośnik prowadzi do tekstu w korpusie lub do
          oficjalnego źródła zewnętrznego.
        </p>
        {guide.citations.map((citation, i) => (
          <CitationBlock key={`${citation.actSlug}-${citation.article}-${i}`} citation={citation} />
        ))}
      </section>

      <div className="grid grid-2" style={{ marginTop: '1rem' }}>
        <div className="card">
          <h2>Co dalej</h2>
          <ul>
            <li>Zweryfikuj właściwy organ i termin w aktualnym tekście przepisu.</li>
            <li>Przygotuj komplet dokumentów i załączników.</li>
            <li>Skonsultuj się z prawnikiem, jeśli sprawa jest sporna lub wysokiego ryzyka.</li>
            <li>
              Sprawdź <Link to="/terminy">kalkulator terminów</Link>.
            </li>
          </ul>
        </div>
        <div className="card">
          <h2>Powiązane wzory</h2>
          {relatedTemplates.length > 0 ? (
            <ul>
              {relatedTemplates.map((t) => (
                <li key={t.id}>
                  <Link to={`/wzory/${t.id}`}>{t.title}</Link>
                  <span className="small muted"> — {explicit.has(t.id) ? 'wzór do tej procedury' : `ta sama dziedzina (${t.category})`}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="small muted">Brak wzoru do tej procedury — to luka, nie atrapa.</p>
          )}
          {collection ? (
            <Link className="btn btn-secondary" to={collectionPath(collection.id)}>
              Kolekcja „{collection.title}”
            </Link>
          ) : null}
        </div>
      </div>

      <NextSteps domain={guide.domain} />

      <p className="small muted" style={{ marginTop: '1.4rem' }}>
        To nie jest porada prawna. ePapug nie ocenia szans i nie przewiduje wyniku sprawy. W zagrożeniu życia dzwoń pod{' '}
        <a href="tel:112">112</a>.
      </p>
    </>
  );
}
