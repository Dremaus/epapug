# ADR 0004 — Wzory redakcyjne, eksport bez składania

Data: 2026-12-05. Status: przyjęte.

## Kontekst

Kreator pism jest najbardziej ryzykowną funkcją: użytkownik może złożyć wadliwe pismo i ponieść skutek. Oficjalne formularze są rozproszone, mają różne licencje i często wymagają danych, których aplikacja nie zna. Kopiowanie wzorów z paywalli jest niedozwolone.

## Decyzja

Tworzymy wzory redakcyjne na podstawie tekstów ustaw z korpusu. Każdy wzór ma: pola z objaśnieniami, podstawę prawną, organ, termin, załączniki, checklistę, wersję i datę przeglądu. Eksport generuje DOCX lub wydruk PDF. Aplikacja nie składa pism, nie podpisuje elektronicznie i nie wysyła do urzędów. Wzory wysokiego ryzyka mają watermark i czerwony banner; wszystkie mają watermark „WZÓR — sprawdź przed użyciem”.

## Alternatywy

- **Kopiowanie formularzy urzędowych:** ryzyko licencyjne i nieaktualności; wymaga weryfikacji każdego formularza.
- **LLM generujący pismo:** niedopuszczalne — brak źródła dla każdej klauzuli.
- **Automatyczne składanie przez ePUAP:** poza zakresem, wysokie ryzyko.

## Konsekwencje

- (+) Każde pole i podstawa są jawne; użytkownik sam potwierdza fakty.
- (+) Brak auto-send i podpisu.
- (−) Wzory są redakcyjne, nie urzędowe; mogą nie odpowiadać wymogom konkretnego organu.
- (−) Tylko 12 wzorów; brak pełnego pokrycia.

## Zasada

Użytkownik ponosi odpowiedzialność za treść i skutki użycia. Aplikacja dostarcza szkielet i źródło, nie poradę.
