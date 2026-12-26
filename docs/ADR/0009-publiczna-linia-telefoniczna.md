# ADR-0009: Publiczna linia telefoniczna – kanał informacji prawnej dla każdego dzwoniącego

**Data:** 2026-12-26
**Status:** proposed
**Deciders:** właściciel (decyzja z 2026-12-26), agent, Council
**Powiązane:** [plan wdrożenia](../PHONE_PUBLIC_PLAN.md), [ADR-0007](0007-dostep-telefoniczny-zk.md), [ADR-0008](0008-versus-booth-voice.md), [BILLING.md](../BILLING.md), [PRIVACY_DPIA.md](../PRIVACY_DPIA.md), [THREAT_MODEL_ZK.md](../THREAT_MODEL_ZK.md), [IVR_SCRIPT.md](../IVR_SCRIPT.md), [ZK_TELEPHONY.md](../ZK_TELEPHONY.md), [openapi/versus-booth.yaml](../../openapi/versus-booth.yaml)

## Kontekst

ePapug ma dziś kanał telefonii dla budek ZK/AŚ ([ADR-0007](0007-dostep-telefoniczny-zk.md)): deterministyczny IVR/DTMF, TTS offline z cache, revenue-share z operatorem budek i brak LLM na żywo w budce. Decyzja właściciela z 2026-12-26 wprowadza **drugi, publiczny kanał telefoniczny** dostępny dla każdego dzwoniącego przez zwykłe połączenie telefoniczne w Polsce. Budki ZK/AŚ pozostają bez zmian.

Celem nie jest porada prawna ani kancelaria. Dzwoniący ma usłyszeć informację prawną z cytatem z korpusu ePapug albo odmowę bez opłaty. Nadal obowiązuje zasada „brak źródła = brak odpowiedzi” oraz walidacja cytatu po stronie ePapug ([ADR-0008](0008-versus-booth-voice.md)). Publiczna linia wymaga osobnego modelu prywatności, kosztów, rozliczeń i odpowiedzialności niż kanał budek.

**Ograniczenia:** dokumentacja tylko, nic nie kupiono i nie wdrożono. Ceny i fakty techniczne muszą mieć źródło i datę sprawdzenia; wartości niepotwierdzone oznaczamy jako „nie potwierdzono”. Nie używamy numeru premium ani nie pobieramy opłat przez zwykły numer bez odrębnej analizy prawnej.

## Decyzja

