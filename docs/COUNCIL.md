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

**Po rozbudowie treści (ta sama sesja):** 54 procedury, 151 wzorów (w tym 43 karne), kolekcja „Sprawy karne”, globalne wyszukiwanie treści. Cel 200/akt nadal nieosiągnięty — świadomie, bez atrap.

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
- E2E + axe: 52/52, 0 violations.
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

---

# Sesja 4 (2026-12-05) — partia 4 i porządkowanie

## Council #5 — zakres partii 4 (start)

**Pytanie:** Jaki zakres ma mieć partia 4 (scalenie 11 duplikatów, 20–30 wzorów KC/KRO/KSH/prawo przedsiębiorców/Ordynacja, 6–10 procedur, etykieta przeglądu, data korpusu, diff ISAP, katalog, podział bundla) i w jakiej kolejności?

**Kontekst przekazany głosom:** liczby wzorów na akt (KC 8, KRO 5, KSH 3, Ordynacja 8), brak KKS i ustawy o kosztach sądowych w korpusie, artykuły z indeksem górnym scalone z bazowym, rękojmia konsumencka w ustawie o prawach konsumenta od 2023, brak przeglądu prawnika, NO-GO produkcji z Council #4. Głosy Skeptic/Pragmatist/Critic: świeże subagenty (model sonnet), bez transkryptu i bez dostępu do plików.

**Architect (przed odczytem głosów):** GO dla całego planu. Kolejność: scalenie → metadane wzoru (przegląd, data korpusu) → partia ok. 24 wzorów → procedury → katalog → podział bundla. Czynny żal wypada, bo art. 16 KKS nie ma w korpusie. Ryzyko: wzory KRO (ojcostwo, władza rodzicielska) to sprawy wysokiego ryzyka.

**Skeptic:** Partia mała i obronna: scalenie, etykieta, data korpusu z diffem, podział chunka. Nowe wzory z prawa materialnego wstrzymać do przeglądu prawnika, a plan wzorów zamienić w listę zamówień dla prawnika. Rękojmia z KC wprowadzi konsumenta w błąd. Uwaga: przekierowania mogą psuć zakładki i stan w localStorage; scalać tylko pary, które naprawdę są tą samą czynnością.

**Pragmatist:** Najpierw scalenie, etykieta z datą, grupowanie katalogu, chunk; potem 8–12 wzorów z aktów w korpusie. Diff ISAP przesunąć na partię 5. Czynny żal i rękojmię KC dla konsumenta wyciąć.

**Critic:** Rdzeń partii to rzeczy, które zmniejszają ryzyko; nowe wzory są dodatkiem. Wzór „poprawny formalnie, a merytorycznie błędny” to najgorszy błąd. Etykieta „nieprzejrzany” przy każdym wzorze grozi ślepotą na ostrzeżenia; lepiej jedno ostrzeżenie na poziomie aplikacji i wyróżnianie wyjątków. Test unikalności czynności nie może scalać mechanicznie wzorów różniących się adresatem.

### Werdykt
- **Konsensus (4/4):** bez czynnego żalu (KKS poza korpusem); rękojmia z KC wyłącznie dla kupującego niebędącego konsumentem, z odesłaniem konsumenta do wzoru z ustawy o prawach konsumenta; scalenie i etykieta przed nową treścią.
- **Najsilniejsze zdanie odrębne (Skeptic):** wstrzymać wszystkie nowe wzory z prawa materialnego do przeglądu prawnika. **Odrzucone częściowo:** właściciel wprost zlecił 20–30 wzorów. Przyjmujemy dolną-środkową część zakresu (25 zamiast 28 rozważanych), odrzucając najsłabsze pozycje (kara umowna, zarządzenia z art. 109 KRO przy zagrożeniu dobra dziecka, wniosek dowodowy w sprawie podatkowej). Wszystkie nowe wzory dostają status „nieprzejrzany”, a wzory rodzinne o pochodzeniu dziecka, władzy rodzicielskiej i majątku — `high`.
- **Premise check:** Skeptic zakwestionował liczbę wzorów jako miarę postępu — przyjęte; raport podaje n/200 bez paska postępu.
- **Zmiana stanowiska Architekta:** tak — (1) diff ISAP robimy, ale wyłącznie jako raport offline (zgodnie z poleceniem właściciela), bez wpływu na UI; (2) etykieta „nieprzejrzany” jest stonowana (nie czerwona), a status „przejrzany” będzie wyróżniony — odpowiedź na uwagę Critica o ślepocie na ostrzeżenia; (3) scalamy wyłącznie pary o tej samej czynności i tym samym adresacie; stare id zostają jako przekierowania (test, że każde stare id prowadzi do istniejącego wzoru); (4) znaleziona luka korpusu: KRO art. 5–40 (m.in. wspólność ustawowa, art. 31–46 częściowo) nie ma w korpusie — wzory majątkowe cytują tylko art. 43, 46, 47, 52.
- **Rekomendacja:** GO. Kolejność: scalenie → testy niezmienników partii 4 → wzory i procedury → etykieta i data korpusu → skrypt diffu → katalog → chunki → bramki.

