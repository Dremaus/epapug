# ePapug – PRD

Stan na 2026-12-17, kod `master` z 2026-12-16 (`60e133f`) · autor: Dremaus · szkic do przeglądu

## Cel produktu i zakres

ePapug pokazuje polskie prawo zwykłym ludziom: przepis, procedurę, termin i wzór pisma, zawsze z artykułem i źródłem. Drugim kanałem ma być telefon w zakładzie karnym, dla osób bez internetu.

**Problem:** teksty ustaw są publiczne, ale trudno znaleźć właściwy artykuł, termin i organ. Osadzony ma dostęp tylko do aparatu telefonicznego.

**Poza zakresem:** porada prawna, ocena szans w sprawie, strategia, reprezentacja, wysyłanie pism za użytkownika, poufność rozmów z budki, zastępowanie obrońcy.

## Użytkownicy i role

| Użytkownik | Czego potrzebuje | Dostęp |
| --- | --- | --- |
| Obywatel, przedsiębiorca | Przepis, termin, wzór pisma | Strona WWW bez konta |
| Rodzic dziecka z niepełnosprawnością | Procedury i wnioski w jednym miejscu | Strona WWW, osobna kolekcja |
| Osadzony w zakładzie karnym | Przepis odczytany przez telefon, informacja o pomocy prawnej | Aparat w zakładzie, klawiatura, później głos |
| Tymczasowo aresztowany | To samo | Wyłączone do wyjaśnienia przepisów (luka L1) |
| Prawnik sprawdzający treść | Kolejka wzorów do przeglądu | Repozytorium; panelu nie ma |
| Dyrektor zakładu, operator telefonów | Zasady, godziny, rozliczenie | Umowa i raporty |

## Wymagania funkcjonalne: strona WWW

| ID | Wymaganie | Kryterium akceptacji | Stan |
| --- | --- | --- | --- |
| FR-01 | Baza przepisów | Teksty jednolite z API Sejmu z datą i sumą kontrolną | zrobione – 34 akty, 10 811 artykułów |
| FR-02 | Czysty tekst artykułów | Brak sklejonych słów; próba porównana z PDF | częściowo – ok. 2100 artykułów ma sklejone słowa |
| FR-03 | Wyszukiwanie | Wynik z artykułem i źródłem; brak źródła = odmowa | zrobione |
| FR-04 | Szukanie zwykłym językiem | „Zalał mnie sąsiad” prowadzi do właściwego przepisu dla 10 typowych spraw | nie zaczęte |
| FR-05 | Procedury | Organ, termin, opłata, odwołanie | zrobione – 67 przewodników |
| FR-06 | Kalkulator terminów | Zgodny z KPA i KC, dni wolne z Wigilią | zrobione; poprawki z 2026-12-16 scalone |
| FR-07 | Wzory pism | Pola, podstawa prawna, eksport DOCX i PDF | zrobione – 577 wzorów |
| FR-08 | Przegląd wzorów przez prawnika | Status i data przeglądu przy każdym wzorze | nie zaczęte – 0 z 577; 201 ma wysokie ryzyko |
| FR-09 | Notes spraw | Zaszyfrowany, tylko w przeglądarce | zrobione |
| FR-10 | Dane operatora, regulamin, prywatność | Prawdziwe dane zamiast pola „do uzupełnienia” | zablokowane – dane podaje właściciel |

## Wymagania funkcjonalne: telefon w zakładzie karnym

| ID | Wymaganie | Kryterium akceptacji | Stan |
| --- | --- | --- | --- |
| ZK-01 | Menu na klawiaturze | Wybór aktu i artykułu, powtórz, wstecz, zakończ na każdym poziomie | częściowo – logika i testy; nie połączono z telefonią |
| ZK-02 | Darmowe minimum | Konstytucja, pomoc prawna, skargi, 112 i rezygnacja zawsze za 0 zł | częściowo – reguła w kodzie |
| ZK-03 | Cena przed opłatą | Cena zapowiedziana głosem, opłata dopiero po `#` | częściowo – reguła w kodzie |
| ZK-04 | Tylko sprawdzone treści | Odtwarzany jest wyłącznie segment ze statusem „przejrzany” | częściowo – reguła jest, przejrzanych treści brak |
| ZK-05 | Rozliczenie z operatorem | Porównanie z danymi operatora, różnice poniżej 1% | częściowo – księga i adaptery bez prawdziwego operatora |
| ZK-06 | Odpowiedź głosowa przez Versus | Pytanie głosem, krótka odpowiedź z cytatem, odmowa bez źródła | częściowo – oba końce mają kod; mowy, modelu i dźwięku nie testowano |
| ZK-07 | Informacja o AI i braku poufności | Zapowiedź na początku każdego połączenia | częściowo – w skrypcie |
| ZK-08 | Areszty śledcze | Osobny tryb zgodny z zasadami dla aresztowanych | zablokowane – luka L1 |

**Pierwszy pilot działa na klawiaturze, bez AI.** Głos i Versus dochodzą po osobnym teście. Decyzje opisują ADR-0007 i ADR-0008; oba mają status „proposed”.

## Wymagania niefunkcjonalne

