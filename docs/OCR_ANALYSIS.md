# OCR — analiza wykonalności (bez wdrożenia)

**Data:** 2026-12-06
**Status:** analiza. **Nie dodano zależności, nie wdrożono OCR.**
**Decyzja:** potrzebna zgoda właściciela projektu. Domyślnie obrazy nadal wymagają ręcznego wklejenia treści.

## Pytanie

Czy `tesseract.js` można uruchomić lokalnie tak, żeby obraz nie opuszczał urządzenia?

## Odpowiedź

**Tak, ale „lokalnie” wymaga rozróżnienia dwóch rzeczy:**

1. **Przetwarzanie obrazu** — `tesseract.js` uruchamia Web Workera i WebAssembly w przeglądarce. Obraz nie jest wysyłany do serwera OCR.
2. **Pobieranie kodu i modeli** — domyślnie biblioteka pobiera worker, rdzeń WASM i dane językowe z CDN (jsDelivr oraz `tessdata.projectnaptha.com`). To nie wysyła treści dokumentu, ale nadal są to zewnętrzne żądania.

Pełna lokalność (bez żądań do CDN) jest możliwa: trzeba hostować pliki u siebie i podać `workerPath`, `corePath` oraz `langPath`. Oficjalna dokumentacja `local-installation.md` opisuje dokładnie ten wariant.

## Zmierzone koszty (npm, 2026-12-06)

| Pakiet | Wersja | Rozmiar paczki | Rozmiar po rozpakowaniu | Licencja |
| --- | --- | --- | --- | --- |
| `tesseract.js` | 7.0.0 | 0,59 MB | 1,41 MB | Apache-2.0 |
| `tesseract.js-core` | 7.0.0 | 16,15 MB | 45,26 MB | Apache-2.0 |
| `@tesseract.js-data/pol` | 1.0.0 | 10,47 MB | 11,00 MB | MIT |

Rdzeń zawiera **sześć wariantów WASM** (zwykły, SIMD, relaxed SIMD, w wersjach LSTM i pełnych). Przeglądarka wybiera jeden wariant, ale oficjalna dokumentacja zaleca hostowanie katalogu z wszystkimi plikami, żeby nie zepsuć działania na starszych urządzeniach.

W danych języka polskiego są dwa pliki:

- `4.0.0/pol.traineddata.gz` — **8,37 MB** (standard),
- `4.0.0_best_int/pol.traineddata.gz` — **2,64 MB** (wersja „best_int”).

### Szacunek pierwszego uruchomienia

- wrapper ~0,6 MB,
- jeden wariant rdzenia ~8 MB (JS + WASM),
- polski model ~8,4 MB,

razem **około 17 MB** przy pierwszym OCR. Kolejne uruchomienia korzystają z cache przeglądarki. Jeśli hostujemy wszystkie warianty rdzenia, sam katalog `tesseract.js-core` to **45 MB po rozpakowaniu** i **16 MB w paczce**.

## Ograniczenia jakości i ryzyka

- OCR myli cyfry, daty, kwoty i polskie znaki diakrytyczne. **Nie wolno automatycznie wpisywać odczytanych kwot ani terminów do analizy bez potwierdzenia użytkownika.**
- Jakość zależy od skanu: rozdzielczość, kontrast, pochylenie, pieczątki, odręczne pismo. Na słabym zdjęciu wynik może być bezużyteczny.
- Trzeba jawnie pokazać, że to odczyt OCR, a nie treść dokumentu, oraz pozwolić poprawić tekst przed analizą.
- Przetwarzanie zajmuje czas i pamięć; na telefonie może zamrozić interfejs, jeśli nie jest w Workerze (tesseract.js używa Workera, ale nadal zużywa CPU).
- Bez hostowania własnych plików strona wysyła żądania do CDN przy pierwszym OCR. To ujawnia użycie funkcji, nie treść dokumentu, ale nadal jest to zewnętrzny ruch.
- CSP musi dopuszczać pliki lokalne; po wdrożeniu warto ustawić `connect-src 'self'` i sprawdzić w DevTools, że nie ma żądań zewnętrznych.
- Zależność Apache-2.0 jest zgodna z MIT, ale trzeba dopisać ją do `THIRD_PARTY_NOTICES.md`.

## Rekomendacja, jeśli właściciel zdecyduje się na OCR

1. **Lazy-load** dopiero po kliknięciu „Odczytaj obraz” — nie obciążać każdego wejścia na stronę.
2. Hostować `worker`, `core` i `pol.traineddata.gz` lokalnie; nie polegać na CDN.
3. Pokazać odczytany tekst w polu edycyjnym z etykietą „odczyt OCR — sprawdź przed analizą”; analizę uruchamiać dopiero po potwierdzeniu.
4. Nie dodawać OCR do automatycznego rozpoznawania w tle.
5. Dodać testy: poprawny odczyt prostego obrazu, obraz nieczytelny, brak żądań zewnętrznych, limit rozmiaru, anulowanie.
6. Zaktualizować `docs/CASES_FILES.md`, `THIRD_PARTY_NOTICES.md` i `CHANGELOG.md`.
7. Zmierzyć realny rozmiar bundla i czas pierwszego OCR na telefonie; jeśli bundle przekracza akceptowalny budżet, zostać przy ręcznym wklejaniu.

## Czego ta analiza nie twierdzi

- Nie twierdzi, że OCR jest wdrożony.
- Nie twierdzi, że odczyt będzie poprawny.
- Nie twierdzi, że uda się zachować pełną lokalność bez konfiguracji CSP i hostingu plików.
- Nie zmienia statusu przeglądu prawnego (**0/563**) ani zasad dowodowych.
