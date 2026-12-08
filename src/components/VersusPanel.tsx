import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { askVersus, validateVersusAnswer, VERSUS_WEB_ENABLED, type VersusValidation } from '../lib/versus';
import { formatDate } from '../lib/corpus';
import AnswerWithCitations from './AnswerWithCitations';
import type { VersusCandidate, VersusWebRefusal } from '../../packages/provider-contracts/src/contracts';

type ValidAnswer = Extract<VersusValidation, { ok: true }>;

/** Kontrakt Versus zaczyna `answer` od stanu prawnego i disclaimera; w panelu pokazujemy je raz, nad treścią. */
function withoutContractPrefix(answer: string): string {
  return answer.replace(/^Stan prawny:[^.]*\.\s*(?:To informacja[^.]*\.)?\s*/i, '').trim();
}

export default function VersusPanel() {
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState<ValidAnswer | null>(null);
  const [refusal, setRefusal] = useState<VersusWebRefusal | null>(null);
  const [message, setMessage] = useState('');

  if (!VERSUS_WEB_ENABLED) return null;

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!question.trim() || loading) return;
    setLoading(true);
    setAnswer(null);
    setRefusal(null);
    setMessage('');
    try {
      const response = await askVersus(question.trim());
      if (response.outcome === 'refused') {
        setRefusal(response);
        return;
      }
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

  function candidateLink(candidate: VersusCandidate) {
    if (!candidate.actSlug || !candidate.article) return candidate.label;
    return (
      <Link to={`/akty/${encodeURIComponent(candidate.actSlug)}#art-${encodeURIComponent(candidate.article)}`}>
        {candidate.label}
      </Link>
    );
  }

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
        {refusal ? (
          <div className="banner banner-warn">
            <p>{refusal.message}</p>
            {refusal.stateDate ? <p className="small">Stan prawny: {formatDate(refusal.stateDate)}</p> : null}
            {refusal.candidates.length ? (
              <>
                <h3>Propozycje z korpusu</h3>
                <ul>
                  {refusal.candidates.map((candidate) => (
                    <li key={candidate.segmentId}>{candidateLink(candidate)}</li>
                  ))}
                </ul>
              </>
            ) : null}
            <p className="small">
              <Link to={searchHref}>Szukaj „{question.trim() || 'sprawa'}” w korpusie</Link> ·{' '}
              <Link to="/katalog-pism">Katalog wzorów</Link>
            </p>
          </div>
        ) : null}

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
            <AnswerWithCitations answer={withoutContractPrefix(answer.answer)} citations={answer.citations} />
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
            {answer.candidates.length ? (
              <>
                <h3>Powiązane w korpusie</h3>
                <ul>
                  {answer.candidates.map((candidate) => (
                    <li key={candidate.segmentId}>{candidateLink(candidate)}</li>
                  ))}
                </ul>
              </>
            ) : null}
          </article>
        ) : null}
      </div>
    </section>
  );
}
