# Audyt warstwy otwartych komentarzy

Data: 2026-12-05. Zakres: `public/open-commentary/*.json` po parserze `scripts/fetch-open-commentary.mjs`.

## Metoda

1. Dla każdego aktu porównano klucz artykułu z nagłówkiem `Art. N` w pliku źródłowym.
2. Sprawdzono, czy tekst nie zawiera dosłownego brzmienia przepisu (`Brzmienie przepisu`).
3. Sprawdzono, czy wpisy nie zaczynają się od przypisów (`Odnośnik w tekście jednolitym`, `Przypis`) ani od nagłówków strukturalnych (`KSIĘGA`, `TYTUŁ`, `DZIAŁ`, `Rozdział`, `Oddział`).
4. Zmierzono długość tekstu i powtórzenia (hash pierwszych 400 znaków).
5. Sprawdzono próbkę 10 artykułów z różnych aktów pod kątem zgodności nagłówka i treści.

## Wynik

| Metryka | Wynik |
| --- | ---: |
| Wpisy | **9 656** |
| Braki | **29** |
| Pokrycie | **99,7%** |
| Niezgodność nagłówka z kluczem | **0** |
| Wpisy z dosłownym brzmieniem przepisu | **0** |
| Wpisy zaczynające się od przypisu lub nagłówka strukturalnego | **0** |
| Wpisy krótsze niż 200 znaków | **203** |
| Wpisy dłuższe niż 12 000 znaków | **1** |
| Grupy identycznych tekstów | **22** |

## Co oznaczają liczby

- **203 krótkie wpisy** to głównie artykuły uchylone („Przepis został uchylony…”). To poprawny komentarz do artykułu uchylonego, nie błąd.
- **22 grupy identycznych tekstów** to również głównie artykuły uchylone, np. Ordynacja podatkowa 238/242/250/251/257 (12 wpisów) i KC 489/542/553 (11 wpisów). Wspólny tekst jest zgodny z charakterem uchylenia, ale nie jest tezą do każdego artykułu.
- **1 długi wpis** to Ordynacja podatkowa art. 86a (13 674 znaki); panel renderuje go w całości, więc na wąskim ekranie może być długi.
- **29 braków** dotyczy artykułów, dla których repozytorium nie ma nagłówka z komentarzem albo ma tylko przypis. Nie uzupełniamy ich tekstem modelu.

## Próbka ręczna

Sprawdzone wpisy: KC 415, KPC 183, KK 148, KPK 125, KP 30, KPA 35, KSH 212, KRO 133, Ordynacja podatkowa 119x, PPSA 3.

- 9/10 ma treść zgodną z nagłówkiem; PPSA 3 nie ma wpisu (brak w źródle).
- KPC 183 po poprawce zawiera wyłącznie informację o uchyleniu, bez nagłówków działu i bez tekstu art. 183¹.
- Żaden z sprawdzonych wpisów nie powtarza dosłownego brzmienia przepisu.

## Lista 29 braków

- **Kodeks karny**: 178c, 178d, 255b
- **Kodeks karny wykonawczy**: 153b
- **Kodeks wykroczeń**: 52aa, 86c, 89a
- **Ustawa o systemie ubezpieczeń społecznych**: 38b, 68ac
- **Kodeks wyborczy**: 103d, 103e, 103f, 103g, 103h, 103i, 103j, 103k, 103m, 103n, 103o, 103p
- **Prawo lotnicze**: 66c, 66d, 66e, 66f, 66g, 66h, 66i, 209uo

To artykuły nowe, techniczne lub takie, dla których repozytorium źródłowe ma tylko przypis. Lista jest generowana z `public/open-commentary/index.json` (`missingKeys`).

**To nie jest błąd parsera.** Sprawdzenie nagłówków w repozytoriach pokazuje, że źródło kończy się przed tymi numerami: KK ma 178, 178a i 178b, ale nie ma 178c/178d; Kodeks wyborczy ma 103c, ale nie ma 103d; Prawo lotnicze ma 66b, ale nie ma 66c. Uzupełnienie wymaga nowszej wersji repozytorium albo innego źródła — nie da się go wygenerować z istniejącego tekstu.

## Ograniczenia

- To audyt techniczny, nie prawny. Nie sprawdza, czy teza komentarza jest trafna.
- Komentarz otwarty jest źródłem wtórnym (adwokat + AI, bez recenzji).
- Nie porównano całego korpusu z wersją źródłową w Git; sprawdzono nagłówki i próbkę.
- 29 artykułów nadal nie ma komentarza otwartego; część z nich może mieć tylko przypis w repozytorium źródłowym.