| ID | Wymaganie | Stan |
| --- | --- | --- |
| NFR-01 | Model AI nie ustala prawa; cytat musi istnieć w bazie przepisów | zrobione w kodzie |
| NFR-02 | Treść pytań i nagrania nie trafiają do logów | zrobione w kodzie; do sprawdzenia w pilocie |
| NFR-03 | Początek dźwięku: 95% połączeń poniżej 300 ms | nie zmierzone |
| NFR-04 | Dostępność usługi telefonicznej od 99,5% w godzinach działania | nie zmierzone |
| NFR-05 | Strona działa na słabym łączu (indeks wyszukiwania miał 7,5 MB) | nie zmierzone |
| NFR-06 | Ocena skutków dla danych (DPIA) zatwierdzona przed pilotem | częściowo – szkic |

## Rola asystenta Versus

- **Strona:** panel „Asystent redakcyjny” odpowiada z cytatami z bazy ePapug. Kod jest wdrożony, asystent niepodłączony (sprawdzone 2026-12-17: `configured: false`).
- **Telefon:** Versus rozpoznaje pytanie, szuka artykułu i układa krótką odpowiedź. ePapug sprawdza każdy cytat i decyduje, czy ją odtworzyć.
- **Wynik testu samego wyszukiwania (2026-12-08):** właściwy artykuł na pierwszym miejscu w 23 z 30 pytań, w pierwszej trójce w 29 z 30; 5 z 5 odmów poprawnych. Pytanie „Jaka kara za oszustwo?” nie trafiło.

## Dane i prawo

- Pytania z budki dotyczą spraw karnych. Do czasu umowy powierzenia i DPIA tylko demo na zmyślonych danych.
- Próbny dostęp NVIDIA nie nadaje się do produkcji. Potrzebny jest płatny plan z umową albo własny mini PC (minimum 16 GB, zalecane 32 GB pamięci).
- Potrzebne: zgoda dyrektora, umowa z operatorem, przegląd prawny.
- **Luki prawne:** L1 – telefon tymczasowo aresztowanych, L2 – regulamin i rozmowy telefoniczne, L3 – jawność cen i reklamacje. Dokumenty są niespójne co do art. 217c KKW: opis rynku się na niego powołuje, a opis techniczny go nie znalazł. Sprawdzić w ISAP.
- Kod na licencji MIT, otwarte komentarze Apache-2.0 bez recenzji prawnika.

## Technologia

React 19 i TypeScript bez własnej bazy, przepisy w plikach JSON. Telefon to osobne usługi `services/ivr-gateway` i `services/billing`. Hosting strony: Acer, `epapug.dremauslab.pl`.

## Finansowanie i mierniki

Strona jest bezpłatna. W kanale telefonicznym domyślny model to podział przychodu z operatorem; darmowe minimum powinien pokryć sponsor, organizacja społeczna lub zakład. Numer o podwyższonej opłacie odrzucony. Opisane publicznie stawki rozmów to ok. 0,10–0,29 zł za minutę. Wyceny usług nie ma.

| Miernik pilota | Próg |
| --- | --- |
| Różnice w rozliczeniach | poniżej 1% |
| Reklamacje rozliczeniowe | poniżej 5 na 1000 połączeń |
| Dostarczona płatna treść | od 99% |
| Naliczenie za darmowe minimum | 0 bez zwrotu; inaczej stop |
| Incydent prywatności wysokiej wagi | 0; inaczej stop |

## Ryzyka

| Ryzyko | Co robimy |
| --- | --- |
| Błędny wzór lub termin zaszkodzi w sprawie | Przegląd prawnika zaczyna się od 201 wzorów wysokiego ryzyka |
| Zarabianie na osobach bez wyboru | Darmowe minimum, cena przed opłatą, limit, łatwa rezygnacja |
| AI poda zły przepis | Walidacja cytatu, odmowa, pilot bez AI |
| Brak zgody zakładu lub operatora | Rozmowy przed dalszym kodem telefonii |

## Etapy

1. **Treść:** naprawić sklejone słowa, wpisać operatora i regulamin, znaleźć prawnika i zacząć przegląd.
2. **Rozmowy:** jeden zakład karny i jeden operator; wyjaśnić L1–L3.
3. **Pilot ZK:** jeden zakład, 6–8 tygodni, klawiatura, bez aresztów i bez AI.
4. **Głos z Versus:** test na nagraniach, własny sprzęt lub płatny plan, potem decyzja.
5. **Areszty śledcze:** po zamknięciu L1.

## Otwarte pytania

| Pytanie | Kto decyduje |
| --- | --- |
| Kto jest operatorem i administratorem danych? | właściciel |
| Który zakład i operator na pilot? | właściciel |
| Kto płaci za przegląd prawny i darmowe minimum? | właściciel; możliwa organizacja społeczna |
| Czy aresztowany może korzystać i za czyją zgodą? | prawnik |

## Źródła

`README.md`, `docs/REPORT.md`, `docs/REVIEW_QUEUE.md`, `docs/PILOT_ZK.md`, `docs/ZK_TELEPHONY.md`, `docs/BILLING.md`, `docs/PRISON_TELECOM_MARKET.md`, `docs/PRIVACY_DPIA.md`, `docs/VERSUS.md`, ADR-0007, ADR-0008; w repozytorium Versus `docs/BOOTH.md` i `docs/models/RESULTS-epapug-booth.md`.
