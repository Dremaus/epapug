import { useState } from 'react';
import { Link } from 'react-router-dom';
import { calculateDeadline, formatPlDate, type DeadlineMode, type DeadlineResult, type DeadlineUnit } from '../lib/deadlines';
import CitationBlock from '../components/CitationBlock';
import { completeTutorialStep } from '../tutorial/progress';

export default function DeadlinesPage() {
  const [startDate, setStartDate] = useState('');
  const [amount, setAmount] = useState('14');
  const [unit, setUnit] = useState<DeadlineUnit>('dni');
  const [mode, setMode] = useState<DeadlineMode>('administracyjny');
  const [result, setResult] = useState<DeadlineResult | null>(null);
  const [error, setError] = useState('');

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setResult(null);
    try {
      const r = calculateDeadline({ startDate, amount: Number(amount), unit, mode });
      setResult(r);
      completeTutorialStep('count-deadline');
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <>
      <p className="eyebrow">Terminy</p>
      <h1>Kalkulator terminów</h1>
      <p className="lede">
        Policz termin ustawowy na podstawie daty początkowej i trybu. Kalkulator pokazuje założenia i przepisy, ale nie
        potwierdza, że termin został zachowany.
      </p>

      <div className="banner banner-danger">
        <h2>Termin zawity może zniweczyć sprawę</h2>
        <p>
          Nie traktuj wyniku jako gwarancji. Sposób doręczenia, nadanie pisma w placówce pocztowej, zawieszenie
          postępowania i inne okoliczności mogą zmienić bieg terminu. W sprawach wysokiego ryzyka skonsultuj się z
          prawnikiem; w zagrożeniu życia dzwoń pod <a href="tel:112">112</a>.
        </p>
      </div>

      <div className="grid grid-2" style={{ alignItems: 'start' }}>
        <form className="card" data-tour="deadline-form" tabIndex={-1} onSubmit={submit} aria-labelledby="calc-title">
          <h2 id="calc-title">Dane do obliczenia</h2>
          <div className="field" style={{ marginBottom: '0.9rem' }}>
            <label htmlFor="start-date">Data początkowa (np. doręczenie)</label>
            <input id="start-date" type="date" required value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            <span className="field-hint">Dzień początkowy nie jest wliczany do terminu w trybie cywilnym i administracyjnym.</span>
          </div>
          <div className="field" style={{ marginBottom: '0.9rem' }}>
            <label htmlFor="amount">Liczba jednostek</label>
            <input id="amount" type="number" min={1} max={3650} required value={amount} onChange={(e) => setAmount(e.target.value)} />
          </div>
          <div className="field" style={{ marginBottom: '0.9rem' }}>
            <label htmlFor="unit">Jednostka</label>
            <select id="unit" value={unit} disabled={mode === 'robocze'} onChange={(e) => setUnit(e.target.value as DeadlineUnit)}>
              <option value="dni">dni</option>
              <option value="tygodnie">tygodnie</option>
              <option value="miesiace">miesiące</option>
            </select>
          </div>
          <div className="field" style={{ marginBottom: '0.9rem' }}>
            <label htmlFor="mode">Tryb obliczania</label>
            <select
              id="mode"
              value={mode}
              onChange={(e) => {
                const next = e.target.value as DeadlineMode;
                setMode(next);
                if (next === 'robocze') setUnit('dni');
              }}
            >
              <option value="administracyjny">administracyjny (KPA)</option>
              <option value="cywilny">cywilny (KC)</option>
              <option value="robocze">dni robocze (tylko pomocniczo)</option>
            </select>
            <span className="field-hint">Wybierz tryb właściwy dla sprawy. Nie każdy termin administracyjny liczy się tak samo.</span>
          </div>
          <button className="btn" type="submit">
            Oblicz termin
          </button>
          {error ? (
            <p className="field-error" role="alert" style={{ marginTop: '0.7rem' }}>
              {error}
            </p>
          ) : null}
        </form>

        <section aria-labelledby="result-title" className="card">
          <h2 id="result-title">Wynik</h2>
          {!result ? (
            <p className="muted">Wypełnij formularz, aby zobaczyć datę i założenia.</p>
          ) : (
            <>
              <p className="eyebrow">Termin upływa</p>
              <p style={{ fontFamily: 'var(--serif)', fontSize: '1.8rem', lineHeight: 1.2, marginBottom: '0.3rem' }}>
                {formatPlDate(result.dueDate)}
              </p>
              <p className="mono">{result.dueDateIso}</p>

              <h3>Założenia</h3>
              <ul>
                {result.assumptions.map((a) => (
                  <li key={a} className="small">
                    {a}
                  </li>
                ))}
              </ul>

              <h3>Ostrzeżenia</h3>
              <ul>
                {result.warnings.map((w) => (
                  <li key={w} className="small" style={{ color: 'var(--danger)' }}>
                    {w}
                  </li>
                ))}
              </ul>

              <h3>Podstawa</h3>
              {result.legalBasis.map((b) => (
                <CitationBlock
                  key={`${b.actSlug}-${b.article}`}
                  citation={{ actSlug: b.actSlug, actShort: b.label, article: b.article }}
                  compact
                />
              ))}
            </>
          )}
        </section>
      </div>

      <section className="card" style={{ marginTop: '1rem' }}>
        <h2>Jak liczyć termin — bez skrótów</h2>
        <div className="grid grid-2">
          <div>
            <h3>Tryb administracyjny (KPA)</h3>
            <p className="small">
              Termin oznaczony w dniach kończy się z upływem ostatniego dnia. Jeżeli koniec terminu przypada na dzień
              ustawowo wolny od pracy, termin upływa następnego dnia roboczego. KPA przewiduje też szczególne skutki
              nadania pisma w placówce pocztowej — kalkulator ich nie ocenia.
            </p>
            <Link className="small" to="/akty/kpa#art-57">
              KPA art. 57 →
            </Link>
          </div>
          <div>
            <h3>Tryb cywilny (KC)</h3>
            <p className="small">
              Przy terminie oznaczonym w dniach nie uwzględnia się dnia początkowego. Koniec terminu przypadający na dzień
              ustawowo wolny od pracy przesuwa się na następny dzień roboczy. Terminy w miesiącach kończą się w dniu
              odpowiadającym dniowi początkowemu.
            </p>
            <Link className="small" to="/akty/kc#art-110">
              KC art. 110–116 →
            </Link>
          </div>
        </div>
        <p className="small muted" style={{ marginTop: '1rem', marginBottom: 0 }}>
          Kalkulator nie uwzględnia przerw, zawieszenia, przywrócenia terminu ani skutków doręczenia elektronicznego. Nie
          gwarantuje zachowania terminu.
        </p>
      </section>
    </>
  );
}
