# Audyt treści ePapug — analiza i plan naprawy

Data: 2026-12-05. Zakres: cała aplikacja (korpus, wyszukiwanie, procedury, wzory, nawigacja, dokumentacja). Audyt wykonany na kodzie i danych, nie na wrażeniu.

## 1. Punkt wyjścia

| Element | Przed audytem |
| --- | ---: |
| Akty w korpusie | 20 |
| Artykuły | 7 907 |
| Procedury | 17 |
| Wzory pism | 12 |
| Kategorie wzorów | 5 (Administracja, Konsument, Praca, Najem, RODO, Podatki) |
| Wzory karne | **0** |
| Procedury karne | 1 (błędna: „sprzeciw od mandatu”) |
| Wyszukiwanie obejmuje | tylko artykuły aktów |

## 2. Znaleziska

### Z1. Brak jakichkolwiek wzorów karnych — potwierdzony
W `TEMPLATES` nie było ani jednego wpisu z kategorią „Karne”. Użytkownik szukający „wniosku w sprawie karnej” nie mógł go znaleźć, bo takiego dokumentu nie było. To luka treści, nie błąd wyszukiwania.

### Z2. Wyszukiwanie nie obejmuje procedur ani wzorów
`SearchPage` wywoływał wyłącznie `searchChunks` po artykułach. Nawet po dodaniu wzorów użytkownik wpisujący „sprawa karna” nie zobaczyłby ich, bo nie były indeksowane. To najważniejsza luka UX.

### Z3. Brak kolekcji „Sprawy karne”
Nawigacja prowadziła do list aktów, procedur i wzorów, ale nie do spójnego zestawu „sprawa karna”. Użytkownik musiał sam zgadywać, które akty i pisma są relevantne.

### Z4. Błędna procedura „Sprzeciw od mandatu”
Istniejąca procedura twierdziła, że od mandatu przysługuje „sprzeciw” w terminie 7 dni na podstawie art. 96 KPKW. To nieprawda. W polskim prawie:
- od mandatu można **odmówić przyjęcia** (art. 99 KPKW); sprawa trafia do sądu,
- „sprzeciw” przysługuje od **wyroku nakazowego** (art. 506 KPK w zw. z art. 94 KPKW), w terminie 7 dni.
Procedura została poprawiona; to przykład, dlaczego treść prawna wymaga weryfikacji, a nie generowania.

### Z5. Wzory nie mają powiązań z procedurami
Strona wzoru nie prowadziła do procedury, a strona procedury miała ręczną mapę jednego wzoru. Użytkownik nie widział kontekstu.

### Z6. Brak macierzy pokrycia
Nie było strony ani dokumentu, który pokazuje, ile wzorów i procedur istnieje dla każdej dziedziny i jakiego aktu dotyczą. „Ubogość” była niewidoczna do momentu clicked.

### Z7. Wymóg „200 wniosków na każdy akt” jest niewykonalny bez fałszowania
24 akty × 200 = **4 800 dokumentów**. Każdy wymaga:
- podstawy prawnej z istniejącego artykułu,
- właściwego organu, terminu, opłaty i trybu,
- pól, załączników, checklisty i wersji,
- przeglądu prawnego.

Przy 30 minutach na dokument to ok. **2 400 godzin**. W jednej sesji, nawet z subagentami, oznaczałoby to generowanie setek podobnych lub fikcyjnych pism. To łamie zasadę „brak źródła = brak odpowiedzi” i jest gorsze niż luka.

## 3. Naprawa — co zmieniono

