# Samoocena

Data: 2026-12-05. Ocena względem dostarczonego zakresu, nie pełnej specyfikacji.

## Scorecard

| Oś | Ocena | Dowód | Luka |
| --- | ---: | --- | --- |
| **Accuracy** | 4 | 20 aktów z API Sejmu, 7907 artykułów, 36/36 testów, audyt 98/100 artykułów względem PDF, 0 halucynacji w danych | Brak zewnętrznego audytu względem ISAP; artefakty OCR; brak wersji historycznych |
| **Completeness** | 3 | Działa korpus, wyszukiwanie, czytelnia, 24 procedury, 90 wzorów (12 karnych), terminy, sejf, źródła, E2E, axe | 90/4000 wzorów przy celu 200/akt, 24/80 procedur, 8/50 skilli, 42/1000 źródeł; brak orzecznictwa i RODO w korpusie |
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
