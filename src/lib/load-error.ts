export type DataLoadErrorKind = 'offline' | 'http' | 'parse' | 'timeout' | 'unknown';

export class DataLoadError extends Error {
  readonly kind: DataLoadErrorKind;
  readonly status?: number;

  constructor(kind: DataLoadErrorKind, message: string, status?: number) {
    super(message);
    this.name = 'DataLoadError';
    this.kind = kind;
    this.status = status;
  }
}

/** Komunikat po polsku: co się stało i co zrobić. Bez „Oops” i bez nazw narzędzi deweloperskich. */
export function describeDataError(error: unknown, subject = 'danych'): string {
  if (error instanceof DataLoadError) {
    switch (error.kind) {
      case 'offline':
        return `Brak połączenia z internetem. Sprawdź sieć i spróbuj ponownie — wpisane dane pozostają w formularzu.`;
      case 'timeout':
        return `Serwer zbyt długo nie odpowiada przy wczytywaniu ${subject}. Spróbuj ponownie za chwilę.`;
      case 'parse':
        return `Dane ${subject} są uszkodzone lub niekompletne. Spróbuj ponownie, a jeśli problem się powtarza — odśwież stronę.`;
      case 'http':
        return `Nie udało się pobrać ${subject} z serwera${error.status ? ` (HTTP ${error.status})` : ''}. Spróbuj ponownie za chwilę.`;
      default:
        break;
    }
  }
  return `Nie udało się wczytać ${subject}. Sprawdź połączenie i spróbuj ponownie.`;
}

export function isOffline(): boolean {
  return typeof navigator !== 'undefined' && navigator.onLine === false;
}
