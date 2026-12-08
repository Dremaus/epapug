# DPIA — ocena skutków dla ochrony danych (kanał telefoniczny ZK/AS)

**Stan:** projekt sesji ZK, 2026-12-05. Nie zastępuje DPIA zatwierdzonej przez IOD właściciela.
Skille: `healthcare-phi-compliance` (wzorce minimalizacji/klasyfikacji/audytu — **nie** HIPAA), `security-review`, `agent-security-hardening`.
Powiązane: [`THREAT_MODEL_ZK.md`](THREAT_MODEL_ZK.md), [`BILLING.md`](BILLING.md), [`ADR-0007`](ADR/0007-dostep-telefoniczny-zk.md).

## 1. Dlaczego DPIA jest wymagana
Przetwarzanie dotyczy **osób w szczególnej sytuacji** (pozbawionych wolności), może ujawniać zainteresowanie konkretnymi przepisami (potencjalnie wrażliwe), a kanał działa w środowisku monitorowanym. To przesłanki wysokiego ryzyka → DPIA przed wdrożeniem.

## 2. Klasyfikacja danych (healthcare-phi-compliance — warstwa „co jest wrażliwe”)

| Kategoria | Przykład | Status | Decyzja |
|---|---|---|---|
| **Treść zapytania** | który artykuł, jaki problem | mogłaby ujawniać dane szczególnych kategorii (np. zdrowie, wyznanie, orientacja) | **NIE PRZECHOWUJEMY** — ani transkrypcji, ani kodów tematycznych powiązanych z tożsamością |
| **Identyfikator osadzonego / numer celi** | oznaczenie zakładu | dane umożliwiające identyfikację | **nie w MVP** (druk poza zakresem); gdyby był — pseudonimizacja, minimalny zakres |
| **ANI (numer budki)** | numer puli zakładu | identyfikuje budkę, nie osobę | przechowywane jako **pseudonim/hash** do limitów i fraudu, nie do profilowania |
| **Metadane połączenia** | callId, czas, długość, kwota | niezbędne do rozliczeń | przechowywane (podstawa: wykonanie umowy/rozliczenie) |
| **CDR operatora** | rekordy rozliczeniowe | j.w. | przechowywane w oknie reconciliation + retencja księgowa |
| **Dane konfiguracyjne Facility** | adres zakładu, kontakt admin | dane organizacji | przechowywane |

**Zasada:** logi i ledger zawierają **wyłącznie** metadane rozliczeniowe i techniczne. Kody DTMF są logowane jako zdarzenia nawigacyjne (np. „wybrano akt=KK”) tylko gdy niezbędne do rozliczenia/diagnostyki i **bez** powiązania z tożsamością osoby; nie tworzymy profilu zainteresowań.

## 3. Minimalizacja (data minimization)
- Brak przechowywania treści pytań i odpowiedzi (treść jest w korpusie, nie w logu zdarzenia).
- Brak nagrywania po stronie ePapug (zakład może nagrywać zgodnie z prawem — to jego rola, nie nasza).
- ANI tylko w postaci zahaszowanej (sól per Facility) do limitów/fraudu; nie przechowujemy czystego numeru dłużej niż potrzeba do walidacji połączenia.
- Brak danych kart płatniczych (zasada twarda).
- Pola wolnego tekstu wyłączone w MVP (brak ryzyka wpisania danych wrażliwych).

## 4. Podstawy prawne i role
- **Administrator / współadministrator:** do ustalenia między ePapug, operatorem i zakładem (zależnie od modelu). Wymaga **umów powierzenia** (operator jako procesor metadanych, ewentualnie zakład).
- **Podstawy:** wykonanie umowy/rozliczenie (metadane), prawnie uzasadniony interes (zapobieganie nadużyciom — ANI hash, limity), obowiązek prawny (retencja księgowa faktur).
- **Zgoda** wymagana i zbierana osobno dla: ścieżki „kontakt z pomocą prawną” (przekazanie do organizacji) — nagrana jako zdarzenie zgody bez treści.

> Odwołania do konkretnych artykułów RODO (podstawy przetwarzania, wymóg DPIA) wskazuje i potwierdza IOD. W tym dokumencie świadomie **nie cytujemy numerów artykułów RODO z pamięci** — zasada „brak źródła = brak odpowiedzi” dotyczy także prawa o ochronie danych. Powyższe nazwy podstaw są roboczymi kategoriami do zatwierdzenia, nie wiążącą wykładnią.

