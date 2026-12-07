# Strona publiczna — braki prawne i placeholdery

Data: 2026-12-07. Zakres: `https://epapug.dremauslab.pl` (master). To nie jest porada prawna.

## Co działa dziś

- **Zastrzeżenie startowe** blokuje aplikację do zaznaczenia zgody; jest wersja tekstu i hash.
- **/o-aplikacji** opisuje granice, brak relacji klient–prawnik, brak auto-send i 112.
- **/prywatnosc** opisuje dane lokalne, szyfrowanie sejfu, brak analityki i prawa użytkownika.
- **/regulamin** jest szkieletem z zastrzeżeniem, że wymaga weryfikacji prawnej.
- W stopce są linki do granic, prywatności, regulaminu i źródeł.

## Braki przed publikacją produkcyjną

1. **Operator** — nazwa, adres, e-mail, telefon, dane rejestrowe. Dziś wszędzie placeholder „do uzupełnienia”.
2. **Administrator danych** — imię/nazwa, adres, kontakt, podstawy prawne, okresy retencji, tryb praw RODO.
3. **Regulamin** — odpowiedzialność, reklamacje, rozstrzyganie sporów, prawo właściwe.
4. **Status przeglądu prawnego** — na stronie głównej brakowało jednego, wyraźnego zdania „0 z 563 wzorów po przeglądzie prawnika”. Dodano komponent `LegalStatusNotice`.
5. **Data i zakres korpusu** — jest data synchronizacji, ale brak jawnego „to nie jest pełny zbiór prawa” w nagłówku; jest w /o-aplikacji.
6. **Kontakt w sprawie błędów treści** — brak kanału zgłaszania błędów prawnych.
7. **Informacja o braku OCR i historii wersji** — jest w dokumentacji, nie na stronie.

## Placeholdery do uzupełnienia przez właściciela

```text
Operator: [nazwa]
Adres: [ulica, kod, miejscowość]
E-mail: [adres]
Telefon: [numer]
Dane rejestrowe: [NIP/REGON/KRS — jeśli dotyczy]
Administrator danych: [nazwa i adres]
Kontakt RODO: [adres e-mail]
```

Nie wpisujemy fikcyjnych danych. Do czasu uzupełnienia strona pozostaje demonstratorem, nie usługą produkcyjną.

## Propozycja w tym PR

- `LegalStatusNotice` na stronie głównej: liczba wzorów po przeglądzie, placeholder operatora, linki do granic/prywatności/regulaminu.
- Test komponentu.
- Ten dokument jako lista braków dla właściciela.

Bez merge i bez wdrożenia.
