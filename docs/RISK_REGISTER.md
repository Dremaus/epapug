# Rejestr ryzyk przed decyzją o PR

Data: 2026-12-07. Dokument dla właściciela; nie jest poradą prawną.

| # | Ryzyko | Wpływ | Status / mitygacja |
|---|---|---|---|
| R1 | **0/563 wzorów po przeglądzie prawnika na `master`; 0/577 na gałęzi v2** | wysoki | jawne w UI, testy i pakiet `docs/LEGAL_REVIEW_CHILDREN.md`; nie zdejmować statusu bez recenzenta |
| R2 | Dane osobowe w historii PR #7 | wysoki | nowa gałąź `feat/prawa-rodzicielskie-v2` z redakcją; stare SHA do zgłoszenia GitHub Support |
| R3 | Brak operatora, regulaminu i polityki prywatności produkcji | wysoki | placeholdery w UI i `docs/PUBLIC_LEGAL_GAPS.md`; blokada publikacji produkcyjnej |
| R4 | Blokada eksportu trzech wzorów jest tylko kliencka | średni | jawnie opisana; nie jest kontrolą bezpieczeństwa |
| R5 | 14 alertów CodeQL na `master` | średni | draft PR #9 naprawia je i dodaje regresje `html-text`; 0 otwartych na gałęzi, do zamknięcia po merge |
| R6 | Dependabot #5 czerwone CI (TS 7, Vite 8, jsdom 31) | średni | **nie merge**; podzielić i migrować osobno |
| R7 | Rejestr 1 200 źródeł to tylko orzecznictwo SAOS | średni | jawnie opisane; brak raportów, nauki, NGO i traktatów |
| R8 | Brak kanału zgłaszania błędów treści | niski | do uzupełnienia przed produkcją |

## Bramka decyzyjna

- **Demo / przegląd:** można przeglądać drafty #8, #9, #10.
- **Produkcja:** nie przed R1, R3 i R8.
- **Merge do `master`:** tylko za pisemną zgodą właściciela; dziś brak zgody.

## Kolejność merge Dependabota (plan, nie zgoda)

1. **#12** — `jsdom` 31.
2. **#11** — `@testing-library/jest-dom` 8.
3. **#13** — Vite 8 + `@vitejs/plugin-react` 6.
4. **#14** — TypeScript 7 + minimalna poprawka `BufferSource`.

Po każdym merge: rebase następnego PR i pełne CI. Żaden merge bez pisemnej zgody właściciela. Status przeglądu prawnego pozostaje **0/577** na v2 i **0/563** na master — bez mocniejszych twierdzeń.
