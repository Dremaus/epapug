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

**Po rozbudowie treści (ta sama sesja):** 41 procedur, 137 wzorów (w tym 43 karne), kolekcja „Sprawy karne”, globalne wyszukiwanie treści. Cel 200/akt nadal nieosiągnięty — świadomie, bez atrap.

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

---

# Sesja 3 (2026-12-05) — katalog pism i partie treści

## Council #3 — zakres sesji i granica doradztwa (start)

**Pytanie:** Czy realizować plan sesji (katalog pism + partia karna ok. 22 wzorów + partia rodzinno-cywilna ok. 15 wzorów + procedury admin/praca/ZUS), i gdzie przebiega granica informacja / porada?

**Kontekst przekazany głosom:** 20 aktów, 90 wzorów, 24 procedury, test istnienia cytatu, artykuły z indeksem górnym (np. 183¹ KPC, 61¹ KRO) scalone w korpusie z artykułem bazowym, brak audytu prawnego. Głosy Skeptic/Pragmatist/Critic: świeże subagenty (model sonnet), bez transkryptu.

**Architect (przed odczytem głosów):** GO, partiami: karne ok. 20–25, rodzinne/cywilne ok. 15, admin jako procedury. Największa luka to katalog i nawigacja, nie liczba wzorów. Ryzyko: rodzinne i spadkowe zacierają granicę porady.

**Skeptic:** Warunkowe GO, ale katalog + partia karna najpierw; partie 2–3 dopiero po przeglądzie jakości. Test istnienia cytatu nie sprawdza trafności. Granica: informacja = co mówi przepis, kroki, terminy cytowane z ustawy, pusty wzór; porada = wybór podstaw, „w Twojej sprawie powinieneś”. Wzory, które przesądzają zarzuty, mają mieć ramę „opcji”. Instytucje z artykułów z indeksem górnym (mediacja, separacja) wykluczyć albo jawnie oznaczyć. Pasek postępu do 4000 to wektor do dopychania liczby.

**Pragmatist:** GO, przyciąć zakres: katalog + partia karna to minimum, partie 2–3 jako stretch. Katalog zwraca się niezależnie od liczby wzorów. Liczniki mają mówić „rośnie, redakcyjnie”, nie „90 z 4000 = porażka”. Rzadkie filtry muszą prowadzić do procedur i tekstu aktu.

**Critic:** Warunkowe GO. Rodzinne/cywilne i katalog — tak; z partii karnej wstrzymać pisma terminowe (apelacja, areszt, warunkowe zwolnienie) do przeglądu prawnika. „Sprawdź aktualny przepis” bywa czytane jako opcjonalne; brak terminu w piśmie terminowym jest groźniejszy niż brak pisma. Opłaty sądowe (ustawa o kosztach) są poza korpusem.

### Werdykt
- **Konsensus:** katalog i nawigacja najpierw; test istnienia cytatu ≠ trafność; terminy mają być cytowane z treści artykułu albo jawnie oznaczone „sprawdź”; brak paska postępu do 4000.
- **Najsilniejsze zdanie odrębne (Critic, częściowo Skeptic):** wstrzymać wzory terminowe wysokiego ryzyka (apelacja karna, areszt, warunkowe zwolnienie) do przeglądu prawnika. **Odrzucone częściowo:** właściciel projektu wprost zlecił te kategorie. Wprowadzamy je jako `high`, z banerem, 112, watermarkiem, terminem zacytowanym dosłownie z artykułu (art. 445 § 1 KPK, art. 254 § 1 KPK, art. 161 § 3–4 KKW) i z checklistą „obrońca”. Zdanie odrębne pozostaje w mocy jako warunek produkcyjny: bez przeglądu prawnika te wzory nie wychodzą poza demo.
- **Premise check:** Skeptic zakwestionował wolumen jako cel — przyjęte: liczymy realne wzory, nie postęp do 4000.
- **Zmiana stanowiska Architekta:** tak — (1) brak wzorów na mediację (183¹ KPC) i separację (61¹ KRO), bo nie da się ich zacytować jako odrębnych artykułów; (2) w UI liczba „X/200” bez paska postępu, z wyjaśnieniem kosztu; (3) w treści pism zarzuty jako pole użytkownika, nie gotowe podstawy; (4) partia 3 to procedury, nie nowe wzory.
- **Rekomendacja:** GO. Kolejność: testy niezmienników → katalog/nawigacja → partia karna → partia rodzinno-cywilna → procedury admin/praca/ZUS → bramki.

