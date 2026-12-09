# ADR-0008: Versus odpowiada w budce i w SPA — z cytatami i walidacją

**Data:** 2026-12-08
**Status:** `proposed`
**Zastępuje:** [ADR-0002](0002-no-llm-for-law.md) w zakresie obu kanałów (budka ZK/AS i SPA)
**Zmienia:** [ADR-0007](0007-dostep-telefoniczny-zk.md) tylko dla kanału budki
**Powiązane:** [`openapi/versus-booth.yaml`](../../openapi/versus-booth.yaml), [`openapi/versus-web.yaml`](../../openapi/versus-web.yaml), [`PRIVACY_DPIA.md`](../PRIVACY_DPIA.md), [`THREAT_MODEL_ZK.md`](../THREAT_MODEL_ZK.md)
**Kontrakt:** źródłem prawdy jest serwer Versus 0.1.1 (`Dremaus/Versus@6eb7583`, `docs/contracts/versus-booth.yaml` i `versus-web.yaml`). Kopie w `openapi/` są dosłowne; suma SHA-256 pilnuje dryfu.

## Kontekst

Osadzony w budce nie zna numeru artykułu; użytkownik strony nie chce czytać całego aktu. Decyzją właściciela z 2026-12-08 Versus odpowiada w obu kanałach: głosem w budce i tekstem w panelu „Zapytaj” w SPA. To zmiana ADR-0002 dla obu kanałów: LLM może formułować odpowiedź, ale ePapug pozostaje właścicielem cytatu, stanu prawnego i decyzji o odtworzeniu.

## Decyzja

1. **Versus generuje krótką odpowiedź** (`answer`) i listę cytatów. Budka używa pola `quote`, SPA pola `fragment`; odpowiedź to `outcome: 'ok'` albo `outcome: 'refused'` z `reason`, `message` i `candidates`. Nie ocenia szans, nie doradza strategii, nie przesądza wyniku.
2. **Walidacja jest wspólna dla obu kanałów i wykonywana po stronie ePapug:** każdy cytat musi istnieć w korpusie, `quote`/`fragment` musi być fragmentem tekstu artykułu (normalizacja białych znaków, bez zmiany treści), a `stateDate` musi zgadzać się ze stanem artykułu w korpusie i z datą odpowiedzi. Brak cytatu, nieistniejący akt/artykuł, niezgodny fragment, niezgodna data lub zakazane sformułowanie → odpowiedź nie jest pokazywana/odtwarzana; następuje odmowa i fallback.
3. **Budka:** odpowiedź zaczyna się od „Stan prawny: <data>. To informacja prawna, nie porada.”, kończy `1` = pełny tekst artykułu (tylko segment `reviewStatus: 'przejrzany'`) / `9` = powrót. Odmowa i timeout podają `stateDate`, jeśli Versus je zwrócił.
4. **SPA:** panel pokazuje etykietę „Odpowiedź AI”, stan prawny, zdanie „to informacja, nie porada prawna” oraz cytaty jako linki do artykułów w korpusie (`/akty/{slug}#art-{article}`). Markery `[n]` w `answer` są linkami do `citations[n-1]`; etykiety kandydatów prowadzą do artykułów. Przy odmowie lub błędzie walidacji pokazuje komunikat, stan prawny (jeśli jest) i link do wyszukiwarki; wyszukiwarka i wzory działają bez Versus.
5. **Zakazane sformułowania:** „powinieneś”, „radzę”, „wygrasz”, „masz szansę”, „gwarantuję”, „strategia”, „skuteczność” — test na wyjściu blokuje odpowiedź w obu kanałach.
6. **Opłata (budka):** wygenerowana odpowiedź jest treścią płatną wg rate card; cena jest ogłaszana **przed** naliczeniem i wymaga `#`. Odmowa, błąd walidacji, injection i timeout transportu są **bez opłaty**. DTMF działa zawsze. Panel SPA jest bez opłat.
7. **Flagi:** `versusEnabled=false` (budka) i `VITE_VERSUS_WEB_ENABLED=false` (SPA) domyślnie; włączenie jest świadome. Ścieżka AS wyłączona do zamknięcia luki L1 (`asPathEnabled=false`).
8. **AI Act art. 50:** użytkownik musi wiedzieć, że rozmawia z AI. Budka zapowiada to w menu i w treści; panel SPA ma widoczną etykietę „Odpowiedź AI” i zdanie „Rozmawiasz z AI”.
9. **Uwierzytelnienie:** `Authorization: Bearer` z tokenem usługowym; opcjonalnie HMAC `X-Versus-Timestamp` i `X-Versus-Signature`. W repo wyłącznie nazwy nagłówków/trybów, wartości wyłącznie ze środowiska. W SPA adres Versus jest ścieżką względną z konfiguracji buildu; **żadnego klucza ani tokenu w bundlu**.

