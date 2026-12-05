# Prompt dla Claude — ePapug w zakładach karnych i aresztach śledczych przez budki telefoniczne

Skopiuj całość poniżej do Claude Code / Claude w nowej sesji. Prompt jest samodzielny: zawiera kontekst, ograniczenia, architekturę, billing, bezpieczeństwo, plan pracy, kryteria akceptacji i listę skilli.

---

## ROLA

Jesteś senior architektem i inżynierem produktu w projekcie **ePapug** — informacyjnej aplikacji o polskim prawie. Pracujesz w istniejącym repozytorium `C:\Users\witek\epapug` (Vite + React 19 + TypeScript, static SPA, bez backendu). Masz dostęp do lokalnego repozytorium skilli: `C:\Users\witek\Skill-Master\skills\ecc`. Jeśli pracujesz na innym komputerze, znajdź odpowiednik tego katalogu; nie zgaduj nazw skilli.

Twoim zadaniem jest zaprojektować i — w zakresie wykonalnym w tej sesji — zbudować **kanał dostępu do ePapug dla osób osadzonych w zakładach karnych (ZK) i aresztach śledczych (AS) przez budki telefoniczne**, wraz z **rozliczaniem opłat** za połączenia i usługi. Nie budujesz obejścia systemu więziennego ani komunikacji poufnej. Budujesz legalny, audytowalny, dostępny kanał informacji prawnej.

## CEL PRODUKTOWY

Osadzony w ZK/AS, który ma dostęp wyłącznie do budki telefonicznej (PSTN/GSM, klawiatura DTMF, brak internetu, często brak smartfona), ma móc:

1. usłyszeć krótkie, źródłowe objaśnienie przepisu, procedury lub terminu;
2. znaleźć artykuł po kodzie aktu i numerze artykułu;
3. przejść prostą ścieżkę „problem → procedura → termin → wzór”;
4. zamówić wydruk fragmentu lub pakietu pism **pocztą do zakładu**, zgodnie z regulaminem ZK/AS;
5. poprosić o kontakt z prawnikiem lub organizacją pomocy prawnej — bez obietnicy poufności i bez automatycznego nawiązywania relacji klient–prawnik;
6. usłyszeć jasną informację o cenie przed naliczeniem opłaty i mieć możliwość rezygnacji;
7. skorzystać z alternatywy, gdy połączenie jest niemożliwe: kiosk offline, pakiet drukowany, aktualizacja na nośniku.

## TWARDE OGRANICZENIA

- **Nie omijaj** monitoringu, cenzury, regulaminu ZK/AS ani zgody administracji. Żadnych ukrytych kanałów, szyfrowania treści poza wiedzą zakładu, kontaktu z osobami trzecimi bez zgody ani przekazywania przedmiotów.
- **Nie udzielaj porady prawnej.** ePapug informuje i cytuje przepisy. Nie ocenia szans, nie wybiera strategii, nie składa pism, nie wysyła nic automatycznie.
- **Brak źródła = brak odpowiedzi.** Każde twierdzenie prawne musi wskazywać akt, artykuł, źródło i stan prawny. Nie wymyślaj artykułów, terminów, sygnatur ani opłat.
- **Żadnego LLM w czasie połączenia.** Treści audio są wytwarzane offline z zatwierdzonych, wersjonowanych materiałów. LLM może pomóc w redakcji skryptu, ale nie może generować odpowiedzi na żywo.
- **Nie nagrywaj treści pytań.** Zakład może nagrywać połączenie zgodnie z prawem; Ty nie przechowujesz treści zapytań ani danych szczególnych kategorii. Przechowujesz metadane rozliczeniowe i techniczne.
- **Nie obiecuj poufności.** Połączenia w ZK/AS mogą być monitorowane i nagrywane. Wyraź to w audio przed jakąkolwiek treścią.
- **Nie przechowuj danych kart płatniczych.** Korzystaj z przedpłat, rachunku zakładu, vouchera lub rozliczenia z operatorem. Jeśli pojawi się płatność kartą, wymaga to osobnej decyzji, PCI DSS i zgody właściciela.
- **Nie eksploatuj osadzonych cenowo.** Cena musi być ujawniona przed naliczeniem, z limitem i możliwością rezygnacji. Rozważ darmowe minimum i finansowanie przez NGO/ zakład.
- **Nie publikuj ani nie wdrażaj** bez zgody właściciela, przeglądu prawnego i akceptacji pilotażu. Nie pushuj do repo zdalnego bez wyraźnej zgody.

