# Changelog

Wszystkie istotne zmiany w projekcie. Format inspirowany Keep a Changelog; wersjonowanie semantyczne.

## [Unreleased]

### Added

- Dependabot dla npm i GitHub Actions.
- CodeQL dla JavaScript/TypeScript.
- `npm audit --omit=dev --audit-level=high` w CI.
- `docs/OPEN_SOURCE.md` — zasady publicznego repo, release i utrzymania.
- `docs/OCR_ANALYSIS.md` — analiza wykonalności OCR bez wdrożenia i bez nowej zależności.
- `npm run audit:docs-links` — audyt względnych linków w plikach Markdown (także nieśledzonych); uruchamiany w CI.
- `docs/PRIVACY.md` — dane lokalne, szyfrowanie sejfu, dziennik zdarzeń i granice ochrony.
- Test zgodności dokumentu prywatności z kluczami `localStorage` i limitem tekstu.
- Testy audytu linków dokumentacji (brakujący plik, URL-e, kotwice, ścieżki zakodowane).
- E2E dla druku karty sprawy (tryb `print`), eksportu bez jawnych danych, usuwania spraw i sejfu, blokady sejfu, braku ruchu zewnętrznego podczas analizy oraz axe dla „Moich spraw”.
- Obszar „prawa rodzicielskie i dziecko z niepełnosprawnością”: kolekcja, 13 procedur, 14 wzorów i 10 nowych aktów (34 akty / 10 811 artykułów).
- Rejestr **1 200 orzeczeń SAOS** z URL, sądem, sygnaturą, datą, statusem HTTP, SHA-256 i cytatem; audyt próby 120/120 ([`docs/CHILDREN_SOURCES_AUDIT.md`](docs/CHILDREN_SOURCES_AUDIT.md)).
- Twarda blokada eksportu DOCX/PDF dla trzech wzorów o nieodwracalnych skutkach (`requiresLegalReviewBeforeExport`).
- `npm run audit:skills:children` — 26 skilli z plikiem dowodowym i wzorcem ([`docs/SKILL_AUDIT_CHILDREN.md`](docs/SKILL_AUDIT_CHILDREN.md)).
- Dokumenty obszaru: [`docs/CHILDREN.md`](docs/CHILDREN.md), [`docs/VERIFICATION_CHILDREN.md`](docs/VERIFICATION_CHILDREN.md) i cztery rady w [`docs/COUNCIL.md`](docs/COUNCIL.md) (#10–#13).

### Fixed

- Pusty TXT, PDF bez warstwy tekstowej i DOCX bez tekstu pokazują jawny komunikat zamiast cichego pustego wyniku.
- Usunięcie pojedynczej sprawy wymaga potwierdzenia; wcześniej jedno kliknięcie usuwało dane.
- Sejf zapisuje pełne 20 000 znaków tekstu (usunięto drugie cięcie do 10 000) oraz wklejoną treść jako `excerpt`.
- Analiza jest liczona od aktualnej treści przy zapisie; „Zablokuj” i „Usuń wszystko” czyszczą szkic formularza.
- Druk sprawy nie duplikuje ekranowej treści; nazwa pliku nie wpływa na klasyfikację tekstu.
- Audyt linków obsługuje brakujący plik, tytuły linków i bloki kodu.
- Formularz „Dodaj sprawę” nie drukuje się już razem z kartą sprawy.
- `audit:citations` i `audit:gaps` kończą się kodem 1 i nie nadpisują raportów, gdy brak PDF-ów w `.tmp`.
- `audit:sources` sprawdza cytat w treści pobranej przez `curl`, także poza Windows.
- Test grafu ma jawny limit czasu 20 s zamiast sporadycznego przekroczenia domyślnych 5 s.

### Tests

- Vitest **241/241**, E2E **87/87**, build PASS, unslop 0, `audit:evidence` 0 błędów, `audit:children-sources` 120/120, `audit:skills:children` 26/26.

## [0.1.0] — 2026-12-06

### Added

- 24 akty prawne i **9 685 artykułów** w korpusie z metadanymi ELI/ISAP.
- Deterministyczne wyszukiwanie przepisów z cytowaniem i źródłem.
- 54 przewodniki proceduralne.
- **563 wzory pism** z podstawą prawną, organem, terminem, ryzykiem i checklistą.
- Katalog z filtrami, kolekcje tematyczne, kalkulator terminów.
- Zaszyfrowany lokalny notes „Moje sprawy” (AES-GCM, PBKDF2).
- Dodawanie plików TXT, MD, CSV, JSON, PDF i DOCX do spraw; lokalny odczyt tekstu.
- **124 typy dokumentów w 13 obszarach** z ręcznym wyborem typu i poziomem pewności.
- Wstępna analiza informacyjna: sygnały, daty, kwoty, możliwe kroki, „co przygotować” i stałe zastrzeżenie.
- Drukowalna karta sprawy.
- Kontekst orzeczniczy: **15/563** wzorów z publicznie opisanym rozstrzygnięciem; jawne „brak” dla pozostałych.
- Audyt dowodów: 1 560 cytacji, 0 błędów; audyt linków anchorów 15/15.
- E2E dla TXT, PDF, DOCX, obrazów bez OCR, dostępności i mobile 320/360 px.
- Licencja MIT, CONTRIBUTING, SECURITY, CODE_OF_CONDUCT, THIRD_PARTY_NOTICES.
- CI: typecheck, testy, build, unslop, audyt dowodów i E2E.

### Security

- Pliki i notatki pozostają w przeglądarce; brak wysyłania na serwer.
- Brak telemetrii i trackerów stron trzecich.
- Brak auto-send i automatycznego podpisywania pism.

### Known limitations

- **0/563** wzorów po przeglądzie prawnika. To nie jest porada prawna.
- Brak OCR: skany i zdjęcia wymagają wklejenia treści.
- PDF wymaga warstwy tekstowej; odczyt ograniczony do 20 stron.
- Rozpoznawanie dokumentów opiera się na słowach kluczowych i może się mylić.
- Brak publicznego operatora, domeny i polityki prywatności dla wdrożenia produkcyjnego.
