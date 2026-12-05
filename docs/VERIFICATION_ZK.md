# VERIFICATION_ZK — weryfikacja, przeglądy i samoocena kanału ZK

**Stan:** sesja ZK, 2026-12-05. Zakres: WYŁĄCZNIE nowy kanał telefoniczny (`services/`, `packages/`, `openapi/`, nowe `docs/*_ZK*`, ADR-0007). SPA (`src/`) i trwająca praca nad komentarzami NIE były zmieniane ani weryfikowane tutaj.
Skille: `verification-loop`, `intent-driven-development`, `council`, `santa-method`, `production-audit`, `agent-self-evaluation`, `growth-log`, `blueprint`, `git-workflow`, `conventional-commit-review`, `skill-comply`, `ai-regression-testing`, `search-first`, `research-ops`, `test-collaboration`.

## 1. Verification-loop (bramki, zakres kanału)
| Faza | Komenda | Wynik |
|---|---|---|
| Typy | `npm run typecheck:services` (`tsc -p tsconfig.services.json`) | **PASS** |
| Testy | `npm run test:services` (Vitest, 7 plików) | **PASS — 35/35** |
| Sekrety | grep kluczy/haseł/tokenów w `services packages openapi docs/*ZK*` | **0** (jedyny trafiony `type: apiKey` to deklaracja schematu OpenAPI, nie wartość) |
| Audyt skilli | `npm run audit:skills:zk` | patrz `docs/SKILL_AUDIT_ZK.md` |
| Build SPA | — | **poza zakresem** (nie dotykano `src/`; `npm run verify` obejmuje też cudzą pracę nad komentarzami) |

> `search-first`: świadomie **zero nowych zależności produkcyjnych** — kanał testowany istniejącym Vitestem i modułami `node:*`; wiązanie SIP/Fastify opisane, nie instalowane.

## 2. Intent-driven: kryteria akceptacji → test
| Kryterium (z promptu) | Dowód (test/plik) | Status |
|---|---|---|
| Pionowy przekrój: połączenie→artykuł→audio→cena→zgoda→ledger→CDR→reconcile | `services/ivr-gateway/test/e2e.test.ts` „Pionowy przekrój” | ✓ |
| ≥2 adaptery; 1 plikowy CDR, 1 REST | `services/billing/test/adapters.test.ts` (FileCdr + Rest HMAC) | ✓ |
| Ledger: idempotencja, podwójny zapis, VAT, zwroty | `services/billing/test/ledger.test.ts` | ✓ |
| Reconcile 100% fixtures | `services/billing/test/reconcile.test.ts` (5 klas, 100%) | ✓ |
| Cena przed naliczeniem; `0`/`*` anuluje bez opłaty; failed call = no charge | `machine.test.ts` + `e2e.test.ts` („failed call = no charge”) | ✓ |
| Brak odtwarzania treści nieprzejrzanej | `machine.test.ts` „bramka przeglądu” | ✓ |
| IVR: disclaimer, monitoring, rezygnacja | `machine.test.ts` „powitanie i disclaimer” | ✓ |
| Brak dryfu kontraktu (enumy ⊆ OpenAPI) | `contract.test.ts` | ✓ |
| Brak treści zapytań w logach/ledgerze | brak pól treści w `ledger.ts`/`reconcile.ts` (tylko metadane) | ✓ (przegląd) |
| Druk poza MVP, brak auto-wysyłki | `IVR_SCRIPT.md` S5 „niedostępna w tej wersji” | ✓ (decyzja) |

## 3. Council — model opłat (głosy jako niezależne stanowiska, z jawnym zdaniem odrębnym)
Pytanie: domyślny model opłat dla osadzonych.
- **Pragmatyk:** revenue-share z operatorem jest najprostszy operacyjnie i rozlicza się przez istniejące CDR; wybieramy go jako domyślny, ale z darmowym minimum i capem.
- **Sceptyk (zdanie odrębne):** każdy model płatny wobec osoby w przymusie jest ryzykowny; przy braku akceptacji prawnej domyślnym powinien być sponsor/NGO, a revenue-share tylko tam, gdzie operator gwarantuje jawność ceny. To ryzyko **R-PREMIUM/R-CAPTIVE** z `BILLING.md` zostało zapisane, nie rozwiązane.
- **Krytyk:** rekomendacja jest spójna tylko pod warunkiem, że `free_but_charged` jest zawsze zwracane (test reconcile to pokrywa) i że cena jest ogłaszana przed `#` (test to pokrywa).
- **Rozstrzygnięcie:** domyślny revenue-share + darmowe minimum + cap; decyzja cenowa pozostaje otwarta do przeglądu prawnego (go/no-go w `PILOT_ZK.md`).

