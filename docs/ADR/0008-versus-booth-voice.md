# ADR-0008: Versus generuje krótką odpowiedź głosową w budce — z cytatami i walidacją

**Data:** 2026-12-08
**Status:** `proposed`
**Zmienia:** [ADR-0002](0002-no-llm-for-law.md) i [ADR-0007](0007-dostep-telefoniczny-zk.md) **tylko dla kanału budki ZK/AS**
**Powiązane:** [`openapi/versus-booth.yaml`](../../openapi/versus-booth.yaml), [`PRIVACY_DPIA.md`](../PRIVACY_DPIA.md), [`THREAT_MODEL_ZK.md`](../THREAT_MODEL_ZK.md)

## Kontekst

Osadzony w budce nie zna numeru artykułu; chce powiedzieć, czego dotyczy sprawa. Decyzją właściciela z 2026-12-08 Versus ma odpowiadać głosem w kanale budki. To wyjątek od ADR-0002 wyłącznie dla tego kanału: SPA nadal nie używa LLM do ustalania prawa, a ePapug nadal jest właścicielem cytatu i stanu prawnego.

## Decyzja

1. **Versus generuje krótką odpowiedź głosową** (`answerText`) i listę cytatów `{actSlug, article, stateDate, quotedFragment}` albo odmowę/timeout. Nie ocenia szans, nie doradza strategii, nie przesądza wyniku.
2. **ePapug waliduje przed odtworzeniem:** każdy cytat musi istnieć w korpusie, a `quotedFragment` musi być fragmentem tekstu artykułu (normalizacja białych znaków, bez zmiany treści). Brak cytatu, nieistniejący akt/artykuł, niezgodny fragment lub zakazane sformułowanie → odpowiedź nie jest odtwarzana; następuje propozycja zatwierdzonego segmentu albo drzewo DTMF.
3. **Każda odpowiedź zaczyna się od stanu prawnego i zdania „to informacja, nie porada prawna”.** Kończy się propozycją: `1` = pełny tekst artykułu (tylko zatwierdzony segment), `9` = powrót.
4. **Zakazane sformułowania:** „powinieneś”, „radzę”, „wygrasz”, „masz szansę”, „gwarantuję”, „strategia”, „skuteczność” — test na wyjściu blokuje odpowiedź.
5. **Opłata:** wygenerowana odpowiedź jest treścią płatną wg rate card; cena jest ogłaszana **przed** naliczeniem i wymaga `#`. Odmowa, błąd walidacji, injection i timeout są **bez opłaty**. DTMF działa zawsze.
6. **Flaga:** `versusEnabled` domyślnie `false`; ścieżka mowy włączana świadomie. Ścieżka AS wyłączona do zamknięcia luki L1 (`asPathEnabled=false`).
7. **Uwierzytelnienie:** mTLS albo HMAC; w repo wyłącznie nazwy nagłówków/trybów, wartości wyłącznie ze środowiska.

## Kontrakt

- `packages/provider-contracts/src/contracts.ts`: `VersusRequest`, `VersusCitation`, `VersusResponse`, `VersusPort`, `VERSUS_*`.
- `openapi/versus-booth.yaml`: odpowiedź `answer`/`refusal`/`timeout`, `answerText`, `citations`, błędy 400/401/403/422/504, `mtls`/`hmac`.
- `openapi/ivr.yaml`: endpoint `speech` i stan `speech_intro`.

## Dostawca Versus: NVIDIA NIM tymczasowo, lokalny mini PC docelowo

Decyzja właściciela (2026-12-08): Versus korzysta wstępnie z **NVIDIA NIM w chmurze**, a docelowo z lokalnego mini PC. Kontrakt i panel Zapytaj nie zależą od dostawcy.

