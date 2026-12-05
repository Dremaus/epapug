import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { TEMPLATES, TEMPLATE_CATEGORIES } from '../data/templates';
import RiskBadge from '../components/RiskBadge';

export default function TemplatesPage() {
  const [category, setCategory] = useState('all');
  const [q, setQ] = useState('');

  const templates = useMemo(
    () =>
      TEMPLATES.filter((t) => {
        if (category !== 'all' && t.category !== category) return false;
        if (q && !`${t.title} ${t.description} ${t.category}`.toLowerCase().includes(q.toLowerCase())) return false;
        return true;
      }),
    [category, q]
  );

  return (
    <>
      <p className="eyebrow">Biblioteka wzorów</p>
      <h1>Pisma z jawną podstawą</h1>
      <p className="lede">
        Wzory redakcyjne oparte na przepisach z korpusu. Każde pole ma objaśnienie, każde pismo ma źródło i checklistę.
        Eksport tworzy plik — aplikacja nie składa pisma w urzędzie ani w sądzie.
      </p>

      <div className="banner">
        <h2>Pokrycie jest jawne</h2>
        <p>
          Biblioteka ma {TEMPLATES.length} wzorów. Cel „200 na każdy akt” nie jest osiągnięty — to luka, nie deklaracja.
          Zobacz <Link to="/pokrycie">macierz pokrycia</Link>, żeby sprawdzić, czego brakuje.
        </p>
      </div>

      <div className="banner banner-warn">
        <h2>To są wzory, nie porada prawna</h2>
        <p>
          Przed użyciem zweryfikuj treść, podstawę prawną, właściwy organ, termin i załączniki. W sprawach wysokiego
          ryzyka (pozew, apelacja, sprawa karna, rodzinna, alimenty, duże kwoty) skonsultuj się z prawnikiem. Nie
          podpisujemy, nie wysyłamy i nie składamy pism.
        </p>
      </div>

      <div className="filters">
        <div className="field">
          <label htmlFor="template-category">Kategoria</label>
          <select id="template-category" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="all">Wszystkie</option>
            {TEMPLATE_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="field field-wide">
          <label htmlFor="template-q">Szukaj wzoru</label>
          <input id="template-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="np. odwołanie, reklamacja, RODO" />
        </div>
        <p className="small muted" style={{ margin: 0 }}>
          {templates.length} z {TEMPLATES.length}
        </p>
      </div>

      <div className="grid grid-2">
        {templates.map((template) => (
          <Link key={template.id} to={`/wzory/${template.id}`} className="card card-link">
            <div className="tag-row">
              <span className="tag tag-accent">{template.category}</span>
              <RiskBadge risk={template.risk} />
              <span className="tag">wersja {template.version}</span>
            </div>
            <h2 style={{ fontSize: '1.25rem', marginTop: '0.6rem' }}>{template.title}</h2>
            <p className="small" style={{ color: 'var(--ink-soft)' }}>
              {template.description}
            </p>
            <p className="small muted" style={{ marginBottom: 0 }}>
              Organ: {template.authority} · Termin: {template.deadline}
            </p>
          </Link>
        ))}
      </div>

      {templates.length === 0 ? (
        <div className="empty-state">
          <h2>Brak wzorów dla tych filtrów</h2>
          <p>Zmień kategorię lub wyczyść frazę.</p>
        </div>
      ) : null}

      <section className="card" style={{ marginTop: '2rem' }}>
        <h2>Zasady biblioteki</h2>
        <ul>
          <li>Wzory są redakcyjne, oparte na tekstach ustaw z korpusu — nie kopiują formularzy urzędowych.</li>
          <li>Każde pole ma objaśnienie; użytkownik sam potwierdza fakty i podpisuje dokument.</li>
          <li>Eksport jest dostępny po zaznaczeniu „rozumiem” i wypełnieniu pól wymaganych.</li>
          <li>Brak automatycznego składania, podpisu elektronicznego i wysyłki do urzędu.</li>
          <li>Wersja wzoru i data przeglądu są zapisane w metadanych.</li>
        </ul>
      </section>
    </>
  );
}
