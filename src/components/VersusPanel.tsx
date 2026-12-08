import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { askVersus, validateVersusAnswer, VERSUS_WEB_ENABLED, type VersusValidation } from '../lib/versus';
import { formatDate } from '../lib/corpus';

type ValidAnswer = Extract<VersusValidation, { ok: true }>;

/** Kontrakt Versus zaczyna `answer` od stanu prawnego i disclaimera; w panelu pokazujemy je raz, nad treścią. */
function withoutContractPrefix(answer: string): string {
  return answer.replace(/^Stan prawny:[^.]*\.\s*(?:To informacja[^.]*\.)?\s*/i, '').trim();
}

export default function VersusPanel() {
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState<ValidAnswer | null>(null);
  const [message, setMessage] = useState('');

  if (!VERSUS_WEB_ENABLED) return null;

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!question.trim() || loading) return;
    setLoading(true);
    setAnswer(null);
    setMessage('');
    try {
      const response = await askVersus(question.trim());
      const valid = await validateVersusAnswer(response);
      if (!valid.ok) {
        setMessage('Nie mogę bezpiecznie odtworzyć odpowiedzi. Skorzystaj z wyszukiwarki.');
        return;
      }
      setAnswer(valid);
    } catch {
      setMessage('Versus nie odpowiada. Wyszukiwarka i wzory działają bez zmian.');
    } finally {
      setLoading(false);
    }
  }

  const searchHref = `/szukaj?q=${encodeURIComponent(question.trim())}`;

  return (
    <section className="card" aria-labelledby="versus-title">
      <h1 id="versus-title">Zapytaj</h1>
      <p className="small muted">
        <strong>Rozmawiasz z AI.</strong> Odpowiedź generuje Versus na podstawie cytatów z korpusu. Pytanie trafia do
        Versus, a obecnie do NVIDIA NIM jako podmiotu przetwarzającego — do czasu uruchomienia lokalnego mini PC. To
        informacja, nie porada prawna. Nie oceniamy szans ani strategii.
      </p>
      <form onSubmit={submit} aria-describedby="versus-note">
        <div className="field">
          <label htmlFor="versus-question">Czego dotyczy sprawa?</label>
          <textarea
            id="versus-question"
            value={question}
            maxLength={500}
            onChange={(e) => setQuestion(e.target.value)}
            required
          />
        </div>
        <div className="btn-row">
          <button className="btn" type="submit" disabled={loading || !question.trim()}>
            {loading ? 'Szukam…' : 'Zapytaj'}
          </button>
          <Link className="btn btn-secondary" to="/szukaj">
            Wyszukiwarka
          </Link>
        </div>
      </form>
      <p id="versus-note" className="small muted">
        Nie zapisujemy pytania w localStorage ani w analityce. Jeśli Versus nie odpowiada, wyszukiwarka i wzory działają
        jak dziś.
      </p>

      <div aria-live="polite">
        {message ? (
          <div className="banner banner-danger" role="alert">
            <p>{message}</p>
            <p className="small">
              <Link to={searchHref}>Szukaj „{question.trim() || 'sprawa'}” w korpusie</Link> ·{' '}
              <Link to="/katalog-pism">Katalog wzorów</Link>
            </p>
          </div>
        ) : null}

        {answer ? (
          <article aria-labelledby="versus-answer-title" style={{ marginTop: '1rem' }}>
            <p className="tag">Odpowiedź AI</p>
            <h2 id="versus-answer-title">Odpowiedź z cytatami</h2>
            <p className="small muted">
              Stan prawny: {formatDate(answer.stateDate)}. To informacja, nie porada prawna.
            </p>
            <p>{withoutContractPrefix(answer.answer)}</p>
            <h3>Cytaty</h3>
            <ul>
              {answer.citations.map((citation) => (
                <li key={`${citation.actSlug}:${citation.article}`}>
                  <Link to={`/akty/${encodeURIComponent(citation.actSlug)}#art-${encodeURIComponent(citation.article)}`}>
                    {citation.actSlug} art. {citation.article}
                  </Link>{' '}
                  — stan prawny {formatDate(citation.stateDate)}
                </li>
              ))}
            </ul>
          </article>
        ) : null}
      </div>
    </section>
  );
}
