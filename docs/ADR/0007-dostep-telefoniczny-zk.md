# ADR-0007: Dostęp do ePapug dla osadzonych (ZK/AS) przez budki telefoniczne — osobna usługa IVR, pilot na centralnym linku SIP, billing provider-agnostic

**Date**: 2026-12-05
**Status**: proposed
**Deciders**: właściciel (zlecenie sesji ZK), agent, Council (ten dokument, sekcja *Alternatives*)

## Context

Osadzeni w zakładach karnych (ZK) i aresztach śledczych (AS) mają często dostęp wyłącznie do budki telefonicznej (PSTN/GSM, DTMF), bez internetu i bez smartfona. ePapug to statyczna aplikacja (Vite + React 19, bez backendu) z własnym, zweryfikowanym korpusem (24 akty, 9 685 artykułów, teksty jednolite z API Sejmu; 151 wzorów, 54 procedury) i twardą zasadą: **cytowanie źródła, brak halucynacji, brak porady, brak LLM ustalającego prawo**.

Chcemy udostępnić osadzonym **kanał informacji prawnej** — nie obejście systemu więziennego, nie komunikację poufną. Kanał ma być legalny, audytowalny, dostępny i uczciwy cenowo.

Ograniczenia prawne (zweryfikowane w korpusie, stan **2026-09-02**, źródło: Kodeks karny wykonawczy, ELI `DU/2026/1307`, `https://api.sejm.gov.pl/eli/acts/DU/2026/1307/text.pdf?type=T`):
- **art. 105 § 1 Kkw** — rozmowy telefoniczne i korespondencja są jednym z podstawowych sposobów utrzymywania więzi; warunek *„za zgodą dyrektora zakładu karnego”* w przepisie odnosi się do *innych środków łączności*, a zakres i sposób kontaktów ustala dyrektor/regulamin. **Wniosek:** ePapug jako nowy „inny środek łączności” wymaga zgody dyrektora i działa na zasadach ustalonych przez zakład (por. dokładne brzmienie w `docs/ZK_TELEPHONY.md` §2).
- **art. 8 § 3 Kkw** — skazany pozbawiony wolności może porozumiewać się z obrońcą/pełnomocnikiem; to *inny* reżim niż ePapug — ePapug **nie jest obrońcą i nie obiecuje poufności**.
- **art. 102 pkt 2 Kkw** — prawo do utrzymywania więzi z rodziną; informacja prawna nie jest „więzią”, więc nie można się na ten przepis powoływać jako na podstawę dostępu.
- Dla **AS** (tymczasowo aresztowani) kontakt telefoniczny jest dodatkowo uzależniony od zgody organu dysponującego — reżim surowszy niż w ZK. *Wymaga weryfikacji źródłowej dla konkretnego aktu/stanu (patrz `docs/ZK_TELEPHONY.md`, sekcja „Luki źródłowe”).*

Konsekwencja: **kanał telefoniczny nie może być częścią SPA** (SPA nie ma backendu, a tu potrzebny jest SIP/DTMF, billing, CDR, audyt). To osobna usługa, która **tylko konsumuje** korpus ePapug (`public/corpus`), nie tworzy drugiego korpusu i nie modyfikuje treści prawnych.

## Decision

1. Budujemy **osobny zestaw usług** poza SPA, w `services/` i `packages/`:
   - `services/ivr-gateway` — deterministyczna maszyna stanów IVR/DTMF (bez LLM na żywo), wstrzykiwany `Provider` (telco) i `ContentSource` (korpus); renderuje *plan* promptów audio z wersjonowanych segmentów.
   - `services/billing` — ledger podwójnego zapisu, adaptery providerów, ingest CDR, reconciliation.
   - `packages/provider-contracts` — OpenAPI + typy + fixtures CDR + mocki (contract-first).
   - `services/content-api` — read-only dostęp do korpusu po akcie/artykule + metadane segmentu audio (w tej sesji: cienka warstwa w `ivr-gateway`, wydzielona kontraktem).
   - `services/print-fulfillment` — **poza MVP** (decyzja właściciela): tylko kontrakt i plan w `docs/ZK_TELEPHONY.md`.
