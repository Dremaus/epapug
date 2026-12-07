# Moje sprawy — pliki i wstępna analiza

## Co robi funkcja

W „Moich sprawach” możesz dodać plik do sprawy. ePapug odczyta tekst **lokalnie w przeglądarce**, rozpozna typ dokumentu i pokaże:

- sygnały, które znalazł w tekście,
- możliwe daty i kwoty (jako wyciąg, nie obliczenie terminu),
- możliwe kolejne kroki informacyjne,
- linki do katalogu wzorów i kalkulatora terminów,
- stałe zastrzeżenie: **to tylko informacja, nie porada prawna**.

Funkcja nie ocenia szans, nie przewiduje wyniku, nie wysyła plików i nie składa pism.

**Prywatność:** co dokładnie zostaje w przeglądarce, jak działa szyfrowanie i czego nie chroni — [`PRIVACY.md`](PRIVACY.md).

## Druk sprawy

Zapisana sprawa ma przycisk **„Drukuj sprawy”**. Wersja do druku zawiera kartę sprawy: tytuł, termin, notatkę, pliki, analizę i zastrzeżenie. Formularz, nawigacja i przyciski są ukryte w druku.

## Obsługiwane formaty

| Format | Odczyt | Uwagi |
| --- | --- | --- |
| TXT, MD, CSV, JSON | tak | zwykły tekst |
| PDF | tak | pierwsze 20 stron; PDF ze skanem może nie mieć warstwy tekstowej — wtedy jawny komunikat i ręczne wklejenie |
| DOCX | tak | przez `mammoth`, tylko tekst |
| Obraz (JPG, PNG, WEBP) | tylko załącznik | **bez OCR**; użytkownik może wkleić treść ręcznie. Analiza wykonalności OCR: [`OCR_ANALYSIS.md`](OCR_ANALYSIS.md) — bez wdrożenia. |
| Inne | nie | jawny komunikat, bez udawania odczytu |

Limit: 10 MB na plik. W sejfie zapisujemy wyciąg tekstu (maks. 20 000 znaków na plik), wklejoną treść (maks. 20 000 znaków) i analizę, **nie oryginalny plik**.

## Jak działa analiza

Analiza jest deterministyczna i opiera się na słowach kluczowych. Katalog obejmuje **124 typy dokumentów w 13 obszarach** oraz opcję „Nieznany / inne pismo” (łącznie 125 pozycji listy):

- sprawy karne i wykonawcze,
- więziennictwo,
- sprawy cywilne,
- sprawy rodzinne,
- prawo pracy i ZUS,
- administracja,
- podatki,
- sprawy gospodarcze,
- egzekucja,
- konsument,
- RODO,
- ETPC,
- dokumenty użytkownika (umowy, zaświadczenia, faktury, akty, korespondencja).

Pełna lista jest w [`DOCUMENT_TAXONOMY.md`](DOCUMENT_TAXONOMY.md). Dla każdego typu pokazuje 4–6 neutralnych kroków i listę dokumentów do przygotowania.

**Pewność i ręczny wybór:** wynik ma poziom pewności (wysoki, średni, niski, brak). Przy niskiej pewności użytkownik widzi prośbę o wybór typu z listy. Lista jest pogrupowana po obszarach; można wybrać typ ręcznie także wtedy, gdy automat się myli.

**To nie jest lista wszystkich możliwych pism w polskim prawie.** To pokrycie głównych rodzin pism i dokumentów użytkownika. Brak typu jest jawną luką, nie udawanym rozpoznaniem.

**Czego analiza nie robi:**

- nie stwierdza, czy roszczenie jest zasadne,
- nie oblicza terminu za użytkownika,
- nie wskazuje, czy sprawa jest wygrana,
- nie zastępuje prawnika,
- nie wysyła i nie podpisuje pisma,
- nie gwarantuje, że rozpozna każde pismo; przy niepewności wymaga ręcznego wyboru.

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
- `e2e/cases.spec.ts` — plik tekstowy, prawdziwy DOCX (generowany przez `docx`), prawdziwy PDF (generowany przez `pdf-lib`), ręczny wybór typu i obraz bez OCR z wklejoną treścią. Wszystkie sprawdzają analizę i zastrzeżenie.

## Przykład

Plik `wezwanie.txt` z treścią „Wezwanie do zapłaty kwoty 1 200 zł w terminie 7 dni”:

- typ: **Wezwanie do zapłaty**,
- kwota: **1 200 zł**,
- data: zależnie od treści,
- kroki: nadawca, kwota i podstawa, termin, brak ignorowania, prawnik,
- zastrzeżenie: **to tylko informacja, nie porada prawna**.
