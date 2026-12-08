# Growth log

## Wpis 1 — metryka, której nie da się zweryfikować, produkuje fikcję

**Root cause:** Specyfikacja wymagała „1000 przeanalizowanych źródeł” i „50 skilli” w jednej sesji. Taka liczba jest nieweryfikowalna w tym budżecie, więc każda próba „dowiezienia” jej kończy się notatkami z tytułów, czyli dokładnie tym, czego projekt zakazuje. Problem nie leżał w dyscyplinie, lecz w metryce.

**Rule:** Zakres definiuj testem cytatu, nie licznikiem. Jeśli nie możesz otworzyć źródła i pokazać fragmentu, nie licz go. Lepiej 40 otwartych źródeł i jawna luka niż 1000 wpisów bez treści.

**Signal:** Gdy liczba źródeł rośnie szybciej niż liczba otwartych URL-i i cytatów, to sygnał pozorności. Gdy test cytatu jest trudniejszy niż dopisanie pozycji, tnij pozycje, nie test.

**Transfer:** Dotyczy każdego researchu, benchmarku i audytu. Metryka „pokrycie” musi mieć jednostkę, którą można otworzyć.

## Wpis 2 — infrastruktura przeżywa treść

**Root cause:** 50 wzorów starzeje się w kwartał; pipeline pobierania, hash, walidacja cytatu i test integralności starzeją się znacznie wolniej. Inwestycja w treść bez infrastruktury daje efekt jednorazowy i dług techniczny.

**Rule:** Najpierw zbuduj powtarzalny ingest i walidację, potem dokładaj treść partiami. Każda partia musi przejść ten sam test.

**Signal:** Jeśli dodanie nowego aktu wymaga ręcznej edycji wielu plików, infrastruktura jest za słaba. Jeśli nowy akt psuje stary cytat, brakuje testu regresji.

**Transfer:** Docs, dane, benchmarki, listy źródeł — wszędzie liczy się pipeline, nie jednorazowy wynik.

## Wpis 3 — odmowa jest funkcją, nie błędem

**Root cause:** W aplikacji prawnej brak odpowiedzi wygląda jak porażka produktu, więc zespoły uzupełniają luki domysłem. To odwraca zaufanie: użytkownik nie wie, kiedy wynik jest prawdziwy.

**Rule:** Brak źródła = brak odpowiedzi. Komunikat odmowy musi być równie dopracowany jak wynik: co sprawdzono, czego brakuje, co zrobić dalej.

**Signal:** Gdy użytkownik nie odróżnia wyniku od domysłu, interfejs kłamie. Gdy odmowa nie ma następnego kroku, produkt jest ślepą uliczką.

**Transfer:** Każdy system z niepewnością powinien mieć zaprojektowaną odmowę, nie tylko happy path.

---

# Sesja 3 (2026-12-05)

## Wpis 4 — klucz dopasowania zakłada kształt danych, którego dane nie mają

**Root cause:** Test spójności i `CitationBlock` szukały artykułu wyrażeniem `(\d+)\s*([a-z]?)`, czyli z jednoliterowym sufiksem. KKW ma artykuły z sufiksem wieloliterowym (43la, 43lc, 43ld, 43lk), więc poprawne cytaty były odrzucane jak fikcyjne. Z kolei artykuły z indeksem górnym (183¹ KPC, 61¹ KRO, 480² KPC) w ogóle nie istnieją jako osobne rekordy, bo korpus scala je z artykułem bazowym. Oba błędy mają wspólną przyczynę: regułę dopasowania napisano z pamięci o prawie, a nie z danych.

**Rule:** Zanim napiszesz klucz dopasowania, policz rzeczywisty rozkład kształtów w danych (np. wszystkie wartości `numberSuffix`). Wyrażenie ma pokryć to, co jest, a test ma odrzucić to, czego nie ma.

**Signal:** Test „fikcyjny cytat” odrzuca artykuł, który widać w PDF. Albo przepis da się przeczytać w ISAP, ale nie da się go zacytować osobno w aplikacji.

**Transfer:** Dotyczy każdego identyfikatora z zewnętrznego źródła: sygnatur, numerów paragrafów, kodów pocztowych. Najpierw przegląd danych, potem regex.

**Kolejny przykład (sesja 4):** generator `content-coverage.mjs` liczył cytowania aktów regexem `actSlug: '…'` po kodzie źródłowym. Wzory budowane helperami (`kc('415')`) nie zawierają tego napisu, więc KC miał „3” zamiast 17. Ta sama przyczyna: miara oparta na założonym kształcie źródła, nie na danych. Poprawka: generator ładuje moduły przez Vite SSR i liczy z tablicy `TEMPLATES`.

