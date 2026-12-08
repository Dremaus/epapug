# ADR-0008: Versus jako warstwa rozumienia mowy — bez generowania tekstu prawnego

**Data:** 2026-12-08
**Status:** `proposed`
**Zmienia:** [ADR-0007](0007-dostep-telefoniczny-zk.md)
**Powiązane:** [ADR-0002](0002-no-llm-for-law.md), [`openapi/versus-booth.yaml`](../../openapi/versus-booth.yaml), [`PRIVACY_DPIA.md`](../PRIVACY_DPIA.md), [`THREAT_MODEL_ZK.md`](../THREAT_MODEL_ZK.md)

## Kontekst

Kanał telefoniczny ZK/AS ma dziś deterministyczne DTMF. Osadzony może nie znać numeru artykułu; chce powiedzieć, czego dotyczy sprawa. Versus może rozpoznać mowę i wyszukać kandydatów, ale nie może ustalać prawa ani generować treści prawnej — to zakazuje ADR-0002.

## Decyzja

1. **Versus jest tylko warstwą rozumienia mowy i wyszukiwania.** Nie generuje tekstu prawnego, nie ocenia szans, nie rozstrzyga sprawy.
2. **Wejście:** audio albo transkrypt, `callId`, język, stan menu. **Wyjście:** `candidates` z `{actSlug, article albo procedureId, segmentId, score}` (maks. 3) albo `refusal`/`timeout` z powodem.
3. **ePapug jest właścicielem treści.** Po otrzymaniu kandydatów gateway sprawdza segment w `ContentSource`; odtwarza wyłącznie segmenty `reviewStatus: 'przejrzany'`, ze stanem prawnym i cytatem. Kandydat spoza korpusu lub nieprzejrzany jest odrzucany.
4. **Brak kandydata = odmowa, nie zgadywanie.** Komunikat i powrót do menu DTMF. DTMF działa zawsze jako zapas.
5. **Ścieżka mowy jest za flagą, domyślnie wyłączoną.** Włączenie wymaga świadomej konfiguracji. Ścieżka AS pozostaje wyłączona do zamknięcia luki L1.
6. **Bez opłaty za nieudane rozpoznanie.** `refusal`, `timeout`, injection i fallback nie tworzą naliczenia. Cena przed `#`, darmowe minimum i disclaimer o monitoringu pozostają bez zmian.
7. **Uwierzytelnienie:** mTLS albo HMAC. W repo wyłącznie nazwy nagłówków i trybów; wartości wyłącznie ze środowiska.

## Kontrakt

- `packages/provider-contracts/src/contracts.ts`: `VersusRequest`, `VersusCandidate`, `VersusResponse`, `VersusPort`, `VERSUS_*`.
- `openapi/versus-booth.yaml`: żądanie/odpowiedź, odmowa, timeout, 400/401/403/422/504, `mtls`/`hmac`.
- Test kontraktu pilnuje braku dryfu enumów TS ↔ OpenAPI.

## Przepływ w IVR

1. Menu (tylko przy fladze): „5 — powiedz, czego dotyczy sprawa”.
2. `speech_intro`: prośba o wypowiedź; `9` wraca do menu.
3. Versus zwraca kandydatów; gateway filtruje do zatwierdzonych segmentów.
4. `speech_question`: „Czy chodzi o: [akt], artykuł [X]? 1 tak, 2 następny, 9 wstecz.”
5. `1` → segment; jeśli płatny, cena przed `#`; `#` → odtworzenie i ledger. `2` → następny kandydat. `9` → menu.
6. Brak kandydata/timeout/injection → komunikat, menu DTMF, bez opłaty.

## Prywatność i bezpieczeństwo

- **Nie zapisujemy audio ani transkryptu.** Nie ma ich w logach, ledgerze ani odpowiedzi.
- Logi tylko metadane: `callId`, czas, stan, decyzja, powód odmowy, liczba kandydatów, score z przedziału — bez treści sprawy.
- Ryzyka: prompt injection w mowie, podszywanie się, wyciek treści sprawy, dane z art. 10 RODO. Mitygacje w `THREAT_MODEL_ZK.md` (ZK-T16–ZK-T19) i `PRIVACY_DPIA.md`.
- Versus nie dostaje danych osobowych, jeśli nie są potrzebne; transkrypt jest przetwarzany epizodycznie i odrzucany.

## Alternatywy

- **LLM odpowiadający głosem:** odrzucone — narusza ADR-0002 i brak walidacji cytatu.
- **Tylko DTMF:** bezpieczne, ale wyklucza osoby, które nie znają numeru artykułu.
- **Versus generujący streszczenie:** odrzucone; ePapug odtwarza wyłącznie zatwierdzony segment.

## Konsekwencje

- (+) Osadzony mówi własnymi słowami; treść prawna nadal pochodzi z korpusu.
- (+) Każdy odtworzony segment ma cytat, stan prawny i status przeglądu.
- (+) Brak opłaty za porażkę rozpoznania; DTMF zawsze dostępny.
- (−) Zależność od zewnętrznego Versus; wymaga umowy, HMAC/mTLS i testów opóźnień.
- (−) Ścieżka AS pozostaje wyłączona do zamknięcia luki L1; to ograniczenie produktu, nie błąd.
- **Rollback:** flaga `versusEnabled=false` wyłącza ścieżkę mowy; DTMF działa bez zmian.
