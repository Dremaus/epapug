import { Link } from 'react-router-dom';
import { GUIDES } from '../data/guides';
import { TEMPLATES } from '../data/templates';
import { PROGRAM_TARGET_PER_ACT } from '../data/catalog';

const ACT_LABELS: Record<string, string> = {
  kc: 'Kodeks cywilny',
  kpc: 'Kodeks postępowania cywilnego',
  kk: 'Kodeks karny',
  kpk: 'Kodeks postępowania karnego',
  kkw: 'Kodeks karny wykonawczy',
  kp: 'Kodeks pracy',
  kpa: 'Kodeks postępowania administracyjnego',
  ksh: 'Kodeks spółek handlowych',
  kro: 'Kodeks rodzinny i opiekuńczy',
  'ordynacja-podatkowa': 'Ordynacja podatkowa',
  kw: 'Kodeks wykroczeń',
  'kpk-wykroczenia': 'Kodeks postępowania w sprawach o wykroczenia',
  'prawa-konsumenta': 'Ustawa o prawach konsumenta',
  uodo: 'Ustawa o ochronie danych osobowych',
  'prawo-przedsiebiorcow': 'Prawo przedsiębiorców',
  'dostep-do-informacji-publicznej': 'Ustawa o dostępie do informacji publicznej',
  ppsa: 'Prawo o postępowaniu przed sądami administracyjnymi',
  'system-ubezpieczen-spolecznych': 'Ustawa o systemie ubezpieczeń społecznych',
  kks: 'Kodeks karny skarbowy',
  'kodeks-morski': 'Kodeks morski',
  'kodeks-wyborczy': 'Kodeks wyborczy',
  'prawo-lotnicze': 'Prawo lotnicze',
  'prawo-o-ruchu-drogowym': 'Prawo o ruchu drogowym'
};

export default function CoveragePage() {
  const categories = new Map<string, number>();
  for (const t of TEMPLATES) categories.set(t.category, (categories.get(t.category) ?? 0) + 1);
  const domains = new Map<string, number>();
  for (const g of GUIDES) domains.set(g.domain, (domains.get(g.domain) ?? 0) + 1);
  const acts = new Map<string, number>();
  for (const t of TEMPLATES) {
    for (const c of t.legalBasis) {
      if (c.actSlug) acts.set(c.actSlug, (acts.get(c.actSlug) ?? 0) + 1);
    }
  }

  return (
    <>
      <p className="eyebrow">Pokrycie</p>
      <h1>Ile mamy, a ile brakuje</h1>
      <p className="lede">
        Pokazujemy rzeczywiste liczby wzorów i procedur. Nie deklarujemy „200 na akt”, jeśli ich nie ma. To część zasady:
        brak źródła = brak odpowiedzi.
      </p>

      <div className="stat-row">
        <div className="stat">
          <strong>{TEMPLATES.length}</strong>
          <span>wzorów pism</span>
        </div>
        <div className="stat">
          <strong>{GUIDES.length}</strong>
          <span>procedur</span>
        </div>
        <div className="stat">
          <strong>{categories.size}</strong>
          <span>kategorii wzorów</span>
        </div>
        <div className="stat">
          <strong>{domains.size}</strong>
          <span>dziedzin procedur</span>
        </div>
      </div>

      <div className="banner">
        <h2>Komentarze do artykułów</h2>
        <p>
          Każdy artykuł w czytelni ma panel „Komentarz i źródła”. Pokazuje zweryfikowane wskazanie z rejestru źródeł
          albo jawnie oznacza brak. Zakres publikacji nie jest liczony jako komentarz do artykułu.
        </p>
        <p className="small">
          <Link to="/komentarze">Zobacz rzeczywiste pokrycie komentarzy</Link>
        </p>
      </div>

      <div className="banner banner-warn">
        <h2>Cel „200 wniosków na każdy akt”</h2>
        <p>
          24 akty × 200 = <strong>4 800 dokumentów</strong>. Każdy wymaga podstawy prawnej, organu, terminu,
          załączników, checklisty i przeglądu. Obecnie mamy {TEMPLATES.length} wzorów. Nie uzupełniamy tej liczby
          atrapami ani kopiami tego samego pisma.
        </p>
        <p>
          Rozbudowa odbywa się partiami po 20–30 wzorów na akt, z weryfikacją cytatów i przeglądem prawnym. Priorytet:
          KPK, KPA, KP, KC/KRO, KSH/Ordynacja.
        </p>
      </div>

      <div className="grid grid-2" style={{ alignItems: 'start' }}>
        <section className="card" aria-labelledby="cat-title">
          <h2 id="cat-title">Wzory według kategorii</h2>
          <table className="meta-table">
            <tbody>
              {[...categories.entries()].sort((a, b) => b[1] - a[1]).map(([name, count]) => (
                <tr key={name}>
                  <th>{name}</th>
                  <td>{count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section className="card" aria-labelledby="dom-title">
          <h2 id="dom-title">Procedury według dziedziny</h2>
          <table className="meta-table">
            <tbody>
              {[...domains.entries()].sort((a, b) => b[1] - a[1]).map(([name, count]) => (
                <tr key={name}>
                  <th>{name}</th>
                  <td>{count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      <section className="card" style={{ marginTop: '1rem' }} aria-labelledby="acts-title">
        <h2 id="acts-title">Wzory cytujące akt — cel {PROGRAM_TARGET_PER_ACT}/akt</h2>
        <p className="small muted">
          Jedna pozycja może cytować kilka aktów, więc suma jest większa od liczby wzorów. Cel programu to{' '}
          {PROGRAM_TARGET_PER_ACT} wzorów na akt; nie deklarujemy jego osiągnięcia.
        </p>
        <div className="table-wrap">
          <table className="meta-table">
            <caption className="sr-only">Wzory cytujące akt i pokrycie celu 200 na akt</caption>
            <thead>
              <tr>
                <th scope="col">Akt</th>
                <th scope="col">Wzory</th>
                <th scope="col">Cel</th>
                <th scope="col">Pokrycie</th>
              </tr>
            </thead>
            <tbody>
              {[...acts.entries()].sort((a, b) => b[1] - a[1]).map(([slug, count]) => {
                const percent = Math.min(100, (count / PROGRAM_TARGET_PER_ACT) * 100);
                return (
                  <tr key={slug}>
                    <th scope="row">
                      {ACT_LABELS[slug] ?? slug} <span className="mono small">({slug})</span>
                    </th>
                    <td>{count}</td>
                    <td>{PROGRAM_TARGET_PER_ACT}</td>
                    <td>
                      <div className="coverage-bar" aria-hidden="true">
                        <span style={{ width: `${percent}%` }} />
                      </div>
                      <span className="small muted">{percent.toFixed(1).replace('.', ',')}%</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <div className="card" style={{ marginTop: '1rem' }}>
        <h2>Jak zgłosić brak</h2>
        <p className="small">
          Jeśli brakuje wzoru, który jest Ci potrzebny, opisz sprawę, organ i etap. Nie obiecujemy terminu ani tego, że
          wzór powstanie — ale brak jest jawny i może trafić do kolejnej partii.
        </p>
        <Link className="btn btn-secondary" to="/o-aplikacji">
          Granice aplikacji
        </Link>
      </div>
    </>
  );
}
