# Raport końcowy — ePapug v0.1

Data: 2026-12-05. Status: **działający zweryfikowany rdzeń / demo**. Nie pełna specyfikacja.

## 1. Co dostarczono

| Obszar | Stan | Liczba |
| --- | --- | ---: |
| Akty z API Sejmu | teksty jednolite, struktura artykułów | 24 |
| Artykuły w korpusie | wyszukiwanie + cytowanie | 9 685 |
| Przewodniki proceduralne | organ, termin, opłata, odwołanie, ryzyka | 54 |
| Wzory pism | redakcyjne, DOCX/PDF, bez auto-send; 0 przejrzanych przez prawnika | 563 |
| Źródła w rejestrze | 15 official_explanation, 10 case_law, 11 scientific, 6 specialist; 2 odrzucone | 42 |
| Komentarze otwarte | Apache-2.0, adwokat + AI, bez recenzji | 9 656 / 9 685 |
| Komentarze eksperckie | konkretne wskazanie / tylko zakres / brak źródła | 31 / 163 / 9 491 |
| Golden dataset | 100 retrieval + 30 edge cases | 130 |
| Testy jednostkowe/integralności | Vitest | 197/197 |
| Testy E2E | Playwright/Chromium, domyślnie i `--workers=1` | 57/57 |
| Axe WCAG 2.2 AA | strony objęte E2E, w tym `/komentarze` i akt | 0 violations |
| npm audit | wszystkie zależności | 0 luk |
| Unslop | własny + skill | 0 findings |
| Skille zastosowane | przeczytane i użyte | 48/48 w `docs/SKILL_AUDIT.json` |

**Funkcje:** blokujący disclaimer z audytem, wyszukiwanie deterministyczne z odmową, czytelnia aktów z TOC i źródłem, panel „Komentarz i źródła” z jawnym pokryciem, wersje/nowelizacje (metadane), 54 procedur, katalog pism z filtrami, 6 kolekcji z „Co dalej” i „Pytaniami do prawnika”, kalkulator KPA/KC, zaszyfrowany notes spraw, biblioteka źródeł, kreator 563 wzorów, kolekcja „Sprawy karne”, globalne wyszukiwanie przepisów/procedur/wzorów, macierz pokrycia, eksport JSON/DOCX/PDF, PWA, service worker, tryb print.

## 2. Czego NIE dostarczono (jawnie)

- **1000 źródeł** — jest 42 (40 przyjętych, 2 odrzucone). Rejestr nie jest kompletny; audyt 10% objął 5 źródeł: 5/5 linków żywych, 1/5 cytatów potwierdzonych automatycznie, resztę oznaczono do ręcznej weryfikacji.
- **250 publikacji naukowych, 350 oficjalnych, 250 orzeczeń, 150 specjalistycznych** — tylko częściowo: 11 scientific, 15 official_explanation, 10 case_law, 6 specialist.
- **50 wzorów (w tym 20 oficjalnych)** — jest 563 redakcyjnych, 0 oficjalnych formularzy. Próg 50 osiągnięty, próg 20 oficjalnych nie.
- **200 wniosków na każdy akt** — 24 × 200 = 4 800; jest 563 wzorów łącznie. To świadoma luka, nie deklaracja.
- **80 procedur** — jest 54.
- **50 skilli** — zastosowano 48; 2 nie zaliczono, bo nie zostały użyte.
- **Pełny rejestr wszystkich aktów „Kodeks”** — 24 akty; dodano Kodeks karny skarbowy, Kodeks morski i Kodeks wyborczy oraz Prawo lotnicze. Brak m.in. Kodeksu postępowania wojskowego i Kodeksu handlowego (akty uchylone).
- **Wersje historyczne i przepisy przejściowe na dowolną datę** — tylko tekst jednolity + metadane nowelizacji.
- **Orzecznictwo i interpretacje w korpusie** — tylko linki w rejestrze źródeł.
- **Komentarz ekspercki do każdego artykułu** — 31 z 9 685 artykułów ma konkretne wskazanie źródła, 163 tylko zakres publikacji, 9 491 nie ma źródła. Otwarty komentarz Apache-2.0 pokrywa 9 656 artykułów, ale nie jest recenzowaną literaturą. Pełne pokrycie eksperckie wymaga licencji (LEX, Legalis, C.H. Beck) i przeglądu prawnika. Nie generujemy komentarzy modelem.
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
| Rejestr wszystkich „Kodeks” + kluczowe ustawy; coverage matrix | **CZĘŚCIOWO** — 24 akty, macierz w `docs/COVERAGE.md` |
| 1000 źródeł z notatkami | **NIESPEŁNIONE** — 42 |
| Każde twierdzenie ma cytat i datę | **CZĘŚCIOWO** — wyniki, procedury, wzory; teksty interfejsu nie |
| 100 pytań + 30 edge cases | **SPEŁNIONE** — `docs/GOLDEN_DATASET.json`; nie wszystkie jako automaty |
| Brak odpowiedzi bez źródła; jawna odmowa | **SPEŁNIONE** — logika + test |
| Brak LLM w ustalaniu przepisów | **SPEŁNIONE** |
| Wersjonowanie aktów i przepisy przejściowe | **CZĘŚCIOWO** — `validFrom`, nowelizacje; brak historii |
| Wysokie ryzyko: banner, 112, prawnik | **SPEŁNIONE** |
| E2E Chromium | **SPEŁNIONE** — 57/57 domyślnie i z `--workers=1` |
| A11y WCAG 2.2 AA | **CZĘŚCIOWO** — axe 0 na stronach objętych E2E, 360/768/1440 sprawdzone w przeglądarce; brak screen readera i 200% zoom |
| Wydajność: search < 300 ms, akt < 1 s | **CZĘŚCIOWO** — wyszukiwanie ms; brak LCP/cold start |
| Security: auth, CSRF, SSRF, rate limit, PII | **CZĘŚCIOWO** — brak backendu (CSRF/SSRF N/A), audit 0, szyfrowanie; brak CSP w repo |
| 50 wzorów, min. 20 oficjalnych | **CZĘŚCIOWO** — 563 redakcyjnych, 0 oficjalnych |
| 200 wniosków na każdy akt | **NIESPEŁNIONE** — 563 łącznie |
| Testy wzorów, disclaimer, watermark, brak auto-send | **SPEŁNIONE** dla 563 wzorów; DOCX nie otwierany w Wordzie |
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
5. Podziału `search.json` i pomiaru cold startu (bundle JS podzielony w sesji 4; `search.json` 7,9 MB nadal w całości).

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

