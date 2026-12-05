# Model zagrożeń ePapug v0.1

Data: 2026-12-05. Zakres: aplikacja statyczna (SPA), korpus lokalny, brak backendu, brak kont użytkowników.

## 1. Aktywa

| Aktywo | Wartość | Właściciel |
| --- | --- | --- |
| Integralność tekstów aktów | Wysoka — fałszywy przepis może zaszkodzić użytkownikowi | Operator |
| Zaufanie do cytatów i źródła | Wysoka — produkt prawny ma jeden strzał | Operator |
| Zgoda na zastrzeżenie i audyt lokalny | Średnia — dowód akceptacji | Użytkownik |
| Sejf „Moje sprawy” | Wysoka — dane wrażliwe | Użytkownik |
| Dostępność aplikacji | Średnia | Operator |
| Łańcuch dostaw (npm, CDN) | Wysoka | Operator |

## 2. Aktorzy i granice zaufania

- **Użytkownik** — może wprowadzać dowolny tekst w wyszukiwarkę, polach wzorów i notatkach.
- **Operator** — publikuje build i korpus.
- **API Sejmu (api.sejm.gov.pl)** — zaufane źródło tekstów; odpowiedź jest danymi, nie kodem.
- **Hosting/CDN** — serwuje statyczne pliki; odpowiedzialny za TLS i nagłówki.
- **Dostawcy npm** — kod build-time i runtime; ryzyko supply chain.
- **Osoba z dostępem do urządzenia** — może odczytać localStorage; szyfrowanie sejfu ma ją spowolnić, nie zatrzymać keyloggera.

Granice: przeglądarka ↔ API Sejmu (tylko odczyt), przeglądarka ↔ localStorage, build ↔ rejestr npm, użytkownik ↔ treść prawna.

## 3. Zagrożenia i mitygacje

### T1. XSS przez treść korpusu lub dane użytkownika
- **Wektor:** tekst aktu lub notatka zawierająca HTML/JS.
- **Mitygacja:** React renderuje tekst jako węzły tekstowe; brak `dangerouslySetInnerHTML`; brak zewnętrznych skryptów; dane z API traktowane jako dane.
- **Residual:** kompromitacja API Sejmu; brak CSP w repo (nagłówki po stronie hostingu).

### T2. Fałszywy cytat / halucynacja
- **Wektor:** parser dopisuje treść, OCR zniekształca, użytkownik bierze wynik za opinię.
- **Mitygacja:** brak LLM w ustalaniu przepisów; tekst z PDF ISAP; hash; test integralności 36/36; audyt 100 artykułów (98/100, 2 krótkie); jawna data stanu prawnego; odmowa przy braku trafień.
- **Residual:** artefakty OCR, brak pełnego audytu względem ISAP, brak wersji historycznych.

### T3. Kradzież sejfu spraw
- **Wektor:** dostęp do localStorage, XSS, złośliwe rozszerzenie, keylogger.
- **Mitygacja:** AES-256-GCM, PBKDF2-SHA256 250k, losowy salt/IV, hasło nie jest zapisywane, eksport zaszyfrowany, usuwanie danych.
- **Residual:** brak 2FA, brak ochrony przed keyloggerem, localStorage może zostać wyczyszczony przez przeglądarkę.

### T4. Utrata danych przez limit localStorage
- **Wektor:** `QuotaExceededError`, eviction (Safari ITP), czyszczenie danych witryny.
- **Mitygacja:** jawny komunikat o braku miejsca, eksport, ostrzeżenie o braku odzyskania hasła, wersja formatu `v:1`.
- **Residual:** brak automatycznego backupu; brak wersjonowania migracji poza `v`.

### T5. Supply chain
- **Wektor:** przejęty pakiet npm, złośliwy postinstall.
- **Mitygacja:** `npm audit` 0, lockfile, ograniczony zestaw zależności, przegląd skryptów install (esbuild zaakceptowany świadomie).
- **Residual:** brak SRI, brak podpisu artefaktów, brak polityki aktualizacji.

### T6. Clickjacking i nagłówki
- **Wektor:** osadzenie aplikacji w iframe, brak CSP.
- **Mitygacja:** zalecenie `frame-ancestors 'none'`, `X-Content-Type-Options`, `Referrer-Policy` po stronie hostingu.
- **Residual:** brak konfiguracji hostingu w repo; do uzupełnienia przed publikacją.

### T7. CSRF / SSRF / rate limit
- **Wektor:** mutacje serwerowe, import URL.
- **Mitygacja:** brak backendu, brak mutacji serwerowych, brak importu URL. CSRF i SSRF nie mają powierzchni.
- **Residual:** przyszły backend będzie wymagał CSRF, limitów i walidacji.

### T8. PII w logach
- **Wektor:** pytania użytkownika w logach, notatki w audycie.
- **Mitygacja:** brak analityki; audyt lokalny zapisuje tylko typ zdarzenia i metadane (np. `hasDeadline`), nie treść pytań; brak `console.log` z danymi.
- **Residual:** hosting/CDN może logować adresy IP i ścieżki; polityka prywatności musi to objąć.

### T9. Dezinformacja prawna i odpowiedzialność za wzory
- **Wektor:** użytkownik składa wadliwe pismo, opiera decyzję na nieaktualnym tekście.
- **Mitygacja:** disclaimer blokujący start, banner high-risk, watermark na wszystkich wzorach, brak auto-send, checklisty, „kiedy nie używać”, źródła i data.
- **Residual:** brak niezależnego audytu prawnego, operator nieuzupełniony, wzory redakcyjne nie są formularzami urzędowymi.

