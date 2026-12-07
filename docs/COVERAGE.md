# Macierz pokrycia

## Poziomy

| Poziom | Znaczenie | Liczba aktów |
| --- | --- | ---: |
| `structured` | Pełny tekst podzielony na artykuły, wyszukiwanie, cytowanie, metadane | 34 |
| `fulltext` | Pełny tekst bez struktury artykułów | 0 |
| `metadata` | Tylko rekord i link | 0 |

Wszystkie 34 aktów w korpusie ma poziom `structured`. Nie oznacza to kompletności prawa polskiego.

## Co pokrywamy

- Konstytucja RP — pełny tekst ujednolicony (243 artykuły).
- Kodeks cywilny, KPC, KK, KPK, KKW, KP, KPA, KSH, KRO, Ordynacja podatkowa, KW, KPKW.
- Prawo o ruchu drogowym, ustawa o prawach konsumenta, UODO, Prawo przedsiębiorców, ustawa o dostępie do informacji publicznej, PPSA, ustawa o systemie ubezpieczeń społecznych.
- Kodeks karny skarbowy, Kodeks morski, Kodeks wyborczy, Prawo lotnicze.

## Czego nie pokrywamy

- **Wszystkie akty z tytułem „Kodeks”** — rejestr w `docs/CORPUS.md` obejmuje tylko akty pobrane. Nie twierdzimy, że lista jest pełna. Brakuje m.in. Kodeksu postępowania wojskowego i Kodeksu handlowego (uchylony).
- **Prawo UE** — tylko linki zewnętrzne (EUR-Lex); brak wkorpusowanego tekstu RODO i dyrektyw.
- **Orzecznictwo** — brak wkorpusowanych orzeczeń; rejestr źródeł zawiera pozycje z linkami.
- **Interpretacje KIS** — brak pełnego korpusu; tylko źródła zewnętrzne.
- **Wersje historyczne** — brak; tylko tekst jednolity i metadane nowelizacji.
- **Prawo miejscowe** — brak.
- **Wszystkie rozporządzenia wykonawcze** — brak; tylko metadane w rekordach.
- **Wzory urzędowe** — 0 oficjalnych formularzy; wzory redakcyjne (liczba w `docs/TEMPLATE_COVERAGE.md`). Nie kopiujemy formularzy urzędowych.
- **Orzecznictwo i doktryna** — rejestr źródłowy, bez pełnych tekstów.

## Kompletność — jawnie

Korpus **nie jest kompletny**. Data ostatniej synchronizacji: 2026-12-07. Liczba aktów: 34. Liczba artykułów: 10811. Brak audytu kompletności względem ISAP.

## Zasada wersji

Dla każdego aktu zapisujemy `validFrom` (stan prawny z obwieszczenia) i `contentHash`. Nie prezentujemy tekstu jako „aktualnego na dziś”, jeśli źródło podaje inną datę. Przy zdarzeniu z przeszłości wymagana jest weryfikacja w ISAP.