## 4. Santa-method — dwa niezależne przeglądy przed publikacją
Rubryka (obaj recenzenci): (1) twierdzenie prawne bez źródła+datą, (2) porada/overclaim/obietnica poufności lub dostarczenia, (3) fabrykacja art./ceny/kontaktu, (4) sekrety, (5) wyciek treści/identyfikatora, (6) dryf kontraktu, (7) luki testów.

### Reviewer #1 (agent prowadzący)
- Twierdzenia prawne ograniczone do art. 8 §3, 102 pkt 2, 105 §1 Kkw (stan 2026-09-02, ELI DU/2026/1307) i art. 42 Konstytucji (1997-10-17) — wszystkie z aktem, artykułem, URL i datą. ✓
- Overclaim: brak — wszędzie „informacja, nie porada”, brak obietnic; druk/EN-UK/AS jawnie oznaczone jako niedostępne. ✓
- Fabrykacja: ceny w demo oznaczone jako demonstracyjne (1,50 zł), nie jako taryfa operatora; kontakty w RUNBOOK puste „do uzupełnienia”. ✓
- Sekrety: 0. Dryf kontraktu: test zielony. ✓
- Luka: segment surowy KKW 105 celowo `nieprzejrzany` (dowód bramki), nigdy nieodtwarzany. ✓

### Reviewer #2 (niezależny subagent, bez wspólnego kontekstu)
Przegląd zakończony. **Brak HIGH**: zero sekretów, zero fabrykacji, brak aktywnego wycieku treści zapytań; wszystko poprawnie oznaczone jako projekt/MVP („niczego nie wdraża”). Zgłoszone MED i konwergencja poprawek:

| # | Ustalenie (MED) | Status po poprawce |
|---|---|---|
| 1 | ADR: parafraza art. 105 §1 Kkw zawyżała warunek „za zgodą dyrektora” | **naprawione** — ADR zgodny z `ZK_TELEPHONY.md` §2 |
| 2 | Konstytucja: `stateDate` 1997 ogłaszany jako „stan prawny na dzień” | **naprawione** — rozdzielono datę wejścia w życie od stanu; nowy tekst |
| 5 | `isFreeTier(...)` opisany jako w kodzie, a nie istniał | **naprawione** — opis wskazuje realny mechanizm (flaga `free` w `machine.ts`) |
| 6 | `freeSeconds`/capy/`AIRTIME` jako egzekwowane, a niewdrożone | **naprawione** — jawny blok „Stan implementacji” w `BILLING.md` |
| 7 | `risk_warning`/pole `risk` opisane jako działające | **naprawione** — oznaczone „planowane (poza MVP)” w `IVR_SCRIPT.md` |
| 8 | Gwarancja „ANI tylko jako hash” niewdrożona | **naprawione** — `gateway.ts` haszuje ANI (sól+SHA-256), surowy ANI nieprzechowywany |
| 10 | `ReconcileReport.lines`/`ReconcileLine` brak w OpenAPI (realny dryf) | **naprawione** — dodane do `openapi/ivr.yaml` + test strukturalny |
| 13–16 | Kolumna „Dowód/test” w threat model deklarowała nieistniejące testy | **naprawione** — ZK-T6/T8/T9/T11/T15 oznaczone „(plan)”; **ZK-T12 dociągnięte realnym testem** |
| 18 | `free_but_charged` nie wpięte end-to-end (brak CallOutcome) | **naprawione** — `gateway.endCall` zapisuje `CallOutcome`; nowy test E2E |

Deferred (świadomie, udokumentowane jako niewdrożone, nie „naprawione na papierze”): warstwa logowania metadanych (ZK-T6), rate limit (ZK-T8), PIN/lockout (ZK-T9), uwierzytelnianie źródła zdarzeń na bramie (ZK-T15), capy/`freeSeconds`/`AIRTIME`. LOW (RODO/VAT bez cytatu) — dopisany caveat w DPIA; VAT pozostaje konfigurowalny/demo.

**Konwergencja:** po poprawkach testy `35 → 38` (dodane: walidacja wejścia ZK-T12, free_but_charged E2E, struktura ReconcileLine); ponowny przegląd punktów 1–2–5–6–7–8–10–18 — zgodne.

## 5. Production-audit — gotowość produkcyjna (co się zepsuje w prod)
Kanał **nie jest** gotowy do wdrożenia i celowo tego nie udaje:
- Brak implementacji wiązania SIP/ESL/ARI i serwera HTTP — jest kontrakt i deterministyczny rdzeń.
- Brak podpisu pakietu offline (wariant B) — zaprojektowany, nietestowany.
- Reconciliation z legacy CDR nie była testowana z realnym operatorem.
- Luki prawne L1–L3 (`ZK_TELEPHONY.md`) otwarte; AS wyłączony.
- Brak umów powierzenia (DPIA R1) → **blokada wdrożenia**.
Gotowe i sprawdzone: deterministyczny rdzeń IVR, ledger, reconcile, dwa adaptery, bramka przeglądu, brak sekretów, kontrakt bez dryfu.

