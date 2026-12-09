import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CASES_KEY, appendAudit } from '../lib/disclaimer';
import { decryptJson, encryptJson, isEncryptedBlob, type EncryptedBlob } from '../lib/crypto';
import {
  analyzeCaseText,
  combineFileText,
  documentTypesForProceeding,
  extractTextFromFile,
  MAX_TEXT_TO_STORE,
  PROCEEDINGS,
  type CaseAnalysis,
  type CaseDocumentType,
  type CaseFile
} from '../lib/case-file-analysis';

interface CaseItem {
  id: string;
  title: string;
  note: string;
  deadline: string;
  createdAt: string;
  files?: CaseFile[];
  excerpt?: string;
  analysis?: CaseAnalysis;
}

function readBlob(): EncryptedBlob | null {
  try {
    const raw = localStorage.getItem(CASES_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return isEncryptedBlob(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function AnalysisView({ analysis }: { analysis: CaseAnalysis }) {
  return (
    <div className="banner banner-warn" style={{ marginTop: '0.8rem' }}>
      <h3 style={{ marginTop: 0 }}>Wstępna analiza: {analysis.label}</h3>
      <p className="small">
        <strong>To tylko informacja, nie porada prawna.</strong> Analiza opiera się na słowach kluczowych w dokumencie. Nie
        ocenia szans, nie przewiduje wyniku i nie zastępuje prawnika.
      </p>
      <p className="small">
        <strong>Obszar:</strong> {analysis.proceedingLabel}. To pokrycie głównych rodzin pism, nie wszystkich możliwych
        dokumentów.
      </p>
      <p className="small">
        <strong>Pewność rozpoznania:</strong>{' '}
        {analysis.confidence === 'high'
          ? 'wysoka'
          : analysis.confidence === 'medium'
            ? 'średnia'
            : analysis.confidence === 'low'
              ? 'niska'
              : 'brak'}
        .{' '}
        {analysis.confidence === 'low' || analysis.confidence === 'none'
          ? 'Automat nie jest pewien. Wybierz typ pisma z listy poniżej.'
          : 'Sprawdź, czy typ pisma odpowiada dokumentowi.'}
      </p>
      {analysis.signals.length ? (
        <p className="small">
          <strong>Sygnały w dokumencie:</strong> {analysis.signals.join(', ')}.
        </p>
      ) : null}
      {analysis.deadlineHints.length ? (
        <p className="small">
          <strong>Możliwe terminy w tekście:</strong> {analysis.deadlineHints.join(', ')}. To wyciąg zwrotów, nie
          obliczenie terminu — sprawdź pouczenie i datę doręczenia.
        </p>
      ) : null}
      {analysis.dates.length ? (
        <p className="small">
          <strong>Możliwe daty:</strong> {analysis.dates.join(', ')}. To wyciąg dat, nie obliczenie terminu — sprawdź, która
          data jest terminem.
        </p>
      ) : null}
      {analysis.amounts.length ? (
        <p className="small">
          <strong>Możliwe kwoty:</strong> {analysis.amounts.join(', ')}. To wyciąg kwot, nie ocena, czy roszczenie jest
          zasadne.
        </p>
      ) : null}
      {analysis.prepare.length ? (
        <>
          <p className="small" style={{ marginBottom: '0.3rem' }}>
            <strong>Co przygotować (informacja):</strong>
          </p>
          <ul className="small" style={{ marginTop: 0 }}>
            {analysis.prepare.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </>
      ) : null}
      <p className="small" style={{ marginBottom: '0.3rem' }}>
        <strong>Możliwe kolejne kroki (informacja):</strong>
      </p>
      <ol className="small" style={{ marginTop: 0 }}>
        {analysis.steps.map((step) => (
          <li key={step.title}>
            <strong>{step.title}.</strong> {step.detail}{' '}
            {step.link ? <Link to={step.link}>{step.linkLabel ?? 'Otwórz'}</Link> : null}
          </li>
        ))}
      </ol>
      <p className="small muted">{analysis.disclaimer}</p>
    </div>
  );
}

export default function CasesPage() {
  const [blob, setBlob] = useState<EncryptedBlob | null>(() => readBlob());
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [cases, setCases] = useState<CaseItem[] | null>(null);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [deadline, setDeadline] = useState('');
  const [files, setFiles] = useState<CaseFile[]>([]);
  const [manualText, setManualText] = useState('');
  const [analysis, setAnalysis] = useState<CaseAnalysis | null>(null);
  const [fileMessage, setFileMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [forcedType, setForcedType] = useState<CaseDocumentType | 'auto'>('auto');

  function resetDraft() {
    setTitle('');
    setNote('');
    setDeadline('');
    setFiles([]);
    setManualText('');
    setAnalysis(null);
    setForcedType('auto');
    setFileMessage('');
    setError('');
  }

  async function createVault(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (password.length < 8) {
      setError('Hasło musi mieć co najmniej 8 znaków.');
      return;
    }
    if (password !== confirm) {
      setError('Hasła nie są identyczne.');
      return;
    }
    try {
      const encrypted = await encryptJson(password, []);
      localStorage.setItem(CASES_KEY, JSON.stringify(encrypted));
      setBlob(encrypted);
      setCases([]);
      setStatus('Utworzono zaszyfrowany sejf. Zapamiętaj hasło — nie można go odzyskać.');
      appendAudit('cases_vault_create', {});
    } catch (err) {
      const e = err as Error;
      setError(
        e.name === 'QuotaExceededError'
          ? 'Brak miejsca w pamięci przeglądarki. Wyeksportuj i usuń inne dane witryny, a następnie spróbuj ponownie.'
          : e.name === 'SecurityError' || e.name === 'NotSupportedError'
            ? 'Przeglądarka blokuje pamięć lokalną (np. tryb prywatny). Wyłącz tryb prywatny albo zezwól na dane witryny i spróbuj ponownie.'
            : 'Nie udało się utworzyć sejfu. Spróbuj ponownie; jeśli problem się powtarza, odśwież stronę.'
      );
    }
  }

  async function unlock(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (!blob) return;
    try {
      const data = await decryptJson<CaseItem[]>(password, blob);
      setCases(data);
      setStatus('Sejf odblokowany na czas tej sesji.');
      appendAudit('cases_vault_unlock', {});
    } catch {
      setError('Nie udało się odblokować. Sprawdź hasło.');
    }
  }

  async function persist(next: CaseItem[]) {
    if (!blob) return;
    const encrypted = await encryptJson(password, next);
    try {
      localStorage.setItem(CASES_KEY, JSON.stringify(encrypted));
    } catch (err) {
      const e = err as Error;
      if (e.name === 'QuotaExceededError') {
        throw new Error('Brak miejsca w pamięci przeglądarki. Wyeksportuj i usuń część spraw, a następnie spróbuj ponownie.');
      }
      if (e.name === 'SecurityError' || e.name === 'NotSupportedError') {
        throw new Error('Przeglądarka blokuje pamięć lokalną (np. tryb prywatny). Wyłącz tryb prywatny lub zezwól na dane witryny.');
      }
      throw err;
    }
    setBlob(encrypted);
    setCases(next);
  }

  async function handleFiles(e: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (!selected.length) return;
    setBusy(true);
    setFileMessage('');
    setError('');
    try {
      const parsed: CaseFile[] = [];
      for (const file of selected) {
        parsed.push(await extractTextFromFile(file));
      }
      const next = [...files, ...parsed];
      setFiles(next);
      const text = combineFileText(next, manualText);
      if (text.trim().length >= 30) {
        setAnalysis(analyzeCaseText(text, forcedType === 'auto' ? undefined : forcedType));
        setFileMessage(
          parsed.some((file) => file.text.trim())
            ? 'Odczytano plik lokalnie. Sprawdź analizę i zastrzeżenie.'
            : 'Plik nie dał tekstu — wykorzystano wklejoną treść. Sprawdź analizę i zastrzeżenie.'
        );
      } else {
        setFileMessage('Nie udało się odczytać tekstu. Wklej treść pisma ręcznie.');
      }
      appendAudit('case_files_read', { count: parsed.length, analyzed: text.trim().length >= 30 });
    } catch (err) {
      setFileMessage((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  function analyzeManual() {
    setFileMessage('');
    const text = combineFileText(files, manualText);
    if (text.trim().length < 30) {
      setAnalysis(null);
      setFileMessage('Wklej co najmniej 30 znaków albo dodaj plik z tekstem.');
      return;
    }
    setAnalysis(analyzeCaseText(text, forcedType === 'auto' ? undefined : forcedType));
    appendAudit('case_text_analyzed', { manual: true });
  }

  function onTypeChange(value: CaseDocumentType | 'auto') {
    setForcedType(value);
    const text = combineFileText(files, manualText);
    setAnalysis(text.trim().length >= 30 ? analyzeCaseText(text, value === 'auto' ? undefined : value) : null);
    appendAudit('case_type_selected', { automatic: value === 'auto' });
  }

  function removeDraftFile(id: string) {
    const next = files.filter((file) => file.id !== id);
    setFiles(next);
    const text = combineFileText(next, manualText);
    setAnalysis(
      text.trim().length >= 30 ? analyzeCaseText(text, forcedType === 'auto' ? undefined : forcedType) : null
    );
  }

  async function addCase(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (!cases) return;
    if (!title.trim()) {
      setError('Podaj nazwę sprawy.');
      return;
    }
    const text = combineFileText(files, manualText);
    const analysisToSave =
      text.trim().length >= 30
        ? analyzeCaseText(text, forcedType === 'auto' ? undefined : forcedType)
        : undefined;
    const storedFiles = files;
    const trimmedManual = manualText.trim();
    const excerpt = trimmedManual
      ? trimmedManual.length > MAX_TEXT_TO_STORE
        ? `${trimmedManual.slice(0, MAX_TEXT_TO_STORE)}\n…`
        : trimmedManual
      : undefined;
    const caseId =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `case-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const item: CaseItem = {
      id: caseId,
      title: title.trim(),
      note: note.trim(),
      deadline,
      createdAt: new Date().toISOString(),
      files: storedFiles.length ? storedFiles : undefined,
      excerpt,
      analysis: analysisToSave
    };
    try {
      setBusy(true);
      await persist([item, ...cases]);
      resetDraft();
      setStatus('Dodano sprawę. Dane, wyciąg tekstu i analiza są zapisane zaszyfrowane.');
      appendAudit('case_add', { hasDeadline: Boolean(deadline), files: storedFiles.length, analyzed: Boolean(analysisToSave) });
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function removeCase(id: string) {
    if (!cases || busy) return;
    const item = cases.find((c) => c.id === id);
    if (!window.confirm(`Usunąć sprawę „${item?.title ?? 'bez nazwy'}”? Tej operacji nie można cofnąć.`)) return;
    try {
      setBusy(true);
      await persist(cases.filter((c) => c.id !== id));
      appendAudit('case_remove', {});
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  function lock() {
    setCases(null);
    setPassword('');
    setConfirm('');
    resetDraft();
    setStatus('Sejf zablokowany.');
  }

  function exportEncrypted() {
    if (!blob) return;
    const data = JSON.stringify({ app: 'ePapug', type: 'encrypted-cases', exportedAt: new Date().toISOString(), blob }, null, 2);
    const url = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `epapug-sprawy-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    appendAudit('cases_export', { encrypted: true });
  }

  function deleteAll() {
    if (!window.confirm('Usunąć sejf i wszystkie sprawy z tego urządzenia? Tej operacji nie można cofnąć.')) return;
    localStorage.removeItem(CASES_KEY);
    setBlob(null);
    setCases(null);
    setPassword('');
    setConfirm('');
    resetDraft();
    setStatus('Usunięto sejf i wszystkie sprawy z tego urządzenia.');
    appendAudit('cases_delete_all', {});
  }

  return (
    <>
      <p className="eyebrow">Prywatność</p>
      <h1>Moje sprawy</h1>
      <p className="lede no-print">
        Lokalny, zaszyfrowany notes spraw i terminów. Możesz dodać plik, a ePapug odczyta jego tekst i pokaże wstępną
        analizę oraz możliwe kroki. To tylko informacja, nie porada prawna. Dane nie opuszczają przeglądarki.
      </p>

      <div className="banner banner-warn no-print">
        <h2>Zanim zapiszesz dane</h2>
        <p>
          Sejf jest szyfrowany w przeglądarce (AES-GCM, klucz z hasła PBKDF2). Hasła nie można odzyskać. Dane są zapisane
          w localStorage tej przeglądarki — mogą zniknąć po wyczyszczeniu danych witryny. Nie wpisuj danych, których nie
          chcesz przechowywać lokalnie.
        </p>
        <p>
          <strong>Pliki:</strong> czytamy je wyłącznie w Twojej przeglądarce. Nie wysyłamy ich na serwer. W sejfie
          zapisujemy tylko wyciąg tekstu i analizę, nie oryginalny plik. Analiza opiera się na słowach kluczowych i nie
          jest opinią prawną.
        </p>
        <p>
          ePapug nie tworzy relacji klient–prawnik i nie zapewnia tajemnicy zawodowej. W sprawach wrażliwych korzystaj z
          bezpiecznego narzędzia kancelarii lub prawnika.
        </p>
      </div>

      {status ? (
        <p className="small" role="status">
          {status}
        </p>
      ) : null}

      {!blob ? (
        <form className="card" onSubmit={createVault} style={{ maxWidth: '620px' }}>
          <h2>Utwórz zaszyfrowany sejf</h2>
          <div className="field" style={{ marginBottom: '0.9rem' }}>
            <label htmlFor="vault-pass">Hasło (min. 8 znaków)</label>
            <input id="vault-pass" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" />
          </div>
          <div className="field" style={{ marginBottom: '0.9rem' }}>
            <label htmlFor="vault-confirm">Powtórz hasło</label>
            <input id="vault-confirm" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" />
          </div>
          <button className="btn" type="submit">
            Utwórz sejf
          </button>
          {error ? <p className="field-error" role="alert">{error}</p> : null}
        </form>
      ) : cases === null ? (
        <form className="card" onSubmit={unlock} style={{ maxWidth: '620px' }}>
          <h2>Odblokuj sejf</h2>
          <p className="small muted">Sejf istnieje na tym urządzeniu. Podaj hasło, aby odczytać sprawy.</p>
          <div className="field" style={{ marginBottom: '0.9rem' }}>
            <label htmlFor="unlock-pass">Hasło</label>
            <input id="unlock-pass" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
          </div>
          <div className="btn-row">
            <button className="btn" type="submit">
              Odblokuj
            </button>
            <button className="btn btn-secondary" type="button" onClick={deleteAll}>
              Usuń sejf
            </button>
          </div>
          {error ? <p className="field-error" role="alert">{error}</p> : null}
        </form>
      ) : (
        <>
          <div className="btn-row no-print" style={{ marginBottom: '1rem' }}>
            <button className="btn btn-secondary" type="button" onClick={lock} disabled={busy}>
              Zablokuj
            </button>
            <button className="btn btn-secondary" type="button" onClick={() => window.print()} disabled={cases.length === 0}>
              Drukuj sprawy
            </button>
            <button className="btn btn-secondary" type="button" onClick={exportEncrypted} disabled={busy}>
              Eksport zaszyfrowany
            </button>
            <button className="btn btn-secondary" type="button" onClick={deleteAll} disabled={busy}>
              Usuń wszystko
            </button>
          </div>

          <div className="grid grid-2" style={{ alignItems: 'start' }}>
            <form className="card no-print" onSubmit={addCase}>
              <h2>Dodaj sprawę</h2>
              <div className="field" style={{ marginBottom: '0.8rem' }}>
                <label htmlFor="case-title">Nazwa sprawy *</label>
                <input id="case-title" value={title} onChange={(e) => setTitle(e.target.value)} />
              </div>
              <div className="field" style={{ marginBottom: '0.8rem' }}>
                <label htmlFor="case-deadline">Termin (opcjonalnie)</label>
                <input id="case-deadline" type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
              </div>
              <div className="field" style={{ marginBottom: '0.8rem' }}>
                <label htmlFor="case-files">Dodaj pliki (TXT, PDF, DOCX, obraz)</label>
                <input
                  id="case-files"
                  type="file"
                  multiple
                  accept=".txt,.md,.csv,.json,.pdf,.docx,image/*"
                  onChange={handleFiles}
                  disabled={busy}
                />
                <span className="field-hint">
                  Pliki są czytane lokalnie. Zapisujemy tylko wyciąg tekstu i analizę w sejfie, nie oryginał.
                </span>
              </div>
              {files.length ? (
                <ul className="small" style={{ margin: '0 0 0.8rem', paddingLeft: '1.1rem' }}>
                  {files.map((file) => (
                    <li key={file.id}>
                      {file.name} <span className="muted">({file.kind})</span>{' '}
                      <button type="button" className="btn btn-quiet small" onClick={() => removeDraftFile(file.id)}>
                        Usuń
                      </button>
                      {file.warning ? <div className="muted">{file.warning}</div> : null}
                    </li>
                  ))}
                </ul>
              ) : null}
              <div className="field" style={{ marginBottom: '0.8rem' }}>
                <label htmlFor="case-manual">Nie udało się odczytać? Wklej treść pisma</label>
                <textarea
                  id="case-manual"
                  value={manualText}
                  onChange={(e) => {
                    setManualText(e.target.value);
                    setAnalysis(null);
                  }}
                />
              </div>
              <div className="field" style={{ marginBottom: '0.8rem' }}>
                <label htmlFor="case-type">Typ pisma (jeśli rozpoznanie jest błędne)</label>
                <select
                  id="case-type"
                  value={forcedType}
                  onChange={(e) => onTypeChange(e.target.value as CaseDocumentType | 'auto')}
                >
                  <option value="auto">Automatyczne rozpoznanie</option>
                  {PROCEEDINGS.map((proceeding) => (
                    <optgroup key={proceeding.id} label={proceeding.label}>
                      {documentTypesForProceeding(proceeding.id).map((item) => (
                        <option key={item.type} value={item.type}>
                          {item.label}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                  <option value="nieznany">Nieznany / inne pismo</option>
                </select>
                <span className="field-hint">
                  Katalog obejmuje główne rodziny pism w 13 obszarach. To nie jest lista wszystkich możliwych dokumentów.
                  Jeśli nie ma Twojego typu, wybierz najbliższy albo „Nieznany”.
                </span>
              </div>
              <div className="btn-row" style={{ marginBottom: '0.8rem' }}>
                <button type="button" className="btn btn-secondary" onClick={analyzeManual} disabled={busy}>
                  Analizuj tekst
                </button>
              </div>
              {busy ? <p className="small" role="status">Czytam plik lokalnie…</p> : null}
              {fileMessage ? <p className="small" role="status">{fileMessage}</p> : null}
              {analysis ? <AnalysisView analysis={analysis} /> : null}
              <div className="field" style={{ margin: '0.8rem 0' }}>
                <label htmlFor="case-note">Notatka</label>
                <textarea id="case-note" value={note} onChange={(e) => setNote(e.target.value)} />
              </div>
              <button className="btn" type="submit" disabled={busy}>
                Zapisz sprawę
              </button>
              {error ? <p className="field-error" role="alert">{error}</p> : null}
            </form>

            <section className="card" aria-labelledby="cases-list-title">
              <h2 id="cases-list-title">Zapisane sprawy ({cases.length})</h2>
              {cases.length === 0 ? (
                <p className="muted">Brak spraw. Dodaj pierwszą notatkę.</p>
              ) : (
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {cases.map((item) => (
                    <li key={item.id} style={{ borderBottom: '1px solid var(--line)', padding: '0.8rem 0' }}>
                      <div className="no-print">
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                          <strong>{item.title}</strong>
                          <div style={{ display: 'flex', gap: '0.4rem' }}>
                            <button type="button" className="btn btn-quiet small" onClick={() => removeCase(item.id)} aria-label={`Usuń sprawę ${item.title}`} disabled={busy}>
                              Usuń
                            </button>
                          </div>
                        </div>
                        {item.deadline ? <div className="small">Termin: {item.deadline}</div> : null}
                        {item.note ? <p className="small" style={{ margin: '0.3rem 0 0' }}>{item.note}</p> : null}
                        {item.files?.length ? (
                          <p className="small muted" style={{ margin: '0.3rem 0 0' }}>
                            Pliki: {item.files.map((file) => file.name).join(', ')}
                          </p>
                        ) : null}
                        {item.analysis ? (
                          <details style={{ marginTop: '0.5rem' }}>
                            <summary className="small">Wstępna analiza: {item.analysis.label}</summary>
                            <AnalysisView analysis={item.analysis} />
                          </details>
                        ) : null}
                        {item.excerpt ? (
                          <details style={{ marginTop: '0.5rem' }}>
                            <summary className="small">Zapisana wklejona treść</summary>
                            <p className="small" style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{item.excerpt}</p>
                          </details>
                        ) : null}
                      </div>
                      <div className="print-only" style={{ marginTop: '0.8rem' }}>
                        <h2>Karta sprawy: {item.title}</h2>
                        <p>
                          <strong>Termin:</strong> {item.deadline || 'brak'}
                        </p>
                        {item.note ? (
                          <p>
                            <strong>Notatka:</strong> {item.note}
                          </p>
                        ) : null}
                        {item.files?.length ? (
                          <p>
                            <strong>Pliki:</strong> {item.files.map((file) => file.name).join(', ')}
                          </p>
                        ) : null}
                        {item.excerpt ? (
                          <p style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                            <strong>Wklejona treść:</strong> {item.excerpt}
                          </p>
                        ) : null}
                        {item.analysis ? (
                          <AnalysisView analysis={item.analysis} />
                        ) : (
                          <p>Brak wstępnej analizy dokumentu.</p>
                        )}
                        <p className="small">
                          ePapug nie składa pisma, nie podpisuje go i nie wysyła. To informacja, nie porada prawna.
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </>
      )}

      <section className="card" style={{ marginTop: '1.2rem' }}>
        <h2>Jak to działa</h2>
        <ul className="small">
          <li>Szyfrowanie: AES-256-GCM; klucz wyprowadzany z hasła przez PBKDF2-SHA256 (250 000 iteracji).</li>
          <li>Dane są przechowywane wyłącznie w localStorage tej przeglądarki.</li>
          <li>Pliki są czytane lokalnie: TXT, MD, CSV, JSON, PDF i DOCX. Obrazy są przyjmowane, ale bez OCR.</li>
          <li>W sejfie zapisujemy wyciąg tekstu i analizę, nie oryginalny plik.</li>
          <li>Analiza opiera się na słowach kluczowych. To informacja, nie porada prawna.</li>
          <li>Katalog obejmuje główne rodziny pism w 13 obszarach. Nie jest listą wszystkich możliwych dokumentów; ręczny wybór typu jest zawsze dostępny.</li>
          <li>Brak analityki, trackerów i wysyłania notatek lub plików na serwer.</li>
          <li>Eksport zawiera zaszyfrowany blob — bez hasła jest bezużyteczny.</li>
          <li>Usunięcie sejfu usuwa dane z tego urządzenia; nie można ich odzyskać.</li>
        </ul>
      </section>
    </>
  );
}
