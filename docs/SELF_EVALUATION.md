# Samoocena

Data: 2026-12-05. Ocena względem dostarczonego zakresu, nie pełnej specyfikacji.

## Scorecard

| Oś | Ocena | Dowód | Luka |
| --- | ---: | --- | --- |
| **Accuracy** | 4 | 24 akty z API Sejmu, 9685 artykułów, 135/135 testów, audyt 98/100 artykułów względem PDF, 0 halucynacji w danych | Brak zewnętrznego audytu względem ISAP; artefakty OCR; brak wersji historycznych |
| **Completeness** | 3 | Działa korpus, wyszukiwanie, czytelnia, 54 procedury, 151 wzorów (43 karne), terminy, sejf, źródła, E2E, axe | 151/4800 wzorów przy celu 200/akt, 54/80 procedur, 48/50 skilli, 42/1000 źródeł; brak orzecznictwa i RODO w korpusie |
| **Clarity** | 4 | Spójny język, disclaimer blokujący, sekcje odpowiedzi, jawne źródła i daty | Długie strony aktu, brak onboardingu „problem → przepis”, brak słownika potocznego |
| **Actionability** | 4 | Procedury z organem/terminem, wzory z polami i eksportem, kalkulator, checklisty | Wyszukiwanie wymaga języka ustawy; brak reprezentacji i auto-send (celowo) |
| **Conciseness** | 4 | Zwięzły UI, brak marketingu, 0 unslop | `search.json` 7,5 MB; dokumentacja długa, ale potrzebna |

**Overall: 3.8 / 5.**

## Co bym poprawił w pierwszej kolejności

1. **Audyt zewnętrzny 300 artykułów + wersje historyczne.** To jedyna droga, by „stan prawny na” był wiarygodny przy zdarzeniu z przeszłości. Dziś mamy tekst jednolity i metadane, nie pełną historię.
2. **Ścieżka „problem → przepis” dla 10 spraw.** Użytkownik wpisze „zalał mnie sąsiad”, nie „art. 415 KC”. Bez tego produkt jest słownikiem, nie przewodnikiem.
3. **Podział `search.json` i pomiar cold startu.** 7,5 MB to ryzyko na słabym łączu; trzeba chunków, kompresji i LCP.

## Self-check

Czy użytkownik zgodzi się z tą oceną? Tak — luki są widoczne w UI i w `docs/REPORT.md`, a nie ukryte w stopce. Jedyny spór: czy „Completeness 3” jest zbyt surowe, skoro specyfikacja była niewykonalna. Uważam, że 3 jest uczciwe: dostarczono działający rdzeń, nie pełny produkt.

---

# Sesja 3 (2026-12-05) — katalog pism i partie treści

Ocena względem zlecenia sesji: katalog z filtrami, nawigacja, strona główna, kolekcje, partie karna, rodzinno-cywilna i administracyjna/pracownicza, wyszukiwanie z powiązaniami, uczciwe liczniki „n/200”.

| Oś | Ocena | Dowód | Luka |
| --- | ---: | --- | --- |
| **Accuracy** | 4 | Każda z 47 nowych podstaw prawnych istnieje w korpusie (test `corpus-consistency`). Terminy zacytowano z treści artykułu albo oznaczono „sprawdź”, co wymusza test. Opłat nie podano. Złapano dwa własne błędy: przykład „art. 505 § 1 KPC” w audycie treści (termin sprzeciwu nie wynika z art. 505) i odsyłacz T2→T3 w modelu zagrożeń. | Trafności środka w konkretnej sprawie nie sprawdził prawnik. Termin sprzeciwu od nakazu opisano przez pouczenie, bo art. 480² KPC jest scalony z art. 480. |
| **Completeness** | 4 | Katalog `/katalog-pism` z czterema filtrami, liczbami, stanem pustym „to luka, nie atrapa” i tabelą n/200. Nawigacja ma pozycję „Katalog pism”, strona główna 6 kolekcji. Kolekcje mają „Co dalej” i „Pytania do prawnika”. Partie: karna 31 wzorów i 7 procedur, rodzinno-cywilna 16 wzorów i 7 procedur, admin/praca/ZUS 7 procedur. | Rodzinne mają 6 wzorów, a cel partii 2 to 15–20 łącznie z cywilnymi; razem jest 16, więc cel spełniony na dolnej granicy. Nie dodano etykiety „przejrzany przez prawnika”. Starszych duplikatów nie scalono. |
| **Clarity** | 4 | Jeden szablon pisma (`buildTemplate`) dla całej partii. Wyniki wyszukiwania są pogrupowane z licznikami. Każdy wzór ma organ, termin, podstawę i wersję w karcie katalogu. | Strona katalogu przy 137 kartach jest długa i nie ma paginacji. |
| **Actionability** | 4 | Każdy nowy wzór ma od 6 do 12 pól z podpowiedziami, co najmniej 4 punkty checklisty, załączniki i linki do procedury i kolekcji. Bramki uruchamia się jednym poleceniem. | Brak kanału „zgłoś błąd”. Operatora i adres zgłoszeń musi wskazać właściciel. |
| **Conciseness** | 4 | Brak kopii i wariantów dopychających liczbę. Główny chunk zmniejszony z 904 do 769 kB. | Chunk nadal przekracza 500 kB. Raporty w `docs/` częściowo się powtarzają (REPORT i CONTENT_AUDIT). |

