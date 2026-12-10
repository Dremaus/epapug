import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import DisclaimerGate from './components/DisclaimerGate';
import ThemeSwitch from './components/ThemeSwitch';
import OfflineNotice from './components/OfflineNotice';
import TutorialPanel from './tutorial/TutorialPanel';
import { reopenTutorial } from './tutorial/progress';
import ChunkErrorBoundary from './components/ChunkErrorBoundary';
import SeoHead from './components/SeoHead';
const HomePage = lazy(() => import('./pages/HomePage'));
const SearchPage = lazy(() => import('./pages/SearchPage'));
const ActsPage = lazy(() => import('./pages/ActsPage'));
const ActPage = lazy(() => import('./pages/ActPage'));
const GuidesPage = lazy(() => import('./pages/GuidesPage'));
const GuidePage = lazy(() => import('./pages/GuidePage'));
const DeadlinesPage = lazy(() => import('./pages/DeadlinesPage'));
const CasesPage = lazy(() => import('./pages/CasesPage'));
const TemplatesPage = lazy(() => import('./pages/TemplatesPage'));
const TemplateDetailPage = lazy(() => import('./pages/TemplateDetailPage'));
const CollectionPage = lazy(() => import('./pages/CollectionPage'));
const CoveragePage = lazy(() => import('./pages/CoveragePage'));
const CommentariesPage = lazy(() => import('./pages/CommentariesPage'));
const CatalogPage = lazy(() => import('./pages/CatalogPage'));
const SourcesPage = lazy(() => import('./pages/SourcesPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const AskPage = lazy(() => import('./pages/AskPage'));
import NotFoundPage from './pages/NotFoundPage';
import { DISCLAIMER_TEXT, DISCLAIMER_VERSION } from './lib/disclaimer';
import { VERSUS_WEB_ENABLED } from './lib/versus';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/**
 * Nawigacja główna. Od 600 px: wszystkie linki w jednym ciągu (bez zmian względem sesji 3).
 * Poniżej 600 px: 4 linki najczęstszych zadań + menu „Więcej” z pozostałymi (decyzja właściciela, sesja 4).
 * Kolejność i nazwy linków są te same; zmienia się tylko miejsce pięciu linków na wąskim ekranie.
 */
const NAV_ITEMS: { to: string; label: string; primary: boolean }[] = [
  { to: '/szukaj', label: 'Szukaj', primary: true },
  { to: '/akty', label: 'Akty', primary: false },
  { to: '/procedury', label: 'Procedury', primary: true },
  { to: '/katalog-pism', label: 'Katalog pism', primary: true },
  { to: '/sprawy-karne', label: 'Sprawy karne', primary: false },
  { to: '/kolekcje/rodzina', label: 'Rodzina i spadek', primary: false },
  { to: '/terminy', label: 'Terminy', primary: true },
  { to: '/zrodla', label: 'Źródła', primary: false },
  { to: '/sprawy', label: 'Moje sprawy', primary: false },
  ...(VERSUS_WEB_ENABLED ? [{ to: '/zapytaj', label: 'Zapytaj', primary: false }] : [])
];

function MainNav() {
  const { pathname } = useLocation();
  const moreRef = useRef<HTMLDetailsElement>(null);
  const secondary = NAV_ITEMS.filter((i) => !i.primary);
  const activeSecondary = secondary.find((i) => pathname === i.to || pathname.startsWith(`${i.to}/`));

  useEffect(() => {
    if (moreRef.current) moreRef.current.open = false;
  }, [pathname]);

  function onMoreKeyDown(e: React.KeyboardEvent<HTMLDetailsElement>) {
    if (e.key !== 'Escape' || !moreRef.current?.open) return;
    moreRef.current.open = false;
    moreRef.current.querySelector('summary')?.focus();
  }

  return (
    <nav className="main-nav" aria-label="Nawigacja główna">
      {NAV_ITEMS.map((i) => (
        <NavLink key={i.to} to={i.to} className={i.primary ? undefined : 'nav-secondary'}>
          {i.label}
        </NavLink>
      ))}
      <details className="nav-more" ref={moreRef} onKeyDown={onMoreKeyDown}>
        <summary className={activeSecondary ? 'is-active' : undefined}>
          Więcej
          {activeSecondary ? <span className="sr-only">: {activeSecondary.label} (bieżąca strona)</span> : null}
        </summary>
        <div className="nav-more-panel">
          {secondary.map((i) => (
            <NavLink key={i.to} to={i.to}>
              {i.label}
            </NavLink>
          ))}
        </div>
      </details>
    </nav>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  const [tutorialOpen, setTutorialOpen] = useState(false);
  return (
    <>
      <SeoHead />
      <a className="skip-link" href="#main">
        Przejdź do treści
      </a>
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="wordmark" title="ePapug — strona główna">
            e<span>Papug</span>
            <span className="wordmark-sub">Prawo. Źródła. Kontekst.</span>
          </Link>
          <MainNav />
          <button
            type="button"
            className="btn btn-quiet tutorial-toggle"
            aria-expanded={tutorialOpen}
            aria-controls="tutorial-panel"
            onClick={() => {
              if (!tutorialOpen) reopenTutorial();
              setTutorialOpen((open) => !open);
            }}
          >
            Samouczek
          </button>
        </div>
      </header>
      <main id="main" className={tutorialOpen ? 'page page-with-tutorial' : 'page'}>
        {tutorialOpen ? <TutorialPanel onHide={() => setTutorialOpen(false)} /> : null}
        <div className="page-content">
          <OfflineNotice />
          {children}
        </div>
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <p className="wordmark" style={{ fontSize: '1.35rem' }}>
              e<span>Papug</span>
            </p>
            <p>
              Informacyjna i edukacyjna aplikacja o polskim prawie. Pokazuje przepisy, procedury i źródła. Nie świadczy
              pomocy prawnej.
            </p>
            <p className="footer-operator">
              Operator i dane rejestrowe: <strong>do uzupełnienia przed publikacją</strong>. Kontakt, regulamin i polityka
              prywatności wymagają uzupełnienia przez właściciela projektu.
            </p>
          </div>
          <div>
            <h2>Ważne</h2>
            <ul>
              <li>
                <Link to="/o-aplikacji">O aplikacji i granice</Link>
              </li>
              <li>
                <Link to="/prywatnosc">Prywatność i dane</Link>
              </li>
              <li>
                <Link to="/regulamin">Regulamin</Link>
              </li>
              <li>
                <a href="tel:112">Zagrożenie życia: 112</a>
              </li>
            </ul>
          </div>
          <div>
            <h2>Źródła</h2>
            <ul>
              <li>
                <a href="https://api.sejm.gov.pl/eli/" rel="noreferrer" target="_blank">
                  API Sejmu / ISAP
                </a>
              </li>
              <li>
                <a href="https://dziennikustaw.gov.pl/" rel="noreferrer" target="_blank">
                  Dziennik Ustaw
                </a>
              </li>
              <li>
                <a href="https://eur-lex.europa.eu/" rel="noreferrer" target="_blank">
                  EUR-Lex
                </a>
              </li>
              <li>
                <Link to="/zrodla">Biblioteka źródeł</Link>
              </li>
              <li>
                <Link to="/pokrycie">Pokrycie treści</Link>
              </li>
            </ul>
          </div>
          <ThemeSwitch />
        </div>
        <div className="footer-inner">
          <p className="footer-disclaimer">
            <strong>Zastrzeżenie (wersja {DISCLAIMER_VERSION}):</strong> {DISCLAIMER_TEXT}
          </p>
        </div>
      </footer>
    </>
  );
}

export default function App() {
  const [ready, setReady] = useState(false);

  return (
    <>
      <DisclaimerGate onAccepted={() => setReady(true)} />
      {ready ? (
        <>
          <ScrollToTop />
          <Layout>
            <ChunkErrorBoundary>
            <Suspense fallback={<p role="status" className="small muted">Wczytywanie…</p>}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/szukaj" element={<SearchPage />} />
              <Route path="/akty" element={<ActsPage />} />
              <Route path="/akty/:slug" element={<ActPage />} />
              <Route path="/procedury" element={<GuidesPage />} />
              <Route path="/procedury/:id" element={<GuidePage />} />
              <Route path="/sprawy-karne" element={<CollectionPage collectionId="sprawy-karne" />} />
              <Route path="/kolekcje/:id" element={<CollectionPage />} />
              <Route path="/pokrycie" element={<CoveragePage />} />
              <Route path="/komentarze" element={<CommentariesPage />} />
              <Route path="/terminy" element={<DeadlinesPage />} />
              <Route path="/wzory" element={<TemplatesPage />} />
              <Route path="/katalog-pism" element={<CatalogPage />} />
              <Route path="/wzory/:id" element={<TemplateDetailPage />} />
              <Route path="/zrodla" element={<SourcesPage />} />
              <Route path="/sprawy" element={<CasesPage />} />
              <Route path="/o-aplikacji" element={<AboutPage />} />
              <Route path="/prywatnosc" element={<PrivacyPage />} />
              <Route path="/regulamin" element={<TermsPage />} />
              <Route path="/zapytaj" element={<AskPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
            </Suspense>
            </ChunkErrorBoundary>
          </Layout>
        </>
      ) : null}
    </>
  );
}
