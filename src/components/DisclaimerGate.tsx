import { useEffect, useRef, useState } from 'react';
import { DISCLAIMER_TEXT, DISCLAIMER_VERSION, getConsent, recordConsent } from '../lib/disclaimer';

export default function DisclaimerGate({ onAccepted }: { onAccepted: () => void }) {
  const [accepted, setAccepted] = useState(() => Boolean(getConsent()));
  const [checked, setChecked] = useState(false);
  const [saving, setSaving] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (accepted) onAccepted();
  }, [accepted, onAccepted]);

  useEffect(() => {
    if (accepted) return;
    panelRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [accepted]);

  if (accepted) return null;

  async function accept() {
    if (!checked) return;
    setSaving(true);
    await recordConsent();
    setSaving(false);
    setAccepted(true);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key !== 'Tab') return;
    const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (!focusable || focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  return (
    <div className="disclaimer-modal" role="presentation">
      <div
        className="disclaimer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="disclaimer-title"
        aria-describedby="disclaimer-body"
        tabIndex={-1}
        ref={panelRef}
        onKeyDown={onKeyDown}
      >
        <span className="wordmark" aria-hidden="true">
          e<span>Papug</span>
        </span>
        <p className="eyebrow">Zanim zaczniesz · wersja {DISCLAIMER_VERSION}</p>
        <h1 id="disclaimer-title">To nie jest porada prawna</h1>
        <div className="disclaimer-text" id="disclaimer-body">
          <p>{DISCLAIMER_TEXT}</p>
        </div>
        <label className="check-row">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            aria-describedby="consent-hint"
          />
          <span>
            Rozumiem, że ePapug ma charakter wyłącznie informacyjny i edukacyjny, nie stanowi porady prawnej i nie tworzy
            relacji klient–prawnik. Akceptuję korzystanie z aplikacji na własną odpowiedzialność.
          </span>
        </label>
        <p id="consent-hint" className="small muted">
          Bez zaznaczenia tej zgody aplikacja pozostaje zablokowana. Data, wersja tekstu i hash zgody zostaną zapisane
          lokalnie w dzienniku zdarzeń. Nie wysyłamy ich na serwer.
        </p>
        <div className="btn-row" style={{ marginTop: '1rem' }}>
          <button type="button" className="btn" onClick={accept} disabled={!checked || saving}>
            {saving ? 'Zapisywanie…' : 'Kontynuuj'}
          </button>
          <a className="btn btn-secondary" href="/prywatnosc" target="_blank" rel="noreferrer">
            Prywatność i dane
          </a>
        </div>
        <p className="small muted" style={{ marginTop: '1rem', marginBottom: 0 }}>
          W sytuacji zagrożenia życia lub bezpieczeństwa dzwoń pod <a href="tel:112">112</a>.
        </p>
      </div>
    </div>
  );
}
