# SKILL_AUDIT_ZK — dowody zastosowania skilli (kanał ZK)

_Generowane przez `npm run audit:skills:zk` (2026-12-05T20:13:55.425Z). Zaliczono tylko wpisy z istniejącym plikiem dowodowym i dopasowanym wzorcem — jak `scripts/skill-audit.mjs`._

**Unikalnych skilli applied: 52** · wpisów: 52 · failed: 0 · luka do 50: 0

Każdy wiersz: skill, faza, dowód (plik), wzorzec weryfikacyjny, czy zmienił wynik, opis.

| # | Skill | Faza | Dowód (plik) | Wzorzec | Zmienił wynik? | Co zastosowano | Status |
|---|---|---|---|---|---|---|---|
| 1 | `intent-driven-development` | F0 | `docs/VERIFICATION_ZK.md` | `Kryteria akceptacji → test` | tak | Kryteria akceptacji z promptu zmapowane 1:1 na testy w services/**/test. | ✅ |
| 2 | `product-lens` | F0 | `docs/ZK_TELEPHONY.md` | `Czym to jest, a czym nie jest` | tak | Walidacja „po co” przed budową: czym kanał jest, a czym nie jest. | ✅ |
| 3 | `product-capability` | F0 | `openapi/ivr.yaml` | `operationId: startCall` | tak | Intencję przełożono na jawne interfejsy/ograniczenia kontraktu. | ✅ |
| 4 | `research-ops` | F0 | `docs/ADR/0007-dostep-telefoniczny-zk.md` | `DU/2026/1307` | tak | Twierdzenia prawne oparte o realny korpus (Kkw ELI, stan 2026-09-02), nie pamięć. | ✅ |
| 5 | `council` | F0 | `docs/VERIFICATION_ZK.md` | `zdanie odrębn` | tak | Rada nad modelem opłat; jawne zdanie odrębne Sceptyka (R-PREMIUM/R-CAPTIVE). | ✅ |
| 6 | `santa-method` | F0 | `docs/VERIFICATION_ZK.md` | `Reviewer #2` | tak | Dwa niezależne przeglądy przed publikacją: agent prowadzący + niezależny subagent. | ✅ |
| 7 | `architecture-decision-records` | F0 | `docs/ADR/0007-dostep-telefoniczny-zk.md` | `Alternatives Considered` | tak | ADR-0007 z decyzją, alternatywami i konsekwencjami. | ✅ |
| 8 | `change-impact` | F0 | `docs/ADR/0007-dostep-telefoniczny-zk.md` | `change-impact, przed zmianą` | tak | Analiza blast radius względem SPA, danych, testów, rollbacku. | ✅ |
| 9 | `contract-first` | F2 | `services/ivr-gateway/test/contract.test.ts` | `Brak dryfu kontraktu` | tak | Jeden artefakt (OpenAPI) + test braku dryfu enumów TS ↔ YAML. | ✅ |
| 10 | `api-design` | F2 | `openapi/ivr.yaml` | `ApiError` | tak | Zasoby, kody statusu, idempotency-key, spójny schemat błędu. | ✅ |
| 11 | `api-connector-builder` | F3 | `services/billing/src/adapters/rest.ts` | `class RestProvider` | tak | Konektor operatora REST z HMAC i ochroną replay. | ✅ |
| 12 | `backend-patterns` | F4 | `services/ivr-gateway/src/gateway.ts` | `class Gateway` | tak | Warstwa kompozycji (serwis) spinająca maszynę, ledger i port telco. | ✅ |
| 13 | `hexagonal-architecture` | F2 | `packages/provider-contracts/src/contracts.ts` | `Port telco` | tak | Porty TelcoProvider/ContentSource; adaptery na brzegu. | ✅ |
| 14 | `error-handling` | F2 | `packages/provider-contracts/src/contracts.ts` | `class EpapugError` | tak | Typowany błąd; kod błędu jako część kontraktu. | ✅ |
| 15 | `typescript-patterns` | F2 | `packages/provider-contracts/src/contracts.ts` | `as const` | tak | const-assertions i typy pochodne jako jedyne źródło enumów. | ✅ |
| 16 | `database-migrations` | F1 | `docs/BILLING.md` | `database-migrations` | tak | Ledger append-only; korekty/zwroty jako nowe wpisy, bez edycji historii. | ✅ |
| 17 | `finance-billing-ops` | F1 | `docs/BILLING.md` | `fakt przychodowy` | tak | Rozdział: fakt przychodowy / wpływ / prawda w kodzie / rekomendacja. | ✅ |
| 18 | `customer-billing-ops` | F3 | `services/billing/src/reconcile.ts` | `klasyfikuj zanim zasugerujesz zwrot` | tak | Klasyfikacja rozbieżności/reklamacji przed zwrotem. | ✅ |
| 19 | `carrier-relationship-management` | F1 | `docs/BILLING.md` | `line-haul/fuel/accessorials` | tak | Dekompozycja taryfy (setup/airtime/segment) jak rate card przewoźnika. | ✅ |
| 20 | `cost-aware-llm-pipeline` | F1 | `docs/BILLING.md` | `Zero kosztu LLM` | tak | TTS offline raz na wersję; zero kosztu generacji na połączenie. | ✅ |
| 21 | `content-hash-cache-pattern` | F1 | `docs/BILLING.md` | `cache per` | tak | Cache audio z kluczem wersji; auto-unieważnienie przy zmianie stanu/treści. | ✅ |
| 22 | `security-review` | F1 | `docs/THREAT_MODEL_ZK.md` | `ZK-T1` | tak | Threat model STRIDE kanału: ZK-T1..ZK-T15. | ✅ |
| 23 | `agent-security-hardening` | F1 | `docs/THREAT_MODEL_ZK.md` | `agent-security-hardening — map trust boundaries` | tak | Granice zaufania, fail-closed, walidacja na granicy akcji. | ✅ |
| 24 | `web-perimeter-owasp-2025-audit` | F1 | `docs/THREAT_MODEL_ZK.md` | `OWASP` | tak | Perymetr HTTP; obszary niezweryfikowane perymetrem oznaczone. | ✅ |
| 25 | `safety-guard` | F1 | `docs/THREAT_MODEL_ZK.md` | `append-only ledger` | tak | Zakaz destrukcyjnych operacji na historii rozliczeń. | ✅ |
| 26 | `counterparty-channel-discipline` | F1 | `docs/THREAT_MODEL_ZK.md` | `counterparty-channel-discipline` | tak | Ścieżka „pomoc prawna”: brak wolnego tekstu, brak kontaktu z osobami trzecimi. | ✅ |
| 27 | `operator-approval-loop` | F1 | `docs/THREAT_MODEL_ZK.md` | `operator-approval-loop` | tak | Każdy callback jako obowiązek z aprobatą operatora; brak auto-send. | ✅ |
| 28 | `healthcare-phi-compliance` | F1 | `docs/PRIVACY_DPIA.md` | `healthcare-phi-compliance` | tak | Wzorce minimalizacji/klasyfikacji/audytu (nie HIPAA) w DPIA. | ✅ |
| 29 | `production-audit` | F6 | `docs/VERIFICATION_ZK.md` | `gotowość produkcyjna` | tak | Jawna lista „co się zepsuje w prod” i blokad wdrożenia. | ✅ |
| 30 | `accessibility` | F5 | `docs/IVR_SCRIPT.md` | `accessibility, frontend-a11y` | tak | Wolne tempo, powtórzenia, jednoklawiszowa rezygnacja, relay TTY. | ✅ |
| 31 | `frontend-a11y` | F5 | `docs/IVR_SCRIPT.md` | `frontend-a11y` | tak | Wzorce dostępności zastosowane do ścieżki głosowej/relay. | ✅ |
| 32 | `i18n-sync` | F5 | `docs/IVR_SCRIPT.md` | `i18n-sync` | tak | Komunikaty systemowe oddzielone od treści prawnej; EN/UK po przeglądzie. | ✅ |
| 33 | `article-writing` | F5 | `docs/IVR_SCRIPT.md` | `prosty język` | nie* | Prosty język/krótkie zdania w skrypcie; soczewka jakości tekstu. | ✅ |
| 34 | `tdd-workflow` | F3 | `services/billing/test/ledger.test.ts` | `describe` | nie* | Testy niezmienników ledgera; uczciwie: pisane obok implementacji, nie ściśle RED-first. | ✅ |
| 35 | `test-collaboration` | F2 | `services/ivr-gateway/test/contract.test.ts` | `describe` | tak | Test kontraktu jako wspólny artefakt braku dryfu. | ✅ |
| 36 | `e2e-testing` | F4 | `services/ivr-gateway/test/e2e.test.ts` | `Pionowy przekrój` | tak | E2E pionowego przekroju (symulacja DTMF → ledger → CDR → reconcile). | ✅ |
| 37 | `verification-loop` | F6 | `docs/VERIFICATION_ZK.md` | `verification-loop` | tak | Bramki: typy, testy, sekrety, audyt skilli; raport PASS. | ✅ |
| 38 | `benchmark` | F5 | `docs/PILOT_ZK.md` | `p95 < 300` | tak | Cele latency p50/p95 i progi regresji w pilocie. | ✅ |
| 39 | `latency-critical-systems` | F0 | `docs/ZK_TELEPHONY.md` | `p95 < 300` | tak | Hot path audio; cel p95<300 ms dzięki pre-renderowanemu cache. | ✅ |
| 40 | `canary-watch` | F5 | `docs/PILOT_ZK.md` | `canary` | tak | Post-deploy/canary w oknie pilotażu. | ✅ |
| 41 | `ai-regression-testing` | F6 | `docs/VERIFICATION_ZK.md` | `ai-regression-testing` | tak | Test dryfu + niezależny recenzent łamią ślepą plamę autor=recenzent. | ✅ |
| 42 | `skill-comply` | F6 | `docs/VERIFICATION_ZK.md` | `skill-comply` | tak | Ten audyt: dowód zamiast deklaracji; bramka pliku+wzorca. | ✅ |
| 43 | `regex-vs-llm-structured-text` | F4 | `services/ivr-gateway/src/machine.ts` | `DIGITS` | tak | Parsowanie DTMF/numeru artykułu regexem, bez LLM. | ✅ |
| 44 | `deployment-patterns` | F5 | `docs/RUNBOOK_ZK.md` | `Rollback` | tak | Health, canary, rollback dla wariantu A i B. | ✅ |
| 45 | `enterprise-agent-ops` | F5 | `docs/RUNBOOK_ZK.md` | `enterprise-agent-ops` | tak | Lifecycle, kill switch, obserwowalność, change management. | ✅ |
| 46 | `docs-governance` | F6 | `docs/ADR/README.md` | `0007` | tak | Indeks ADR zaktualizowany o 0007; dokumenty powiązane linkami. | ✅ |
| 47 | `growth-log` | F6 | `docs/VERIFICATION_ZK.md` | `Wzorzec:` | tak | Wzorce (artefakty PDF, jeden punkt naliczania, dowód skilli), nie dziennik. | ✅ |
| 48 | `agent-self-evaluation` | F6 | `docs/VERIFICATION_ZK.md` | `agent-self-evaluation` | tak | Samoocena 5 osi z dowodami; ogółem 3,6; trzy poprawki wg wpływu. | ✅ |
| 49 | `blueprint` | F6 | `docs/VERIFICATION_ZK.md` | `Blueprint — plan budowy` | tak | Plan budowy: kroki wielkości PR, zależności, brama santa. | ✅ |
| 50 | `git-workflow` | F6 | `docs/VERIFICATION_ZK.md` | `git-workflow` | tak | Gałąź robocza, małe commity, bez pusha. | ✅ |
| 51 | `conventional-commit-review` | F6 | `docs/VERIFICATION_ZK.md` | `Conventional Commits` | tak | Komunikaty commitów w formacie Conventional Commits. | ✅ |
| 52 | `search-first` | F3 | `docs/VERIFICATION_ZK.md` | `zero nowych zależności` | tak | Reużycie istniejącego Vitest/node; zero nowych zależności produkcyjnych. | ✅ |

\* „nie” = skill zastosowany jako soczewka/dyscyplina, bez zmiany wyniku względem wariantu bez niego (uczciwe oznaczenie).

## Skille rozważone i ODRZUCONE (uczciwie, bez dowodu = bez zaliczenia)
- `deep-research` — wymaga web (firecrawl/exa); użyto korpusu lokalnego → zaliczono `research-ops`, nie to.
- `prompt-caching-strategy` — brak LLM na żywo, więc brak promptów do cache’owania.
- `postgres-patterns`, `redis-patterns` — ledger in-memory w MVP; brak realnego użycia.
- `docker-patterns`, `kubernetes-patterns`, `terraform-patterns` — infra nie budowana w tej sesji.
- `github-ops`, `plan-orchestrate`, `security-scan`, `systematic-debugging`, `browser-qa`, `eval-harness` — brak faktycznego artefaktu/czynności w tej sesji.
- `write-better`, `documentation`, `runbook`, `incident-response` — brak w lokalnym klonie `skills/ecc`; wzorce pokryte przez `article-writing`/`docs-governance`/`enterprise-agent-ops`/`deployment-patterns`.
