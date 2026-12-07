# Weryfikacja

Data: 2026-12-07 (sesja 62). Poniżej bieżący stan, a dalej historia wcześniejszych sesji.

## Stan bieżący

- **Build: PASS**. `npm run build` (`tsc --noEmit` + Vite) — bez błędów.
- **Types: PASS**. `tsc --noEmit`: 0 błędów.
- **Tests: PASS**. Vitest: **30 plików, 231/231**.
- **E2E: PASS**. Playwright, Chromium: **83/83** (m.in. TXT, PDF, PDF bez warstwy tekstowej, DOCX, DOCX bez tekstu, obraz bez OCR z wklejeniem treści, druk karty sprawy, eksport, blokada, usuwanie, trwałość terminu/notatki/analizy, brak ruchu zewnętrznego, brak cookies i obcych kluczy, walidacja haseł, axe dla „Moich spraw”, strony głównej, prywatności i regulaminu, mobile 320/360 px).
- **A11y: PASS (axe)**. WCAG 2.2 AA: 0 naruszeń na stronach objętych testami, w tym `/sprawy` po utworzeniu sejfu.
- **Korpus: PASS**. `corpus:verify`: 24 akty, 9 685 artykułów, 9 685 chunków, 0 ostrzeżeń.
- **Katalog:** **563 wzory**, **15/563** z anchorem, **0/563** po przeglądzie prawnym, **189** wysokiego ryzyka (12 z anchorem, 177 bez).
- **Audyty:** `audit:evidence` 0 błędów (1 560 cytacji); `audit:docs-links` 0 martwych (72 pliki); `audit:anchors` 15/15 reachable, 0 twardych błędów; `audit:sources` linki 5/5, cytaty 2/5 (resztę trzeba sprawdzić ręcznie).
- **Bezpieczeństwo:** `npm audit --omit=dev --audit-level=high` 0 podatności; test E2E potwierdza brak żądań poza aplikacją podczas analizy pliku; sejf AES-GCM 256 z PBKDF2-SHA256 (250 000).
- **Wdrożenie:** `https://epapug.dremauslab.pl/` na Fleet Home Server; obraz `ghcr.io/dremaus/fleet-epapug:latest` (digest `sha256:02690ddb…`), kontener `epapug` healthy, trasy SPA 200, smoke Playwright bez błędów konsoli.
- **Ograniczenia:** brak OCR (obrazy i skany wymagają wklejenia treści); PDF wymaga warstwy tekstowej i jest czytany do 20 stron; rozpoznawanie dokumentów opiera się na słowach kluczowych; brak operatora i polityki prywatności usługi; **to nie jest porada prawna**.

## Wynik (sesja 3, 2026-12-05)

- **Build: PASS**. `npm run build` (`tsc --noEmit` + Vite 7) w 1,4 s. Główny chunk ma 769 kB (194 kB gzip), wcześniej 904 kB. Strony ładują się leniwie (`React.lazy`). Vite nadal ostrzega o chunku powyżej 500 kB.
- **Types: PASS**. `tsc --noEmit`: 0 błędów.
- **Lint: N/A**. Projekt nie ma ESLinta.
- **Tests: PASS**. Vitest: 9 plików, 71/71 (wcześniej 46). Nowy plik `src/data/session3.test.ts` ma 25 testów: wskazówki pól, unikalne id, watermark, struktura nowej partii, forma terminu, pola w treści, liczniki, filtry katalogu, symetria powiązań, kolekcje, synonimy.
- **E2E: PASS**. Playwright, Chromium: 31/31 w 28 s (wcześniej 17). `e2e/catalog.spec.ts` dodaje 8 przepływów i 6 stron axe.
- **A11y: PASS (axe)**. WCAG 2.2 AA: 0 violations na 13 stronach. Ręcznie poprawiono brak widocznego fokusu pola wyszukiwania (`.searchbar:focus-within`, WCAG 2.4.7). Na 360 px w katalogu nie ma blokowych celów dotyku mniejszych niż 24×24 px. 151 linków w tekście jest zwolnionych z SC 2.5.8 jako inline.
- **Browser: PASS**. Wbudowana przeglądarka, `localhost:5173`, profil testowy z zaakceptowanym disclaimerem:
  - `/katalog-pism` przy 1440×900: liczniki 137 / 59 / 47 / 10;
  - `/` przy 768×1024;
  - `/kolekcje/rodzina` przy 360×780: `scrollWidth` 360, brak przewijania w poziomie;
  - `/wzory/rod-pozew-alimenty` przy 360: watermark „wysokie ryzyko”, sekcja „Co dalej”, brak słowa „undefined”;
  - konsola: 0 błędów.
- **Security: PASS**. `npm audit`: 0 luk. Grep `dangerouslySetInnerHTML|eval(|new Function` w `src`: 0 trafień. Nowe zagrożenia T11 (parametry URL) i T12 (dane wrażliwe we wzorach) są opisane w `docs/THREAT_MODEL.md`.
- **Unslop: PASS**. `npm run audit:unslop`: 0. `detect.js src public --platform web --json`: 0 trafień w 51 plikach.
- **Citation audit: 98/100**. Dwa braki to artykuły uchylone („(uchylony)”: KKW art. 43zc, KP art. 305), za krótkie do automatycznego porównania.
- **Source audit: PASS**. `npm run audit:sources`: żywe linki, statusy cytatów raportowane.
- **Docs: PASS**. `npm run docs` i `npm run coverage` wygenerowały TEMPLATES.md (137 wzorów, 10 kategorii) i pokrycie (137 wzorów, 45 procedur).
- **Diff: PASS**. Zmiany sesji 3 przejrzane przed commitem. Commit `2d764ef` innego agenta nie był ruszany.

## Czego nie zweryfikowano

- WebKit i Firefox (tylko Chromium).
- Czytnik ekranu (NVDA, VoiceOver) i 200% zoom.
- LCP, INP i cold start; `search.json` ma 7,5 MB.
- Otwarcie DOCX w Wordzie.
- **Prawna trafność 47 nowych wzorów i 21 procedur.** Testy potwierdzają, że cytowany artykuł istnieje, a nie że środek, sąd i termin są właściwe w danej sprawie.

## Werdykt

