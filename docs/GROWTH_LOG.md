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
