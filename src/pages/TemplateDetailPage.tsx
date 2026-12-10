import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Document, Packer, Paragraph, TextRun, AlignmentType, HeadingLevel } from 'docx';
import { TEMPLATES } from '../data/templates';
import { redirectTarget } from '../data/template-redirects';
import { corpusStateFor, formatCorpusState, type CorpusState } from '../data/corpus-state';
import { reviewStatus } from '../data/catalog';
import { loadCorpusIndex } from '../lib/corpus';
import TemplateProvenance from '../components/TemplateProvenance';
import { relatedGuidesForTemplate, CATEGORY_DOMAIN } from '../data/relations';
import { COLLECTIONS, collectionPath } from '../data/collections';
import NextSteps from '../components/NextSteps';
import CitationBlock from '../components/CitationBlock';
import CaseAnchors from '../components/CaseAnchors';
import HighRiskBanner from '../components/HighRiskBanner';
import RiskBadge from '../components/RiskBadge';
import { appendAudit, DISCLAIMER_VERSION } from '../lib/disclaimer';
import { watermarkText } from '../lib/watermark';
import { completeTutorialStep } from '../tutorial/progress';

const TEMPLATE_DISCLAIMER = `To jest wyłącznie wzór dokumentu, a nie porada prawna. Twórca aplikacji ePapug nie ponosi odpowiedzialności za skutki wykorzystania, modyfikacji, złożenia lub zaniechania złożenia dokumentu. Przed użyciem zweryfikuj treść, podstawę prawną, właściwy organ, termin i załączniki z prawnikiem. Użytkownik ponosi pełną odpowiedzialność za treść i skutki użycia.`;

