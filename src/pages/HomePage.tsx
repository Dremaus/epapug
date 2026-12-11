import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SearchForm from '../components/SearchForm';
import { formatDate, loadCorpusIndex } from '../lib/corpus';
import type { CorpusIndex } from '../lib/types';
import { DISCLAIMER_VERSION } from '../lib/disclaimer';
import { COLLECTIONS } from '../data/collections';
import { GUIDES } from '../data/guides';
import { TEMPLATES } from '../data/templates';
import RiskBadge from '../components/RiskBadge';
import LegalStatusNotice from '../components/LegalStatusNotice';
import LoadErrorNotice from '../components/LoadErrorNotice';
import AssistantPanel from '../components/AssistantPanel';
import { collectionPath } from '../data/collections';
import { catalogCounts, RECENT_BATCH } from '../data/catalog';

/** Popularne sprawy: stałe wskazania na istniejące wzory (test e2e sprawdza, że linki działają). */
const SITUATIONS: { label: string; to: string; hint: string }[] = [
  { label: 'Zatrzymała mnie policja', to: '/procedury/zatrzymanie-prawa', hint: 'prawa, telefon, zażalenie' },
  { label: 'Dostałem mandat', to: '/procedury/sprzeciw-mandat', hint: 'odmowa, sprzeciw, termin' },
  { label: 'Mam sprawę karną', to: '/kolekcje/sprawy-karne', hint: 'procedury i wzory' },
  { label: 'Dostałem pismo z urzędu', to: '/kolekcje/administracja', hint: 'odwołanie, skarga, termin' },
  { label: 'Jestem osadzony', to: '/katalog-pism?kategoria=Karne', hint: 'skargi, wnioski, ETPC' },
  { label: 'Szukam wzoru pisma', to: '/katalog-pism', hint: '563 wzory z podstawą' }
];

const POPULAR: { label: string; templateId: string; hint: string }[] = [
  { label: 'Zawiadomienie o przestępstwie', templateId: 'zawiadomienie-o-przestepstwie', hint: 'KPK art. 304' },
  { label: 'Dostęp do akt sprawy karnej', templateId: 'wniosek-o-dostep-do-akt-karnych', hint: 'KPK art. 156' },
  { label: 'Wniosek dowodowy', templateId: 'karne-wniosek-dowodowy', hint: 'KPK art. 169' },
  { label: 'Reklamacja towaru', templateId: 'kons-reklamacja-7a', hint: 'prawa konsumenta' },
  { label: 'Odwołanie od wypowiedzenia', templateId: 'praca-odwolanie-wypowiedzenie', hint: 'KP art. 264' },
  { label: 'Pozew o alimenty', templateId: 'rod-pozew-alimenty', hint: 'KRO art. 133' },
  { label: 'Sprzeciw od nakazu zapłaty', templateId: 'cyw-sprzeciw-nakaz-zaplaty', hint: 'KPC art. 505' },
  { label: 'Odwołanie od decyzji', templateId: 'adm-odwolanie-od-decyzji', hint: 'KPA art. 127' }
];

