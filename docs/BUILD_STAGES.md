# Etapy budowania ePapug

Dokument opisuje, jak projekt powstał i w jakiej kolejności. Nie jest marketingiem. Każdy etap ma cel, artefakty, bramki i jawne ograniczenia. Liczby pochodzą z repozytorium i dokumentów w `docs/`.

## Etap 0 — Fundament techniczny

**Cel:** aplikacja statyczna, która działa bez backendu i bez zbierania danych.

**Co powstało:**
- Vite + React + TypeScript.
- Routing po stronie klienta, build statyczny do `dist/`.
- Lokalny dziennik zdarzeń i zastrzeżenie prawne z wersjonowaniem.
- Service worker/PWA i tryb print.

**Bramki:** `tsc --noEmit`, build Vite, testy jednostkowe, E2E Playwright.

**Ograniczenie:** brak backendu oznacza brak kont użytkowników, telemetrii i automatycznego składania pism. To celowe.

## Etap 1 — Korpus aktów prawnych

**Cel:** każde twierdzenie prawne ma źródło w realnym tekście ustawy, a nie w pamięci modelu.

**Co powstało:**
- 24 akty w `public/corpus/acts/*.json`.
- **9 685 artykułów** z numerem, treścią, źródłem ELI/ISAP i hashem.
- Skrypty: `corpus`, `corpus:search`, `corpus:verify`, `audit:gaps`, `isap:diff`.
- Graf powiązań: artykuły, akty, procedury, wzory.

**Bramki:** test spójności korpusu, audyt dziur, weryfikacja źródeł.

**Ograniczenie:** korpus to teksty ustaw, nie komentarz prawny. Brak artykułu w korpusie oznacza jawną lukę, nie „przepis nie istnieje”.

## Etap 2 — Model wzoru pisma

**Cel:** wzór jest danymi, nie blokiem prozy. Dzięki temu można go filtrować, testować i eksportować.

**Co powstało:**
- Typ `LetterTemplate`: kategoria, tytuł, opis, podstawa prawna, organ, termin, ryzyko, załączniki, checklista, pola, treść, wersja, status.
- `buildTemplate()` i wspólne pola: dane strony, organ, sygnatura, miejsce, data, podpis.
- Watermark, banner wysokiego ryzyka, zastrzeżenie i blokada eksportu bez wymaganych pól.
- Eksport DOCX i druk/PDF. Aplikacja niczego nie wysyła i nie podpisuje.

**Bramki:** test każdego wzoru (pola, treść, citations), test DOCX/PDF, E2E formularza.

**Ograniczenie:** wzór redakcyjny nie jest formularzem urzędowym i nie przechodzi automatycznie przeglądu prawnika.

## Etap 3 — Pierwsze partie wzorów

**Cel:** pokryć najczęstsze sprawy obywatelskie bez kopiowania oficjalnych formularzy.

**Co powstało:**
- Partie 1–4: sprawy karne, rodzinne, cywilne, administracyjne, praca, podatki, gospodarcze, konsument, RODO.
- Katalog rósł partiami, każda partia miała źródła i testy.
- Scalono 11 starszych duplikatów; stare adresy przekierowują do następców.

**Bramki:** `audit:citations`, testy partii, E2E katalogu.

**Ograniczenie:** liczba wzorów nie jest celem samym w sobie. Cel „200 na akt” (4 800) nie został osiągnięty.

## Etap 4 — Skalowanie katalogu

**Cel:** zwiększyć pokrycie bez utraty kontroli nad źródłami.

**Co powstało:**
- Partie 5–9: 275 → 395 → 506 → 530 wzorów.
- Kategorie: Karne, Cywilne, Rodzinne, Administracja, Praca, Podatki, Gospodarcze, Konsument, RODO, Najem, Prawa człowieka.
- Każdy wzór ma podstawę w korpusie albo oficjalne źródło zewnętrzne (ETPC, RODO).
- Kolejka przeglądu prawnego: 0/563 przejrzanych, 189 wysokiego ryzyka.

**Bramki:** testy corpus-consistency, testy partii, build, E2E.

**Ograniczenie:** wzrost liczby wzorów zwiększa powierzchnię ryzyka. Dlatego późniejsze etapy nie dodają wzorów bez dowodów.

## Etap 5 — Więziennictwo, ETPC i HFPC

**Cel:** obsłużyć sprawy, w których użytkownik ma najmniej informacji i najwięcej ryzyka.

