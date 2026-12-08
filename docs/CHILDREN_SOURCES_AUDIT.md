# Audyt rejestru źródeł — dzieci i niepełnosprawność

Data: 2026-12-07.

## Metoda

Rejestr: **1200** źródeł. Próba losowa, powtarzalna: **120** (10%, min. 20). Dla każdego źródła ponownie otwarto `apiUrl`, sprawdzono HTTP, SHA-256 znormalizowanego tekstu i obecność cytatu. Cytat zredagowany (`[osoba]`, `[dziecko]`, `[adres]`) jest porównywany z dowolnym fragmentem w miejscu znacznika; SHA-256 dokumentu źródłowego pozostaje bez zmian, a `quoteSha256` opisuje wersję zredagowaną.

## Wynik

- Rekordów w rejestrze: **1200** (próg: 1000).
- Sprawdzono: **120**.
- Zgodne: **120**.
- Niezgodne: **0**.
- Rekordy zredagowane: **1**.
- **Status: PASS**.

Wszystkie sprawdzone źródła przeszły kontrolę.

## Ograniczenia

- Próba 10% nie jest audytem pełnym.
- Hash zależy od dokładnej treści API w dniu audytu; zmiana tekstu w SAOS może dać niezgodność.
- Audyt nie sprawdza prawomocności, aktualności ani trafności prawnej orzeczenia.
- To nie jest przegląd prawny.
