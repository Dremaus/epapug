# Raport różnic korpus ↔ ISAP

Wygenerowano: 2026-12-05T15:03:00.180Z (tryb: online). Korpus z: 2026-12-05T11:50:19.329Z.

> Plik generowany przez `npm run isap:diff`. Nie edytuj ręcznie. **Korpus nie został zmieniony** — to raport do decyzji człowieka.

Sprawdzono 20 z 20 aktów; błędy: 0. Nowszy tekst jednolity: 0. Nowe nowelizacje: 0. Nowelizacje późniejsze niż data stanu tekstu w korpusie: 17.

| Akt | Tekst w korpusie | Stan prawny | Tekst w ISAP | Nowszy tekst | Nowe nowelizacje | Nowelizacje po dacie stanu |
| --- | --- | --- | --- | --- | ---: | ---: |
| Konstytucja RP | Dz.U. 1997 nr 78 poz. 483 | 1997-10-17 | — | nie | n/d (lista w korpusie obcięta) | 2 |
| Kodeks cywilny | Dz.U. 2026 poz. 795 | 2026-05-19 | DU/2026/795 | nie | 0 | 1 |
| Kodeks postępowania cywilnego | Dz.U. 2026 poz. 468 | 2026-03-25 | DU/2026/468 | nie | n/d (lista w korpusie obcięta) | 7 |
| Kodeks karny | Dz.U. 2026 poz. 1342 | 2026-09-27 | DU/2026/1342 | nie | 0 | 1 |
| Kodeks postępowania karnego | Dz.U. 2026 poz. 490 | 2026-03-16 | DU/2026/490 | nie | n/d (lista w korpusie obcięta) | 7 |
| Kodeks karny wykonawczy | Dz.U. 2026 poz. 1307 | 2026-09-02 | DU/2026/1307 | nie | 0 | 1 |
| Kodeks pracy | Dz.U. 2026 poz. 1245 | 2026-08-27 | DU/2026/1245 | nie | n/d (lista w korpusie obcięta) | 1 |
| Kodeks postępowania administracyjnego | Dz.U. 2025 poz. 1691 | 2025-11-03 | DU/2025/1691 | nie | 0 | 0 |
| Kodeks spółek handlowych | Dz.U. 2024 poz. 18 | 2023-12-05 | DU/2024/18 | nie | 0 | 5 |
| Kodeks rodzinny i opiekuńczy | Dz.U. 2026 poz. 236 | 2026-02-19 | DU/2026/236 | nie | 0 | 0 |
| Ordynacja podatkowa | Dz.U. 2026 poz. 622 | 2026-04-21 | DU/2026/622 | nie | n/d (lista w korpusie obcięta) | 10 |
| Kodeks wykroczeń | Dz.U. 2026 poz. 1372 | 2026-09-23 | DU/2026/1372 | nie | 0 | 0 |
| Kodeks postępowania w sprawach o wykroczenia | Dz.U. 2026 poz. 1336 | 2026-09-27 | DU/2026/1336 | nie | 0 | 1 |
| Prawo o ruchu drogowym | Dz.U. 2024 poz. 1251 | 2024-06-20 | DU/2024/1251 | nie | n/d (lista w korpusie obcięta) | 11 |
| Ustawa o prawach konsumenta | Dz.U. 2026 poz. 1244 | 2026-09-02 | DU/2026/1244 | nie | 0 | 1 |
| Ustawa o ochronie danych osobowych | Dz.U. 2019 poz. 1781 | 2019-08-29 | DU/2019/1781 | nie | 0 | 3 |
| Prawo przedsiębiorców | Dz.U. 2026 poz. 1484 | 2026-10-28 | DU/2026/1484 | nie | 0 | 1 |
| Ustawa o dostępie do informacji publicznej | Dz.U. 2022 poz. 902 | 2022-03-11 | DU/2022/902 | nie | 0 | 1 |
| Prawo o postępowaniu przed sądami administracyjnymi | Dz.U. 2026 poz. 143 | 2026-01-15 | DU/2026/143 | nie | 0 | 3 |
| Ustawa o systemie ubezpieczeń społecznych | Dz.U. 2026 poz. 1474 | 2026-10-04 | DU/2026/1474 | nie | n/d (lista w korpusie obcięta) | 4 |

## Jak czytać

- **Nowszy tekst jednolity** — ISAP ma obwieszczenie nowsze niż to, z którego zbudowano korpus. Cytaty mogą być nieaktualne.
- **n/d (lista obcięta)** — korpus przechowuje najwyżej 400 powiązań aktu, więc „nowych” nowelizacji nie da się wyznaczyć różnicą zbiorów; miarodajna jest kolumna „po dacie stanu”.
- **Nowelizacje po dacie stanu** — akty zmieniające z datą późniejszą niż data stanu prawnego tekstu jednolitego. Tekst w korpusie może ich nie zawierać, nawet jeśli nie ma nowszego obwieszczenia.
- Data przy nowelizacji pochodzi z metadanych ISAP (pole `date`); znaczenie daty (ogłoszenie czy wejście w życie) sprawdź w ISAP.
- Decyzja o aktualizacji: `npm run corpus`, potem `npm test` i przegląd cytatów wzorów (testy terminów w `src/data/session4.test.ts`).