## Council #6 — ship/no-go po sesji 4 (koniec)

**Pytanie:** Czy wypuścić ePapug po sesji 4, a jeśli tak, to jako co: lokalne demo, publiczna beta czy produkcja?

**Kontekst przekazany głosom:** 151 wzorów (−11 duplikatów, +25), 54 procedury, etykieta „nieprzejrzany” 0/151 przejrzanych, data stanu korpusu przy wzorze; raport ISAP: 0 nowszych tekstów jednolitych, 17/20 aktów z nowelizacjami po dacie stanu (KSH 5, Ordynacja 10); brak art. 5–40 KRO; Vitest 96/96, E2E 40/40 (pierwszy przebieg 3 niepowodzenia na zimnym starcie), axe 0 na 18 stronach, npm audit 0, główny chunk 13 kB; brak operatora, polityki prywatności i przeglądu prawnika. Głosy: świeże subagenty (model sonnet), bez transkryptu i plików.

**Architect (przed odczytem głosów):** demo TAK, beta i produkcja NIE. Nowy warunek: sprawdzić, czy nowelizacje KSH i Ordynacji datowane po dacie stanu zmieniły artykuły cytowane w partii 4.

**Skeptic:** Tylko lokalne demo, bez hostowanego adresu. Zielone bramki mierzą kod, nie aktualność treści. Alternatywa: zamrozić zakres w sesji 5 (bez nowych wzorów), wygenerować raport zmian dla 17 aktów, naprawić parser KRO, wycofać wzory cytujące zmienione artykuły i oddać prawnikowi 10–15 najczęstszych wzorów zamiast 151.

**Pragmatist:** Demo teraz, ewentualnie zamknięty podgląd bez zbierania danych. Operator i polityka prywatności to najtańsze odblokowanie bety; przegląd prawnika dopiero dla produkcji. Niespodzianka: leniwe chunki mogą nie dojechać na słabym łączu — potrzebny stan błędu i ponowienie, a nie dłuższe timeouty w testach.

**Critic:** Tylko demo (ewentualnie zamknięty podgląd dla znanych osób). Najgroźniejsze są zielone bramki dające fałszywe poczucie gotowości. Przed betą: naprawić parser KRO, odświeżyć akty z nowelizacjami, zmierzyć pokrycie. Etykieta „nieprzejrzany” jest drobna i łatwa do zignorowania.

### Werdykt
- **Konsensus (4/4):** SHIP jako lokalne demo — TAK. Publiczna beta — NIE (brak operatora i polityki prywatności). Produkcja — NIE (0/151 przejrzanych, nowelizacje po dacie stanu w aktach partii 4).
- **Najsilniejsze zdanie odrębne (Skeptic):** zamrozić zakres treści w sesji 5 i zamiast nowych wzorów zrobić przegląd aktualności oraz przegląd prawnika 10–15 wzorów. **Przyjęte jako rekomendacja dla właściciela**, nie decyzja agenta — zakres sesji 5 ustala właściciel.
- **Premise check:** Skeptic zakwestionował trójpodział demo/beta/produkcja — prawdziwa bramka to aktualność i odpowiedzialność za treść. Przyjęte.
- **Zmiana stanowiska Architekta:** tak — (1) wdrożono od razu uwagę Pragmatista: `ChunkErrorBoundary` z komunikatem i „Spróbuj ponownie” zamiast białego ekranu przy nieudanym pobraniu chunka (test jednostkowy); (2) do warunków bety dopisano naprawę parsera KRO i sprawdzenie nowelizacji KSH/Ordynacji dla cytowanych artykułów; (3) zastrzeżenie Critica, że wzory rodzinne „cicho cytują brakujące artykuły”, sprawdzono: test spójności korpusu wymusza istnienie każdego cytowanego artykułu, a wzory partii 4 nie cytują art. 5–40 KRO — luka dotyczy kompletności wiedzy, nie fałszywych cytatów.
- **Rekomendacja:** **SHIP: lokalne demo TAK. Publiczna beta NIE. Produkcja NIE.**