export default function HomePage() {
  const [corpus, setCorpus] = useState<CorpusIndex | null>(null);
  const [error, setError] = useState<unknown>(null);

  const load = useCallback(() => {
    setError(null);
    loadCorpusIndex()
      .then(setCorpus)
      .catch((e: unknown) => setError(e));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const articles = corpus?.acts.reduce((sum, a) => sum + a.articleCount, 0) ?? 0;
  const counts = catalogCounts(TEMPLATES);
  const recent = TEMPLATES.filter((t) => t.addedIn === RECENT_BATCH);

  return (
    <>
      <section aria-labelledby="home-title">
        <p className="eyebrow">Prawo. Źródła. Kontekst.</p>
        <h1 id="home-title">
          Prawo pokazane <br />
          razem ze źródłem.
        </h1>
        <p className="lede">
          ePapug pomaga odnaleźć przepis, zrozumieć procedurę i zobaczyć, skąd pochodzi każde zdanie. Nie zgaduje: jeśli
          nie ma podstawy w korpusie, odmawia odpowiedzi.
        </p>
        <div style={{ marginTop: '1.6rem', maxWidth: '780px' }}>
          <SearchForm />
        </div>
        <p className="small muted" style={{ marginTop: '1rem' }}>
          Aplikacja informacyjna. Nie stanowi porady prawnej i nie tworzy relacji klient–prawnik. W zagrożeniu życia
          dzwoń pod <a href="tel:112">112</a>.
        </p>
        <LegalStatusNotice />
      </section>

      <div className="stat-row" aria-label="Stan korpusu">
        <div className="stat">
          <strong>{corpus ? corpus.acts.length : '—'}</strong>
          <span>aktów w korpusie</span>
        </div>
        <div className="stat">
          <strong>{corpus ? articles.toLocaleString('pl-PL') : '—'}</strong>
          <span>artykułów z tekstem</span>
        </div>
        <div className="stat">
          <strong>{GUIDES.length}</strong>
          <span>procedur</span>
        </div>
        <div className="stat">
          <strong>{TEMPLATES.length}</strong>
          <span>wzorów pism</span>
        </div>
        <div className="stat">
          <strong>{corpus ? formatDate(corpus.generatedAt) : '—'}</strong>
          <span>ostatnia synchronizacja</span>
        </div>
        <div className="stat">
          <strong>{DISCLAIMER_VERSION}</strong>
          <span>wersja zastrzeżenia</span>
        </div>
      </div>

      {error ? <LoadErrorNotice error={error} onRetry={load} subject="danych korpusu" /> : null}

      <section aria-labelledby="sytuacje-title" className="situation-section">
        <div className="situation-head">
          <p className="eyebrow">Nie wiesz, od czego zacząć?</p>
          <h2 id="sytuacje-title">Wybierz sytuację</h2>
        </div>
        <div className="situation-grid">
          {SITUATIONS.map((s) => (
            <Link key={s.to} to={s.to} className="situation-card">
              <strong>{s.label}</strong>
              <span>{s.hint}</span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="start-title" style={{ marginTop: '2.4rem' }}>
        <div className="rule-strong" style={{ paddingTop: '1.4rem' }}>
          <p className="eyebrow">Cztery drogi</p>
          <h2 id="start-title">Od problemu do przepisu</h2>
        </div>
        <div className="grid grid-4" style={{ marginTop: '1.2rem' }}>
          <Link to="/akty" className="card card-link">
            <p className="eyebrow">01 · Akty</p>
            <h3>Czytelnia aktów</h3>
            <p className="small">
              Konstytucja, kodeksy i kluczowe ustawy. Spis treści, artykuły, stan prawny i nowelizacje.
            </p>
          </Link>
          <Link to="/szukaj" className="card card-link">
            <p className="eyebrow">02 · Szukaj</p>
            <h3>Przepis, problem, cytat</h3>
            <p className="small">
              Wyszukiwanie po treści artykułów, numerze i nazwie aktu. Każdy wynik z cytatem i linkiem do źródła.
            </p>
          </Link>
          <Link to="/procedury" className="card card-link">
            <p className="eyebrow">03 · Procedury</p>
            <h3>Krok po kroku</h3>
            <p className="small">
              Organ, termin, opłata, forma pisma i tryb odwoławczy. Wskazujemy podstawę i ryzyka.
            </p>
          </Link>
          <Link to="/katalog-pism" className="card card-link">
            <p className="eyebrow">04 · Katalog pism</p>
            <h3>Pisma z podstawą</h3>
            <p className="small">
              Deterministyczne wzory z polami, załącznikami i checklistą. Tylko eksport — bez automatycznego składania.
            </p>
          </Link>
        </div>
      </section>

      <section aria-labelledby="kolekcje-title" style={{ marginTop: '2.8rem' }}>
        <div className="rule" />
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'baseline', flexWrap: 'wrap' }}>
          <div>
            <p className="eyebrow">Kolekcje</p>
            <h2 id="kolekcje-title">Sprawy, nie tylko artykuły</h2>
          </div>
          <Link to="/procedury">Wszystkie procedury →</Link>
        </div>
        <div className="grid grid-3" style={{ marginTop: '1rem' }}>
          {COLLECTIONS.map((collection) => {
            const guideCount = GUIDES.filter((g) => collection.guideDomains.includes(g.domain)).length;
            const templateCount = TEMPLATES.filter((t) => collection.templateCategories.includes(t.category)).length;
            return (
              <Link
                key={collection.id}
                to={collectionPath(collection.id)}
                className="card card-link"
              >
                <div className="tag-row">
                  <span className="tag tag-accent">{guideCount} procedur</span>
                  <span className="tag">{templateCount} wzorów</span>
                  <RiskBadge risk={collection.risk} />
                </div>
                <h3 style={{ marginTop: '0.6rem' }}>{collection.title}</h3>
                <p className="small" style={{ color: 'var(--ink-soft)' }}>
                  {collection.lead}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="popularne-title" style={{ marginTop: '2.8rem' }}>
        <div className="rule" />
        <div className="result-group-heading">
          <div>
            <p className="eyebrow">Na skróty</p>
            <h2 id="popularne-title">Popularne sprawy</h2>
          </div>
          <Link to="/katalog-pism">Katalog pism →</Link>
        </div>
        <ul className="grid grid-4" style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
          {POPULAR.filter((p) => TEMPLATES.some((t) => t.id === p.templateId)).map((p) => (
            <li key={p.templateId}>
              <Link to={`/wzory/${p.templateId}`} className="card card-link" style={{ height: '100%' }}>
                <h3 style={{ fontSize: '1.05rem', margin: 0 }}>{p.label}</h3>
                <p className="small muted" style={{ margin: '0.3rem 0 0' }}>
                  {p.hint}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="nowe-title" style={{ marginTop: '2.8rem' }}>
        <div className="grid grid-2">
          <div>
            <p className="eyebrow">Ostatnia partia</p>
            <h2 id="nowe-title">Ostatnio dodane wzory</h2>
            <p className="small muted">
              {recent.length} wzorów z partii {RECENT_BATCH}. Pokazujemy 8; resztę znajdziesz w katalogu.
            </p>
            <ul>
              {recent.slice(0, 8).map((t) => (
                <li key={t.id}>
                  <Link to={`/wzory/${t.id}`}>{t.title}</Link> <span className="small muted">— {t.category}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card">
            <p className="eyebrow">Pokrycie treści</p>
            <h2>Realne liczby, bez atrap</h2>
            <ul>
              {Object.entries(counts.byCategory)
                .sort((a, b) => b[1] - a[1])
                .map(([cat, n]) => (
                  <li key={cat}>
                    <Link to={`/katalog-pism?kategoria=${encodeURIComponent(cat)}`}>{cat}</Link>: {n}
                  </li>
                ))}
            </ul>
            <p className="small">
              Cel programu to 200 wzorów na akt (4 000 dla 20 aktów). Jesteśmy na {counts.total}. Budujemy partiami z
              weryfikacją podstawy prawnej. <Link to="/pokrycie">Zobacz pokrycie</Link>.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="zasady-title" style={{ marginTop: '2.8rem' }}>
        <div className="grid grid-2">
          <div>
            <p className="eyebrow">Jak to działa</p>
            <h2 id="zasady-title">Cytat albo cisza</h2>
            <p>
              Każdy wynik wskazuje akt, artykuł i wersję tekstu. Nie używamy modelu językowego do ustalania przepisów.
              Wyszukiwanie jest deterministyczne, a cytat pochodzi z tekstu pobranego z API Sejmu.
            </p>
            <p>
              Jeżeli zapytanie wykracza poza korpus, ePapug nie dopowiada. Pokazuje brak podstawy i kieruje do
              prawnika. To celowe ograniczenie, nie awaria.
            </p>
            <Link className="btn btn-secondary" to="/o-aplikacji">
              Granice aplikacji
            </Link>
          </div>
          <div className="banner banner-warn" style={{ margin: 0 }}>
            <h2>Zanim skorzystasz</h2>
            <p>
              Informacje mogą być nieaktualne i nie odpowiadać Twojemu stanowi faktycznemu. Przed złożeniem pisma,
              wniesieniem środka zaskarżenia lub stawieniem się w sądzie skonsultuj się z prawnikiem.
            </p>
            <p>
              Pytania i dane nie są objęte tajemnicą zawodową. Nie wpisuj danych, których nie chcesz przechowywać
              lokalnie.
            </p>
            <p>
              <Link to="/prywatnosc">Jak chronimy dane</Link> · <a href="tel:112">112</a>
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="akty-home-title" style={{ marginTop: '2.8rem' }}>
        <div className="rule" />
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'baseline', flexWrap: 'wrap' }}>
          <div>
            <p className="eyebrow">Korpus</p>
            <h2 id="akty-home-title">Akty w czytelni</h2>
          </div>
          <Link to="/akty">Wszystkie akty →</Link>
        </div>
        <div className="grid grid-3" style={{ marginTop: '1rem' }}>
          {(corpus?.acts ?? []).slice(0, 6).map((act) => (
            <Link key={act.slug} to={`/akty/${act.slug}`} className="card card-link">
              <div className="tag-row">
                <span className="tag tag-accent">{act.coverage === 'structured' ? 'struktura' : act.coverage}</span>
                <span className="tag">{act.articleCount} art.</span>
              </div>
              <h3 style={{ marginTop: '0.6rem' }}>{act.shortTitle}</h3>
              <p className="small muted" style={{ marginBottom: 0 }}>
                {act.displayAddress} · stan na {formatDate(act.validFrom)}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <AssistantPanel />
    </>
  );
}
