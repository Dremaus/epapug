# IVR_SCRIPT — skrypt audio/DTMF, ceny, zgody, wyjątki

**Stan:** projekt sesji ZK, 2026-12-05. Implementacja maszyny: [`services/ivr-gateway/src/machine.ts`](../services/ivr-gateway/src/machine.ts).
Skille: `article-writing`, `accessibility`, `frontend-a11y`, `i18n-sync`, `asd-ste100` (prosty język).
Zasady: brak LLM na żywo; każdy segment zaczyna się od stanu prawnego; tylko `reviewStatus: przejrzany` jest odtwarzany; cena przed naliczeniem; `*` i `0` kończą bez opłaty, dopóki nie potwierdzono płatnej treści przez `#`.

## 0. Konwencje DTMF (stałe na każdym poziomie)
- `0` = powtórz bieżący komunikat (poza polami wpisywania, gdzie `0` czyści bufor),
- `9` = wstecz,
- `*` = anuluj (koniec; brak opłaty, jeśli nie potwierdzono płatnej treści),
- `#` = zatwierdź,
- menu: maksymalnie 3–4 opcje na poziom.

Prosty język (ASD-STE100 / proste zdania): krótkie zdania, jeden komunikat = jedna czynność, tempo wolne, możliwość powtórzenia.

## 1. Mapa kodów aktów (numeric → akt)
Produkcyjnie obejmuje 24 akty korpusu; MVP/fixture implementuje pogrubione.

| Kod | Akt | Kod | Akt |
|---|---|---|---|
| **10** | **Konstytucja RP** | 50 | Kodeks pracy |
| 20 | Kodeks cywilny | 70 | Kodeks postępowania administracyjnego |
| 21 | Kodeks postępowania cywilnego | 71 | Prawo o postępowaniu przed sądami adm. |
| 30 | Kodeks rodzinny i opiekuńczy | 72 | Dostęp do informacji publicznej |
| **40** | **Kodeks karny** | 80 | Ordynacja podatkowa |
| **41** | **Kodeks postępowania karnego** | 81 | System ubezpieczeń społecznych |
| **60** | **Kodeks karny wykonawczy** | 90 | Ustawa o prawach konsumenta |
| 43 | Kodeks wykroczeń | 91 | Prawo przedsiębiorców |
| 44 | Post. w sprawach o wykroczenia | 92 | Kodeks spółek handlowych |
| 45 | Kodeks karny skarbowy | 95 | Ochrona danych osobowych (RODO) |
| 11 | Prawo o ruchu drogowym | 12 | Kodeks morski |
| 13 | Prawo lotnicze | 14 | Kodeks wyborczy |

> Kod `60` dla KKW jest celowo poza sekwencją (zgodność z fixture i testami E2E). Pełna mapa publikowana w pakiecie treści.

## 2. Skrypt — stan po stanie

### S0 `greeting` (powitanie, zawsze bezpłatne)
1. (disclaimer) „ePapug. To jest informacja o prawie, nie porada prawna.”
2. (monitoring_notice) „Połączenie może być monitorowane i nagrywane przez zakład. Nie zapewniamy poufności.”
3. (price_notice) „Stan prawny na dzień {STAN}. Streszczenie i informacje o pomocy prawnej są bezpłatne. Za pełne treści płatne usłyszysz cenę, zanim cokolwiek zapłacisz.”
4. (prompt) „Naciśnij 1, aby kontynuować. Naciśnij 0, aby zakończyć.”
- `1` → S1. `0`/`*` → S9 (koniec, brak opłaty).

### S1 `menu`
„Menu. 1 — znajdź artykuł. 2 — problem i procedura. 3 — kontakt z pomocą prawną. 4 — zgłoś problem. 0 powtarza, gwiazdka anuluje.”
- `1` → S2. `2` → komunikat „w przygotowaniu” (MVP). `3` → S6. `4` → S7.

### S2 `pick_act`
„Podaj kod aktu, na przykład 10 Konstytucja, 40 Kodeks karny, 60 Kodeks karny wykonawczy. Zatwierdź krzyżykiem.”
- cyfry → dopisują do bufora; `0` czyści; `#` zatwierdza.
- nieznany kod → (error) „Nie znam tego kodu aktu. Spróbuj ponownie i zatwierdź krzyżykiem.” (zostaje w S2)
- poprawny → S3.

### S3 `pick_article`
„{NAZWA AKTU}. Podaj numer artykułu z klawiatury i zatwierdź krzyżykiem.”
- walidacja numeru: `^\d+[a-z]*$`; sufiksy (np. `43a`): wpisz cyfry, potem wariant literowy ogłaszany komunikatem „naciśnij 1 dla wariantu a…”.
- brak artykułu → (error) „Nie mam tego artykułu w tej wersji. Spróbuj innego numeru.”
- **segment `nieprzejrzany`** → (error) „Ta treść nie przeszła jeszcze przeglądu i nie może być odczytana. Spróbuj innego artykułu.” (bramka jakości; brak naliczenia)
- segment `przejrzany` i **darmowy** → S5 (gra od razu).
- segment `przejrzany` i **płatny** → S4.