2. **Wariant wdrożenia:** projektujemy **wszystkie trzy** (centralny link SIP, ePapug Box on-prem, kiosk offline — macierz w `docs/ZK_TELEPHONY.md`), ale **pilot i pionowy przekrój celują w centralny link SIP** — operator budek kieruje połączenie przez prywatny link do IVR ePapug; po stronie zakładu brak publicznego internetu. On-prem Box jest rekomendowaną alternatywą maksymalizującą prywatność i jest w pełni opisany.
3. **Model opłat (domyślny):** **revenue-share z operatorem budek** — operator nalicza osadzonemu wg ogłoszonej taryfy, ePapug fakturuje operatora z marżą ustaloną w umowie. Ledger ePapug jest *shadow ledger* liczącym należność ePapug wobec operatora i stanowi podstawę reconciliation z CDR operatora. **Darmowe minimum** (Konstytucja, pomoc prawna, skargi do TK/SN/RPO, informacja o 112) jest zawsze bezpłatne i nienaliczane. Cena ogłaszana PRZED naliczeniem; `0` = rezygnacja bez opłaty; failed call = no charge. Numer premium **odrzucony jako domyślny** (patrz *Alternatives*).
4. **Treść audio:** wyłącznie z zatwierdzonych, wersjonowanych segmentów (metadane `actSlug`, `article`, `sourceUrl`, `stateDate`, `version`, `reviewStatus`); **brak LLM na żywo**; TTS offline + cache; nowy stan prawny unieważnia cache; każdy segment zaczyna się od stanu prawnego i disclaimera.
5. **Prywatność:** nie przechowujemy treści zapytań ani danych szczególnych kategorii — tylko metadane rozliczeniowe i techniczne (patrz `docs/PRIVACY_DPIA.md`). Logi bez treści prawnej.
6. **Języki/dostępność (MVP):** polski; wolne tempo, powtórzenia, prosty język; TTY/RTT przez przekazanie do usługi relay (plan), nie natywnie. EN/UK dopiero po przeglądzie tłumaczenia.
7. **Stack:** TypeScript, zero nowych zależności produkcyjnych w tej sesji — usługi to czyste moduły testowane istniejącym Vitestem; wiązanie z FreeSWITCH/Asterisk (ESL/ARI) i Fastify opisane jako adapter brzegowy, nie implementowane na żywo. Dzięki temu pionowy przekrój jest deterministyczny i testowalny bez sieci.

## Warianty wdrożenia (skrót; pełna macierz w `docs/ZK_TELEPHONY.md`)

| | A. Centralny link SIP (**pilot**) | B. ePapug Box on-prem | C. Kiosk offline |
|---|---|---|---|
| Internet w ZK | nie (prywatny link operatora) | nie (serwis przez USB/VPN) | nie |
| Dane poza ZK | metadane połączeń/CDR u operatora | brak (wszystko lokalnie) | brak |
| Capex | niski | średni/wysoki (sprzęt + serwis) | średni (terminale) |
| Latency | zależny od operatora; cel <300 ms z cache | najniższy (lokalny) | n/d (interaktywny) |
| Aktualizacja korpusu | centralnie | podpisany pakiet offline, rollback | podpisany pakiet offline |
| Główne ryzyko | reconciliation z legacy CDR, ANI spoofing | koszt/serwis, fizyczne bezpieczeństwo | inny kanał niż budka |

## Alternatives Considered

