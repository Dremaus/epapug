# Unslop — audyt interfejsu

Data: 2026-12-05. Zakres: `src/`, `public/`, `index.html`.

## Wynik

- Własny detektor `scripts/unslop-detector.mjs`: **0 findings**. Rejestr `public/sources.json` jest wyłączony z detektora, bo zawiera tytuły i cytaty publikacji (dane), a nie copy interfejsu.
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
