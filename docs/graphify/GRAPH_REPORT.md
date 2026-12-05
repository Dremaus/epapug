# Analiza graphify (poziom dokumentów)

> Generowane: `python scripts/graphify-export.py` z `docs/GRAPH.json`. Bez LLM (0 tokenów), bez nowelizacji.
> Graf nieskierowany, jedna krawędź na parę dokumentów. Skupienia to statystyka połączeń, **nie** kwalifikacja prawna.

Węzły: 562, krawędzie: 873, skupienia: 26.

## God nodes (najwięcej połączeń)

- Kodeks postępowania cywilnego: 106
- Ordynacja podatkowa: 98
- Ustawa o systemie ubezpieczeń społecznych: 98
- Kodeks postępowania karnego: 72
- Prawo przedsiębiorców: 69
- Prawo o ruchu drogowym: 57
- Kodeks postępowania administracyjnego: 52
- Kodeks cywilny: 48
- Kodeks pracy: 44
- Prawo o postępowaniu przed sądami administracyjnymi: 34

## Skupienia (co najmniej 8 węzłów)

| Skupienie | Węzły | Spójność |
| --- | ---: | ---: |
| Ordynacja podatkowa | 64 | 0.03125 |
| Ustawa o systemie ubezpieczeń społecznych | 61 | 0.03278688524590164 |
| Kodeks postępowania karnego | 48 | 0.041666666666666664 |
| Kodeks postępowania cywilnego + Konstytucja RP | 43 | 0.047619047619047616 |
| Prawo przedsiębiorców | 41 | 0.04878048780487805 |
| Prawo o ruchu drogowym | 37 | 0.05405405405405406 |
| Kodeks postępowania administracyjnego | 32 | 0.0625 |
| Kodeks cywilny | 31 | 0.06451612903225806 |
| Kodeks pracy | 29 | 0.06896551724137931 |
| Kodeks rodzinny i opiekuńczy | 27 | 0.07407407407407407 |
| Kodeks postępowania w sprawach o wykroczenia + Kodeks wykroc | 24 | 0.09057971014492754 |
| Ustawa o ochronie danych osobowych | 22 | 0.09956709956709957 |
| Kodeks karny wykonawczy + Kodeks karny | 21 | 0.10476190476190476 |
| Ustawa o prawach konsumenta | 20 | 0.1 |
| Prawo o postępowaniu przed sądami administracyjnymi | 16 | 0.125 |
| Kodeks spółek handlowych | 14 | 0.14285714285714285 |

## Połączenia między skupieniami (wg graphify)

- Ustawa o dostępie do informacji publicznej — Kodeks karny (odeslanie)
- Ustawa o dostępie do informacji publicznej — Kodeks postępowania administracyjnego (odeslanie)
- Ustawa o dostępie do informacji publicznej — Kodeks spółek handlowych (odeslanie)
- Ustawa o dostępie do informacji publicznej — Prawo o postępowaniu przed sądami administracyjnymi (odeslanie)
- Ustawa o dostępie do informacji publicznej — Ustawa z dnia 24 lipca 2015 r. o Radzie Dialogu Społecznego i innych instytucjach dialogu społecznego (odeslanie)
