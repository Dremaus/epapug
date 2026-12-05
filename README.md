# ePapug — Prawo. Źródła. Kontekst.

Informacyjna i edukacyjna aplikacja przeglądarkowa o polskim prawie dla obywateli i przedsiębiorców. Pokazuje przepisy, procedury, terminy i wzory pism — zawsze z aktem, artykułem i źródłem.

> **To nie jest porada prawna.** ePapug nie tworzy relacji klient–prawnik, nie obejmuje tajemnicą zawodową i nie zastępuje adwokata, radcy prawnego, notariusza, komornika, doradcy podatkowego ani rzecznika patentowego. W zagrożeniu życia dzwoń pod **112**.

## Status: v0.1 — zweryfikowany rdzeń, nie pełna specyfikacja

Ten projekt **nie** deklaruje 1000 przeanalizowanych źródeł, 50 wzorów ani kompletnego pokrycia prawa. Deklarowanie takich liczb w jednej sesji byłoby źródłem pozornym. Dostarczamy:

- **20 aktów** pobranych z API Sejmu (Konstytucja, kodeksy i wybrane ustawy),
- **ok. 8 000 artykułów** z tekstów jednolitych,
- deterministyczne wyszukiwanie z cytowaniem,
- 41 przewodników proceduralnych (w tym 14 karnych),
- 137 wzorów pism z podstawą prawną (w tym 43 karne),
- kalkulator terminów,
- zaszyfrowany lokalny notes spraw,
- rejestr źródeł z notatkami analitycznymi,
- testy jednostkowe, integralności korpusu i (opcjonalnie) E2E.

Pełny raport luk i ograniczeń: [`docs/REPORT.md`](docs/REPORT.md).

## Szybki start

Wymagania: Node.js 20+, `pdftotext` (Poppler) w PATH.

```bash
npm install
npm run corpus     # pobiera teksty jednolite z api.sejm.gov.pl/eli
npm run dev        # http://localhost:5173
npm test           # testy jednostkowe + integralność korpusu
npm run build      # produkcyjny build
```

`npm run corpus` wymaga dostępu do internetu. Jeśli `pdftotext` nie jest dostępny, instalacja korpusu zakończy się błędem — aplikacja nie publikuje niezweryfikowanych tekstów.

## Architektura

- **Vite + React 19 + TypeScript**, SPA bez backendu.
- **Korpus**: `public/corpus/` — `index.json`, `acts/*.json`, `search.json`.
- **Ingest**: `scripts/fetch-corpus.mjs` — API Sejmu, teksty jednolite (obwieszczenia), PDF → tekst → artykuły, SHA-256.
- **Wyszukiwanie**: `src/lib/search.ts` — normalizacja, synonimy, scoring, bez LLM.
- **Terminy**: `src/lib/deadlines.ts` — KPA/KC, święta, przesunięcia.
- **Szyfrowanie**: `src/lib/crypto.ts` — AES-256-GCM + PBKDF2-SHA256.
- **Wzory**: `src/data/templates.ts` — deterministyczne, bez LLM w klauzulach.

## Zasady prawne

1. Brak źródła = brak odpowiedzi. Aplikacja odmawia, zamiast zgadywać.
2. Każdy wynik wskazuje akt, artykuł, źródło i datę stanu prawnego.
3. Nie mieszamy wersji. Pokazujemy tekst jednolity i metadane nowelizacji; brak wersji historycznej jest jawny.
4. Orzeczenia i interpretacje są perswazyjne, chyba że przepis stanowi inaczej.
5. Wysokie ryzyko: czerwony banner, 112, skierowanie do prawnika.
6. Wzory: eksport pliku, zero automatycznego składania i podpisu.

## Dokumentacja

- [`docs/CORPUS.md`](docs/CORPUS.md) — rejestr aktów i pipeline
- [`docs/COVERAGE.md`](docs/COVERAGE.md) — macierz pokrycia aktów
- [`docs/CONTENT_AUDIT.md`](docs/CONTENT_AUDIT.md) — audyt treści i plan rozbudowy
- [`docs/TEMPLATE_COVERAGE.md`](docs/TEMPLATE_COVERAGE.md) — pokrycie wzorów i procedur
- [`docs/SOURCES.md`](docs/SOURCES.md) — rejestr źródeł
- [`docs/TEMPLATES.md`](docs/TEMPLATES.md) — rejestr wzorów
- [`docs/THREAT_MODEL.md`](docs/THREAT_MODEL.md) — model zagrożeń
- [`docs/GOLDEN_DATASET.json`](docs/GOLDEN_DATASET.json) — pytania testowe
- [`docs/ADR/`](docs/ADR/) — decyzje architektoniczne
- [`docs/REPORT.md`](docs/REPORT.md) — raport końcowy i luki

## Licencja i operator

Kod: do ustalenia przez właściciela projektu. Teksty aktów prawnych: Dz.U. — zgodnie z ustawą o prawie autorskim akty normatywne nie są objęte prawem autorskim w zakresie, w jakim stanowią przedmiot ochrony. Opisy, wzory redakcyjne i interfejs: prawa zastrzeżone przez operatora.

Operator, dane rejestrowe, kontakt, regulamin i polityka prywatności: **do uzupełnienia przed publikacją**. Projekt nie kupuje domeny ani nie zgłasza znaku towarowego.