1. **Globalne wyszukiwanie** obejmuje teraz artykuły, procedury i wzory. Filtr „Wszystko / Przepisy / Procedury / Wzory”. Wynik pokazuje osobne sekcje i cytat.
2. **Kolekcja „Sprawy karne”** (`/sprawy-karne`) zbiera procedury, wzory i akty: KPK, KK, KKW, KW, KPKW.
3. **Nowe wzory karne** (m.in. zawiadomienie o przestępstwie, dostęp do akt, zażalenia, obrońca, zatrzymanie, odpis wyroku, sprzeciw od wyroku nakazowego, odmowa mandatu, przywrócenie terminu, zwolnienie z kosztów).
4. **Nowe procedury karne** (zawiadomienie i pokrzywdzony, dostęp do akt, zażalenia, zatrzymanie, obrońca, sprzeciw od wyroku nakazowego, odmowa mandatu, uzasadnienie i apelacja).
5. **Poprawiona procedura mandatowa** — rozdzielono odmowę przyjęcia mandatu od sprzeciwu od wyroku nakazowego.
6. **Powiązania** — strona wzoru prowadzi do procedur, strona procedury do wzorów, obie do kolekcji.
7. **Rozbudowa innych dziedzin** — administracja, cywilne/rodzinne, praca, gospodarcze/podatki/RODO (równoległe batche).
8. **Testy** — integralność cytatów, wyszukiwanie treści, E2E kolekcji i wzorów karnych.

## 4. Docelowy model pokrycia

Zamiast deklarować „200 na akt”, wprowadzamy **model batchy weryfikowanych**:

| Poziom | Znaczenie | Warunek |
| --- | --- | --- |
| `verified` | wzór sprawdzony przez prawnika, z podstawą i testem | może być eksportowany bez dodatkowego ostrzeżenia |
| `reviewed` | wzór redakcyjny sprawdzony wewnętrznie, cytaty istnieją | watermark „sprawdź przed użyciem” |
| `draft` | szkielet, brak pełnej weryfikacji | niewidoczny w wyszukiwaniu lub wyraźnie oznaczony |

Cel „200 na akt” osiągamy partiami po 20–30 wzorów na akt, z review. Priorytet: KPK, KPA, KP, KC/KRO, KSH/Ordynacja. Każda partia przechodzi ten sam test i trafia do `docs/TEMPLATES.md`.

## 5. Ryzyka pozostałe

- Nowe wzory są redakcyjne, nie urzędowe; wymagają weryfikacji prawnika.
- Część artykułów KPK ma artefakty OCR (np. sklejone wyrazy); cytaty są weryfikowane testem, ale treść nadal wymaga porównania z PDF.
- Brak pełnego pokrycia 200/akt; to świadoma decyzja, nie przeoczenie.
- Brak niezależnego audytu prawnego nowych treści.
- Wyszukiwanie treści jest leksykalne; nie rozumie synonimów poza słownikiem.

## 6. Stan po rozbudowie

| Element | Po rozbudowie |
| --- | ---: |
| Wzory pism | **506** |
| Procedury | **54** |
| Wzory karne | **43** |
| Procedury karne | **15** (w tym poprawiona procedura mandatowa) |
| Kategorie wzorów | 10 |
| Wyszukiwanie treści | przepisy + procedury + wzory |
| Komentarze otwarte (Apache-2.0) | **9 656 / 9 685** |
| Komentarze: konkretne wskazanie eksperckie | **31** |
| Komentarze: tylko zakres publikacji | **163** |
| Komentarze: brak źródła eksperckiego | **9 491** |
| Komentarze: brak jakiegokolwiek (open + ekspert) | **29** (open) |
| Testy | 169/169 |
| E2E | 57/57, axe 0 |

To wciąż **nie** 200 na akt. 506 wzorów to ok. 10,5% celu 4 800 dokumentów (24 akty × 200). Dalsza rozbudowa wymaga partii z przeglądem prawnym; nie uzupełniamy liczby kopiami.

## 7. Sesja 3 — partie treści (2026-12-05)

