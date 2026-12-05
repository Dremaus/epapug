# BILLING — model opłat, ledger, adaptery, reconciliation, reklamacje

**Stan:** projekt sesji ZK, 2026-12-05. Powiązane: [`ADR-0007`](ADR/0007-dostep-telefoniczny-zk.md), [`ZK_TELEPHONY.md`](ZK_TELEPHONY.md), [`openapi/ivr.yaml`](../openapi/ivr.yaml), implementacja: [`services/billing`](../services/billing).
Skille zastosowane: `finance-billing-ops`, `customer-billing-ops`, `carrier-relationship-management`, `error-handling`, `hexagonal-architecture`, `database-migrations`, `cost-aware-llm-pipeline`.

## 0. Zasada przewodnia (finance-billing-ops)

Rozdzielamy cztery rzeczy i nigdy ich nie mylimy:
1. **fakt przychodowy** (co naliczył operator wg CDR),
2. **wpływ na osadzonego** (ile realnie zapłacił, czy mógł zrezygnować),
3. **prawda w kodzie** (co ledger faktycznie liczy — nie co mówi marketing),
4. **rekomendacja** (co powinno być darmowe, jaki cap).

Nie mówimy „za minutę”, jeśli ścieżka naliczania tego nie egzekwuje. Ledger jest *shadow ledgerem* — źródłem prawdy o należności ePapug wobec operatora, nie systemem pobierającym pieniądze od osadzonego.

## 1. Model opłat

### 1.1 Pozycje taryfy (rate card)
Rozkładamy cenę jak w negocjacji taryf przewozowych (carrier-relationship-management: line-haul/fuel/accessorials → tu: setup/airtime/fulfilment):

| Kod | Pozycja | Jednostka | Uwaga |
|---|---|---|---|
| `SETUP` | opłata za połączenie | za połączenie | naliczana po potwierdzeniu `#` płatnej treści |
| `AIRTIME` | opłata za minutę | za 60 s rozpoczęte | liczona od startu płatnej treści |
| `SEGMENT` | odczyt płatnego segmentu | za segment | alternatywa dla AIRTIME, zależnie od umowy |
| `PRINT_PAGE` | strona wydruku | za stronę | **poza MVP** |
| `SHIPPING` | wysyłka | za przesyłkę | **poza MVP** |
| `CALLBACK` | callback do pomocy prawnej | za zdarzenie | tylko po zgodzie; może być 0 (sponsor) |

### 1.2 Pozycje zawsze bezpłatne (`FREE_TIER`)
Nienaliczane niezależnie od taryfy: powitanie i disclaimer, informacja o cenie, Konstytucja RP, informacja o pomocy prawnej, skarga do TK/SN/RPO, informacja o numerze 112 i pomocy zakładowej, komunikaty o rezygnacji i błędach. Reguła jest egzekwowana w kodzie przez flagę `free` segmentu: w `services/ivr-gateway/src/machine.ts` segment `free` gra bez ceny i bez naliczenia, a naliczenie powstaje wyłącznie w `commit_paid_content` — nie jest to tylko opis.

### 1.3 Warianty rozliczenia (umowa per Facility)
- `revenue_share` — **domyślny**: operator nalicza osadzonemu, ePapug fakturuje operatora (marża). Ledger = należność ePapug.
- `prepaid_voucher` — przedpłata/voucher: saldo pomniejszane przed odtworzeniem.
- `facility_contract` — rachunek zakładu/sponsora: zbiorcza faktura miesięczna, osadzony nie płaci.
- `ngo_sponsor` — sponsor pokrywa; osadzony 0.
- `premium_rate` — **odrzucony jako domyślny**; dozwolony tylko po analizie prawnej (ryzyko R-PREMIUM niżej).

### 1.4 Sprawiedliwość cenowa (rekomendacja)
- **Darmowe minimum** zawsze (1.2). Dodatkowo pierwsze N sekund audio bezpłatne (konfigurowalne `freeSeconds`, domyślnie 60) — osadzony zawsze usłyszy streszczenie i cenę zanim cokolwiek zapłaci.
- **Cap** na połączenie / dobę / tydzień (konfigurowalne per Facility). Po przekroczeniu — komunikat, nie nalicz.
- **Ogłoszenie ceny PRZED naliczeniem**; `0`/`*` = rezygnacja bez opłaty; failed call = no charge (patrz 3.3).
- **Zakaz praktyk utrudniających rezygnację** (dark patterns): rezygnacja jedną cyfrą, dostępna na każdym kroku płatnym.

> **Stan implementacji (uczciwie):** w rdzeniu MVP egzekwowane są: darmowe minimum (flaga `free`), cena przed naliczeniem i failed-call-no-charge (testy). **Nie są jeszcze wdrożone** `freeSeconds`, capy per połączenie/dobę/tydzień ani naliczanie `AIRTIME` — maszyna nalicza płaski `SETUP+SEGMENT` (`gateway.ts`). `freeSeconds`/capy/`AIRTIME` to parametry zaprojektowane w rate card, do wdrożenia przed pilotem; komunikat „przekroczony cap” w `IVR_SCRIPT.md` zadziała dopiero po dodaniu logiki limitów.

### 1.5 Ryzyka cenowe (do przeglądu prawnego)
- **R-PREMIUM** — model premium wobec osób w sytuacji przymusowej: ryzyko prawne (prawo konsumenckie, jawność ceny) i reputacyjne. Nie wdrażać bez opinii.
- **R-CAPTIVE** — brak wyboru operatora po stronie osadzonego → cena nie może być „rynkowa”; uzasadnić koszt.
- **R-DOUBLECHARGE** — rozbieżność CDR operatora vs. ledger → podwójne naliczenie; mityguje idempotencja + reconciliation.

