import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="empty-state" style={{ marginTop: '3rem' }}>
      <p className="eyebrow">404</p>
      <h1>Nie ma takiej strony</h1>
      <p>Adres może być błędny albo strona została przeniesiona. Wróć do wyszukiwania lub czytelni aktów.</p>
      <div className="btn-row" style={{ justifyContent: 'center' }}>
        <Link className="btn" to="/">
          Strona główna
        </Link>
        <Link className="btn btn-secondary" to="/szukaj">
          Szukaj
        </Link>
      </div>
    </div>
  );
}