## Wpis 5 — wspólny katalog roboczy z innym agentem: cudza praca to nie twoja praca

**Root cause:** W trakcie sesji inny agent zrobił commit `2d764ef` („wip: integrate session 3 templates…”), który objął część moich plików i dodał nieużywany `session3-helpers.ts`. Odkryłem to dopiero przy `git log`, bo zakładałem, że drzewo zmienia się tylko z moich edycji. Skutek: liczby w dokumentach (41 procedur) rozjechały się z danymi (45), a część pracy była już zacommitowana pod cudzym opisem.

**Rule:** W folderze współdzielonym sprawdzaj `git log` i `git status` na początku każdej fazy i przed każdym raportem. Liczby do dokumentów bierz z generatora (`npm run coverage`), nie z pamięci. Commituj tylko własne pliki, a cudzych commitów nie cofaj.

**Signal:** Liczba w dokumencie różni się od liczby z generatora. W `git log` jest commit, którego nie robiłeś. W drzewie pojawia się plik, którego nie tworzyłeś.

**Transfer:** Każda praca równoległa (subagenty, sesje, ludzie). Stan repozytorium to fakt do sprawdzenia, nie założenie.

## Wpis 6 — test istnienia cytatu nie jest testem trafności

**Root cause:** Wszystkie bramki były zielone, a w dokumencie napisałem, że termin sprzeciwu wynika z „art. 505 § 1 KPC”. Artykuł istnieje, więc żaden test by tego nie złapał, ale nie on ustala termin. Ten sam mechanizm wskazały wszystkie trzy głosy rady #4: testy mierzą istnienie artykułu, nie to, czy środek, sąd i termin są właściwe.

**Rule:** Każde zdanie „termin wynika z art. X” sprawdzaj z treścią artykułu X, nie z listą `legalBasis`. W dokumentach używaj tylko przykładów skopiowanych z danych, nie przepisanych z pamięci.

**Signal:** Przykład w dokumentacji brzmi wiarygodnie, ale nie da się go znaleźć `grep`-em w plikach z danymi.

**Transfer:** Każdy system, który waliduje referencje (linki, cytaty, identyfikatory). Istnienie referencji ≠ poprawność twierdzenia, które na niej opierasz.


# Sesja 4 (2026-12-05)

## Wpis 7 — skrypt zamiany tekstu, który nie sprawdza trafienia, gubi zmiany po cichu

**Root cause:** Edycje robiłem skryptami `s.replace(stary, nowy)`. Część plików ma końce linii CRLF, więc wzorzec z `\n` nie pasował i `replace` nic nie zmieniał, bez błędu. Zmiana typu `LetterTemplate.review` w `types.ts` przepadła, a Vitest był zielony, bo esbuild nie sprawdza typów. Błąd wyszedł dopiero w `tsc --noEmit`.

**Rule:** Każda zamiana w skrypcie ma asercję trafienia (`if (!s.includes(a)) throw`), a plik normalizuję do LF przed dopasowaniem i przywracam oryginalne końce linii przy zapisie. Po edycji danych lub typów uruchamiam `tsc --noEmit`, nie tylko testy.

**Signal:** Testy zielone, ale funkcja „nie działa” albo `git diff --stat` nie pokazuje pliku, który miał się zmienić. `file` raportuje „with CRLF line terminators”.

**Transfer:** Każda automatyczna modyfikacja plików (sed, codemody, migracje). Cicha operacja bez efektu jest gorsza niż błąd.

## Wpis 8 — zwykły obiekt jako mapa dla kluczy z zewnątrz trafia w prototyp

**Root cause:** Przekierowania starych id zapisałem jako literał obiektu i czytałem `TEMPLATE_REDIRECTS[id]`, gdzie `id` pochodzi z adresu URL. Dla `/wzory/constructor` wynik to funkcja `Object`, więc aplikacja „przekierowywała” w nonsens. Test na zwykłych id tego nie złapie.

**Rule:** Dla kluczy z URL, formularza lub pliku używam `Object.hasOwn` albo `Map`. Test zawsze obejmuje `constructor`, `__proto__` i `toString`.

**Signal:** Lookup typu `obj[userInput]` w kodzie routingu, konfiguracji albo słowników tłumaczeń.

**Transfer:** Każdy słownik indeksowany danymi z zewnątrz (JS/TS, także JSON z API).