- **Budka:** transkrypt mowy, po maskowaniu PII, trafia do Versus, a obecnie do **NVIDIA jako podmiotu przetwarzającego**. W budce mogą wystąpić dane z art. 10 RODO; dlatego produkcja jest dozwolona **tylko na płatnym planie z umową powierzenia (DPA)**, a do tego czasu kanał pozostaje **demo**.
- **SPA:** pytanie tekstowe trafia do Versus/NVIDIA jako podmiotu przetwarzającego; panel jawnie to komunikuje. Nie zapisujemy pytań w localStorage ani analityce.
- **CSP:** panel używa ścieżki względnej `/api/versus/epapug` (same-origin); istniejące `connect-src 'self'` już ją obejmuje. Nie dodajemy nowego originu do bundla; jeśli proxy przeniesie Versus na inny origin, CSP rozszerza się tylko o ten origin.
- **Ryzyko:** transfer do dostawcy chmury, retencja po stronie dostawcy, brak DPA, zmiana podprocesora. Mitygacje: minimalizacja, maskowanie PII w budce, brak zapisu po stronie ePapug, umowa DPA, docelowy mini PC.
- **Rollback:** wyłączenie `versusEnabled` / `VITE_VERSUS_WEB_ENABLED` przywraca DTMF i wyszukiwarkę bez Versus.

## Przepływ w IVR

1. Menu (tylko przy fladze): „5 — powiedz, czego dotyczy sprawa”.
2. `speech_intro`: prośba o wypowiedź; `9` wraca do menu.
3. Versus zwraca `answerText` + cytaty.
4. Gateway waliduje cytaty i zakazane sformułowania. Błąd → komunikat, menu DTMF, bez opłaty.
5. Poprawna odpowiedź → cena przed `#`; `#` → odtworzenie odpowiedzi z prefiksem stanu prawnego/disclaimera i końcówką `1`/`9`.
6. `1` → pełny tekst **zatwierdzonego** segmentu (jeśli jest); `9` → menu.

## Prywatność i bezpieczeństwo

- **Nie zapisujemy audio ani transkryptu**; logi tylko metadane (`callId`, stan, decyzja, powód odmowy, liczba cytatów). Bez treści sprawy.
- Ryzyka: prompt injection w mowie, halucynacja cytatu, wyciek treści sprawy, dane z art. 10 RODO. Mitygacje: walidacja cytatu, zakazane frazy, brak zapisu, gate `przejrzany` dla pełnego tekstu; ZK-T16–ZK-T20.
- Versus nie dostaje danych osobowych, jeśli nie są potrzebne; transkrypt jest przetwarzany epizodycznie i odrzucany.

## Ryzyka decyzji właściciela

- **Halucynacja citation:** model może podać nieistniejący fragment; dlatego twarda walidacja i brak odtworzenia przy błędzie.
- **Brzmienie odpowiedzi:** nawet poprawny cytat może być dobrany tendencyjnie; dlatego zakaz ocen i strategii oraz pytania zamknięte/DTMF.
- **Zależność od Versus:** awaria/timeout = fallback DTMF, bez opłaty.
- **Prywatność:** brak zapisu nie eliminuje ryzyka po stronie Versus; wymaga umowy i kontroli dostawcy.
- **Status prawny:** to nadal informacja, nie porada; 0/577 wzorów po przeglądzie prawnika.

## Alternatywy

- **Tylko kandydaci (poprzednia wersja):** bezpieczniejsze, ale wymagało znajomości numeru artykułu; właściciel wybrał odpowiedź głosową.
- **LLM w SPA:** nadal zakazane; wyjątek dotyczy wyłącznie budki.
- **Versus bez cytatów:** odrzucone; brak walidacji = brak odtworzenia.

## Konsekwencje

- (+) Osadzony mówi własnymi słowami i słyszy krótką odpowiedź.
- (+) Każdy cytat jest sprawdzany w korpusie; pełny tekst tylko z zatwierdzonego segmentu.
- (+) Brak opłaty za porażkę; DTMF zawsze dostępny.
- (−) Większa złożoność walidacji i ryzyko halucynacji; wymaga testów i umowy z Versus.
- (−) Ścieżka AS wyłączona do L1.
- **Rollback:** `versusEnabled=false` wyłącza ścieżkę mowy; DTMF działa bez zmian.