# Sesja 5 (2026-12-05) — graf powiązań

## Council #7 — zakres i metoda wydobywania relacji (start)

**Pytanie:** Jaki zakres i jaką metodę wydobywania relacji przyjąć dla grafu powiązań między dokumentami ePapug?

**Kontekst przekazany głosom:** 20 aktów, 7907 artykułów z PDF (dzielenia, sklejone słowa, przypisy), 42 źródła, 151 wzorów, 54 procedury, obcięte listy nowelizacji, zakaz LLM, brak przeglądu prawnika. Głosy: świeże subagenty (model sonnet), bez transkryptu i plików.

**Architect (przed odczytem głosów):** parser regex na znormalizowanym tekście z mapą pozycji, cytat dosłowny; powiązania między dokumentami, wewnątrz aktu tylko klauzule posiłkowe; hierarchia tylko z cytatu; graphify tylko do klastrów i wizualizacji.

**Skeptic:** nie graf, lecz spis dosłownych odesłań bez typowania i bez UI do czasu ręcznej próbki. Typowanie to interpretacja przebrana za ekstrakcję. Przypisy z PDF dadzą fałszywe krawędzie z doskonałym cytatem.

**Pragmatist:** parser raz dla odesłań między aktami i wewnętrznych; typować tylko frazy jednoznaczne; od razu lista w UI; relevantArticles i podstawy wzorów oznaczyć osobno. Raport nierozwiązanych odesłań to darmowy test jakości ekstrakcji.

**Critic:** wąsko (odsyła / odpowiednie stosowanie), plik z raportem pokrycia, UI po próbce ok. 200 krawędzi z PDF. Indeksy górne to cicha fałszywa krawędź. Hierarchia konstytucyjna jako krawędź sugeruje analizę zgodności, której nikt nie zrobił.

### Werdykt
- **Konsensus (4/4):** parser bez LLM; przypisy i nagłówki stron odfiltrować; „tej ustawy” i niejasne cele nie linkować; nierozstrzygnięte pokazać; brak krawędzi nie oznacza braku związku; listy nowelizacji oznaczyć jako niepełne; źródła i podstawy wzorów to osobne pochodzenie (redakcja), nie przepis.
- **Najsilniejsze zdanie odrębne (Skeptic):** nie typować relacji wcale. **Odrzucone częściowo:** właściciel zlecił typy. Typ nadajemy wyłącznie z frazy sygnałowej obecnej w tym samym zdaniu i zapisujemy tę frazę (`sygnal`); bez frazy jest zwykłe „odesłanie”. Lex specialis i para materialne–procesowe bez cytatu: „nieustalona — wymaga prawnika”.
- **Premise check:** Skeptic zakwestionował potrzebę „grafu”. Dla użytkownika w UI pokazujemy listę „Powiązane akty”, nie rysunek grafu.
- **Zmiana stanowiska Architekta:** tak — (1) filtr przypisów jako osobny typ wykluczony; (2) lista nierozstrzygniętych jako element wyniku; (3) próbka kontrolna przed commitem (sprawdza agent względem tekstu korpusu, nie prawnik i nie PDF — jawnie); (4) hierarchia konstytucyjna z dopiskiem, że nie oznacza badania zgodności.
- **Rekomendacja:** GO w tym zakresie.

## Council #8 — ship/no-go grafu powiązań

**Pytanie:** Czy wydać (lokalny commit) graf powiązań i panel „Powiązane akty”?

