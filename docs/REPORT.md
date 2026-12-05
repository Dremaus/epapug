# Raport końcowy — ePapug v0.1

Data: 2026-12-05. Status: **działający zweryfikowany rdzeń / demo**. Nie pełna specyfikacja.

## 1. Co dostarczono

| Obszar | Stan | Liczba |
| --- | --- | ---: |
| Akty z API Sejmu | teksty jednolite, struktura artykułów | 20 |
| Artykuły w korpusie | wyszukiwanie + cytowanie | 7 907 |
| Przewodniki proceduralne | organ, termin, opłata, odwołanie, ryzyka | 45 |
| Wzory pism | redakcyjne, DOCX/PDF, bez auto-send; w tym 43 karne | 137 |
| Źródła w rejestrze | 15 official_explanation, 10 case_law, 11 scientific, 6 specialist; 2 odrzucone | 42 |
| Golden dataset | 100 retrieval + 30 edge cases | 130 |
| Testy jednostkowe/integralności | Vitest | 71/71 |
| Testy E2E | Playwright/Chromium | 31/31 |
| Axe WCAG 2.2 AA | 13 stron | 0 violations |
| npm audit | wszystkie zależności | 0 luk |
| Unslop | własny + skill | 0 findings |
| Skille zastosowane | przeczytane i użyte (sesja 3) | patrz `docs/SKILL_AUDIT.json` |

**Funkcje:** blokujący disclaimer z audytem, wyszukiwanie deterministyczne z odmową, czytelnia aktów z TOC i źródłem, wersje/nowelizacje (metadane), 45 procedur, katalog pism z filtrami, 6 kolekcji z „Co dalej” i „Pytaniami do prawnika”, kalkulator KPA/KC, zaszyfrowany notes spraw, biblioteka źródeł, kreator 137 wzorów, kolekcja „Sprawy karne”, globalne wyszukiwanie przepisów/procedur/wzorów, macierz pokrycia, eksport JSON/DOCX/PDF, PWA, service worker, tryb print.

## 2. Czego NIE dostarczono (jawnie)

- **1000 źródeł** — jest 42 (40 przyjętych, 2 odrzucone). Rejestr nie jest kompletny; audyt 10% objął 5 źródeł: 5/5 linków żywych, 1/5 cytatów potwierdzonych automatycznie, resztę oznaczono do ręcznej weryfikacji.
- **250 publikacji naukowych, 350 oficjalnych, 250 orzeczeń, 150 specjalistycznych** — tylko częściowo: 11 scientific, 15 official_explanation, 10 case_law, 6 specialist.
- **50 wzorów (w tym 20 oficjalnych)** — jest 137 redakcyjnych, 0 oficjalnych formularzy. Próg 50 osiągnięty, próg 20 oficjalnych nie.
- **200 wniosków na każdy akt** — 20 × 200 = 4 000; jest 137 wzorów łącznie. To świadoma luka, nie deklaracja.
- **80 procedur** — jest 45.
- **50 skilli** — zastosowano 8; 42 nie zaliczono, bo nie zostały użyte.
- **Pełny rejestr wszystkich aktów „Kodeks”** — tylko 20 aktów; brak m.in. Kodeksu morskiego, lotniczego, wojskowego.
- **Wersje historyczne i przepisy przejściowe na dowolną datę** — tylko tekst jednolity + metadane nowelizacji.
- **Orzecznictwo i interpretacje w korpusie** — tylko linki w rejestrze źródeł.
- **RODO w korpusie** — cytowane z EUR-Lex, nie z tekstem w korpusie.
- **Prawo UE i miejscowe** — brak.
- **E2E WebKit/Firefox** — tylko Chromium.
- **Test czytnika ekranu** — tylko axe.
- **Pomiar LCP/INP/cold start** — brak; `search.json` 7,5 MB.
- **Niezależny audyt prawny** — brak.
- **Operator, regulamin, polityka prywatności** — placeholdery; **blokada publikacji**.

## 3. Kryteria akceptacji — ocena

| Kryterium | Status |
| --- | --- |
| Disclaimer blokuje start, zgoda zapisana, brak relacji klient–prawnik | **SPEŁNIONE** (E2E + test) |
| Rejestr wszystkich „Kodeks” + kluczowe ustawy; coverage matrix | **CZĘŚCIOWO** — 20 aktów, macierz w `docs/COVERAGE.md` |
| 1000 źródeł z notatkami | **NIESPEŁNIONE** — 42 |
| Każde twierdzenie ma cytat i datę | **CZĘŚCIOWO** — wyniki, procedury, wzory; teksty interfejsu nie |
| 100 pytań + 30 edge cases | **SPEŁNIONE** — `docs/GOLDEN_DATASET.json`; nie wszystkie jako automaty |
| Brak odpowiedzi bez źródła; jawna odmowa | **SPEŁNIONE** — logika + test |
| Brak LLM w ustalaniu przepisów | **SPEŁNIONE** |
| Wersjonowanie aktów i przepisy przejściowe | **CZĘŚCIOWO** — `validFrom`, nowelizacje; brak historii |
| Wysokie ryzyko: banner, 112, prawnik | **SPEŁNIONE** |
| E2E Chromium | **SPEŁNIONE** — 31/31 |
| A11y WCAG 2.2 AA | **CZĘŚCIOWO** — axe 0 na 13 stronach, 360/768/1440 sprawdzone w przeglądarce; brak screen readera i 200% zoom |
| Wydajność: search < 300 ms, akt < 1 s | **CZĘŚCIOWO** — wyszukiwanie ms; brak LCP/cold start |
| Security: auth, CSRF, SSRF, rate limit, PII | **CZĘŚCIOWO** — brak backendu (CSRF/SSRF N/A), audit 0, szyfrowanie; brak CSP w repo |
| 50 wzorów, min. 20 oficjalnych | **CZĘŚCIOWO** — 137 redakcyjnych, 0 oficjalnych |
| 200 wniosków na każdy akt | **NIESPEŁNIONE** — 137 łącznie |
| Testy wzorów, disclaimer, watermark, brak auto-send | **SPEŁNIONE** dla 137 wzorów; DOCX nie otwierany w Wordzie |
| 50 skilli | **NIESPEŁNIONE** — 8 |
| Unslop 0 | **SPEŁNIONE** |
| Council 2x | **SPEŁNIONE** |

