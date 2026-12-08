# Prawa rodzicielskie i dziecko z niepełnosprawnością

**To nie jest porada prawna ani przegląd prawny.** Status wzorów pozostaje **0/563 po przeglądzie prawnika**. Dokument opisuje zakres, metodę i luki; nie deklaruje kompletności.

## Co dostarczono

- **1 kolekcja**: „Prawa rodzicielskie i dziecko z niepełnosprawnością”.
- **13 procedur** w `src/data/guides/children.ts`: orzeczenie o niepełnosprawności i odwołanie, kształcenie specjalne/WWRD/IPET, dowóz, świadczenie pielęgnacyjne, świadczenie wspierające, zasiłek pielęgnacyjny, władza rodzicielska, kontakty, alimenty i fundusz alimentacyjny, przemoc/Niebieska Karta, piecza zastępcza, uprawnienia pracującego rodzica.
- **14 wzorów** w `src/data/templates/children.ts`: wniosek o orzeczenie, odwołanie od orzeczenia, wniosek o kształcenie specjalne, wniosek o dowóz, wniosek o świadczenie pielęgnacyjne, odwołanie od decyzji, wniosek do ZUS, wniosek o zasiłek, wniosek o władzę rodzicielską, wniosek o kontakty, wniosek o fundusz alimentacyjny, zawiadomienie o podejrzeniu przemocy, wniosek o kontakty w pieczy, wniosek do pracodawcy. Każdy ma status **nieprzejrzany przez prawnika**.
- **10 nowych aktów** w korpusie (34 akty, **10 811 artykułów**): świadczenia rodzinne, rehabilitacja i zatrudnianie osób niepełnosprawnych, Prawo oświatowe, ustawa o systemie oświaty, piecza zastępcza, pomoc państwa w wychowywaniu dzieci, świadczenie wspierające, „Za życiem”, fundusz alimentacyjny, przeciwdziałanie przemocy domowej.
- **Rejestr źródeł**: `docs/CHILDREN_SOURCES.json` i `docs/CHILDREN_SOURCES.md` — **1 200 zweryfikowanych orzeczeń** otwartych przez API SAOS. Korpus **10 811 artykułów** przeskanowany osobno; **796 trafień** nie jest wliczane do 1 200.
- **Dane osobowe**: rejestr przeszedł skan PESEL, imion i nazwisk, adresów, telefonów i rachunków. Trafienia klasy a (sędzia, ławnik, protokolant w roli urzędowej) są w allowliście `docs/CHILDREN_PII_ALLOWLIST.json` jako SHA-256 bez treści; trafienie klasy b jest zredagowane znacznikiem `[osoba]`. Raport: `docs/CHILDREN_PII_AUDIT.md`.
- **Audyt**: `scripts/audit-children-sources.mjs` losowo otwiera 120 źródeł (10%), sprawdza HTTP, SHA-256 i dosłowny cytat. Wynik ostatniego przebiegu: **120/120 zgodnych**.
- **Test blokujący**: `src/data/children-sources.test.ts` wymaga co najmniej 1 000 rekordów; `src/data/children-content.test.ts` sprawdza cytaty, język i brak statusu przeglądu.

## Liczby i granice

| Miara | Wartość |
| --- | ---: |
| Akty w korpusie | 34 |
| Artykuły w korpusie | 10 811 |
| Zweryfikowane źródła zewnętrzne | 1 200 |
| Procedury w obszarze | 13 |
| Wzory w obszarze | 14 |
| Wzory po przeglądzie prawnika | 0 |
| Próba audytu źródeł | 120/120 |

**Czego rejestr nie dowodzi:** 1 200 orzeczeń to nie „wszystkie sprawy” ani nie dowód dominującego poglądu. Nie sprawdzono prawomocności, aktualności ani pełnego kontekstu. Orzeczenia są tłem, nie prawem.

**Luki:** brak w korpusie tekstu konwencji haskiej i konwencji ONZ; sprawy uprowadzenia mają źródła orzecznicze, ale nie pełny tekst traktatu. Nie ma odrębnych rekordów dla NFZ i ulgi rehabilitacyjnej (tematy pokryte pośrednio przez orzeczenia i akty); nie tworzymy z tego twierdzenia o pełnym pokryciu. Brak OCR i brak przeglądu prawnego.

## Metoda źródeł

1. `scripts/research-children.mjs` wysyła zapytania do publicznego API SAOS dla 48 terminów.
2. Dla każdego kandydata otwiera pełny tekst `/api/judgments/{id}`; odrzuca tekst krótszy niż 500 znaków i sprawdza, czy termin rzeczywiście występuje (z uwzględnieniem polskich znaków).
3. Zapisuje URL, API URL, status HTTP, datę orzeczenia, sąd, sygnaturę, SHA-256 znormalizowanego tekstu i cytat ≤300 znaków.
4. Deduplikuje po `id`, sygnaturze i hash-u treści. Nie liczy korpusu jako źródła zewnętrznego.
5. `scripts/audit-children-sources.mjs` ponownie otwiera próbkę 10% (min. 20) i porównuje hash oraz cytat. `src/data/children-sources.test.ts` blokuje spadek poniżej 1 000.

## Zasady bezpieczeństwa i prywatności

- Na stronie i w treściach jest stałe „To nie jest porada prawna”; w zagrożeniu życia — **112**.
- Przy przemocy wobec dziecka procedura prowadzi do Policji, prokuratury, ośrodka pomocy i zespołu interdyscyplinarnego; nie obiecuje wyniku ani odebrania dziecka.
- Wzory nie zbierają diagnozy, kodu ICD ani całej dokumentacji medycznej. Dane o zdrowiu to art. 9 RODO; sejf spraw pozostaje lokalny i szyfrowany. Szczegóły: [`PRIVACY.md`](PRIVACY.md).
- Trzy wzory o nieodwracalnych skutkach — zawiadomienie o przemocy, wniosek o władzę rodzicielską i wniosek o kontakty w pieczy — mają twardą blokadę eksportu DOCX/PDF (`requiresLegalReviewBeforeExport`) do przeglądu prawnego. Sama etykieta i checklista nie wystarczają. **Blokada działa w interfejsie, nie jest kontrolą bezpieczeństwa:** w statycznym SPA treść wzoru jest w bundlu, więc zdeterminowany użytkownik może ją odtworzyć.
- Język: „dziecko z niepełnosprawnością”, „uczeń ze specjalnymi potrzebami edukacyjnymi”; test blokuje określenia stygmatyzujące.
- Aplikacja nie wysyła i nie podpisuje pism. Każdy wzór jest do sprawdzenia przez człowieka.

## Utrzymanie

```bash
npm run corpus:verify
npm run research:children       # ponowne otwarcie źródeł (wymaga sieci)
npm run audit:children-sources  # próba 10% + próg 1000
npm test
npm run build
npm run audit:unslop
npm run audit:evidence
npm run audit:docs-links
```

Po zmianie aktów lub wzorów sprawdź `src/data/children-content.test.ts`; po zmianie rejestru — `src/data/children-sources.test.ts`. Nie podnoś statusu przeglądu bez recenzenta i daty.

## Council

Decyzje i głosy: [`COUNCIL.md`](COUNCIL.md), Council #10. Konsensus: GO na zweryfikowany rdzeń; NO-GO na deklarację „1000 źródeł” bez dowodów i NO-GO na produkcję bez prawnika.