## Wpis 9 — różnica względem obciętej kopii daje fałszywe „nowe” elementy

**Root cause:** Raport ISAP pokazał 145 „nowych” nowelizacji KPC. Korpus zapisuje najwyżej 400 powiązań aktu (`changes.slice(0, 400)`), więc różnica zbiorów „ISAP minus korpus” zawierała wszystko, co obcięto. Liczba była dramatyczna i fałszywa.

**Rule:** Przed porównaniem z zapisaną kopią sprawdzam, czy kopia jest kompletna (limit, paginacja, filtr). Gdy nie jest, nie liczę różnicy zbiorów; używam kryterium niezależnego od kopii (tu: data nowelizacji późniejsza niż data stanu tekstu) i jawnie oznaczam „n/d (lista obcięta)”.

**Signal:** Wynik diffu rzędu setek przy jednym akcie albo liczba „nowych” bliska rozmiarowi limitu.

**Transfer:** Synchronizacja z API z paginacją, porównania snapshotów, raporty „co się zmieniło” na danych z limitem.

## Wpis 10 — „flaka na zimnym starcie” to objaw do zdiagnozowania, nie do ponowienia

**Root cause:** Po przeniesieniu strony głównej do leniwego chunka pierwsze testy E2E w świeżo uruchomionej przeglądarce co drugi raz wisiały na „Wczytywanie…”. Kusiło, by uznać to za flakę albo podnieść timeout. Trace pokazał żądania chunków bez odpowiedzi, a `curl` do tego samego serwera — 10 ms. Eksperymenty kontrolne obaliły hipotezę service workera; zniknęło dopiero po usunięciu dynamicznego importu z pierwszego ekranu.

**Rule:** Niepowodzenie powtarzalne w określonych warunkach (zimny start, pierwszy test) traktuję jako regresję mojej zmiany, dopóki trace i eksperyment kontrolny nie pokażą inaczej. Każdą hipotezę sprawdzam co najmniej 2–3 przebiegami w tych samych warunkach, a zmiany z obalonych hipotez cofam.

**Signal:** Test przechodzi osobno i „za drugim razem”, a pada tylko w pierwszym przebiegu po buildzie lub w pierwszym teście workera.

**Transfer:** Optymalizacje ładowania (lazy, code splitting, cache), które zmieniają kolejność żądań na pierwszym ekranie.

## Sesja 5

## Wpis 11 — dosłowny cytat dowodzi istnienia tekstu, nie relacji

**Root cause:** Parser dawał krawędzie z poprawnym cytatem i złym znaczeniem: nazwa kodeksu wewnątrz tytułu ustawy zmieniającej, typ przypięty do aktu wspomnianego tylko opisowo. Test „cytat istnieje” był zielony.
**Rule:** Przy ekstrakcji relacji obok niezmiennika dosłowności czytam losową próbkę i każdą klasę błędu zamieniam w test.
**Signal:** Cytat zaczyna się od „o zmianie…” albo „o którym mowa w…”.

## Wpis 12 — przed obwinieniem środowiska uruchom czystą bazę, i to naprzemiennie

**Root cause:** Pierwsza próba kontrolna na `HEAD` przeszła 48/48 i wskazywała na moją zmianę; późniejsza na tym samym `HEAD` padła tak samo. Pojedyncze porównanie przy zmiennym obciążeniu nic nie rozstrzyga.
**Rule:** A/B przy niestabilnych testach robię naprzemiennie i co najmniej dwa razy na wariant, a nierozstrzygnięty wynik zapisuję jako nierozstrzygnięty.
**Signal:** Liczba porażek zmienia się między identycznymi przebiegami.

## Wpis 13 — kodowanie pliku to część dowodu, nie kosmetyka

**Root cause:** Zapis polskich plików przez PowerShell Set-Content -Encoding UTF8 w środowisku z inną stroną kodową zamienił znaki ł, ą, ę na sekwencje zastępcze. Testy treści nadal przechodziły częściowo, bo część stringów nie zawierała uszkodzonych znaków, a UI wyglądał poprawnie w podglądzie. Dopiero test języka i ręczne otwarcie pliku ujawniły mojibake.

**Rule:** Pliki z polskim tekstem zapisuję przez narzędzie edycyjne albo Node z jawnym utf8, a po każdej masowej zmianie skanuję repo pod kątem U+FFFD. Test na diakrytyki jest bramką, nie ozdobą.

**Signal:** W pliku pojawia się znak zastępczy U+FFFD albo sekwencja Ĺ, a test dopasowania frazy z polskim znakiem nagle nie trafia.