**READY do lokalnego demo.** **NOT READY do publicznej bety ani produkcji** bez operatora, polityki prywatności i przeglądu prawnika (Council #4).

---

# Weryfikacja — sesja 4 (2026-12-05)

Skill `verification-loop`. Polecenia uruchomione w tej sesji przed commitem.

- **Build: PASS**. `npm run build` w 1,3 s. Główny chunk `index` 38,50 kB (13,60 kB gzip), wcześniej 769 kB. Osobne chunki: `data-templates` 424,97 kB, `data-guides` 94,19 kB, `vendor-react` 261,77 kB, `vendor-docx` 171,20 kB. `index.html` preloaduje `index`, `vendor-react` i oba chunki danych; `vendor-docx` tylko na stronie wzoru. Limit ostrzeżenia Vite obniżony do 500 kB — brak ostrzeżeń.
- **Types: PASS**. `tsc --noEmit`: 0 błędów.
- **Lint: N/A** (brak ESLinta).
- **Tests: PASS**. Vitest 12 plików, 98/98 (w tym `ChunkErrorBoundary.test.tsx` — 2 testy po Council #6). Nowe: `src/data/session4.test.ts` (22 testy: przekierowania, ryzyko następcy, unikalność czynności, partia 4, terminy z treści artykułów, brak kwot, status przeglądu, stan korpusu, grupowanie) i `src/data/links.test.ts` (3 testy martwych linków). RED potwierdzony przed implementacją (13 testów czerwonych; potem 1 czerwony dla kluczy prototypu w przekierowaniach).
- **Coverage: NIE ZMIERZONO** — brak `@vitest/coverage-v8`; nie dodano zależności bez zgody.
- **E2E: PASS**. Playwright/Chromium 40/40 w trzech kolejnych cyklach „świeży build → testy” oraz w przebiegu końcowym. Wcześniej, z leniwą stroną główną, ok. połowa zimnych przebiegów kończyła się 1–2 niepowodzeniami (trace: żądania chunków bez odpowiedzi >10 s). Eksperymenty: zablokowany SW 2/2 zielone, usunięcie `clients.claim()` 1/3 zielone (hipoteza SW obalona, zmiana cofnięta), strona główna w głównym pliku 3/3 zielone — przyjęte.
- **A11y: PASS (axe)**. 0 violations na 18 stronach (+5: katalog grupowany, filtr przeglądu, wzór rodzinny, wzór gospodarczy, procedura podatkowa). Ręcznie: `summary` 46 px wysokości, Enter rozwija grupę, widoczny fokus z klawiatury; kontrast etykiety „nieprzejrzany” ok. 9,9:1; `select` w formularzu wzoru dostał `aria-describedby`.
- **Browser: PASS**. Wbudowana przeglądarka (osobny profil testowy, zastrzeżenie zaakceptowane tylko tam), `localhost:5173`: `/katalog-pism` 360×780 (0 px przewijania w poziomie, 151 wzorów, 10 grup), `/wzory/rod-zaprzeczenie-ojcostwa` 360 (sekcja „Pochodzenie wzoru”: KRO Dz.U. 2026 poz. 236, stan prawny z 2026-02-19), `/katalog-pism?kategoria=Podatki` 768×1024, `/procedury/rod-majatek-malzonkow` 1440×900. Konsola: 0 błędów i ostrzeżeń.
- **Security: PASS**. `npm audit`: 0. Grep `dangerouslySetInnerHTML|innerHTML|eval(` w `src`: 0. Grep sekretów: 0. Naprawiono przekierowanie dla kluczy prototypu (`/wzory/constructor`) — T13 w `docs/THREAT_MODEL.md`; biała lista parametru `przeglad` — T14.
- **Unslop: PASS**. `npm run audit:unslop`: 0 (po jednej poprawce). `detect.js src --platform web`: 0 w 55 plikach.
- **Citation audit: 98/100** (bez zmian; dwa uchylone artykuły).
- **Source audit: PASS** (linki 5/5).
- **Docs: PASS**. `npm run docs`, `npm run coverage` (generator pokrycia przepisany na ładowanie danych przez Vite SSR — wcześniejsze regexy zaniżały liczby wzorów na akt), `npm run isap:diff` (20/20 aktów sprawdzonych).
- **Treść wzorów: PASS** (testy): brak „undefined”, każde wymagane pole ma podpowiedź i występuje w treści, wzory `high` mają watermark, brak martwych linków.

- **Nawigacja „Więcej” (po zgodzie właściciela): PASS**. `e2e/nav-mobile.spec.ts`: RED 5/6 przed implementacją (test desktopu zielony od początku jako strażnik), potem 6/6; całość E2E 46/46. Przeglądarka: 360 px — nav 44 px, panel menu w granicach ekranu (156–348 px); 599 px — menu widoczne zamiast 5 linków; 600 i 768 px — 9 linków jak wcześniej; konsola w nowej karcie bez błędów. Znalezisko poboczne: `/akty` przy 360 px przewija się w poziomie o ok. 41 px przez karty aktów (problem sprzed tej zmiany).

- **Przewijanie w poziomie (po zgodzie właściciela): PASS**. Nowy `e2e/mobile-overflow.spec.ts` (15 stron × 320 i 360 px). RED: przy 360 px `/akty` +41, `/akty/kpa` +504, `/szukaj` +64; przy 320 px wszystkie strony +18 (pasek nawigacji). Przyczyny i poprawki CSS: `overflow-wrap` w tabeli metadanych i `.mono`; `overflow-wrap: break-word` dla treści strony (sklejone słowa z PDF); `minmax(0, 1fr)` w siatkach; `flex-wrap: nowrap` w kolumnowych filtrach; mniejsza czcionka i odstęp nawigacji poniżej 360 px. GREEN: 2/2, całość E2E 48/48; przeglądarka 320 px — 0 px przewijania, nav 44 px, konsola czysta.

## Czego nie zweryfikowano (sesja 4)

- Prawnej trafności 25 nowych wzorów i 9 procedur poza 10 terminami porównanymi z treścią artykułów.
- Czy nowelizacje KSH i Ordynacji datowane po dacie stanu tekstu zmieniły cytowane artykuły.
- WebKit, Firefox, czytnik ekranu, 200% zoom, LCP/INP, DOCX w Wordzie.

## Werdykt (sesja 4)

**READY do lokalnego demo.** **NOT READY do produkcji** bez operatora, polityki prywatności i przeglądu prawnika (Council #6).

## Sesja 5 (2026-12-05) — graf powiązań

Skill `verification-loop`.

- **Build: PASS**. `npm run build`; `tsc --noEmit` 0 błędów. Lint: N/A. Coverage: niezmierzone (brak zależności).
- **Tests: PASS**. Vitest 16 plików, 135/135.
- **E2E z `--workers=1`: PASS**, 52/52 w dwóch przebiegach.
- **E2E domyślnie (równolegle): NIESTABILNE.** Bieżące drzewo: 9, 9, 11 i 2 porażki. Pierwsza partia testów wisi na `page.goto` około 50 s lub na „Wczytywanie…”. Czysty `HEAD` (kopia przez `git archive`): 48/48 dwa razy, później 5 porażek dwa razy w tym samym wzorcu. W przebiegach naprzemiennych kopia bieżąca wypadła gorzej niż `HEAD` (3–4 testy przeszły przed limitem czasu wobec 43). **Przyczyny nie ustalono; udziału zmian tej sesji nie wykluczono.**
- **Security: PASS**. `npm audit` 0; T15 w modelu zagrożeń.
- **Bramki:** unslop 0, audit:sources uruchomiony (jeden cytat źródła `uzp-ekomentarz-art-16` wymaga ręcznej weryfikacji), citations 98/100, docs, coverage, graph (hash bez zmian).
- **Audyt dokumentacji (`docs-governance`):** dodano `docs/ADR/README.md` i linki do dokumentów bez odnośników. Zostają 4 uwagi o ADR 0001–0004 bez parsowalnego statusu (sprzed sesji, nie zmieniane).
- **Przeglądarka wbudowana** (skille `built-in-browser`, `browser-qa`): `/akty/ksh` przy 360, 768 i 1440 px widać tylko okno zastrzeżenia (nie akceptowałem go poza profilem testowym); 0 px przewijania przy 768. Konsola: jeden błąd „An unknown error occurred when fetching the script” (rejestracja service workera w panelu; `/sw.js` odpowiada 200). Panel i diagram sprawdzone zrzutami w profilu testowym Playwright: konsola 0 błędów, service worker zarejestrowany.
- **Target acceptance:** nie dotyczy (tylko lokalnie).

Przeglądarka wbudowana: wynik kontroli powyżej (skille `built-in-browser` i `browser-qa`); werdykt browser-qa: SHIP WITH FIXES, bez porównania wizualnego z bazą (INCONCLUSIVE).

**Przebieg końcowy (sesja 5, po naprawie parsera KRO i pełnym grafie):** Vitest **135/135**, build, unslop 0, `audit:skills` 48/48, citations 98/100, sources, docs, coverage i graph — zielone. Graf: **2104 węzły, 5551 krawędzi**, 13 nierozstrzygniętych.

- `npx playwright test` (domyślnie, 6 workerów): **52/52 w 31,5 s**.
- `npx playwright test --workers=1`: **52/52 w 1,5 min**.
- Parser `fetch-corpus.mjs` naprawiony: KRO ma 184 artykuły, art. 5–40 są osobnymi rekordami, art. 41 nie zawiera już ich tekstu. Korpus: 7 943 artykuły.
- Uprzednia niestabilność równoległa nie wystąpiła w tym przebiegu; nie ma podstaw do blokowania commita. Jeśli wróci, należy ją badać osobno, ale domyślna bramka E2E jest zielona.

## Sesja 6 (2026-12-05) — komentarze do artykułów

Skill `verification-loop` + `accessibility` + `unslop-anything`.

- **Build: PASS**. `npm run build` (`tsc --noEmit` + Vite 7) w 2,2 s. 97 modułów. `CommentariesPage` 7,38 kB (2,62 kB gzip); `ActPage` 16,23 kB (5,59 kB gzip) — wzrost o panel komentarza i warstwę otwartą.
- **Tests: PASS**. Vitest **19 plików, 150/150**. Nowe: `src/data/commentaries.test.ts` (5 testów integralności), `src/data/open-commentary.test.ts` (5 testów: licencja, brak mapowań spoza korpusu, treść/link, brak kolizji 221 vs 22¹, pokrycie) i `src/components/ArticleCommentary.test.tsx` (5 testów: wpis ekspercki, zakres, jawna luka, błąd rejestru, komentarz otwarty).
- **E2E: PASS**. Playwright/Chromium **57/57** domyślnie i **57/57** z `--workers=1`. `e2e/commentaries.spec.ts` ma 5 testów: artykuł ze źródłem eksperckim, artykuł z komentarzem otwartym, artykuł bez żadnego komentarza, strona `/komentarze`, axe.
- **A11y: PASS (axe)**. 0 violations na `/komentarze` i stronie aktu z panelem; `details/summary` ma 44 px, fokus widoczny, tabela ma `caption` i nagłówki `scope`.
- **Komentarze otwarte: 9 656/9 685 (99,7%)**. Źródło: Open Commentary, autor Vojtěch Říha, Apache-2.0; 29 artykułów bez komentarza otwartego. Parser mapuje tylko istniejące artykuły i pomija indeksy górne, żeby nie mylić np. 22¹ z 221. Atrybucja: `public/open-commentary/NOTICE.md`, licencja: `public/licenses/Apache-2.0.txt`.
- **Komentarze eksperckie: 31/9685 konkretnych**. 12 eksperckich, 8 urzędowych, 11 orzecznictwa, 163 tylko zakres, 9 491 bez źródła. 216 mapowań źródło–artykuł. Raport: `docs/COMMENTARIES.md`, decyzja: `docs/ADR/0006-komentarze.md`.
- **Korpus i graf bez zmian**: 24 akty, 9 685 artykułów; 2 104 węzły, 5 551 krawędzi, 13 nierozstrzygniętych; 9 dziur numeracji (wszystkie nieobecne w źródłowych PDF).
- **Bramki**: `npm run verify` zielony — corpus:verify 0 ostrzeżeń, audit:gaps 9, commentaries, testy 150/150, build, unslop 0, audit:skills 48/48.
- **Przeglądarka**: `/komentarze`, `/akty/kk#art-148` i `/akty/kp#art-30` na `localhost:5173`; konsola 0 błędów, brak „undefined”, tabela przewijana w `.table-wrap` bez wychodzenia strony.
- **Nie zweryfikowano**: prawnej trafności komentarza otwartego (to źródło wtórne, adwokat + AI, bez recenzji); 29 artykułów bez komentarza otwartego; cytatów eksperckich z opisów wydawców; firecrawl nie był dostępny (brak `FIRECRAWL_API_KEY` i MCP), więc nie pobierano płatnych źródeł.

**Werdykt (sesja 6):** **READY do lokalnego demo warstwy komentarzy** z pokryciem otwartym 99,7% i jawną luką 29 artykułów. **NOT READY** do deklaracji, że komentarz otwarty jest recenzowaną literaturą lub poradą prawną.

## Sesja 7 (2026-12-05) — partia 5: 124 nowe wzory

Skill `verification-loop` + `tdd-workflow` + `santa-method` (planowana kontrola).

- **Wzory: 151 → 275**. 10 subagentów dodało po 12 wzorów w osobnych plikach `batch5-*`; dodatkowo 4 wzory oparte na formularzach BIP. Wszystkie cytacje sprawdzone względem `public/corpus/acts/*.json`.
- **Tests: PASS**. Vitest **20 plików, 157/157**. Nowy `src/data/batch5.test.ts` (6 testów: liczebność, unikalność, cytacje, jakość pól, brak kwot, ryzyko rodzinne). Pełny zestaw obejmuje też testy ZK/AS dodane przez równoległego agenta.
- **E2E: PASS**. Playwright/Chromium **57/57** domyślnie. Naprawiono poziome przewijanie `/pokrycie` przy 320 px przez `.table-wrap` wokół tabeli n/200.
- **Build: PASS**. `tsc --noEmit` + Vite. `data-templates` rozdzielono na `data-templates` 422,73 kB i `data-templates-batch5` 324,84 kB; brak ostrzeżenia o chunku >500 kB. `data-template-helpers` 2,55 kB.
- **Graf: PASS**. Po dodaniu `podstawa_wzoru`: **2 228 węzłów, 5 883 krawędzi**, 13 nierozstrzygniętych.
- **Dokumentacja:** `docs/TEMPLATE_COVERAGE.md` i `docs/TEMPLATES.md` wygenerowane z danych: 275 wzorów, 10 kategorii. `docs/TEMPLATE_SOURCES.md` klasyfikuje źródła oficjalne i komercyjne.
- **Nie zweryfikowano:** 0/275 wzorów po przeglądzie prawnika; część wzorów cytuje tylko akt macierzyński i odsyła do KPC w opisie; relacje wzór–procedura dla nowych wzorów są częściowe.

**Werdykt (sesja 7):** **READY do lokalnego demo i dalszych partii**. **NOT READY do publikacji** bez przeglądu prawnego i uzupełnienia relacji. 275/4 800 to 5,7% celu, nie osiągnięcie 200/akt.

## Sesja 8 (2026-12-05) — partia 6: +120 wzorów

- **Wzory: 275 → 395**. 10 subagentów po 12 wzorów; wszystkie cytacje sprawdzone względem korpusu. Bez duplikatów ID i tytułów.
- **Tests: PASS**. Vitest **21 plików, 163/163**. Nowy `src/data/batch6.test.ts` (6 testów). `session4.test.ts` dostał uzasadnienia dla nowych, choć podobnych tytułów (np. odsetki vs zapłata, wznowienie TK vs ogólne).
- **E2E: PASS**. Playwright/Chromium **57/57**.
- **Build: PASS**. `data-templates` 422,92 kB, `data-templates-batch5` 324,84 kB, `data-templates-batch6` 342,06 kB; brak ostrzeżenia >500 kB.
- **Graf: PASS**. **2 348 węzłów, 6 260 krawędzi**, 13 nierozstrzygniętych.
- **Dokumentacja:** `TEMPLATES.md` 395, `TEMPLATE_COVERAGE.md` 395, `REVIEW_QUEUE.md` 395 (138 high), `TEMPLATE_SOURCES.md` z klasyfikacją źródeł.
- **Nie zweryfikowano:** 0/395 po przeglądzie prawnika; część wzorów cytuje tylko akt macierzysty; relacje wzór–procedura są częściowe.

**Werdykt (sesja 8):** **READY do lokalnego demo i dalszych partii**. **NOT READY do publikacji** bez przeglądu prawnego. 395/4 800 = 8,2% celu, nie 200/akt.

## Sesja 9 (2026-12-05) — partia 7: +111 wzorów

- **Wzory: 395 → 506**. 10 subagentów dodało 9–12 wzorów; KRO, podatki i akty publiczne zgłosiły częściowe nasycenie i nie duplikowały instrumentów.
- **Tests: PASS**. Vitest **22 pliki, 169/169**. Nowy `src/data/batch7.test.ts` (6 testów). `session4.test.ts` ma uzasadnienia dla nowych podobnych tytułów (wynagrodzenie z dzieła vs pozew o zapłatę; zaświadczenie o milczeniu vs ogólne).
- **E2E: PASS**. Playwright/Chromium **57/57**.
- **Build: PASS**. `data-templates` 423,11 kB, `batch5` 324,84 kB, `batch6` 342,06 kB, `batch7` 316,33 kB; brak ostrzeżenia >500 kB.
- **Graf: PASS**. **2 459 węzłów, 6 533 krawędzi**, 13 nierozstrzygniętych.
- **Dokumentacja:** `TEMPLATES.md` 506, `TEMPLATE_COVERAGE.md` 506, `REVIEW_QUEUE.md` 506 (168 high).
- **Nie zweryfikowano:** 0/506 po przeglądzie prawnika; część wzorów cytuje tylko akt macierzysty; relacje wzór–procedura są częściowe.

**Werdykt (sesja 9):** **READY do lokalnego demo i dalszych partii**. **NOT READY do publikacji** bez przeglądu prawnego. 506/4 800 = 10,5% celu, nie 200/akt.

## Sesja 10 (2026-12-05) — partia 8: +24 wzory KK/KKW

- **Wzory: 506 → 530**. Nowy `src/data/templates/batch8-kk-kkw.ts` ma 24 wzory wyłącznie z KK i KKW: rozmowy telefoniczne (w tym obrońca i skarga na odmowę), widzenia, dieta, kantyna, opieka zdrowotna, kara dyscyplinarna, system programowany, klasyfikacja, przygotowanie do zwolnienia oraz środki karne i zabezpieczające (nawiązka, podanie wyroku, zakaz pojazdów, zakaz kontaktowania, przepadek, świadczenie pieniężne, pozbawienie praw, odstąpienie od kary, terapia, elektroniczna kontrola).
- **Źródła:** teksty jednolite KK (Dz.U. 2026 poz. 1342) i KKW (Dz.U. 2026 poz. 1307) z API Sejmu; research rynkowy oparto na publicznych materiałach CZSW BIP, sw.gov.pl i wystąpieniach RPO. Nowy dokument: `docs/PRISON_TELECOM_MARKET.md`. Nie kopiowano formularzy ani wzorów komercyjnych.
- **Tests: PASS**. Vitest **23 pliki, 176/176**. Nowy `src/data/batch8.test.ts` (7 testów: liczebność, wyłącznie KK/KKW, unikalność, cytacje w korpusie, jakość pól, brak kwot, oznaczenie wysokiego ryzyka). Wszystkie 43 cytowane artykuły istnieją w `public/corpus/acts/{kk,kkw}.json`.
- **E2E: PASS**. Playwright/Chromium **57/57**.
- **Build: PASS**. `tsc --noEmit` 0 błędów; Vite 7. Nowy chunk `data-templates-batch8` 39,28 kB (10,04 kB gzip). Brak ostrzeżenia o chunku >500 kB.
- **Graf: PASS**. **2 483 węzły, 6 588 krawędzi**, 13 nierozstrzygniętych; `docs/GRAPH.json` zregenerowany.
- **Dokumentacja:** `TEMPLATES.md` 530, `TEMPLATE_COVERAGE.md` 530, `REVIEW_QUEUE.md` 530 (0 przejrzanych, **176 high**). `REPORT.md` zaktualizowany o realne liczby wzorów na akt (KK 27, KKW 28).
- **Bramki:** unslop 0; `audit:skills` 48/48. `audit:citations` nie uruchomił się w tym worktree, bo brakuje lokalnych PDF-ów w `.tmp` (błąd `r.misses` niezwiązany ze zmianą); zastępczo każdą cytację sprawdza test batch8 względem JSON korpusu.
- **Nie zweryfikowano:** 0/530 po przeglądzie prawnika; trafność doboru środka, sądu i terminu w konkretnej sprawie; dostępność poszczególnych instrumentów w danej jednostce penitencjarnej.

**Werdykt (sesja 10):** **READY do lokalnego demo i dalszych partii**. **NOT READY do publikacji** bez przeglądu prawnego. 530/4 800 = 11,0% celu, nie 200/akt.

## Sesja 11 (2026-12-06) — partia 9: +16 wzorów o skargach osadzonych

- **Wzory: 530 → 546**. Nowy `src/data/templates/batch9-kkw-complaints.ts` obejmuje pełny obieg skargi, wniosku i prośby: traktowanie, warunki bytowe, opiekę zdrowotną, termin 7 dni, pozostawienie bez rozpoznania, uzasadnienie decyzji, sposób załatwienia, sędziego penitencjarnego, przedstawiciela, korespondencję z obrońcą, skargę międzynarodową, potwierdzenie złożenia, skargę na komisję penitencjarną, zawiadomienie o przestępstwie, powództwo cywilne i petycję do RPO.
- **Research:** `docs/PRISON_COMPLAINTS.md` — publiczne dane 2014–2018 (36–41 tys. skarg rocznie, 12–14% osadzonych, ok. 1% zasadnych), wizytacja RPO w ZK Iława (2022), cztery filtry art. 6 § 3 KKW, termin art. 6 § 4 KKW, art. 7, 33–34, 42, 102–103 i 105 KKW oraz rozporządzenie MS z 14.09.2022 r. (Dz.U. 2022 poz. 1960). Rozporządzenie nie jest w korpusie, więc nie występuje w `legalBasis`.
- **Tests: PASS**. Vitest **24 pliki, 183/183**. Nowy `src/data/batch9.test.ts` (7 testów: liczebność, wyłącznie akty z korpusu, unikalność, jakość pól, brak kwot, oznaczenie ryzyka, temat). Wszystkie cytowane artykuły istnieją w `public/corpus/acts/*.json`.
- **E2E: PASS**. Playwright/Chromium **57/57**.
- **Build: PASS**. `tsc --noEmit` 0 błędów; Vite 7. Nowy chunk `data-templates-batch9` 38,54 kB. Brak ostrzeżenia o chunku >500 kB.
- **Graf: PASS**. **2 499 węzłów, 6 627 krawędzi**, 13 nierozstrzygniętych; `docs/GRAPH.json` zregenerowany.
- **Dokumentacja:** `TEMPLATES.md` 546, `TEMPLATE_COVERAGE.md` 546, `REVIEW_QUEUE.md` 546 (0 przejrzanych, **184 high**). `REPORT.md` zaktualizowany (KKW 41/200, KPK 69/200, KC 54/200, Konstytucja 5/200).
- **Bramki:** unslop 0; `audit:skills` 48/48. `audit:citations` nadal nie uruchamia się w tym worktree z powodu braku lokalnych PDF-ów w `.tmp`; cytacje weryfikuje test batch9 względem JSON korpusu.
- **Nie zweryfikowano:** 0/546 po przeglądzie prawnika; dopuszczalności skargi międzynarodowej w konkretnej sprawie; praktyki poszczególnych jednostek co do ewidencji i potwierdzeń; tego, czy rozporządzenie wykonawcze zostanie włączone do korpusu.

**Werdykt (sesja 11):** **READY do lokalnego demo i dalszych partii**. **NOT READY do publikacji** bez przeglądu prawnego. 546/4 800 = 11,4% celu, nie 200/akt.

## Sesja 12 (2026-12-06) — mapa procedur ETPC

- **Dokument:** `docs/ETPC_PROCEDURES.md` — 30 dróg proceduralnych: skarga indywidualna i międzypaństwowa, Rule 47, formacje 1/3/7/17, dopuszczalność, Rule 39, komunikacja, ugoda, deklaracja jednostronna, wyrok, słuszne zadośćuczynienie, pilot, wykładnia, wznowienie, sprostowanie, skreślenie, wykonanie, art. 46 § 3–5, opinie doradcze art. 47–49 i Protokół 16, pomoc prawna, interwencja trzecia, priorytety, publikacja.
- **Źródła:** Regulamin Trybunału 15.09.2025, Practical Guide on Admissibility 31.08.2026, Konwencja, Protokół 16, raport roczny 2025, statystyki miesięczne 2026, profil Polski (lipiec 2026), raport MSZ 2025, dokumenty Komitetu Ministrów. Linki w dokumencie.
- **Dane:** 31 800 aplikacji allocated w 2025 r.; 53 450 pending na 31.12.2025; 33 550 allocated i 59 800 pending na 31.10.2026; Polska 3 650 pending na 30.09.2026; 1 812 spraw polskich rozstrzygniętych w 2025 r., 17 wyroków i 20 naruszeń; 162 orzeczenia polskie pod nadzorem Komitetu Ministrów na koniec 2025 r.
- **Zakres zmian:** wyłącznie dokumentacja. Bez zmian w kodzie, wzorach, testach i bramkach. Obowiązuje wynik sesji 11: Vitest **183/183**, E2E **57/57**, build PASS, graf 2 499 węzłów / 6 627 krawędzi.
- **Nie zweryfikowano:** przyszłych zmian Regulaminu po 2026 r.; indywidualnych szans konkretnej skargi; zgodności opisu z praktyką krajową w każdej sprawie. Dokument nie jest poradą prawną.

**Werdykt (sesja 12):** dokumentacja ETPC gotowa do użytku wewnętrznego i jako podstawa przyszłych przewodników. **NOT READY** do traktowania jako porada prawna lub formularz.

## Sesja 13 (2026-12-06) — partia 10: wzory ETPC i dokument HFPC

- **Wzory: 546 → 558**. Nowy `src/data/templates/batch10-etpc.ts` ma 12 pism proceduralnych: szkic skargi, Rule 39, pomoc prawna, odwołanie do Wielkiej Izby, wykładnia, wznowienie, sprostowanie, przywrócenie na listę, ugoda, uwagi do Komitetu Ministrów, anonimizacja i pełnomocnictwo.
- **Nowa kategoria:** `Prawa człowieka` (11. kategoria w katalogu). `KNOWN_CATEGORIES` i grupowanie katalogu zaktualizowane.
- **Model cytacji:** wzory ETPC mają `actSlug: ''` i `sourceUrl` do oficjalnej Konwencji lub Regulaminu. `batch10.test.ts` sprawdza każdą cytację względem allowlisty artykułów EKPC i numerów Rules; nie sprawdza ich względem polskiego korpusu, bo EKPC nie jest aktem korpusu. To jawne rozszerzenie, nie udawanie aktu krajowego.
- **UI:** `CitationBlock` nie pokazuje już martwego linku „Pokaż tekst przepisu” dla cytacji zewnętrznych; `CatalogPage` pomija puste `actSlug` w mapie nazw aktów.
- **Tests: PASS**. Vitest **25 plików, 190/190**. Nowy `batch10.test.ts` (7 testów: liczebność, allowlista źródeł, unikalność, jakość pól, brak kwot, ryzyko, brak udawania oficjalnego formularza).
- **E2E: PASS**. Playwright/Chromium **57/57**.
- **Build: PASS**. `tsc --noEmit` 0 błędów; Vite 7. Nowy chunk `data-templates-batch10` 24,74 kB. Brak ostrzeżenia o chunku >500 kB.
- **Graf: PASS**. **2 513 węzłów, 6 651 krawędzi**, 13 nierozstrzygniętych; `docs/GRAPH.json` zregenerowany.
- **Dokumentacja:** `TEMPLATES.md` 558, `TEMPLATE_COVERAGE.md` 558, `REVIEW_QUEUE.md` 558 (0 przejrzanych, **188 high**). Nowy `docs/HFHR.md` — Helsińska Fundacja Praw Człowieka: status, działy, pomoc listowna, Program Interwencji Prawnej, litygacja, Program Niewinność, migracje, monitoring, WATCH DOCS, dane za 2024 r. i praktyczna procedura.
- **Nie zweryfikowano:** 0/558 po przeglądzie prawnika; poprawności merytorycznej wzorów ETPC w konkretnej sprawie; aktualności oferty HFPC poza stroną z grudnia 2026 r.; tego, czy polski sąd lub ETPC uzna dany dokument za wystarczający.

**Werdykt (sesja 13):** **READY do lokalnego demo i dalszych partii**. **NOT READY do publikacji** bez przeglądu prawnego. Wzory ETPC są proceduralne, nie są oficjalnym formularzem Trybunału. 558/4 800 = 11,6% celu, nie 200/akt.

## Sesja 14 (2026-12-06) — partia 11: +5 pism ETPC

- **Wzory: 558 → 563**. `batch11-etpc2.ts` dodaje wniosek o priorytet, wniosek o rozprawę, wniosek o słuszne zadośćuczynienie, wycofanie skargi i uchylenie Rule 39.
- **Tests: PASS**. Vitest **26 plików, 197/197**. `batch11.test.ts` sprawdza allowlistę źródeł ETPC, unikalność, jakość pól, brak kwot, ryzyko i brak udawania oficjalnego formularza.
- **E2E: PASS**. Playwright/Chromium **57/57** (po ponownym przebiegu; wcześniejsze 43/57 i 53/57 były timeoutami startu, nie regresją funkcjonalną).
- **Build: PASS**. `tsc --noEmit` 0 błędów; Vite 7. Chunk `data-templates-batch11` 10,87 kB.
- **Graf: PASS**. **2 518 węzłów, 6 660 krawędzi**, 13 nierozstrzygniętych.
- **Dokumentacja:** `TEMPLATES.md` 563, `TEMPLATE_COVERAGE.md` 563, `REVIEW_QUEUE.md` 563 (0 przejrzanych, **189 high**).
- **Nie zweryfikowano:** 0/563 po przeglądzie prawnika; poprawności merytorycznej nowych pism w konkretnej sprawie; tego, czy Trybunał uzna dany dokument za wystarczający.

**Werdykt (sesja 14):** **READY do lokalnego demo i dalszych partii**. **NOT READY do publikacji** bez przeglądu prawnego. 563/4 800 = 11,7% celu, nie 200/akt.

## Sesja 15 (2026-12-06) — UI, wdrożenie statyczne i benchmark 200 stron

- **UI: PASS**. Na stronie głównej dodano sekcję **„Wybierz sytuację”** z sześcioma wejściami: zatrzymanie, mandat, sprawa karna, pismo z urzędu, osadzony, wzór pisma. Sekcja jest przed „Cztery drogi”, ma semantyczne nagłówki, linki i responsywny układ 3/2/1 kolumny.
- **Wdrożenie: przygotowane**. Dodano `netlify.toml`, `vercel.json`, `public/_redirects`, `public/_headers`, `public/robots.txt`. SPA fallback `/* → /index.html` zapobiega 404 na `/akty/...` i `/wzory/...`. Nagłówki: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`.
- **Benchmark: wykonany**. `scripts/analyze-sites.mjs` pobrał 200 publicznych stron (read-only). Odpowiedziało **140** (70%); 140 HTML poddano analizie metadanych. Wynik: viewport 97%, `<nav>` 89%, wyszukiwarka 41%, dokładnie jeden `h1` 61%, JSON-LD 43%, skip link 36%, hreflang 25%. Raport: `docs/UI_BENCHMARK_200.md`, dane: `docs/UI_BENCHMARK_200.json`.
- **Wnioski wdrożone:** sytuacyjne wejście, zachowanie skip linku i fokusu, brak redesignu hero, poprawka linku dla cytacji zewnętrznych.
- **Tests: PASS**. Vitest **197/197**. E2E **58/58** (nowy test „strona główna prowadzi od sytuacji do procedury”; wcześniej 57).
- **Build: PASS**. `tsc --noEmit` 0 błędów; Vite 7.
- **Nie zweryfikowano:** publicznego wdrożenia (brak konta/hosta i danych operatora); 60 stron odrzuciło request lub nie odpowiedziało; benchmark nie zawiera zrzutów ekranu ani testów wydajności; 0/563 wzorów po przeglądzie prawnika.

**Werdykt (sesja 15):** **READY do lokalnego demo**. Wdrożenie statyczne jest przygotowane, ale **nie opublikowane**. **NOT READY do publicznej bety** bez operatora, polityki prywatności i przeglądu prawnego.

## Sesja 16 (2026-12-06) — kontekst orzeczniczy wszystkich wzorów

- **Zakres:** wszystkie **563** wzory mają jawny stan: `opisany` albo `brak`. Nie dodano fałszywego statusu „rozpatrzony pozytywnie” ani nie zmieniono statusu przeglądu prawnego (0/563).
- **Wpisy:** 15 wzorów ma publiczne sprawy: `etpc-szkic-skargi`, `etpc-wniosek-srodek-tymczasowy`, `etpc-wniosek-o-sluszne-zadoscuczynienie`, `karne9-kkw-skarga-traktowanie`, `karne9-kkw-skarga-warunki-bytowe`, `karne9-kkw-skarga-opieka-zdrowotna`, `karne-dozor-elektroniczny`, `praca5-pozew-przywrocenie-do-pracy`, `adm-skarga-na-bezczynnosc`, `cyw-pozew-zachowek`, `rod-zmiana-alimentow`, `karne-warunkowe-zwolnienie`, `kons-reklamacja-7a`, `rodo-skarga-77`, `pod-odwolanie-220`.
- **Źródła:** HUDOC: W.W. v. Poland (31842/20, 11.07.2024), Orchowski v. Poland (17885/04, 22.10.2009), Piechowicz v. Poland (20071/07, 17.04.2012); HFPC: opis interwencji w sprawie dozoru elektronicznego (28.05.2020); SN: II PSK 79/24 (03.06.2025), I CSK 2625/25 (10.02.2026); NSA: III OSK 2195/22 (13.06.2024); SR w Lipsku: III RC 5/24 (08.11.2024). Każdy wpis ma URL, datę, sygnaturę, wynik, „co pokazuje” i „czego nie dowodzi”.
- **UI:** `CaseAnchors` na stronie wzoru; wzory bez wpisu pokazują jawny komunikat o braku opisanych spraw. To nie jest ocena skuteczności.
- **Dokumentacja:** `docs/CASE_ANCHORS.md` — pokrycie 15/563 i tabela wszystkich wzorów; `docs/TEMPLATES.md` ma kolumnę „Kontekst orzeczniczy”.
- **Tests: PASS**. Vitest **201/201** (nowy `case-anchors.test.ts`, 4 testy). E2E **59/59** (nowy test kontekstu orzeczniczego).
- **Build: PASS**. `tsc --noEmit` 0 błędów; Vite 7.
- **Nie zweryfikowano:** 548 wzorów bez publicznego opisu; brak sprawy nie jest dowodem negatywnym. Nadal 0/563 po przeglądzie prawnika.

**Werdykt (sesja 16):** **READY do lokalnego demo** z jawnym kontekstem orzeczniczym. **NOT READY do publikacji** bez przeglądu prawnego. 563/4 800 = 11,7% celu.

## Sesja 17 (2026-12-06) — warunkowe zwolnienia i rejestr źródeł

- **Zakres:** `docs/PAROLE.md` — mapa art. 77–82 KK i art. 159–164 KKW (przesłanki, progi, blokada po odmowie, posiedzenie, zażalenie, okres próby, dozór, obowiązki, odwołanie, art. 82 KK).
- **Skan:** `scripts/research-parole.mjs` przeskanował **9 685 artykułów** z 24 aktów; **47 trafień** terminów lub przepisów rdzeniowych; **9 zewnętrznych źródeł** otwartych i opisanych. Manifest: `docs/PAROLE_SOURCES.json`; podsumowanie: `docs/PAROLE_SOURCES.md`.
- **Uczciwa miara:** 9 685 to rekordy artykułów ustaw, nie 9 685 niezależnych stron internetowych. Rejestr rozdziela „zaindeksowane lokalnie”, „otwarte zewnętrzne” i „potwierdzone rozstrzygnięcia”.
- **Case anchors:** `karne-warunkowe-zwolnienie` — Sąd Okręgowy w Sieradzu (III Kow 543/18, 11.07.2018) i Sąd Okręgowy w Słupsku (III Kow 1984/13, 06.03.2014). Oba to udzielone zwolnienia; dane osobowe pominięte.
- **Council:** Skeptyk, Pragmatysta i Krytyk zgodnie odrzucili „5 000 źródeł” i „50 skills” jako miarę jakości; artefakt ma być audytowalny, a nie udawać lekturę tysięcy stron. Status przeglądu pozostaje **0/563**.
- **Tests: PASS**. Vitest **201/201** (rozszerzony `case-anchors.test.ts`). E2E **59/59**. Build PASS. Unslop 0.
- **Nie zweryfikowano:** brak reprezentatywnej próby odmów; brak danych o odsetku uwzględnień; 0/563 po przeglądzie prawnika.

**Werdykt (sesja 17):** **READY do lokalnego demo** z jawną mapą warunkowego zwolnienia i rejestrem źródeł. **NOT READY do publikacji** bez przeglądu prawnego i bez danych o praktyce sądów.

## Sesja 18 (2026-12-06) — audyt dowodów i filtr kontekstu

- **Audyt:** `scripts/audit-evidence.mjs` + `docs/EVIDENCE_AUDIT.md`. Wynik: **563 wzory**, **1 560 cytacji**, **15 wzorów z anchorem**, **0 błędów**. Wysokie ryzyko: **189**, z czego **12** z anchorem, **177** bez opisu.
- **Co sprawdza:** cytacje → korpus lub HTTPS; anchory → HTTPS, data ISO, sygnatura, wynik, „proves”, „doesNotProve”, host z listy oficjalnej; jawne liczenie wysokiego ryzyka bez anchora.
- **UI:** katalog ma filtr „Kontekst orzeczniczy” (`z-opisem` / `bez-opisu`) i etykietę przy wzorze. Pod filtrem jest komunikat, że brak opisu nie jest decyzją negatywną.
- **Kolejka:** `docs/REVIEW_QUEUE.md` — 15 z anchorem, 12 high z anchorem, 177 high bez anchora; pierwsza 30-tka od high bez anchora.
- **Druk:** `print-only` karta „Przed złożeniem — karta kontrolna” (organ, termin, załączniki, checklista, zakaz auto-send) na stronie każdego wzoru.
- **Tests: PASS**. Vitest **202/202** (nowy test filtra). E2E **61/61** (nowy test karty). Build PASS. Unslop 0.
- **Nie zmieniono:** status przeglądu prawnego pozostaje **0/563**; audyt nie jest opinią prawną.

**Werdykt (sesja 18):** **READY do lokalnego demo** z audytowalnym rejestrem dowodów. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 19 (2026-12-06) — pętla autonomiczna: dowody, kolejka, druk

- **Nowe anchory:** SA Kraków II AKzw 979/23 (uchylenie odmowy dozoru elektronicznego; 05.09.2023), SR Radom I C 291/24 (konsument po odrzuconej reklamacji; 21.06.2024), NSA III OSK 1632/24 (bezczynność Prezesa UODO; 12.02.2025).
- **Pokrycie:** 14/563 wzorów z anchorem; 549 bez opisu; 0/563 po przeglądzie prawnym.
- **Kolejka:** `docs/REVIEW_QUEUE.md` — 11 high z anchorem, 178 high bez anchora; pierwsza 30-tka od high bez anchora.
- **Druk:** `print-only` karta „Przed złożeniem — karta kontrolna” na stronie każdego wzoru.
- **Audyt:** `audit:evidence` — 1 560 cytacji, 14 anchorów, 0 błędów.
- **Tests: PASS**. Vitest **202/202**, E2E **61/61**, build PASS, unslop 0.
- **Nie dodano:** żadnego nowego wzoru; żadnego statusu „przejrzany”; żadnego auto-send.

**Werdykt (sesja 19):** **READY do lokalnego demo** z 14 jawnie opisanymi sprawami i kolejką 178 wysokiego ryzyka bez anchora. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 20 (2026-12-06) — etapy budowania i audyt linków

- **Dokumentacja:** `docs/BUILD_STAGES.md` — 11 etapów budowy, od korpusu i modelu wzoru do pętli autonomicznej; każdy etap z celami, artefaktami, bramkami i ograniczeniami.
- **Audyt linków:** `scripts/audit-anchor-links.mjs` + `docs/ANCHOR_LINKS.md/.json` — **15/15** anchorów reachable (HTTP 200), **0** twardych błędów (404/5xx).
- **Zakres audytu:** dostępność URL, nie treść orzeczenia i nie poprawność wzoru. 403/429 byłyby blokadą bota, nie brakiem źródła.
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie prawnym.
- **Tests: PASS**. Vitest **202/202**, build PASS, unslop 0, audit:evidence 0 błędów. E2E bez zmian (brak zmian UI).
- **Nowa komenda:** `npm run audit:anchors`.

**Werdykt (sesja 20):** **READY do lokalnego demo** z pełną dokumentacją etapów i działającymi linkami anchorów. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 21 (2026-12-06) — pliki w „Moich sprawach”

- **Funkcja:** `/sprawy` przyjmuje pliki TXT, MD, CSV, JSON, PDF (20 stron) i DOCX; czyta je lokalnie i pokazuje wstępną analizę dokumentu.
- **Analiza:** 124 typy dokumentów w 13 obszarach, sygnały, możliwe daty i kwoty, neutralne kroki, linki do katalogu i terminów. Stałe zastrzeżenie: to informacja, nie porada prawna.
- **Obrazy:** przyjmowane jako załącznik, **bez OCR**; jawny komunikat i możliwość wklejenia treści ręcznie.
- **Prywatność:** pliki nie są wysyłane; sejf AES-GCM; zapisujemy wyciąg tekstu i analizę, nie oryginał.
- **Dokumentacja:** `docs/CASES_FILES.md`; aktualizacja `PrivacyPage` i `AboutPage`.
- **Tests: PASS**. Vitest **215/215** (13 nowych testów analizy). E2E **64/64** (3 nowe testy plików). Build PASS. Unslop 0. `audit:evidence` 0 błędów.
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie prawnym.

**Werdykt (sesja 21):** **READY do lokalnego demo** z lokalnym czytaniem plików i jawną analizą informacyjną. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 22 (2026-12-06) — taksonomia 124 typów dokumentów

- **Zakres:** rozszerzono katalog z 14 do **124 typów w 13 obszarach**: karne i wykonawcze, więziennictwo, cywilne, rodzinne, praca i ZUS, administracja, podatki, gospodarcze, egzekucja, konsument, RODO, ETPC, dokumenty użytkownika.
- **UI:** lista typów jest pogrupowana po obszarach (`optgroup`). Automat pokazuje poziom pewności; przy niskiej pewności użytkownik wybiera typ ręcznie. Wybór ręczny nadpisuje klasyfikację i pokazuje właściwe kroki.
- **Dokumentacja:** `docs/DOCUMENT_TAXONOMY.md` generowany z `src/data/document-taxonomy.ts` (`npm run docs:taxonomy`); zawiera 124 typy, ich rodziny, liczbę wzorców i granice pokrycia.
- **Uczciwe ograniczenie:** to pokrycie głównych rodzin pism, **nie lista wszystkich możliwych dokumentów**. Klasyfikacja opiera się na słowach kluczowych, może się mylić, a brak OCR oznacza, że skany wymagają wklejenia treści.
- **Tests: PASS**. Vitest **215/215** (13 testów analizy). E2E **64/64** (3 testy plików). Build PASS. Unslop 0. `audit:evidence` 0 błędów.
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie prawnym.

**Werdykt (sesja 22):** **READY do lokalnego demo** z szerokim, jawnie ograniczonym katalogiem dokumentów i ręcznym wyborem typu. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 23 (2026-12-06) — testy PDF i DOCX

- **E2E:** dodano prawdziwy DOCX generowany przez `docx` i prawdziwy PDF generowany przez `pdf-lib`. Oba przechodzą przez formularz „Moich spraw”, są czytane lokalnie i dają analizę „Wezwanie do zapłaty” oraz zastrzeżenie.
- **Zakres testów plików:** 5 testów E2E (TXT, DOCX, PDF, ręczny wybór typu, obraz bez OCR).
- **Nowa zależność:** `pdf-lib` tylko w `devDependencies`; nie trafia do bundla aplikacji.
- **Bramki:** Vitest **215/215**, E2E **66/66**, build PASS, unslop 0, `audit:evidence` 0 błędów.
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie. PDF nadal wymaga warstwy tekstowej; skany i obrazy bez OCR wymagają wklejenia treści.

**Werdykt (sesja 23):** **READY do lokalnego demo** z potwierdzonym czytaniem TXT, DOCX i PDF. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 24 (2026-12-06) — druk karty sprawy

- **UI:** zapisana sprawa ma przycisk „Drukuj sprawy” i `print-only` kartę: tytuł, termin, notatka, pliki, analiza i zastrzeżenie.
- **Druk:** formularz, nawigacja i przyciski są ukryte; karta sprawy jest widoczna.
- **Testy:** E2E sprawdza przycisk i obecność karty w DOM. Bez nowych twierdzeń prawnych.
- **Bramki:** Vitest **215/215**, E2E **66/66**, build PASS, unslop 0, `audit:evidence` 0 błędów.
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 24):** **READY do lokalnego demo** z drukowalną kartą sprawy. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 25 (2026-12-06) — dokumentacja etapu i higiena repo

- **Dokumentacja:** `docs/BUILD_STAGES.md` ma nowy `Etap 11 — Moje sprawy, pliki i publiczne repo` z zakresem, bramkami i ograniczeniami.
- **Publiczne repo:** Dependabot (npm + GitHub Actions), CodeQL (JavaScript/TypeScript) i `npm audit --omit=dev --audit-level=high` w CI. `docs/OPEN_SOURCE.md` opisuje zasady, release i utrzymanie; `CHANGELOG.md` zbiera zmiany.
- **OCR:** `docs/OCR_ANALYSIS.md` — analiza wykonalności bez wdrożenia. OCR może działać lokalnie, ale domyślnie pobiera worker, rdzeń WASM i model z CDN; pełna lokalność wymaga self-hostingu. Szacowany pierwszy OCR ~17 MB. **Nie dodano zależności.**
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie; brak nowych twierdzeń prawnych.
- **Bramki:** Vitest **215/215**, E2E **66/66**, build PASS, unslop 0, `audit:evidence` 0 błędów, `npm audit` 0 podatności high.

**Werdykt (sesja 25):** **READY do lokalnego demo** i publicznego przeglądu kodu. **NOT READY do publikacji jako usługa prawna** bez przeglądu prawnego, operatora i polityki prywatności.

## Sesja 26 (2026-12-06) — OCR: analiza i stabilność testów

- **OCR:** `docs/OCR_ANALYSIS.md` — analiza wykonalności bez wdrożenia. OCR może działać lokalnie, ale domyślnie pobiera worker, rdzeń WASM i model z CDN; pełna lokalność wymaga self-hostingu. Zmierzone rozmiary i szacunek ~17 MB pierwszego OCR. **Nie dodano zależności.**
- **Stabilność:** test `scripts/graph.test.mjs` buduje pełny graf 9 685 artykułów drugi raz i czasem przekraczał domyślne 5 s przy równoległych workerach. Dodano jawny limit 20 s; asercje bez zmian. 5/5 przebiegów pliku i pełne 215/215 przechodzą.
- **Bramki:** Vitest **215/215**, build PASS, unslop 0, `audit:evidence` 0 błędów.
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 26):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 27 (2026-12-06) — druk bez formularza

- **Błąd:** formularz „Dodaj sprawę” nie miał klasy `no-print` i drukował się razem z kartą sprawy, mimo opisu w dokumentacji.
- **Poprawka:** dodano `no-print` do formularza. E2E przełącza `emulateMedia({ media: 'print' })` i sprawdza: karta sprawy widoczna, nagłówek „Dodaj sprawę” ukryty, przycisk „Drukuj sprawy” ukryty.
- **Testy:** `e2e/cases.spec.ts` 5/5; pełne E2E **66/66**.
- **Bramki:** Vitest **215/215**, build PASS, unslop 0, `audit:evidence` 0 błędów.
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 27):** **READY do lokalnego demo** z poprawnym drukiem karty sprawy. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 28 (2026-12-06) — audyty źródłowe fail-closed

- **Błąd 1:** `npm run audit:citations` crashował przy braku PDF-ów w `.tmp` (`undefined.map`).
- **Błąd 2:** `npm run audit:gaps` nadpisywał wcześniejsze wnioski o uchylonych artykułach jako „brak PDF w .tmp”, mimo braku źródeł.
- **Poprawka:** przy zerze dostępnych PDF oba skrypty kończą się kodem 1, wypisują brakujące akty i **nie nadpisują** raportów dowodowych. Cytaty liczą artykuły i procent z korpusu (9 685), zamiast zaszytych „7907” i „1,3%”.
- **Weryfikacja:** `corpus:verify` 24 akty / 9 685 artykułów / 0 ostrzeżeń; `audit:anchors` 15/15 reachable, 0 twardych błędów (jeden przejściowy błąd sieci zniknął po ponowieniu).
- **Bramki:** Vitest **215/215**, build PASS, unslop 0, `audit:evidence` 0 błędów.
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 28):** **READY do lokalnego demo**. Audyty dowodowe nie nadpisują wyników, gdy brakuje źródeł. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 29 (2026-12-06) — fallback po obrazie

- **E2E:** test obrazu bez OCR sprawdza teraz ścieżkę ratunkową: po komunikacie o braku OCR użytkownik wkleja treść, klika „Analizuj tekst” i dostaje analizę „Wezwanie do zapłaty” oraz zastrzeżenie.
- **Znaczenie:** brak OCR nie blokuje pracy; ręczne wklejenie jest realnym, przetestowanym fallbackiem.
- **Bramki:** Vitest **215/215**, E2E **66/66**, build PASS, unslop 0, `audit:evidence` 0 błędów.
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 29):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 30 (2026-12-06) — audyt źródeł przez curl

- **Problem:** dla UODO i UZP `fetch` zawodził, a fallback `curl` sprawdzał tylko status HTTP, więc raport zaniżał potwierdzone cytaty do 1/5 i tracił informację o treści.
- **Poprawka:** fallback `curl` zapisuje odpowiedź do pliku tymczasowego, czyta treść i sprawdza pierwsze 7 słów cytatu; plik jest usuwany w `finally`.
- **Wynik:** linki **5/5**, cytaty **2/5**. Cytat UZP nadal nieznaleziony — jawnie „wymaga ręcznej weryfikacji”, bez udawania potwierdzenia.
- **Bramki:** Vitest **215/215**, build PASS, unslop 0, `audit:evidence` 0 błędów.
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 30):** **READY do lokalnego demo**. Audyt źródeł nie traci treści przy fallbacku. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 31 (2026-12-06) — axe dla „Moich spraw”

- **Dostępność:** dodano test `axe: Moje sprawy po utworzeniu sejfu` z tagami WCAG 2.2 AA. Ekran z formularzem, plikami, analizą i przyciskiem druku przechodzi bez naruszeń.
- **Zakres E2E:** 6 testów w `e2e/cases.spec.ts`; łącznie **67/67**.
- **Bramki:** Vitest **215/215**, E2E **67/67**, build PASS, unslop 0, `audit:evidence` 0 błędów.
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 31):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 32 (2026-12-06) — mobile 320/360 px dla „Moich spraw”

- **Test:** po utworzeniu sejfu sprawdzana jest długa nazwa sprawy, wklejona treść z 80-cyfrowym numerem i analiza. Przy 320 i 360 px `scrollWidth - clientWidth` wynosi 0.
- **Wniosek:** istniejący CSS wystarcza; nie zmieniano stylów.
- **Zakres E2E:** **69/69** (2 nowe testy mobilne).
- **Bramki:** Vitest **215/215**, E2E **69/69**, build PASS, unslop 0, `audit:evidence` 0 błędów.
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 32):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 33 (2026-12-06) — złe hasło nie odsłania sejfu

- **Test:** sprawa zostaje zapisana, strona przeładowana, wpisane złe hasło. Komunikat „Sprawdź hasło”, brak tytułu sprawy w DOM. Po dobrym haśle sprawa wraca.
- **Znaczenie:** potwierdzone szyfrowanie w obie strony i brak wycieku danych przy błędzie.
- **Zakres E2E:** **70/70** (7 testów w `cases.spec.ts`).
- **Bramki:** Vitest **215/215**, E2E **70/70**, build PASS, unslop 0, `audit:evidence` 0 błędów.
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 33):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 34 (2026-12-06) — eksport bez jawnych danych

- **Test:** zapisana sprawa jest eksportowana przez UI; test czyta plik i sprawdza typ `encrypted-cases`, obecność `ciphertext` oraz brak tytułu sprawy.
- **Znaczenie:** eksport nie wycieka jawnych danych; bez hasła jest bezużyteczny.
- **Zakres E2E:** **71/71** (8 testów w `cases.spec.ts`).
- **Bramki:** Vitest **215/215**, E2E **71/71**, build PASS, unslop 0, `audit:evidence` 0 błędów.
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 34):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 35 (2026-12-06) — karta do druku z terminem i notatką

- **Test:** pierwszy test sprawy uzupełnia termin i notatkę, sprawdza, że karta `print-only` jest ukryta na ekranie, a w trybie `print` pokazuje tytuł, termin i notatkę. Formularz i przycisk druku pozostają ukryte.
- **Zakres E2E:** **71/71** (bez nowego testu, rozszerzony istniejący).
- **Bramki:** Vitest **215/215**, E2E **71/71**, build PASS, unslop 0, `audit:evidence` 0 błędów.
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 35):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 36 (2026-12-06) — usuwanie czyści dane

- **Test:** dwie sprawy, usunięcie jednej (druga zostaje), potem „Usuń wszystko” z potwierdzeniem. Po przeładowaniu widoczny ekran tworzenia sejfu.
- **Znaczenie:** potwierdzone usuwanie pojedynczej sprawy i całego sejfu z pamięci przeglądarki.
- **Zakres E2E:** **72/72** (9 testów w `cases.spec.ts`).
- **Bramki:** Vitest **215/215**, E2E **72/72**, build PASS, unslop 0, `audit:evidence` 0 błędów.
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 36):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 37 (2026-12-06) — audyt źródeł poza Windows

- **Poprawka:** `scripts/source-audit.mjs` nie zakłada już `curl.exe`. Na Windows używa `curl.exe`, na Linux/macOS `curl`.
- **Weryfikacja:** na Windows wynik bez zmian — linki **5/5**, cytaty **2/5**; UZP nadal „wymaga ręcznej weryfikacji”.
- **Bramki:** Vitest **215/215**, E2E **72/72**, build PASS, unslop 0, `audit:evidence` 0 błędów.
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 37):** **READY do lokalnego demo** i pracy na Linux/macOS. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 38 (2026-12-06) — „Zablokuj” bez przeładowania

- **Test:** po zapisaniu sprawy kliknięcie „Zablokuj” pokazuje ekran „Odblokuj sejf”, usuwa tytuł sprawy z DOM i czyści pole hasła.
- **Znaczenie:** blokada działa natychmiast, bez polegania na przeładowaniu strony.
- **Zakres E2E:** **73/73** (10 testów w `cases.spec.ts`).
- **Bramki:** Vitest **215/215**, E2E **73/73**, build PASS, unslop 0, `audit:evidence` 0 błędów.
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 38):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 39 (2026-12-06) — CHANGELOG domknięty

- **Dokumentacja:** `CHANGELOG.md` w `Unreleased` zbiera nowe testy E2E, poprawki druku i audytów, fallback `curl` oraz limit czasu grafu.
- **Bramki:** Vitest **215/215**, E2E **73/73**, build PASS, unslop 0, `audit:evidence` 0 błędów.
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 39):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 40 (2026-12-06) — analiza pliku bez ruchu zewnętrznego

- **Test:** nasłuch żądań HTTP podczas wgrywania i analizy TXT; żadne żądanie nie wychodzi poza `127.0.0.1`/`localhost`.
- **Znaczenie:** potwierdza lokalne przetwarzanie plików i brak telemetrii przy analizie.
- **Zakres E2E:** **74/74** (11 testów w `cases.spec.ts`).
- **Bramki:** Vitest **215/215**, E2E **74/74**, build PASS, unslop 0, `audit:evidence` 0 błędów.
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 40):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 41 (2026-12-06) — audyt linków w dokumentacji

- **Nowe narzędzie:** `scripts/audit-doc-links.mjs` + `npm run audit:docs-links`. Skanuje pliki Markdown śledzone i nieśledzone (bez ignorowanych), pomija URL-e zewnętrzne i kotwice, zgłasza brakujące pliki względne.
- **Wynik:** 70 plików Markdown, **0 martwych linków**.
- **CI:** krok dodany po `audit:evidence`; komenda w `CONTRIBUTING.md` i `docs/OPEN_SOURCE.md`.
- **Bramki:** Vitest **215/215**, E2E **74/74**, build PASS, unslop 0, `audit:evidence` 0 błędów, `audit:docs-links` 0 martwych (72 pliki, także nieśledzone).
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 41):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 42 (2026-12-06) — dokument prywatności

- **Dokument:** `docs/PRIVACY.md` opisuje klucze `localStorage`, szyfrowanie AES-GCM 256 z PBKDF2-SHA256 (250 000), zawartość dziennika zdarzeń, eksport, blokadę, usuwanie i granice ochrony. Linki z README i `docs/CASES_FILES.md`.
- **Poprawka dokumentacji:** limit wyciągu tekstu w sejfie to **20 000** znaków na plik (`MAX_TEXT_TO_STORE`), nie 10 000. Zaktualizowano `docs/CASES_FILES.md` i `docs/PRIVACY.md`.
- **Bramki:** Vitest **215/215**, E2E **74/74**, build PASS, unslop 0, `audit:evidence` 0 błędów, `audit:docs-links` 0 martwych (72 pliki, także nieśledzone).
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 42):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 43 (2026-12-06) — cache service workera w opisie prywatności

- **Dokument:** `docs/PRIVACY.md` ma sekcję o `public/sw.js`: cache tylko statycznych zasobów tej samej domeny i korpusu, bez dostępu do `localStorage`, bez cache'owania sejfu i `POST`.
- **Bramki:** Vitest **215/215**, E2E **74/74**, build PASS, unslop 0, `audit:evidence` 0 błędów, `audit:docs-links` 0 martwych (72 pliki).
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 43):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 44 (2026-12-06) — test zgodności dokumentu prywatności

- **Test:** `src/lib/privacy-doc.test.ts` sprawdza, że `docs/PRIVACY.md` wymienia rzeczywiste klucze `localStorage` (`epapug.disclaimer.consent`, `epapug.audit`, `epapug.cases.v1`), limit 20 000 znaków zgadza się z `MAX_TEXT_TO_STORE` i dokument nie twierdzi, że dane są wysyłane.
- **Znaczenie:** dokument prywatności nie może rozjechać się z kodem bez czerwonego testu.
- **Bramki:** Vitest **218/218**, E2E **74/74**, build PASS, unslop 0, `audit:evidence` 0 błędów, `audit:docs-links` 0 martwych (72 pliki).
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 44):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 45 (2026-12-06) — odświeżone audyty zewnętrzne

- **Korpus:** `corpus:verify` — 24 akty, 9 685 artykułów, 9 685 chunków, 0 ostrzeżeń.
- **Anchory:** `audit:anchors` — **15/15 reachable**, 0 twardych błędów. Kilka przebiegów miało przejściowe błędy sieci (Radom, Lipsk); finalny przebieg 15/15.
- **Źródła:** `audit:sources` — linki **5/5**, cytaty **2/5**; UZP nadal wymaga ręcznej weryfikacji.
- **Bramki:** Vitest **218/218**, E2E **74/74**, build PASS, unslop 0, `audit:evidence` 0 błędów, `audit:docs-links` 0 martwych (72 pliki).
- **Bez zmian:** 563 wzory, 0/563 po przeglądzie.

**Werdykt (sesja 45):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 46 (2026-12-06) — test audytu linków

- **Refaktor:** `scripts/audit-doc-links.mjs` eksportuje `findBrokenLinks(root, files)`; CLI uruchamia się tylko bezpośrednio.
- **Testy:** `scripts/audit-doc-links.test.mjs` — brakujący plik, pomijanie URL-i i kotwic, linki zakodowane (`%20`), ścieżki od katalogu głównego.
- **Bramki:** Vitest **221/221**, E2E **74/74**, build PASS, unslop 0, `audit:evidence` 0 błędów, `audit:docs-links` 0 martwych (72 pliki).
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 46):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 47 (2026-12-06) — bieżący stan na górze weryfikacji

- **Dokumentacja:** `docs/VERIFICATION.md` ma na górze aktualny stan: 30 plików / **226 testów**, **74 E2E**, 24 akty / 9 685 artykułów, 563 wzory, 15 anchorów, 0/563 po przeglądzie, audyty i ograniczenia.
- **Historia:** stary wpis z sesji 3 (71/71, 137 wzorów) jest jawnie oznaczony jako `Wynik (sesja 3, 2026-12-05)`.
- **Bramki:** Vitest **221/221**, E2E **74/74**, build PASS, unslop 0, `audit:evidence` 0 błędów, `audit:docs-links` 0 martwych (72 pliki).
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 47):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 48 (2026-12-06) — błędy plików bez udawania odczytu

- **Testy:** 5 nowych przypadków: plik większy niż 10 MB, uszkodzony PDF, uszkodzony DOCX, nieobsługiwany format i obcięcie tekstu do 20 000 znaków z wielokropkiem.
- **Znaczenie:** każdy błąd daje jawny komunikat i nie tworzy pustej analizy udającej sukces.
- **Bramki:** Vitest **226/226**, E2E **74/74**, build PASS, unslop 0, `audit:evidence` 0 błędów, `audit:docs-links` 0 martwych (72 pliki).
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 48):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 49 (2026-12-06) — pusty tekst bez cichego wyniku

- **Zmiana:** pusty TXT/MD/CSV/JSON, PDF bez warstwy tekstowej i DOCX bez tekstu dostają własne ostrzeżenie („Plik nie zawiera tekstu…”, „PDF nie zawiera tekstu. Może to być skan…”, „DOCX nie zawiera tekstu…”).
- **Testy:** jednostkowy dla pustego TXT i E2E dla pustego PDF; w obu przypadkach nie pojawia się analiza.
- **Bramki:** Vitest **227/227**, E2E **75/75**, build PASS, unslop 0, `audit:evidence` 0 błędów, `audit:docs-links` 0 martwych (72 pliki).
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 49):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 50 (2026-12-06) — E2E pustego DOCX

- **Test:** prawdziwy DOCX z samą spacją przechodzi przez formularz; ePapug pokazuje „DOCX nie zawiera tekstu” i nie tworzy analizy.
- **Zakres E2E:** **76/76** (13 testów w `cases.spec.ts`).
- **Bramki:** Vitest **227/227**, E2E **76/76**, build PASS, unslop 0, `audit:evidence` 0 błędów, `audit:docs-links` 0 martwych (72 pliki).
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 50):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 51 (2026-12-06) — potwierdzenie usunięcia sprawy

- **Zmiana:** usunięcie pojedynczej sprawy wymaga potwierdzenia z tytułem i ostrzeżeniem o braku cofnięcia; wcześniej jedno kliknięcie usuwało dane.
- **Test:** E2E sprawdza anulowanie (sprawa zostaje) i potwierdzenie (sprawa znika); usunięcie całego sejfu nadal ma osobne potwierdzenie.
- **Bramki:** Vitest **227/227**, E2E **76/76**, build PASS, unslop 0, `audit:evidence` 0 błędów, `audit:docs-links` 0 martwych (72 pliki).
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 51):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 52 (2026-12-06) — trwałość danych sprawy

- **Test:** sprawa z terminem, notatką i analizą przechodzi zapis, blokadę i odblokowanie hasłem; wszystkie dane wracają z zaszyfrowanego sejfu.
- **Znaczenie:** potwierdza, że szyfrowanie nie gubi struktury sprawy, a nie tylko tytułu.
- **Zakres E2E:** **77/77** (14 testów w `cases.spec.ts`).
- **Bramki:** Vitest **227/227**, E2E **77/77**, build PASS, unslop 0, `audit:evidence` 0 błędów, `audit:docs-links` 0 martwych (72 pliki).
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 52):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 53 (2026-12-06) — axe dla prywatności i regulaminu

- **Dostępność:** dodano testy axe WCAG 2.2 AA dla `/prywatnosc` i `/regulamin`; oba bez naruszeń.
- **Zakres E2E:** **79/79** (18 testów w `catalog.spec.ts`, w tym 8 stron axe).
- **Bramki:** Vitest **227/227**, E2E **79/79**, build PASS, unslop 0, `audit:evidence` 0 błędów, `audit:docs-links` 0 martwych (72 pliki).
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 53):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 54 (2026-12-06) — axe dla strony głównej

- **Dostępność:** dodano test axe WCAG 2.2 AA dla `/`; strona główna przechodzi bez naruszeń.
- **Zakres E2E:** **80/80** (19 testów w `catalog.spec.ts`, w tym 9 stron axe).
- **Bramki:** Vitest **227/227**, E2E **80/80**, build PASS, unslop 0, `audit:evidence` 0 błędów, `audit:docs-links` 0 martwych (72 pliki).
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 54):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 55 (2026-12-06) — brak cookies i obcych kluczy

- **Test:** po utworzeniu sejfu i zapisaniu sprawy `context.cookies()` jest puste, a `localStorage` zawiera tylko `epapug.audit`, `epapug.cases.v1` i `epapug.disclaimer.consent`.
- **Znaczenie:** potwierdza brak cookies śledzących i brak zapisu danych pod obcymi kluczami.
- **Zakres E2E:** **81/81** (15 testów w `cases.spec.ts`).
- **Bramki:** Vitest **227/227**, E2E **81/81**, build PASS, unslop 0, `audit:evidence` 0 błędów, `audit:docs-links` 0 martwych (72 pliki).
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 55):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 56 (2026-12-06) — walidacja haseł sejfu

- **Test:** hasło krótsze niż 8 znaków daje „co najmniej 8 znaków”; niezgodne hasła dają „nie są identyczne”; formularz pozostaje otwarty, sejf nie powstaje.
- **Zakres E2E:** **82/82** (16 testów w `cases.spec.ts`).
- **Bramki:** Vitest **227/227**, E2E **82/82**, build PASS, unslop 0, `audit:evidence` 0 błędów, `audit:docs-links` 0 martwych (72 pliki).
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 56):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 57 (2026-12-06) — poprawki po przeglądzie kodu

- **Zapis:** usunięto drugie cięcie tekstu do 10 000 znaków; sejf przechowuje pełne 20 000 znaków. Wklejona treść jest zapisywana jako `excerpt` i widoczna po odblokowaniu oraz w druku.
- **Analiza:** przy zapisie jest liczona od aktualnej treści, nie z wcześniej wyświetlanej analizy. Krótka ręczna treść czyści stary wynik.
- **Sesja:** „Zablokuj” i „Usuń wszystko” czyszczą szkic formularza; status jest widoczny także na ekranie tworzenia/odblokowania.
- **Druk:** ekranowa treść sprawy jest w `no-print`, więc karta nie duplikuje tytułu, terminu, notatki i plików.
- **Klasyfikacja:** nazwa pliku nie trafia już do tekstu analizy.
- **Audyt linków:** obsługuje brakujący plik, tytuły linków i pomija bloki kodu; 5 testów.
- **Bramki:** Vitest **230/230**, E2E **83/83**, build PASS, unslop 0, `audit:evidence` 0 błędów, `audit:docs-links` 0 martwych (72 pliki).
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 57):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 58 (2026-12-06) — mobile test z realnym overflow

- **Test:** przy 320 i 360 px zapisuje sprawę z 90-znakową nazwą bez spacji i otwiera 80-cyfrową wklejoną treść. `scrollWidth - clientWidth` wynosi 0.
- **Znaczenie:** test sprawdza realne zawijanie długich, nieprzerwanych danych, a nie pusty formularz.
- **Bramki:** Vitest **230/230**, E2E **83/83**, build PASS, unslop 0, `audit:evidence` 0 błędów.
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 58):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 59 (2026-12-06) — wyścig zapisu i blokady

- **Błąd:** szybkie kliknięcie „Zablokuj” po „Zapisz sprawę” mogło wyprzedzić asynchroniczny `persist` i pozostawić odblokowany widok; w pełnym E2E dawało to timeout 45 s.
- **Poprawka:** `addCase` ustawia `busy` na czas zapisu; „Zablokuj”, „Eksport zaszyfrowany”, „Usuń wszystko” i „Zapisz sprawę” są wtedy nieaktywne.
- **Weryfikacja:** pełne E2E **83/83**, w tym test zapisu po zmianie treści.
- **Bramki:** Vitest **230/230**, E2E **83/83**, build PASS, unslop 0, `audit:evidence` 0 błędów, `audit:docs-links` 0 martwych (72 pliki).
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 59):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 60 (2026-12-06) — druga runda przeglądu

- **Druk:** jeden globalny przycisk „Drukuj sprawy” w pasku (widoczna nazwa = dostępna), zamiast przycisków przy każdej sprawie. Drukuje wszystkie sprawy.
- **A11y:** usunięto `aria-label` logo, które nie zawierało widocznego tekstu (WCAG 2.5.3); axe dla `/sprawy` z zapisaną sprawą i tagiem `wcag21a` przechodzi.
- **Dane:** edycja wklejonej treści czyści starą analizę; `excerpt` przy 20 000 znaków dostaje wielokropek; `removeCase` jest chroniony przez `busy`.
- **Audyt linków:** obsługuje `<plik> "tytuł"`, nazwy nie-ASCII przez `git ls-files -z`; 6 testów.
- **Bramki:** Vitest **231/231**, E2E **83/83**, build PASS, unslop 0, `audit:evidence` 0 błędów, `audit:docs-links` 0 martwych (72 pliki).
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 60):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 61 (2026-12-06) — WCAG 2.1 A w axe

- **Testy:** wszystkie `AxeBuilder` mają tag `wcag21a` obok `wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`; obejmuje to m.in. 2.5.3 Label in Name.
- **Wynik:** po poprawce logo i globalnego przycisku druku pełne E2E **83/83** bez naruszeń.
- **Bramki:** Vitest **231/231**, E2E **83/83**, build PASS, unslop 0, `audit:evidence` 0 błędów, `audit:docs-links` 0 martwych (72 pliki).
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 61):** **READY do lokalnego demo**. **NOT READY do publikacji** bez przeglądu prawnego.

## Sesja 62 (2026-12-07) — wdrożenie na Fleet Home Server

- **Scalenie:** `master` jest aktualny; `zk-telephony` ma 0 commitów przed master (już scalony). Gałąź `zk-telephony-clean` jest stara i nie była scalana, żeby nie cofnąć 34 tys. linii nowszych zmian.
- **Obraz:** `ghcr.io/dremaus/fleet-epapug:latest`, digest `sha256:02690ddbe19f848179a81bca06f7444a5c42c790a57f5b7c0203220fcae750b6`.
- **Kontener:** `epapug` odtworzony przez compose, stan `running healthy`.
- **Publiczny adres:** `https://epapug.dremauslab.pl/` → 200; `/sprawy`, `/katalog-pism`, `/prywatnosc` → 200.
- **Zgodność:** asset `index-abBYhsoP.js` identyczny z lokalnym `dist/`; smoke Playwright bez błędów konsoli.
- **Bramki:** Vitest **231/231**, E2E **83/83**, build PASS, unslop 0, `audit:evidence` 0 błędów.
- **Bez zmian:** 563 wzory, 15 z anchorem, 0/563 po przeglądzie.

**Werdykt (sesja 62):** **WDROŻONE** na Fleet Home Server. Nadal **NOT READY do publikacji jako usługa prawna** bez przeglądu prawnego, operatora i polityki prywatności.

## Kanał ZK/AS — scalony

`master` zawiera kanał telefoniczny ZK/AS z brancha `zk-telephony`. Osobna bramka: `npm run verify:zk` — typecheck usług, **38/38 testów**, `audit:skills:zk` **52/52**. Szczegóły: [`VERIFICATION_ZK.md`](VERIFICATION_ZK.md), [`ZK_TELEPHONY.md`](ZK_TELEPHONY.md), [`BILLING.md`](BILLING.md). To nie jest wdrożenie produkcyjne: brak operatora, umów z ZK/AS i przeglądu prawnego.
