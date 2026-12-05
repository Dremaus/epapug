# ePapug dla osadzonych (ZK/AS) — kanał telefoniczny: wymagania, macierz wdrożeń, ograniczenia

**Stan dokumentu:** projekt sesji ZK, 2026-12-05. **Nie jest to zgoda na wdrożenie.**
Powiązane: [`ADR-0007`](ADR/0007-dostep-telefoniczny-zk.md), [`BILLING.md`](BILLING.md), [`IVR_SCRIPT.md`](IVR_SCRIPT.md), [`PRIVACY_DPIA.md`](PRIVACY_DPIA.md), [`THREAT_MODEL_ZK.md`](THREAT_MODEL_ZK.md), [`PILOT_ZK.md`](PILOT_ZK.md), [`RUNBOOK_ZK.md`](RUNBOOK_ZK.md).

## 1. Czym to jest, a czym nie jest

**Jest:** legalny, audytowalny, dostępny kanał **informacji prawnej** dla osób, które mają dostęp wyłącznie do budki telefonicznej (PSTN/GSM, DTMF, bez internetu). Osadzony słyszy źródłowe objaśnienie przepisu/procedury/terminu, znajduje artykuł po kodzie aktu i numerze, przechodzi ścieżkę „problem → procedura → termin → wzór”, słyszy cenę przed naliczeniem i może zrezygnować.

**Nie jest:** poradą prawną, obejściem monitoringu/cenzury/regulaminu, komunikacją poufną, kanałem kontaktu z osobami trzecimi, automatycznym składaniem pism, relacją klient–prawnik. ePapug **informuje i cytuje**, nie ocenia szans i nie wybiera strategii.

## 2. Podstawa prawna dostępu i ograniczenia (stan 2026-09-02)

Źródło: Kodeks karny wykonawczy, ELI `DU/2026/1307`, tekst: `https://api.sejm.gov.pl/eli/acts/DU/2026/1307/text.pdf?type=T` (z korpusu ePapug).

- **art. 105 § 1 Kkw** — skazanemu umożliwia się więź m.in. przez *rozmowy telefoniczne*, „a w uzasadnionych wypadkach, **za zgodą dyrektora zakładu karnego**, również przez inne środki łączności”. Zakres i sposób kontaktów ustala dyrektor/regulamin. **Wniosek:** kanał działa tylko na zasadach ustalonych przez zakład; ePapug nie dodaje nowego „środka łączności” bez zgody dyrektora.
- **art. 8 § 3 Kkw** — porozumiewanie się z obrońcą/pełnomocnikiem to odrębny, chroniony reżim. ePapug **nie jest** obrońcą; nie wolno sugerować poufności ani zastępować kontaktu z obrońcą.
- **art. 102 pkt 2 Kkw** — prawo do więzi z rodziną; **nie** jest podstawą dla kanału informacji prawnej (to nie „więź z osobą bliską”).

### Luki źródłowe (do przeglądu prawnego — NIE z pamięci)
Oznaczone, bo nie dało się ich w tej sesji zacytować ze stanem i datą z korpusu:
- **L1** Reżim telefonu dla **tymczasowo aresztowanych (AS)** i rola organu dysponującego (poszukiwane art. 217*c*/217*ba* Kkw nie zostały odnalezione w korpusie w tej formie — możliwy artefakt parsowania sufiksów lub brak w zakresie). Wymaga weryfikacji w ISAP przed pilotem w AS.
- **L2** Przepisy wykonawcze/regulaminowe o organizacji rozmów telefonicznych (rozporządzenie w sprawie regulaminu organizacyjno-porządkowego) — poza korpusem.
- **L3** Przepisy telekomunikacyjne/konsumenckie o jawności cen, numerach o podwyższonej opłacie i reklamacjach — poza korpusem (patrz `BILLING.md`, sekcja ryzyk).
- **L4** Zasady kontroli korespondencji (cenzura) istotne dla wariantu „druk i wysyłka” — poza MVP, do weryfikacji przed włączeniem druku.

> Zasada: dopóki luka nie jest zamknięta cytatem ze stanem prawnym, odpowiedni element (np. ścieżka AS, model cenowy premium, druk) pozostaje **wyłączony** albo oznaczony „wymaga prawnika”.

## 3. Wymagania funkcjonalne (MVP)