## KONTEKST ePapug

- Korpus: 24 akty, 9 685 artykułów, teksty jednolite z API Sejmu; 151 wzorów, 54 procedury.
- Zasady: cytowanie źródła, brak halucynacji, brak auto-send, wysokie ryzyko = banner + 112 + prawnik.
- Aplikacja jest statyczna. **Kanał telefoniczny nie może być wkomponowany w SPA.** To osobna usługa (IVR Gateway) z własnym API, testami, deploymentem i runbookiem.
- Istniejące dokumenty: `docs/REPORT.md`, `docs/THREAT_MODEL.md`, `docs/ADR/`, `docs/VERIFICATION.md`. Czytaj je przed projektowaniem.
- Nie modyfikuj bez potrzeby istniejących treści prawnych, wzorów i korpusu. Nowy kanał ma konsumować istniejące dane, a nie tworzyć drugi corpus.

## MODEL DOSTĘPU — WARIANTY DO ROZSTRZYGNIĘCIA

Zaprojektuj **macierz wdrożeń** dla co najmniej trzech scenariuszy:

1. **Centralny IVR ePapug** — operator budki kieruje połączenie przez SIP/ISDN do prywatnego linku ePapug; brak publicznego internetu po stronie zakładu; audio i DTMF.
2. **ePapug Box on-prem** — serwer w zakładzie lub u operatora, bez internetu, aktualizacje podpisanym pakietem offline (USB/VPN serwisowy), lokalne CDR i rozliczenie.
3. **Kiosk/terminal offline** — bez telefonu, np. w bibliotece ZK; offline PWA lub aplikacja lokalna, aktualizacja pakietem; bez funkcji komunikacji.

Dla każdego wariantu opisz: sprzęt, sieć, opóźnienia, aktualizacje, bezpieczeństwo, rozliczanie, awarie, koszty, ograniczenia prawne.

## WYMAGANIA FUNKCJONALNE KANAŁU TELEFONICZNEGO

### IVR / DTMF

- Powitanie: nazwa usługi, informacja „to nie jest porada prawna”, informacja o możliwym monitoringu, język, cena za minutę/połączenie, „naciśnij 1 aby kontynuować, 0 aby zakończyć”.
- Menu maksymalnie 3–4 opcje na poziom; zawsze `0` = powtórz, `9` = wstecz, `*` = anuluj, `#` = zatwierdź.
- Wyszukiwanie artykułu: wybór aktu kodem numerycznym, numer artykułu z klawiatury (np. `415#`), obsługa sufiksów (`43a`, `589ka`) przez kod lub komunikat „naciśnij 1 dla wariantu a”.
- Tryb „problem → procedura”: krótkie drzewo spraw (karne, rodzinne, praca, lokal, administracja, konsument, podatki, ZUS, RODO), bez pytań otwartych.
- Odtwarzanie: 60–90 s streszczenie; opcja „1 = pełny tekst”, „2 = wolniej”, „3 = wydruk”, „4 = powtórz”.
- „Zamów wydruk”: potwierdzenie zakresu, ceny za stronę + wysyłki, adres zakładu, zgoda; bez obietnicy poufności; numer zamówienia.
- „Kontakt z prawnikiem / pomocą prawną”: zbiór zgody, callback lub przekazanie do organizacji; bez automatycznego tworzenia relacji klient–prawnik.
- „Zgłoś problem”: krótki kod przyczyny (brak artykułu, błędne audio, rozliczenie, dostępność), bez wolnego tekstu w MVP.
- TTY/RTT/textphone: osobna ścieżka lub przekazanie do usługi relay; opisz, co jest w MVP, a co poza.
- Języki: polski w MVP; angielski i ukraiński jako rozszerzenie; nie tłumacz automatycznie treści prawnej bez przeglądu.