**Kontekst przekazany głosom:** liczby grafu, test dosłowności cytatów, precyzja tylko z próbek autora, indeksy górne, luki, wyniki testów wraz z niestabilnością równoległego E2E (także na `HEAD`, ale w jednym A/B bieżące drzewo gorsze), brak operatora, polityki i prawnika. Głosy: świeże subagenty (model sonnet), bez transkryptu i plików.

**Architect (przed odczytem głosów):** SHIP do lokalnego demo z zastrzeżeniami; beta i produkcja NIE.

**Skeptic:** lokalnie warunkowo, jako „eksperymentalne”. Dosłowny cytat nie dowodzi poprawnego celu ani typu. Brak krawędzi zostanie odczytany jako brak związku. Regresji w E2E nie wykluczono. Alternatywa: domyślnie wyłączona flaga. Lokalny commit to nie publikacja.

**Pragmatist:** SHIP lokalnie: tanie, odwracalne, cytat można sprawdzić. Następny krok: ręczna losowa próbka 50 krawędzi, osobno indeksy górne, i lista dla prawnika.

**Critic:** lokalnie jako „eksperymentalne”. Ryzyko odwróconego sensu przy typie z frazy bez analizy zakresu. Przed betą próbka warstwowana (ok. 300), typy niepewne neutralnie.

### Werdykt
- **Konsensus (4/4):** lokalne demo SHIP; publiczna beta NO-GO; produkcja NO-GO.
- **Zdanie odrębne (Skeptic):** commit tylko za domyślnie wyłączoną flagą. **Odrzucone:** właściciel zlecił powiązania, panel jest zwinięty, nic nie jest publikowane (bez pusha). Wraca przed jakąkolwiek publikacją.
- **Zmiana po radzie:** panel dostał dopisek „Funkcja eksperymentalna”.
- **Warunki przed betą:** niezależna losowa próbka warstwowana względem PDF z progiem ustalonym z góry (ostrzej dla „nie stosuje się”), kontrola indeksów górnych, przyczyna niestabilności E2E, operator, polityka prywatności, prawnik.
- **Rekomendacja:** **SHIP lokalnie. NO-GO dla bety i produkcji.**

## Council #9 — komentarz do każdego artykułu

**Pytanie:** Czy dla 9 685 artykułów wygenerować komentarz modelem (A), pokazać panel „zweryfikowane źródło albo jawna luka” i przygotować licencję (B), czy zrobić coś innego (C)?

**Kontekst przekazany głosom:** 24 akty, 9 685 artykułów, 42 źródła, 31 wpisów konkretnych, 163 tylko zakres, 9 491 bez źródła, zakaz halucynacji, brak przeglądu prawnego, brak firecrawl. Głosy: świeże subagenty, bez transkryptu i plików.

**Architect (przed odczytem głosów):** B. Panel przy każdym artykule, rozdzielony wpis konkretny od zakresu, jawne 9 491 luk i osobny projekt licencyjny. Generowanie komentarzy modelem łamie zasadę „brak źródła = brak odpowiedzi” i przypisuje tezy wydawcom, których tekstu nie mamy.

**Skeptic:** B, ale bez wyjątku: żaden tekst modelu nie może być oznaczony, stylizowany ani indeksowany jako „komentarz”. Luki to argument licencyjny, nie wstyd. 163 wpisy zakresowe są groźniejsze niż 9 491 pustych, jeśli UI pokaże je przy artykule jako źródło.

**Pragmatist:** B jako produkt, nie kompromis. A to fabryka fałszywych cytatów. Pełny tekst ustaw jest publiczny; można pokryć 100% artykułów tekstem i statusem weryfikacji, ale nie komentarzem. Wpisy zakresowe można mechanicznie rozwinąć w linki do artykułów bez LLM.

**Critic:** B. Luki to biznesowy przypadek zakupu licencji, a nie porażka. Ryzyko: właściciel uzna panel za „pusty” i później po cichu zamówi A. Trzeba zapisać odrzucenie A i kolejność zakupów według zakresu, nie tylko ruchu.

