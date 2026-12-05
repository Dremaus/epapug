# RUNBOOK_ZK — incydent, awaria, reklamacja, rollback

**Stan:** projekt sesji ZK, 2026-12-05. Dla wariantu A (centralny link SIP) i B (on-prem Box).
Skille: `enterprise-agent-ops`, `deployment-patterns`, `safety-guard`, `canary-watch`.
Powiązane: [`THREAT_MODEL_ZK.md`](THREAT_MODEL_ZK.md), [`BILLING.md`](BILLING.md), [`PRIVACY_DPIA.md`](PRIVACY_DPIA.md), [`PILOT_ZK.md`](PILOT_ZK.md).

## 0. Zasady operacyjne
- Artefakty niezmienne (immutable), wersjonowane; wdrożenie = podmiana wersji, nie edycja w miejscu.
- Najmniejsze uprawnienia; kill switch na poziomie łącza operatora.
- Ledger append-only — nigdy nie edytuj historii; korekta/zwrot to nowy wpis (safety-guard).
- Logi bez treści prawnej i bez treści zapytań (DPIA). Nie wklejaj CDR z surowym ANI do zgłoszeń.

## 1. Zdrowie i obserwowalność
- `GET /health` → `{status, corpusDate, version}` (bez danych wrażliwych).
- Metryki: liczba połączeń, błędy per typ, latency p50/p95, naliczenia, rozbieżności reconcile.
- Canary: po każdym wdrożeniu i codziennie w oknie godzin — sprawdź health, jedno połączenie testowe (ścieżka darmowa), brak błędów w logu.

## 2. Procedury awaryjne

### A. Usługa IVR nie odpowiada / wysoki błąd
1. Sprawdź `/health` i metrykę błędów.
2. Jeśli degraded: przełącz operatora na komunikat „Usługa chwilowo niedostępna, spróbuj później” (fallback), który **nie nalicza**.
3. Zidentyfikuj przyczynę (deploy? łącze? treść?). Jeśli po ostatnim wdrożeniu → **rollback** (sekcja 4).
4. Potwierdź canary po przywróceniu.

### B. Treść niezatwierdzona trafia do odtworzenia (naruszenie bramki)
1. STOP odtwarzania danego segmentu (kill switch wersji treści / rollback pakietu).
2. Oznacz segment `nieprzejrzany`, przebuduj pakiet, podpis, redeploy.
3. Zgłoś jako incydent jakości; przegląd, dlaczego gate nie zadziałał (test regresji).

### C. Rozbieżność reconciliation > próg
1. Uruchom `reconcile` dla okresu; pobierz klasy.
2. `free_but_charged` → zainicjuj zwroty (sekcja 3) — priorytet.
3. `amount_mismatch` → korekta wg umowy; `ledger_only` → wyjaśnij z operatorem (brak CDR); `operator_only` → nie nasz przychód.
4. Udokumentuj; jeśli systematyczne → wstrzymaj naliczanie do wyjaśnienia z operatorem.

### D. Podejrzenie nadużycia (fraud/ANI)
1. Sprawdź wzrost połączeń per ANI/pulę; włącz/obniż rate limit.
2. Jeśli ANI spoza puli przechodzi → audyt `verifyCall`/allowlisty; fail-closed.
3. Incydent bezpieczeństwa (sekcja 5).

## 3. Reklamacja rozliczeniowa (customer-billing-ops)
1. Przyjmij kod przyczyny (S7=3) i `callId`.
2. Sklasyfikuj: `no_content_delivered` / `free_tier_charged` / `duplicate` / `price_not_announced` / `legitimate_charge`.
3. Zwrot dla pierwszych czterech: `POST /billing/refund` z `callId`, `reason`, `idempotencyKey` → przeciwstawne wpisy w ledgerze. Operacyjny zwrot pieniędzy robi operator (revenue-share).
4. Odpowiedź przez identyfikator połączenia, bez danych osobowych.

## 4. Rollback
### Wariant A (centralny)
1. Wdrożenia są wersjonowane; `rollback` = ponowne wskazanie poprzedniej dobrej wersji usługi/treści.
2. Unieważnij cache audio dla cofanej wersji (klucz zawiera `stateDate+version`).
3. Canary po rollbacku.
### Wariant B (on-prem Box)
1. Pakiet treści podpisany i wersjonowany; trzymaj ostatnią dobrą wersję.
2. `rollback` = przełączenie na poprzedni podpisany pakiet; weryfikacja podpisu PRZED załadowaniem (ZK-T10).
3. Brak sieci → serwis przez USB/VPN serwisowy w oknie serwisowym; log zmiany.

## 5. Incydent bezpieczeństwa/prywatności
1. Zakres: co, kiedy, jakie dane (metadane? ANI? — pamiętaj: brak treści zapytań).
2. Zabezpiecz dowody (logi dostępu append-only), odetnij wektor (kill switch łącza).
3. Powiadom administratora/współadministratorów i, jeśli dotyczy danych osobowych, oceń obowiązek zgłoszenia do organu wg umów i przepisów.
4. Postmortem bez winy: przyczyna, mitygacja, test regresji; wpis do `GROWTH_LOG.md`.

## 6. Kontakty i eskalacja (do uzupełnienia przy wdrożeniu)
- Dyżur techniczny ePapug, kontakt operatora (NOC), kontakt administracji ZK, IOD. Pola puste do czasu umów — bez zmyślonych danych.