## 4. Ryzyka

1. **Fałszywy cytat z OCR** — teksty z PDF; audyt 98/100 nie wyklucza błędów w pozostałych 7807 artykułach. Przed użyciem w pismach porównaj z PDF/ISAP.
2. **Brak wersji historycznych** — dla zdarzenia z przeszłości aplikacja nie pokaże prawa z tej daty. To musi być widoczne w UI (jest).
3. **Wzory redakcyjne** — nie są formularzami urzędowymi; mogą nie odpowiadać wymogom organu. Watermark i disclaimer, ale odpowiedzialność pozostaje.
4. **Brak operatora i regulaminu** — publikacja bez nich jest niezgodna z prawem. To blokada, nie zadanie.
5. **Cold start** — 7,5 MB `search.json`; na słabym łączu pierwszy wynik może być wolny.
6. **Zaufanie do „daty stanu prawnego”** — data z obwieszczenia, nie z dnia dzisiejszego; użytkownik może ją źle odczytać.
7. **Zakres wyszukiwania** — język ustawy, nie potoczny; „zalał mnie sąsiad” może nie trafić.

## 5. Rekomendacja

**GO na lokalne demo i przegląd.** **NO-GO na publikację produkcyjną** do czasu:

1. Uzupełnienia operatora, regulaminu, polityki prywatności i kontaktu.
2. Niezależnego audytu prawnego próby artykułów, wzorów i procedur.
3. Dodania wersji historycznych lub jednoznacznego ograniczenia „tylko tekst jednolity”.
4. Rozbudowy ścieżki „problem → przepis” dla 10 najczęstszych spraw.
5. Podziału `search.json` i pomiaru cold startu.

## 6. Sesja 3 (2026-12-05) — przed i po

| Miara | Przed | Po |
| --- | ---: | ---: |
| Wzory pism | 90 | 137 |
| — karne | 12 | 43 |
| — rodzinne | 0 | 6 |
| — cywilne | 0 | 10 |
| Procedury | 24 | 45 |
| Kolekcje z „Co dalej” i „Pytaniami do prawnika” | 0 | 6 |
| Katalog pism z filtrami | brak | `/katalog-pism` |
| Testy Vitest | 46 | 71 |
| Testy E2E | 17 | 31 |
| Strony z axe | 7 | 13 |
| Główny chunk JS | 904 kB | 769 kB (trasy ładowane leniwie) |

Wzory na akt (katalog, stan 2026-12-05, cel programu 200): KPK 32/200, KPA 26/200, KP 17/200, KPC 14/200, KC 8/200, Ordynacja podatkowa 8/200, prawa konsumenta 6/200, KKW 6/200, KPKW 5/200, KRO 5/200, PPSA 5/200, system ubezpieczeń społecznych 5/200, prawo przedsiębiorców 4/200, dostęp do informacji publicznej 3/200, KK 3/200, KSH 3/200, KW 1/200, UODO 1/200, RODO (EUR-Lex, poza korpusem) 5. Jeden wzór może cytować kilka aktów.

**Luki sesji 3:**
- Nowe wzory nie mają przeglądu prawnika. Council #4 wymaga go przed produkcją, zwłaszcza dla pism terminowych karnych i rodzinnych.
- Brak etykiety „przejrzany / nieprzejrzany”, daty stanu korpusu przy wzorze i kanału „zgłoś błąd”. Te zmiany wymagają decyzji właściciela (adres zgłoszeń, operator).
- Brak wzorów na mediację i separację: art. 183¹ KPC i 61¹ KRO nie są osobnymi rekordami w korpusie.
- Zdublowane starsze wzory (np. `odwolanie-decyzja` i `adm-odwolanie-od-decyzji`) wymagają scalenia.
- Opłaty sądowe zawsze „sprawdź aktualny przepis”, bo ustawy o kosztach sądowych nie ma w korpusie.
- Główny chunk 769 kB nadal przekracza ostrzeżenie Vite (500 kB).

## 7. Jak uruchomić

```bash
npm install
npm run corpus
npm run dev
npm test
npx playwright test
npm run build
```

Wymagany `pdftotext` (Poppler) w PATH. Katalog `docs/` zawiera rejestr, audyty, ADR, threat model i ten raport.
