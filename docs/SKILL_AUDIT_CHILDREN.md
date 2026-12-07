# SKILL_AUDIT_CHILDREN — dowody zastosowania skilli (obszar dziecko i niepełnosprawność)

_Generowane przez `npm run audit:skills:children` (2026-12-07T18:12:34.052Z). Zaliczono tylko wpisy z istniejącym plikiem dowodowym i dopasowanym wzorcem._

**Unikalnych skilli applied: 26** · wpisów: 26 · failed: 0

Każdy wiersz: skill, faza, dowód (plik), wzorzec weryfikacyjny, czy zmienił wynik, opis.

| # | Skill | Faza | Dowód (plik) | Wzorzec | Zmienił wynik? | Co zastosowano | Status |
|---|---|---|---|---|---|---|---|
| 1 | `council` | F0 | `docs/COUNCIL.md` | `Council #10[\s\S]*Council #11[\s\S]*Council #12` | tak | Cztery rady z świeżymi głosami; #11 odrzuciła „1000 źródeł” jako bazę, #12 wymusiła blokadę eksportu trzech wzorów. | ✅ |
| 2 | `unslop-anything` | F5 | `docs/UNSLOP.md` | `0 findings` | tak | Detektor własny i skilla: 0 findings; audit:unslop w bramkach. | ✅ |
| 3 | `research-ops` | F1 | `docs/CHILDREN.md` | `Metoda źródeł` | tak | Źródła z bieżącego API, nie z pamięci; każdy rekord z identyfikatorem i cytatem. | ✅ |
| 4 | `verification-loop` | F6 | `docs/VERIFICATION_CHILDREN.md` | `241/241` | tak | Pełny przebieg bramek z wynikami i jawnymi ograniczeniami. | ✅ |
| 5 | `accessibility` | F5 | `e2e/catalog.spec.ts` | `kolekcja dziecko i niepełnosprawność` | tak | WCAG 2.2 AA: axe dla nowej kolekcji, brak violations; istniejące axe bez regresji. | ✅ |
| 6 | `frontend-a11y` | F5 | `e2e/catalog.spec.ts` | `role="alert"` | tak | Komunikaty krytyczne przez role="alert", etykiety pól i klawiatura bez zmian. | ✅ |
| 7 | `e2e-testing` | F5 | `e2e/catalog.spec.ts` | `wzór o nieodwracalnych skutkach` | tak | Playwright: nowa kolekcja, wyszukiwanie i twarda blokada eksportu wzoru wysokiego ryzyka. | ✅ |
| 8 | `typescript-patterns` | F2 | `src/data/templates/children.ts` | `requiresLegalReviewBeforeExport` | tak | Opcjonalna flaga typowana w interfejsie; brak any; dane z jawnym kontraktem. | ✅ |
| 9 | `tdd-workflow` | F2 | `src/data/children-content.test.ts` | `describe\(` | tak | Testy niezmienników obszaru; blokada eksportu i brak statusu przeglądu są sprawdzane maszynowo. | ✅ |
| 10 | `test-collaboration` | F2 | `src/data/children-sources.test.ts` | `expect\(` | tak | Rejestr źródeł jako wspólny artefakt: schemat, próg, unikalność i obecność cytatu. | ✅ |
| 11 | `content-hash-cache-pattern` | F1 | `docs/CHILDREN_SOURCES.json` | `sha256` | tak | SHA-256 znormalizowanego tekstu jako klucz integralności; audyt porównuje hash i cytat. | ✅ |
| 12 | `api-design` | F1 | `scripts/research-children.mjs` | `saos` | tak | Jawne endpointy, paginacja, status HTTP i oddzielenie API URL od URL prezentacji. | ✅ |
| 13 | `error-handling` | F1 | `scripts/research-children.mjs` | `httpStatus` | tak | Błędy HTTP i puste treści są odrzucane i raportowane, nie zamieniane na rekord. | ✅ |
| 14 | `change-impact` | F2 | `scripts/fetch-corpus.mjs` | `piecza-zastepcza` | tak | Dodanie aktów przeanalizowane względem cytatów, grafu, komentarzy i liczby wzorów. | ✅ |
| 15 | `documentation` | F6 | `docs/CHILDREN.md` | `# Prawa rodzicielskie` | tak | Dokument obszaru z prawdziwymi liczbami i jawnymi ograniczeniami. | ✅ |
| 16 | `docs-governance` | F6 | `README.md` | `docs/CHILDREN.md` | tak | Nowy dokument w indeksie; linki sprawdzone przez audit:docs-links. | ✅ |
| 17 | `article-writing` | F5 | `docs/CHILDREN.md` | `To nie jest porada prawna` | tak | Krótkie zdania, jasne granice, żadnych obietnic wyniku. | ✅ |
| 18 | `healthcare-phi-compliance` | F2 | `docs/PRIVACY.md` | `art\. 9` | tak | Minimalizacja danych o zdrowiu; zakaz pól diagnozy/ICD; sejf lokalny i szyfrowany. | ✅ |
| 19 | `privacy` | F2 | `docs/PRIVACY.md` | `szyfrowan` | tak | Granice danych lokalnych, szyfrowanie sejfu i brak telemetrii. | ✅ |
| 20 | `systematic-debugging` | F4 | `scripts/lib/graph-core.mjs` | `const kept` | tak | Naprawa niedeterministycznego grafu po odwróceniu kolejności wejścia; przyczyna, nie objaw. | ✅ |
| 21 | `git-workflow` | F6 | `docs/VERIFICATION_CHILDREN.md` | `Conventional Commits` | tak | Osobna gałąź funkcji, małe commity, brak merge do master bez zgody. | ✅ |
| 22 | `conventional-commit-review` | F6 | `docs/VERIFICATION_CHILDREN.md` | `feat\(prawa` | tak | Komunikat w formacie Conventional Commits z zakresem i bez fałszywego „reviewed”. | ✅ |
| 23 | `agent-self-evaluation` | F6 | `docs/SELF_EVALUATION.md` | `Accuracy` | tak | Samoocena 5 osi; ograniczenia źródeł i brak przeglądu prawnego wskazane wprost. | ✅ |
| 24 | `growth-log` | F6 | `docs/GROWTH_LOG.md` | `Wpis 13` | tak | Wzorzec, nie dziennik: przyczyna, reguła i sygnał rozpoznawczy. | ✅ |
| 25 | `product-lens` | F0 | `docs/CHILDREN.md` | `Czego rejestr nie dowodzi` | tak | Walidacja „po co” przed rozbudową; jawny brak kompletności i brak porady prawnej. | ✅ |
| 26 | `intent-driven-development` | F0 | `docs/CHILDREN.md` | `Test blokujący` | tak | Kryteria akceptacji (cytat, język, próg źródeł, blokada eksportu) przed treścią. | ✅ |

\* „nie” = skill zastosowany jako soczewka/dyscyplina, bez zmiany wyniku względem wariantu bez niego (uczciwe oznaczenie).

## Czego audyt nie dowodzi

- Nie jest certyfikatem jakości prawnej ani przeglądem prawnika; wzory pozostają **nieprzejrzane**.
- Nie twierdzi, że użyto „wszystkich” skilli; liczy tylko te z realnym artefaktem i wzorcem.
- Wzorce są dowodem użycia mechanizmu, nie dowodem trafności merytorycznej.

## Odrzucone bez dowodu

- `deep-research` — brak firecrawl/exa; użyto publicznego API SAOS i lokalnego korpusu.
- `santa-method` — audyt źródeł to niezależne otwarcie i porównanie hasha, nie dwa przeglądy merytoryczne.
- `security-scan`, `docker-patterns`, `kubernetes-patterns` — brak realnego artefaktu w tej zmianie.