### T10. Stale corpus
- **Wektor:** nowelizacja po dacie pobrania.
- **Mitygacja:** `validFrom`, `changeDate`, data synchronizacji, link do ISAP.
- **Residual:** brak automatycznego monitoringu i alertów; brak wersji historycznych.

### T11. Parametry URL katalogu i powiązań (sesja 3, 2026-12-05)
- **Wektor:** spreparowany link `/katalog-pism?kategoria=<script>…&q=…&ryzyko=x` albo `/kolekcje/<dowolny-id>` rozesłany jako „oficjalny katalog”.
- **Mitygacja:** wartości z URL są tylko porównywane z danymi (`filterCatalog`) albo wyświetlane jako tekst przez React (escapowanie). Brak `dangerouslySetInnerHTML`, `eval` i `new Function` w `src` (grep 2026-12-05). Nieznana wartość `ryzyko`/`odbiorca` daje pusty wynik, nie błąd. Nieznana kolekcja wyświetla stronę 404. Nazwa kategorii spoza listy trafia do komunikatu „to luka, nie atrapa”, ale nie trafia do żadnego pisma ani pliku DOCX.
- **Residual:** link może wyglądać wiarygodnie, a fraza z URL pojawia się w polu wyszukiwania. Nie ma whitelisty wartości `ryzyko`/`odbiorca` (wpływ: tylko pusty wynik). `npm audit` 2026-12-05: 0 podatności.

### T12. Dane wpisywane do nowych wzorów (47 wzorów karnych, rodzinnych i cywilnych)
- **Wektor:** użytkownik wpisuje dane dziecka, majątku, stanu zdrowia (alimenty, przerwa w karze) i zostawia wydruk albo DOCX na wspólnym komputerze.
- **Mitygacja:** pola są przetwarzane lokalnie, bez wysyłki. Watermark i ostrzeżenie wysokiego ryzyka są drukowane. Sprawy w „Moje sprawy” są szyfrowane hasłem (patrz T3). Aplikacja niczego nie składa automatycznie.
- **Residual:** pliki pobrane na dysk są poza kontrolą aplikacji. Treści szczególnej kategorii (zdrowie, dzieci) wymagają oceny RODO u operatora przed produkcją.

### T13. Przekierowania starych identyfikatorów wzorów (sesja 4)

Zagrożenie: `/wzory/constructor` lub `/wzory/__proto__` trafiały w klucze prototypu obiektu `TEMPLATE_REDIRECTS` i dawały przekierowanie na nieistniejący adres. Mitygacja: `redirectTarget()` sprawdza wyłącznie własne klucze (`Object.hasOwn`); test w `src/data/session4.test.ts`. Cele przekierowań są stałymi w kodzie — brak open redirect.

### T14. Parametr `przeglad` w katalogu i raport ISAP (sesja 4)

Parametr URL `przeglad` przechodzi przez białą listę (`przejrzany`, `nieprzejrzany`); inna wartość = brak filtra. Status „przejrzany” bez recenzenta i daty rzuca błąd zamiast udawać przegląd. Skrypt `scripts/isap-diff.mjs` wykonuje tylko żądania GET do `api.sejm.gov.pl` z ogólnym User-Agent, zapisuje wyłącznie `docs/ISAP_DIFF.*` i nigdy nie modyfikuje `public/corpus`.

### T15. Graf powiązań (sesja 5, security-review)

- **XSS:** `RelatedActs` renderuje etykiety i cytaty jako węzły tekstowe React, bez `dangerouslySetInnerHTML`; dane akt wybiera przez `Object.hasOwn`. `docs/graph/hierarchy.html` jest statyczny, bez skryptów, a teksty z korpusu przechodzą przez funkcję ucieczki znaków w `scripts/lib/graph-diagram.mjs`.
- **Zewnętrzne skrypty:** HTML generowany przez graphify ładował `vis-network` z unpkg bez SRI, więc go nie generujemy i nie trzymamy w repo.
- **Sekrety i sieć:** `scripts/build-graph.mjs` czyta tylko pliki repozytorium i nie wysyła żądań.
- **Zależności:** `npm audit` 2026-12-05: 0 podatności; sesja nie dodała pakietów npm. graphify to narzędzie Pythona spoza `package.json`, uruchamiane ręcznie.
- **Residual:** fałszywa krawędź może wprowadzić w błąd (T2); panel pokazuje cytat, link do artykułu i zastrzeżenie.

## 4. Założenia i poza zakresem

- Brak kont, haseł serwerowych, płatności i e-maili.
- Brak LLM i wysyłania zapytań do zewnętrznych modeli.
- Brak reprezentacji prawnej i automatycznego składania pism.
- Aplikacja nie jest kancelarią i nie zapewnia tajemnicy zawodowej.

## 5. Reakcja na incydent

1. **Zły cytat:** potwierdź w ISAP, popraw korpus, dodaj test regresji, opublikuj notę i nową wersję `contentHash`.
2. **Wyciek sejfu:** poinformuj użytkowników o ograniczeniach szyfrowania, zaleć zmianę hasła i usunięcie danych; brak backendu ogranicza skalę.
3. **Supply chain:** zablokuj wersję, odtwórz build z lockfile, uruchom `npm audit`, przejrzyj diff.
4. **Naruszenie dostępności:** przywróć poprzedni build, sprawdź CDN i rozmiar korpusu.