## Kontrakt

- `packages/provider-contracts/src/contracts.ts`: `VersusBoothRequest`, `VersusBoothResponse`, `VersusWebRequest`, `VersusWebResponse`, `VersusCitation` (`quote`), `VersusWebCitation` (`fragment`), `VersusPort`, `VERSUS_*`.
- `openapi/versus-booth.yaml` (kopia 1:1): `POST /v1/booth/lookup`, `GET /v1/booth/health` (opcjonalne `corpus: loading|ready|error`), `LookupRequest` (`callId` + `transcript` albo `audioBase64`; `audioFormat`, `language`), `AnswerResponse`/`RefusalResponse` (`stateDate` także przy odmowie, `reason: timeout`), `answer` ≤ 1500, `quote`, markery `[n] -> citations[n-1]`.
- `openapi/versus-web.yaml` (kopia 1:1): `POST /v1/web/ask`, `GET /v1/web/health`, `AskRequest` (`question` 1–500, `stream`), `AnswerResponse`/`RefusalResponse`, `fragment`, etykiety kandydatów; SSE opcjonalne (używamy JSON `stream:false`).
- `openapi/ivr.yaml`: endpoint `speech` i stan `speech_intro`.

## Dostawca Versus: NVIDIA NIM tymczasowo, lokalny mini PC docelowo

Decyzja właściciela (2026-12-08): Versus korzysta wstępnie z **NVIDIA NIM w chmurze**, a docelowo z lokalnego mini PC. Kontrakt i panel Zapytaj nie zależą od dostawcy.

- **Budka:** transkrypt mowy, po maskowaniu PII, trafia do Versus, a obecnie do **NVIDIA jako podmiotu przetwarzającego**. W budce mogą wystąpić dane z art. 10 RODO (wyrok skazujący, zarzuty); dlatego produkcja jest dozwolona **tylko na płatnym planie z umową powierzenia (DPA)**, a do tego czasu kanał pozostaje **demo**.
- **SPA:** pytanie tekstowe trafia do Versus/NVIDIA jako podmiotu przetwarzającego; panel jawnie to komunikuje. Nie zapisujemy pytań w localStorage ani analityce.
- **CSP:** panel używa ścieżki względnej `/api/versus/epapug` (same-origin); istniejące `connect-src 'self'` już ją obejmuje. Nowy origin dodajemy tylko wtedy, gdy proxy przeniesie Versus na inny adres — i tylko ten jeden origin/ścieżkę.
- **Ryzyko:** transfer do dostawcy chmury, retencja po stronie dostawcy, brak DPA, zmiana podprocesora. Mitygacje: minimalizacja, maskowanie PII w budce, brak zapisu po stronie ePapug, umowa DPA, docelowy mini PC.
- **Rollback:** wyłączenie `versusEnabled` / `VITE_VERSUS_WEB_ENABLED` przywraca DTMF i wyszukiwarkę bez Versus.

## Przepływ w IVR

