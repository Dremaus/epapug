import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { loadCommentaries, loadOpenCommentaryIndex } from '../lib/corpus';
import type { CommentariesFile, OpenCommentaryIndex } from '../lib/types';

function pct(part: number, total: number) {
  if (!total) return '0%';
  return `${((part / total) * 100).toFixed(1).replace('.', ',')}%`;
}

export default function CommentariesPage() {
  const [data, setData] = useState<CommentariesFile | null>(null);
  const [open, setOpen] = useState<OpenCommentaryIndex | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([loadCommentaries(), loadOpenCommentaryIndex()])
      .then(([commentaries, openIndex]) => {
        if (!active) return;
        setData(commentaries);
        setOpen(openIndex);
      })
      .catch((e: Error) => {
        if (active) setError(e.message);
      });
    return () => {
      active = false;
    };
  }, []);

  if (error) {
    return (
      <div className="error-box" role="alert">
        <h1>Nie można wczytać rejestru komentarzy</h1>
        <p>{error}</p>
        <p>
          <Link to="/zrodla">Przejdź do rejestru źródeł</Link>
        </p>
      </div>
    );
  }

  if (!data || !open) return <p className="loading">Wczytywanie rejestru komentarzy…</p>;

  const { stats, actStats } = data;
  const openGaps = open.totals.articles - open.totals.withCommentary;
  const rows = Object.entries(open.acts).sort(
    (a, b) => b[1].withCommentary - a[1].withCommentary || a[1].shortTitle.localeCompare(b[1].shortTitle, 'pl')
  );
  const missing = rows.flatMap(([slug, row]) =>
    (row.missingKeys ?? []).map((key) => ({ slug, shortTitle: row.shortTitle, key }))
  );

  return (
    <>
      <p className="eyebrow">Komentarze</p>
      <h1>Komentarz do każdego artykułu — ile naprawdę mamy</h1>
      <p className="lede">
        Każdy artykuł w czytelni ma panel „Komentarz i źródła”. Pokazuje on otwarty komentarz, wskazanie z rejestru
        źródeł eksperckich albo jawną lukę. Nie dopisujemy interpretacji na żądanie i nie kopiujemy płatnych publikacji.
      </p>

      <div className="stat-row">
        <div className="stat">
          <strong>
            {open.totals.withCommentary} / {open.totals.articles}
          </strong>
          <span>artykułów z komentarzem otwartym ({pct(open.totals.withCommentary, open.totals.articles)})</span>
        </div>
        <div className="stat">
          <strong>{openGaps}</strong>
          <span>bez komentarza otwartego</span>
        </div>
        <div className="stat">
          <strong>{stats.articlesWithSpecificSource}</strong>
          <span>konkretne wskazanie eksperckie lub urzędowe</span>
        </div>
        <div className="stat">
          <strong>{stats.articlesWithPointerOnly}</strong>
          <span>tylko wskazanie zakresu publikacji</span>
        </div>
        <div className="stat">
          <strong>{stats.articlesWithExpertCommentary}</strong>
          <span>komentarz z publikacji eksperckiej</span>
        </div>
      </div>

      <div className="banner">
        <h2>Dwie warstwy, nie jedna jakość</h2>
        <p>
          <strong>Komentarz otwarty</strong> pochodzi z projektu Open Commentary (Apache-2.0). To opracowanie adwokata
          z użyciem narzędzi AI, na podstawie urzędowego tekstu jednolitego, bez recenzji naukowej. Jest dostępny dla{' '}
          {open.totals.withCommentary} z {open.totals.articles} artykułów.
        </p>
        <p>
          <strong>Rejestr źródeł</strong> to osobna warstwa: {stats.articlesWithAnySource} artykułów ma wskazanie
          publikacji lub orzeczenia, z czego {stats.articlesWithSpecificSource} wskazuje konkretny artykuł, a{' '}
          {stats.articlesWithPointerOnly} tylko zakres. Płatne komentarze (LEX, Legalis, C.H. Beck) nadal wymagają
          licencji.
        </p>
      </div>

      <div className="banner banner-warn">
        <h2>Ograniczenia komentarza otwartego</h2>
        <p>
          To źródło wtórne, nie recenzowana literatura i nie porada prawna. Może nie uwzględniać najnowszych nowelizacji
          i orzecznictwa. Przed użyciem sprawdź brzmienie przepisu w ISAP lub Dz.U. oraz aktualną linię orzecznictwa.
          Panel pokazuje autora, licencję i link do pliku źródłowego.
        </p>
      </div>

      <section className="card" aria-labelledby="commentary-acts-title">
        <h2 id="commentary-acts-title">Pokrycie według aktów</h2>
        <p className="small muted">
          „Otwarty” to komentarz Apache-2.0. „Konkretne” to wpis z rejestru źródeł wskazujący ten artykuł. „Tylko
          zakres” oznacza publikację obejmującą obszar, bez tezy do artykułu.
        </p>
        <div className="table-wrap">
          <table>
            <caption className="sr-only">Pokrycie komentarzy według aktów</caption>
            <thead>
              <tr>
                <th scope="col">Akt</th>
                <th scope="col">Artykuły</th>
                <th scope="col">Otwarty</th>
                <th scope="col">Brak otwartego</th>
                <th scope="col">Konkretne eksperckie</th>
                <th scope="col">Tylko zakres</th>
                <th scope="col">Pokrycie otwarte</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([slug, row]) => {
                const expert = actStats[slug];
                return (
                  <tr key={slug}>
                    <th scope="row">
                      <Link to={`/akty/${slug}`}>{row.shortTitle}</Link>
                    </th>
                    <td>{row.totalArticles}</td>
                    <td>{row.withCommentary}</td>
                    <td>{row.missing}</td>
                    <td>{expert?.withSpecific ?? 0}</td>
                    <td>{expert?.pointerOnly ?? 0}</td>
                    <td>{pct(row.withCommentary, row.totalArticles)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card" aria-labelledby="commentary-missing-title">
        <h2 id="commentary-missing-title">Artykuły bez komentarza otwartego ({missing.length})</h2>
        <p className="small muted">
          Te artykuły nie mają też konkretnego wskazania eksperckiego. Link prowadzi do tekstu; panel przy artykule
          pokaże jawną lukę. To lista do uzupełnienia w kolejnych partiach źródeł.
        </p>
        <ul className="missing-list">
          {missing.map((item) => (
            <li key={`${item.slug}:${item.key}`}>
              <Link to={`/akty/${item.slug}#art-${item.key}`}>
                {item.shortTitle}, art. {item.key}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid grid-2" style={{ alignItems: 'start' }}>
        <section className="card" aria-labelledby="commentary-method-title">
          <h2 id="commentary-method-title">Metoda</h2>
          <ol>
            <li>
              Otwarte komentarze pobieramy z repozytoriów <code>LexaurinTheDog/Komentar-PL-*</code> (Apache-2.0) i
              parsujemy nagłówki <code>### Art.</code>.
            </li>
            <li>Mapujemy tylko artykuły istniejące w korpusie. Nagłówki z indeksem górnym pomijamy, żeby nie tworzyć fałszywych przypisań.</li>
            <li>Usuwamy dosłowne brzmienie przepisu (jest w korpusie) i zostawiamy komentarz. Formatowanie normalizujemy.</li>
            <li>Rejestr ekspercki mapuje tylko źródła z pola <code>relevantArticles</code>; zakres nie jest liczony jako komentarz do artykułu.</li>
          </ol>
        </section>

        <section className="card" aria-labelledby="commentary-next-title">
          <h2 id="commentary-next-title">Źródło i licencja</h2>
          <p>
            <strong>{open.source.name}</strong>, autor: {open.source.author}. Licencja: {open.source.license}. Zmiany:
            usunięto brzmienie przepisu, znormalizowano formatowanie.
          </p>
          <p className="small">
            <a href={open.source.url} target="_blank" rel="noreferrer">
              Open Commentary
            </a>
            {' · '}
            <a href={open.licenseUrl} target="_blank" rel="noreferrer">
              Tekst licencji Apache-2.0
            </a>
          </p>
          <p className="small muted">
            Rejestr wygenerowano {data.generatedAt}; komentarze otwarte {open.generatedAt}. Pełna metodyka:{' '}
            <code>docs/COMMENTARIES.md</code> i <code>docs/OPEN_COMMENTARY.md</code>.
          </p>
          <p>
            <Link to="/zrodla">Rejestr źródeł</Link>
            {' · '}
            <Link to="/pokrycie">Pokrycie wzorów i procedur</Link>
          </p>
        </section>
      </div>

      <div className="banner">
        <h2>Luki, które zostają</h2>
        <p>
          {openGaps} artykułów nie ma komentarza otwartego. {stats.articlesWithPointerOnly} artykułów ma wyłącznie
          wskazanie zakresu publikacji, a nie tezę do artykułu. Płatne komentarze nadal wymagają licencji i przeglądu
          prawnika. Panel przy artykule pokazuje, która warstwa jest dostępna.
        </p>
      </div>
    </>
  );
}
