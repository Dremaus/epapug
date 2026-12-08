# Weryfikacja — prawa rodzicielskie i dziecko z niepełnosprawnością

Data: 2026-12-07. Gałąź: `feat/prawa-rodzicielskie-niepelnosprawnosc`. Zakres: akty korpusu, rejestr źródeł, kolekcja, procedury, wzory, testy i dokumentacja.

**To nie jest przegląd prawny.** Wszystkie wzory, w tym 14 nowych, pozostają **nieprzejrzane przez prawnika**: **0 z 577**. Wcześniejszy stan 0/563 nadal obowiązuje; 14 nowych wzorów nie zmienia faktu, że żaden wzór nie ma recenzenta.

## Bramki

| Bramka | Komenda | Wynik |
| --- | --- | --- |
| Typy | `npx tsc --noEmit` | **PASS** — 0 błędów |
| Testy jednostkowe | `npm test` | **PASS** — 32 pliki, **241/241** |
| Build | `npm run build` | **PASS** — Vite, dist wygenerowany |
| Korpus | `npm run corpus:verify` | **PASS** — 34 akty, 10 811 artykułów, 0 ostrzeżeń |
| Unslop | `npm run audit:unslop` | **PASS** — 0 findings |
| Dowody | `npm run audit:evidence` | **PASS** — 577 wzorów, 1 560 cytacji, 15 anchorów, 0 błędów |
| Linki dokumentacji | `npm run audit:docs-links` | **PASS** — 75 plików, 0 martwych linków |
| Źródła | `npm run audit:children-sources` | **PASS** — próba 120/120 zgodna co do HTTP, SHA-256 i cytatu |
| E2E | `npx playwright test --workers=1` | **PASS** — **87/87** |
| Skille | `npm run audit:skills:children` | **PASS** — 26 skilli z plikiem i wzorcem |

## Co sprawdzają nowe testy

- `src/data/children-sources.test.ts` — co najmniej 1 000 rekordów, unikalne ID, poprawny schemat, obecność URL, statusu HTTP, hasha i cytatu.
- `src/data/children-content.test.ts` — każdy cytat istnieje w korpusie, brak stygmatyzującego języka, brak pól diagnozy, brak statusu przeglądu prawnego, twarda blokada eksportu trzech wzorów o nieodwracalnych skutkach.
- `e2e/catalog.spec.ts` — kolekcja dziecka, wyszukiwanie „niepełnosprawność”, banner i zablokowany eksport wzoru o przemocy, axe dla nowej kolekcji.

## E2E

Wynik pełnego przebiegu: **PASS**. Nowe przypadki:

- kolekcja `dziecko-niepelnosprawnosc` pokazuje procedury, wzory i numery pomocy (800 12 12 12, 116 111, 112),
- wyszukiwanie „niepełnosprawność” trafia w nową procedurę,
- `/wzory/rodzina-zawiadomienie-przemoc` pokazuje alert „Eksport wstrzymany do przeglądu prawnego”, a przyciski DOCX i PDF pozostają wyłączone nawet po zaznaczeniu oświadczenia,
- axe dla nowej kolekcji: 0 violations.

## Czego ten raport nie dowodzi

- Nie dowodzi poprawności prawnej ani skuteczności pism; nie ma przeglądu prawnika.
- 1 200 źródeł to wyłącznie orzeczenia SAOS, nie raporty, nauka, NGO ani pełne teksty traktatów.
- Audyt 120/120 dowodzi integralności kopii i stabilności API, nie trafności doboru ani prawomocności orzeczeń.
- Blokada eksportu trzech wzorów jest barierą interfejsu, nie kontrolą bezpieczeństwa: treść jest w bundlu statycznego SPA i można ją odtworzyć poza UI.
- Brak operatora, regulaminu usługi i polityki prywatności dla produkcji; to nadal demo informacyjne.

## Git i commit

Gałąź funkcji, bez merge do `master` i bez wdrożenia. Commity w formacie **Conventional Commits**. Proponowany komunikat:

```text
feat(prawa-rodzicielskie): dodaj obszar dziecko i niepełnosprawność

- 10 aktów, 34 akty / 10 811 artykułów w korpusie
- rejestr 1 200 orzeczeń SAOS z hashem, cytatem i audytem 120/120
- kolekcja, 13 procedur i 14 wzorów (0/577 po przeglądzie prawnika)
- blokada eksportu trzech wzorów o nieodwracalnych skutkach
- testy, E2E, dokumentacja i cztery rady decyzyjne
```

**Nie** deklarujemy: „1000 źródeł”, „kompletne”, „przejrzane prawnie”, „skuteczne”.