1. **Kanał publiczny jest osobną usługą, ale współdzieli kontrakty i walidację.** `services/ivr-gateway` pozostaje rdzeniem deterministycznej maszyny DTMF; dochodzi warstwa `voice-gateway` dla rozmowy otwartej: STT PL → Versus (`POST /v1/booth/lookup`) → walidacja cytatów ePapug → TTS PL. Stany, konwencje DTMF (`0` powtórz, `9` wstecz, `*` anuluj, `#` zatwierdź) i bramka `reviewStatus: przejrzany` są wspólne. Nowa ścieżka nie omija walidatora i nie modyfikuje SPA ani korpusu.
2. **Rozmowa otwarta zależy od warunków ADR-0008.** Versus może formułować odpowiedź, ale tylko z cytatami walidowanymi przez ePapug. Produkcja z Versus/NVIDIA wymaga płatnego planu i umowy powierzenia (DPA); do tego czasu ścieżka otwarta działa najwyżej jako demo, a kanał podstawowy to deterministyczny IVR/DTMF z offline TTS i cache. Nie ma „LLM ustalającego prawo”.
3. **Zwykły numer geograficzny w Polsce, bez numeru premium.** Dzwoniący płaci tylko standardową taryfę swojego operatora za połączenie. **Pilotaż jest bezpłatny dla dzwoniącego** (`PUBLIC_PAID_ENABLED=false`), finansowany przez właściciela, sponsora lub grant. Tryb płatny (cena przed `#`, kod przedpłaty albo link płatności BLIK/karta/SMS po zgodzie) jest przyszłym rozszerzeniem i wymaga osobnej decyzji, DPA/PCI, analizy prawnej i wdrożenia adaptera. Brak płatności = brak odtwarzania i brak opłaty; rezygnacja `*` = brak opłaty.
4. **Hosting niezależny od domowego serwera.** Etap 0 i pilotaż: Twilio Media Streams + VPS w UE (OVH lub Hetzner), oddzielony od SPA i domowego serwera właściciela. Wariant kosztowy do weryfikacji w Etapie 0: Zadarma (numer PL 14 zł netto/mies., połączenia przychodzące na numery wirtualne 0 zł wg cennika) przez SIP/FreeSWITCH na VPS. AWS/Azure nie są wybierane bez potwierdzonej przewagi kosztowej. Zarządzany agent głosowy (np. Twilio Conversation Relay $0,07/min) jest odrzucony jako podstawa ze względu na koszt i słabszą kontrolę walidacji.
5. **STT/TTS: lokalnie domyślnie, chmura po DPA i benchmarku.** Domyślnie lokalny Whisper (faster-whisper) i Piper z głosami pl_PL na VPS, aby obniżyć koszt i nie wysyłać dźwięku poza UE. Adaptery chmurowe (Deepgram Nova-3/Flux do STT, Google Cloud TTS lub ElevenLabs do TTS; Deepgram Aura nie obsługuje polskiego) są opcjonalnym fallbackiem po DPA, pomiarze jakości terminologii prawnej i opóźnienia. LLM wybiera Versus ze swoich kluczy: najtańszy model przechodzący testy walidacji i odmowy, z cache promptu, limitem odpowiedzi i budżetem. Szczegóły i wyliczenia: [PHONE_PUBLIC_PLAN.md](../PHONE_PUBLIC_PLAN.md) §5–§6.
6. **Prywatność:** ePapug nie nagrywa rozmów; dźwięk i transkrypt są przetwarzane w pamięci i odrzucane po odpowiedzi. Logi zawierają tylko metadane (`callId`, czas, stan, `outcome`/`reason`, liczba cytatów), bez treści pytań i odpowiedzi. ANI jest przechowywany wyłącznie jako hash z solą przez 30 dni do limitów/fraud. Rozszerzona DPIA dla publicznych dzwoniących i DPA z operatorem, Versus i dostawcami chmury są warunkiem produkcji. Szczegóły: [PHONE_PUBLIC_PLAN.md](../PHONE_PUBLIC_PLAN.md) §7 i [PRIVACY_DPIA.md](../PRIVACY_DPIA.md).
7. **Rozliczenia:** publiczna linia dostaje osobny `Facility`/rate card i shadow ledger (po stronie `services/billing` w przyszłej implementacji), z idempotencją i dzienną reconciliation CDR ↔ ledger. Nie zmienia modelu revenue-share ani taryfy demo budek ZK/AŚ z [BILLING.md](../BILLING.md). Taryfa demo 1,50 zł brutto nie jest ceną publicznej linii.
8. **Języki:** MVP publicznej linii to polski. EN/UA/RU są wyłączone do przeglądu prawnego i tłumaczenia; budka ZK zachowuje swoją ścieżkę bez zmian. Komunikaty systemowe są oddzielone od treści prawnej i wersjonowane.
9. **Prawo i bezpieczeństwo:** ePapug nie jest operatorem telekomunikacyjnym; numer zapewnia dostawca wpisany do rejestru. Przed produkcją: rozszerzona DPIA zatwierdzona przez IOD, umowy DPA, regulamin i polityka prywatności, weryfikacja obowiązków telekomunikacyjnych i konsumenckich (luka L3 z ZK_TELEPHONY.md), informacja o AI (AI Act art. 50), brak numeru premium. Threat model z [THREAT_MODEL_ZK.md](../THREAT_MODEL_ZK.md) stosuje się do nowego kanału: mowa i transkrypt są nieufne, walidacja cytatu i limitów działa na granicy akcji, fail-closed.

## Alternatywy rozważone

- **Wbudowanie publicznej linii w SPA** – odrzucone: SPA nie ma backendu; SIP/WebSocket, STT/TTS, billing, CDR i walidacja wymagają osobnej usługi. Mieszanie zwiększa powierzchnię ataku.
- **Numer premium / płatność z rachunku telefonicznego** – odrzucone jako domyślne: regulowany reżim, obowiązki informacyjne, ryzyko konsumenckie i reputacyjne (R-PREMIUM/R-CAPTIVE w BILLING.md). Zwykły numer nie pozwala naliczyć opłaty za treść bez osobnego adaptera płatności.
- **Pobieranie opłaty od dzwoniącego na zwykłym numerze przez BLIK/kartę w trakcie rozmowy** – odrzucone w pilocie: brak takiego mechanizmu w PSTN; wymaga oddzielnego dostawcy płatności, zgód, DPA/PCI i analizy prawnej. W pilocie treści są bezpłatne.
- **Jeden dostawca „all-in-one” (zarządzany agent głosowy)** – odrzucony jako podstawa: wyższy koszt za minutę i mniejsza kontrola nad walidacją cytatów oraz zakazem zapisu; może być tylko prototypem porównawczym.
- **AWS/Azure jako domyślna chmura** – odrzucone bez uzasadnienia kosztowego; VPS w UE jest tańszy i prostszy dla jednej małej usługi. Wybór wymagałby osobnej wyceny.
- **Domowy serwer właściciela jako produkcja** – odrzucony: brak SLA, zależność od internetu/prądu, ryzyko ekspozycji sieci domowej; dopuszczalny tylko do lokalnych testów.
- **Tylko deterministyczny DTMF bez rozmowy otwartej** – rozważany jako najtańszy i najbardziej przewidywalny wariant (sprzeciw Skeptica w Council); pozostaje zawsze dostępnym fallbackiem, a rozmowa otwarta jest opcjonalna, limitowana i zależna od DPA.