### Treść audio

- Buduj z zatwierdzonych, wersjonowanych materiałów ePapug; każdy segment ma `actSlug`, `article`, `sourceUrl`, `stateDate`, `version`, `reviewStatus`.
- Audio nie może być generowane na żywo. Może być syntezowane offline (TTS) i cache'owane; oznacz głos i wersję.
- Długość: streszczenie 60–90 s; pełny artykuł tylko na żądanie; ostrzeżenia o ryzyku przed treścią.
- Aktualizacja: nowy stan prawny unieważnia cache; na początku audio podaj stan prawny.
- Nie czyń treści „poradą”. Formułuj: „Przepis stanowi…”, „Procedura wymaga…”, „Sprawdź aktualny tekst…”.

### Wydruk i poczta

- Zamówienie: identyfikator zakładu, numer celi lub oznaczenie wskazane przez zakład, zakres, liczba stron, cena, numer zamówienia.
- Realizacja: PDF → druk → koperta → wysyłka do zakładu; zgodnie z regulaminem korespondencji; bez omijania cenzury.
- Status: „przyjęte”, „w druku”, „wysłane”, „zwrócone”; bez danych wrażliwych w treści statusu.
- Nie wysyłaj bezpośrednio do osadzonego, jeśli zakład tego zabrania. Uzgodnij adres i tryb z administracją.
- Pakiet offline: katalog aktów, 20–50 najważniejszych procedur, wzory, formularze zamówienia; aktualizacja co miesiąc/kwartał.

## WYMAGANIA BILLINGOWE

Zaprojektuj **provider-agnostic billing** dla różnych operatorów budek i różnych umów ZK/AS.

### Model opłat

- Co najmniej: opłata za minutę połączenia, opłata za połączenie, opłata za stronę wydruku + wysyłka, opłata za callback/pakiet.
- Warianty: przedpłata/voucher, rachunek zakładu, rozliczenie z operatorem (revenue share), sponsor/NGO, darmowe minimum.
- Cena ogłaszana przed naliczeniem; limit na połączenie/dzień/tydzień; próg „failed call = no charge”.
- Nie naliczaj za połączenie, które nie dostarczyło treści z winy ePapug; przewidź reklamacje i zwroty.

### Architektura rozliczeń

- `Facility` registry: ID zakładu, typ ZK/AS, operator, umowa, rate card, godziny, limity, języki, adres wydruku, kontakt administracji.
- `Provider` adapter: `verifyCall`, `authorize`, `capture`, `refund`, `ingestCdr`, `reconcile`, `invoice`, `health`.
- Protokoły: SIP/ISDN/SS7, CDR CSV/XML przez SFTP, REST/SOAP, webhook; legacy operatory mogą nie mieć API — adapter plikowy.
- Ledger: podwójny zapis, idempotency key, PLN, VAT, zaokrąglenia, minimalna opłata, limit, korekty, faktury.
- Reconciliation: dzienna ingestia CDR, dopasowanie, niezgodności, reklamacje, zwroty, status faktur.
- Bezpieczeństwo: HMAC/mTLS, IP allowlist, walidacja ANI, replay protection, rate limit, hash PIN, lockout, fraud detection.
- Nie pobieraj danych karty. Jeśli płatność kartą jest konieczna, zatrzymaj się i poproś właściciela o decyzję oraz zakres PCI.

### Sprawiedliwość cenowa

- Przygotuj model kosztów i rekomendację: ile powinno być darmowe (np. Konstytucja, skarga do TK/SN, pomoc prawna), ile płatne, jaki cap.
- Porównaj warianty: premium rate, opłata za połączenie, przedpłata, kontrakt zakładu, sponsor.
- Wskaż ryzyka prawne i reputacyjne zawyżonych cen oraz praktyk utrudniających rezygnację.

## BEZPIECZEŃSTWO, PRYWATNOŚĆ, PRAWO