- **Wbudowanie kanału w SPA** — odrzucone: SPA nie ma backendu; SIP/DTMF/billing/CDR/audyt wymagają usługi serwerowej. Mieszanie zwiększyłoby powierzchnię ataku na statyczny hosting.
- **Numer premium (Premium Rate Service)** — odrzucone jako domyślny: osadzony jest w sytuacji przymusowej (ograniczony wybór operatora, brak alternatyw), więc model premium rodzi ryzyko prawne (prawo konsumenckie, jawność ceny) i reputacyjne (eksploatacja). Dozwolony tylko po odrębnej analizie prawnej; oznaczony jako wysokie ryzyko w `docs/BILLING.md`.
- **Przedpłata/voucher jako model domyślny** — dobry etycznie, ale operacyjnie trudny bez infrastruktury depozytowej zakładu; **wybrano revenue-share z operatorem** jako domyślny, z darmowym minimum i capem jako zabezpieczeniem uczciwości. Przedpłata pozostaje wspieranym wariantem w rate card.
- **LLM generujący audio na żywo** — zakazane twardym ograniczeniem (brak źródła = brak odpowiedzi; brak determinizmu; ryzyko halucynacji przepisu). TTS offline z zatwierdzonych segmentów.
- **Natywny TTY/RTT w MVP** — odłożone: relay (przekazanie do wyspecjalizowanej usługi) daje zgodność z dostępnością mniejszym nakładem; natywny RTT w gateway to osobny kamień milowy.
- **Druk i wysyłka w MVP** — wyłączone decyzją właściciela; zostaje kontrakt + plan (regulamin korespondencji, kontrola zakładu, brak obietnicy dostarczenia).

## Impact (change-impact, przed zmianą)

- **Kod:** nowe katalogi `services/`, `packages/`, `openapi/`; nowe pliki w `docs/`. **Zero zmian** w `src/`, `public/corpus`, wzorach i procedurach. Nowe skrypty testowe w `package.json` (osobny projekt Vitest dla `services`, by nie mieszać z testami SPA/jsdom).
- **Dane:** usługi czytają `public/corpus/index.json` i `public/corpus/acts/*.json` tylko do odczytu; w testach używają committed fixture (hermetyczność). Żadnych nowych danych osobowych w repo.
- **Testy:** unit (ledger, maszyna IVR), contract (OpenAPI ↔ typy), integration (mock provider), E2E (symulacja DTMF → ledger → CDR → reconcile), accessibility (lint skryptu: prosty język, długość segmentu).
- **Bezpieczeństwo/Prywatność:** nowy threat model (`THREAT_MODEL_ZK.md`) i DPIA (`PRIVACY_DPIA.md`); brak przechowywania treści zapytań.
- **Rollback:** usługi są izolowane; revert commita usuwa kanał bez wpływu na SPA. Brak migracji bazy (ledger plikowy/in-memory w MVP).
- **Niezweryfikowane (luki, do przeglądu prawnego):** dokładny reżim telefonu dla AS; dopuszczalność revenue-share wobec osadzonych w świetle prawa konsumenckiego i regulaminów SW; wymogi taryfowe operatorów budek. Oznaczone w `docs/ZK_TELEPHONY.md` i `docs/BILLING.md`.

## Consequences

- **Plus:** kanał jest audytowalny (każdy segment audio ma cytat i stan prawny; każda opłata ma wpis w ledgerze z idempotency key); deterministyczny (ten sam korpus + ten sam skrypt = ten sam przekaz); izolowany od SPA; testowalny bez sprzętu telco.
- **Minus:** centralny link oznacza, że metadane połączeń powstają u operatora — mniejsza prywatność niż on-prem Box; reconciliation z legacy CDR jest pracochłonna i podatna na rozbieżności.
- **Ryzyko:** teksty korpusu mają artefakty PDF (sklejone wyrazy, wtrącenia „Dziennik Ustaw – … – Poz. …”), więc **żaden segment nie może trafić do TTS bez etapu czyszczenia i przeglądu** (`reviewStatus: 'przejrzany'`). To gate jakości, nie opcja.
- **Ryzyko:** bez zgody administracji ZK/AS (art. 105 § 1 Kkw) kanał nie może działać — wdrożenie jest zależne od umowy z zakładem i operatorem; ten ADR niczego nie wdraża.