**Overall: 4.0 / 5.**

## Najważniejsze poprawki

1. **Przegląd prawnika na około 10 reprezentatywnych wzorach** (apelacja, zażalenie na areszt, warunkowe zwolnienie, pozew o alimenty, sprzeciw od nakazu) plus etykieta przeglądu przy każdym wzorze. Bez tego oś Accuracy nie przekroczy 4.
2. **Scalenie duplikatów** (`odwolanie-decyzja` i `adm-odwolanie-od-decyzji` i podobne). Dziś katalog może pokazać dwa pisma do jednej czynności.
3. **Podział korpusu wyszukiwania i ograniczenie listy katalogu**, np. przez grupowanie po kategorii, żeby skrócić ładowanie i przewijanie.

## Self-check

Czy użytkownik zgodzi się z oceną? Raczej tak. Liczby są sprawdzalne w UI i w testach. Najbardziej sporna jest ocena Completeness 4: użytkownik chciał „200 na akt”, a ten cel osiągnięto w około 3%. Ocena 4 dotyczy zakresu sesji, nie celu programu. Cel programu jest raportowany osobno jako luka.

---

# Samoocena — sesja 4 (2026-12-05)

Skill `agent-self-evaluation`. Ocena wyniku wobec zadań 1–6 właściciela.

