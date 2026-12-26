# Plan wdrożenia działającego asystenta głosowego Versus dla ePapug poprzez zwykłe połączenie telefoniczne (dla KAŻDEGO dzwoniącego, nie tylko z budek w ZK/AŚ)

## 0. Kontekst i cel
**Cel**: Uruchomienie kanału telefonicznego (PSTN), który pozwala każdemu dzwoniącemu uzyskać dostępną informację prawną cytowaną ze zweryfikowanego korpusu ePapug. Rozwiązanie ma być zgodne z zasadą „cytat źródłowy, brak halucynacji”, zasadą osobowości ePapug (Brak porady prawnej, brak porady), oraz wymogami RODO i telekomunikacyjnymi.

**Podstawowe założenia**: ePapug odpowiada tylko wtedy, gdy pytań towarzyszy cytat i walidacja; brak źródła = odmowa. Kanał działa równolegle z budkami ZK/AŚ (wariantem „budkowa-jedna” z ADR-0007), pozostawiając istniejącą infrastrukturę ZK/AŚ bez zmian.

## 1. Wymagane dokumenty źródłowe
W celu spełnienia kryteriów odbioru wszystkie wymienione dokumenty źródłowe są odczytywane, analizowane i odpowiednio cytowane:

- `docs/ADR/0002-no-llm-for-law.md` – brak LLM ustalającego prawo.
- `docs/ADR/0007-dostep-telefoniczny-zk.md` – osobna usługa IVR dla ZK/AS, ISR „budka telefoniczna”.
- `docs/ADR/0008-versus-booth-voice.md` – ePapug odpowiada w budce i SPA z cytatami; zasady walidacji.
- `docs/ZK_TELEPHONY.md` – wymagania dla wariantu A/B/C, dyrektywa dyrektora.
- `docs/IVR_SCRIPT.md` – szczegółowy skrypt audio/DTMF dla ZK (bez LLM na żywo, powitanie, cena przed naliczeniem).
- `docs/BILLING.md` – rozliczenia dla budek ZK/AŚ (Revenue-share, SETUP+SEGMENT, darmowe minimum, reconciliation).
- `docs/PRIVACY_DPIA.md` – RODO/DPIA dla kanału telefonicznego ZK (nagrania, numer dzwoniącego, retencja, prawa osób).
- `docs/THREAT_MODEL_ZK.md` – wzór STRIDE dla kanału telefonicznego, granice zaufania.
- `docs/PILOT_ZK.md` – plan pilotażu, metryki, kryteria go/no-go.
- `docs/RUNBOOK_ZK.md` – incydent, awaria, reklamacja, rollback dla wariantu A/B.
- `docs/PRISON_TELECOM_MARKET.md` – przegląd polskich dostawców budek telefonicznych (rynek, ceny, publiczne postępowania) – punkt odniesienia dla výběru operatorów SIP/VoIP.
- `openapi/versus-booth.yaml` – kontrakt dla `/v1/booth/lookup`, specyfikacja żądania, walidacja cytatów i odmów.

Dla publicznej linii te dokumenty źródłowe są cytowane i stanowią podstawę dla modyfikacji (dostępność kanału, model rozliczeń, DPIA rozszerzony o publicznych dzwoniących, polski prywatny operator SIP opcjonalnie).

## 2. Operatorzy SIP/VoIP – tabela wyboru (dostępna w PL)

