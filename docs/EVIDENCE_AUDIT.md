# Audyt dowodów ePapug

Wygenerowano: 2026-12-07. **Status: PASS.** To audyt kompletności danych, nie przegląd prawny. Status przeglądu prawnego pozostaje **0/577**.

## Podsumowanie

| Miara | Wartość |
| --- | ---: |
| Wzory | 577 |
| Cytacje prawne | 1560 |
| Wzory z co najmniej jednym case anchor | 15 |
| Unikalne case anchors użyte w wzorach | 15 |
| Wzory wysokiego ryzyka | 201 |
| Wysokie ryzyko z anchorem | 12 |
| Wysokie ryzyko bez anchora | 189 |
| Błędy audytu | 0 |

## Wzory z kontekstem orzeczniczym

| ID | Kategoria | Ryzyko | Anchory |
| --- | --- | --- | ---: |
| `karne-dozor-elektroniczny` | Karne | high | 2 |
| `karne-warunkowe-zwolnienie` | Karne | high | 2 |
| `adm-skarga-na-bezczynnosc` | Administracja | high | 1 |
| `cyw-pozew-zachowek` | Cywilne | high | 1 |
| `etpc-szkic-skargi` | Prawa człowieka | high | 1 |
| `etpc-wniosek-o-sluszne-zadoscuczynienie` | Prawa człowieka | elevated | 1 |
| `etpc-wniosek-srodek-tymczasowy` | Prawa człowieka | high | 1 |
| `karne9-kkw-skarga-opieka-zdrowotna` | Karne | high | 1 |
| `karne9-kkw-skarga-traktowanie` | Karne | high | 1 |
| `karne9-kkw-skarga-warunki-bytowe` | Karne | elevated | 1 |
| `kons-reklamacja-7a` | Konsument | elevated | 1 |
| `pod-odwolanie-220` | Podatki | high | 1 |
| `praca5-pozew-przywrocenie-do-pracy` | Praca | high | 1 |
| `rod-zmiana-alimentow` | Rodzinne | high | 1 |
| `rodo-skarga-77` | RODO | high | 1 |

## Wysokie ryzyko bez publicznego rozstrzygnięcia

| Kategoria | Wzory wysokiego ryzyka |
| --- | ---: |
| Karne | 65 |
| Rodzinne | 46 |
| Cywilne | 28 |
| Administracja | 13 |
| Praca | 13 |
|  | 12 |
| Podatki | 10 |
| Gospodarcze | 8 |
| Prawa człowieka | 5 |
| RODO | 1 |

To nie jest lista „przegranych”. Oznacza brak opisanego publicznie rozstrzygnięcia, nie brak orzecznictwa.

## Błędy

| Błąd |
| --- |
| — |

## Co sprawdza audyt

1. Każda cytacja z `actSlug` wskazuje akt i artykuł obecny w `public/corpus/acts/*.json`.
2. Cytacje z `actSlug: ''` (ETPC, RODO) mają HTTPS w `sourceUrl`.
3. Każdy case anchor ma HTTPS, datę ISO, sygnaturę, wynik, „co pokazuje” i „czego nie dowodzi”.
4. Host case anchora jest na liście oficjalnych źródeł.
5. Wzór wysokiego ryzyka bez anchora jest policzony jawnie, nie ukryty.

## Czego audyt nie sprawdza

- Nie ocenia, czy wzór jest poprawny prawnie.
- Nie sprawdza, czy orzeczenie nadal obowiązuje.
- Nie sprawdza dostępności URL (to wymaga sieci).
- Nie zmienia statusu przeglądu prawnego.
