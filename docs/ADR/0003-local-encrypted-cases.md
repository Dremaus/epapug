# ADR 0003 — Lokalny sejf spraw zamiast konta

Data: 2026-12-05. Status: przyjęte.

## Kontekst

„Moje sprawy” mogą zawierać dane wrażliwe: terminy, opisy sporów, dane rodzinne. Backend z kontem wymagałby uwierzytelniania, zgód, retencji, kopii zapasowych i obsługi naruszeń. Aplikacja nie ma backendu.

## Decyzja

Dane spraw są szyfrowane w przeglądarce (AES-256-GCM, klucz z hasła przez PBKDF2-SHA256, 250 000 iteracji) i zapisywane w localStorage jako blob. Hasło nie jest nigdzie zapisywane. Eksport zawiera zaszyfrowany blob. Usunięcie sejfu usuwa dane z urządzenia.

## Alternatywy

- **Konto + backend:** lepsza synchronizacja, ale nowa powierzchnia ataku i obowiązki RODO.
- **IndexedDB bez szyfrowania:** prostsze, ale dane czytelne dla każdego z dostępem do urządzenia.
- **Brak funkcji:** najbezpieczniej, ale użytkownik traci notes.

## Konsekwencje

- (+) Operator nie ma dostępu do danych; brak serwerowego wycieku.
- (+) Działa offline; brak kosztów.
- (−) Brak odzyskania hasła; brak synchronizacji; limit localStorage.
- (−) Hasło może przechwycić keylogger; szyfrowanie nie chroni przed złośliwym rozszerzeniem.

## Komunikat

Aplikacja jasno mówi, że nie zapewnia tajemnicy zawodowej i że użytkownik nie powinien wpisywać danych, których nie chce przechowywać lokalnie.
