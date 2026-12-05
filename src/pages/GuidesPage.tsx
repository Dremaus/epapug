import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { GUIDES } from '../data/guides';
import RiskBadge from '../components/RiskBadge';

export default function GuidesPage() {
  const [audience, setAudience] = useState('all');
  const [domain, setDomain] = useState('all');
  const [q, setQ] = useState('');

  const domains = useMemo(() => [...new Set(GUIDES.map((g) => g.domain))].sort(), []);
  const guides = useMemo(
    () =>
      GUIDES.filter((g) => {
        if (audience !== 'all' && g.audience !== audience && g.audience !== 'oba') return false;
        if (domain !== 'all' && g.domain !== domain) return false;
        if (q && !`${g.title} ${g.problem} ${g.authority}`.toLowerCase().includes(q.toLowerCase())) return false;
        return true;
      }),
    [audience, domain, q]
  );

  return (
    <>
      <p className="eyebrow">Procedury</p>
      <h1>Od problemu do czynności</h1>
      <p className="lede">
        Przewodniki pokazują właściwy organ, termin, opłatę, formę pisma i tryb odwoławczy. Każdy krok ma wskazanie
        przepisu. To mapa procedury, nie porada w Twojej sprawie.
      </p>

      <div className="banner">
        <h2>Pokrycie jest jawne</h2>
        <p>
          Mamy {GUIDES.length} procedur. Nie wszystkie dziedziny są pokryte w tym samym stopniu. Zobacz{' '}
          <Link to="/pokrycie">macierz pokrycia</Link>.
        </p>
      </div>

      <div className="banner banner-warn">
        <h2>Zakres</h2>
        <p>
          Korpus obejmuje wybrane akty. Przewodniki dotyczą typowych sytuacji i nie wyczerpują stanów szczególnych.
          Terminy i opłaty mogą się zmienić — sprawdź aktualny tekst przepisu i skonsultuj się z prawnikiem.
        </p>
      </div>

      <div className="filters">
        <div className="field">
          <label htmlFor="guide-audience">Dla kogo</label>
          <select id="guide-audience" value={audience} onChange={(e) => setAudience(e.target.value)}>
            <option value="all">Wszyscy</option>
            <option value="obywatel">Obywatel</option>
            <option value="przedsiębiorca">Przedsiębiorca</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="guide-domain">Dziedzina</label>
          <select id="guide-domain" value={domain} onChange={(e) => setDomain(e.target.value)}>
            <option value="all">Wszystkie</option>
            {domains.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
        <div className="field field-wide">
          <label htmlFor="guide-q">Szukaj procedury</label>
          <input id="guide-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="np. odwołanie, reklamacja, alimenty" />
        </div>
        <p className="small muted" style={{ margin: 0 }}>
          {guides.length} z {GUIDES.length}
        </p>
      </div>

      <div className="grid grid-2">
        {guides.map((guide) => (
          <Link key={guide.id} to={`/procedury/${guide.id}`} className="card card-link">
            <div className="tag-row">
              <span className="tag tag-accent">{guide.audience}</span>
              <span className="tag">{guide.domain}</span>
              <RiskBadge risk={guide.risk} />
            </div>
            <h2 style={{ fontSize: '1.25rem', marginTop: '0.6rem' }}>{guide.title}</h2>
            <p className="small" style={{ color: 'var(--ink-soft)' }}>
              {guide.problem}
            </p>
            <p className="small muted" style={{ marginBottom: 0 }}>
              Organ: {guide.authority}
            </p>
          </Link>
        ))}
      </div>

      {guides.length === 0 ? (
        <div className="empty-state">
          <h2>Brak procedur dla tych filtrów</h2>
          <p>Zmień dziedzinę lub wyczyść frazę.</p>
        </div>
      ) : null}

      <div className="banner" style={{ marginTop: '2rem' }}>
        <h2>Dlaczego procedury nie zastępują prawnika</h2>
        <p>
          Procedura zależy od stanu faktycznego, właściwości organu, terminów i dokumentów. Przewodnik pokazuje typowy
          szkielet. Przed złożeniem pisma zweryfikuj właściwy organ, termin i załączniki. W sprawach karnych, rodzinnych,
          alimentacyjnych i zagrożenia bezpieczeństwa skontaktuj się z prawnikiem; w zagrożeniu życia dzwoń pod 112.
        </p>
      </div>
    </>
  );
}
