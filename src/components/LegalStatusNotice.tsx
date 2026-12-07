import { Link } from 'react-router-dom';
import { TEMPLATES } from '../data/templates';
import { reviewStatus } from '../data/catalog';

/**
 * Widoczny status prawny i operator. Wartości operatora są jawymi
 * placeholderami — nie wymyślamy danych firmy ani adresu.
 */
export default function LegalStatusNotice() {
  const reviewed = TEMPLATES.filter((template) => reviewStatus(template) === 'przejrzany').length;
  return (
    <aside className="banner" aria-labelledby="legal-status-title" style={{ marginTop: '1.6rem' }}>
      <h2 id="legal-status-title">Status prawny i operator</h2>
      <p>
        <strong>
          Wzory pism: {reviewed} z {TEMPLATES.length} po przeglądzie prawnika.
        </strong>{' '}
        Pozostałe są wzorami redakcyjnymi i wymagają weryfikacji przed użyciem. To nie jest porada prawna.
      </p>
      <p>
        <strong>Operator:</strong> [do uzupełnienia przed publikacją — nazwa, adres, kontakt, dane rejestrowe]. Aplikacja
        nie została wdrożona produkcyjnie.
      </p>
      <p className="small">
        <Link to="/o-aplikacji">Granice aplikacji</Link> · <Link to="/prywatnosc">Prywatność i dane</Link> ·{' '}
        <Link to="/regulamin">Regulamin</Link> · <a href="tel:112">Zagrożenie życia: 112</a>
      </p>
    </aside>
  );
}