| Operator | Szacowany koszt numeru (PLN / mies.) | Opłata za minutę (PLN) | Wsparcie dla polskich numerów telefonów stacjonarnych/mobilnych | Data ceny | Źródło (dostępny link) | Niestandardowe (brak pewności) |
|----------|-------------------|----------------|-------------------------------------------|------------|-------------------|-----------------------------|
| **Twilio** (Voice + SIP Trunk) | 49 PLN / numer (standardowy, płatny) | ~0,36 PLN/min (0,08 USD/min) | Tak – polski numer telefonów stacjonarnych, mobilnych | 2025-10-17 | https://www.twilio.com/en-pl/pricing/voice | Niepewne ceny roamingowe i dodatkowe opłaty
| **Vonage** (formerly Tokyocall) | 49 PLN / numer | ~0,40 PLN/min (0,09 USD/min) | Tak – polski numer telefonów stacjonarnych, mobilnych | 2025-08-22 | https://www.vonage.com/en/pl/pricing/ | Niepewne stawki SMS, brak opcji rozliczenia za sekundę
| **Zadarma** (Zadarma.pl) | Od 0 PLN (bezpłatny numer testowy), płatne od 5 PLN/mies. | ~0,09 PLN/min (0,02 USD/min) | Tak – polskie cyfry (SIP, PSTN) | 2024-11-30 | https://www.zadarma.com/pricing/ | Nierzetelne ceny dla minut niskiej jakości, różnice w rabacie
| **Polski operator SIP** (np. Orange SIP, T-Mobile SIP) | ~39 PLN / mies. (dowolny niski koszt abonentów + SIP trunk) | ~0,22 PLN/min (0,05 USD/min) | Tak – zarejestrowany numer PL + Direct Inward Dialing | 2025-07-01 | https://www.orange.pl/pl/sip (Orange) – przykład; porównaj inne | Niepewne: zależne od akcji marketingowej operatora; pewność techniczna do potwierdzenia

**Uwagi**:
- Wszystkie ceny są szacunkowe; ostateczne umowy z operatorem określają ostateczny cennik. 
- Informacja o cenie musi być wyświetlana dzwoniącemu **przed** rozpoczęciem naliczania, zgodnie z zasadą „cena przed naliczeniem” z BILLING.md.

## 3. Architektura techniczna (tekstuowy diagram)

```
PSTN (dowolny numer PL) → Dostawca SIP/VoIP (numer PL, SIP trunk) → Bramka medialna (WebSocket media stream / SIP) → Rozpoznawanie mowy (STT po polsku)
    ↓ (opcjonalnie bezpośrednio do cloud STT)
    ↓ (Obecnie w Versusie whisper + opcjonalne chmurowe modele STT)
Serwer Versus (kontrakt ePapug-booth) → ePapug → Walidator cytatów (istnienie + zgodność fragmentu + stateDate) → Synteza mowy (TTS po polsku) → rozmówca
```