**Co powstało:**
- `docs/PRISON_COMPLAINTS.md`, `docs/ETPC_PROCEDURES.md`, `docs/HFHR.md`.
- Partie 9–11: skargi osadzonych, 17 pism ETPC (skarga, Rule 39, pomoc prawna, Wielka Izba, ugoda, słuszne zadośćuczynienie itd.).
- Katalog osiągnął **563 wzory**.
- Kanał ZK/AS (telefonia dla osadzonych) jako osobny, nieprodukcyjny moduł z własnymi bramkami.

**Bramki:** testy ETPC (allowlista artykułów i Regulaminu), testy partii, E2E, audyt źródeł.

**Ograniczenie:** pisma ETPC to szkice redakcyjne. Oficjalny formularz jest po stronie Registry; aplikacja tego nie zastępuje.

## Etap 6 — UI, wdrożenie i benchmark

**Cel:** produkt ma być czytelny, szybki i gotowy do wdrożenia statycznego.

**Co powstało:**
- Wejście sytuacyjne („Zatrzymała mnie policja”, „Nie zgadzam się z decyzją” itd.).
- Katalog z filtrami kategorii, ryzyka, odbiorcy i statusu przeglądu.
- Strona wzoru: pochodzenie, źródło, terminy, załączniki, checklista, podgląd, eksport, powiązane procedury.
- Konfiguracje Netlify/Vercel, `_redirects`, `_headers`, `robots.txt`, SPA fallback.
- `docs/UI_BENCHMARK_200.md/.json`: benchmark 200 adresów, 140 osiągalnych, 60 zablokowanych przez 403/429/timeout. To benchmark metadanych, nie 200 audytów wizualnych.
- Audyt „unslop”: 0 znalezisk.

**Bramki:** build, E2E 58/58 (później więcej), axe WCAG 2.2 AA, mobile 360 px.

**Ograniczenie:** brak publicznego hostingu, domeny, polityki prywatności operatora i danych kontaktowych. Wdrożenie jest przygotowane, nie opublikowane.

## Etap 7 — Warstwa kontekstu orzeczniczego

**Cel:** przy wzorze pokazać publiczne rozstrzygnięcie podobnego instrumentu — bez fałszywego „rozpatrzony pozytywnie”.

**Co powstało:**
- Typ `CaseAnchor`: URL, sąd, sygnatura, data, wynik, „co pokazuje”, „czego nie dowodzi”.
- Komponent `CaseAnchors` z ostrzeżeniem, że to nie jest przegląd wzoru.
- Wzory bez wpisu mają jawny komunikat: brak opisanego rozstrzygnięcia nie jest decyzją negatywną.
- `docs/CASE_ANCHORS.md`: tabela wszystkich 563 wzorów.
- Pierwsze anchory: W.W. v. Poland, Orchowski, Piechowicz, HFPC/SDE.

**Bramki:** test anchorów (HTTPS, data ISO, sygnatura, proves/doesNotProve, oficjalny host), test all-template coverage, E2E.

**Ograniczenie:** 0/563 po przeglądzie prawnym. Anchor nie jest certyfikatem poprawności wzoru.

## Etap 8 — Audyt dowodów i filtr katalogu

**Cel:** zrobić z dowodów mechanizm kontroli, a nie dekorację.

**Co powstało:**
- `scripts/audit-evidence.mjs` + `docs/EVIDENCE_AUDIT.md`:
  - 563 wzory, **1 560 cytacji**, 0 błędów.
  - Każda cytacja rozwiązuje się do artykułu w korpusie albo do HTTPS.
  - Każdy anchor ma komplet pól i oficjalny host.
  - Wysokie ryzyko: 189; bez anchora: jawnie policzone.
- Filtr katalogu „Kontekst orzeczniczy” (`z-opisem` / `bez-opisu`) i etykieta przy wzorze.
- `docs/REVIEW_QUEUE.md`: kolejka pracy, nie ocena.

**Bramki:** `audit:evidence`, test filtra, E2E, build.

**Ograniczenie:** audyt sprawdza kompletność danych, nie poprawność prawną i nie dostępność URL.

## Etap 9 — Warunkowe zwolnienia i rejestr źródeł

**Cel:** jeden temat potraktować naprawdę głęboko, zamiast dodawać kolejne wzory.

**Co powstało:**
- `docs/PAROLE.md`: mapa art. 77–82 KK i art. 159–164 KKW (progi, blokady, zażalenie, okres próby, dozór, odwołanie).
- `scripts/research-parole.mjs`: skan **9 685 artykułów** korpusu, **47 trafień**, zewnętrzne źródła.
- `docs/PAROLE_SOURCES.json/.md`: manifest źródeł, jawnie rozdzielony na „zaindeksowane”, „otwarte” i „potwierdzone”.
- Anchory: Sieradz III Kow 543/18, Słupsk III Kow 1984/13, SA Kraków II AKzw 979/23.
- Jawna luka: nie znaleziono publicznego postanowienia odmownego z weryfikowalnym URL.