| Partia | Przed | Po | Uwagi |
| --- | ---: | ---: | --- |
| Karne: wzory | 12 | 43 | 31 nowych: dowody, środki zapobiegawcze, pokrzywdzony, zakończenie bez rozprawy, apelacja i zażalenie, wykonanie kary, wykroczenia |
| Karne: procedury | 8 | 15 | 7 nowych |
| Rodzinne: wzory | 0 | 6 | alimenty (pozew, zmiana, zabezpieczenie), rozwód, kontakty, istotne sprawy dziecka; wszystkie `high` |
| Cywilne: wzory | 0 | 10 | wezwanie, pozew, sprzeciw i zarzuty od nakazu, zabezpieczenie, spadek, dział spadku, zachowek |
| Rodzinne i cywilne: procedury | 3 | 10 | 7 nowych |
| Administracja, praca, ZUS: procedury | 7 | 14 | wznowienie, nieważność, skarga do WSA, bezczynność, wypowiedzenie, wynagrodzenie, odwołanie od decyzji ZUS |

**Zasady zastosowane w partii:**
- Każda podstawa prawna to artykuł z `public/corpus/acts/*.json`, sprawdzany testem `corpus-consistency`. Dopasowanie obsługuje wieloliterowe sufiksy (np. KKW 43la).
- Terminy są cytowane z treści artykułu (np. art. 445 § 1 KPK, art. 422 § 1 KPK, art. 254 § 1 KPK). Gdzie treść nie daje pewności, wpisano „sprawdź aktualny przepis”. Test `session3` wymusza jedną z tych form.
- Opłat nie podano.
- Instytucje nie są mieszane: odmowa przyjęcia mandatu (art. 99 KPKW) ≠ sprzeciw od wyroku nakazowego (art. 506 KPK w zw. z art. 94 KPKW).
- Każde wymagane pole ma podpowiedź i występuje w treści pisma (test). Wzory `high` mają watermark.

**Czego świadomie nie dodano:** mediacji (art. 183¹ KPC) i separacji (art. 61¹ KRO), bo artykuły z indeksem górnym są scalone z artykułem bazowym w korpusie i nie da się ich zacytować osobno. Nie dodano też kopii ani wariantów, które dopychałyby liczbę do 200 na akt.

## 8. Sesja 4 — partia 4 i porządkowanie (2026-12-05)

Liczby z `npm run coverage` (`docs/TEMPLATE_COVERAGE.md`).

| Obszar | Przed | Po | Uwagi |
| --- | ---: | ---: | --- |
| Wzory łącznie | 137 | 151 | −11 duplikatów (przekierowania), +25 nowych |
| Cywilne: wzory | 10 | 19 | odszkodowanie z art. 415 KC (wezwanie, pozew), zarzut przedawnienia, termin dodatkowy i odstąpienie (art. 491–494), rękojmia między przedsiębiorcami, dzieło, zlecenie, zwrot nienależnego |
| Rodzinne: wzory | 6 | 12 | ustalenie i zaprzeczenie ojcostwa, zmiana władzy rodzicielskiej, rozdzielność majątkowa, podział majątku, zezwolenie na czynność majątkiem dziecka; wszystkie `high` |
| Gospodarcze: wzory | 7 | 12 | prawo kontroli wspólnika (art. 212 KSH), zwołanie NZW (art. 236), uchylenie uchwały (art. 249–251), zawieszenie działalności, sprzeciw wobec kontroli (art. 59 PP) |
| Podatki: wzory | 8 | 12 | przywrócenie terminu (art. 162), odroczenie terminu (art. 48), zażalenie (art. 236), akta (art. 178), ponaglenie (art. 141); wcześniejszy duplikat interpretacji scalony |
| Procedury | 45 | 54 | 3 cywilne, 3 rodzinne, 2 gospodarcze, 1 podatkowa |

**Zasady zastosowane w partii 4:**
- Terminy przepisane z treści artykułu; 10 z nich test porównuje z tekstem w korpusie (np. „w ciągu roku od dnia, w którym dowiedział się, że dziecko od niego nie pochodzi” — art. 63 KRO; „w terminie 3 dni roboczych od dnia wszczęcia kontroli” — art. 59 ust. 4 PP).
- Bez opłat i kwot w złotych (test).
- Bez czynnego żalu (KKS poza korpusem). Rękojmia z KC tylko dla kupującego niebędącego konsumentem, z odesłaniem konsumenta do wzoru z ustawy o prawach konsumenta.
- Bez cytowania artykułów z indeksem górnym jako osobnych rekordów (np. 442¹ KC, 70¹ KRO, 640¹ KPC opisane jako „sprawdź aktualny przepis”).