### S4 `offer_price` (cena PRZED naliczeniem)
„Pełna treść tego artykułu kosztuje {KWOTA} złotych brutto. Naciśnij krzyżyk, aby potwierdzić, lub gwiazdkę, aby zrezygnować bez opłaty.”
- `#` → naliczenie (`commit_paid_content`) i S5. `*`/`9` → rezygnacja bez opłaty (S9 / S1).

### S5 `playing`
1. (legal_summary) „{TREŚĆ SEGMENTU — zaczyna się od stanu prawnego; styl: „Przepis stanowi…”}”
   - _planowane (poza MVP):_ dla treści wysokiego ryzyka przed treścią (risk_warning) „W pilnej sprawie zadzwoń 112. Możesz też poprosić o pomoc prawną — opcja 3 w menu.” Uwaga: `AudioSegment` nie ma jeszcze pola `risk`, a maszyna nie emituje segmentu `risk_warning` — do dodania wraz z oznaczaniem ryzyka w korpusie.
2. (prompt) „Naciśnij 4, aby powtórzyć. 1 pełny tekst. 9 menu. Gwiazdka kończy.”
- `4` powtórz, `1` pełny tekst (jeśli dostępny), `9` → S1.
- opcja „3 = wydruk”: w MVP (druk wyłączony) → „Ta usługa jest niedostępna w tej wersji.”

### S6 `help_legal` (kontakt z pomocą prawną)
„Kontakt z pomocą prawną. To nie tworzy relacji z obrońcą i nie jest poufne. Aby wyrazić zgodę na przekazanie prośby do organizacji pomocy prawnej, naciśnij 1. 9 wraca.”
- `1` = zgoda (zdarzenie zgody bez treści; operator-approval-loop po stronie realizacji callbacku); bez wolnego tekstu (ZK-T11).

### S7 `report` (zgłoś problem — kody, bez wolnego tekstu)
„1 brak artykułu, 2 błędne audio, 3 rozliczenie, 4 dostępność. 9 wraca.”

### S9 `ended`
(cancel_notice) „Zakończono. Jeśli nie potwierdzono płatnej treści, nie naliczono opłaty.”

## 3. Ceny (szczegóły w `BILLING.md`)
- Darmowe zawsze: powitanie, disclaimer, informacja o cenie, Konstytucja, pomoc prawna, skargi do TK/SN/RPO, 112, komunikaty o rezygnacji/błędzie.
- Płatne: pełne treści ponad darmowe minimum — kwota ogłaszana w S4. W MVP demo: SETUP 0,50 zł + SEGMENT 0,72 zł netto → 1,50 zł brutto (VAT 23%).
- `failed call = no charge`: naliczenie powstaje dopiero w `commit_paid_content` (po S4 `#`).

## 4. Zgody
- Płatna treść: potwierdzenie `#` po ogłoszeniu ceny.
- Kontakt z pomocą prawną: osobna zgoda (`1` w S6), bez obietnicy poufności, bez auto-tworzenia relacji z obrońcą.
- Druk (poza MVP): osobna zgoda z adresem zakładu i ceną.

## 5. Wyjątki i błędy (error-handling)
| Sytuacja | Komunikat | Skutek |
|---|---|---|
| nieznany kod aktu | „Nie znam tego kodu aktu…” | zostaje w S2, brak opłaty |
| brak artykułu | „Nie mam tego artykułu…” | zostaje w S3 |
| segment nieprzejrzany | „…nie przeszła przeglądu…” | brak odtworzenia, brak opłaty |
| timeout/awaria treści | „Spróbuj później.” | koniec, brak opłaty |
| przekroczony cap | „Osiągnięto limit na dziś.” | brak odtworzenia płatnej treści |

## 6. Dostępność (accessibility, frontend-a11y)
- Wolne tempo, krótkie zdania, powtórzenie jedną cyfrą (`0`/`4`).
- Potwierdzenia jednoklawiszowe; rezygnacja zawsze jednym klawiszem (bez dark patterns).
- **TTY/RTT:** w MVP przekazanie do usługi relay (plan); komunikat „aby skorzystać z tekstowej obsługi, skorzystaj z usługi przekazu…”. Natywny RTT = osobny kamień milowy.
- Duży druk i prosty język w wariancie kioskowym (C).

## 7. Języki (i18n-sync)
- MVP: polski. EN/UK: dopiero po przeglądzie prawnika/tłumacza (nie tłumaczymy treści prawnej automatycznie). Struktura skryptu i klucze komunikatów przygotowane pod i18n (komunikaty systemowe oddzielone od treści prawnej).
