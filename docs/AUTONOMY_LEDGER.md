# Autonomia ePapug — kolejka zadań

**Start:** 2026-12-06 02:22 CET
**Kontynuacja:** 2026-12-06 23:00 → 2026-12-07 05:00 CET
**Zasada:** każda partia kończy się zielonymi bramkami i osobnym commitem. Jeśli bramka nie przechodzi, następna partia nie zaczyna się, dopóki błąd nie zostanie naprawiony.

## Twarde zasady

1. Nie oznaczamy wzoru jako „przejrzany przez prawnika”. Status pozostaje **0/563**.
2. Nie dopisujemy case anchorów bez otwartego, publicznego źródła. Każdy wpis ma URL, datę, sygnaturę, wynik, „proves” i „doesNotProve”.
3. Nie dodajemy nowych wzorów tylko po to, żeby zwiększyć licznik. Najpierw dowody, potem treść.
4. Nie twierdzimy, że przeskanowano 5 000 stron internetowych. Liczymy osobno: rekordy korpusu, otwarte źródła zewnętrzne, potwierdzone rozstrzygnięcia.
5. Każda partia: `npx tsc --noEmit`, `npm test`, `npm run build`, `npm run audit:unslop`, `npm run audit:evidence`. E2E przy większych zmianach UI.
6. Commit conventional, bez `docs/ANALIZA_PODATKOWA_11_2026.md`.

## Zrobione

- [x] Council (Skeptyk, Pragmatysta, Krytyk) — odrzucenie „więcej wzorów” na rzecz dowodów i czytelności ryzyka.
- [x] `scripts/audit-evidence.mjs` + `docs/EVIDENCE_AUDIT.md` — 563 wzory, 1 560 cytacji, 12 z anchorem, 0 błędów; 189 wysokiego ryzyka, 179 bez anchora.
- [x] Filtr katalogu „Kontekst orzeczniczy” + etykieta przy wzorze + test jednostkowy i E2E.
- [x] `npm run audit:evidence` w `package.json`.

## Kolejka

- [x] **A. Bilans dowodów dla warunkowego zwolnienia.** Nie znaleziono publicznego postanowienia odmownego z weryfikowalnym URL; wpisano jawną lukę w `docs/PAROLE.md`. Dodano zweryfikowany anchor SDE: SA Kraków II AKzw 979/23 (uchylenie odmowy dozoru elektronicznego) do wzoru `karne-dozor-elektroniczny`. To inny instrument niż warunkowe zwolnienie, opisane bez overclaimu.
- [x] **B. Przegląd kolejki wysokiego ryzyka.** `docs/REVIEW_QUEUE.md`: 12 z anchorem, 10 high z anchorem, 179 high bez anchora; pierwsza 30-tka zaczyna od high bez anchora, posortowana po kategorii. To lista pracy, nie ocena.
- [x] **C. Karta „co zrobić przed złożeniem”.** Strona wzoru ma teraz `print-only` kartę „Przed złożeniem — karta kontrolna”: organ, termin, załączniki, checklista i zakaz auto-send. Działa dla każdego wzoru, nie tylko 13 z anchorem. Bez nowych twierdzeń prawnych. Test E2E dodany.
- [x] **D. Jeden nowy anchor tylko po pełnej weryfikacji.** Dodano `kons-reklamacja-7a` → SR w Radomiu I C 291/24 (21.06.2024): konsument wygrał po odrzuconej reklamacji; zwrot 576 zł + 150 zł opinii. Anchor jawnie mówi, że sprawa opiera się na rękojmi z KC, a nie na art. 7a ustawy o prawach konsumenta, i że to wyrok pierwszej instancji. Nie sprawdzono prawomocności.
- [x] **F. Anchor RODO.** Dodano `rodo-skarga-77` → NSA III OSK 1632/24 (12.02.2025): skarga kasacyjna Prezesa UODO oddalona, stwierdzona bezczynność w rozpoznaniu skargi. Anchor mówi, że sprawa dotyczy bezczynności, nie wyniku merytorycznego. Kategoria RODO ma pierwszy anchor.
- [x] **E. Docs i finalna weryfikacja.** README/REPORT/VERIFICATION zaktualizowane. Bramki: Vitest 202/202, E2E 61/61, build PASS, unslop 0, audit:evidence 0 błędów. `git status` czysty poza `docs/ANALIZA_PODATKOWA_11_2026.md`.
- [x] **G. (opcjonalnie) Jedna kategoria wysokiego ryzyka bez anchora.** Dodano `pod-odwolanie-220` → NSA II FSK 1897/23 (05.07.2024): uchylenie decyzji Szefa KAS w sprawie CIT. Anchor mówi, że organ utrzymał decyzję, a uchylił ją dopiero NSA — to nie gwarancja sukcesu odwołania. Kategoria Podatki ma pierwszy anchor.

