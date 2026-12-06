# Changelog

Wszystkie istotne zmiany w projekcie. Format inspirowany Keep a Changelog; wersjonowanie semantyczne.

## [Unreleased]

### Added

- Dependabot dla npm i GitHub Actions.
- CodeQL dla JavaScript/TypeScript.
- `npm audit --omit=dev --audit-level=high` w CI.
- `docs/OPEN_SOURCE.md` — zasady publicznego repo, release i utrzymania.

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