Wzory na akt (katalog, stan 2026-12-06, cel programu 200; liczba wzorów cytujących dany akt): KPK 69/200, KPC 62/200, KPA 56/200, KC 54/200, KP 52/200, KRO 45/200, Ordynacja podatkowa 42/200, KKW 42/200, KK 27/200, KSH 27/200, prawo przedsiębiorców 23/200, PPSA 10/200, KKS 10/200, KPKW 9/200, KW 8/200, system ubezpieczeń społecznych 6/200, prawo o ruchu drogowym 6/200, prawa konsumenta 5/200, Konstytucja 5/200, dostęp do informacji publicznej 4/200, UODO 4/200, Kodeks morski 3/200, Kodeks wyborczy 3/200, prawo lotnicze 3/200. Jeden wzór może cytować kilka aktów, więc suma przekracza 563.

**Luki sesji 3:**
- Nowe wzory nie mają przeglądu prawnika. Council #4 wymaga go przed produkcją, zwłaszcza dla pism terminowych karnych i rodzinnych.
- Brak etykiety „przejrzany / nieprzejrzany”, daty stanu korpusu przy wzorze i kanału „zgłoś błąd”. Te zmiany wymagają decyzji właściciela (adres zgłoszeń, operator).
- Brak wzorów na mediację i separację: art. 183¹ KPC i 61¹ KRO nie są osobnymi rekordami w korpusie.
- Zdublowane starsze wzory (np. `odwolanie-decyzja` i `adm-odwolanie-od-decyzji`) wymagają scalenia.
- Opłaty sądowe zawsze „sprawdź aktualny przepis”, bo ustawy o kosztach sądowych nie ma w korpusie.
- Główny chunk 769 kB nadal przekracza ostrzeżenie Vite (500 kB).

## 7. Sesja 4 (2026-12-05) — przed i po

Liczby „po” z generatora (`npm run coverage` → `docs/TEMPLATE_COVERAGE.md`, `npm test`, `npx playwright test`, `npm run build`).

| Miara | Przed (a5e3819) | Po |
| --- | ---: | ---: |
| Wzory pism | 137 | 151 (−11 scalonych duplikatów, +25 partii 4) |
| Procedury | 45 | 54 (+9) |
| Przekierowania starych id | 0 | 11 |
| Wzory z etykietą przeglądu i datą stanu korpusu | 0 | 151 (przejrzane: 0) |
| Testy Vitest | 71 | 98 |
| Testy E2E | 31 | 48 |
| Strony z axe (0 naruszeń) | 13 | 19 |
| Główny chunk JS | 769 kB | 38,5 kB (dane i vendor w osobnych chunkach: data-templates 425 kB, data-guides 94 kB, vendor-react 262 kB, vendor-docx 171 kB — ten ostatni tylko na stronie wzoru) |

**Wzory na akt (n/200), przed → po.** Ta sama miara co w katalogu: wzór liczony raz na każdy cytowany akt.

| Akt | Przed | Po |
| --- | ---: | ---: |
| KPK | 32/200 | 32/200 |
| KPC | 14/200 | 22/200 |
| KPA | 26/200 | 21/200 |
| KC | 8/200 | 17/200 |
| KP | 17/200 | 16/200 |
| Ordynacja podatkowa | 8/200 | 12/200 |
| KRO | 5/200 | 11/200 |
| KKW | 6/200 | 6/200 |
| KSH | 3/200 | 6/200 |
| Prawo przedsiębiorców | 4/200 | 6/200 |
| KPKW | 5/200 | 5/200 |
| PPSA | 5/200 | 5/200 |
| Ustawa o systemie ubezpieczeń społecznych | 5/200 | 5/200 |
| Ustawa o prawach konsumenta | 6/200 | 4/200 |
| KK | 3/200 | 3/200 |
| Dostęp do informacji publicznej | 3/200 | 2/200 |
| KW | 1/200 | 1/200 |
| UODO | 1/200 | 1/200 |
| Konstytucja, Prawo o ruchu drogowym | 0/200 | 0/200 |

Spadki (KPA, KP, prawa konsumenta, informacja publiczna) wynikają ze scalenia duplikatów, nie z usunięcia czynności: każdy stary adres przekierowuje do następcy. RODO (EUR-Lex, poza korpusem): 4 wzory, w tym 3 bez aktu z korpusu.

