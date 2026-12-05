# Audyt ekstrakcji cytatów

Data: 2026-12-05.

## Metoda

Dla każdego z 20 aktów wybrano 5 artykułów (pierwszy, 25%, 50%, 75%, ostatni). Sprawdzono, czy pierwsze 120 znaków artykułu (po normalizacji: bez diakrytyków, interpunkcji i spacji) występuje w tekście PDF, z którego artykuł powstał. Jeśli nie, powtórzono dla 60 znaków.

**To nie jest audyt zgodności z ISAP.** PDF-y pochodzą z ISAP i są tym samym źródłem, z którego powstał korpus. Audyt sprawdza, czy parser nie dopisał treści, której w PDF nie ma.

## Wynik

- Sprawdzono: **100** artykułów (5 na akt).
- Znaleziono w PDF: **98** (98%).
- Nie znaleziono: **2**.

### Artykuły nieznalezione

| Akt | Artykuł | Powód | Fragment |
| --- | --- | --- | --- |
| kkw | 43 zc | tekst krótszy niż 30 znaków po normalizacji |  |
| kp | 305 | tekst krótszy niż 30 znaków po normalizacji |  |

## Ograniczenia

- Próba 100 artykułów z 7907 to ok. 1,3%. Nie jest to pełny audyt.
- Normalizacja usuwa spacje, więc nie wykrywa błędów polegających wyłącznie na sklejeniu wyrazów.
- PDF może mieć artefakty OCR, które trafiły do korpusu. Audyt tego nie naprawia.
- Brak porównania z aktualnym tekstem ISAP w HTML (API udostępnia HTML tylko dla tekstów pierwotnych).
- Audyt nie zastępuje przeglądu prawnego.
