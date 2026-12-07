# Third-party notices

ePapug korzysta z oprogramowania i danych stron trzecich. Poniżej jest lista głównych składników. Pełne teksty licencji znajdują się w `node_modules/<pakiet>/LICENSE` po `npm ci`.

## Biblioteki runtime

| Pakiet | Licencja | Użycie |
| --- | --- | --- |
| React, React DOM | MIT | UI |
| React Router | MIT | routing |
| `docx` | MIT | eksport DOCX |
| `pdfjs-dist` | Apache-2.0 | odczyt tekstu z PDF |
| `mammoth` | BSD-2-Clause | odczyt tekstu z DOCX |

## Narzędzia deweloperskie

| Pakiet | Licencja | Użycie |
| --- | --- | --- |
| Vite | MIT | build i dev server |
| Vitest | MIT | testy jednostkowe |
| Playwright | Apache-2.0 | testy E2E |
| TypeScript | Apache-2.0 | typy |
| jsdom | MIT | środowisko testów |
| Testing Library | MIT | testy komponentów |
| `pdf-lib` | MIT | generowanie PDF w testach E2E |
| axe-core / @axe-core/playwright | MPL-2.0 | audyt dostępności |

## Dane i treści

- **Teksty ustaw:** urzędowe teksty aktów prawnych, w Polsce nieobjęte prawem autorskim. Korpus zawiera metadane źródła (ELI/ISAP) i hashe treści.
- **Open Commentary:** komentarze do artykułów udostępnione na licencji **Apache-2.0**. Projekt ePapug korzysta z nich jako źródła zewnętrznego; szczegóły i przypisania: `docs/OPEN_COMMENTARY.md`.
- **Orzeczenia i materiały ETPC/HFHR:** linki i krótkie opisy publicznych źródeł. Nie kopiujemy całych orzeczeń; każde źródło ma URL i datę.
- **Wzory pism:** treść redakcyjna ePapug, tworzona na podstawie publicznych tekstów ustaw. Nie są oficjalnymi formularzami.

## Znaki towarowe

Nazwy „ePapug”, „Open Commentary”, „Helsińska Fundacja Praw Człowieka”, „ETPC” i inne należą do ich właścicieli. Projekt nie jest przez nie endorsowany.

## Zastrzeżenie

Nic w tym pliku nie zmienia licencji MIT dla kodu ePapug ani licencji składników stron trzecich. Projekt nie jest poradą prawną; status przeglądu wzorów pozostaje 0/563.