**Co zrobiono:**
1. Scalono 11 par duplikatów (ta sama czynność, ten sam adresat). Następca nigdy nie ma niższego ryzyka — `praca-wypowiedzenie-pracownika` podniesiono do `high`, bo taki był stary wzór. Test unikalności czynności zgłasza pary o zawierających się tytułach; jedyny wyjątek (pozew o zapłatę ↔ zachowek) ma uzasadnienie w teście.
2. Partia 4: 25 wzorów (9 KC, 6 KRO, 5 KSH/Prawo przedsiębiorców, 5 Ordynacja) i 9 procedur. 10 terminów jest testowanych przez porównanie z treścią artykułu w korpusie, nie z samym istnieniem artykułu.
3. Etykieta „przejrzany / nieprzejrzany przez prawnika” i filtr w katalogu. „Przejrzany” bez recenzenta i daty to błąd danych (wyjątek), nie status.
4. Data stanu korpusu przy każdym wzorze (adres tekstu jednolitego, stan prawny, data pobrania) — w UI i w DOCX. Skrypt `npm run isap:diff` (tylko raport).
5. Katalog pogrupowany po kategorii (zwinięte grupy, filtr rozwija).
6. Podział bundla: `manualChunks` (dane wzorów, procedur i biblioteki w osobnych plikach). Strona główna zostaje w głównym pliku — wersja z leniwą stroną główną (13,5 kB) zawieszała pierwsze ładowanie w E2E na zimnym starcie; diagnoza w `docs/GROWTH_LOG.md` (wpis 10).
7. Po Council #6: `ChunkErrorBoundary` — przy nieudanym pobraniu chunka komunikat i „Spróbuj ponownie” zamiast pustej strony.
8. Na decyzję właściciela: menu „Więcej” w nawigacji poniżej 600 px (opis niżej).

**Uwaga:** głosy Council #6 dostały liczbę 13 kB i informację o 3 niepowodzeniach E2E; po radzie poprawiono przyczynę niepowodzeń (wynik: 38,5 kB, 3 zimne przebiegi 40/40). Werdykt się nie zmienia.

**Werdykt Council #6:** lokalne demo TAK, publiczna beta NIE, produkcja NIE. Warunki bety: operator, polityka prywatności, naprawa parsera KRO (art. 5–40), sprawdzenie nowelizacji KSH i Ordynacji dla artykułów cytowanych w partii 4. Warunek produkcji: przegląd prawnika (zdanie odrębne Skeptica: zacząć od 10–15 najczęstszych wzorów i zamrozić przyrost treści w sesji 5).

**Nawigacja na 360 px — wdrożona po zgodzie właściciela.** Wcześniej 9 linków zawijało się w 3 wiersze (ok. 1/3 wysokości ekranu przy 360×780). Teraz poniżej 600 px: 4 linki najczęstszych zadań (Szukaj, Procedury, Katalog pism, Terminy) w jednym wierszu (44 px) i menu „Więcej” (`<details>`) z pozostałymi pięcioma. Menu zamyka się po przejściu na stronę i klawiszem Escape (fokus wraca na „Więcej”); aktywna strona z menu podkreśla „Więcej”, a czytnik ekranu słyszy jej nazwę. Od 600 px nawigacja bez zmian (test E2E sprawdza 9 linków w dotychczasowej kolejności przy 1440 px). Nazwy i kolejność linków bez zmian. Testy: `e2e/nav-mobile.spec.ts` (6, w tym axe przy otwartym menu).

**Luki sesji 4:**
- Żaden wzór nie przeszedł przeglądu prawnika (0/563). Etykieta to uczciwa informacja, nie mitygacja.
- Czynny żal pominięty: Kodeksu karnego skarbowego nie ma w korpusie.
- ~~W korpusie brakuje art. 5–40 KRO~~ — naprawione w parserze `fetch-corpus.mjs`; KRO ma 184 artykuły, art. 41 nie zawiera już tekstu 5–40. Wzory majątkowe mogą cytować pełny zakres.
- Raport ISAP (`docs/ISAP_DIFF.md`): 0 nowszych tekstów jednolitych, ale 17 aktów ma nowelizacje datowane po dacie stanu tekstu w korpusie, m.in. KSH (5) i Ordynacja podatkowa (10) — oba używane w partii 4. Przed produkcją trzeba sprawdzić, czy cytowane artykuły się nie zmieniły.
- **Sprawdzone (`node scripts/amendment-check.mjs` → `docs/AMENDMENT_CHECK.md`):** parser poleceń zmian w 60 nowelizacjach (57 odczytanych, 3 do ręcznego sprawdzenia: 2 zmiany Konstytucji, 1 wyrok TK). Artykuły KSH i Ordynacji cytowane w partii 4 **nie** są zmieniane; jedyne trafienie partii 4 to art. 17 KPC (dodany pkt 4⁶; wzory cytują pkt 1). **Do aktualizacji** — 13 trafień w zmiany już obowiązujące, w starszych wzorach i procedurach: Ordynacja art. 14b, 67a, 75, 77, 81, 81b; KP art. 94; KPK art. 87; PPSA art. 53; dostęp do informacji publicznej art. 10; ustawa o systemie ubezpieczeń społecznych art. 50; KPC art. 17. Przyszłe zmiany: KKW art. 43la (2027-06-03), KPK art. 81a (2026-12-18), Ordynacja art. 67a (2027-01-01).
- Korpus przechowuje najwyżej 400 powiązań na akt; dla 7 aktów lista jest obcięta, więc raport nie wyznacza „nowych” nowelizacji, tylko te po dacie stanu.
- Rękojmia z KC tylko dla kupującego niebędącego konsumentem; zakup od osoby prywatnej opisany jako „sprawdź z prawnikiem”.
- Właściwość sądu przy rozdzielności majątkowej i uchyleniu uchwały — „sprawdź w KPC”, bo nie da się jej jednoznacznie wyprowadzić z cytowanych artykułów.
- Pokrycie kodu testami nie zmierzone (brak `@vitest/coverage-v8`; nie dodano zależności bez zgody).
- Mechanizm zawieszania leniwego chunka na pierwszym ekranie (Chromium + `vite preview` na Windows) nie jest w pełni wyjaśniony: serwer odpowiada w ~10 ms na `curl`, a hipoteza service workera została obalona eksperymentem. Obejście: strona główna w głównym pliku; inne trasy pozostają leniwe, a `ChunkErrorBoundary` pokazuje komunikat, jeśli chunk się nie wczyta.
- ~~Przewijanie w poziomie na telefonach~~ — poprawione po zgodzie właściciela: `/akty` (+41 px, niełamliwy adres ELI w tabeli), `/akty/kpa` (+504 px, sklejone ciągi tekstu z PDF), `/szukaj` (+64 px, `flex-wrap` w filtrach kolumnowych), a przy 320 px pasek nawigacji (+18 px). Test `e2e/mobile-overflow.spec.ts` sprawdza 15 stron przy 320 i 360 px.