| Oś | Ocena | Dowód |
| --- | ---: | --- |
| Trafność | 4 | 10 terminów partii 4 testowo porównanych z treścią artykułów w korpusie; 0 kwot; KKS pominięty. Wada: przy rozdzielności majątkowej i uchyleniu uchwały właściwości sądu nie dało się ustalić z cytowanych artykułów — napisano „sprawdź w KPC”. Pierwszy wynik generatora pokrycia (KC 3/200) był błędny; wykryty i poprawiony przed raportem. |
| Kompletność | 4 | Zadania 1–6 wykonane: 11 scaleń z przekierowaniami i testem unikalności, 25 wzorów + 9 procedur, etykieta i filtr przeglądu, data korpusu + `isap:diff`, katalog grupowany + propozycja nawigacji, chunk 769 → 38,5 kB (wersja 13,5 kB wycofana po diagnozie zawieszeń E2E). Braki: pokrycie kodu niezmierzone (brak zależności), czynny żal pominięty z powodu braku KKS. |
| Jasność | 4 | Liczby przed/po w `docs/REPORT.md` §7 pochodzą z generatora; luki wymienione z przyczyną. Raport ISAP ma sekcję „Jak czytać”. Wada: dokumentacja rozrasta się w wielu plikach (REPORT, VERIFICATION, CONTENT_AUDIT powtarzają część liczb). |
| Wykonalność | 4 | Właściciel ma gotowe polecenia (`npm run isap:diff`, `npm run coverage`), konkretne warunki bety (Council #6) i propozycję nawigacji do decyzji. Brakuje gotowej listy 10–15 wzorów do przeglądu prawnika — zostawione właścicielowi. |
| Zwięzłość | 3 | Część edycji robiłem skryptami zamiany, z których kilka nie trafiło (CRLF) i wymagało ponowienia; pierwsza wersja katalogu zostawiła martwy blok JSX, usunięty przed testami. Dokumenty sesji są długie. |

**Ogółem: 3,8.**

**Najważniejsze poprawki (wg wpływu):**
1. Sprawdzić nowelizacje KSH i Ordynacji datowane po dacie stanu dla artykułów cytowanych w partii 4 — to jedyna znana droga do błędnego cytatu w nowych wzorach.
2. ~~Naprawić parser `fetch-corpus.mjs` dla KRO art. 5–40~~ — naprawione; KRO ma 184 artykuły, art. 41 nie zawiera już tekstu 5–40. Pozostało usunąć limit 400 powiązań (po decyzji o odświeżeniu korpusu).
3. Dodać `@vitest/coverage-v8` (za zgodą) i zmierzyć pokrycie.

**Czy właściciel zgodziłby się z oceną?** Prawdopodobnie obniżyłby „Kompletność”, bo partia ma 25 wzorów zamiast górnej granicy 30 — to świadomy wybór Council #5, opisany w `docs/COUNCIL.md`.

# Samoocena — sesja 5 (2026-12-05)

Skill `agent-self-evaluation`.

| Oś | Ocena | Dowód |
| --- | ---: | --- |
| Accuracy | 3 | Cytaty dosłowne testowane; poprawność celu i typu sprawdzona tylko próbkami przeze mnie, po ostatnich regułach bez nowej. |
| Completeness | 4 | Graf, testy, panel, diagram, rady i skille są. Brak: zielonego równoległego E2E i sprawdzenia natury dziur w numeracji. |
| Clarity | 4 | GRAPH.md ma liczby, luki i „nieustalona”. Plik JSON jest duży. |
| Actionability | 4 | `npm run graph`; warunki bety w Council #8. |
| Conciseness | 3 | Diagnoza E2E zajęła kilka rund A/B bez ustalenia przyczyny. |

**Ogółem: 3,6.** Poprawki: (1) losowa próbka warstwowana względem PDF, (2) ustalić przyczynę zawieszeń E2E, (3) sprawdzić dziury w numeracji.

## Samokontrola skill-comply (sesja 5)

Równoważna samokontrola, nie pełny pomiar `skill-comply` (ten uruchamia osobne sesje). Każdy skill wywołany narzędziem Skill; dowody sprawdza `npm run audit:skills`. Uchybienie: audytu skilli nie uruchamiałem po każdej fazie, dopiero na końcu. Walidatora palet z `dataviz` nie uruchomiłem (macierz ma jedną barwę, bez kategorii).

| Skill | Kiedy | Co zmienił | Dowód |
| --- | --- | --- | --- |
| graphify | analiza grafu | klastry i god nodes z gotowej ekstrakcji, bez LLM | `docs/graphify/GRAPH_REPORT.md` |
| council | start i koniec | zakres i typowanie z fraz (#7); dopisek „eksperymentalna”, no-go bety (#8) | `docs/COUNCIL.md` |
| search-first | przed parserem | własny parser po przeszukaniu repo i npm | `docs/ADR/0005-graf-powiazan.md` |
| regex-vs-llm-structured-text | projekt parsera | sam regex i raport nierozstrzygniętych | `scripts/lib/graph-core.mjs` |
| architecture-decision-records | przed i po wdrożeniu | ADR-0005 z modelem grafu | `docs/ADR/0005-graf-powiazan.md` |
| change-impact | przed i po zmianie | lista wpływu i zgodność z diffem | `docs/ADR/0005-graf-powiazan.md` |
| context-and-decisions | model | słownik pojęć w ADR | `docs/ADR/0005-graf-powiazan.md` |
| iterative-retrieval | analiza nierozstrzygniętych | mapowanie sufiksów ze spacją, 168 → 13 | `docs/ADR/0005-graf-powiazan.md` |
| coding-standards | implementacja | czyste funkcje parsera | `docs/ADR/0005-graf-powiazan.md` |
| typescript-patterns | widok | typy danych panelu, Object.hasOwn | `src/lib/types.ts` |
| tdd-workflow | parser i panel | testy niezmienników grafu | `scripts/graph.test.mjs` |
| content-hash-cache-pattern | generator | klucz z danych i treści parsera | `scripts/lib/graph-core.mjs` |
| html-diagram | wizualizacja | samodzielny diagram hierarchii | `scripts/lib/graph-diagram.mjs` |
| dataviz | macierz | jedna barwa i liczby w komórkach | `docs/graph/hierarchy.html` |
| react-performance | panel | dane pobierane po rozwinięciu, 8 pozycji na start | `src/components/RelatedActs.tsx` |
| frontend-patterns | panel | komponent listy i stany wczytywania/błędu | `src/components/RelatedActs.tsx` |
| accessibility | panel | details z klawiatury, axe | `e2e/related.spec.ts` |
| e2e-testing | panel | 4 testy, trzy szerokości | `e2e/related.spec.ts` |
| browser-qa | przeglądarka | kontrola konsoli i szerokości, wynik w weryfikacji | `docs/VERIFICATION.md` |
| built-in-browser | przeglądarka | 360/768/1440 bez akceptacji zastrzeżenia | `docs/VERIFICATION.md` |
| security-review | przed bramkami | usunięty HTML z CDN, T15 | `docs/THREAT_MODEL.md` |
| unslop-anything | przed bramkami | review panelu i diagramu | `docs/UNSLOP.md` |
| verification-loop | bramki | raport bramek i niestabilności E2E | `docs/VERIFICATION.md` |
| docs-governance | dokumentacja | indeks ADR i linki | `docs/ADR/README.md` |
| documentation | dokumentacja | README i REPORT §9 | `docs/REPORT.md` |
| agent-self-evaluation | koniec | ocena 3,6 | `docs/SELF_EVALUATION.md` |
| growth-log | koniec | wpisy 11–12 | `docs/GROWTH_LOG.md` |
| skill-comply | koniec | ta tabela (samokontrola zamiast pełnego przebiegu) | `docs/SELF_EVALUATION.md` |

