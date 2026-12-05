import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SearchForm({ initial = '', compact = false }: { initial?: string; compact?: boolean }) {
  const [q, setQ] = useState(initial);
  const navigate = useNavigate();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const query = q.trim();
    if (!query) return;
    navigate(`/szukaj?q=${encodeURIComponent(query)}`);
  }

  return (
    <form onSubmit={submit} role="search" aria-label="Szukaj w prawie">
      <div className="searchbar">
        <label htmlFor={compact ? 'q-compact' : 'q-main'}>Szukaj przepisu, problemu lub sygnatury</label>
        <input
          id={compact ? 'q-compact' : 'q-main'}
          name="q"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="np. zwolnienie z pracy, art. 415 kc, reklamacja"
          autoComplete="off"
        />
        <button className="btn" type="submit">
          Szukaj
        </button>
      </div>
      {!compact ? (
        <p className="search-hint">
          Wyszukiwanie działa na tekście aktów pobranych z API Sejmu. Wynik zawsze wskazuje akt i artykuł; brak
          wystarczającego pokrycia oznacza odmowę odpowiedzi, nie domysł.
        </p>
      ) : null}
    </form>
  );
}
