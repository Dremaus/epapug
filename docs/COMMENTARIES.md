# Komentarze do artykułów — rejestr

Data: 2026-12-07.

## Zasada

Nie kopiujemy komentarzy z publikacji eksperckich i nie generujemy ich modelem. Mapujemy **zweryfikowane źródła** wskazane w `public/sources.json` (pole `relevantArticles`) do artykułów. Każdy wpis ma link, cytat i ograniczenia.

Rozróżniamy wpis konkretny (`single`/`list`) od zakresu (`range`). Zakres oznacza, że publikacja obejmuje dany obszar, ale nie mamy tezy do tego artykułu — dlatego nie liczymy go jako komentarza do artykułu.

Brak wpisu oznacza brak wskazanego źródła, nie brak komentarza w doktrynie.

## Warstwa otwarta

Ten plik dotyczy **tylko** rejestru źródeł eksperckich i urzędowych. Osobno działa warstwa otwartych komentarzy Apache-2.0 z projektu Open Commentary — patrz [`OPEN_COMMENTARY.md`](OPEN_COMMENTARY.md). Nie mieszamy tych warstw w statystykach.

## Pokrycie

- Artykuły w korpusie: **10811**
- Artykuły z jakimkolwiek wskazanym źródłem: **194** (1,8%)
- Artykuły ze źródłem konkretnym: **31** (0,3%)
- Artykuły z komentarzem eksperckim (naukowym lub specjalistycznym): **12** (0,1%)
- Artykuły z objaśnieniem urzędowym: **8**
- Artykuły z orzecznictwem: **11**
- Artykuły wyłącznie z zakresem (bez tezy): **163**
- Mapowania źródło–artykuł: **216**
- Akty z jakimkolwiek źródłem: **10/34**

To nie jest pokrycie 100%. Pełne pokrycie wymaga licencji na komentarze (Wolters Kluwer, Legalis, Lex, C.H. Beck) i przeglądu prawnika. Nie uzupełniamy liczby streszczeniami z LLM.

## Pokrycie według aktów

| Akt | Artykuły | Ze źródłem | Konkretne | Eksperckie | Tylko zakres |
| --- | ---: | ---: | ---: | ---: | ---: |
| Kodeks cywilny | 1080 | 137 | 10 | 4 | 127 |
| Kodeks pracy | 276 | 4 | 4 | 3 | 0 |
| Kodeks postępowania administracyjnego | 300 | 17 | 3 | 2 | 14 |
| Kodeks postępowania cywilnego | 1169 | 3 | 3 | 1 | 0 |
| Prawo o postępowaniu przed sądami administracyjnymi | 343 | 3 | 3 | 0 | 0 |
| Kodeks rodzinny i opiekuńczy | 184 | 8 | 2 | 2 | 6 |
| Konstytucja RP | 243 | 2 | 2 | 0 | 0 |
| Ustawa o prawach konsumenta | 73 | 18 | 2 | 0 | 16 |
| Ordynacja podatkowa | 721 | 1 | 1 | 0 | 0 |
| Ustawa o dostępie do informacji publicznej | 32 | 1 | 1 | 0 | 0 |
| Kodeks karny | 461 | 0 | 0 | 0 | 0 |
| Kodeks karny skarbowy | 263 | 0 | 0 | 0 | 0 |
| Kodeks karny wykonawczy | 433 | 0 | 0 | 0 | 0 |
| Kodeks morski | 386 | 0 | 0 | 0 | 0 |
| Kodeks postępowania karnego | 953 | 0 | 0 | 0 | 0 |
| Kodeks postępowania w sprawach o wykroczenia | 133 | 0 | 0 | 0 | 0 |
| Kodeks spółek handlowych | 619 | 0 | 0 | 0 | 0 |
| Kodeks wyborczy | 595 | 0 | 0 | 0 | 0 |
| Kodeks wykroczeń | 205 | 0 | 0 | 0 | 0 |
| Prawo lotnicze | 498 | 0 | 0 | 0 | 0 |
| Prawo o ruchu drogowym | 310 | 0 | 0 | 0 | 0 |
| Prawo oświatowe | 230 | 0 | 0 | 0 | 0 |
| Prawo przedsiębiorców | 81 | 0 | 0 | 0 | 0 |
| Ustawa o ochronie danych osobowych | 112 | 0 | 0 | 0 | 0 |
| Ustawa o pomocy osobom uprawnionym do alimentów | 50 | 0 | 0 | 0 | 0 |
| Ustawa o pomocy państwa w wychowywaniu dzieci | 49 | 0 | 0 | 0 | 0 |
| Ustawa o przeciwdziałaniu przemocy domowej | 43 | 0 | 0 | 0 | 0 |
| Ustawa o rehabilitacji zawodowej i społecznej oraz zatrudnianiu osób niepełnosprawnych | 166 | 0 | 0 | 0 | 0 |
| Ustawa o systemie oświaty | 164 | 0 | 0 | 0 | 0 |
| Ustawa o systemie ubezpieczeń społecznych | 215 | 0 | 0 | 0 | 0 |
| Ustawa o świadczeniach rodzinnych | 86 | 0 | 0 | 0 | 0 |
| Ustawa o świadczeniu wspierającym | 45 | 0 | 0 | 0 | 0 |
| Ustawa o wsparciu kobiet w ciąży i rodzin „Za życiem” | 14 | 0 | 0 | 0 | 0 |
| Ustawa o wspieraniu rodziny i systemie pieczy zastępczej | 279 | 0 | 0 | 0 | 0 |

## Pliki

- `public/commentaries.json` — dane dla UI,
- `scripts/build-commentaries.mjs` — generator,
- `src/components/ArticleCommentary.tsx` — panel przy artykule,
- `src/pages/CommentariesPage.tsx` — strona pokrycia i metodyki.
