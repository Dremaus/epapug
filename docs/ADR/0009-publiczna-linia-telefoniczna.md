# ADR-0009: Publiczna linia telefoniczna – kanał IVR dla każdego dzwoniącego, rozszerzenie o publiczny numer

**Data**: 2026-12-26
**Status**: proposed
**Deciders**: właściciel (zlecenie sesji ZK), agent, Council (ten dokument, sekcja *Alternatives*)

## Kontekst

Obecnie ePapug obsługuje **jeden kanał telefonii** – budki ZK/AS (ADR-0007), indywidualny IVR z DTMF, wdrożony jako oddzielna usługa `services/ivr-gateway` dla osadzonych. Kanał jest legalny, ale ograniczony do więźniów.

Plan właściciela (2026-12-26) wymaga **globalnego kanału telefonicznego**, który działa dla **KAŻDEGO dzwoniącego** – osób z zewnątrz, nie tylko z ZK/AŚ. Celem jest zapewnienie każdemu dzwoniącemu dostępu do informacji prawnej cytowanej ze zweryfikowanego korpusu ePapug, zgodnie z twardą zasadą ePapug (brak źródła = brak odpowiedzi, brak porady).

Publiczny numer nie zastępuje budek ZK/AS – one pozostają jako **drugi kanał** (istniejący model ZK). Nowy kanał musi być legalny, audytowalny, cenny i skalowalny, z osobnym modelem rozliczeń i oczekiwaniami prywatnościowymi zgodnymi z RODO.

**Porównanie z istniejącymi ADR**:
- **ADR-0007** — budki ZK/AS: oddzielna usługa IVR, zmiana właściciela, revenue-share z operatorem budek.
- **ADR-0008** — Versus odpowiada w budce i SPA; wspólna walidacja cytatów.

Zmiana polega na **rozszerzeniu dostępności kanału** do publicznego numeru telefonów stacjonarnych/mobilnych, zachowując tę samą deterministyczną maszynę IVR, walidację cytatów i zasady ePapug.

## Decyzja

1. **Rozszerzamy oddzielną usługę IVR** (`services/ivr-gateway`) o ścieżkę publicznego połączenia telefonicznego, która jest w pełni wielokanałowa: współdzieli tą samą maszynę stanów, bo mówimy tylko o zmianie „kto może dzwonić” i „jaki jest model rozliczeń/nagrania”, nie o zmianie logiki IVR.
2. **Zainicjowana zostanie nowa konfiguracja Facility** (poprzez `services/billing`) dla publicznej linii, oddzielna od `Facility` typu ZK, ze swoją listą numerów PL, limitami, taryfą i sposobem płatności (BLIK/karta).
3. **Walidacja cytatów pozostaje wspólna** (która już jest częścią ADR-0008) – każdy cytat musi istnieć w korpusie, fragment musi być zgodny, stateDate zgodne, zakazane frazy są egzekwowane.
4. **Konwersja języka**: dla połączeń publicznych domyślnym językiem jest polski; dla dzwoniących, którzy są osadzonymi w ZK/AS, tryb ZK (EN/UA/RU) pozostaje bez zmian (budka). IVR automatycznie wykrywa numer dzwoniącego (ANI) i śledzi typ Facility.
5. **Rozliczenia**: nowy model rozliczeń (sekcja 6 planu) nienarusza istniejącego BILLING.md.
6. **DPIA**: rozszerzony, aby uwzględnić dzwoniących publicznych (numer telefonu, metadane połączeń). Zmiana ta jest zintegrowana z istniejący DPIA dla ZK (patrz `docs/PRIVACY_DPIA.md`), ale rozszerzony o publicznych dzwoniących.
7. **Warianty wdrożenia**: wszystkie trzy warianty z `docs/ZK_TELEPHONY.md` są dalej stosowane; publiczna linia będzie rozważana wariantem **A** (centralny link SIP) z dostawcą VoIP (Twilio, Vonage, Zadarma, polski operator SIP), może również wariant **B** (on-prem Box) dla większej kontroli (np. właściciel zawiera prywatny numer z polskim operatorem SIP). Wariant C (kiosk offline) pozostaje dla przyszłego rozwoju.

## Alternatywy rozważone