## 8. Jak uruchomić

```bash
npm install
npm run corpus
npm run dev
npm test
npx playwright test
npm run build
```

Wymagany `pdftotext` (Poppler) w PATH. Katalog `docs/` zawiera rejestr, audyty, ADR, threat model i ten raport.

## 9. Sesja 5 (2026-12-05) — graf powiązań

**Dostarczono:** `npm run graph -- --force`; **2 459 węzłów i 6 533 krawędzi** (pełne listy nowelizacji, bez limitu 400; po dodaniu podstawa_wzoru w partii 5), każda z cytatem i datą stanu korpusu; [GRAPH.md](GRAPH.md), [GRAPH.json](GRAPH.json), [diagram hierarchii](graph/hierarchy.html), [analiza graphify](graphify/GRAPH_REPORT.md); panel „Powiązane akty” na stronie aktu; 22 testy Vitest grafu i panelu, 4 testy E2E. `public/corpus` i `public/sources.json` bez zmian.

**Luki:**

- precyzję sprawdził tylko autor na próbkach (45 i 40 krawędzi) względem tekstu korpusu, nie PDF i nie prawnik; po ostatniej zmianie reguł nie było trzeciej próbki;
- 13 odesłań nierozstrzygniętych; „tej ustawy” i skróty zdefiniowane w akcie nierozwiązane;
- indeks górny sklejony z numerem może wskazać inny istniejący artykuł;
- kwalifikacja par materialne ↔ procesowe i większość relacji lex specialis: nieustalona — wymaga prawnika;
- KRO art. 5–40 naprawione (184 artykuły). Pozostałe dziury w numeracji sprawdzone względem PDF w [CORPUS_GAPS.md](CORPUS_GAPS.md): żaden brakujący numer nie występuje w źródłowym PDF, więc to prawdopodobnie uchylenia, nie błąd parsera. Nadal wymaga to potwierdzenia w ISAP.
- E2E domyślnie: 52/52 w 31,5 s; `--workers=1`: 52/52. Uprzednia niestabilność nie wystąpiła po naprawie korpusu. Szczegóły: [VERIFICATION.md](VERIFICATION.md).

## 10. Sesja 6 (2026-12-05) — komentarze do artykułów

**Dostarczono:** panel „Komentarz i źródła” przy każdym artykule, stronę `/komentarze` z pokryciem per akt, dwa generatory (`npm run commentaries`, `npm run open-commentary`) i testy integralności.

**Warstwa otwarta:** **9 656 z 9 685 artykułów** ma komentarz z projektu Open Commentary (Apache-2.0). To opracowanie adwokata z użyciem AI, bez recenzji naukowej; źródło wtórne. 29 artykułów nie ma komentarza otwartego. Szczegóły i atrybucja: [OPEN_COMMENTARY.md](OPEN_COMMENTARY.md), `public/open-commentary/NOTICE.md`, `public/licenses/Apache-2.0.txt`.

**Warstwa ekspercka:** **31 artykułów z konkretnym wskazaniem źródła** (12 eksperckich, 8 urzędowych, 11 orzecznictwa), **163 tylko z zakresem publikacji**, **9 491 bez źródła**; 216 mapowań źródło–artykuł. Szczegóły: [COMMENTARIES.md](COMMENTARIES.md), decyzja: [ADR 0006](ADR/0006-komentarze.md).

**Zasada:** nie kopiujemy płatnych publikacji i nie generujemy komentarzy na żywo. Zakres publikacji nie jest liczony jako komentarz do artykułu. Brak wpisu jest widoczny jako luka. Warstwy są rozdzielone w UI i statystykach.

**Luki:**

- 29 artykułów nie ma komentarza otwartego; 9 491 nie ma konkretnego wskazania eksperckiego — pełne pokrycie eksperckie wymaga licencji (LEX, Legalis, C.H. Beck) i przeglądu prawnika;
- komentarz otwarty jest źródłem wtórnym i może nie uwzględniać najnowszych nowelizacji i orzecznictwa;
- cytaty eksperckie pochodzą z opisów źródeł, nie z pełnych tez; nie zastępują lektury publikacji;
- firecrawl nie był dostępny (brak klucza i MCP), więc nie pobrano nowych źródeł płatnych.

**Bramki:** Vitest 197/197; E2E 57/57 domyślnie i z `--workers=1`; axe 0 na `/komentarze` i stronie aktu; unslop 0; `audit:skills` 48/48. Szczegóły: [VERIFICATION.md](VERIFICATION.md).

## 13. Kanał ZK/AS — scalony z master