### 3.1 IVR / DTMF
- **Powitanie (obowiązkowe, przed treścią):** nazwa usługi → „to nie jest porada prawna” → „połączenie może być monitorowane i nagrywane przez zakład; ePapug nie zapewnia poufności” → język → cena (lub „ta część jest bezpłatna”) → „1 = dalej, 0 = zakończ”.
- **Nawigacja stała:** `0` = powtórz, `9` = wstecz, `*` = anuluj (koniec bez opłaty, jeśli nie dostarczono płatnej treści), `#` = zatwierdź. Menu ≤ 3–4 opcje na poziom.
- **Wyszukiwanie artykułu:** wybór aktu kodem numerycznym (mapa kod→akt, patrz `IVR_SCRIPT.md`), numer artykułu z klawiatury (`415#`). Sufiksy (`43a`, `589ka`): „naciśnij 1 dla wariantu a, 2 dla wariantu b…”.
- **Tryb „problem → procedura”:** zamknięte drzewo (karne, rodzinne, praca, lokal, administracja, konsument, podatki, ZUS, RODO) — bez pytań otwartych i bez wolnego tekstu.
- **Odtwarzanie:** streszczenie 60–90 s; `1` = pełny tekst, `2` = wolniej, `3` = (poza MVP: wydruk → komunikat „niedostępne w tej wersji”), `4` = powtórz. Ostrzeżenie o ryzyku **przed** treścią (dla `risk: 'high'`: 112 + pomoc zakładowa/prawnik).
- **Kontakt z pomocą prawną:** zbiór zgody + przekazanie do organizacji/callback; **bez** automatycznego tworzenia relacji klient–prawnik i bez obietnicy poufności.
- **Zgłoś problem:** kod przyczyny (1 = brak artykułu, 2 = błędne audio, 3 = rozliczenie, 4 = dostępność) — bez wolnego tekstu w MVP.
- **Rezygnacja:** `*` kończy bez opłaty, dopóki nie potwierdzono płatnej treści przez `#` po usłyszeniu ceny.

### 3.2 Treść audio
- Budowana wyłącznie z zatwierdzonych, wersjonowanych segmentów. Każdy segment: `actSlug`, `article`, `sourceUrl`, `stateDate`, `version`, `reviewStatus` (`przejrzany`/`nieprzejrzany`).
- **Brak LLM na żywo.** TTS offline + cache; oznaczony głos i wersja. Segment z `reviewStatus: 'nieprzejrzany'` **nie jest odtwarzany** (gate jakości — teksty mają artefakty PDF).
- Nowy stan prawny unieważnia cache (klucz cache zawiera `stateDate` + `version`). Audio zaczyna się od stanu prawnego: „Stan prawny na dzień …”.
- Styl: „Przepis stanowi…”, „Procedura wymaga…”, „Sprawdź aktualny tekst…”. Nigdy „powinieneś”, „radzę”, „masz szansę”.

### 3.3 Druk i poczta — **poza MVP** (kontrakt + plan)
Decyzja właściciela: w MVP tylko odczyt audio. Zostaje zaprojektowane do późniejszego włączenia:
- Zamówienie: ID zakładu, oznaczenie wskazane przez zakład (nie numer celi w treści, jeśli zakład tego nie wymaga), zakres, liczba stron, cena/strona + wysyłka, numer zamówienia.
- Realizacja: PDF → druk → koperta → wysyłka **na adres zakładu**, zgodnie z kontrolą korespondencji; **bez** omijania cenzury i **bez** obietnicy dostarczenia.
- Status: przyjęte / w druku / wysłane / zwrócone — bez danych wrażliwych w treści statusu.
- W IVR: opcja „3 = wydruk” zwraca w MVP komunikat „ta usługa jest niedostępna w tej wersji”.

## 4. Macierz wdrożeń

| Wymiar | A. Centralny link SIP **(pilot)** | B. ePapug Box on-prem | C. Kiosk offline |
|---|---|---|---|
| **Sprzęt** | brama operatora + serwer ePapug w DC (EU) | serwer 1U/mini-PC w ZK lub u operatora; UPS | terminal z klawiaturą/ekranem, słuchawki, bez mikrofonu internetu |
| **Sieć** | prywatny link SIP/ISDN operator→ePapug; brak publicznego internetu po stronie ZK | brak sieci zewnętrznej; serwis przez USB lub dedykowany VPN serwisowy | brak sieci |
| **Opóźnienia** | zależne od operatora; cel p95 < 300 ms do 1. promptu dzięki pre-renderowanemu cache audio | najniższe (lokalny dysk) | n/d (interakcja klawiaturą) |
| **Aktualizacje** | centralnie; natychmiastowe unieważnienie cache po zmianie stanu prawnego | **podpisany pakiet offline** (minisign/cosign), wersjonowany, z rollbackiem; okno serwisowe | podpisany pakiet offline co miesiąc/kwartał |
| **Bezpieczeństwo** | mTLS/HMAC na linku, ANI allowlist, brak treści zapytań; metadane u operatora | izolacja fizyczna; brak powierzchni sieciowej; podpis pakietu; dysk szyfrowany | brak komunikacji; tryb kiosk, czyszczenie sesji |
| **Rozliczanie** | revenue-share; CDR operatora → reconciliation z shadow ledger ePapug | lokalny CDR + rozliczenie wg umowy (kontrakt zakładu/sponsor) | brak opłat lub kontrakt zakładu |
| **Awarie** | fallback: komunikat „spróbuj później”, brak opłaty; kolejka reklamacji | redundancja lokalna; tryb read-only; procedura w `RUNBOOK_ZK.md` | tryb offline z ostatnim pakietem; baner „stan na dzień …” |
| **Koszty** | niski capex, opex = opłata za link + utrzymanie | wyższy capex (sprzęt+instalacja) + serwis | średni (terminale + utrzymanie) |
| **Ograniczenia prawne** | metadane połączeń powstają u operatora → umowa powierzenia; jawność ceny (L3) | zgoda dyrektora (art. 105 §1); bezpieczeństwo fizyczne | brak funkcji komunikacji → najniższe ryzyko; inny kanał niż budka |
| **Prywatność** | średnia (operator widzi metadane) | **najwyższa** (nic nie wychodzi z ZK) | wysoka |
| **Dostępność** | audio, wolne tempo, relay TTY (plan) | j.w. + ewentualnie lokalny tryb tekstowy | duży druk, prosty język, ekran dotykowy/klawiatura |

