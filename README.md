# ePapug — Prawo. Źródła. Kontekst.

[![CI](https://github.com/Dremaus/epapug/actions/workflows/ci.yml/badge.svg)](https://github.com/Dremaus/epapug/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Informacyjna i edukacyjna aplikacja przeglądarkowa o polskim prawie dla obywateli i przedsiębiorców. Pokazuje przepisy, procedury, terminy i wzory pism — zawsze z aktem, artykułem i źródłem.

> **To nie jest porada prawna.** ePapug nie tworzy relacji klient–prawnik, nie obejmuje tajemnicą zawodową i nie zastępuje adwokata, radcy prawnego, notariusza, komornika, doradcy podatkowego ani rzecznika patentowego. W zagrożeniu życia dzwoń pod **112**.

## Status: v0.1 — zweryfikowany rdzeń, nie pełna specyfikacja

Ten projekt **nie** deklaruje „1000 przeanalizowanych źródeł” w rozumieniu pełnej bazy prawa ani kompletnego pokrycia. Rejestr **1 200 orzeczeń SAOS** jest jawnie oznaczony jako warstwa orzecznicza, nie podstawa prawna. Dostarczamy:

- **34 akty** pobrane z API Sejmu (Konstytucja, kodeksy i wybrane ustawy; w tym KKS, Kodeks morski, Kodeks wyborczy, Prawo lotnicze, Prawo oświatowe, ustawa o pieczy zastępczej i ustawa o świadczeniach rodzinnych),
- **10 811 artykułów** z tekstów jednolitych,
- deterministyczne wyszukiwanie z cytowaniem,
- 67 przewodników proceduralnych (w tym 13 w obszarze prawa rodzicielskie i dziecko z niepełnosprawnością),
- panel „Komentarz i źródła” przy artykule: **9 656 z 9 685 artykułów objętych Open Commentary** ma otwarty komentarz (Apache-2.0), a **31** ma konkretne wskazanie źródła eksperckiego lub urzędowego; **163** mają tylko zakres publikacji, **29** nie ma żadnego komentarza. Pozostałe **1 126 artykułów** nowych aktów nie ma komentarza — to jawna luka, nie generujemy interpretacji modelem,
- **577 wzorów pism** z podstawą prawną (150 karnych, 80 administracyjnych, 56 z prawa pracy, 95 cywilnych, 46 rodzinnych, 49 gospodarczych, 57 podatkowych, 17 z praw człowieka, 5 konsumenckich, 7 RODO, 1 najem, 14 w obszarze dziecka i niepełnosprawności); 11 starszych duplikatów scalono, a ich adresy przekierowują do następców; to ok. **8,5% celu 6 800** (34 akty × 200),
- przy każdym wzorze: status przeglądu prawnika (dziś **0 z 577** przejrzanych) i data stanu korpusu (tekst jednolity, stan prawny, data pobrania),
- katalog pism `/katalog-pism` pogrupowany po kategorii, z filtrami (kategoria, ryzyko, odbiorca, przegląd prawnika, fraza) i licznikiem „wzory / 200” dla każdego aktu,
- raport różnic korpus ↔ ISAP (`npm run isap:diff` → `docs/ISAP_DIFF.md`; tylko raport, korpus się nie zmienia),
- **7 kolekcji tematycznych** z procedurami, wzorami, aktami, „Co dalej” i „Pytania do prawnika”, w tym „Prawa rodzicielskie i dziecko z niepełnosprawnością”,
- **rejestr 1 200 orzeczeń SAOS** (`docs/CHILDREN_SOURCES.md`) z URL, sądem, sygnaturą, datą, statusem HTTP, SHA-256 i cytatem; próba audytu **120/120** — to kontekst, nie prawo i nie dowód wyniku sprawy,
- kalkulator terminów,
- zaszyfrowany lokalny notes spraw z dodawaniem plików (TXT/PDF/DOCX) i lokalną, wstępną analizą dokumentu: 124 typy w 13 obszarach, ręczny wybór typu i stałe zastrzeżenie — to informacja, nie porada prawna,
- rejestr źródeł z notatkami analitycznymi,
- **kanał telefoniczny ZK/AS** — osobny projekt usług IVR + billing, z kontraktem OpenAPI, dokumentacją, DPIA i 38 testami usług; nie jest częścią SPA i nie omija reżimu więziennego,
- testy jednostkowe, integralności korpusu i (opcjonalnie) E2E.

Pełny raport luk i ograniczeń: [`docs/REPORT.md`](docs/REPORT.md).

## Open source

- **Kod:** MIT — [`LICENSE`](LICENSE).
- **Repo:** [github.com/Dremaus/epapug](https://github.com/Dremaus/epapug).
- **Współtworzenie:** [`CONTRIBUTING.md`](CONTRIBUTING.md).
- **Bezpieczeństwo:** [`SECURITY.md`](SECURITY.md) — prywatne zgłoszenia przez GitHub Security Advisories.
- **Prywatność:** [`docs/PRIVACY.md`](docs/PRIVACY.md) — co zostaje lokalnie, szyfrowanie sejfu i granice ochrony.
- **Kodeks postępowania:** [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).
- **Zasady publicznego repo:** [`docs/OPEN_SOURCE.md`](docs/OPEN_SOURCE.md).
- **Zmiany:** [`CHANGELOG.md`](CHANGELOG.md).
- **Licencje składników:** [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).
- **Status:** demonstrator, 0/577 wzorów po przeglądzie prawnika, bez auto-send. To nie jest porada prawna.

## Szybki start

Wymagania: Node.js 20+, `pdftotext` (Poppler) w PATH.

```bash
npm install
npm run corpus     # pobiera teksty jednolite z api.sejm.gov.pl/eli
npm run dev        # http://localhost:5173
npm test           # testy jednostkowe + integralność korpusu
npm run build      # produkcyjny build
npm run isap:diff  # raport: czy ISAP ma nowsze teksty lub nowelizacje (bez zmiany korpusu)
npm run coverage   # docs/TEMPLATE_COVERAGE.md — liczby z danych, w tym n/200 na akt
npm run graph      # docs/GRAPH.json, GRAPH.md, graph/hierarchy.html, public/graph/related.json
npm run commentaries # public/commentaries.json + docs/COMMENTARIES.md
npm run open-commentary # public/open-commentary/*.json + docs/OPEN_COMMENTARY.md (wymaga git/HTTP)
```

`npm run corpus` wymaga dostępu do internetu. Jeśli `pdftotext` nie jest dostępny, instalacja korpusu zakończy się błędem — aplikacja nie publikuje niezweryfikowanych tekstów.

## Wdrożenie (statyczny hosting)

Aplikacja jest SPA bez backendu. Build trafia do `dist/`.

```bash
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

W repo są gotowe konfiguracje:

- **Netlify** — `netlify.toml` (build, publish `dist`, SPA fallback, nagłówki bezpieczeństwa).
- **Vercel** — `vercel.json` (rewrite do `index.html`, nagłówki bezpieczeństwa).
- **Inny host statyczny** — `public/_redirects` i `public/_headers` kopiują się do `dist/`; ustaw fallback `/* → /index.html` z kodem 200. Bez tego odświeżenie `/akty/kk` lub `/wzory/...` zwróci 404.

Przed publicznym uruchomieniem uzupełnij operatora, dane rejestrowe, kontakt, regulamin i politykę prywatności. `public/robots.txt` nie zawiera sitemapy, bo adres publiczny nie został jeszcze ustalony.

## Architektura

- **Vite + React 19 + TypeScript**, SPA bez backendu.
- **Korpus**: `public/corpus/` — `index.json`, `acts/*.json`, `search.json`.
- **Ingest**: `scripts/fetch-corpus.mjs` — API Sejmu, teksty jednolite (obwieszczenia), PDF → tekst → artykuły, SHA-256.
- **Wyszukiwanie**: `src/lib/search.ts` — normalizacja, synonimy, scoring, bez LLM.
- **Terminy**: `src/lib/deadlines.ts` — KPA/KC, święta, przesunięcia.
- **Szyfrowanie**: `src/lib/crypto.ts` — AES-256-GCM + PBKDF2-SHA256.
- **Wzory**: `src/data/templates.ts` — deterministyczne, bez LLM w klauzulach.
- **Partie treści**: sesja 3 — `src/data/templates/criminal-s3.ts`, `src/data/templates/family-civil.ts`, `src/data/guides/session3.ts`; sesja 4 — `src/data/templates/batch4.ts`, `src/data/guides/session4.ts`; obszar dziecka — `src/data/templates/children.ts`, `src/data/guides/children.ts`. Wspólna struktura pisma: `buildTemplate` w `src/data/template-helpers.ts`.
- **Przekierowania i pochodzenie**: `src/data/template-redirects.ts` (stare id → następca), `src/data/corpus-state.ts` (data stanu korpusu przy wzorze), status przeglądu w `reviewStatus` (`src/data/catalog.ts`).
- **Bundle**: `vite.config.ts` wydziela `data-templates`, `data-guides`, `vendor-react` i `vendor-docx`; główny plik ma ok. 39 kB (wcześniej 769 kB).
- **Katalog i powiązania**: `src/data/catalog.ts` (filtry, liczniki „n/200”), `src/data/relations.ts` (wzór ↔ procedura, „Co dalej”, „Pytania do prawnika”), `src/data/collections.ts` (7 kolekcji).

- **Graf powiązań**: `scripts/lib/graph-core.mjs` (regex na korpusie, bez LLM), panel „Powiązane akty” w `src/components/RelatedActs.tsx`. Po zmianie korpusu, wzorów, procedur lub parsera uruchom `npm run graph`; test pilnuje aktualności. Analiza skupień: `python scripts/graphify-export.py` (wymaga graphify).
- **Komentarze**: `scripts/build-commentaries.mjs` mapuje `public/sources.json` → `public/commentaries.json`; `scripts/fetch-open-commentary.mjs` pobiera otwarte komentarze Apache-2.0 z `open-commentary.com` → `public/open-commentary/`. Panel `src/components/ArticleCommentary.tsx`, strona `/komentarze`. Wpis konkretny, zakres i komentarz otwarty są rozdzielone, a brak źródła jest jawny. Żadna interpretacja nie jest generowana modelem.

## Zasady prawne

1. Brak źródła = brak odpowiedzi. Aplikacja odmawia, zamiast zgadywać.
2. Każdy wynik wskazuje akt, artykuł, źródło i datę stanu prawnego.
3. Nie mieszamy wersji. Pokazujemy tekst jednolity i metadane nowelizacji; brak wersji historycznej jest jawny.
4. Orzeczenia i interpretacje są perswazyjne, chyba że przepis stanowi inaczej.
5. Wysokie ryzyko: czerwony banner, 112, skierowanie do prawnika.
6. Wzory: eksport pliku, zero automatycznego składania i podpisu.
7. Komentarze: wskazane źródło, cytat i ograniczenia. Otwarty komentarz Apache-2.0 jest oznaczony jako źródło wtórne (adwokat + AI, bez recenzji). Brak źródła jest luką, nie zaproszeniem do generowania interpretacji.

## Graf zbiorów dla asystenta autora

[`assistant/graph.json`](assistant/graph.json) (wersja 1) opisuje realne kolekcje ePapug — akty, wzory pism, procedury, kolekcje tematyczne, komentarze, rejestr źródeł, kontekst orzeczniczy, terminy, „Moje sprawy” i typy dokumentów — wraz z regułami `rule:cite-source`, `rule:no-user-visible-ai` i pojęciem `concept:citation-id`. Zadania `find-source` i `draft-letter` mają głębokość 2 i limit 24 węzłów. [`src/assistant/domainGraph.ts`](src/assistant/domainGraph.ts) waliduje graf, wybiera wycinek BFS i buduje deterministyczny prompt dla przyszłego narzędzia autora; testy są w `src/assistant/domainGraph.test.ts`. To fundament pod narzędzie autora, nie funkcja dla użytkownika: bez UI, bez wywołań modelu, bez tokenów. Nie zmienia zakazu AI widocznego dla użytkownika (ADR 0002) ani zasady „brak źródła = brak odpowiedzi”.

## Dokumentacja

- [`docs/CORPUS.md`](docs/CORPUS.md) — rejestr aktów i pipeline
- [`docs/COVERAGE.md`](docs/COVERAGE.md) — macierz pokrycia aktów
- [`docs/CONTENT_AUDIT.md`](docs/CONTENT_AUDIT.md) — audyt treści i plan rozbudowy
- [`docs/TEMPLATE_COVERAGE.md`](docs/TEMPLATE_COVERAGE.md) — pokrycie wzorów i procedur
- [`docs/SOURCES.md`](docs/SOURCES.md) — rejestr źródeł
- [`docs/TEMPLATES.md`](docs/TEMPLATES.md) — rejestr wzorów
- [`docs/TEMPLATE_SOURCES.md`](docs/TEMPLATE_SOURCES.md) — źródła wzorów: oficjalne, komercyjne i zasady użycia
- [`docs/REVIEW_QUEUE.md`](docs/REVIEW_QUEUE.md) — kolejka przeglądu prawnego: 577 wzorów, 201 wysokiego ryzyka
- [`docs/THREAT_MODEL.md`](docs/THREAT_MODEL.md) — model zagrożeń
- [`docs/PRIVACY.md`](docs/PRIVACY.md) — dane lokalne, szyfrowanie sejfu i granice ochrony
- [`docs/GOLDEN_DATASET.json`](docs/GOLDEN_DATASET.json) — pytania testowe
- [`docs/ADR/`](docs/ADR/README.md) — decyzje architektoniczne
- [`docs/GRAPH.md`](docs/GRAPH.md) — graf powiązań, luki i relacje nieustalone
- [`docs/ZK_TELEPHONY.md`](docs/ZK_TELEPHONY.md) — kanał telefoniczny dla ZK/AS: wymagania, macierz wdrożeń
- [`docs/BILLING.md`](docs/BILLING.md) — billing provider-agnostic, ledger i reconciliation
- [`docs/IVR_SCRIPT.md`](docs/IVR_SCRIPT.md) — skrypt IVR/DTMF, ceny i zgody
- [`docs/PILOT_ZK.md`](docs/PILOT_ZK.md) — pilotaż ZK/AS, metryki i go/no-go
- [`docs/PRIVACY_DPIA.md`](docs/PRIVACY_DPIA.md) — DPIA kanału telefonicznego
- [`docs/THREAT_MODEL_ZK.md`](docs/THREAT_MODEL_ZK.md) — zagrożenia i mitygacje ZK/AS
- [`docs/RUNBOOK_ZK.md`](docs/RUNBOOK_ZK.md) — incydent, awaria i reklamacja
- [`docs/VERIFICATION_ZK.md`](docs/VERIFICATION_ZK.md) — bramki ZK/AS: 38/38 testów usług, 52/52 skille
- [`docs/COMMENTARIES.md`](docs/COMMENTARIES.md) — pokrycie źródeł eksperckich i metodyka mapowania
- [`docs/OPEN_COMMENTARY.md`](docs/OPEN_COMMENTARY.md) — otwarte komentarze Apache-2.0, pokrycie i atrybucja
- [`docs/PRISON_COMPLAINTS.md`](docs/PRISON_COMPLAINTS.md) — skargi, wnioski i prośby osadzonych: dane, prawo i strategia
- [`docs/ETPC_PROCEDURES.md`](docs/ETPC_PROCEDURES.md) — mapa wszystkich procedur Europejskiego Trybunału Praw Człowieka
- [`docs/HFHR.md`](docs/HFHR.md) — Helsińska Fundacja Praw Człowieka: programy, pomoc prawna i procedury
- [`docs/UI_BENCHMARK_200.md`](docs/UI_BENCHMARK_200.md) — benchmark 200 stron: sygnały UI, treści i wdrożone wnioski
- [`docs/CASE_ANCHORS.md`](docs/CASE_ANCHORS.md) — kontekst orzeczniczy wszystkich 577 wzorów: 15 opisanych, 562 jawnie bez opisu (to nie jest przegląd prawny)
- [`docs/CHILDREN.md`](docs/CHILDREN.md) — prawa rodzicielskie i dziecko z niepełnosprawnością: zakres, liczby, metoda źródeł i luki (to nie porada prawna)
- [`docs/CHILDREN_SOURCES.md`](docs/CHILDREN_SOURCES.md) — rejestr 1 200 orzeczeń SAOS z URL, sygnaturą, datą, hashem i cytatem
- [`docs/CHILDREN_SOURCES_AUDIT.md`](docs/CHILDREN_SOURCES_AUDIT.md) — audyt próby 120/120: HTTP, SHA-256 i dosłowny cytat
- [`docs/VERIFICATION_CHILDREN.md`](docs/VERIFICATION_CHILDREN.md) — bramki obszaru: typy, 241 testów, build, E2E, audyty
- [`docs/SKILL_AUDIT_CHILDREN.md`](docs/SKILL_AUDIT_CHILDREN.md) — 26 skilli z plikiem dowodowym i wzorcem
- [`docs/PAROLE.md`](docs/PAROLE.md) — warunkowe zwolnienie: mapa procedury z art. 77–78 KK i art. 161–163 KKW (to nie jest opinia prawna)
- [`docs/PAROLE_SOURCES.md`](docs/PAROLE_SOURCES.md) — rejestr źródeł: 9 685 artykułów korpusu przeskanowanych, 47 trafień, 9 źródeł zewnętrznych
- [`docs/EVIDENCE_AUDIT.md`](docs/EVIDENCE_AUDIT.md) — audyt dowodów: 1 560 cytacji, 15 wzorów z anchorem, 0 błędów; katalog ma filtr „Kontekst orzeczniczy”
- [`docs/ANCHOR_LINKS.md`](docs/ANCHOR_LINKS.md) — dostępność linków anchorów: 15/15 reachable, 0 twardych błędów (to nie audyt prawny)
- [`docs/BUILD_STAGES.md`](docs/BUILD_STAGES.md) — etapy budowania ePapug: od korpusu i modelu wzoru do pętli autonomicznej
- [`docs/CASES_FILES.md`](docs/CASES_FILES.md) — „Moje sprawy”: pliki TXT/PDF/DOCX, lokalny odczyt, wstępna analiza i jawne ograniczenia (bez OCR, bez porady prawnej)
- [`docs/DOCUMENT_TAXONOMY.md`](docs/DOCUMENT_TAXONOMY.md) — 124 typy dokumentów w 13 obszarach: pokrycie, ręczny wybór typu i granice rozpoznawania
- [`docs/VERIFICATION.md`](docs/VERIFICATION.md), [`docs/SELF_EVALUATION.md`](docs/SELF_EVALUATION.md), [`docs/UNSLOP.md`](docs/UNSLOP.md), [`docs/CITATION_AUDIT.md`](docs/CITATION_AUDIT.md), [`docs/SOURCE_AUDIT.md`](docs/SOURCE_AUDIT.md) — dowody kontroli
- [`docs/REPORT.md`](docs/REPORT.md) — raport końcowy i luki
- [`docs/ISAP_DIFF.md`](docs/ISAP_DIFF.md) — różnice korpus ↔ ISAP (generowany)

## Licencja i operator

- **Kod aplikacji:** MIT — [`LICENSE`](LICENSE). Copyright (c) 2026 Dremaus i współtwórcy ePapug.
- **Teksty aktów prawnych:** Dz.U. — akty normatywne nie są objęte prawem autorskim w zakresie, w jakim stanowią przedmiot ochrony.
- **Komentarze Open Commentary:** Apache-2.0; przypisania i zakres w [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) oraz [`docs/OPEN_COMMENTARY.md`](docs/OPEN_COMMENTARY.md).
- **Opisy, wzory redakcyjne i interfejs:** treść redakcyjna ePapug na licencji MIT, o ile przy konkretnym pliku nie wskazano inaczej. Nie są oficjalnymi formularzami urzędowymi.
- **Biblioteki stron trzecich:** ich własne licencje; lista w [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

Operator, dane rejestrowe, kontakt, regulamin i polityka prywatności: **do uzupełnienia przed publiczną betą**. Repozytorium jest publiczne jako projekt open source; to nie oznacza, że aplikacja jest gotowa do produkcji. Projekt nie kupuje domeny ani nie zgłasza znaku towarowego.