## 2. Architektura rozliczeń

### 2.1 Facility registry
`Facility`: `id`, `type` (`ZK`/`AS`), `operatorId`, `settlementModel`, `rateCardId`, `currency` (PLN), `vatRate`, `caps` (perCall/perDay/perWeek), `freeSeconds`, `hours`, `languages`, `printAddress?` (poza MVP), `adminContact`. Rejestr jest konfiguracją, nie danymi osobowymi osadzonych.

### 2.2 Provider adapter (hexagonal-architecture — port/adaptery)
Port `TelcoProvider` (domena nie zna transportu):
`verifyCall` · `authorize` · `capture` · `refund` · `ingestCdr` · `reconcile` · `invoice` · `health`.
Adaptery (brzeg):
- **`file-cdr`** — legacy operator bez API: pliki CDR (CSV/XML) przez SFTP; `authorize/capture` są no-op (operator nalicza sam), prawda przychodzi w CDR; idempotencja po `cdrId`.
- **`rest`** — nowocześni operatorzy: REST z idempotency-key, webhookami i HMAC.
Protokoły wspierane w kontrakcie: SIP/ISDN/SS7 (sygnalizacja), CDR CSV/XML/SFTP, REST/SOAP, webhook.

### 2.3 Ledger (podwójny zapis)
- Każda transakcja = ≥2 wpisy sumujące się do zera (debet/kredyt) na kontach: `receivable:operator`, `revenue:ePapug`, `vat:payable`, `free_tier:contra`, `adjustment`, `refund`.
- **Idempotency key** = `${facilityId}:${callId}:${chargeType}:${unitIndex}` — powtórka nie tworzy drugiego wpisu.
- PLN, VAT (stawka per Facility), zaokrąglenie do grosza (half-up), opłata minimalna, cap. Korekty i zwroty jako nowe, przeciwstawne wpisy (nigdy edycja historii — append-only, por. database-migrations: brak destrukcyjnych zmian historii).
- Bilans zawsze zero (niezmiennik testowany).

### 2.4 Reconciliation (dzienna)
1. Ingest CDR operatora (adapter) → rekordy znormalizowane (`cdrId`, `callId`, `ani`, `startedAt`, `durationSec`, `charged`, `currency`).
2. Dopasowanie CDR ↔ ledger po `callId`/idempotency key.
3. Klasyfikacja rozbieżności (customer-billing-ops — klasyfikuj przed „naprawą”):
   - `match` — zgodne,
   - `operator_only` — CDR bez wpisu ledger (np. połączenie nieobsłużone przez IVR) → nie nasz przychód,
   - `ledger_only` — wpis bez CDR → do wyjaśnienia (ryzyko utraty przychodu lub błędu),
   - `amount_mismatch` — różna kwota → korekta,
   - `free_but_charged` — operator naliczył za darmową treść → **zwrot** (reklamacja proaktywna).
4. Raport: liczby per klasa, kwoty, status faktur.

### 2.5 Faktury
Miesięczna faktura ePapug→operator (revenue_share) lub zbiorcza do zakładu (facility_contract). Pozycje z ledgera; VAT; numer; okres. Brak faktur do osadzonego.

## 3. Reklamacje i zwroty (customer-billing-ops)

### 3.1 Klasyfikacja przed działaniem
Nie zwracamy „w ciemno”. Każda reklamacja (kod z IVR: `3 = rozliczenie`) klasyfikowana:
- `no_content_delivered` — ePapug nie dostarczył treści (błąd, timeout) → **pełny zwrot** (3.3),
- `free_tier_charged` — naliczono za darmową treść → zwrot,
- `duplicate` — podwójne naliczenie (idempotencja zawiodła po stronie operatora) → zwrot nadwyżki,
- `price_not_announced` — brak ogłoszenia ceny przed naliczeniem → zwrot (naruszenie 1.4),
- `legitimate_charge` — treść dostarczona, cena ogłoszona → bez zwrotu, wyjaśnienie.

### 3.2 Ścieżka zwrotu
Zwrot = przeciwstawne wpisy w ledgerze (`refund` kontra `revenue`/`receivable`), z `reason` i `idempotencyKey`. Operacyjny zwrot pieniędzy robi operator (revenue_share) — ePapug koryguje należność. Brak przechowywania danych karty (zasada twarda).

### 3.3 „Failed call = no charge”
Reguła w kodzie: opłata `SETUP`/`AIRTIME` powstaje **dopiero** po `commitPaidContent(callId)`, które następuje po: (a) ogłoszeniu ceny, (b) potwierdzeniu `#`, (c) faktycznym rozpoczęciu odtwarzania płatnego segmentu. Jeśli którykolwiek warunek nie zaszedł (rezygnacja `0`/`*`, timeout, błąd treści, segment `nieprzejrzany`) — brak naliczenia. Testowane niezmiennikiem.

## 4. Bezpieczeństwo rozliczeń (→ `THREAT_MODEL_ZK.md`)
HMAC/mTLS na łączu z operatorem; IP allowlist; **walidacja ANI** (numer dzwoniącego z puli budek zakładu); replay protection (nonce + okno czasowe); rate limit; hash PIN (jeśli PIN używany) + lockout; wykrywanie nadużyć (nagły wzrost połączeń z jednego ANI). **Nie pobieramy danych karty.** Płatność kartą = stop + decyzja właściciela + zakres PCI DSS.

## 5. Koszt treści (cost-aware-llm-pipeline)
TTS generowany **offline, raz na wersję**, cache per `stateDate+version+voice`. Zero kosztu LLM/TTS na połączenie (brak generacji na żywo). Koszt zmienny połączenia = tylko airtime operatora + transport. To czyni darmowe minimum tanim i broni modelu „darmowe minimum + cap”.
