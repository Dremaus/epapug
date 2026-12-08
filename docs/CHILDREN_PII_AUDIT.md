# Audyt danych osobowych — rejestr SAOS

Data: 2026-12-07. Zakres: **1200** rekordów w `docs/CHILDREN_SOURCES.json` i wygenerowana tabela `docs/CHILDREN_SOURCES.md`.

**Status: PASS** · trafienia poza allowlistą: **0** · wpisy allowlisty: **18** · dopasowania w allowliście: **36** · rekordy zredagowane: **1**.

## Metoda

Skanowane pola: `id`, `type`, `publisher`, `caseNumber`, `documentDate`, `accessedAt`, `url`, `apiUrl`, `quote`, `note`, `termLabel`. Wykrywane typy:

- `pesel` — 11 cyfr z poprawną sumą kontrolną i poprawną datą urodzenia,
- `imię_i_nazwisko` — dwa tokeny z imieniem z listy najczęstszych imion, z pominięciem nazw instytucji i wzmianek o sędzim/przewodniczącym,
- `adres` — kod pocztowy `NN-NNN` z miastem lub ulica/aleja/plac z numerem,
- `telefon` — numer z prefiksem `+48`/`0048` albo po słowie `tel.`/`telefon`/`fax`/`kom.`,
- `rachunek_bankowy` — IBAN `PL` lub 26-cyfrowy NRB.

Trafienia klasy a (sędzia, ławnik lub protokolant w roli urzędowej) są w allowliście `docs/CHILDREN_PII_ALLOWLIST.json` jako SHA-256 dopasowania i uzasadnienie — bez treści. Trafienia klasy b są redagowane znacznikami `[osoba]`, `[dziecko]` lub `[adres]`; rekord dostaje `redacted: true`, `redactedTypes` i `quoteSha256` wersji zredagowanej.

Raport celowo **nie zawiera dopasowanych wartości** — tylko indeks, identyfikator, pole i typ. Dzięki temu można go bezpiecznie pokazać w publicznym repo.

## Klasy i decyzje

| # | ID | Klasa | Decyzja |
| ---: | --- | --- | --- |
| 88 | saos-541994 | a | allowlista: sędzia lub protokolant w roli urzędowej — weryfikacja ręczna |
| 775 | saos-485685 | a | allowlista: sędzia lub protokolant w roli urzędowej — weryfikacja ręczna |
| 776 | saos-474700 | a | allowlista: sędzia lub protokolant w roli urzędowej — weryfikacja ręczna |
| 777 | saos-478532 | a | allowlista: sędzia lub protokolant w roli urzędowej — weryfikacja ręczna |
| 783 | saos-452633 | a | allowlista: sędzia lub protokolant w roli urzędowej — weryfikacja ręczna |
| 786 | saos-443738 | a | allowlista: sędzia lub protokolant w roli urzędowej — weryfikacja ręczna |
| 790 | saos-426314 | a | allowlista: sędzia lub protokolant w roli urzędowej — weryfikacja ręczna |
| 805 | saos-280839 | a | allowlista: sędzia lub protokolant w roli urzędowej — weryfikacja ręczna |
| 806 | saos-294289 | a | allowlista: sędzia lub protokolant w roli urzędowej — weryfikacja ręczna |
| 794 | saos-357629 | b | redakcja: imię_i_nazwisko |

## Trafienia poza allowlistą (JSON)

| Typ | Liczba |
| --- | ---: |
| pesel | 0 |
| imię_i_nazwisko | 0 |
| adres | 0 |
| telefon | 0 |
| rachunek_bankowy | 0 |

Brak trafień poza allowlistą.

## Trafienia poza allowlistą (Markdown)

| Typ | Liczba |
| --- | ---: |
| pesel | 0 |
| imię_i_nazwisko | 0 |
| adres | 0 |
| telefon | 0 |
| rachunek_bankowy | 0 |

Brak trafień poza allowlistą.

## Ograniczenia

- Lista imion jest niepełna; egzotyczne imiona mogą nie zostać wykryte.
- Allowlista jest ręcznie zweryfikowana; nie jest automatyczną klasyfikacją ról.
- Skan nie obejmuje adresów e-mail, NIP, REGON ani danych w innych plikach repo.