**Bramki:** generator źródeł, test anchorów, build, E2E.

**Ograniczenie:** 9 685 to rekordy artykułów ustaw, nie 9 685 stron internetowych. Dwa udzielone zwolnienia nie są reprezentatywną próbą.

## Etap 10 — Pętla autonomiczna i dowody przekrojowe

**Cel:** rozwijać projekt partiami, które przechodzą bramki i nie tworzą fałszywego autorytetu.

**Co powstało:**
- `docs/AUTONOMY_LEDGER.md`: zadania, zasady, checkpointy.
- Nowe anchory: konsument (SR Radom I C 291/24), RODO (NSA III OSK 1632/24), podatki (NSA II FSK 1897/23).
- Drukowana karta „Przed złożeniem” na stronie wzoru.
- `docs/ANCHOR_CANDIDATES.md`: kandydaci bez dodawania anchorów (Gospodarcze, Najem).
- `scripts/audit-anchor-links.mjs` + `docs/ANCHOR_LINKS.md`: audyt dostępności linków; **15/15 reachable, 0 twardych błędów**.
- Stan: **15/563** z anchorem, **0/563** po przeglądzie, **189** wysokiego ryzyka (12 z anchorem, 177 bez).

**Bramki:** `tsc`, Vitest **202/202**, build, unslop **0**, `audit:evidence` **0 błędów**, E2E **61/61**.

## Etap 11 — Moje sprawy, pliki i publiczne repo

**Cel:** dać użytkownikowi lokalne narzędzie do porządkowania własnych dokumentów i otworzyć projekt bez zmiany zasad dowodowych.

**Co powstało:**
- **„Moje sprawy”**: zaszyfrowany sejf (AES-GCM, PBKDF2), pliki TXT/MD/CSV/JSON/PDF/DOCX czytane lokalnie, bez wysyłania na serwer.
- **124 typy dokumentów w 13 obszarach** z poziomem pewności, ręcznym wyborem typu i jawną opcją „Nieznany / inne pismo”.
- **Wstępna analiza informacyjna**: sygnały, daty, kwoty, możliwe kroki i stałe zastrzeżenie „to informacja, nie porada prawna”.
- **Drukowalna karta sprawy** z tytułem, terminem, notatką, plikami, analizą i zastrzeżeniem.
- **Testy E2E plików**: prawdziwy TXT, DOCX (`docx`) i PDF (`pdf-lib`), ręczny wybór typu oraz obraz bez OCR.
- **Publiczne repo** `https://github.com/Dremaus/epapug`: licencja MIT, CONTRIBUTING, SECURITY, CODE_OF_CONDUCT, THIRD_PARTY_NOTICES, szablony issue/PR, CI (test + E2E), Dependabot, CodeQL i `npm audit` w CI.
- **Dokumentacja**: `docs/CASES_FILES.md`, `docs/DOCUMENT_TAXONOMY.md`, `docs/OPEN_SOURCE.md`, `CHANGELOG.md`.

**Bramki:** `tsc`, Vitest **215/215**, build PASS, unslop **0**, `audit:evidence` **0 błędów**, E2E **67/67**, `npm audit --omit=dev --audit-level=high` **0 podatności**.

**Ograniczenia:** brak OCR — obrazy i skany wymagają wklejenia treści; PDF wymaga warstwy tekstowej i jest czytany do 20 stron; rozpoznawanie opiera się na słowach kluczowych i może się mylić. Status przeglądu prawnego pozostaje **0/563**.

## Czego projekt świadomie nie robi

1. Nie oznacza wzoru jako „przejrzany”, dopóki nie ma recenzenta i daty.
2. Nie wymyśla sygnatur, dat, kwot ani wskaźnika skuteczności.
3. Nie twierdzi, że jeden wyrok potwierdza skuteczność wzoru.
4. Nie wysyła i nie podpisuje pism.
5. Nie dodaje wzorów tylko po to, żeby zwiększyć licznik.
6. Nie ukrywa luk: brak wzoru, brak anchora i brak źródła są osobnymi, jawnymi stanami.

## Jak odtworzyć

```bash
npm ci
npm run corpus:verify
npm test
npm run build
npm run audit:evidence
npm run audit:unslop
npx playwright test --workers=1
```

## Najważniejsza lekcja

Projekt rozwijał się od „czy mamy dużo wzorów?” do „czy każde twierdzenie ma źródło i granicę?”. Największą wartością nie jest liczba 563, lecz to, że każdy wzór można sprawdzić, każdy brak jest widoczny, a żaden wpis nie udaje przeglądu prawnego.
