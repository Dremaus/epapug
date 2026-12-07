# Open source — zasady projektu

## Repozytorium

- **URL:** https://github.com/Dremaus/epapug
- **Widoczność:** publiczna.
- **Gałąź domyślna:** `master`.
- **Licencja kodu:** MIT (`LICENSE`).
- **Maintainer:** Dremaus.

## Zasady, których nie zmieniamy

1. To nie jest porada prawna. Status przeglądu wzorów pozostaje **0/563**, dopóki nie ma recenzenta i daty.
2. Każda cytowana podstawa prawna istnieje w korpusie albo ma oficjalny URL.
3. Case anchor to kontekst, nie certyfikat skuteczności.
4. Brak opisu nie jest decyzją negatywną.
5. Aplikacja nie wysyła i nie podpisuje pism.
6. Nie dodajemy danych osobowych, sekretów ani dokumentów z prawdziwych spraw.

## Współpraca

- Zanim zaczniesz: [`CONTRIBUTING.md`](../CONTRIBUTING.md).
- Zasady zachowania: [`CODE_OF_CONDUCT.md`](../CODE_OF_CONDUCT.md).
- Bezpieczeństwo: [`SECURITY.md`](../SECURITY.md) — prywatne zgłoszenia przez GitHub Security Advisories.
- Zmiany: jeden PR = jedna zmiana; opis, źródła, bramki.
- Commity: Conventional Commits.

## Bramki CI

Każdy push i PR uruchamia:

- `npm audit --omit=dev --audit-level=high`,
- `npx tsc --noEmit`,
- `npm test`,
- `npm run build`,
- `npm run audit:unslop`,
- `npm run audit:evidence`,
- `npm run audit:docs-links`,
- E2E Playwright (TXT, PDF, DOCX, analiza, dostępność, mobile 320/360 px).

Dodatkowo:

- **Dependabot** — tygodniowe aktualizacje npm i GitHub Actions, pogrupowane.
- **CodeQL** — analiza JavaScript/TypeScript przy push, PR i co tydzień.

## Release

1. Zaktualizuj `CHANGELOG.md` (sekcja `Unreleased` → wersja).
2. Podnieś `version` w `package.json`.
3. Uruchom pełne bramki: `npm test`, `npm run build`, `npm run audit:evidence`, E2E.
4. Commit: `chore(release): vX.Y.Z`.
5. Tag: `git tag -a vX.Y.Z -m "vX.Y.Z"` i `git push origin vX.Y.Z`.
6. Utwórz GitHub Release z opisem zmian i wskaż, że to nadal demonstrator bez przeglądu prawnego.

Nie publikujemy do npm. Aplikacja jest statyczna; wdrożenie wymaga operatora, domeny i polityki prywatności.

## Priorytety rozwoju

1. **Jakość źródeł** — audyty cytacji, świeżość korpusu, linki anchorów.
2. **Rozpoznawanie dokumentów** — nowe typy w `src/data/document-taxonomy.ts`, testy, DOCX/PDF.
3. **OCR** — tylko po decyzji właściciela; obrazy nie mogą opuszczać urządzenia.
4. **Dostępność** — WCAG 2.2 AA, klawiatura, focus, kontrast, mobile 320 px.
5. **Bezpieczeństwo** — lokalny sejf, brak telemetrii, zależności bez podatności high.

## Czego nie robimy

- Nie dodajemy wzorów tylko po to, żeby zwiększyć licznik.
- Nie oznaczamy wzoru jako „przejrzany” bez recenzenta.
- Nie wymyślamy sygnatur, dat, kwot, terminów ani wskaźników skuteczności.
- Nie obiecujemy wyniku sprawy.
- Nie publikujemy sekretów, danych operatora ani danych osobowych.

## Utrzymanie

Projekt jest społecznościowy. Maintainer nie gwarantuje SLA. Zgłoszenia i PR-y są obsługiwane najlepiej jak to możliwe; bezpieczeństwo ma pierwszeństwo.
