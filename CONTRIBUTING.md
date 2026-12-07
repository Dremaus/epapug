# Współtworzenie ePapug

Dziękuję za zainteresowanie. ePapug jest otwartym, lokalnym przewodnikiem po prawie polskim: korpus ustaw, wzory pism, procedury i jawnie oznaczony kontekst orzeczniczy.

## Najważniejsza zasada

**To nie jest kancelaria i nie jest porada prawna.** Projekt ma dziś **0/563 wzorów po przeglądzie prawnika**. Nie dodawaj twierdzeń, że wzór jest „przejrzany”, „skuteczny” albo „rozpatrzony pozytywnie”, jeżeli nie ma na to dowodu i recenzenta.

## Zanim zaczniesz

- Przeczytaj [`README.md`](README.md), [`docs/REPORT.md`](docs/REPORT.md) i [`docs/VERIFICATION.md`](docs/VERIFICATION.md).
- Sprawdź [`docs/BUILD_STAGES.md`](docs/BUILD_STAGES.md), żeby zrozumieć, jak projekt rósł i gdzie są granice.
- Nie dodawaj danych osobowych, danych z prawdziwych spraw, skanów dokumentów ani sekretów.

## Uruchomienie

```bash
npm ci
npm run dev
```

Bramki przed PR:

```bash
npx tsc --noEmit
npm test
npm run build
npm run audit:unslop
npm run audit:evidence
npm run audit:docs-links
```

E2E (opcjonalnie, ale wymagane przy zmianach UI):

```bash
npx playwright install --with-deps chromium
npx playwright test --workers=1
```

## Zasady treści prawnej

1. **Cytat musi istnieć.** Każda podstawa prawna wskazuje akt i artykuł obecny w `public/corpus/acts/*.json` albo oficjalne źródło z HTTPS (ETPC, RODO, EUR-Lex).
2. **Nie wymyślaj sygnatur, dat, kwot, terminów ani wskaźników skuteczności.** Brak danych zapisuj jako brak, nie jako domysł.
3. **Case anchor to kontekst, nie certyfikat.** Każdy wpis ma URL, datę, sygnaturę, wynik, „co pokazuje” i „czego nie dowodzi”.
4. **Brak opisu nie jest decyzją negatywną.** Nie uzupełniaj luki na siłę.
5. **Bez auto-send.** Aplikacja nie wysyła i nie podpisuje pism.
6. **Wysokie ryzyko zostaje oznaczone.** Nie zdejmuj flag ryzyka bez zmiany treści i testów.

## Zasady kodu

- TypeScript strict; unikaj `any`.
- Komponenty dostępne: etykiety, role, klawiatura, focus, kontrast.
- Testy behawioralne zamiast snapshotów.
- Nie commituj `dist/`, `node_modules/`, `.env`, danych z `.tmp/` ani wyników testów.
- Commity w formacie Conventional Commits, np. `fix(katalog): popraw filtr ryzyka`.

## Co można współtworzyć

- nowe wzory pism z realną podstawą w korpusie,
- procedury i kolekcje,
- poprawki dostępności i UI,
- testy, w tym E2E,
- dokumentację i tłumaczenia,
- audyty źródeł i linków,
- rozpoznawanie dokumentów w „Moich sprawach” (nowe typy w `src/data/document-taxonomy.ts`).

## Nowy typ dokumentu w „Moich sprawach”

1. Dodaj wpis do `DOCUMENT_CATALOG` w `src/data/document-taxonomy.ts`.
2. Użyj istniejącej rodziny albo dodaj rodzinę z krokami i listą „co przygotować”.
3. Dodaj test w `src/lib/case-file-analysis.test.ts`.
4. Uruchom `npm run docs:taxonomy` i pełne bramki.

## Pull request

- Jeden PR = jedna zmiana.
- Opisz, co zmieniasz i czego **nie** zmieniasz.
- Wskaż, które bramki przeszły.
- Jeżeli dodajesz źródło, podaj URL i datę dostępu.
- Jeżeli zmieniasz treść prawną, zaznacz, że nadal nie ma przeglądu prawnika.

## Licencja i źródła

Kod jest na licencji MIT (plik [`LICENSE`](LICENSE)). Teksty ustaw są publiczne. Komentarze Open Commentary są na Apache-2.0; szczegóły w [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

## Kontakt

- Błędy i propozycje: GitHub Issues.
- Wrażliwe problemy bezpieczeństwa: [`SECURITY.md`](SECURITY.md).
- Zasady współpracy: [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).
