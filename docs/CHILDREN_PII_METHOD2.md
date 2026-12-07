# Druga metoda skanu — rejestr SAOS

Data: 2026-12-07. Przeskanowano **1200** cytatów.

## Wyniki metod

| Metoda | Trafienia | Rekordy | Poza allowlistą |
| --- | ---: | ---: | ---: |
| Pełne „Imię Nazwisko” | 18 | 9 | 0 |
| Inicjały z nazwiskiem | 21 | 21 | — |
| ul. / zam. / kod pocztowy | 0 | 0 | 0 |

Inicjały z nazwiskiem są pseudonimizacją, nie pełnym imieniem i nazwiskiem; nie są redagowane jak klasa b. Pełne nazwiska poza allowlistą: **0**, adresy poza allowlistą: **0**.




## Losowa próba 100 cytatów

Próba deterministyczna: 100 rekordów posortowanych po SHA-256 identyfikatora. Sprawdzono pełne nazwiska, inicjały, `ul.`, `zam.` i kody pocztowe.

- Rekordy z co najmniej jednym wzorcem: **4**.
- Trafienia według typu: imię_i_nazwisko=1, inicjały_z_nazwiskiem=3, adres=0.
- Nowe pełne nazwiska lub adresy poza allowlistą w próbie: **0**.

## Ograniczenia

- Lista imion jest niepełna.
- Inicjały nie pozwalają odróżnić osoby prywatnej od urzędnika.
- Próba 100 nie jest audytem pełnym.
- Raport nie zawiera dopasowanych wartości.