**Dostarczono:** osobny projekt usług telekomunikacyjnych dla zakładów karnych i aresztów śledczych: `services/ivr-gateway`, `services/billing`, `packages/provider-contracts`, `openapi/ivr.yaml`, dokumentacja (`docs/ZK_TELEPHONY.md`, `BILLING.md`, `IVR_SCRIPT.md`, `PILOT_ZK.md`, `PRIVACY_DPIA.md`, `THREAT_MODEL_ZK.md`, `RUNBOOK_ZK.md`, `VERIFICATION_ZK.md`, `ADR/0007`).

**Zasady:** brak omijania monitoringu i reżimu ZK/AS; brak obietnicy poufności; cena przed naliczeniem; brak danych kartowych; brak LLM w czasie połączenia; billing provider-agnostic (CDR plikowy i REST); 52/52 skille ZK.

**Bramki ZK:** `npm run verify:zk` — typecheck usług, **38/38 testów**, `audit:skills:zk` **52/52**. To nie jest wdrożenie produkcyjne: brak operatora, umów z ZK/AS, DPIA po stronie administratora i przeglądu prawnego.

**Scalenie:** `master` zawiera 563 wzorów i kanał ZK/AS. Wcześniejsze commity ZK były na `zk-telephony`; merge przeniósł je do `master` bez utraty partii 5–7.

## 14. Warstwa skarg osadzonych — partia 9

**Dostarczono:** 16 wzorów opisujących pełny obieg skargi, wniosku i prośby: od skargi na traktowanie, warunki bytowe i opiekę zdrowotną, przez termin 7 dni, pozostawienie bez rozpoznania, uzasadnienie decyzji i sposób załatwienia, po sędziego penitencjarnego, przedstawiciela, korespondencję z obrońcą, skargę międzynarodową, potwierdzenie złożenia pisma, skargę na komisję penitencjarną, zawiadomienie o przestępstwie, powództwo cywilne i petycję do RPO.

**Research:** `docs/PRISON_COMPLAINTS.md` zbiera publiczne dane o skali (36–41 tys. skarg rocznie w latach 2014–2018, 12–14% osadzonych, ok. 1% skarg zasadnych), cztery filtry z art. 6 § 3 KKW, termin 7 dni z art. 6 § 4 KKW oraz praktykę RPO i TK. Wzory cytują wyłącznie akty z korpusu; rozporządzenie wykonawcze z 14.09.2022 r. (Dz.U. 2022 poz. 1960) jest przywołane jako wskazówka, nie jako podstawa w `legalBasis`.

**Bramki:** Vitest **197/197**, w tym `src/data/batch9.test.ts` (7 testów) i `src/data/batch10.test.ts` (7 testów). E2E i build bez zmian. Kolejka przeglądu: **563 wzorów, 0 przejrzanych, 189 high**.

## 16. ETPC w katalogu i Helsińska Fundacja Praw Człowieka

**Partie 10 i 11 — 17 wzorów ETPC.** `batch10-etpc.ts` obejmuje szkic skargi, wniosek o środek tymczasowy Rule 39, pomoc prawną, odwołanie do Wielkiej Izby, wykładnię, wznowienie, sprostowanie, przywrócenie na listę, ugodę, uwagi do Komitetu Ministrów, anonimizację i pełnomocnictwo. `batch11-etpc2.ts` dodaje priorytet, rozprawę, słuszne zadośćuczynienie, wycofanie skargi i uchylenie Rule 39. Kategoria `Prawa człowieka` jest nowa w katalogu.

Cytacje tych wzorów nie udają aktów z polskiego korpusu: mają `actSlug: ''` i `sourceUrl` do oficjalnej Konwencji lub Regulaminu ETPC. Testy `batch10.test.ts` i `batch11.test.ts` sprawdzają je względem allowlisty artykułów i numerów Rules, żeby nie dopuścić do wymyślonych przepisów. To świadome rozszerzenie modelu poza korpus — bez zmiany 24 aktów i bez mieszania prawa polskiego z EKPC.

**Helsińska Fundacja Praw Człowieka.** `docs/HFHR.md` opisuje status organizacji, sześć działów, pomoc prawną listowną, Program Interwencji Prawnej, litygację strategiczną, Program Niewinność, dział migracyjny, monitoring legislacyjny, edukację i WATCH DOCS. Zawiera dane za 2024 r. (1 442 sprawy, 876 nowych, 52 interwencje w 39 sprawach, 13 spraw więźniów, 6 skarg do ETPC), kontakty i procedurę wysyłania pism. Dokument pokazuje różnicę między HFPC, RPO, sądem, ETPC i adwokatem.

## 15. ETPC — mapa wszystkich procedur

**Dostarczono:** `docs/ETPC_PROCEDURES.md` — analiza 30 dróg proceduralnych przed Europejskim Trybunałem Praw Człowieka i wokół jego orzeczeń: skarga indywidualna i międzypaństwowa, filtr Rule 47, formacje (1 / 3 / 7 / 17 sędziów), dopuszczalność, środek tymczasowy Rule 39, komunikacja, ugoda, deklaracja jednostronna, wyrok, słuszne zadośćuczynienie, wyrok pilotażowy, wykładnia, wznowienie, sprostowanie, skreślenie i przywrócenie, nadzór Komitetu Ministrów, art. 46 § 3–5, opinie doradcze art. 47–49 i Protokół 16, pomoc prawna, interwencja trzecia, priorytety, publikacja.

**Dane:** statystyki 2025/2026 (31 800 skarg allocated w 2025 r., 53 450 pending na koniec 2025 r.; 33 550 allocated i 59 800 pending na 31.10.2026), Polska 3 650 pending na 30.09.2026, 1 812 spraw rozstrzygniętych w 2025 r. i 162 orzeczenia pod nadzorem Komitetu Ministrów. Źródła: Regulamin 15.09.2025, Practical Guide 31.08.2026, raport roczny 2025, profil Polski 2026, dokumenty Komitetu Ministrów.