**Scalone duplikaty (stare id → następca):** `odwolanie-decyzja` → `adm-odwolanie-od-decyzji`, `ponaglenie` → `adm-ponaglenie`, `przywrocenie-terminu` → `adm-przywrocenie-terminu`, `wniosek-informacja-publiczna` → `adm-wniosek-o-informacje-publiczna`, `wniosek-zaswiadczenie` → `adm-wniosek-o-zaswiadczenie`, `zazalenie-postanowienie` → `adm-zazalenie-na-postanowienie`, `odstapienie-umowy` → `kons-odstapienie-27`, `reklamacja-konsumencka` → `kons-reklamacja-7a`, `wniosek-interpretacja` → `pod-interpretacja-14b`, `wypowiedzenie-praca` → `praca-wypowiedzenie-pracownika`, `wniosek-rodo` → `rodo-dostep-15`.

**Luki korpusu:** KRO art. 5–40 zostało naprawione (parser odrzuca odesłanie do odległego artykułu, jeśli brakujące numery występują później); KRO ma 184 artykuły. Listy nowelizacji nie są już obcinane do 400 pozycji — pełny graf obejmuje 2 443 relacje nowelizacji. Pozostaje 17 aktów z nowelizacjami po dacie stanu tekstu (`docs/ISAP_DIFF.md`).

To nadal **nie** 200 na akt: najwyższy wynik to KPK 32/200.

## 9. Sesje 5–6 — pełny graf i komentarze (2026-12-05)

**Korpus i graf:** dodano KKS, Kodeks morski, Kodeks wyborczy i Prawo lotnicze. Korpus ma **24 akty i 9 685 artykułów**. Pełny graf (bez limitu 400 nowelizacji na akt) ma **2 104 węzły i 5 551 krawędzi**, w tym 2 443 nowelizacje; 13 odesłań pozostaje nierozstrzygniętych.

**Komentarze:** każdy artykuł ma panel „Komentarz i źródła”. Działają dwie rozdzielone warstwy:

- **otwarta:** 9 656 z 9 685 artykułów ma komentarz Apache-2.0 z Open Commentary (adwokat + AI, bez recenzji); 29 artykułów bez komentarza otwartego,
- **ekspercka:** 31 artykułów z konkretnym wskazaniem źródła (12 eksperckich, 8 urzędowych, 11 orzecznictwa), 163 wyłącznie ze wskazaniem zakresu, 9 491 bez źródła.

Nie wygenerowano ani jednego komentarza na żywo. Otwarty komentarz jest źródłem wtórnym; pełne pokrycie eksperckie wymaga licencji na publikacje i przeglądu prawnika. Szczegóły: `docs/COMMENTARIES.md` i `docs/OPEN_COMMENTARY.md`.

## 10. Sesja 7 — partia 5 wzorów (2026-12-05)

Dodano **124 wzory** w 11 plikach `src/data/templates/batch5-*.ts`. Stan: **275 wzorów** łącznie (5,7% celu 4 800 dla 24 aktów; 6,9% celu 4 000 dla 20 aktów).

| Obszar | Nowe | Razem |
| --- | ---: | ---: |
| Karne | 24 | 65 |
| Cywilne | 28 | 47 |
| Administracja | 12 | 44 |
| Praca | 12 | 32 |
| Podatki | 16 | 28 |
| Gospodarcze | 12 | 25 |
| Rodzinne | 12 | 24 |
| RODO | 0 | 5 |
| Konsument | 0 | 4 |
| Najem | 0 | 1 |

