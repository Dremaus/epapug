# ADR 0006 — Komentarze: otwarte źródło Apache-2.0 i wskazania eksperckie, nie generowany tekst

Data: 2026-12-05. Status: przyjęte.

## Kontekst

Zlecenie wymaga komentarza do każdego artykułu z każdego kodeksu, opartego na publikacjach eksperckich. Korpus ma 9 685 artykułów. Komentarze w LEX, Legalis, C.H. Beck i Wolters Kluwer są objęte prawem autorskim i licencją; nie wolno ich kopiować ani scrapować bez umowy. Model językowy potrafi wygenerować przekonujący komentarz, ale nie da się zweryfikować każdej tezy w skali 9 685 artykułów. To łamie zasadę „brak źródła = brak odpowiedzi”.

## Decyzja

Budujemy dwie rozdzielone warstwy, bez generowania na żywo:

1. **Otwarte komentarze Apache-2.0** z projektu Open Commentary (`scripts/fetch-open-commentary.mjs`). Mapujemy tylko artykuły istniejące w korpusie; nagłówki z indeksem górnym pomijamy, żeby nie mylić np. 22¹ z 221. Zachowujemy atrybucję, licencję i informację o zmianach.
2. **Rejestr źródeł eksperckich** (`public/sources.json`): akt i artykuł w polu `relevantArticles`; `scripts/build-commentaries.mjs` mapuje tylko istniejące artykuły.
3. Wpis konkretny (`single`/`list`) jest oddzielony od zakresu (`range`). Zakres nie jest liczony jako komentarz do artykułu.
4. Każdy wpis ma link, cytat/treść, analizę i ograniczenia. Cytat ekspercki pochodzi z opisu źródła, nie z wygenerowanego streszczenia.
5. Brak wpisu jest widoczny w UI jako luka; nie jest uzupełniany tekstem modelu.
6. Komentarz otwarty jest oznaczony jako źródło wtórne (adwokat + AI, bez recenzji), nie jako literatura recenzowana.
7. Pełne pokrycie eksperckie wymaga licencji i przeglądu prawnika — to osobny projekt, nie funkcja jednej sesji.

## Alternatywy

- **LLM generuje komentarz do każdego artykułu:** odrzucone. Skala uniemożliwia weryfikację, a błąd wygląda jak wiedza.
- **Scrapowanie LEX/Legalis/Beck:** odrzucone. Narusza licencję i regulaminy.
- **Kopiowanie komentarzy z otwartych PDF-ów bez licencji:** odrzucone bez zgody autorów i weryfikacji zakresu.
- **Tylko linki do wyszukiwania w wydawcach:** częściowo użyteczne, ale nie daje treści i nie pozwala pokazać cytatu.
- **Licencja na API wydawcy:** rekomendowane jako następny krok; wymaga umowy i adaptera.
- **Otwarte repozytorium Apache-2.0:** przyjęte po wskazaniu przez właściciela; daje treść i legalne rozpowszechnianie, ale nie jest literaturą recenzowaną.

## Konsekwencje

- (+) Zero halucynacji w warstwie komentarzy; każdy wpis jest sprawdzalny.
- (+) Otwarty komentarz pokrywa 9 656 z 9 685 artykułów (99,7%); 29 artykułów ma jawną lukę.
- (+) Rejestr ekspercki pokazuje 31 konkretnych, 163 zakresy i 9 491 luk (stan 2026-12-05); warstwy nie mieszają się w statystykach.
- (+) Nowe źródło dodaje się w rejestrze; testy blokują mapowanie nieistniejącego artykułu i kolizje indeksów górnych.
- (−) Komentarz otwarty nie jest recenzowaną literaturą; może nie uwzględniać najnowszych nowelizacji i orzecznictwa.
- (−) Cytaty z opisów wydawców bywają ogólne; nie zastępują lektury tezy.
- (−) Bez licencji i review warstwa ekspercka pozostaje niepełna.

## Zasada

Wskazanie źródła to nie to samo co komentarz. Brak komentarza mówimy wprost.