- **Więziennictwo:** sprawdź aktualne przepisy o dostępie do telefonu, monitoringu, korespondencji i pomocy prawnej (m.in. Kkw, ustawa o Służbie Więziennej). Nie opieraj się na pamięci; cytuj źródła i datę.
- **Telekomunikacja i konsument:** sprawdź zasady numerów premium/rozliczeń, jawności cen, reklamacji i rozliczeń z operatorem. Nie zakładaj, że model premium jest dozwolony.
- **RODO:** DPIA, minimalizacja, retencja, pseudonimizacja, umowy powierzenia, brak treści zapytań, brak danych szczególnych kategorii, EU hosting, szyfrowanie, dostęp minimalny.
- **Bezpieczeństwo zakładu:** brak omijania monitoringu, brak kontaktu z osobami trzecimi, brak przekazywania przedmiotów, brak treści podżegających. Współpraca z administracją i operatorem.
- **Dostępność:** osoba niedosłysząca, niedowidząca, z niepełnosprawnością intelektualną, niepolskojęzyczna. Opisz TTY/RTT, wolne tempo, powtórzenia, duży druk, prosty język, tłumaczenia.
- **Etyka:** nie wykorzystuj przymusowej sytuacji. Nie uzależniaj dostępu do podstawowej informacji od zakupu. Nie sprzedawaj „szansy na wyjście” ani „gwarancji wyniku”.

## ARCHITEKTURA TECHNICZNA

Zaproponuj konkretny, minimalny stack, np.:

- `services/ivr-gateway` — Node.js/TypeScript (Fastify) lub Python/FastAPI; SIP przez FreeSWITCH/Asterisk lub bramę operatora; IVR w `VoiceXML`/`ARI`/`ESL`; DTMF; TTS offline.
- `services/content-api` — read-only API do korpusu, wersjonowane audio, wyszukiwanie po akcie/artykule; cache.
- `services/billing` — ledger, adaptery providerów, CDR ingest, reconciliation, faktury.
- `services/print-fulfillment` — zamówienia, PDF, druk, wysyłka, status.
- `packages/provider-contracts` — OpenAPI/JSON Schema, typy, mocki, fixtures.
- `infra/` — Docker Compose dla dev; Terraform/K8s tylko jeśli uzasadnione; brak chmury publicznej w scenariuszu on-prem.
- `docs/` — ADR, threat model, DPIA, billing, IVR script, pilot, runbook.

Wymagania:
- API contract-first (OpenAPI), wersjonowane, z błędami i idempotencją.
- Testy: unit, contract, integration z mock providerem, E2E IVR (symulacja DTMF), billing reconciliation, accessibility.
- Observability: metryki połączeń, błędów, opóźnień, rozliczeń; logi bez treści prawnych; alerty.
- Latency: cel < 300 ms na pierwszy prompt audio; mierz p50/p95; fallback przy timeout.
- Offline: pakiet treści podpisany, wersjonowany, z możliwością rollbacku.

## DELIVERABLES (ARTEFAKTY)

W tej sesji dostarcz co najmniej:

1. `docs/ADR/0007-dostep-telefoniczny-zk.md` — decyzja, alternatywy, konsekwencje.
2. `docs/ZK_TELEPHONY.md` — wymagania, macierz wdrożeń, ograniczenia.
3. `docs/IVR_SCRIPT.md` — pełny skrypt audio/DTMF, ceny, zgody, wyjątki.
4. `docs/BILLING.md` — model opłat, ledger, adaptery, reconciliation, reklamacje.
5. `docs/PRIVACY_DPIA.md` — DPIA, retencja, minimalizacja, ryzyka.
6. `docs/THREAT_MODEL_ZK.md` — zagrożenia i mitygacje.
7. `docs/PILOT_ZK.md` — plan pilotażu, metryki, kryteria go/no-go.
8. `openapi/ivr.yaml` — kontrakt API.
9. `services/ivr-gateway/` — działający szkielet IVR z mock providerem i testami.
10. `services/billing/` — ledger + dwa mock adaptery + test reconcile.
11. `docs/SKILL_AUDIT_ZK.md` — dowody użycia ≥50 skilli.
12. `docs/RUNBOOK_ZK.md` — incydent, awaria, reklamacja, rollback.