- [x] **H. (opcjonalnie) Trzy kandydatury bez dodawania anchorów.** Zapisano `docs/ANCHOR_CANDIDATES.md`: (1) I AGa 42/24 — SA Kraków, uchylenie uchwały spółki akcyjnej, prawomocny, ale **brak pasującego wzoru**; (2) I C 1228/23 — SR Poznań, nieskuteczne wypowiedzenie najmu, wyrok I instancji, wymaga sprawdzenia prawomocności; (3) brak trzeciego kandydata — zapisane jawnie. **Nie dodano żadnego anchora.**
- [x] **I. Audyt dostępności linków anchorów.** `scripts/audit-anchor-links.mjs` + `docs/ANCHOR_LINKS.md`: **15/15 anchorów reachable (HTTP 200), 0 twardych błędów**. Audyt nie zmienia anchorów ani statusu przeglądu.
- [x] **J. Pliki w „Moich sprawach”.** Dodano lokalny odczyt TXT/MD/CSV/JSON/PDF/DOCX, analizę 14 typów dokumentów, daty/kwoty, neutralne kroki i stałe zastrzeżenie „to informacja, nie porada prawna”. Obrazy bez OCR — jawny komunikat. Bez wysyłania plików; sejf nadal AES-GCM. Testy: 7 jednostkowych + 2 E2E. Dokumentacja: `docs/CASES_FILES.md`.
- [x] **K. Taksonomia 124 typów dokumentów.** Rozszerzono katalog z 14 do **124 typów w 13 obszarach** (karne, więziennictwo, cywilne, rodzinne, praca/ZUS, administracja, podatki, gospodarcze, egzekucja, konsument, RODO, ETPC, dokumenty użytkownika). Dodano poziom pewności, ręczny wybór typu w grupach i `docs/DOCUMENT_TAXONOMY.md`. To pokrycie głównych rodzin, nie „wszystkie pisma”. Testy: 215/215, E2E 64/64.

