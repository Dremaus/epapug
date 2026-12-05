import { Link, useParams } from 'react-router-dom';
import { GUIDES } from '../data/guides';
import { TEMPLATES } from '../data/templates';
import CitationBlock from '../components/CitationBlock';
import HighRiskBanner from '../components/HighRiskBanner';
import RiskBadge from '../components/RiskBadge';

const TEMPLATE_MAP: Record<string, string> = {
  'odwolanie-decyzja-administracyjna': 'odwolanie-decyzja',
  'zazalenie-postanowienie': 'zazalenie-postanowienie',
  'przywrocenie-terminu': 'przywrocenie-terminu',
  'ponaglenie-bezczynnosc': 'ponaglenie',
  'informacja-publiczna': 'wniosek-informacja-publiczna',
  'zaswiadczenie-kpa': 'wniosek-zaswiadczenie',
  'reklamacja-konsumencka': 'reklamacja-konsumencka',
  'odstapienie-umowa-odleglosc': 'odstapienie-umowy',
  'rozwiazanie-umowy-o-prace': 'wypowiedzenie-praca',
  'wypowiedzenie-najmu': 'wypowiedzenie-najmu',
  'rodo-wniosek-dostep': 'wniosek-rodo',
  'wniosek-interpretacja-podatkowa': 'wniosek-interpretacja'
};

export default function GuidePage() {
  const { id } = useParams();
  const guide = GUIDES.find((g) => g.id === id);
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

  const templateId = TEMPLATE_MAP[guide.id];
  const template = TEMPLATES.find((t) => t.id === templateId);
  const domainMap: Record<string, string[]> = {
    administracyjne: ['Administracja'],
    karne: ['Karne'],
    praca: ['Praca'],
    konsumenckie: ['Konsument'],
    cywilne: ['Cywilne'],
    rodzinne: ['Rodzinne'],
    podatkowe: ['Podatki'],
    rodo: ['RODO'],
    gospodarcze: ['Gospodarcze']
  };
  const relatedTemplates = TEMPLATES.filter((t) => (domainMap[guide.domain] ?? []).includes(t.category)).slice(0, 5);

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

      <section style={{ marginTop: '2rem' }} aria-labelledby="steps-title">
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
          {template ? (
            <>
              <p>
                <strong>{template.title}</strong>
              </p>
              <Link className="btn btn-secondary" to={`/wzory/${template.id}`}>
                Otwórz wzór
              </Link>
            </>
          ) : null}
          {relatedTemplates.length > 0 ? (
            <ul style={{ marginTop: template ? '1rem' : 0 }}>
              {relatedTemplates
                .filter((t) => t.id !== template?.id)
                .map((t) => (
                  <li key={t.id}>
                    <Link to={`/wzory/${t.id}`}>{t.title}</Link>
                    <span className="small muted"> — {t.category}</span>
                  </li>
                ))}
            </ul>
          ) : null}
          {!template && relatedTemplates.length === 0 ? (
            <p className="small muted">Dla tej procedury nie ma jeszcze wzoru w bibliotece.</p>
          ) : null}
          {guide.domain === 'karne' ? (
            <Link className="btn btn-secondary" to="/sprawy-karne">
              Kolekcja „Sprawy karne”
            </Link>
          ) : null}
        </div>
      </div>

      <p className="small muted" style={{ marginTop: '1.4rem' }}>
        To nie jest porada prawna. ePapug nie ocenia szans i nie przewiduje wyniku sprawy. W zagrożeniu życia dzwoń pod{' '}
        <a href="tel:112">112</a>.
      </p>
    </>
  );
}
