import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import DisclaimerGate from './components/DisclaimerGate';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import ActsPage from './pages/ActsPage';
import ActPage from './pages/ActPage';
import GuidesPage from './pages/GuidesPage';
import GuidePage from './pages/GuidePage';
import DeadlinesPage from './pages/DeadlinesPage';
import CasesPage from './pages/CasesPage';
import TemplatesPage from './pages/TemplatesPage';
import TemplateDetailPage from './pages/TemplateDetailPage';
import CollectionPage from './pages/CollectionPage';
import CoveragePage from './pages/CoveragePage';
import SourcesPage from './pages/SourcesPage';
import AboutPage from './pages/AboutPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import NotFoundPage from './pages/NotFoundPage';
import { DISCLAIMER_TEXT, DISCLAIMER_VERSION } from './lib/disclaimer';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Przejdź do treści
      </a>
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="wordmark" aria-label="ePapug — strona główna">
            e<span>Papug</span>
            <span className="wordmark-sub">Prawo. Źródła. Kontekst.</span>
          </Link>
          <nav className="main-nav" aria-label="Nawigacja główna">
            <NavLink to="/szukaj">Szukaj</NavLink>
            <NavLink to="/akty">Akty</NavLink>
            <NavLink to="/procedury">Procedury</NavLink>
            <NavLink to="/sprawy-karne">Sprawy karne</NavLink>
            <NavLink to="/terminy">Terminy</NavLink>
            <NavLink to="/wzory">Wzory</NavLink>
            <NavLink to="/zrodla">Źródła</NavLink>
            <NavLink to="/sprawy">Moje sprawy</NavLink>
          </nav>
        </div>
      </header>
      <main id="main" className="page">
        {children}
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
              <Route path="/terminy" element={<DeadlinesPage />} />
              <Route path="/wzory" element={<TemplatesPage />} />
              <Route path="/wzory/:id" element={<TemplateDetailPage />} />
              <Route path="/zrodla" element={<SourcesPage />} />
              <Route path="/sprawy" element={<CasesPage />} />
              <Route path="/o-aplikacji" element={<AboutPage />} />
              <Route path="/prywatnosc" element={<PrivacyPage />} />
              <Route path="/regulamin" element={<TermsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Layout>
        </>
      ) : null}
    </>
  );
}