- [x] **L. Publiczne repo GitHub.** Utworzono `https://github.com/Dremaus/epapug` jako repo publiczne. Dodano licencję MIT, `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `THIRD_PARTY_NOTICES.md`, szablony issue/PR i CI (test + E2E). Włączono prywatne zgłaszanie podatności. Pełna historia i wszystkie dokumenty, zgodnie z decyzją właściciela.

- [x] **M. Testy E2E dla PDF i DOCX.** Dodano `pdf-lib` jako dev dependency i dwa testy w `e2e/cases.spec.ts`: prawdziwy DOCX (`docx`) i prawdziwy PDF (`pdf-lib`). Oba przechodzą przez formularz „Moich spraw”, czytają tekst i pokazują analizę oraz zastrzeżenie. Razem 5 testów plików.
- [x] **N. Drukowalne podsumowanie sprawy.** Dodano przycisk „Drukuj sprawy” i `print-only` kartę każdej zapisanej sprawy: tytuł, termin, notatka, pliki, analiza i zastrzeżenie. Formularz, nawigacja i przyciski są ukryte w druku. Test E2E sprawdza przycisk i obecność karty w DOM.
- [x] **O. Higiena publicznego repo.** Dodano Dependabot, CodeQL, `npm audit --omit=dev --audit-level=high` w CI, `docs/OPEN_SOURCE.md` i `CHANGELOG.md`. Bez sekretów i danych operatora.
- [x] **P. Aktualizacja dokumentacji stanu.** Dodano `Etap 11 — Moje sprawy, pliki i publiczne repo` w `docs/BUILD_STAGES.md`, zaktualizowano nagłówek i stan w ledgerze oraz wpis sesji w `docs/VERIFICATION.md`. Liczby bez zmian: 563 wzory, 15 z anchorem, 0/563 po przeglądzie.
- [x] **Q. (opcjonalnie) OCR — tylko analiza.** Zapisano `docs/OCR_ANALYSIS.md`: OCR może działać lokalnie, ale domyślnie pobiera worker, rdzeń WASM i model z CDN; pełna lokalność wymaga self-hostingu. Zmierzone rozmiary: `tesseract.js` 0,59 MB, rdzeń 16,15 MB (45,26 MB po rozpakowaniu), polski model 10,47 MB (8,37 MB gzip). Szacunek pierwszego OCR ~17 MB. **Nie dodano zależności i nie wdrożono OCR** — potrzebna decyzja właściciela.
- [x] **R. Naprawa niestabilnego testu grafu.** Test „ten sam korpus daje ten sam graf” buduje pełny graf 9 685 artykułów drugi raz i przy równoległych workerach przekraczał domyślne 5 s. Dodano jawny limit 20 s i komentarz. Pozostałe asercje bez zmian; 5/5 przebiegów grafu i pełne 215/215 przechodzą.
- [x] **S. Druk naprawdę ukrywa formularz.** Formularz „Dodaj sprawę” nie miał klasy `no-print`, więc drukował się razem z kartą sprawy. Dodano `no-print`; E2E przełącza `emulateMedia({ media: 'print' })` i sprawdza, że karta sprawy jest widoczna, a nagłówek formularza i przycisk „Drukuj sprawy” są ukryte.
- [x] **T. Audyty cytatów i dziur nie wywracają się i nie nadpisują dowodów.** `npm run audit:citations` crashował, gdy brakowało PDF-ów w `.tmp` (`r.misses` było `undefined`); `audit:gaps` nadpisywał wtedy wcześniejsze wnioski jako „brak PDF”. Teraz oba audyty przy zerze dostępnych PDF kończą się kodem 1, jawnie mówią o braku źródeł i **nie nadpisują** `docs/CITATION_AUDIT.md` ani `docs/CORPUS_GAPS.md`. Liczby w raporcie cytatów są liczone z korpusu (9 685 artykułów), nie zaszyte. `audit:anchors` po ponownym uruchomieniu: 15/15 reachable, 0 twardych błędów.
- [x] **U. E2E fallbacku „wklej treść”.** Test obrazu bez OCR sprawdza teraz nie tylko komunikat o ograniczeniu, ale też ścieżkę ratunkową: użytkownik wkleja treść, klika „Analizuj tekst” i dostaje analizę „Wezwanie do zapłaty” oraz zastrzeżenie. To potwierdza, że brak OCR nie blokuje pracy.
- [x] **V. Audyt źródeł odzyskuje treść przez curl.** Gdy `fetch` zawodzi dla UODO/UZP, skrypt zapisuje odpowiedź `curl` do pliku tymczasowego i sprawdza cytat w treści, zamiast poprzestawać na statusie HTTP. Wynik: linki 5/5, cytaty 2/5; cytat UZP nadal nieznaleziony i jawnie wymaga ręcznej weryfikacji. Plik tymczasowy jest usuwany.
- [x] **W. Axe dla „Moich spraw”.** Dodano test `axe: Moje sprawy po utworzeniu sejfu` (WCAG 2.2 AA: wcag2a, wcag2aa, wcag21aa, wcag22aa). Ekran po utworzeniu sejfu, z formularzem, plikami i przyciskiem druku, przechodzi bez naruszeń. E2E: **67/67**.
- [x] **X. Mobile 320/360 px dla „Moich spraw”.** Dodano test po utworzeniu sejfu: długa nazwa sprawy, wklejona treść z 80-cyfrowym numerem i analiza. Przy 320 i 360 px brak poziomego przewijania, więc nie trzeba było zmieniać CSS. E2E: **69/69**.
- [x] **Y. Złe hasło nie odsłania sejfu.** Test zapisuje sprawę, przeładowuje stronę, próbuje złego hasła (komunikat „Sprawdź hasło”, brak treści) i dobrego hasła (sprawa wraca). Potwierdza szyfrowanie w obie strony i brak wycieku przy błędzie. E2E: **70/70**.
- [x] **Z. Eksport nie zawiera jawnych danych.** Test pobiera plik eksportu i sprawdza: typ `encrypted-cases`, obecność `ciphertext`, brak tytułu sprawy. Eksport bez hasła jest bezużyteczny, zgodnie z opisem w UI. E2E: **71/71**.
- [x] **AA. Karta do druku ma termin i notatkę, a na ekranie jest ukryta.** Test uzupełnia termin i notatkę, sprawdza, że karta nie jest widoczna na ekranie, a po `emulateMedia({ media: 'print' })` pokazuje tytuł, termin i notatkę. Formularz i przycisk druku pozostają ukryte. E2E bez zmian: **71/71**.
- [x] **AB. Usuwanie czyści dane.** Test dodaje dwie sprawy, usuwa jedną (zostaje druga), potem „Usuń wszystko” z potwierdzeniem. Po usunięciu i przeładowaniu widoczny jest ekran tworzenia sejfu, więc dane zniknęły z pamięci przeglądarki. E2E: **72/72**.
- [x] **AC. Audyt źródeł działa poza Windows.** Skrypt miał zaszyte `curl.exe`; teraz wybiera `curl.exe` tylko na Windows, a na Linux/macOS `curl`. Wynik na Windows bez zmian: linki 5/5, cytaty 2/5.
- [x] **AD. „Zablokuj” ukrywa sprawy bez przeładowania.** Test tworzy sejf, zapisuje sprawę, klika „Zablokuj” i sprawdza: widoczny ekran „Odblokuj sejf”, brak tytułu sprawy w DOM, puste pole hasła. E2E: **73/73**.
- [x] **AE. CHANGELOG domknięty.** Sekcja `Unreleased` zbiera nowe testy E2E, poprawki druku, fail-closed audytów, fallback `curl` i limit czasu grafu. Bez nowych twierdzeń prawnych.
- [x] **AF. Analiza pliku nie wysyła danych na zewnątrz.** Test nasłuchuje żądań HTTP i sprawdza, że podczas wgrywania i analizy TXT nie ma żadnego żądania poza `127.0.0.1`/`localhost`. Potwierdza lokalność przetwarzania. E2E: **74/74**.
- [x] **AG. Audyt linków w dokumentacji.** Dodano `npm run audit:docs-links`: skanuje pliki Markdown (śledzone i nieśledzone, bez ignorowanych) i zgłasza martwe linki względne (bez URL-i zewnętrznych i kotwic). Wynik: **72 pliki, 0 martwych**. Komenda dodana do CI, `CONTRIBUTING.md` i `docs/OPEN_SOURCE.md`.
- [x] **AH. Dokument prywatności.** Dodano `docs/PRIVACY.md`: klucze `localStorage`, AES-GCM 256, PBKDF2 250 000, co zawiera dziennik zdarzeń, eksport, blokada, usuwanie i granice ochrony. Poprawiono dokumentację limitu tekstu z 10 000 na **20 000** znaków, zgodnie z `MAX_TEXT_TO_STORE`.
- [x] **AI. Cache service workera opisany.** `docs/PRIVACY.md` wyjaśnia, że `public/sw.js` cache'uje tylko statyczne zasoby tej samej domeny i korpus, nie ma dostępu do `localStorage` i nie cache'uje danych sejfu ani `POST`.
- [x] **AJ. Test zgodności dokumentu prywatności z kodem.** `src/lib/privacy-doc.test.ts` sprawdza, że `docs/PRIVACY.md` wymienia rzeczywiste klucze `localStorage`, limit 20 000 znaków zgadza się z `MAX_TEXT_TO_STORE` i dokument nie twierdzi, że dane są wysyłane. Vitest: **218/218**.
- [x] **AK. Odświeżone audyty zewnętrzne.** `corpus:verify` 24 akty / 9 685 artykułów / 0 ostrzeżeń; `audit:anchors` po ponowieniach **15/15 reachable**, 0 twardych błędów; `audit:sources` linki 5/5, cytaty 2/5. Kilka przebiegów miało przejściowe błędy sieci po stronie serwerów sądowych.
- [x] **AL. Test samego audytu linków.** `scripts/audit-doc-links.test.mjs` sprawdza wykrywanie brakującego pliku, pomijanie URL-i i kotwic, linki zakodowane oraz ścieżki od katalogu głównego. `findBrokenLinks` jest eksportowane; CLI działa tylko przy bezpośrednim uruchomieniu. Vitest: **221/221**.
- [x] **AM. Bieżący stan na górze weryfikacji.** `docs/VERIFICATION.md` zaczyna się od aktualnego stanu (221 testów, 74 E2E, 563 wzory, 15 anchorów, 0/563), a stary wpis sesji 3 jest jawnie oznaczony jako historia. Wcześniej nagłówek pokazywał 71/71 i 137 wzorów.
- [x] **AN. Testy błędów plików.** Dodano 5 testów: plik >10 MB, uszkodzony PDF, uszkodzony DOCX, nieobsługiwany format i obcięcie tekstu do 20 000 znaków z wielokropkiem. Każdy przypadek daje jawny komunikat, nie udaje odczytu. Vitest: **226/226**.
- [x] **AO. Pusty tekst daje jawny komunikat.** Pusty TXT, PDF bez warstwy tekstowej i DOCX bez tekstu mają teraz własne ostrzeżenie zamiast cichego pustego wyniku. Test jednostkowy dla pustego TXT i E2E dla pustego PDF; analiza nie pojawia się. Vitest: **227/227**, E2E: **75/75**.
- [x] **AP. E2E pustego DOCX.** Dodano test z prawdziwym DOCX zawierającym tylko spację: ePapug pokazuje „DOCX nie zawiera tekstu”, nie tworzy analizy. E2E: **76/76**.
- [x] **AQ. Potwierdzenie usunięcia sprawy.** Pojedyncza sprawa nie znika już po jednym kliknięciu: `window.confirm` pokazuje tytuł i ostrzega, że operacji nie można cofnąć. Test E2E sprawdza anulowanie (sprawa zostaje) i potwierdzenie (znika). E2E: **76/76**.
- [x] **AR. Trwałość terminu, notatki i analizy.** Test zapisuje sprawę z terminem, notatką i analizą, blokuje sejf, odblokowuje hasłem i sprawdza, że wszystkie trzy dane wróciły z zaszyfrowanego sejfu. E2E: **77/77**.
- [x] **AS. Axe dla prywatności i regulaminu.** Dodano testy dostępności WCAG 2.2 AA dla `/prywatnosc` i `/regulamin`; oba przechodzą bez naruszeń. E2E: **79/79**.
- [x] **AT. Axe dla strony głównej.** Dodano test dostępności WCAG 2.2 AA dla `/`; przechodzi bez naruszeń. E2E: **80/80**.
- [x] **AU. Brak cookies i obcych kluczy.** Test po utworzeniu sejfu i zapisaniu sprawy sprawdza, że przeglądarka nie ma cookies, a `localStorage` zawiera tylko `epapug.audit`, `epapug.cases.v1` i `epapug.disclaimer.consent`. E2E: **81/81**.
- [x] **AV. Drobne poprawki dokumentacji.** Nagłówek `docs/VERIFICATION.md` wskazuje sesję 55; `THIRD_PARTY_NOTICES.md` wymienia `pdf-lib` (MIT) jako narzędzie testowe.
- [x] **AW. Walidacja haseł sejfu.** Test sprawdza komunikat dla hasła krótszego niż 8 znaków i dla niezgodnych haseł; formularz pozostaje otwarty, sejf nie powstaje. E2E: **82/82**.
- [x] **AX. Przegląd kodu i poprawki.** Naprawiono: podwójne cięcie tekstu do 10 000 znaków (teraz pełne 20 000), zapis wklejonej treści jako `excerpt`, analizę liczoną od aktualnej treści przy zapisie, czyszczenie szkicu przy blokadzie/usunięciu, wyświetlanie statusu poza widokiem odblokowanym, obsługę błędów usuwania, duplikację treści w druku, nazwy plików wpływające na klasyfikację oraz audyt linków (brakujący plik, tytuły linków, bloki kodu). Test druku sprawdza też, że ekranowy blok sprawy jest ukryty w `print`. Vitest: **231/231**, E2E: **83/83**.
- [x] **AY. Mobile test z prawdziwym overflow.** Test 320/360 px zapisuje sprawę z 90-znakową nazwą bez spacji i otwiera 80-cyfrową wklejoną treść, więc sprawdza realne zawijanie, nie pusty formularz. E2E bez zmian: **83/83**.
- [x] **AZ. Wyścig zapisu i blokady.** Przyciski „Zablokuj”, „Eksport zaszyfrowany”, „Usuń wszystko”, „Zapisz sprawę” i „Usuń” przy sprawie są nieaktywne podczas zapisu (`busy`), więc szybkie kliknięcie blokady nie może wyprzedzić `persist` i zostawić odblokowanego widoku. Test dodatkowo czeka na „Zapisane sprawy (1)” przed blokadą. Pełne E2E **83/83**.
- [x] **BA. Druga runda przeglądu.** Jeden globalny przycisk „Drukuj sprawy” w pasku (nieaktywny przy zerze spraw) zamiast przycisków przy każdej sprawie; nazwa dostępna zgodna z widoczną (WCAG 2.5.3); usunięto `aria-label` logo, które nie zawierało widocznego tekstu; `removeCase` ustawia `busy` i nie startuje w trakcie zapisu; edycja tekstu czyści starą analizę; `excerpt` dostaje wielokropek przy 20 000; audyt linków obsługuje `<plik> "tytuł"`, nazwy nie-ASCII (`git ls-files -z`) i ma test. Vitest: **231/231**, E2E: **83/83**.
- [x] **BB. WCAG 2.1 A w axe.** Wszystkie testy axe mają teraz tag `wcag21a` (m.in. 2.5.3 Label in Name). Po poprawce logo i globalnego druku pełne E2E **83/83** bez naruszeń.
- [x] **BC. Wdrożenie na Fleet Home Server.** Pobrano `ghcr.io/dremaus/fleet-epapug:latest` (digest `sha256:02690ddb…`), odtworzono kontener `epapug`; stan `running healthy`. Publiczny `https://epapug.dremauslab.pl/` zwraca 200, trasy SPA (`/sprawy`, `/katalog-pism`, `/prywatnosc`) zwracają 200, asset `index-abBYhsoP.js` zgadza się z lokalnym `dist/`. Smoke Playwright: brak błędów konsoli.