### Werdykt
- **Konsensus (3/3):** B. Żadnego generowanego komentarza; panel źródeł + jawna luka; licencja jako osobny projekt.
- **Najsilniejsze zdanie odrębne (Skeptic):** wpisy zakresowe nie mogą wyglądać jak teza do artykułu — dlatego mają osobny status „zakres” i nie są liczone jako komentarz.
- **Premise check:** „komentarz do każdego artykułu” jest nieosiągalny bez licencji; osiągalne jest „każdy artykuł ma status źródła”. To zapisano w ADR 0006.
- **Rekomendacja:** **SHIP panelu i jawnej luki. NO-GO dla generowania komentarzy. GO dla przygotowania briefu licencyjnego opartego na 9 491 lukach.**

### Postscript po radzie

Po radzie właściciel wskazał **Open Commentary** (`open-commentary.com`, Apache-2.0, 106 aktów, artykuł po artykule). To nie zmienia odrzucenia A: nadal nie generujemy komentarzy. Rozszerza B o legalną warstwę treści: **9 656/9 685 artykułów** ma komentarz otwarty, 29 ma lukę. Warstwa jest oznaczona jako źródło wtórne (adwokat + AI, bez recenzji), a rejestr ekspercki (31 konkretnych wskazań) pozostaje osobny. Decyzja: `docs/ADR/0006-komentarze.md`.

## Council #10 — prawa rodzicielskie i dziecko z niepełnosprawnością (start)

**Pytanie:** Czy w jednej sesji zbudować obszar „prawa rodzicielskie + dziecko z niepełnosprawnością” z rejestrem min. 1000 źródeł, nowymi aktami, kolekcją, procedurami i wzorami?

**Głosy:** świeże subagenty (Architect, Skeptic, Pragmatist, Critic), bez wspólnego transkryptu; kontekst: Council #1, README, CONTRIBUTING, docs/REPORT.md, docs/SOURCES.md, docs/SOURCE_AUDIT.md, docs/PRIVACY.md.

**Architect:** NO-GO na deklarację „1000 źródeł w jednej sesji”; GO na rdzeń: akty z API Sejmu, kolekcja, procedury, wzory i pełna ścieżka audytu. Liczy się źródło otwarte z URL, statusem, cytatem i ograniczeniem; próg audytu warstwowego.

**Skeptic:** NO-GO w obecnym kształcie. Przy 42 źródłach audyt potwierdził 2/5 cytatów; HTTP 200 nie jest otwarciem. Skala 1000 wymaga setek ręcznych kontroli. Warunki GO: metryka pochodna (akty + artykuły + rejestr z cytatem/hashem), minimum 6 aktów rdzeniowych przed wzorami, zakaz wpisów ze stron sprzedaży, 100% źródeł użytych w regułach sprawdzone.

**Pragmatist:** GO na pionową ścieżkę: 3–6 aktów, 1 kolekcja, 3–4 procedury, 6–10 wzorów, rejestr importowany z API. Rozdzielić „zaimportowane” od „zweryfikowane”; nie deklarować 1000, jeśli audyt tego nie potwierdza.

**Critic:** warunkowe GO na rdzeń, NO-GO na 1000 jako cel. Ryzyka: luka korpusu (brak ustawy o rehabilitacji, świadczeniach rodzinnych, pieczy), krótkie terminy, dane zdrowotne (RODO art. 9), stygmatyzujący język, granica porady. Warunki: akty przed wzorami; rejestr z dowodami; język „dziecko z niepełnosprawnością”; test na dane zdrowotne; 0/563 pozostaje jawne.

### Werdykt

- **Konsensus (4/4):** GO na zweryfikowany rdzeń; NO-GO na deklarację „1000 źródeł” bez dowodów.
- **Metoda:** osobno liczyć akty/artykuły korpusu i zewnętrzne dokumenty otwarte w sesji. Rejestr wymaga URL/identyfikatora, typu, wydawcy, daty, statusu HTTP, SHA-256, cytatu ≤300 znaków i notatki. Duplikaty, błędy, paywalle i strony bez autora odrzucane.
- **Warunek publikacji:** 0/563 wzorów po przeglądzie prawnika; żaden nowy wzór nie jest oznaczony jako przejrzany.
- **Rekomendacja:** **SHIP lokalnie/demo z jawną liczbą źródeł; NO-GO dla deklaracji kompletności i produkcji bez prawnika.**