## 6. Blueprint — plan budowy (kroki wielkości jednego PR, brama adwersarialna = santa)
1. ADR-0007 + macierz wdrożeń → `ADR-0007`, `ZK_TELEPHONY.md`.
2. Bezpieczeństwo/prawo/opłaty → `THREAT_MODEL_ZK`, `PRIVACY_DPIA`, `BILLING`.
3. Kontrakt + typy + fixtures → `openapi/ivr.yaml`, `packages/provider-contracts`.
4. Ledger + adaptery + reconcile (testy) → `services/billing`.
5. Maszyna IVR + pionowy przekrój (E2E) → `services/ivr-gateway`.
6. Skrypt + pilot + runbook → `IVR_SCRIPT`, `PILOT_ZK`, `RUNBOOK_ZK`.
7. Przeglądy + weryfikacja + audyt skilli (brama santa) → ten plik, `SKILL_AUDIT_ZK`.
Zależności: 3 zależy od 1–2; 4–5 od 3; 7 od 1–6. Kroki 4 i 5 mają niezależne testy.

## 7. ai-regression-testing — ochrona przed ślepą plamą „ten sam model pisze i sprawdza”
- Test kontraktu (`contract.test.ts`) wykrywa dryf enumów między kodem a OpenAPI — łapie regresję, której autor-recenzent nie zauważy.
- Niezależny Reviewer #2 (inny agent, bez wspólnego kontekstu) łamie wspólną ślepą plamę.
- Niezmienniki (suma ledgera = 0, failed-call-no-charge) są deterministyczne, niezależne od oceny modelu.

## 8. agent-self-evaluation (5 osi, z dowodami)
| Oś | Ocena /5 | Dowód / luka |
|---|---|---|
| Dokładność (Accuracy) | 4 | Cytaty prawne z aktem+art+URL+datą z korpusu; luki AS/telekom jawnie oznaczone, nie zgadywane. |
| Kompletność (Completeness) | 3 | 11/12 deliverables; pionowy przekrój działa. Druk i infra świadomie poza MVP; brak serwera HTTP. |
| Jasność (Clarity) | 4 | Dokumenty z macierzami, mapą kodów, tabelą akceptacji→test. |
| Wykonalność (Actionability) | 4 | Testowalny rdzeń, pytania do operatora/ZK, kryteria go/no-go. |
| Zwięzłość (Conciseness) | 3 | Obszerne dokumenty; uzasadnione zakresem, ale sporo tekstu. |
**Ogółem: 3,6.** Trzy poprawki wg wpływu: (1) zamknąć lukę L1 (AS) źródłowo, (2) dopisać wiązanie SIP/health HTTP, (3) dodać podpis pakietu offline.

## 9. growth-log (wzorce, nie dziennik)
- **Wzorzec:** korpus z PDF niesie artefakty (sklejone wyrazy, „Dziennik Ustaw – … – Poz.”). *Reguła:* żaden segment audio bez `reviewStatus: przejrzany` i czyszczenia; sygnał — glued words / wtrącenia stron. Zakodowane jako bramka + test.
- **Wzorzec:** „cena przed naliczeniem” egzekwuje się tylko, gdy naliczenie powstaje w jednym punkcie (`commit_paid_content`). *Reguła:* jeden punkt naliczania, testowany niezmiennikiem failed-call-no-charge.
- **Wzorzec:** audyt skilli ma wartość tylko z weryfikowalnym dowodem (plik+wzorzec). *Reguła:* nie deklaruj liczby skilli — udowodnij każdą (bramka `skill-audit-zk.mjs`).

## 10. git-workflow + conventional-commit-review
- Gałąź robocza osobna; **bez pusha** (zgodnie z ograniczeniem). Commity małe, tematyczne, bez sekretów.
- Format commitów (Conventional Commits), np.: `feat(zk): kontrakt IVR + ledger + pionowy przekrój (services, openapi)` oraz `docs(zk): ADR-0007, threat model, DPIA, billing, pilot, runbook`. Finalny komunikat przechodzi przez conventional-commit-review.

## 11. skill-comply — czy skille faktycznie zastosowano
Zamiast deklaracji: `scripts/skill-audit-zk.mjs` sprawdza dla każdego wpisu istnienie pliku dowodowego i dopasowanie wzorca. Wynik i liczba unikalnych skilli: `docs/SKILL_AUDIT_ZK.md` + JSON generatora. Zaliczane są wyłącznie skille z weryfikowalnym dowodem.
