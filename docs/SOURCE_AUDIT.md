# Audyt źródeł (10%)

Data: 2026-12-05.

## Metoda

Z 25 źródeł wybrano co dziesiąte (3 pozycji). Dla każdego ponownie otwarto URL, sprawdzono status HTTP i czy pierwsze 7 słów cytatu występuje w odpowiedzi. To test „czy link żyje i czy cytat pochodzi z otwartej strony”, nie pełny audyt merytoryczny.

## Wynik

- Sprawdzono: **3**.
- Zaliczone: **3**.
- Odrzucone: **0**.

| ID | HTTP | Cytat w treści | Wynik |
| --- | ---: | --- | --- |
| act-konstytucja | 200 | tak | OK |
| act-ordynacja-podatkowa | 200 | tak | OK |
| kpa-lexlege-269 | 200 | tak | OK |

## Uwagi

- Dla rekordów API cytat jest w JSON; dla stron HTML — w tekście. Metoda normalizuje treść, więc może nie znaleźć cytatu w PDF-ach.
- Audyt nie weryfikuje, czy źródło jest aktualne ani czy autor się zgadza.
- Pełny audyt 10% z 1000 źródeł nie został wykonany, bo rejestr nie ma 1000 źródeł.
- Źródła oznaczone jako `rejected` pozostają w rejestrze z powodem odrzucenia i nie są używane w regułach.
