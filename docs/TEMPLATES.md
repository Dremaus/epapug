# Rejestr wzorów pism

Wersja rejestru: 2026-12-05. Wzory są **redakcyjne** — oparte na tekstach ustaw z korpusu, nie kopiują formularzy urzędowych. Każdy ma pola, podstawę prawną, organ, termin, załączniki, checklistę i wersję.

## Tabela

| ID | Kategoria | Tytuł | Typ źródła | Organ | Termin | Ryzyko | Wersja |
| --- | --- | --- | --- | --- | --- | --- | --- |
| odwolanie-decyzja | Administracja | Odwołanie od decyzji administracyjnej | redakcyjny (KPA) | organ wyższego stopnia | 14 dni | wymaga weryfikacji | 1.0 |
| zazalenie-postanowienie | Administracja | Zażalenie na postanowienie | redakcyjny (KPA) | organ wg pouczenia | 7 dni | wymaga weryfikacji | 1.0 |
| przywrocenie-terminu | Administracja | Wniosek o przywrócenie terminu | redakcyjny (KPA) | organ prowadzący | 7 dni od ustania przyczyny | wymaga weryfikacji | 1.0 |
| ponaglenie | Administracja | Ponaglenie organu | redakcyjny (KPA) | organ wyższego stopnia | po terminie załatwienia | standardowe | 1.0 |
| wniosek-informacja-publiczna | Administracja | Wniosek o informację publiczną | redakcyjny (ustawa) | organ / instytucja | 14 dni | standardowe | 1.0 |
| wniosek-zaswiadczenie | Administracja | Wniosek o zaświadczenie | redakcyjny (KPA) | organ właściwy | 7 dni | standardowe | 1.0 |
| reklamacja-konsumencka | Konsument | Reklamacja konsumencka | redakcyjny (KC + ustawa) | sprzedawca | zależny od podstawy | wymaga weryfikacji | 1.0 |
| odstapienie-umowy | Konsument | Odstąpienie od umowy na odległość | redakcyjny (ustawa) | sprzedawca | 14 dni | wymaga weryfikacji | 1.0 |
| wypowiedzenie-praca | Praca | Wypowiedzenie umowy o pracę | redakcyjny (KP) | pracodawca | wg art. 36 KP | wysokie | 1.0 |
| wypowiedzenie-najmu | Najem | Wypowiedzenie umowy najmu | redakcyjny (KC) | druga strona | wg umowy / KC | wymaga weryfikacji | 1.0 |
| wniosek-rodo | RODO | Wniosek o dostęp do danych | redakcyjny (RODO, EUR-Lex) | administrator | miesiąc | standardowe | 1.0 |
| wniosek-interpretacja | Podatki | Wniosek o interpretację indywidualną | redakcyjny (Ordynacja) | Dyrektor KIS | 3 miesiące | wymaga weryfikacji | 1.0 |

## Zasady

1. **Nie kopiujemy formularzy urzędowych.** Typ źródła `editorial_derived` oznacza szkielet na podstawie przepisu. Jeśli w przyszłości dodamy formularz urzędowy, otrzyma `official_form`, URL, licencję i wersję.
2. **Każde pole ma objaśnienie.** Użytkownik sam potwierdza fakty; aplikacja nie tworzy oświadczeń.
3. **Każda podstawa prawna jest w korpusie** (test `corpus-consistency`). RODO jest wyjątkiem — źródło zewnętrzne EUR-Lex, jawnie oznaczone.
4. **Eksport bez składania.** DOCX/PDF; brak ePUAP, podpisu elektronicznego i wysyłki.
5. **Watermark na wszystkich wzorach.** High-risk: „WZÓR — WYMAGA WERYFIKACJI PRAWNIKA”; pozostałe: „WZÓR — SPRAWDŹ PRZED UŻYCIEM”.
6. **Status `outdated` blokuje eksport.** Gdy zmieni się prawo, wzór trzeba oznaczyć i zaktualizować.
7. **Brak automatycznego podpisu i daty.** Użytkownik wpisuje dane i podpisuje osobiście.

## Disclaimer przy każdym piśmie

> To jest wyłącznie wzór dokumentu, a nie porada prawna. Twórca aplikacji ePapug nie ponosi odpowiedzialności za skutki wykorzystania, modyfikacji, złożenia lub zaniechania złożenia dokumentu. Przed użyciem zweryfikuj treść, podstawę prawną, właściwy organ, termin i załączniki z prawnikiem. Użytkownik ponosi pełną odpowiedzialność za treść i skutki użycia.

## Luki

- 12 wzorów zamiast 50.
- Brak oficjalnych formularzy (gov.pl, biznes.gov.pl, UODO, UOKiK).
- Brak automatycznego testu DOCX (testowane ręcznie przez E2E, bez walidacji OOXML).
- Brak wersjonowania treści wzoru poza `version` i `lastReviewed`.
