# Samoocena

Data: 2026-12-05. Ocena względem dostarczonego zakresu, nie pełnej specyfikacji.

## Scorecard

| Oś | Ocena | Dowód | Luka |
| --- | ---: | --- | --- |
| **Accuracy** | 4 | 20 aktów z API Sejmu, 7907 artykułów, 71/71 testów, audyt 98/100 artykułów względem PDF, 0 halucynacji w danych | Brak zewnętrznego audytu względem ISAP; artefakty OCR; brak wersji historycznych |
| **Completeness** | 3 | Działa korpus, wyszukiwanie, czytelnia, 45 procedur, 137 wzorów (43 karne), terminy, sejf, źródła, E2E, axe | 137/4000 wzorów przy celu 200/akt, 45/80 procedur, 8/50 skilli, 42/1000 źródeł; brak orzecznictwa i RODO w korpusie |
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
2. Naprawić parser `fetch-corpus.mjs` dla KRO art. 5–40 i usunąć limit 400 powiązań (po decyzji o odświeżeniu korpusu).
3. Dodać `@vitest/coverage-v8` (za zgodą) i zmierzyć pokrycie.

**Czy właściciel zgodziłby się z oceną?** Prawdopodobnie obniżyłby „Kompletność”, bo partia ma 25 wzorów zamiast górnej granicy 30 — to świadomy wybór Council #5, opisany w `docs/COUNCIL.md`.
