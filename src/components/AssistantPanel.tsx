import { useEffect, useState, type FormEvent } from 'react';

interface AssistantSource {
  label?: string;
  href?: string;
}

interface AssistantResult {
  answer?: string;
  sources?: AssistantSource[];
}

const UNAVAILABLE = 'Asystent chwilowo niedostępny';

function metaConfigured(): boolean | undefined {
  if (typeof document === 'undefined') return undefined;
  const content = document.querySelector('meta[name="epapug-assistant"]')?.getAttribute('content');
  if (content === 'true') return true;
  if (content === 'false') return false;
  return undefined;
}

/**
 * Jedna funkcja redakcyjna. Panel sam sprawdza status serwera; bez konfiguracji
 * (albo gdy /api zwraca fallback SPA) nie renderuje formularza i nie wysyła pytań.
 */
export default function AssistantPanel() {
  const [configured, setConfigured] = useState<boolean | undefined>(metaConfigured);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<AssistantResult | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (configured !== undefined) return;
    let alive = true;
    void (async () => {
      try {
        const response = await fetch('/api/assistant/status', {
          headers: { accept: 'application/json' },
          cache: 'no-store',
        });
        const type = response.headers.get('content-type') ?? '';
        if (!response.ok || !type.includes('application/json')) {
          if (alive) setConfigured(false);
          return;
        }
        const body = (await response.json().catch(() => null)) as { configured?: unknown } | null;
        if (alive) setConfigured(body?.configured === true);
      } catch {
        if (alive) setConfigured(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [configured]);

  if (configured !== true) return null;

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!text.trim() || busy) return;
    setBusy(true);
    setResult(null);
    setError('');
    try {
      const response = await fetch('/api/assistant/ask', {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ text: text.trim() }),
      });
      if (!response.ok) {
        setError(UNAVAILABLE);
        return;
      }
      const body = (await response.json().catch(() => null)) as AssistantResult | null;
      const sources = Array.isArray(body?.sources)
        ? body.sources.filter(
            (source): source is AssistantSource & { label: string; href: string } =>
              typeof source?.label === 'string' &&
              typeof source.href === 'string' &&
              /^\/(?!\/)/.test(source.href),
          )
        : [];
      const answer = typeof body?.answer === 'string' && body.answer.trim() ? body.answer.trim() : '';
      setResult({ answer: sources.length ? answer : 'brak źródła', sources });
    } catch {
      setError(UNAVAILABLE);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="card" aria-labelledby="assistant-title" data-testid="assistant-panel">
      <h2 id="assistant-title">Asystent redakcyjny</h2>
      <p className="small muted">
        Jedna funkcja: <strong>popraw strukturę tekstu</strong>. Nie dodaje faktów ani przepisów. Odpowiedź bez
        źródła to <strong>brak źródła</strong>. Tekst jest maskowany przed wysłaniem (e-mail, telefon, PESEL, NIP,
        konto, IBAN).
      </p>
      <form onSubmit={submit} aria-describedby="assistant-note">
        <div className="field">
          <label htmlFor="assistant-text">Tekst do poprawy</label>
          <textarea
            id="assistant-text"
            data-testid="assistant-text"
            value={text}
            maxLength={500}
            onChange={(event) => setText(event.target.value)}
            required
          />
          <span className="field-hint">{text.length}/500 znaków</span>
        </div>
        <div className="btn-row">
          <button className="btn" type="submit" disabled={busy || !text.trim()} data-testid="assistant-submit">
            {busy ? 'Poprawiam…' : 'Popraw strukturę tekstu'}
          </button>
        </div>
      </form>
      <p id="assistant-note" className="small muted">
        Wynik jest propozycją redakcyjną. Sprawdź go przed użyciem; to nie jest porada prawna.
      </p>

      <div aria-live="polite">
        {error ? (
          <p className="banner banner-danger" role="alert" data-testid="assistant-error">
            {error}
          </p>
        ) : null}
        {result ? (
          <article data-testid="assistant-result" style={{ marginTop: '1rem' }}>
            <h3>Wynik</h3>
            <p>{result.answer || 'brak źródła'}</p>
            {result.sources?.length ? (
              <div data-testid="assistant-sources">
                <h4>Źródła</h4>
                <ul>
                  {result.sources.map((source) => (
                    <li key={`${source.label}-${source.href}`}>
                      <a href={source.href}>{source.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </article>
        ) : null}
      </div>
    </section>
  );
}
