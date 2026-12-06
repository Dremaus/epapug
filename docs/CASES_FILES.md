# Moje sprawy — pliki i wstępna analiza

## Co robi funkcja

W „Moich sprawach” możesz dodać plik do sprawy. ePapug odczyta tekst **lokalnie w przeglądarce**, rozpozna typ dokumentu i pokaże:

- sygnały, które znalazł w tekście,
- możliwe daty i kwoty (jako wyciąg, nie obliczenie terminu),
- możliwe kolejne kroki informacyjne,
- linki do katalogu wzorów i kalkulatora terminów,
- stałe zastrzeżenie: **to tylko informacja, nie porada prawna**.

Funkcja nie ocenia szans, nie przewiduje wyniku, nie wysyła plików i nie składa pism.

## Obsługiwane formaty

| Format | Odczyt | Uwagi |
| --- | --- | --- |
| TXT, MD, CSV, JSON | tak | zwykły tekst |
| PDF | tak | pierwsze 20 stron; PDF ze skanem może nie mieć warstwy tekstowej |
| DOCX | tak | przez `mammoth`, tylko tekst |
| Obraz (JPG, PNG, WEBP) | tylko załącznik | **bez OCR**; użytkownik może wkleić treść ręcznie |
| Inne | nie | jawny komunikat, bez udawania odczytu |

Limit: 10 MB na plik. W sejfie zapisujemy wyciąg tekstu (maks. 10 000 znaków na plik) i analizę, **nie oryginalny plik**.

## Jak działa analiza

Analiza jest deterministyczna i opiera się na słowach kluczowych. Rozpoznaje m.in.:

- wezwanie do zapłaty,
- wypowiedzenie umowy,
- mandat lub grzywnę,
- alimenty,
- rozwód lub separację,
- decyzję administracyjną,
- pismo sądowe lub pozew,
- postępowanie egzekucyjne,
- sprawę ZUS,
- najem lub eksmisję,
- reklamację konsumencką,
- ochronę danych osobowych,
- zatrzymanie lub sprawę karną.

Dla każdego typu pokazuje 4–6 neutralnych kroków. Przykład dla wezwania do zapłaty: ustal nadawcę, sprawdź kwotę i podstawę, sprawdź termin, nie ignoruj pisma, skonsultuj się z prawnikiem.

**Czego analiza nie robi:**

- nie stwierdza, czy roszczenie jest zasadne,
- nie oblicza terminu za użytkownika,
- nie wskazuje, czy sprawa jest wygrana,
- nie zastępuje prawnika,
- nie wysyła i nie podpisuje pisma.

## Prywatność

- Pliki są czytane w przeglądarce; nie ma żądania HTTP z ich treścią.
- Sejf „Moje sprawy” jest szyfrowany AES-GCM; klucz pochodzi z hasła PBKDF2.
- Zapisujemy tylko wyciąg tekstu i analizę, nie oryginalny plik.
- Dziennik zdarzeń zapisuje liczbę plików i fakt analizy, bez treści.
- Obrazy bez OCR nie są analizowane — użytkownik widzi jawne ograniczenie.

## Ograniczenia

1. **Brak OCR.** Skan PDF lub zdjęcie mogą nie dać tekstu. Wtedy trzeba wkleić treść ręcznie.
2. **Możliwa błędna klasyfikacja.** Słowa kluczowe mogą pasować do złego typu dokumentu; wynik jest tylko wskazówką.
3. **Daty i kwoty to wyciąg.** Nie każda data jest terminem, nie każda kwota jest należna.
4. **Brak przeglądu prawnego.** Status wzorów pozostaje 0/563; analiza nie zmienia tego statusu.
5. **Brak auto-send.** ePapug nie składa pisma w urzędzie, sądzie ani u komornika.

## Testy

- `src/lib/case-file-analysis.test.ts` — rozpoznawanie typów, dat, kwot, plik tekstowy, łączenie tekstu.
- `e2e/cases.spec.ts` — plik tekstowy daje analizę i zastrzeżenie; obraz bez OCR pokazuje jawne ograniczenie.

## Przykład

Plik `wezwanie.txt` z treścią „Wezwanie do zapłaty kwoty 1 200 zł w terminie 7 dni”:

- typ: **Wezwanie do zapłaty**,
- kwota: **1 200 zł**,
- data: zależnie od treści,
- kroki: nadawca, kwota i podstawa, termin, brak ignorowania, prawnik,
- zastrzeżenie: **to tylko informacja, nie porada prawna**.
