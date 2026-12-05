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
