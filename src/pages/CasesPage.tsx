import { useState } from 'react';
import { CASES_KEY, appendAudit } from '../lib/disclaimer';
import { decryptJson, encryptJson, isEncryptedBlob, type EncryptedBlob } from '../lib/crypto';

interface CaseItem {
  id: string;
  title: string;
  note: string;
  deadline: string;
  createdAt: string;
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

  async function createVault(e: React.FormEvent) {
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
          : e.message
      );
    }
  }

  async function unlock(e: React.FormEvent) {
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
      throw err;
    }
    setBlob(encrypted);
    setCases(next);
  }

  async function addCase(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!cases) return;
    if (!title.trim()) {
      setError('Podaj nazwę sprawy.');
      return;
    }
    const item: CaseItem = {
      id: crypto.randomUUID(),
      title: title.trim(),
      note: note.trim(),
      deadline,
      createdAt: new Date().toISOString()
    };
    try {
      await persist([item, ...cases]);
      setTitle('');
      setNote('');
      setDeadline('');
      setStatus('Dodano sprawę. Dane zapisano zaszyfrowane.');
      appendAudit('case_add', { hasDeadline: Boolean(deadline) });
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function removeCase(id: string) {
    if (!cases) return;
    await persist(cases.filter((c) => c.id !== id));
    appendAudit('case_remove', {});
  }

  function lock() {
    setCases(null);
    setPassword('');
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
    setStatus('Usunięto sejf i wszystkie sprawy z tego urządzenia.');
    appendAudit('cases_delete_all', {});
  }

  return (
    <>
      <p className="eyebrow">Prywatność</p>
      <h1>Moje sprawy</h1>
      <p className="lede">
        Lokalny, zaszyfrowany notes spraw i terminów. Dane nie opuszczają przeglądarki. To nie jest kancelaria: pytania i
        notatki nie są objęte tajemnicą zawodową.
      </p>

      <div className="banner banner-warn">
        <h2>Zanim zapiszesz dane</h2>
        <p>
          Sejf jest szyfrowany w przeglądarce (AES-GCM, klucz z hasła PBKDF2). Hasła nie można odzyskać. Dane są zapisane
          w localStorage tej przeglądarki — mogą zniknąć po wyczyszczeniu danych witryny. Nie wpisuj danych, których nie
          chcesz przechowywać lokalnie.
        </p>
        <p>
          ePapug nie tworzy relacji klient–prawnik i nie zapewnia tajemnicy zawodowej. W sprawach wrażliwych korzystaj z
          bezpiecznego narzędzia kancelarii lub prawnika.
        </p>
      </div>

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
            <button className="btn btn-secondary" type="button" onClick={lock}>
              Zablokuj
            </button>
            <button className="btn btn-secondary" type="button" onClick={exportEncrypted}>
              Eksport zaszyfrowany
            </button>
            <button className="btn btn-secondary" type="button" onClick={deleteAll}>
              Usuń wszystko
            </button>
          </div>

          {status ? (
            <p className="small" role="status">
              {status}
            </p>
          ) : null}

          <div className="grid grid-2" style={{ alignItems: 'start' }}>
            <form className="card" onSubmit={addCase}>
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
                <label htmlFor="case-note">Notatka</label>
                <textarea id="case-note" value={note} onChange={(e) => setNote(e.target.value)} />
              </div>
              <button className="btn" type="submit">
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
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                        <strong>{item.title}</strong>
                        <button type="button" className="btn btn-quiet small" onClick={() => removeCase(item.id)} aria-label={`Usuń sprawę ${item.title}`}>
                          Usuń
                        </button>
                      </div>
                      {item.deadline ? <div className="small">Termin: {item.deadline}</div> : null}
                      {item.note ? <p className="small" style={{ margin: '0.3rem 0 0' }}>{item.note}</p> : null}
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
          <li>Brak analityki, trackerów i wysyłania notatek na serwer.</li>
          <li>Eksport zawiera zaszyfrowany blob — bez hasła jest bezużyteczny.</li>
          <li>Usunięcie sejfu usuwa dane z tego urządzenia; nie można ich odzyskać.</li>
        </ul>
      </section>
    </>
  );
}