## Wpływ zmiany (change-impact, przed zmianą)

- **Kod (przyszła implementacja, nie w tej sesji):** nowy adapter głosowy i rozszerzenie `services/ivr-gateway` o stany publiczne; nowy `Facility`/rate card public line w `services/billing`; adaptery STT/TTS i dostawcy telefonii za interfejsem; brak zmian w `src/`, `public/corpus`, wzorach i procedurach.
- **Dane:** nowe metadane public line i hash ANI (30 dni); brak zapisu audio/transkryptu/odpowiedzi; brak danych kart w pilocie; brak zmian w danych ZK/AŚ.
- **Interfejsy:** `openapi/versus-booth.yaml` pozostaje źródłem prawdy i nie jest zmieniany bez Versus; `openapi/ivr.yaml` wzorem dla nowych zdarzeń; nowy kontrakt dostawcy telefonii/STT/TTS wymaga wersjonowania i testów kontraktowych.
- **Testy:** scenariusze z §10 planu, walidacja cytatów, brak opłaty przy błędzie, blokada prompt injection, logi bez treści, limity, benchmark STT/TTS, test obciążeniowy na realnym VPS, test rollbacku/kill switcha.
- **Dokumentacja:** ten ADR, [PHONE_PUBLIC_PLAN.md](../PHONE_PUBLIC_PLAN.md), wpis w [ADR/README.md](README.md); bez zmian w dokumentach ZK/AŚ poza odwołaniem.
- **Rollback:** wyłączenie flagi publicznej linii i `kill switch` numeru/ścieżki głosowej przywraca sam IVR/DTMF lub wyłącza kanał bez wpływu na SPA i budki ZK/AŚ. Brak migracji danych w tej sesji.
- **Niezweryfikowane (`[N]`):** warunki DPA i region przetwarzania Twilio/Vonage/Telnyx/Zadarma, stawki inbound i streaming dla Vonage/Telnyx, publiczny cennik SIP trunk Orange/Play/Plus, techniczna realizacja Zadarma inbound→SIP/FreeSWITCH, ceny STT/TTS/LLM poza listowymi, wymogi rejestracyjne numeru, dokładne okresy retencji do zatwierdzenia przez IOD, luki L1–L4.

## Konsekwencje

- **Plusy:** każdy dzwoniący może uzyskać informację prawną z cytatem; kanał jest oddzielony od SPA i budek ZK/AŚ; deterministyczny DTMF i offline TTS zapewniają tanią i dostępną ścieżkę; lokalne STT/TTS i VPS UE ograniczają koszt i transfer danych; wycena jest oparta na źródłach z datą albo oznaczona „nie potwierdzono”.
- **Minusy i ryzyka:** koszt zmienny otwartej rozmowy (STT/TTS/LLM) rośnie z liczbą połączeń; brak limitów może zostać wykorzystany (mitigacja: capy, hash ANI, budżet, kill switch); jakość polskiego STT/TTS na terminologii prawnej jest niezmierzona (`[N]`) i wymaga benchmarku; produkcja zależy od DPA, zatwierdzenia DPIA i przeglądu prawnego; pojedynczy VPS nie daje pełnego SLA 99,9% bez redundancji.
- **Warunek produkcji:** DPA, rozszerzona DPIA zatwierdzona przez IOD, przegląd prawny (telekom/konsument/AI Act), potwierdzone stawki i numer, testy bezpieczeństwa oraz decyzja właściciela po Etapie 0/1.

## Otwarte pytania do właściciela

1. Budżet miesięczny pilotażu i limit rozmów (wartość do ustalenia; bez tego nie uruchamiać otwartej ścieżki).
2. Czy pilotaż ma być w 100% bezpłatny dla dzwoniącego (rekomendacja), czy od razu planowany jest tryb płatny?
3. Który dostawca numeru przechodzi do Etapu 0: Twilio Media Streams (rekomendacja) czy najpierw test Zadarma SIP?
4. Kto po stronie Versus odpowiada za wybór modelu LLM, DPA z dostawcą i klucze (ePapug nie przechowuje kluczy)?
5. Kto zatwierdza rozszerzoną DPIA i retencję (IOD) oraz kto prowadzi przegląd prawny L3?