## Council #11 — kryteria źródeł (po rejestrze 1 200 orzeczeń)

**Pytanie:** Czy rejestr 1 200 orzeczeń SAOS jest akceptowalną bazą źródeł dla obszaru „prawa rodzicielskie + dziecko z niepełnosprawnością” i co dokładnie wolno o nim twierdzić?

**Kontekst przekazany głosom:** 1 200 orzeczeń otwartych przez publiczne API SAOS; każde z URL/API URL, statusem HTTP 200, sądem, sygnaturą, datą, SHA-256 znormalizowanego tekstu i cytatem ≤300 znaków; losowa próba audytu 120/120 zgodna co do hasha i cytatu. Osobno 34 ustawy / 10 811 artykułów, ale skan korpusu nie jest źródłem zewnętrznym. Brak raportów, publikacji naukowych, materiałów NGO i pełnych tekstów traktatów. 0/563 wzorów po przeglądzie prawnika.

**Architect:** Rejestr jest rzetelny jako **indeks orzecznictwa SAOS**, nie jako „baza źródeł”. Liczbowo obronny, treściowo monokulturowy; publicznie pisać „1 200 zweryfikowanych orzeczeń SAOS (1 typ źródła)”, nie „1 000+ źródeł”. Audyt 120/120 dowodzi odtwarzalności pipeline'u, nie trafności doboru. Brak mianownika selekcji i brak warstwy SN/TK/NSA/ETPC.

**Skeptic:** Akceptowalny **wyłącznie jako indeks wyszukiwania orzeczeń**. Wolumen mierzy liczbę sporów, nie autorytet. Hash i cytat potwierdzają wierność kopii, nie aktualność ani sens cytatu wyrwanego z kontekstu. Mniejszy, dobrany zestaw ram prawnych (CRPD, KRO, wybrane orzeczenia SN/NSA, raporty) uzasadnia rzetelniejsze zdania niż 1 200 niepowiązanych wyroków. Rekomendacja: dwuwarstwowo — indeks SAOS z etykietą „wynik wyszukiwania”, osobno mała warstwa źródłowa.

**Pragmatist:** Tak, ale jako oznaczona warstwa „orzecznictwo (SAOS)”, nie „baza źródeł”. Rodzicowi dziś pomaga podstawa prawna + wzór + jeden wyrok jako kontekst; 1 200 wyroków bez tekstu CRPD i Konwencji o prawach dziecka to dużo kontekstu, mało fundamentu. Uczciwe twierdzenie: „1 200 orzeczeń pobranych przez publiczne API SAOS, każde z URI, sądem, sygnaturą, datą, hashem i cytatem; próba 120/120 zgodna”. Nie: „zweryfikowane źródła”, „kompletne”, „przejrzane”.

**Critic:** Akceptowalny jako **korpus orzeczniczy z jawną metryką proveniencji i powtarzalną weryfikacją integralności** — i nic więcej. Audyt dowodzi szczelności rury, nie trafności prawnej. Dobór z fraz wyszukiwania to próba wygodna, nie losowa; brak kontroli negatywnej. Największe ryzyko: liczba 1 200 zacznie funkcjonować jako dowód autorytetu, a użytkownik zbuduje pismo na jednym korzystnym wyroku. SAOS nie gwarantuje prawomocności.

### Werdykt

- **Konsensus (4/4):** rejestr jest prawdziwy i audytowalny, ale **nie jest bazą źródeł prawa**; to warstwa orzecznicza o jednym typie źródła.
- **Dopuszczalne twierdzenie:** „1 200 orzeczeń SAOS pobranych przez publiczne API, z URL, sądem, sygnaturą, datą, SHA-256 i cytatem ≤300 znaków; losowa próba 120/120 zgodna co do hasha i cytatu; dobór przez jawnie opisane zapytania”.
- **Twierdzenia zakazane:** „1 000+ źródeł”, „kompletne źródła”, „przegląd orzecznictwa”, „linia orzecznicza”, „zweryfikowane prawnie”.
- **Najsilniejsze zdanie odrębne (Critic):** prawdziwa luka to 34 ustawy i 10 811 artykułów wykluczone z definicji „źródła zewnętrznego” — to one są podstawą cytowania i nie przeszły przeglądu prawnika.
- **Premise check (Skeptic):** „liczba źródeł” mierzy wynik zapytania, nie pokrycie tematu; idealny audyt 120/120 jest pułapką poznawczą, bo certyfikuje kopiowanie, nie jakość prawą.
- **Rekomendacja:** **GO na publikację rejestru jako jawnie oznaczonej warstwy orzeczniczej SAOS; NO-GO na reklamowanie go jako „1000 źródeł” i NO-GO na traktowanie go jako podstawy prawnej.**