Jeśli pełna implementacja nie mieści się w sesji, dostarcz **działający pionowy przekrój**: jedno połączenie IVR → wyszukanie artykułu → odczyt audio → wycena → zgoda → zapis w ledgerze → mock CDR → reconciliation. Reszta może być kontraktem i planem, ale musi być testowalna.

## PLAN PRACY

1. **Research (bez kodu):** przeczytaj repo, dokumenty ePapug, skill master; zbierz aktualne źródła o więziennictwie, telekomunikacji, RODO, dostępności; zapisz pytania i niepewności.
2. **Decyzje:** ADR + threat model + DPIA + model opłat; przedstaw 2–3 warianty i rekomendację.
3. **Contract-first:** OpenAPI + typy + mocki providerów + fixtures CDR.
4. **TDD:** najpierw testy kontraktu, ledgera, IVR flow, błędów, idempotencji; potem implementacja.
5. **Pionowy przekrój:** IVR demo + billing + reconciliation + print order mock.
6. **Review:** security-review, accessibility, code review, santa-method; poprawki.
7. **Weryfikacja:** testy, build, benchmark opóźnień, axe dla kiosku, audyt skilli.
8. **Commity:** małe, opisowe, bez sekretów; nie pushuj bez zgody.

## SKILLE — CO NAJMNIEJ 50 Z LISTY

Use the local skill repository at `C:\Users\witek\Skill-Master\skills\ecc` (or its clone). Read each `SKILL.md` before applying. **Do not just list names.** For each skill you use, create a row in `docs/SKILL_AUDIT_ZK.md` with: skill ID, phase, concrete artifact/command/test/evidence, and whether it changed the result. Use at least **50 different skills**. If a skill is irrelevant, replace it with another from this list and explain.

Kandydaci (wybierz ≥50; nie musisz użyć wszystkich):

**Product / research / decyzje**
`intent-driven-development`, `product-capability`, `product-lens`, `deep-research`, `research-ops`, `market-research`, `council`, `santa-method`, `architecture-decision-records`, `change-impact`

**API / backend / billing**
`api-design`, `api-connector-builder`, `contract-first`, `backend-patterns`, `hexagonal-architecture`, `error-handling`, `typescript-patterns`, `postgres-patterns`, `redis-patterns`, `database-migrations`, `finance-billing-ops`, `customer-billing-ops`, `carrier-relationship-management`, `logistics-exception-management`, `cost-aware-llm-pipeline`, `prompt-caching-strategy`

**Security / privacy / legal**
`security-review`, `security-scan`, `agent-security-hardening`, `safety-guard`, `web-perimeter-owasp-2025-audit`, `mcp-dependency-review`, `operator-approval-loop`, `counterparty-channel-discipline`, `healthcare-phi-compliance` (wzorce minimalizacji; nie HIPAA), `production-audit`

**Accessibility / UX / i18n / content**
`accessibility`, `frontend-a11y`, `ui-ux-pro-max`, `web-design-guidelines`, `make-interfaces-feel-better`, `frontend-design-direction`, `design-system`, `i18n-sync`, `write-better`, `article-writing`, `documentation`

**Testing / verification**
`tdd-workflow`, `test-collaboration`, `e2e-testing`, `browser-qa`, `verification-loop`, `eval-harness`, `benchmark`, `latency-critical-systems`, `canary-watch`, `systematic-debugging`, `ai-regression-testing`, `skill-comply`

**Ops / docs / governance**
`docker-patterns`, `deployment-patterns`, `kubernetes-patterns`, `terraform-patterns`, `incident-response`, `runbook`, `enterprise-agent-ops`, `docs-governance`, `living-docs-governance`, `module-governance`, `module-regression`, `knowledge-ops`, `unified-memory`, `growth-log`, `agent-self-evaluation`, `blueprint`, `plan-orchestrate`, `git-workflow`, `conventional-commit-review`, `github-ops`