**Zasada:** to dokument analityczny, nie formularz i nie porada prawna. Konwencja i Regulamin nie są w korpusie aktów, dlatego wzory ETPC mają cytacje zewnętrzne z allowlistą zamiast `actSlug` z korpusu. Istniejący `karne9-kkw-skarga-miedzynarodowa` opisuje krajową drogę z art. 103 KKW, a nie samą skargę do Trybunału.

## 17. UI, wdrożenie statyczne i benchmark 200 stron

**UI:** strona główna ma nową sekcję **„Wybierz sytuację”** z sześcioma wejściami zadaniowymi: zatrzymanie, mandat, sprawa karna, pismo z urzędu, osadzony, wzór pisma. To odpowiedź na benchmark: użytkownicy nie szukają „aktu”, tylko rozwiązania swojej sytuacji. Sekcja jest przed „Cztery drogi”, nie zastępuje wyszukiwarki i nie zmienia istniejącej hierarchii.

**Wdrożenie:** dodano `netlify.toml`, `vercel.json`, `public/_redirects`, `public/_headers` i `public/robots.txt`. Build jest statyczny; fallback SPA `/* → /index.html` obsługuje deep linki. Nagłówki bezpieczeństwa są na poziomie hosta. Publiczny adres nie został uruchomiony, bo brak operatora, danych rejestrowych i konta hostingowego.

**Benchmark:** `scripts/analyze-sites.mjs` próbuje 200 publicznych stron i zapisuje `docs/UI_BENCHMARK_200.json` oraz `docs/UI_BENCHMARK_200.md`. Odpowiedziało 140 (70%). Sygnały: viewport 97%, `<nav>` 89%, wyszukiwarka 41%, jeden `h1` 61%, JSON-LD 43%, skip link 36%. Raport zawiera 12 obserwacji jakościowych i wdrożone wnioski. To benchmark metadanych, nie zrzuty ekranu ani audyt wydajności.

**Bramki:** Vitest **197/197**, E2E **58/58**, build PASS, unslop 0. Nowy test E2E sprawdza przejście „Zatrzymała mnie policja” → procedura zatrzymania.

## 18. Kontekst orzeczniczy wszystkich wzorów

**Zakres:** każdy z **563 wzorów** ma jawny stan kontekstu orzeczniczego: `opisany` (co najmniej jedno publiczne rozstrzygnięcie podobnego instrumentu) albo `brak` (nie opisano publicznej sprawy). To nie jest ocena skuteczności ani przegląd prawny.

**Wynik:** **15/563** wzorów ma opisane sprawy: `etpc-szkic-skargi`, `etpc-wniosek-srodek-tymczasowy`, `etpc-wniosek-o-sluszne-zadoscuczynienie`, `karne9-kkw-skarga-traktowanie`, `karne9-kkw-skarga-warunki-bytowe`, `karne9-kkw-skarga-opieka-zdrowotna`, `karne-dozor-elektroniczny`, `praca5-pozew-przywrocenie-do-pracy`, `adm-skarga-na-bezczynnosc`, `cyw-pozew-zachowek`, `rod-zmiana-alimentow`, `karne-warunkowe-zwolnienie`, `kons-reklamacja-7a`, `rodo-skarga-77`, `pod-odwolanie-220`. Pozostałe **548** mają jawny brak opisu, nie „negatywne rozstrzygnięcie”.

**Źródła:** HUDOC (W.W. przeciwko Polsce, 31842/20, 11.07.2024; Orchowski przeciwko Polsce, 17885/04, 22.10.2009; Piechowicz przeciwko Polsce, 20071/07, 17.04.2012); publiczny opis interwencji HFPC w sprawie dozoru elektronicznego (28.05.2020); Sąd Najwyższy (II PSK 79/24, 03.06.2025; I CSK 2625/25, 10.02.2026); NSA (III OSK 2195/22, 13.06.2024); Sąd Rejonowy w Lipsku (III RC 5/24, 08.11.2024, utrzymane w mocy co do wysokości); Sąd Okręgowy w Sieradzu (III Kow 543/18, 11.07.2018) i Sąd Okręgowy w Słupsku (III Kow 1984/13, 06.03.2014) — udzielone warunkowe zwolnienia; Sąd Rejonowy w Radomiu (I C 291/24, 21.06.2024) — konsument wygrał po odrzuconej reklamacji; NSA (III OSK 1632/24, 12.02.2025) — bezczynność Prezesa UODO w rozpoznaniu skargi; NSA (II FSK 1897/23, 05.07.2024) — uchylenie decyzji Szefa KAS w sprawie CIT. Każdy wpis mówi, co pokazuje i czego nie dowodzi.

**UI:** strona wzoru pokazuje sekcję „Opisane rozstrzygnięcia” z ostrzeżeniem, że to nie jest przegląd wzoru; wzory bez wpisu pokazują jawny komunikat „Brak opisanych publicznych rozstrzygnięć”. Status przeglądu prawnego pozostaje **0/563**.

**Bramki:** Vitest **201/201** (nowy `case-anchors.test.ts`), E2E **59/59**, build PASS, unslop 0. Raport pokrycia: `docs/CASE_ANCHORS.md`.

## 19. Warunkowe zwolnienia — mapa procedury i rejestr źródeł