export default function TemplateDetailPage() {
  const { id } = useParams();
  const template = TEMPLATES.find((t) => t.id === id);
  const [values, setValues] = useState<Record<string, string>>({});
  const [understood, setUnderstood] = useState(false);
  const [message, setMessage] = useState('');
  const [exportError, setExportError] = useState('');
  const [busy, setBusy] = useState(false);

  const missing = useMemo(() => {
    if (!template) return [];
    return template.fields.filter((f) => f.required && !values[f.id]?.trim()).map((f) => f.label);
  }, [template, values]);

  const [corpus, setCorpus] = useState<CorpusState | null>(null);
  const [corpusError, setCorpusError] = useState('');

  useEffect(() => {
    if (!template) return;
    let alive = true;
    loadCorpusIndex()
      .then((index) => {
        if (alive) setCorpus(corpusStateFor(template, index.acts));
      })
      .catch((e: Error) => {
        if (alive) setCorpusError(e.message);
      });
    return () => {
      alive = false;
    };
  }, [template]);

  const redirectTo = redirectTarget(id);
  if (redirectTo) return <Navigate replace to={`/wzory/${redirectTo}`} />;

  if (!template) {
    return (
      <div className="empty-state">
        <h1>Nie znaleziono wzoru</h1>
        <p>Sprawdź adres lub wróć do biblioteki wzorów.</p>
        <Link className="btn" to="/wzory">
          Wróć do wzorów
        </Link>
      </div>
    );
  }

  const tpl = template;
  const review = reviewStatus(tpl);
  const preview = tpl.body(values);
  const exportBlocked = tpl.requiresLegalReviewBeforeExport === true;
  const canExport = understood && missing.length === 0 && tpl.status === 'current' && !exportBlocked;

  function setField(fieldId: string, value: string) {
    setValues((prev) => ({ ...prev, [fieldId]: value }));
  }

  async function exportDocx() {
    if (!canExport) return;
    setBusy(true);
    setMessage('');
    setExportError('');
    try {
      const paragraphs = preview.split('\n').map(
        (line) =>
          new Paragraph({
            children: [new TextRun({ text: line, font: 'Georgia', size: 22 })],
            spacing: { after: 120 }
          })
      );
      const doc = new Document({
        creator: 'ePapug',
        title: tpl.title,
        description: `${tpl.title} — wzór. ${TEMPLATE_DISCLAIMER}`,
        sections: [
          {
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: watermarkText(tpl.risk),
                    bold: true,
                    color: tpl.risk === 'high' ? '8F2D24' : '256B5A',
                    size: 20
                  })
                ]
              }),
              new Paragraph({
                heading: HeadingLevel.HEADING_1,
                children: [new TextRun({ text: tpl.title, font: 'Georgia' })]
              }),
              new Paragraph({
                children: [
                  new TextRun({
                    text: `Wzór: ${tpl.id}, wersja ${tpl.version}, redakcja: ${tpl.lastReviewed}, przegląd prawnika: ${review}. Podstawa: ${tpl.legalBasis.map((c) => `${c.actShort} art. ${c.article}`).join(', ')}. Stan korpusu: ${corpus ? formatCorpusState(corpus) : 'nie wczytano — sprawdź w ISAP'}.`,
                    size: 18,
                    color: '555555'
                  })
                ]
              }),
              ...paragraphs,
              new Paragraph({ text: '', spacing: { before: 300 } }),
              new Paragraph({
                children: [
                  new TextRun({ text: 'ZASTRZEŻENIE', bold: true, size: 18 }),
                  new TextRun({ text: ` ${TEMPLATE_DISCLAIMER}`, size: 18 })
                ]
              }),
              new Paragraph({
                children: [
                  new TextRun({
                    text: `Wygenerowano w ePapug. Wersja zastrzeżenia: ${DISCLAIMER_VERSION}. To nie jest porada prawna. W zagrożeniu życia dzwoń pod 112.`,
                    size: 16,
                    color: '666666'
                  })
                ]
              })
            ]
          }
        ]
      });
      const blob = await Packer.toBlob(doc);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `epapug-${tpl.id}-${new Date().toISOString().slice(0, 10)}.docx`;
      a.click();
      URL.revokeObjectURL(url);
      appendAudit('template_export_docx', {
        template: tpl.id,
        version: tpl.version,
        disclaimerVersion: DISCLAIMER_VERSION,
        risk: tpl.risk
      });
      setMessage('Wyeksportowano DOCX. Sprawdź treść przed użyciem.');
      completeTutorialStep('prepare-template');
    } catch {
      setExportError('Nie udało się wygenerować pliku DOCX. Spróbuj ponownie — wpisane dane pozostają w formularzu.');
    } finally {
      setBusy(false);
    }
  }

  function printPdf() {
    if (!canExport) return;
    appendAudit('template_export_print', {
      template: tpl.id,
      version: tpl.version,
      disclaimerVersion: DISCLAIMER_VERSION,
      risk: tpl.risk
    });
    window.print();
  }

  return (
    <>
      <nav aria-label="Ścieżka" className="small muted" style={{ marginBottom: '0.6rem' }}>
        <Link to="/wzory">Wzory</Link> / {template.title}
      </nav>

      <div className="tag-row">
        <span className="tag tag-accent">{template.category}</span>
        <RiskBadge risk={template.risk} />
        <span className="tag">wersja {template.version}</span>
        <span className="tag">{template.status === 'current' ? 'aktualny' : 'nieaktualny'}</span>
      </div>
      <h1 style={{ marginTop: '0.6rem' }}>{template.title}</h1>
      <p className="lede">{template.description}</p>

      <TemplateProvenance
        review={review}
        reviewer={template.review?.reviewer}
        reviewedAt={template.review?.reviewedAt}
        editedAt={template.lastReviewed}
        corpus={corpus}
        corpusError={corpusError}
      />

      {template.risk === 'high' ? (
        <HighRiskBanner categories={['pismo wysokiego ryzyka — wymaga weryfikacji prawnika']} />
      ) : null}

      {exportBlocked ? (
        <div className="banner banner-danger" role="alert">
          <h2>Eksport wstrzymany do przeglądu prawnego</h2>
          <p>
            Ten wzór dotyczy sprawy o nieodwracalnych skutkach. Możesz przeczytać treść i checklistę, ale ePapug nie
            pozwoli wyeksportować ani wydrukować pisma, dopóki nie przejrzy go prawnik. Skorzystaj z pomocy adwokata,
            radcy prawnego lub punktu nieodpłatnej pomocy prawnej.
          </p>
        </div>
      ) : null}

      <div className="banner banner-warn">
        <h2>Kiedy nie używać tego wzoru</h2>
        <ul>
          <li>Gdy sprawa jest sporna, trwa lub wymaga pozwu, apelacji albo innego środka zaskarżenia.</li>
          <li>Gdy nie znasz właściwego organu, terminu lub nie masz kompletu załączników.</li>
          <li>Gdy potrzebujesz reprezentacji, oceny szans albo strategii procesowej.</li>
          <li>Gdy wzór ma status „nieaktualny” lub nie odpowiada Twojemu stanowi faktycznemu.</li>
          <li>Gdy sprawa dotyczy zatrzymania, przemocy, opieki nad dzieckiem, alimentów lub dużych kwot — skontaktuj się z prawnikiem.</li>
        </ul>
      </div>

      <div className="banner banner-warn">
        <h2>Zanim wygenerujesz pismo</h2>
        <p>{TEMPLATE_DISCLAIMER}</p>
        <p className="small">
          Wersja zastrzeżenia: {DISCLAIMER_VERSION}. Zgoda i wersja wzoru zostaną zapisane w lokalnym dzienniku zdarzeń.
        </p>
      </div>

      {template.caseAnchors?.length ? (
        <CaseAnchors anchors={template.caseAnchors} />
      ) : (
        <p className="small muted case-anchor-empty">
          Brak opisanych publicznych rozstrzygnięć dla tego instrumentu. To nie znaczy, że pismo nie działa:
          publikowane są głównie sprawy wybrane. Status przeglądu prawnego pozostaje bez zmian.
        </p>
      )}

      <div className="grid grid-2" style={{ alignItems: 'start' }}>
        <section aria-labelledby="form-title">
          <div className="card" data-tour="template-export" tabIndex={-1}>
            <h2 id="form-title">Dane do pisma</h2>
            <p className="small muted">
              Wypełnij pola. Aplikacja nie uzupełnia danych za Ciebie i nie tworzy oświadczeń. Pola oznaczone * są
              wymagane do eksportu.
            </p>
            {template.fields.map((field) => (
              <div className="field" key={field.id} style={{ marginBottom: '0.9rem' }}>
                <label htmlFor={`f-${field.id}`}>
                  {field.label} {field.required ? '*' : ''}
                </label>
                {field.type === 'textarea' ? (
                  <textarea
                    id={`f-${field.id}`}
                    value={values[field.id] ?? ''}
                    onChange={(e) => setField(field.id, e.target.value)}
                    aria-describedby={`h-${field.id}`}
                  />
                ) : field.type === 'select' ? (
                  <select
                    id={`f-${field.id}`}
                    value={values[field.id] ?? ''}
                    onChange={(e) => setField(field.id, e.target.value)}
                    aria-describedby={`h-${field.id}`}
                  >
                    <option value="">— wybierz —</option>
                    {(field.options ?? []).map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={`f-${field.id}`}
                    type={field.type}
                    value={values[field.id] ?? ''}
                    onChange={(e) => setField(field.id, e.target.value)}
                    aria-describedby={`h-${field.id}`}
                  />
                )}
                <span className="field-hint" id={`h-${field.id}`}>
                  {field.hint}
                </span>
              </div>
            ))}

            <label className="check-row">
              <input type="checkbox" checked={understood} onChange={(e) => setUnderstood(e.target.checked)} />
              <span>
                Rozumiem, że to wyłącznie wzór, a nie porada prawna. Zweryfikuję treść, podstawę prawną, organ, termin i
                załączniki przed użyciem.
              </span>
            </label>

            {missing.length > 0 ? (
              <p className="small" style={{ color: 'var(--danger)' }}>
                Do eksportu brakuje: {missing.join(', ')}.
              </p>
            ) : null}

            {exportBlocked ? (
              <p className="small" style={{ color: 'var(--danger)' }}>
                Eksport i druk są zablokowane: ten wzór czeka na przegląd prawny z powodu nieodwracalnych skutków.
              </p>
            ) : null}

            <div className="btn-row">
              <button type="button" className="btn" onClick={exportDocx} disabled={!canExport || busy}>
                {busy ? 'Generowanie…' : 'Eksport DOCX'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={printPdf} disabled={!canExport}>
                Drukuj / PDF
              </button>
            </div>
            {exportError ? (
              <div className="error-box" role="alert">
                <p>{exportError}</p>
                <button type="button" className="btn btn-secondary" onClick={exportDocx} disabled={busy}>
                  Ponów eksport
                </button>
              </div>
            ) : null}
            {message ? (
              <p className="small" role="status">
                {message}
              </p>
            ) : null}
            <p className="small muted" style={{ marginTop: '0.7rem' }}>
              ePapug nie składa pisma w urzędzie ani w sądzie. Nie podpisuje dokumentu i nie wysyła go w Twoim imieniu.
            </p>
          </div>

          <div className="card">
            <h2>Checklista przed eksportem</h2>
            <ul className="checklist">
              {template.checklist.map((item) => (
                <li key={item}>
                  <input type="checkbox" aria-label={item} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <section className="print-only card" aria-labelledby="pre-submit-title">
            <h2 id="pre-submit-title">Przed złożeniem — karta kontrolna</h2>
            <p>
              <strong>Organ:</strong> {template.authority}
            </p>
            <p>
              <strong>Termin:</strong> {template.deadline}
            </p>
            <p>
              <strong>Załączniki:</strong>
            </p>
            <ul>
              {template.attachments.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              <strong>Sprawdź:</strong>
            </p>
            <ul>
              {template.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="small">
              ePapug nie składa pisma, nie podpisuje go i nie wysyła. Sprawdź aktualny tekst przepisów. Jeżeli sprawa jest
              sporna, skontaktuj się z prawnikiem.
            </p>
          </section>
        </section>

        <section aria-labelledby="preview-title">
          <div className="card">
            <h2 id="preview-title">Podgląd pisma</h2>
            <p className="small muted">
              Puste pola są oznaczone jako „[uzupełnij: …]”. Eksport jest zablokowany, dopóki wymagane pola nie zostaną
              wypełnione.
            </p>
            <div className="template-preview" aria-live="polite">
              <div className={template.risk === 'high' ? 'watermark' : 'watermark watermark-muted'}>
                {watermarkText(template.risk)}
              </div>
              {preview}
              <div style={{ marginTop: '1.6rem', borderTop: '1px solid var(--line)', paddingTop: '0.8rem', fontFamily: 'var(--sans)', fontSize: '0.72rem', color: 'var(--muted)' }}>
                {TEMPLATE_DISCLAIMER} Wersja wzoru: {template.version}; wersja zastrzeżenia: {DISCLAIMER_VERSION}.
              </div>
            </div>
          </div>

          <div className="card">
            <h2>Powiązane procedury</h2>
            <p className="small muted">
              Zanim wypełnisz pismo, sprawdź procedurę, właściwy organ i termin. To skraca drogę do źródła.
            </p>
            {(() => {
              const related = relatedGuidesForTemplate(tpl);
              if (related.length === 0) return <p className="small muted">Brak powiązanej procedury — to luka, nie atrapa.</p>;
              return (
                <ul>
                  {related.map((g) => (
                    <li key={g.id}>
                      <Link to={`/procedury/${g.id}`}>{g.title}</Link>
                      <span className="small muted"> — {g.authority}</span>
                    </li>
                  ))}
                </ul>
              );
            })()}
            {(() => {
              const col = COLLECTIONS.find((c) => c.templateCategories.includes(tpl.category));
              return col ? (
                <Link className="btn btn-secondary" to={collectionPath(col.id)}>
                  Otwórz kolekcję „{col.title}”
                </Link>
              ) : null;
            })()}
          </div>

          <div className="card">
            <h2>Źródło i metadane</h2>
            <table className="meta-table">
              <tbody>
                <tr>
                  <th>Typ źródła</th>
                  <td>{template.sourceType === 'editorial_derived' ? 'wzór redakcyjny na podstawie aktu' : template.sourceType}</td>
                </tr>
                <tr>
                  <th>Pierwowzór / podstawa</th>
                  <td>
                    <a href={template.sourceUrl} target="_blank" rel="noreferrer">
                      {template.sourceLabel}
                    </a>
                  </td>
                </tr>
                <tr>
                  <th>Licencja</th>
                  <td>{template.license}</td>
                </tr>
                <tr>
                  <th>Organ</th>
                  <td>{template.authority}</td>
                </tr>
                <tr>
                  <th>Termin</th>
                  <td>{template.deadline}</td>
                </tr>
                <tr>
                  <th>Weryfikacja</th>
                  <td>{template.lastReviewed}</td>
                </tr>
                <tr>
                  <th>Załączniki</th>
                  <td>{template.attachments.join(', ') || 'brak'}</td>
                </tr>
              </tbody>
            </table>
            <h3 style={{ marginTop: '1rem' }}>Podstawa prawna</h3>
            {template.legalBasis.map((c, i) => (
              <CitationBlock key={`${c.actShort}-${c.article}-${i}`} citation={c} />
            ))}
          </div>
        </section>
      </div>

      <div className="no-print">
        <NextSteps domain={CATEGORY_DOMAIN[template.category]} />
      </div>

      <div className="print-only" style={{ marginTop: '2rem' }}>
        <p>
          Wzór: {template.title}, wersja {template.version}. {TEMPLATE_DISCLAIMER}
        </p>
        <p>
          ePapug — aplikacja informacyjna. Nie stanowi porady prawnej. W zagrożeniu życia dzwoń pod 112.
        </p>
      </div>
    </>
  );
}