**Rekomendacja:** pilot na **A** (najniższy próg wejścia, brak internetu po stronie ZK), z **B** jako ścieżką docelową dla zakładów o wyższych wymaganiach prywatności. **C** jako komplement w bibliotece ZK, nie zamiennik budki.

## 5. Architektura (konsumuje korpus, nie tworzy drugiego)

```
                    budka (DTMF)
                        │ PSTN/GSM
                  ┌─────▼──────┐   SIP/ISDN (prywatny link, mTLS/HMAC)
                  │  operator  │──────────────┐
                  └────────────┘              │
                                     ┌─────────▼──────────┐
                                     │  ivr-gateway (FSM)  │  ← brak LLM na żywo
                                     │  DTMF → stany →     │
                                     │  plan promptów audio│
                                     └───┬───────────┬─────┘
                        ContentSource    │           │  Provider (telco)
                     (read-only korpus)  │           │  verify/authorize/capture/refund
                               ┌─────────▼──┐   ┌─────▼───────────────┐
                               │ public/    │   │  services/billing   │
                               │ corpus/*   │   │  ledger (2x zapis)  │
                               │ (bez zmian)│   │  CDR ingest + recon │
                               └────────────┘   └─────────────────────┘
```

- `ivr-gateway`: czysta maszyna stanów; wejście = zdarzenia DTMF, wyjście = `AudioPlan` (lista segmentów z metadanymi) + polecenia billingowe. Testowalna bez sieci.
- `ContentSource`: interfejs `getAct(code)`, `getArticle(actSlug, number)`, `getSegment(...)` — w MVP czyta fixture; w produkcji `public/corpus`.
- `Provider`: port telco (hexagonal). Adaptery: `file-cdr` (CSV/SFTP, legacy) i `rest` (nowocześni operatorzy).
- `billing`: ledger + reconciliation; szczegóły w `BILLING.md`.

## 6. Niefunkcjonalne
- **Latency:** cel p95 < 300 ms do pierwszego promptu audio; mierzone w benchmarku; fallback przy timeout = komunikat + brak opłaty.
- **Observability:** metryki (liczba połączeń, błędów, opóźnień, naliczeń); logi **bez** treści prawnej i bez treści zapytań; alerty na wzrost błędów/rozbieżności CDR.
- **Offline:** pakiet treści podpisany, wersjonowany, z rollbackiem (warianty B/C).
- **Dostępność:** wolne tempo, powtórzenia (`0`), prosty język (lint skryptu), TTY/RTT przez relay (plan), duży druk w kiosku.

## 7. Co działa w tej sesji, co jest płatne, co niedostępne (zasada końcowa)
- **Działa (pionowy przekrój, testowalny):** połączenie → wybór aktu → numer artykułu → wycena → zgoda (`#`) / rezygnacja (`*`/`0`) → wpis w ledgerze → mock CDR → reconciliation.
- **Płatne:** odczyt treści ponad darmowe minimum — wg rate card operatora; cena ogłaszana przed naliczeniem.
- **Bezpłatne zawsze:** Konstytucja, informacja o pomocy prawnej, skargi do TK/SN/RPO, 112.
- **Niedostępne w MVP:** druk i wysyłka, EN/UK, natywny TTY/RTT, numer premium, ścieżka AS do czasu zamknięcia luki L1.
- **Zależne od zgód:** całość — bez zgody dyrektora (art. 105 §1 Kkw) i umowy z operatorem kanał nie działa.