1. Menu (tylko przy fladze): „5 — powiedz, czego dotyczy sprawa”.
2. `speech_intro`: prośba o wypowiedź; `9` wraca do menu.
3. `POST /v1/booth/lookup` zwraca `answer` + cytaty (`quote`) albo `refused`.
4. Gateway waliduje cytaty (istnienie, fragment, `stateDate`) i zakazane sformułowania. Błąd/timeout → komunikat, menu DTMF, bez opłaty.
5. Poprawna odpowiedź → cena przed `#`; `#` → odtworzenie odpowiedzi (bez markerów `[n]`) i końcówką `1`/`9`.
6. `1` → pełny tekst **zatwierdzonego** segmentu (jeśli jest); `9` → menu.

## Przepływ w SPA

1. Panel `/zapytaj` widoczny tylko przy `VITE_VERSUS_WEB_ENABLED=true`.
2. `POST /api/versus/epapug` (Caddy → `versus:8088/v1/web/ask`) z `{question, stream:false}`; brak kluczy w bundlu.
3. Odpowiedź walidowana lokalnie tak samo jak w budce (`src/lib/versus.ts`, pole `fragment`).
4. Poprawna → tekst + cytaty jako linki; błędna/odmowa/timeout → komunikat, link do wyszukiwarki i katalogu wzorów.
5. Pytanie nie jest zapisywane w localStorage, sessionStorage ani analityce.

## Prywatność i bezpieczeństwo

- **Nie zapisujemy audio, transkryptu ani `answer`**; logi tylko metadane (`callId`, stan, `outcome`, powód odmowy, liczba cytatów). Bez treści sprawy.
- Ryzyka: prompt injection, halucynacja cytatu, tendencyjny dobór cytatu, wyciek treści sprawy, dane z art. 10 RODO, transfer do NVIDIA. Mitygacje: walidacja cytatu i daty, zakazane frazy, brak zapisu, gate `przejrzany` dla pełnego tekstu, DPA; ZK-T16–ZK-T21.
- Versus nie dostaje danych osobowych, jeśli nie są potrzebne; transkrypt jest przetwarzany epizodycznie i odrzucany.

## Ryzyka decyzji właściciela

- **Halucynacja citation:** model może podać nieistniejący fragment; dlatego twarda walidacja i brak odtworzenia przy błędzie.
- **Brzmienie odpowiedzi:** nawet poprawny cytat może być dobrany tendencyjnie, a `answer` nie wynika z cytatu. Dlatego zakaz ocen i strategii, limity długości i lista zakazanych fraz — to nadal nie jest przegląd prawny.
- **Zależność od Versus:** awaria/timeout = fallback DTMF lub wyszukiwarka, bez opłaty.
- **Prywatność:** brak zapisu po stronie ePapug nie eliminuje ryzyka po stronie Versus; wymaga umowy, DPA i kontroli dostawcy.
- **AI Act art. 50:** obowiązek poinformowania, że użytkownik rozmawia z AI — realizowany etykietą w SPA i zapowiedzią w budce.
- **Status prawny:** to nadal informacja, nie porada; 0/577 wzorów po przeglądzie prawnika.

## Alternatywy

- **Tylko kandydaci (poprzednia wersja):** bezpieczniejsze, ale wymagało znajomości numeru artykułu; właściciel wybrał odpowiedź.
- **Versus tylko w budce:** odrzucone przez właściciela 2026-12-08; SPA też ma panel za flagą.
- **LLM bez cytatów:** odrzucone; brak walidacji = brak odpowiedzi.

## Konsekwencje

- (+) Użytkownik mówi lub pisze własnymi słowami i dostaje krótką odpowiedź z linkami do źródeł.
- (+) Każdy cytat i data są sprawdzane w korpusie; pełny tekst tylko z zatwierdzonego segmentu.
- (+) Brak opłaty za porażkę; DTMF i wyszukiwarka zawsze dostępne.
- (−) Większa złożoność walidacji i ryzyko tendencyjnego doboru cytatu; wymaga testów, umowy z Versus i DPA.
- (−) Ścieżka AS wyłączona do L1.
- **Rollback:** `versusEnabled=false` / `VITE_VERSUS_WEB_ENABLED=false` wyłącza Versus; DTMF i wyszukiwarka działają bez zmian.
