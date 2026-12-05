# Otwarte komentarze (Apache-2.0)

Data: 2026-12-05.

## Źródło i licencja

- Projekt: [Open Commentary](https://open-commentary.com/pl)
- Autor: **Vojtěch Říha**
- Licencja: **Apache-2.0** ([tekst licencji](https://www.apache.org/licenses/LICENSE-2.0))
- Repozytoria: GitHub `LexaurinTheDog/Komentar-PL-*`
- Zmiany w ePapug: Usunięto dosłowne brzmienie przepisu; zachowano komentarz, znormalizowano formatowanie.

Komentarz jest opracowaniem adwokata z użyciem narzędzi AI, na podstawie urzędowego tekstu jednolitego, bez recenzji naukowej. To źródło wtórne. Nie zastępuje lektury przepisu, orzecznictwa ani porady prawnika.

## Pokrycie

- Akty: **24**
- Artykuły w korpusie: **9685**
- Artykuły z komentarzem: **9656** (99,7%)
- Braki: **29**

| Akt | Artykuły | Z komentarzem | Braki | Pokrycie |
| --- | ---: | ---: | ---: | ---: |
| Konstytucja RP | 243 | 243 | 0 | 100,0% |
| Kodeks cywilny | 1080 | 1080 | 0 | 100,0% |
| Kodeks postępowania cywilnego | 1169 | 1169 | 0 | 100,0% |
| Kodeks karny | 461 | 458 | 3 | 99,3% |
| Kodeks postępowania karnego | 953 | 953 | 0 | 100,0% |
| Kodeks karny wykonawczy | 433 | 432 | 1 | 99,8% |
| Kodeks pracy | 276 | 276 | 0 | 100,0% |
| Kodeks postępowania administracyjnego | 300 | 300 | 0 | 100,0% |
| Kodeks spółek handlowych | 619 | 619 | 0 | 100,0% |
| Kodeks rodzinny i opiekuńczy | 184 | 184 | 0 | 100,0% |
| Ordynacja podatkowa | 721 | 721 | 0 | 100,0% |
| Kodeks wykroczeń | 205 | 202 | 3 | 98,5% |
| Kodeks postępowania w sprawach o wykroczenia | 133 | 133 | 0 | 100,0% |
| Prawo o ruchu drogowym | 310 | 310 | 0 | 100,0% |
| Ustawa o prawach konsumenta | 73 | 73 | 0 | 100,0% |
| Ustawa o ochronie danych osobowych | 112 | 112 | 0 | 100,0% |
| Prawo przedsiębiorców | 81 | 81 | 0 | 100,0% |
| Ustawa o dostępie do informacji publicznej | 32 | 32 | 0 | 100,0% |
| Prawo o postępowaniu przed sądami administracyjnymi | 343 | 343 | 0 | 100,0% |
| Ustawa o systemie ubezpieczeń społecznych | 215 | 213 | 2 | 99,1% |
| Kodeks karny skarbowy | 263 | 263 | 0 | 100,0% |
| Kodeks morski | 386 | 386 | 0 | 100,0% |
| Kodeks wyborczy | 595 | 583 | 12 | 98,0% |
| Prawo lotnicze | 498 | 490 | 8 | 98,4% |

## Zasada mapowania

Mapujemy tylko artykuły istniejące w korpusie. Nagłówki z indeksem górnym (np. `Art. 22¹`) są pomijane, bo korpus nie ma ich jako osobnych rekordów, a normalizacja `22¹ → 221` kolidowałaby z art. 221. Dzięki temu nie tworzymy fałszywych przypisań.

Usuwamy akapity-przypisy („Odnośnik w tekście jednolitym…”, „Przypis…”). Jeśli po ich usunięciu nie zostaje komentarz, artykuł nie jest liczony. Dlatego pokrycie jest niższe niż liczba nagłówków w repozytoriach: wolimy jawną lukę niż przypis podany jako komentarz.

## Pliki

- `public/open-commentary/index.json` — metadane i pokrycie,
- `public/open-commentary/{slug}.json` — komentarze per artykuł,
- `scripts/fetch-open-commentary.mjs` — pobieranie i parser,
- `src/components/ArticleCommentary.tsx` — panel przy artykule,
- `docs/OPEN_COMMENTARY_AUDIT.md` — audyt techniczny warstwy (nagłówki, przypisy, duplikaty).
