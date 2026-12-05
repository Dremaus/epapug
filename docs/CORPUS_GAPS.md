# Dziury w numeracji korpusu — audyt PDF

Data: 2026-12-05. Źródło: `docs/GRAPH.json` + pliki PDF w `.tmp/pdf`.

## Metoda

Dla każdej dziury sprawdzono, czy numer artykułu występuje w źródłowym PDF jako nagłówek `Art. N.`. To rozstrzyga, czy brak w korpusie wynika z uchylenia (PDF go nie ma), czy z błędu parsera (PDF go ma).

| Akt | Zakres | W PDF jest | Brak w PDF | Wniosek |
| --- | --- | --- | --- | --- |
| kp | 266–280 | — | 266, 267, 268, 269, 270, 271, 272, 273, 274, 275, 276, 277, 278, 279, 280 | brak w PDF — prawdopodobnie uchylone lub pominięte w tekście jednolitym |
| kpa | 164–179 | — | 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179 | brak w PDF — prawdopodobnie uchylone lub pominięte w tekście jednolitym |
| kpa | 190–216 | — | 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216 | brak w PDF — prawdopodobnie uchylone lub pominięte w tekście jednolitym |
| kpc | 694–715 | — | 694, 695, 696, 697, 698, 699, 700, 701, 702, 703, 704, 705, 706, 707, 708, 709, 710, 711, 712, 713, 714, 715 | brak w PDF — prawdopodobnie uchylone lub pominięte w tekście jednolitym |
| kpk | 468–484 | — | 468, 469, 470, 471, 472, 473, 474, 475, 476, 477, 478, 479, 480, 481, 482, 483, 484 | brak w PDF — prawdopodobnie uchylone lub pominięte w tekście jednolitym |
| ksh | 596–609 | — | 596, 597, 598, 599, 600, 601, 602, 603, 604, 605, 606, 607, 608, 609 | brak w PDF — prawdopodobnie uchylone lub pominięte w tekście jednolitym |
| ordynacja-podatkowa | 307–323 | — | 307, 308, 309, 310, 311, 312, 313, 314, 315, 316, 317, 318, 319, 320, 321, 322, 323 | brak w PDF — prawdopodobnie uchylone lub pominięte w tekście jednolitym |
| prawo-o-ruchu-drogowym | 87–99 | — | 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99 | brak w PDF — prawdopodobnie uchylone lub pominięte w tekście jednolitym |
| prawo-o-ruchu-drogowym | 101–113 | — | 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113 | brak w PDF — prawdopodobnie uchylone lub pominięte w tekście jednolitym |

## Uwagi

- Brak numeru w PDF nie dowodzi uchylenia — może oznaczać, że tekst jednolity pomija artykuł bez placeholderu. Wymaga porównania z ISAP.
- Jeśli numer jest w PDF, a nie ma go w korpusie, to błąd parsera i trzeba go naprawić przed publikacją.
- Audyt nie sprawdza treści artykułów ani zgodności z aktualnym tekstem ISAP.
