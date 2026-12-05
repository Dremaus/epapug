import { Component, type ReactNode } from 'react';

interface State {
  failed: boolean;
}

/**
 * Granica błędu dla tras ładowanych leniwie (sesja 4: dane wzorów i procedur są w osobnych chunkach).
 * Gdy chunk się nie wczyta (np. słabe łącze, nowa wersja na serwerze), pokazuje komunikat i ponowienie
 * zamiast pustej strony. Nie wysyła błędów nigdzie — aplikacja nie ma backendu ani telemetrii.
 */
export default class ChunkErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="empty-state" role="alert">
        <h1>Nie udało się wczytać tej części aplikacji</h1>
        <p>Sprawdź połączenie z internetem i spróbuj ponownie. Wpisane dane we wzorze nie są zapisywane automatycznie.</p>
        <button type="button" className="btn" onClick={() => window.location.reload()}>
          Spróbuj ponownie
        </button>
      </div>
    );
  }
}