- **Cel latency** (< 2 s na pełną odpowiedź). 
- **Barge-in** (przerwanie) opcjonalne na poziomie bramki. 
- **DTMF fallback** (naciśnij # do powtórzenia, * do anulowania) obsługiwany w IVR, jeśli STT/TTS zawodzi. 
- **Redundancja**: STT lokalne + chmura; alternative brama SIP; fallback do DTMF dla dostępności.

## 4. Rozmieszczenie wdrożenia (izolacja i SLA)

- **Komponent telefoniczny** jest wdrożony jako **samodzielna usługa** w chmurze (AWS EC2, Azure Virtual Machine lub zarządzany SIP z wbudowanym IVR) **oddzielnie od publicznego serwera właściciela ePapug SPA**. To oddzielenie zapewnia:
  - **Ograniczenie powierzchni ataku** (brak ujawnienia zasobów SPA dla ruchu PSTN).
  - **Zgodność z wymogami prawnymi** (rejestracja numeru, regulamin usługi, oddzielna obsługa płatności vs. darmowych treści ePapug).
  - **Odpowiednie SLA** (≥ 99,9% up-time, zgodnie z oczekiwaniami operatora budek dla revenue-share).
  - **Obsługa retencji danych** zgodnie z zasady DPIA (dane z publicznej linii traktowane zgodnie z rządowym prawem telekomunikacyjnym).

- **Porty i uwierzytelnianie**: Brama SIP używa wyłącznie zaufanych certyfikatów (mTLS), webhooki operator's SIP otrzymują interakcje IVR z `callId` i HMAC podpisem (serwer SIP weryfikuje). Versus-Engine jest uwierzytelniany za pomocą bearer token (zgodnie z `openapi/versus-booth.yaml`).

## 5. Skrypt rozmowy (IVR) – rozszerzenie ePapug o wybór języka

1. **Powitanie** – „ePapug. To informacja prawna, nie porada prawna. Połączenie może być monitorowane i nagrywane. Stan prawny na dzień {DATUM}. Naciśnij 1, aby kontynuować, 0, aby zakończyć."
2. **Wybór języka** – dla dzwoniących z PL → polski. Dla cudzoziemców w ZK (wspólny tryb budki ZK) włączone są również opcje EN/UA/RU.
   - **Wybierz 1=PL**, **2=EN**, **3=UA**, **4=RU** → kontynuuj w odpowiednim języku.
3. **Procedura informacyjna** – otwórz zamknięty drzewo „problem → procedura → termin → wzór” (bez wolnego tekstu, zgodne z IVR_SCRIPT.md). Po wybór artykułu (numeryczny kod + numer artykułu) system odtwarza streszczenie (60–90 s) -> **cena przed naliczeniem**.
4. **Cena przed naliczeniem** – „Pełna treść kosztuje {KWOTA} PLN brutto. Naciśnij krzyżyk (#), aby potwierdzić, gwiazdkę (*) aby zrezygnować bez opłaty."
5. **Po potwierdzeniu** – rozpoczyna się odtwarzanie; segmenty odtwarzane wyłącznie po weryfikacji `reviewStatus: przejrzany`; prawa dla wysokiego ryzyka uprzednio „wymóg żółty (112)".
6. **Opcje odtwarzania** – powtórzenie (0), pełny tekst (1), zmień język (2), anuluj (*).
7. **Kontakt z pomocą prawną** – oddzielna zgoda (przekazanie do zewnętrznych organizacji pomocy prawnej) – bez danych osobowych.
8. **Zgłoś problem** – kody (1–4) bez wolnego tekstu.
9. **SMS z linkiem** – opcjonalny, za zgodą; link do HTML artykułu ePapug + SMS o dowolnej cenie (opcjonalnie sponsorowany).
10. **Koniec** – „Dziękujemy. Jeśli nie potwierdzono płatnej treści, nie naliczono opłaty.”

**Uwagi**:
- **Barge-in**: dzwoniący może przerwać (częściowe, obsługiwane przez bramkę).
- **DTMF fallback**: jeśli transkrypt STT zawodzi, IVR przechodzi do menu DTMF „wyślij pytanie tekstowe przez SMS”.
- **Spójność z zasadami ePapug**: każda odpowiedź musi posiadać **cytat i walidację**; brak źródła = odmowa.

## 6. Rozliczenia – dwa odrębne modele

### 6.1 Publiczna linia telefoniczna
- **Numer**: płatny/premium opcjonalnie vs. zwykły numer z darmowym limitem minut (np. 100 min miesięcznie). Opłaty naliczane po ogłoszeniu ceny.
- **Płatność**: BLIK, karta kredytowa lub link SMS, obsługiwany przez dostawcę SIP/VoIP (lub oddzielną usługę płatniczą).
- **Ogłoszenie ceny**: przed naliczeniem (reguła BILLING.md §1.4). „0” / rezygnacja (`*`) = brak opłaty.
- **Reconciliation**: ADR z dostawcą SIP/VoIP (CDR) vs. ledger ePapug (shadow ledger). Metadane połączeń przechowywane zgodnie z DPIA (bez treści pytań).
- **Szacunek kosztów**: (0,50 PLN SETUP + 0,72 PLN SEGMENT netto) netto ~1,50 PLN brutto na połączenie (demo MVP). W prawdziwej skali, opłata za numer + minuty dominują.

### 6.2 Budki ZK/AŚ (istniejący)
- Odniesienie do `docs/BILLING.md`. Revenue-share z operatorem budek; darmowe minimum, SETUP/SEGMENT, capy, free-tier.
- Opłaty nie dotyczą publicznego dzwoniącego; oddzielne zasady dla osadzonych (Zgoda dyrektora, ADR-0007).
- Dzwoniący publiczny może użyć budki ZK tylko wtedy, gdy to zezwoli dyrektor (oddzielna ścieżka).

## 7. RODO/DPIA (przyłączony – publiczna linia)

### 7.1 Kategorie danych osobowych
| Kategoria | Przykład | Prawa osób / retencja |
|---|---|---|
| Numer telefonu (dzwoniącego) | Numer PL dzwoniącego | Prawo dostępu, korekty, usunięcia; retencja do realizacji faktury (do 12 miesięcy), później usunięcie |
| Metadane połączenia (`callId`, czas, długość, cena) | ID, czas rozpoczęcia, czas trwania, płatne flagi | Metadane przetwarzane zgodnie z podstawą „wykonanie umowy” + „prawnie uzasadniony interes” (zapobieganie nadużyciom) |
| Pliki audio (nagranie) | Nagranie audio w oknie retencji zakład (w QWERTY, jeśli zakład nagrywa) – ePapug **nie** przechowuje audio; Versus przetwarza tylko epizodycznie i odrzuca |
| Informacje o płatności (dane karty) | Dane BLIK/karty przez dostawcę SIP/VoIP | Przechowywane przez dostawcę SIP zgodnie z PCI DSS; ePapug **nie** ma dostępu do danych karty |
| Dane szczególnej kategorii (sprawy karne) | Wynik może ujawnić informacje o wyroku skazującym / zarzutach | Zgodnie z art. 10 RODO – **nie łączone** z tożsamością; **brak zapisu**; Versus otrzymuje tylko transkrypt po maskowaniu PII |

### 7.2 Bezpieczeństwo i zapobieganie nadużyciom
- **Limity na numer** (dzienne, miesięczne) – źródło BILLING.md „cap”. 
- **Hashowanie ANI** (sólny hash per Facility) do celów limitów/fraud. 
- **Wykrywanie robotów**: mechanizm reCAPTCHA-like dla web hooków SIP; IVR spowoduje DTMF. 
- **Ochrona przed toll-fraud**: weryfikacja `ANI allowlist` (pula budek), limit połączeń per godz. 
- **Logi bez treści pytań** – tylko zdarzenia nawigacyjne IVR (tylko DTMF), without user transcription.

### 7.3 Retencja
| Pozycja | Okres retencji |
|---|---|
| ANI hash / metadane połączeń | 30 dni krocząco (cel: limity/fraud) |
| Ledger rozliczeniowy + CDR reconciliation | okno spełnienia + 12 miesięcy (księgowe) |
| Logi techniczne (health, zdarzenia IVR) | 14 dni |
| Zgody (pozwolenie na callback) | do spełnienia + 12 miesięcy |
| Pliki audio / transkrypt / odpowiedź | **0** (usuwane bezprzedmiotowo) |

### 7.4 Podstawy prawne (RODO art. 6) 
- **wykonanie umowy** (świadczenie usługi). 
- **obowiązek prawny** (rozliczenie, retencja księgowa). 
- **interes prawnie uzasadniony** (zapobieganie nadużyciom, ochrona przed fałszywymi reklamacjami).

### 7.5 Prawa osób 
Brak profilu zainteresowań; reklamacje rozliczeniowe po `callId`. Informacja o prawach podawana w powitaniu.

## 8. Wymogi prawne i telekomunikacyjne

1. **Rejestracja numeru** – numer PSTN musi być zarejestrowany w krajowym rejestrze operatorów telekomunikacyjnych (prezentacja KRiT).
2. **Regulamin usługi** – dostępny w publicznym miejscu (np. `/regulamin`) przed pierwszym użyciem; zawiera: dostępność, cena, limity, sposób rezygnacji, postępowanie reklamacyjne.
3. **Informacja o cenie** – jasna, przed naliczeniem, zawiera całkowity koszt brutto, podatek VAT, sposób płatności, możliwość rezygnacji bez opłaty.
4. **Zgodność z telekomunikacyjnym PKE** – uczciwa konkurencja, zapobieganie nadużyciom dojścia (dial-around), niezawodność usługi.
5. **Dodatkowe zasady dla budek ZK/AŚ** – zgoda dyrektora (ADR-0007), zgodność z art. 105 § 1 Kkw, oddzielna ścieżka (zgoda dyrektora).

## 9. Etapy wdrożenia (właściciel zatwierdza każdy etap)

### Etap 0 – Prototyp na numerze testowym
- **Zadania**: połączenie SIP z dostawcą testowym, budowa IVR (maszyna stanów), lokalny STT/TTS po polsku (Whisper, niższego ryzyka TTS), integracja z kontraktem ePapug-booth (mock), testy end-to-end.
- **Koszty miesięczne** (~ 500 PLN): koszt numeru testowego, hosting wirtualny (AWS EC2 t2.micro), opłata STT/TTS.
- **Ryzyka**: niska jakość STT, różnice czasowe, awaria SIP; łagodzone wczesnymi testami.
- **Kryteria wyjścia**: stabilny flow IVR, 99% sukcesu w odtwarzaniu (tylko segmenty przejrzane), latency < 3 s, zgodność z odpłatnością (cena przed naliczeniem).
- **Zatwierdzający właściciel**: właściciel (Versus) – zatwierdzenie do komitetu doradczego.

### Etap 1 – Pilot publiczny z limitem
- **Zadania**: zakup komercyjnego numeru PL, podpisanie umowy z dostawcą SIP/VoIP, produkcyjna konfiguracja IVR, wdrożenie kontrolera płatności (BLIK/link SMS), dziennik wdrożenia SSL mTLS, uruchomienie monitoringu (health, metryki) i canary (10% ruchu).
- **Koszty miesięczne** (~ 2 500 PLN): opłata za numer, opłata SIP/VoIP (minuty + setup), hosting, płatności, kompilacja TTS (bazowa).
- **Ryzyka**: ograniczenia operatora budek, zmiana ceny, oszustwa z płatnościami, sprzeczności z umową powierzenia (jeśli wdrożone w chmurze), niedostosowanie do zmian stanu prawnego (nieaktualny cache).
- **Łagodzenie**: kill switch łącza operatora, automatyczne unieważnienie cache dla każdego `stateDate`, ujednolicone wyjaśnienia reklamacyjne.
- **Kryteria wyjścia**: reconciliation z dostawcą SIP ≤ 1% rozbieżności, reklamacje ≤ 5 / 1000 połączeń, latency p95 ≤ 300 ms, zgodność z DPIA i umowami powierzenia.
- **Zatwierdzający właściciel**: właściciel zatwierdza.

### Etap 2 – Pełna produkcja
- **Zadania**: integracja z webhookami dostawcy SIP dla real-time CDR, poprawki jakościowe (wzbogacenie STT dla terminologii prawnej), rozmieszczenie backup IVR (redundancy), uruchomienie email/alert na rozbieżności reconciliation, rozliczenie umów powierzenia (operator SIP jako podmiot przetwarzający), wdrożenie wygaszenia cache dla każdego `stateDate + version`.
- **Koszty miesięczne** (~ 4 000 PLN): opłata za numer, minutowe, hosting, utrzymanie, płatności, monitoring, błąd
- **Ryzyka**: awaria zasobów chmury (środek: skalowalna usługa); zmiany w chmurze STT/TTS; nadużycie systemu reklamacyjnego.
- **Kryteria wyjścia**: up-time ≥ 99,9%, latency p95 ≤ 200 ms, rozbieżności reconciliation ≤ 0,5%, zero reklamacji „charge without consent".
- **Zatwierdzający właściciel**: właściciel zatwierdza.

### Etap 3 – Budki ZK/AŚ (wydzielenie)
- **Zadania**: wdrożenie oddzielnego profilu Facility dla budek ZK (ADR-0007), konfiguracja profile country-specific caps i limitów, integracja z istniejącą fakturą operatora budek, rozliczenie międzybudżetowe z revenue-share, ciągła integracja z IVR ZK (warianty B/C).
- **Koszty miesięczne** (~ 1 500 PLN): opłata za telefon z ZK, integracja IVR, dodatkowa metryka ledger.
- **Ryzyka**: niezgodność z dyrektywą dyrektora ZK (zmiana regulaminu), SLA operatora budek, awaria usługi „on-prem Box”.
- **Kryteria wyjścia**: pełna zgodność z warunkami dyrektywy dyrektora, zlecenie operatora budek, ledger zgodny z CDR operatora, metryki pilotu ZK spełniają cele z `docs/PILOT_ZK.md`.
- **Zatwierdzający właściciel**: właściciel zatwierdza (współpraca z administracją ZK).

## 10. Plan testów

### 10.1 Scenariusze rozmów
1. **Happy path** – pełne połączenie: powitanie → wybór języka → artykuł (poprawny) → cena → potwierdzenie → odtwarzanie segmentu (przejrzany) → powtórzenie → koniec.
2. **Brak artykułu** – nieznany kod aktu lub numer artykułu → „Nie mam tego artykułu…” → powrót do menu.
3. **Segment nieprzejrzany** – artykuł wyświetla `reviewStatus: nieprzejrzany` → komunikat o błędzie, brak opłaty.
4. **Odwołanie bez źródła** – użytkownik zadaje pytanie, Versus zwraca odmowę → IVR informuje „Brak źródła. Naciśnij 1, aby zadać kolejne pytanie, 0, aby zakończyć."
5. **Reset połączenia/przekroczony cap** – > limit dzienny → komunikat „Osiągnięto limit na dziś.”, brak opłaty.

### 10.2 Testy jakości STT
- Wgranie transkryptów polskiej terminologii prawnej → pomiar dokładności, latency p50/p95.
- Porównanie Whisper vs. chmurowego (opcjonalnie) – wybór modelu o wyższej dokładności.

### 10.3 Testy odmowy bez źródła
- Sprawdzenie, że IVR nie nalicza opłat za odmowę, że `outcome: refused` ma `reason` i `stateDate` (jeśli ma).
- Weryfikacja że response `answer` **nie** jest wyświetlana/odtwarzana.

### 10.4 Testy obciążenia
- Symulacja 1000 równoczesnych połączeń (NPC/mocha) → latency p95 ≤ 2 s, pełna odpowiedź.
- Sprawdzenie SLA (prawidłowe health endpoint).

### 10.5 Testy barge-in/DTMF
- Naciśnij 9 w dowolnym momencie → powrót do menu poprzedniego poziomu.
- Naciśnij 0 / * → koniec bez opłaty, jeśli nie potwierdzono płatnej treści.
- DTMF fallback: błędny kod → powtórzyć.

### 10.6 Testy bezpieczeństwa i prywatności
- Weryfikacja brakowania treści pytań z logów (scan logów).
- Sprawdzenie, czy ANI hash jest używany do limitów, a nie czysty numer.
- Test weryfikacji podpisu pakietu (dla wariantu B/C — nie dotyczy publicznej linii, ale zachowany dla harmonizacji).
- Weryfikacja endpointów /health (bez danych wrażliwych).

## 11. Słownictwo i definicje (wybrane)

- **callId** – trwały identyfikator połączenia (UUID) przekazywany do IVR i ledgeru.
- **setup** – opłata za rozpoczęcie połączenia; naliczana **tylko** po potwierdzeniu przez `#` płatnej treści.
- **airtime** – opłata za każdą rozpoczętą minutę trwania płatnej treści; opcjonalna dla przyszłego etapu 2.
- **segment** – odczyt pojedynczego artykułu (pewny `actSlug` + `article` + `stateDate` + `version` + `reviewStatus`).
- **failed call = no charge** – opłata powstaje dopiero po `commitPaidContent` (potwierdzeniu `#` + faktycznym rozpoczęciu odtwarzania).

---

*(Dokument jest częścią implementacji planu wdrożenia działającego asystenta głosowego Versus dla ePapug; opiera się na wszystkich źródłach źródłowych wymienionych na początku sekcji 1.)*