- **Wbudowanie publicznej linii jako osobnej usługi IVR** – odrzucone: podwójna implementacja, rozbieżność błędu; udział zasobów ma większe zalety.
- **Użycie towarzystwa bezpłatnych komórek (VoIP)** jako struktury państwa (tylko dla niekomercyjnych grup) – odrzucone jako nieosiągalne prawne i compliance.
- **Aktywacja konta operatora budek tylko dla osadzonych** – nie spełnia oczekiwania „dla każdego dzwoniącego”.
- **Skrypt IVR opartego na AI** (wsparcie LLM na żywo) – zakazane przez zasadę „brak LLM ustalającego prawo” (ADR-0002, 0008).

## Wpływ zmiany (change-impact, przed zmianą)

- **Kod**: dodajemy nową konfigurację Facility (`Facility.type === 'public'`) w `services/billing`. Dodajemy flagę w IVR (`services/ivr-gateway/src/machine.ts`), która włącza publiczny tryb „wybierz język” i płatność po stronie dostawcy SIP. **Zero zmian** w `src/`, `public/corpus` lub wzorach.
- **Dane**: nowy rejestr Facility (publiczna linia), limity na numer (dzienne, miesięczne), kwoty opłat; na żądanie mogą być przechowywane hashes ANI.
- **Testy**: istniejący Vitest dla IVR pokrywa teraz scenariusze dla publicznego trybu; dodatkowe testy integracyjne dla adaptera płatności publicznej linii (BLIK, karta). Nowy adapter SIP provider’owy dla publicznej linii (niecopying existing).

## Warianty wdrożenia (skrót; pełna macierz w `docs/ZK_TELEPHONY.md`)

| | A. Centralny link SIP (**publiczna linia**) | B. ePapug Box on-prem | C. Kiosk offline |
|---|---|---|---|
| Internet w ZK | nie (prywatny link operatora budek) | nie (serwis przez USB/VPN) | nie |
| Dane poza ZK | metadane połączeń/CDR u operatora SIP | brak (wszystko lokalnie) | brak |
| Capex | niski (koszt numeru + SIP trunk) | średni/wysoki (sprzęt + serwis) | średni (terminale) |
| Latency | zależne od operatora; cel <300 ms z cache | najniższe (lokalny) | n/d (interaktywny) |
| Aktualizacja korpusu | centralnie (ten sam pakiet co ZK) | **podpisany pakiet offline**, rollback | podpisany pakiet offline |
| Główne ryzyko | reconciliation z legacy CDR, ANI spoofing | koszt/serwis, fizyczne bezpieczeństwo | inny kanał niż budka |

## Alternatywy (alternatywy, przed zmianą)

- **Tylko URL zapytania SPA (bez telefonu)** – istniejący kanał SPA już istnieje; telefon jest nowym kanałem.
- **Użycie numerów premium** – odrzucone jak w ADR-0007; cena przed naliczeniem wymagana, ale publiczna linia używa zwykłego numeru z darmowym limitem minut.
- **Darmowy model subskrypcji** – rozważony, ale uznany za nieosiągalny komercyjnie; wybrano płatność za połączenie.

## Konsekwencje

- **Plusy**: pełny dostęp dla każdego dzwoniącego, spójność z zasadami ePapug, skomplikowane wyjście – używa istniejącej deterministycznej maszyny IVR.
- **Wady**: dodatkowy compliance RODO dla publicznych numerów telefonów, oddzielna obsługa płatności, nowy rynek dostawców SIP.

## Uwarunkowania rozliczeniowe (odniesienie do planu)

- Publiczna linia używa własnego **rate card** (`services/billing`), odzielonego od `Facility` typu ZK.
- **Reconciliation**: adapter publicznej linii SIP (np. Twilio) dostarcza CDR; ledger ePapug porównuje należność ePapug wobec operatora SIP.

## Uwarunkowania prywatnościowe (odniesienie do planu)

- Dodajemy nową kategorię danych: **publiczny dzwoniący** (numer telefonu, metadane połączeń), przechowywane zgodnie z rozszerzonym DPIA (`docs/PRIVACY_DPIA.md`, sekcja RODO publicznej linii).

## Notatki / komentarze

- Plan jest zgodny z decyzją właściciela (2026-12-26) – kanał telefoniczny teraz dostępny dla każdego dzwoniącego.
- Plan może być wdrożony stopniowo: Etap 0 (prototyp), Etap 1 (pilot publiczny z limitem), Etap 2 (produkcja), Etap 3 (budki ZK/AŚ niezmienione).
- Wymaga zatwierdzenia przez właściciela po fazie prototypu przed Etapem 1.

---

*(Ten ADR rozszerza budki ZK/AS o kanał publiczny, zachowując tę samą deterministyczną maszynę IVR i walidację cytatów.)*