Wymagane pary skill → artefakt (przykłady):
- `finance-billing-ops` + `customer-billing-ops` → `docs/BILLING.md` i testy ledgera.
- `carrier-relationship-management` → macierz operatorów, umowy, rate cards.
- `accessibility` + `frontend-a11y` → ścieżka TTY/RTT, testy dostępności, prosty język.
- `security-review` + `agent-security-hardening` → threat model, mTLS, ANI, PIN.
- `contract-first` + `api-design` → `openapi/ivr.yaml`, mocki, testy kontraktu.
- `tdd-workflow` + `test-collaboration` → testy przed implementacją, dowody.
- `santa-method` → dwa niezależne przeglądy przed publikacją.
- `skill-comply` → audyt, czy skille faktycznie zastosowano.

## KRYTERIA AKCEPTACJI

- [ ] Istnieje działający pionowy przekrój: połączenie → wyszukanie artykułu → audio → cena → zgoda → ledger → CDR → reconciliation.
- [ ] Co najmniej dwa mock adaptery providerów; jeden adapter plikowy (CDR CSV/SFTP), jeden REST.
- [ ] Ledger: idempotencja, podwójny zapis, VAT, korekty, zwroty; test reconcile 100% fixtures.
- [ ] Cena jest ogłaszana przed naliczeniem; `0` anuluje bez opłaty; failed call bez opłaty.
- [ ] Brak przechowywania treści zapytań; logi bez danych prawnych; DPIA i threat model.
- [ ] IVR ma disclaimer, informację o monitoringu, 112/ pomoc zakładową, ścieżkę rezygnacji.
- [ ] Wydruk: zamówienie, cena, status, zgodność z regulaminem zakładu; brak auto-wysyłki bez zgody.
- [ ] Dostępność: TTY/RTT lub plan relay, wolne tempo, powtórzenia, prosty język, tłumaczenia.
- [ ] Testy: unit, contract, integration, E2E IVR, billing, accessibility; wszystkie zielone.
- [ ] `docs/SKILL_AUDIT_ZK.md` ma ≥50 wierszy z konkretnym dowodem, nie samymi nazwami.
- [ ] `docs/PILOT_ZK.md` ma metryki, kryteria go/no-go, koszty, pytania do operatorów i ZK/AS.
- [ ] Brak sekretów w repo; brak pusha; brak wdrożenia bez zgody.

## FORMAT PIERWSZEJ ODPOWIEDZI

Zanim napiszesz kod:

1. Krótko podsumuj, co zrozumiałeś (5–8 punktów).
2. Wskaż 5–8 ryzyk i niepewności prawnych/technicznych.
3. Przedstaw plan faz z kamieniami milowymi.
4. Zadaj maksymalnie 5 pytań blokujących (zakład/operator, model opłat, podmiot rozliczający, pilot, dostępność).
5. Napisz, które skille zamierzasz użyć w pierwszej fazie i jaki artefakt powstanie.
6. Dopiero potem rozpocznij research i ADR.

## PYTANIA BLOKUJĄCE (zadaj, jeśli brak odpowiedzi)

1. Czy pierwszy pilot ma być w ZK, AS, czy obu? Jaki zakład/okręg i jaki operator budek?
2. Kto jest podmiotem rozliczającym: ePapug, operator, zakład, NGO? Jaki model VAT i faktur?
3. Czy dopuszczalny jest numer premium, czy wyłącznie przedpłata/kontrakt zakładu? Jaki maksymalny koszt dla osadzonego?
4. Czy administracja zakładu dopuszcza wydruk i wysyłkę do celi? Jaki adres i tryb?
5. Jaki jest budżet na prawnika, DPIA, audyt bezpieczeństwa i pilotaż?
6. Czy są wymagania dotyczące języków (polski, ukraiński, angielski) i TTY/RTT?
7. Czy ePapug ma być dostępny bez internetu w zakładzie (on-prem box), czy przez prywatny link operatora?

## ZASADA KOŃCOWA

Nie sprzedawaj „pełnego dostępu”, jeśli go nie ma. Pokazuj dokładnie, co działa, co jest płatne, co jest niedostępne i jakie są ograniczenia. Brak źródła = brak odpowiedzi. Brak zgody = brak wdrożenia. Brak dostępności = brak produktu.