## 5. Retencja
| Dane | Okres | Uzasadnienie |
|---|---|---|
| ANI hash (do limitów/fraudu) | do 30 dni krocząco | cel: limity/fraud; potem agregat bez identyfikatora |
| Metadane połączenia / ledger | okno reconciliation + retencja księgowa (faktury) wg przepisów | rozliczenie, obowiązek prawny |
| CDR operatora | wg umowy powierzenia, min. do zamknięcia reconciliation | rozliczenie |
| Logi techniczne | krótki okres (np. 14–30 dni), bez treści prawnej | diagnostyka |
| Zdarzenia zgody (callback) | do realizacji + dowód zgody | rozliczalność zgody |

Konkretne okresy ustala IOD; powyższe to propozycja minimalizująca.

## 6. Bezpieczeństwo przetwarzania
- Hosting w UE; szyfrowanie w tranzycie (mTLS) i w spoczynku; dostęp minimalny (role); audyt dostępu (append-only).
- Pseudonimizacja ANI; brak czystych identyfikatorów w logach aplikacyjnych.
- Granice zaufania i fail-closed wg [`THREAT_MODEL_ZK.md`](THREAT_MODEL_ZK.md).

## 7. Prawa osób
Wyzwanie: osadzony dzwoni anonimowo (brak konta). Dlatego:
- Nie budujemy profilu — nie ma czego udostępniać/usuwać per osoba.
- Reklamacje rozliczeniowe obsługiwane przez identyfikator połączenia (callId podany w IVR), nie przez dane osobowe.
- Informacja (obowiązek informacyjny) podawana w audio powitania w skróconej formie + pełna u administratora/zakładu.

## 8. Ryzyka resztkowe i rekomendacje
- **R1** Współadministrowanie z operatorem/zakładem bez jasnych umów → **blokada wdrożenia** do czasu zawarcia umów powierzenia.
- **R2** Metadane u operatora (wariant A) mogą pozwolić operatorowi na profilowanie → preferuj wariant B (on-prem) tam, gdzie to możliwe; w A ogranicz umownie przetwarzanie.
- **R3** Ryzyko, że sam fakt dzwonienia po dany przepis ujawnia wrażliwą sytuację → nie łączymy tematu z tożsamością; nie przekazujemy tematu operatorowi.
- **R4** Luki źródłowe reżimu AS (L1 w `ZK_TELEPHONY.md`) → ścieżka AS wyłączona do weryfikacji.

## 9. Konkluzja
Projekt jest zgodny z zasadą minimalizacji **pod warunkiem**: (a) brak przechowywania treści zapytań (spełnione w projekcie), (b) umowy powierzenia z operatorem/zakładem (do zawarcia), (c) zatwierdzenie retencji przez IOD, (d) preferencja on-prem dla zakładów o wyższych wymaganiach. Bez (b)–(c) **nie wdrażać**.

## 10. Versus — rozumienie mowy (2026-12-08)

- **Audio i transkrypt:** przetwarzane epizodycznie w pamięci, **nie są zapisywane** przez ePapug ani w logach, ani w ledgerze, ani w odpowiedzi. Po odpowiedzi Versus dane wejściowe są odrzucane.
- **Dostawca:** do czasu lokalnego mini PC Versus korzysta z **NVIDIA NIM w chmurze**; pytanie (SPA) lub transkrypt po maskowaniu PII (budka) trafia do NVIDIA jako **podmiotu przetwarzającego**. W budce mogą wystąpić dane z art. 10 RODO.
- **Warunek produkcji:** wyłącznie płatny plan z **umową powierzenia (DPA)**; do tego czasu kanał jest **demo**. Docelowo lokalny mini PC.
- **Logi:** wyłącznie metadane — `callId`, czas, stan, decyzja (`answer`/`refusal`/`timeout`), powód odmowy, liczba cytatów. Bez transkryptu, bez `answerText` i bez tematu sprawy.
- **Dane z art. 10 RODO:** wypowiedź może ujawnić dane o wyrokach/skazaniach. Nie łączymy jej z tożsamością; nie zapisujemy; nie przekazujemy operatorowi budki.
- **Minimalizacja:** Versus dostaje tylko to, co potrzebne do odpowiedzi; brak identyfikatora osadzonego, brak numeru celi, brak historii połączeń.
- **Retencja:** 0 dla audio, transkryptu i wygenerowanego `answerText`; metadane wg tabeli retencji.
- **Prawa osób:** brak profilu i brak trwałego zapisu treści; reklamacje po `callId`.
- **Ryzyko resztkowe:** model może błędnie zrozumieć wypowiedź lub dobrać cytat; dlatego walidacja cytatu w korpusie, zakazane frazy, DTMF i gate `przejrzany` dla pełnego tekstu.
- **Status:** projekt; wymaga DPIA IOD i umowy z Versus. Ścieżka AS wyłączona do L1.
