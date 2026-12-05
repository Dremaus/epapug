# Unslop — audyt interfejsu

Data: 2026-12-05. Zakres: `src/`, `public/`, `index.html`.

## Wynik

- Własny detektor `scripts/unslop-detector.mjs`: **0 findings**. Rejestr `public/sources.json`, katalog `public/open-commentary/` i `public/licenses/` są wyłączone z detektora, bo zawierają tytuły, cytaty i teksty trzecie (dane / Apache-2.0), a nie copy interfejsu.
- Detektor skilla `unslop-anything` (`detect.js src public --platform web --json`): **0 findings**, 32 pliki przeskanowane.
- E2E axe (WCAG 2.2 AA): 12/12 testów, **0 violations** na stronie głównej, wyszukiwaniu, akcie, procedurze, wzorze i terminach.

## Co poprawiono po audycie

1. **Tracked caps** — usunięto `text-transform: uppercase` z etykiet, spisu treści, pól, statystyk, stopki i bannerów. Nagłówki noszą hierarchię, nie kapitaliki.
2. **Dekoracyjna kropka osi czasu** — usunięto kropkę przy nowelizacjach; została linia i data. Kropka nie niosła statusu.
3. **„Masz prawo”** — w polityce prywatności zamieniono na „Przysługuje Ci prawo”, żeby nie brzmiało jak porada.
4. **Fiolet i emoji** — brak; paleta to papier, atrament i stonowany teal.
5. **Fikcyjne dane** — brak; operator jest jawnie oznaczony jako do uzupełnienia.
6. **Stany** — loading, empty, error, refusal, high-risk, offline (service worker) są zaprojektowane.

## Czego detektor nie sprawdza

- Realnego działania na 360/768/1440 px i przy 200% zoom (brak screenshotów w tej sesji; CSS ma breakpointy).
- Czytnika ekranu poza axe (brak testu NVDA/VoiceOver).
- Wydajności (brak profilu LCP/INP; `search.json` 7,5 MB to znane ryzyko).
- Treści merytorycznej (to nie jest audyt prawny).

## Ocena

Interfejs jest redakcyjny i spokojny, nie wygląda jak generyczny dashboard ani jak „tasteful default”. Nie ma kart w kartach, ikon w kolorowych kwadratach, gradientów ani maskotki w sprawach karnych. Watermark i banner są jedynymi celowo „ostrymi” elementami.

## Sesja 3 (2026-12-05) — katalog pism, kolekcje, „Co dalej”

- `detect.js src public --platform web --json`: **0 findings**, 51 plików.
- `npm run audit:unslop`: **0 findings**.
- **Prawdziwość liczb:** kafelki katalogu (275 wzorów, 107 wysokiego ryzyka, 124 z ostatniej partii, 10 kategorii) i tabela "n/200" są liczone przez `catalogCounts` z danych. Nie ma liczb wpisanych na sztywno. Nie ma globalnego paska postępu do 4000; jest tylko tabela n/200 na stronie pokrycia, liczona z danych, bez zachęty do dopychania liczby.
- **Stan pusty:** „brak wzorów w tej kategorii — to luka, nie atrapa” z linkiem do pokrycia, zamiast „Oops”.
- **Poprawka z przeglądu:** pole wyszukiwania nie pokazywało fokusu (`outline: none`). Dodano `.searchbar:focus-within`.
- **Ekrany:** 360, 768 i 1440 px w przeglądarce wbudowanej. Przy 360 px brak przewijania w poziomie, a nawigacja zawija się w trzy wiersze. To dużo miejsca na telefonie, ale nie blokuje zadania. Zapisane jako kandydat do poprawki (menu „Więcej” wymaga zgody właściciela, bo zmienia nawigację).

## Sesja 4 (2026-12-05) — review: katalog grupowany i „Pochodzenie wzoru”

Skill `unslop-anything` (komenda `review`), zakres: `/katalog-pism` i strona wzoru (`/wzory/rod-zaprzeczenie-ojcostwa`). Zadania: znaleźć właściwy wzór; ocenić, czy wzorowi można ufać.

- **Detektor:** `detect.js src --platform web --json` — 55 plików, 0 findings. `npm run audit:unslop` — 0 (po przeredagowaniu jednej checklisty z „masz prawo” na cytat z art. 250 KSH).
- **Przeglądarka (dev, 360/768/1440 px):** brak poziomego przewijania; konsola bez błędów. Bez trybu ciemnego (aplikacja go nie ma) i bez 200% zoom — **nie sprawdzono**.
- **Pierwsza wizyta:** grupy zwinięte skracają katalog na 360 px z ~150 kart do 10 nagłówków z licznikami; filtr otwiera grupy automatycznie.
- **Powracający użytkownik w pośpiechu:** jedno kliknięcie więcej do listy (rozwinięcie grupy) — koszt przyjęty, bo filtr i wyszukiwarka nadal działają jednym ruchem. `summary` ma 46 px wysokości i widoczny fokus z klawiatury.
- **Czytnik ekranu:** grupy to `section` z nagłówkiem `h2`, wzory `h3`; licznik wyników w `role="status"`; stan wczytywania daty korpusu w `role="status"`, błąd wczytania pokazany tekstem, nie pustką.
- **Prawdziwość liczb:** „Przegląd prawnika: 0 z 151” — liczone z danych (`reviewStatus`), nie deklarowane. Etykieta „nieprzejrzany” jest stonowana (przerywana ramka, tekst), żeby nie konkurowała z banerem wysokiego ryzyka (uwaga Critica z Council #5 o ślepocie na ostrzeżenia).
- **Nawigacja 360 px (po zgodzie właściciela):** 3 wiersze linków zastąpione jednym wierszem (4 linki + „Więcej”). Natywne `<details>`, bez hamburgera zasłaniającego treść; desktop bez zmian.
- **Wynik:** zadania 2/2 wykonalne; 0 tells; problem nawigacji rozwiązany. Nowe znalezisko: `/akty` przewija się w poziomie przy 360 px (karty aktów).

## Sesja 5 (2026-12-05) — review: panel „Powiązane akty” i diagram hierarchii

Skill `unslop-anything` (komenda `review`), zakres: `/akty/ksh` z rozwiniętym panelem i `docs/graph/hierarchy.html`. Zadanie: zobaczyć, do czego akt odsyła, i sprawdzić cytat.

- **Detektor:** `detect.js src --platform web --json` — 57 plików, 0 findings. `npm run audit:unslop` — 0.
- **Ekrany:** zrzuty w profilu testowym Playwright przy 360 i 1440 px obejrzane; 768 px sprawdzone testem przewijania. Brak kart w kartach i ikon dekoracyjnych; hierarchię niosą nagłówki i cytat.
- **Prawdziwość:** każda pozycja ma liczbę z danych, dosłowny cytat i link do artykułu. Zastrzeżenie mówi, że brak pozycji nie oznacza braku związku.
- **Zostaje:** cytaty zachowują dzielenia wyrazów i sklejone słowa z PDF („postę- powania”, „statusczłonkazarządu”). Nie poprawiamy ich, bo cytat ma być dosłowny. Przy 360 px lista cytatów jest długa; ogranicza ją limit 8 pozycji.
- **Diagram:** jedna barwa w macierzy, liczby w komórkach; na 360 px tabela przewija się we własnym kontenerze (strona nie).
- **Nie sprawdzono:** 200% zoom, tryb ciemny (aplikacja go nie ma), czytnik ekranu, wydajność.