**Zakres:** osobny dokument `docs/PAROLE.md` porządkuje art. 77–82 KK i art. 159–164 KKW: przesłanki, minimalną część kary, blokadę po odmowie, posiedzenie, zażalenie, okres próby, dozór, obowiązki, odwołanie zwolnienia i skutki art. 82 KK. Każdy przepis pochodzi z korpusu (KK stan od 2026-09-27, KKW od 2026-09-02, pobrane 2026-12-05).

**Rejestr źródeł:** `scripts/research-parole.mjs` skanuje **9 685 artykułów** z 24 aktów w `public/corpus/acts/*.json`. Wynik: **47 trafień** (w tym przepisy rdzeniowe) i **9 zewnętrznych źródeł** otwartych i opisanych. Manifest: `docs/PAROLE_SOURCES.json`; podsumowanie: `docs/PAROLE_SOURCES.md`. **Ważne:** 9 685 to rekordy artykułów ustaw, a nie 9 685 niezależnych stron internetowych.

**Case anchors:** wzór `karne-warunkowe-zwolnienie` ma dwa publiczne postanowienia o udzieleniu zwolnienia: Sąd Okręgowy w Sieradzu (III Kow 543/18, 11.07.2018) i Sąd Okręgowy w Słupsku (III Kow 1984/13, 06.03.2014). Oba mówią, co pokazują i czego nie dowodzą. Dane osobowe skazanych są pominięte. Wzór dozoru elektronicznego ma dodatkowo SA w Krakowie (II AKzw 979/23, 05.09.2023) — uchylenie odmowy zezwolenia na dozór; to inny instrument niż warunkowe zwolnienie.

**Council:** trzy głosy (Skeptyk, Pragmatysta, Krytyk) zgodziły się, że „5 000 źródeł” i „50 skills” nie są dowodem jakości. Artefakt ma być audytowalny, a nie udawać głębokie przeczytanie tysięcy stron. Dlatego liczymy osobno: przeskanowane rekordy korpusu, otwarte źródła zewnętrzne i potwierdzone rozstrzygnięcia. Status przeglądu prawnego pozostaje **0/563**.

**Bramki:** Vitest **201/201**, E2E **59/59**, build PASS, unslop 0. Nowy generator: `node scripts/research-parole.mjs`.

## 20. Audyt dowodów i filtr kontekstu orzeczniczego

**Audyt:** `scripts/audit-evidence.mjs` sprawdza bez sieci, czy każda cytacja rozwiązuje się do artykułu w korpusie albo do zewnętrznego źródła HTTPS, oraz czy każdy case anchor ma URL, datę ISO, sygnaturę, wynik, „co pokazuje” i „czego nie dowodzi”. Raport: `docs/EVIDENCE_AUDIT.md`.

**Wynik:** 563 wzory, **1 560 cytacji**, **15 wzorów z anchorem**, **0 błędów**. Wysokie ryzyko: **189** wzorów, z czego **12** ma anchor, a **177** ma jawny brak opisu. To nie lista „przegranych” — brak opisu oznacza brak publicznie opisanego rozstrzygnięcia.

**Audyty źródłowe:** `corpus:verify` potwierdza strukturę 24 aktów i 9 685 artykułów; `audit:anchors` sprawdza 15 linków; `audit:citations` porównuje próbkę artykułów z PDF-ami z `.tmp`, a `audit:gaps` sprawdza dziury numeracji. `audit:sources` ponownie otwiera próbkę źródeł i sprawdza cytaty (5/5 linków, 2/5 cytatów automatycznie; reszta jawnie ręczna). Gdy PDF-ów brak, oba audyty PDF kończą się kodem 1 i **nie nadpisują** swoich raportów — brak źródła nie może wyglądać jak wynik 0/0 ani jak „brak w PDF”.

**UI:** katalog ma filtr „Kontekst orzeczniczy” (`z-opisem` / `bez-opisu`) i etykietę przy wzorze. Dzięki temu 15 wzorów z dowodem jest osiągalnych, a 548 bez dowodu pozostaje jawnie oznaczonych. Pod filtrem jest komunikat, że brak opisu nie jest decyzją negatywną.

**Kolejka przeglądu:** `docs/REVIEW_QUEUE.md` ma pełny podział: 15 wzorów z anchorem, 12 wysokiego ryzyka z anchorem i 177 wysokiego ryzyka bez anchora. Pierwsza 30-tka zaczyna od wysokiego ryzyka bez anchora, posortowana po kategorii. To lista pracy, nie ocena jakości.

**Druk:** strona wzoru ma `print-only` kartę „Przed złożeniem — karta kontrolna” z organem, terminem, załącznikami, checklistą i informacją, że ePapug nie składa, nie podpisuje i nie wysyła pisma. Karta nie dodaje nowych twierdzeń prawnych.

**Bramki:** Vitest **202/202** (nowy test filtra), E2E **61/61** (nowy test karty), build PASS, unslop 0. Nowe komendy: `npm run audit:evidence`, `npm run review:queue`.

## 21. Etapy budowania i audyt linków anchorów

**Dokumentacja etapów:** `docs/BUILD_STAGES.md` opisuje 11 etapów: fundament, korpus 9 685 artykułów, model wzoru, partie 1–4, skalowanie do 563, więziennictwo/ETPC/HFPC, UI i wdrożenie, warstwa anchorów, audyt dowodów, pętla autonomiczna i jawny stan końcowy. Każdy etap ma cel, artefakty, bramki i ograniczenia.

**Audyt linków:** `scripts/audit-anchor-links.mjs` sprawdził **15/15** URL-i anchorów. Wszystkie odpowiedziały **HTTP 200**; **0** twardych błędów (404/5xx). Raport: `docs/ANCHOR_LINKS.md` i `.json`. To audyt dostępności, nie audyt prawny; 403/429 byłyby blokadą bota, nie brakiem źródła.

