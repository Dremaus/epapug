# Audyt wydajności ePapug — 2026-12-09

Środowisko: lokalny build produkcyjny (`npm run build`, `vite preview`), Chromium z Lighthouse 12.
Pomiary: **5 przebiegów, mediana**, mobile (throttling Lighthouse) i desktop (`--preset=desktop`).

## Wyniki Lighthouse (mediana)

| Strona | Mobile perf | Mobile LCP | Mobile TBT | Desktop perf | Desktop LCP | Desktop TBT |
|---|---:|---:|---:|---:|---:|---:|
| Start `/` | 99 | 1,71 s | 14 ms | 100 | 0,46 s | 0 ms |
| Szukaj `/szukaj?q=mandat` | 99 | 1,65 s | 11 ms | 100 | 0,46 s | 0 ms |
| Akt `/akty/kk` | 99 | 1,74 s | 1 ms | 100 | 0,46 s | 0 ms |
| Szablon `/wzory/praca-wypowiedzenie-pracownika` | 99 | 1,74 s | 10 ms | 100 | 0,46 s | 0 ms |
| Moje sprawy `/sprawy` (sejf zablokowany) | 99 | 1,71 s | 12 ms | 100 | 0,46 s | 0 ms |

Przed zmianami wyniki były praktycznie identyczne (99/100); wąskim gardłem był rozmiar indeksu wyszukiwania, nie LCP.
LCP na każdej stronie to statyczny disclaimer (tekst widoczny przed JS), dlatego mobile LCP ≈ 1,7 s, poniżej celu 2,5 s; TBT poniżej 200 ms.

## Indeks wyszukiwania

| | Przed | Po |
|---|---:|---:|
| `public/corpus/search.json` | 20 561 983 B | **12 900 124 B** |
| gzip | 4 936 491 B | **2 864 278 B** |
| chunks | 10 811 | 10 811 (bez zmian) |

- Usunięto nieużywane pole `tokens` (wyszukiwarka zawsze liczy `normalize` z tekstu). Chunks poza `tokens` są **identyczne** — porównanie pełnego JSON dało `true`.
- Test `search.test.ts`: 20 zapytań daje identyczne wyniki/snippety/score z `tokens` i bez.
- Puste `/szukaj` **nie pobiera** już indeksu (0 requestów); pobiera go dopiero zapytanie.
- Pierwsze zapytanie lokalnie: indeks 316 ms (12,9 MB), algorytm 164 ms; kolejne zapytanie bez ponownego pobierania: 179 ms.

## JS, lazy loading, listy

- Bramka/disclaimer przed zgodą: **281 917 B** JS decoded, **90 818 B** transfer (gzip) — bez danych wzorów/procedur.
- Po zgodzie strona główna dociąga swoje dane (m.in. `data-templates` ~1,5 MB) dopiero po zamontowaniu HomePage; nie blokuje to LCP (statyczny disclaimer) ani bramki.
- `pdfjs-dist` i worker: ładowane dopiero po wybraniu PDF w „Moich sprawach”; na `/`, `/szukaj`, `/akty`, `/wzory` 0 requestów pdfjs.
- `docx`: w chunku `vendor-docx`, ładowany na stronie szablonu; nie występuje na starcie ani w wyszukiwarce.
- Korpus: `corpus/index.json` (27 KB) tylko tam, gdzie potrzebny; `search.json` tylko na `/szukaj` z zapytaniem.
- Długa lista aktu: `/akty/kpa` renderuje 150 artykułów, „Pokaż kolejne artykuły” dodaje do 300 w ~163 ms (z 100 ms oczekiwania testu).

## PDF w Moich sprawach

Trzy syntetyczne PDF (1 MB, 5 MB, 10 MB, dane fikcyjne, tylko lokalnie): ekstrakcja i analiza **2,6 s** łącznie; jeden long task **1,39 s** (głównie obsługa 10 MB po stronie pdfjs/main thread). Interfejs pokazuje `role=status` „Czytam plik lokalnie…”, więc nie blokuje pierwszego ładowania strony, ale przy bardzo dużych plikach interakcja może być odczuwalna.

## Ograniczenie pomiaru

Lighthouse na `/sprawy` mierzy **zablokowany sejf** (stan pierwszego wejścia): odblokowanie wymaga hasła w sesji, a Lighthouse nawiguje nową kartę. Ekstrakcję 3 PDF zmierzono osobno Playwrightem (powyżej). Nie zmieniano mechanizmu sejfu ani haseł.

## Wnioski

- Cel mobilny (LCP < 2,5 s, TBT < 200 ms) jest spełniony z zapasem na wszystkich audytowanych trasach.
- Realna poprawa: indeks wyszukiwania mniejszy o **37%** (gzip **42%**), brak pobierania indeksu na pustej wyszukiwarce, krótszy TBT na starcie/szablonie.
- Kolejny kandydat, jeśli właściciel chce: przenieść ekstrakcję dużych PDF do Web Workera, żeby usunąć long task ~1,4 s.
