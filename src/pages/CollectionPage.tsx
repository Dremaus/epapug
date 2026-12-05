import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getCollection } from '../data/collections';
import { GUIDES } from '../data/guides';
import { TEMPLATES } from '../data/templates';
import { formatDate, loadCorpusIndex } from '../lib/corpus';
import type { CorpusIndex } from '../lib/types';
import HighRiskBanner from '../components/HighRiskBanner';
import RiskBadge from '../components/RiskBadge';
import NextSteps from '../components/NextSteps';
import { COLLECTIONS, collectionPath } from '../data/collections';

export default function CollectionPage({ collectionId }: { collectionId?: string }) {
  const params = useParams();
  const id = collectionId ?? params.id ?? 'sprawy-karne';
  const collection = getCollection(id);
  const [corpus, setCorpus] = useState<CorpusIndex | null>(null);

  useEffect(() => {
    loadCorpusIndex()
      .then(setCorpus)
      .catch(() => setCorpus(null));
  }, []);

  const guides = useMemo(
    () => (collection ? GUIDES.filter((g) => collection.guideDomains.includes(g.domain)) : []),
    [collection]
  );
  const templates = useMemo(
    () => (collection ? TEMPLATES.filter((t) => collection.templateCategories.includes(t.category)) : []),
    [collection]
  );
  const acts = useMemo(() => {
    if (!collection) return [];
    return collection.actSlugs
      .map((slug) => corpus?.acts.find((a) => a.slug === slug))
      .filter((a): a is NonNullable<typeof a> => Boolean(a));
  }, [collection, corpus]);

  if (!collection) {
    return (
      <div className="empty-state">
        <h1>Nie znaleziono kolekcji</h1>
        <p>Sprawdź adres lub wróć do strony głównej.</p>
        <Link className="btn" to="/">
          Strona główna
        </Link>
      </div>
    );
  }

  return (
    <>
      <nav aria-label="Ścieżka" className="small muted" style={{ marginBottom: '0.6rem' }}>
        <Link to="/">Start</Link> / Kolekcje / {collection.title}
      </nav>

      <p className="eyebrow">Kolekcja</p>
      <h1>{collection.title}</h1>
      <p className="lede">{collection.lead}</p>
      <p>{collection.description}</p>

      {collection.risk === 'high' ? (
        <HighRiskBanner categories={['sprawy wysokiego ryzyka — wymagają weryfikacji prawnika']} />
      ) : null}

      <div className="stat-row">
        <div className="stat">
          <strong>{guides.length}</strong>
          <span>procedur</span>
        </div>
        <div className="stat">
          <strong>{templates.length}</strong>
          <span>wzorów pism</span>
        </div>
        <div className="stat">
          <strong>{acts.length}</strong>
          <span>aktów w czytelni</span>
        </div>
        <div className="stat">
          <strong>112</strong>
          <span>zagrożenie życia</span>
        </div>
      </div>

      <section aria-labelledby="collection-guides" style={{ marginTop: '1.8rem' }}>
        <div className="rule" />
        <p className="eyebrow">Krok po kroku</p>
        <h2 id="collection-guides">Procedury</h2>
        {guides.length === 0 ? (
          <div className="empty-state">
            <h2>Brak procedur w tej kolekcji</h2>
            <p>{collection.emptyMessage}</p>
          </div>
        ) : (
          <div className="grid grid-2">
            {guides.map((guide) => (
              <Link key={guide.id} to={`/procedury/${guide.id}`} className="card card-link">
                <div className="tag-row">
                  <span className="tag tag-accent">{guide.domain}</span>
                  <RiskBadge risk={guide.risk} />
                </div>
                <h3 style={{ marginTop: '0.6rem' }}>{guide.title}</h3>
                <p className="small" style={{ color: 'var(--ink-soft)' }}>
                  {guide.problem}
                </p>
                <p className="small muted" style={{ marginBottom: 0 }}>
                  Organ: {guide.authority}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby="collection-templates" style={{ marginTop: '2rem' }}>
        <div className="rule" />
        <p className="eyebrow">Pisma i wnioski</p>
        <h2 id="collection-templates">Wzory</h2>
        <p className="small">
          {collection.templateCategories.map((cat) => (
            <Link key={cat} to={`/katalog-pism?kategoria=${encodeURIComponent(cat)}`} style={{ marginRight: '0.8rem' }}>
              {cat} w katalogu pism →
            </Link>
          ))}
        </p>
        {templates.length === 0 ? (
          <div className="empty-state">
            <h2>Brak wzorów w tej kolekcji</h2>
            <p>{collection.emptyMessage}</p>
          </div>
        ) : (
          <div className="grid grid-2">
            {templates.map((template) => (
              <Link key={template.id} to={`/wzory/${template.id}`} className="card card-link">
                <div className="tag-row">
                  <span className="tag tag-accent">{template.category}</span>
                  <RiskBadge risk={template.risk} />
                  <span className="tag">wersja {template.version}</span>
                </div>
                <h3 style={{ marginTop: '0.6rem' }}>{template.title}</h3>
                <p className="small" style={{ color: 'var(--ink-soft)' }}>
                  {template.description}
                </p>
                <p className="small muted" style={{ marginBottom: 0 }}>
                  Organ: {template.authority} · Termin: {template.deadline}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby="collection-acts" style={{ marginTop: '2rem' }}>
        <div className="rule" />
        <p className="eyebrow">Źródła</p>
        <h2 id="collection-acts">Przepisy w czytelni</h2>
        <div className="grid grid-2">
          {acts.map((act) => (
            <Link key={act.slug} to={`/akty/${act.slug}`} className="card card-link">
              <div className="tag-row">
                <span className="tag">{act.articleCount} artykułów</span>
                <span className="tag">stan na {formatDate(act.validFrom)}</span>
              </div>
              <h3 style={{ marginTop: '0.6rem' }}>{act.shortTitle}</h3>
              <p className="small muted" style={{ marginBottom: 0 }}>
                {act.displayAddress}
              </p>
            </Link>
          ))}
          {acts.length === 0 ? (
            <p className="small muted">Nie udało się wczytać metadanych aktów. Otwórz czytelnię aktów.</p>
          ) : null}
        </div>
      </section>

      <NextSteps steps={collection.nextSteps} questions={collection.lawyerQuestions} />

      <section aria-labelledby="other-collections" style={{ marginTop: '2rem' }}>
        <div className="rule" />
        <h2 id="other-collections">Inne kolekcje</h2>
        <ul className="tag-row" style={{ listStyle: 'none', padding: 0 }}>
          {COLLECTIONS.filter((c) => c.id !== collection.id).map((c) => (
            <li key={c.id}>
              <Link className="btn btn-secondary" to={collectionPath(c.id)}>
                {c.title}
              </Link>
            </li>
          ))}
          <li>
            <Link className="btn btn-secondary" to="/katalog-pism">
              Katalog pism
            </Link>
          </li>
        </ul>
      </section>
    </>
  );
}
