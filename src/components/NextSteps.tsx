import { Link } from 'react-router-dom';
import { lawyerQuestionsFor, nextStepsFor } from '../data/relations';

/** Sekcje „Co dalej” i „Pytania do prawnika” — porządkują rozmowę z prawnikiem, nie zastępują porady. */
export default function NextSteps({ domain, steps, questions, headingLevel = 2 }: { domain?: string; steps?: string[]; questions?: string[]; headingLevel?: 2 | 3 }) {
  const s = steps ?? nextStepsFor(domain ?? '');
  const q = questions ?? lawyerQuestionsFor(domain ?? '');
  const H = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <div className="grid grid-2" style={{ marginTop: '1.4rem' }}>
      <section className="card" aria-label="Co dalej">
        <H>Co dalej</H>
        <ol className="next-steps">
          {s.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="small muted" style={{ marginBottom: 0 }}>
          Policz termin w <Link to="/terminy">kalkulatorze terminów</Link> i sprawdź <Link to="/katalog-pism">katalog pism</Link>.
        </p>
      </section>
      <section className="card" aria-label="Pytania do prawnika">
        <H>Pytania do prawnika</H>
        <ul>
          {q.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="small muted" style={{ marginBottom: 0 }}>
          To lista pytań, nie odpowiedzi. W zagrożeniu życia lub bezpieczeństwa dzwoń pod <a href="tel:112">112</a>.
        </p>
      </section>
    </div>
  );
}
