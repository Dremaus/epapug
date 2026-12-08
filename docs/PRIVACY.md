# Prywatność i dane lokalne

**To nie jest polityka prywatności usługi.** ePapug działa jako statyczna aplikacja w przeglądarce; nie ma backendu aplikacji, konta użytkownika ani telemetrii. Ten dokument opisuje, co faktycznie dzieje się z danymi w kodzie.

## Co zostaje na urządzeniu

| Dane | Gdzie | Szyfrowanie |
| --- | --- | --- |
| Zgoda na zastrzeżenie | `localStorage`, klucz `epapug.disclaimer.consent` | nie |
| Lokalny dziennik zdarzeń | `localStorage`, klucz `epapug.audit` | nie |
| Sejf „Moje sprawy” | `localStorage`, klucz `epapug.cases.v1` | AES-GCM 256 |
| Wyciąg tekstu plików i wklejonej treści oraz analiza | wewnątrz zaszyfrowanego sejfu | AES-GCM 256 |

Sejf jest szyfrowany kluczem wyprowadzonym z hasła przez PBKDF2-SHA256 (250 000 iteracji) z losowym salt i IV. Hasło nie jest zapisywane. **Nie ma odzyskiwania hasła** — bez hasła dane pozostają nieczytelne.

## Pliki

- TXT, MD, CSV, JSON, PDF i DOCX są czytane **lokalnie w przeglądarce**.
- PDF jest czytany do 20 stron; PDF bez warstwy tekstowej może nie dać tekstu.
- DOCX jest czytany przez `mammoth`, tylko tekst.
- Obrazy (JPG, PNG, WEBP) **nie mają OCR**. Użytkownik może wkleić treść ręcznie.
- W sejfie zapisywany jest wyciąg tekstu (maks. 20 000 znaków na plik), wklejona treść (maks. 20 000 znaków) i analiza, **nie oryginalny plik**.
- Test E2E sprawdza, że analiza TXT nie wysyła żądań poza `127.0.0.1`/`localhost`.

## Czego aplikacja nie robi

- Nie wysyła plików, notatek ani analiz na serwer.
- Nie ma telemetrii, trackerów reklamowych ani zewnętrznych fontów.
- Nie podpisuje i nie wysyła pism.
- Nie tworzy konta ani profilu użytkownika.
- Nie pobiera danych z prawdziwych spraw.

## Dziennik zdarzeń

`epapug.audit` zawiera maksymalnie 200 wpisów: datę, nazwę zdarzenia i metadane, takie jak liczba plików, informacja czy tekst był analizowany albo czy sprawa ma termin. **Nie zawiera tytułów spraw, treści pism, kwot ani nazw plików.** Dziennik nie jest szyfrowany; każdy, kto ma dostęp do profilu przeglądarki, może go odczytać.

## Eksport, blokada i usuwanie

- **Eksport zaszyfrowany** tworzy plik JSON z zaszyfrowanym blobem. Bez hasła jest bezużyteczny; test E2E sprawdza brak jawnego tytułu.
- **Zablokuj** czyści stan sesji i wymaga ponownego hasła.
- **Usuń wszystko** usuwa sejf z `localStorage`. Test E2E sprawdza, że po przeładowaniu nie ma danych.
- Wyczyszczenie danych witryny w przeglądarce również usuwa sejf; nie ma kopii po stronie serwera.

## Cache aplikacji (service worker)

W trybie produkcyjnym rejestrowany jest `public/sw.js`. Cache obejmuje **tylko statyczne zasoby tej samej domeny** (powłoka aplikacji, pliki JS/CSS, korpus aktów, manifest, favicon). Service worker nie ma dostępu do `localStorage`, nie cache'uje żądań `POST` ani danych sejfu. Wyczyszczenie danych witryny usuwa także ten cache.

## Dane o zdrowiu i niepełnosprawności

Orzeczenia, zaświadczenia i dokumentacja medyczna mogą zawierać dane o zdrowiu, którym RODO (art. 9) nadaje szczególną ochronę. ePapug nie potrzebuje diagnozy ani kodu choroby do analizy tekstu. Nie wpisuj do notatek i wzorów danych medycznych, których organ nie wymaga. Sejf spraw jest lokalny i szyfrowany, ale to nie zwalnia z obowiązku minimalizacji danych.

## Granice ochrony

Szyfrowanie chroni przed odczytem `localStorage` bez hasła, ale **nie chroni przed**:

- złośliwą wtyczką lub skryptem działającym w kontekście strony,
- przejęciem urządzenia i profilem przeglądarki odblokowanym hasłem,
- keyloggerem,
- błędem użytkownika (np. eksportem pliku i udostępnieniem go razem z hasłem).

To narzędzie lokalne, nie sejf klasy enterprise. Nie przechowuj w nim danych, których utrata lub ujawnienie byłoby krytyczne.

## Wdrożenie publiczne

Repozytorium nie zawiera operatora, domeny ani polityki prywatności usługi. Jeśli ktoś wdraża ePapug publicznie, musi sam zapewnić hosting, logi serwera, podstawę prawną i informację o prywatności. Sam kod aplikacji nie wysyła danych spraw do serwera, ale hosting może logować żądania HTTP do plików statycznych.
