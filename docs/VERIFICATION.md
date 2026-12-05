# Weryfikacja

Data: 2026-12-05.

## Wynik

- **Build: PASS** — `npm run build`, Vite 7.3.8, 69 modułów, 1,1–1,5 s.
- **Types: PASS** — `tsc --noEmit`, 0 błędów.
- **Lint: N/A** — brak ESLinta w projekcie; nie deklarujemy lintera, którego nie uruchomiono.
- **Tests: PASS** — Vitest 5.1.2, 8 plików, 46/46 testów.
- **E2E: PASS** — Playwright 1.65.2, Chromium, 17/17 (10 przepływów + 7 axe).
- **A11y: PASS** — axe WCAG 2.2 AA, 0 violations na 7 stronach.
- **Security: PASS** — `npm audit` 0 luk; brak backendu, brak sekretów w repo; threat model w `docs/THREAT_MODEL.md`.
- **Unslop: PASS** — 0 findings (własny detektor i detektor skilla).
- **Corpus: PASS** — `node scripts/verify-corpus.mjs`: 20 aktów, 7907 artykułów, 7907 chunków, 0 błędów struktury.
- **Citation audit: 98/100** — 100 artykułów sprawdzonych względem PDF; 2 pominięte, bo tekst krótszy niż 30 znaków. Szczegóły: `docs/CITATION_AUDIT.md`.
- **Diff: N/A** — katalog nie był repozytorium git w chwili weryfikacji.

## Czego nie zweryfikowano

- WebKit/Firefox (tylko Chromium).
- Czytnik ekranu (NVDA/VoiceOver) — tylko axe.
- LCP/INP i cold start na Slow 4G — `search.json` 7,5 MB.
- DOCX OOXML walidacja — eksport działa w E2E, ale plik nie był otwierany w Wordzie.
- Zgodność tekstów z ISAP poza próbą 100 artykułów.
- Prawna poprawność procedur i wzorów — brak niezależnego audytu.

## Werdykt

**READY do lokalnego demo i przeglądu.** **NOT READY do publikacji produkcyjnej** bez operatora, regulaminu, polityki prywatności i zewnętrznego audytu prawnego.