## Council #12 — granica przed pokazaniem wzorów

**Pytanie:** Czy 14 nowych wzorów (orzeczenie, odwołanie, kształcenie specjalne, dowóz, świadczenie pielęgnacyjne, świadczenie wspierające, zasiłek, władza rodzicielska, kontakty, fundusz alimentacyjny, zawiadomienie o przemocy, kontakty w pieczy, urlop opiekuńczy i in.) pokazać w katalogu jako „wzór redakcyjny — nieprzejrzany”, ukryć do przeglądu prawnika, czy pokazać tylko „niskiego ryzyka”?

**Kontekst przekazany głosom:** 0/563 wzorów po przeglądzie prawnika; aplikacja nie wysyła i nie podpisuje pism; wzory wysokiego ryzyka mają banner i checklistę, ale checklista nie blokuje eksportu. Kilka nowych wzorów dotyczy spraw nieodwracalnych (przemoc, władza rodzicielska, kontakty w pieczy).

**Architect:** **A — warunkowo.** Wszystkie 14 mogą być widoczne, jeśli bramki są wymuszone w kodzie i CI, nie w prozie. Trzy wzory wysokiego ryzyka dostają twardą blokadę eksportu do chwili zaznaczenia checklisty i przeczytania „kiedy tego nie używać”. Ukrywanie wypycha rodzica do forów; C tworzy fałszywą dychotomię, bo „fundusz alimentacyjny” i „świadczenie pielęgnacyjne” wyglądają rutynowo, a mają krótkie terminy.

**Skeptic:** Żadna opcja nie jest bezpieczna w obecnym brzmieniu. **B dla wysokiego ryzyka, A wyłącznie dla wzorów wyprowadzalnych mechanicznie z korpusu.** Disclaimer nie neutralizuje terminu ani niewłaściwego organu; „nieprzejrzany, ale użyteczny” to racjonalizacja, gdy produktem jest gotowe pismo. Najgroźniejsze są wzory proceduralne, nie drażliwe tematycznie.

**Pragmatist:** **A warstwowo.** Wszystkie widoczne z etykietą, a trzy wysokiego ryzyka za ekranem z checklistą i numerami pomocy (800 12 00 02, 800 12 00 24). Rodzic, który ma złożyć wniosek w tym tygodniu, potrzebuje struktury, organu i terminu, nie certyfikatu. Bramka może zbierać dane, które wzory naprawdę wymagają prawnika najpierw.

**Critic:** **(A), ale nie w obecnej formie.** Etykieta plus checklista to deklaracja, nie zabezpieczenie. Wzory o nieodwracalnych skutkach (przemoc domowa, władza rodzicielska, kontakty w pieczy) nie powinny trafić do katalogu przed przeglądem — nawet z ostrzeżeniem. Realne ryzyko to termin, nie treść; eksport musi być zablokowany, a nie tylko opisany w prozie. Warstwa wokół wzoru (nazwa PDF, schowek, autozapis) też wymaga kontroli.

### Werdykt

- **Konsensus (4/4):** brak zgody na „wszystko widoczne bez dodatkowej bramki”. Etykieta i checklista bez wymuszenia w kodzie są niewystarczające.
- **GO warunkowe:** pozostałe wzory mogą być widoczne jako „wzór redakcyjny — nieprzejrzany”, z obowiązkową checklistą i brakiem auto-send.
- **NO-GO:** trzy wzory o nieodwracalnych skutkach — zawiadomienie o przemocy, wniosek o władzę rodzicielską, wniosek o kontakty w pieczy — **bez twardej blokady eksportu do przeglądu prawnego**.
- **Najsilniejsze zdanie odrębne (Critic):** „nieprzejrzany” jest stanem domyślnym całego katalogu, więc przestaje cokolwiek komunikować; potrzebna jest maszynowa flaga per wzór, nie akapit.
- **Rekomendacja:** **wdrożyć flagę `requiresLegalReviewBeforeExport` dla trzech wzorów, zablokować DOCX/PDF i pokazać jawny powód; resztę pokazać z checklistą.**