**Bez zmian w katalogu:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie prawnym. Nowa komenda: `npm run audit:anchors`.

## 22. Moje sprawy — pliki i lokalna analiza

**Funkcja:** w `/sprawy` można dodać plik do sprawy. ePapug czyta tekst **lokalnie w przeglądarce** i pokazuje wstępną analizę: typ dokumentu, sygnały, możliwe daty i kwoty, neutralne kolejne kroki oraz linki do katalogu i kalkulatora terminów.

**Formaty:** TXT, MD, CSV, JSON, PDF (pierwsze 20 stron) i DOCX. Obrazy są przyjmowane jako załącznik, ale **bez OCR** — użytkownik widzi jawne ograniczenie i może wkleić treść ręcznie. Limit 10 MB. W sejfie zapisujemy wyciąg tekstu i analizę, nie oryginalny plik.

**Analiza:** deterministyczne reguły słów kluczowych dla **124 typów dokumentów w 13 obszarach**: karne i wykonawcze, więziennictwo, cywilne, rodzinne, praca i ZUS, administracja, podatki, gospodarcze, egzekucja, konsument, RODO, ETPC i dokumenty użytkownika. Pełna lista: `docs/DOCUMENT_TAXONOMY.md`. Każdy wynik ma poziom pewności i stałe zastrzeżenie: **to tylko informacja, nie porada prawna**. Przy niskiej pewności użytkownik wybiera typ ręcznie z listy pogrupowanej po obszarach. Aplikacja nie ocenia szans, nie przewiduje wyniku i nie wysyła plików.

**Prywatność:** brak żądania HTTP z treścią pliku; sejf AES-GCM; dziennik zdarzeń bez treści. Dokumentacja: `docs/CASES_FILES.md` i `docs/DOCUMENT_TAXONOMY.md`.

**Testy plików:** E2E obejmuje plik tekstowy, prawdziwy DOCX (generowany przez `docx`), prawdziwy PDF (generowany przez `pdf-lib`), ręczny wybór typu i obraz bez OCR z wklejoną treścią. Każdy test sprawdza analizę i zastrzeżenie; obraz potwierdza też fallback „wklej treść”.

**Druk sprawy:** zapisana sprawa ma przycisk „Drukuj sprawy” i `print-only` kartę z tytułem, terminem, notatką, plikami, analizą i zastrzeżeniem. Druk ukrywa formularz, nawigację i przyciski. E2E sprawdza to w trybie `print`.

**OCR:** `docs/OCR_ANALYSIS.md` opisuje wykonalność bez wdrożenia. OCR może działać lokalnie, ale domyślnie pobiera worker, rdzeń WASM i model z CDN; pełna lokalność wymaga self-hostingu. Szacowany pierwszy OCR ~17 MB. Nie dodano zależności — potrzebna decyzja właściciela.

**Bramki:** Vitest **231/231** (20 testów analizy plików, test dokumentu prywatności, 6 testów audytu linków), E2E **83/83** (17 testów plików, 9 stron axe), build PASS, unslop 0, audit:evidence 0 błędów. Stan katalogu bez zmian: 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

## 23. Obszar: prawa rodzicielskie i dziecko z niepełnosprawnością (2026-12-07)

**Zakres:** nowa kolekcja, **13 procedur**, **14 wzorów**, **10 nowych aktów** w korpusie (razem **34 akty / 10 811 artykułów**) oraz rejestr **1 200 orzeczeń SAOS**. Szczegóły: [`CHILDREN.md`](CHILDREN.md).

**Źródła:** każde z 1 200 orzeczeń zostało otwarte przez publiczne API SAOS i zapisane z URL, sądem, sygnaturą, datą, statusem HTTP, SHA-256 i cytatem ≤300 znaków. Losowa próba **120/120** przeszła ponowne otwarcie, porównanie hasha i cytatu ([`CHILDREN_SOURCES_AUDIT.md`](CHILDREN_SOURCES_AUDIT.md)). To **jeden typ źródła** — orzecznictwo, nie raporty, nauka, NGO ani pełne teksty traktatów. Nie deklarujemy „1000 źródeł” jako bazy prawa.

**Bezpieczeństwo:** trzy wzory o nieodwracalnych skutkach (zawiadomienie o przemocy, władza rodzicielska, kontakty w pieczy) mają **twardą blokadę eksportu DOCX/PDF** do przeglądu prawnego. Pozostałe są widoczne jako „wzór redakcyjny — nieprzejrzany”. Aplikacja nie wysyła i nie podpisuje pism. Dane o zdrowiu są minimalizowane; wzory nie zbierają diagnozy ani ICD.

**Status prawny:** **0 z 577** wzorów po przeglądzie prawnika. Wcześniejsze 0/563 pozostaje prawdziwe; 14 nowych wzorów również nie ma recenzenta. To nie jest porada prawna.

**Bramki:** tsc PASS, Vitest **241/241**, build PASS, E2E **87/87**, unslop 0, `audit:evidence` 0 błędów, `audit:docs-links` 0 martwych linków, `corpus:verify` 34 akty / 10 811 artykułów / 0 ostrzeżeń, `audit:children-sources` 120/120, `audit:skills:children` 26/26. Raport: [`VERIFICATION_CHILDREN.md`](VERIFICATION_CHILDREN.md).

**Czego nadal nie ma:** przeglądu prawnika, operatora i regulaminu produkcji, pełnych tekstów konwencji haskiej i ONZ w korpusie, źródeł pozarzeczniczych. Wdrożenie publiczne i merge do `master` wymagają zgody właściciela.
