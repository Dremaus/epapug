# Rady decyzyjne

Data: 2026-12-05. Metoda: cztery głosy — Architect (w kontekście), Skeptic, Pragmatist, Critic (świeże subagenty, bez pełnego transkryptu).

## Council #1 — zakres i granica doradztwa

**Pytanie:** Czy w jednej sesji próbować dostarczyć pełną specyfikację (1000 źródeł, 50 wzorów, 80 procedur, 50 skilli), czy mniejszy, w 100% zweryfikowany rdzeń?

**Architect:** Rdzeń z infrastrukturą do rozbudowy. Pełna specyfikacja w jednej sesji jest niewykonalna bez fabrykacji; test cytatu jest ważniejszy niż licznik.

**Skeptic:** Pełna specyfikacja jest z definicji fabrykacją. Agent nie otworzy 1000 źródeł, więc może wyprodukować tylko przekonujące metadane. „150 źródeł specjalistycznych” i „50 skilli” nie mają autorytatywnego rejestru — są nieodróżnialne od wymyślonych.

**Pragmatist:** Rdzeń. Wartość nie rośnie liniowo z liczbą źródeł. Obywatel potrzebuje prawdziwego tekstu, trafnego cytatu, jasnego „to nie porada” i wzoru, który działa. Metryka „1000 źródeł” nagradza notatkę z tytułu — usuń metrykę, nie dopisuj zakazu.

**Critic:** GO na rdzeń, ale zdefiniowany testem, nie rozmiarem. Każde twierdzenie prawne ma cytat z API Sejmu; brak cytatu blokuje build. Disclaimery chronią prawnie, nie merytorycznie; fałszywy cytat jest groźniejszy niż brak.

**Werdykt:** Jednomyślnie **GO na zweryfikowany rdzeń**. Nie deklarujemy 1000 źródeł, 50 wzorów ani 80 procedur. Budujemy pipeline, korpus, cytowanie, disclaimer, ograniczoną liczbę procedur i wzorów oraz raport luk. Testy cytatu są ostatnią rzeczą, którą wolno ciąć.

**Konsekwencje:** 20 aktów, 7907 artykułów, 16 procedur, 12 wzorów, 9 zastosowanych skilli, rejestr źródeł ~35–45. Raport luk jawny.

**Po rozbudowie treści (ta sama sesja):** 24 procedury, 90 wzorów (w tym 12 karnych), kolekcja „Sprawy karne”, globalne wyszukiwanie treści. Cel 200/akt nadal nieosiągnięty — świadomie, bez atrap.

---

## Council #2 — ship/no-go

**Pytanie:** Czy wypuścić ePapug v0.1 publicznie jako demo informacyjne?

**Głos prawny:** GO z warunkami — jako demo informacyjne, nie narzędzie do sporządzania pism. Wzory bez auto-send i bez LLM nie są „udzielaniem porad prawnych” w rozumieniu ustaw zawodowych, ale są własną treścią wydawcy; odpowiedzialność z art. 415 i 471 KC pozostaje, a wobec konsumenta disclaimer nie wyłączy jej w pełni. Fałszywy cytat to wada prawna. Warunki: operator/regulamin/prywatność, data stanu prawnego przy każdym cytacie, audyt próby artykułów, watermark na wszystkich wzorach, jasne „nie kancelaria, brak orzecznictwa i wersji historycznych”.

**Głos produktowy:** GO z warunkami — fundament właściwy, ale dziś obsługuje użytkownika, który zna numer artykułu. Pierwszy użytkownik przychodzi ze sprawą. Warunki: ścieżka „problem → przepis” dla 10 najczęstszych spraw, data przy cytacie, kalkulator zgodny z KPA, wzory kompletne z „kiedy używać / kiedy nie”, kanał zgłaszania błędów.

**Głos inżynieryjny:** GO z warunkami. Brak backendu to zakres, nie dług. Realne ryzyka: cicha utrata danych (QuotaExceeded, eviction, brak wersji formatu), wolny cold start (search.json 7,5 MB), brak E2E. Warunki: cold start < 3 s lub podział indeksu, Playwright smoke, obsługa QuotaExceeded + eksport/import + wersja formatu, OCR poza v0.1 lub za flagą, minimalny error tracking.

**Werdykt:** **GO z warunkami na demo**, **NO-GO na publikację produkcyjną** do czasu uzupełnienia operatora, audytu zewnętrznego i ścieżki „problem → przepis”.

**Najsilniejszy dissent:** Głos prawny uważa, że bez danych operatora i regulaminu publikacja jest naruszeniem prawa, nie ryzykiem. Głos produktowy uważa, że obecny produkt jest zbyt „słownikowy”, by pierwszy użytkownik odniósł korzyść. Oba warunki są blokujące dla produkcji, nie dla lokalnego demo.

## Co zmieniono po radzie #2

- Watermark na wszystkich wzorach (nie tylko high-risk).
- Sekcja „Kiedy nie używać tego wzoru”.
- Obsługa `QuotaExceededError` i wersja formatu `v:1`.
- E2E + axe: 17/17, 0 violations.
- Audyt 100 artykułów względem PDF: 98/100 (2 zbyt krótkie).
- Jawny raport luk i cold startu.

## Czego nie zmieniono

- Operator, regulamin, polityka prywatności — nadal placeholdery; bez nich nie ma publikacji.
- Wersje historyczne, orzecznictwo, RODO w korpusie — poza zakresem v0.1.
- 50 wzorów i 80 procedur — nie zbudowano.
- Cold start — search.json nadal 7,5 MB; wymaga podziału/CDN.