## Stan po sesji

- Wzory: 563. Nowe wzory: 0.
- Z anchorem: 15/563.
- Po przeglądzie prawnym: 0/563.
- Wysokie ryzyko: 189; z anchorem 12; bez anchora 177.
- Bramki: Vitest 231/231, E2E 83/83, build PASS, unslop 0, audit:evidence 0 błędów.
- Linki anchorów: 15/15 reachable, 0 twardych błędów (`npm run audit:anchors`).
- Publiczne repo: `https://github.com/Dremaus/epapug` (MIT, `master`), CI zielone dla `006d8d3` (test + E2E), Dependabot + CodeQL, `npm audit` 0 podatności high.
- Wdrożenie: `https://epapug.dremauslab.pl/` na Fleet Home Server, obraz `ghcr.io/dremaus/fleet-epapug:latest` digest `sha256:02690ddb…`, kontener `epapug` healthy; smoke bez błędów konsoli.
- Ostatnie zadania: M (testy PDF/DOCX), N (druk karty sprawy), O (higiena repo), P (dokumentacja etapu).

## Checkpointy

- 02:22 — start, council, audyt, filtr.
- 03:15 — bilans dowodów parolowych (A).
- 04:30 — kolejka wysokiego ryzyka (B).
- 06:00 — karta przed złożeniem (C).
- 07:30 — opcjonalny anchor (D).
- 08:30 — docs + pełne bramki + commit (E).
- 08:45 — stop; nie zaczynać nowej partii.

## Czego nie robić

- Nie dodawać wzorów #564+.
- Nie auto-generować anchorów z pamięci modelu.
- Nie twierdzić, że audyt = przegląd prawny.
- Nie usuwać flag wysokiego ryzyka.
- Nie commitować, jeśli testy nie przechodzą.
