# PILOT_ZK — plan pilotażu, metryki, kryteria go/no-go

**Stan:** projekt sesji ZK, 2026-12-05. Nie jest to zgoda na uruchomienie.
Skille: `product-lens`, `product-capability`, `market-research`, `benchmark`, `canary-watch`, `council`, `change-impact`.
Powiązane: [`ADR-0007`](ADR/0007-dostep-telefoniczny-zk.md), [`ZK_TELEPHONY.md`](ZK_TELEPHONY.md), [`BILLING.md`](BILLING.md), [`RUNBOOK_ZK.md`](RUNBOOK_ZK.md).

## 1. Cel pilotażu
Sprawdzić w jednym zakładzie (wariant A — centralny link SIP), czy osadzeni realnie korzystają z informacji prawnej przez budkę, czy koszt dla osadzonego jest uczciwy i czy rozliczenie z operatorem się domyka. Pilot niczego nie przesądza o skali.

## 2. Zakres
- Jeden ZK (nie AS — luka L1 wyłącza AS do czasu weryfikacji reżimu telefonu dla tymczasowo aresztowanych).
- Język: polski. Druk: wyłączony. Ścieżki: wyszukanie artykułu + darmowe minimum + płatna treść + kontakt z pomocą prawną (zgoda).
- Jeden operator budek (adapter: `file-cdr` jeśli legacy, `rest` jeśli ma API).
- Czas: 6–8 tygodni; okno obserwacji canary codziennie.

## 3. Metryki (benchmark — dziel metryki, nie „szybko”)
| Metryka | Cel | Pomiar |
|---|---|---|
| Latency do 1. promptu audio | p50 < 150 ms, p95 < 300 ms | log czasu startu sesji |
| Kompletność treści (dostarczono vs. rozpoczęto płatne) | ≥ 99% | ledger vs. zdarzenia |
| Udział darmowego minimum | raport | zdarzenia free-tier |
| Rezygnacje przy ofercie ceny | raport (nie „im mniej tym lepiej” — ma być łatwo) | zdarzenia S4 `*`/`9` |
| Reklamacje rozliczeniowe / 1000 połączeń | < 5 | kody zgłoszeń S7=3 |
| Rozbieżności reconciliation (amount_mismatch + free_but_charged) | < 1% rekordów CDR | raport reconcile |
| Dostępność usługi | ≥ 99,5% w oknie godzin | health/canary |
| Błędy „nieprzejrzany”/brak artykułu | trend malejący | zdarzenia S3 error |

**Nie mierzymy** treści zapytań ani tematów powiązanych z osobą (DPIA).

## 4. Kryteria go/no-go (council — decyzja z jawnym zdaniem odrębnym)
**GO do rozszerzenia**, jeśli łącznie:
- reconciliation < 1% rozbieżności i wszystkie `free_but_charged` zwrócone,
- reklamacje < 5/1000 i każda rozpatrzona zgodnie z klasyfikacją,
- latency p95 < 300 ms,
- brak incydentu bezpieczeństwa/prywatności kategorii wysokiej,
- zgoda dyrektora ZK i umowa powierzenia z operatorem obowiązują przez cały pilot,
- przegląd prawny zamknął luki L1–L3 dla zakresu pilotażu.

**NO-GO / STOP**, jeśli którykolwiek:
- naliczono za darmowe minimum bez automatycznego wykrycia/zwrotu,
- brak ogłoszenia ceny przed naliczeniem w jakimkolwiek przepływie,
- wyciek treści zapytania do logów,
- model cenowy oceniony jako eksploatacyjny (R-PREMIUM/R-CAPTIVE) bez akceptacji prawnej,
- operator nie dostarcza CDR w uzgodnionym rytmie (reconciliation niemożliwa).

## 5. Koszty (market-research — szacunek do zweryfikowania ofertą)
Pozycje do wyceny u dostawców (bez zmyślonych kwot — do uzupełnienia ofertami):
- link SIP + minuty operatora (opex),
- hosting EU + TTS offline (jednorazowo na wersję),
- przegląd prawny (więziennictwo + telekom/konsument + DPIA),
- audyt bezpieczeństwa (threat model + perymetr),
- obsługa reklamacji i reconciliation (czas pracy).
Rekomendacja finansowania darmowego minimum: sponsor/NGO lub kontrakt zakładu, aby nie uzależniać podstawowej informacji od zakupu.

## 6. Pytania do operatora budek
1. Czy udostępniacie CDR? W jakim formacie (CSV/XML), jakim kanałem (SFTP/REST/webhook) i z jaką częstotliwością?
2. Czy macie API do autoryzacji/capture, czy naliczacie wyłącznie po swojej stronie (adapter plikowy)?
3. Jaka jest pula ANI budek w zakładzie (do allowlisty) i jak zapobiegacie ich podmianie?
4. Jaki model rozliczenia dopuszczacie (revenue-share, kontrakt, przedpłata)? Jawność ceny wobec osadzonego?
5. Czy wspieracie HMAC/mTLS i idempotency-key?

## 7. Pytania do ZK/AS (administracja)
1. Czy dyrektor dopuszcza ePapug jako „inny środek łączności” wg art. 105 § 1 Kkw i na jakich zasadach?
2. Godziny dostępu, limity, nadzór nad budką?
3. Czy i jak informować osadzonych o usłudze (regulamin, tablica)?
4. Czy wymagany jest PIN/identyfikacja i kto nim zarządza?
5. (Dla przyszłego druku) adres i tryb korespondencji, kontrola treści.

## 8. Plan tygodniowy (skrót)
- T1–T2: umowy (zgoda dyrektora, powierzenie), konfiguracja Facility, allowlist ANI, podpięcie adaptera CDR, testy kontraktu z operatorem (sandbox).
- T3: uruchomienie ograniczone (canary), codzienny reconcile, przegląd metryk.
- T4–T7: pełne okno, cotygodniowy przegląd metryk i reklamacji.
- T8: raport + council go/no-go.