**Zasady partii:** każda cytacja sprawdzona względem `public/corpus/acts/*.json`; zero duplikatów ID i tytułów; 6–12 pól, min. 4 checklisty, min. 1 załącznik; brak kwot w złotych; terminy z artykułu albo „sprawdź”; wzory rodzinne wysokiego ryzyka. Cztery wzory cywilne są oparte na formularzach oficjalnych BIP Sądu Okręgowego w Warszawie i linkują do źródła, ale treść jest redakcyjna.

**Bramki:** Vitest **157/157**, E2E **57/57**, build PASS, axe 0, unslop 0. Graf po dodaniu `podstawa_wzoru` ma **2 228 węzłów i 5 883 krawędzi**. `data-templates` rozdzielono na `data-templates` (422,73 kB) i `data-templates-batch5` (324,84 kB), żeby nie przekraczać progu 500 kB.

**Luka:** 0 z 395 wzorów ma przegląd prawnika. To nadal demo, nie produkt gotowy do publikacji.

## 11. Sesja 8 — partia 6 wzorów (2026-12-05)

Dodano **120 wzorów** w 10 plikach `batch6-*.ts`. Stan: **395 wzorów** (8,2% celu 4 800 dla 24 aktów; 9,9% celu 4 000 dla 20 aktów).

| Kategoria | Wzory |
| --- | ---: |
| Karne | 88 |
| Cywilne | 71 |
| Administracja | 64 |
| Praca | 44 |
| Podatki | 43 |
| Gospodarcze | 38 |
| Rodzinne | 36 |
| RODO | 6 |
| Konsument | 4 |
| Najem | 1 |

**Zasady:** każda cytacja sprawdzona względem korpusu; 0 duplikatów ID i tytułów; 6–12 pól; min. 4 checklisty; min. 1 załącznik; brak kwot; terminy z artykułu albo „sprawdź”; wzory rodzinne wysokiego ryzyka.

**Bramki:** Vitest **163/163**, E2E **57/57**, build PASS, axe 0, unslop 0. Graf: **2 348 węzłów, 6 260 krawędzi**. Chunki: `data-templates` 422,92 kB, `data-templates-batch5` 324,84 kB, `data-templates-batch6` 342,06 kB — każdy poniżej 500 kB.

**Luka:** 0/395 po przeglądzie prawnym. Kolejka: `docs/REVIEW_QUEUE.md` (138 wysokiego ryzyka).

## 12. Sesja 9 — partia 7 wzorów (2026-12-05)

Dodano **111 wzorów** w 10 plikach `batch7-*.ts`. Stan: **506 wzorów** (10,5% celu 4 800 dla 24 aktów; 12,7% celu 4 000 dla 20 aktów).

| Kategoria | Wzory |
| --- | ---: |
| Karne | 110 |
| Cywilne | 95 |
| Administracja | 80 |
| Podatki | 57 |
| Praca | 56 |
| Gospodarcze | 49 |
| Rodzinne | 46 |
| RODO | 7 |
| Konsument | 5 |
| Najem | 1 |

**Zasady:** cytacje sprawdzone względem korpusu; 0 duplikatów; 6–12 pól; checklisty i załączniki; brak kwot; terminy z artykułu albo „sprawdź”; wzory rodzinne wysokiego ryzyka. Część subagentów zgłosiła nasycenie aktu (KRO, podatki, akty publiczne) i zwróciła mniej niż 12 wzorów zamiast duplikować instrumenty.

**Bramki:** Vitest **169/169**, E2E **57/57**, build PASS, axe 0, unslop 0. Graf: **2 459 węzłów, 6 533 krawędzi**. Chunki: `data-templates` 423,11 kB, `batch5` 324,84 kB, `batch6` 342,06 kB, `batch7` 316,33 kB — każdy poniżej 500 kB.

**Luka:** 0/506 po przeglądzie prawnym. Kolejka: `docs/REVIEW_QUEUE.md` (168 wysokiego ryzyka).