## Council #4 — ship/no-go po sesji 3 (koniec)

**Pytanie:** Czy wypuścić ePapug po partii sesji 3, a jeśli tak, to jako co: prywatne demo, publiczna beta czy produkcja?

**Kontekst przekazany głosom:** 137 wzorów (było 90), 45 procedur (było 24), 31 nowych wzorów karnych, 6 rodzinnych, 10 cywilnych. Bramki zielone: 71 testów jednostkowych, E2E z axe 0 violations, `npm audit` 0, audyt cytatów 98/100. Brak operatora, brak przeglądu prawnika, placeholder w polityce prywatności. Głosy Skeptic, Pragmatist i Critic to świeże subagenty (model sonnet), bez transkryptu i bez dostępu do plików.

**Architect (stanowisko przed odczytem głosów):** demo TAK, produkcja NIE. Bramki techniczne są zielone, ale nowe wzory terminowe nie przeszły przeglądu prawnika i nie ma administratora danych.

**Skeptic:** Pytanie „demo/beta/produkcja” ukrywa prawdziwą bramkę, czyli odpowiedzialność. Testy mierzą istnienie artykułu, nie trafność środka, sądu ani terminu. Proponuje tani przegląd: prawnik zatwierdza około 10 reprezentatywnych wzorów i wzorce ostrzeżeń, a reszta dostaje widoczną etykietę „nieprzejrzane”.

**Pragmatist:** Publiczna beta od razu po dwóch tanich poprawkach: nazwany operator i uzupełniona polityka prywatności. Czekanie ma koszt dla osób, które potrzebują pisma o alimenty albo sprzeciwu od nakazu. Przegląd prawnika to droga do produkcji, nie bramka dla bety. Dodać link „zgłoś błąd” i datę weryfikacji przy każdym wzorze.

**Critic:** Prywatne demo do czasu operatora i polityki prywatności. Produkcja dopiero po przeglądzie wzorów karnych i rodzinnych. Pomylenie apelacji z zażaleniem albo przegapienie terminu 7 lub 14 dni to utrata prawa nie do odwrócenia, a korpus nie ma monitoringu nowelizacji. Wskazuje, że brak backendu jest najmocniejszym zabezpieczeniem, a najsłabszym ogniwem jest proces przeglądu treści, nie inżynieria.

### Werdykt
- **Konsensus (4/4):** NO-GO dla produkcji. Wszyscy wskazują, że zielone testy dowodzą istnienia cytatu, a nie poprawności pisma. Bez operatora i polityki prywatności także publiczna beta jest niedopuszczalna.
- **Najsilniejsze zdanie odrębne (Pragmatist):** publiczna beta zaraz po uzupełnieniu operatora i polityki prywatności, bez czekania na prawnika. **Odrzucone na tę sesję:** operatora może wskazać tylko właściciel projektu, a nie agent. Do tego Skeptic i Critic zgodnie utrzymują dissent z Council #3, czyli wstrzymanie wzorów terminowych wysokiego ryzyka do przeglądu. Dissent pozostaje jako ścieżka: operator + polityka → beta; przegląd ok. 10 wzorów → produkcja.
- **Premise check:** Skeptic przeformułował pytanie z „jaki etap” na „kto odpowiada”. Przyjęte.
- **Zmiana stanowiska Architekta:** częściowa. Do listy warunków produkcyjnych dochodzą: (1) etykieta „przejrzany / nieprzejrzany przez prawnika” przy każdym wzorze, (2) data stanu korpusu przy wzorze i miesięczny diff z ISAP, (3) kanał „zgłoś błąd”. Te zmiany nie są wdrożone w tej sesji. Wpisuję je do `docs/REPORT.md` jako luki, bo wymagają decyzji właściciela (operator, adres zgłoszeń).
- **Uwaga do audytu 98/100:** dwa braki (KKW art. 43zc, KP art. 305) to artykuły o tekście krótszym niż 30 znaków po normalizacji, czyli artykuły uchylone. Skrypt nie sprawdza ich automatycznie. To nie są cytaty wzorów.
- **Rekomendacja:** **SHIP jako lokalne/prywatne demo: TAK. Publiczna beta: NIE, dopóki właściciel nie wskaże operatora i nie uzupełni polityki. Produkcja: NIE**, dopóki prawnik nie przejrzy wzorów karnych i rodzinnych wysokiego ryzyka.