## Council #13 — ship/no-go po bramkach

**Pytanie:** Czy po zielonych bramkach scalić gałąź do `master` i wdrożyć, otworzyć draft PR bez merge, czy wstrzymać całą gałąź?

**Kontekst przekazany głosom:** 34 akty / 10 811 artykułów; kolekcja, 13 procedur, 14 wzorów; 1 200 orzeczeń SAOS z SHA-256 i cytatami, audyt 120/120. Bramki: tsc PASS, 241/241 testów, build PASS, 87/87 E2E, unslop 0, evidence 0 błędów, docs-links 0 martwych. Trzy wzory mają zablokowany eksport do przeglądu. **0/577 wzorów po przeglądzie prawnika**, brak operatora, regulaminu i polityki prywatności produkcji. Źródła to wyłącznie orzecznictwo. Publiczna domena istnieje, ale to wcześniejsza praca, nie zgoda na tę funkcję.

**Architect:** **B — draft PR, bez scalenia.** W statycznym SPA `master` = produkcja, więc merge jest decyzją wydawniczą, a przy 0/577 i braku operatora nie ma kto jej podpisać. Bramki mierzą zachowanie UI, nie poprawność 10 811 artykułów. Brak kill switcha: blokada eksportu to kontrola kliencka, pełna treść i tak jedzie w bundlu.

**Skeptic:** **B.** Zielone bramki to dowód, że rurociąg działa, nie że treść jest zgodna z prawem. Audyt 120/120 potwierdza integralność transkrypcji, nie trafność cytatu. Skoro trzy wzory blokujemy z powodu braku przeglądu, ta sama logika dotyczy pozostałych 574 — dlatego nie ma podstaw do merge. Merge jest trwalszy niż deploy: staje się bazą dla kolejnych PR-ów.

**Pragmatist:** **B, ale rozdzielić:** korpus i rejestr orzeczeń do merge po recenzji treści, 14 wzorów zostawić w drafcie. Wartość użytkowa siedzi w korpusie i rejestrze, nie w nieprzejrzanych wzorach. C odrzucam, bo zamraża 241 testów i gwarantuje rozjazd gałęzi. A wymaga operatora i regulaminu, których nie ma.

**Critic:** **B.** Brak operatora i jakiegokolwiek przeglądu oznacza brak podmiotu odpowiedzialnego za treść. Domena już żyje, więc „merge bez deployu” jest iluzją. Blokadę trzech wzorów można ominąć przez print CSS, DevTools lub kopiowanie DOM w 30 sekund; to bariera UX, nie bezpieczeństwa. Liczba 1 200 zostanie odczytana jako siła dowodowa, choć mierzy rozmiar rejestru.

### Werdykt

- **Konsensus (4/4):** **B — draft PR, bez merge do `master` i bez wdrożenia.**
- **Najsilniejsze zdanie odrębne (Pragmatist):** rozdzielić gałąź; korpus i rejestr mogą iść osobno, wzory zostałyby w drafcie.
- **Premise check (Skeptic):** zielone bramki nie są dowodem bezpieczeństwa prawnego; są dowodem spójności implementacji.
- **Ograniczenie, które trzeba nazwać:** blokada eksportu w statycznym SPA jest barierą interfejsu, nie kontrolą bezpieczeństwa. Treść wzoru jest w bundlu; zdeterminowany użytkownik może ją odtworzyć. Nie wolno przedstawiać jej jako nieomijalnej.
- **Warunki zmiany decyzji:** nazwany operator + regulamin + polityka prywatności, osobny staging (master bez auto-deploy) oraz przegląd lub usunięcie trzech wzorów wysokiego ryzyka z bundla.
- **Rekomendacja:** **draft PR, jawny raport ograniczeń, brak merge i deploy bez pisemnej zgody właściciela.**
