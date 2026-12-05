# Rynek telefonii więziennej — co wynika z publicznych postępowań

Data: 2026-12-05. To research rynkowy, nie porada prawna i nie oferta dla ZK/AS.

## Po co ten dokument

Kanał ePapug dla ZK/AS nie musi budować własnych budek. W polskich więzieniach działa już infrastruktura samoinkasujących aparatów telefonicznych, a CZSW centralizuje zamówienia telekomunikacyjne. Realny model to **usługa treściowa dostępna przez istniejącą infrastrukturę operatora**, a nie nowy operator telefonii.

## Podstawa prawna

- **KKW art. 105b** — skazany co najmniej raz w tygodniu ma prawo korzystać z samoinkasującego aparatu telefonicznego na własny koszt lub na koszt rozmówcy; dyrektor może udzielić zgody w uzasadnionych wypadkach.
- **KKW art. 105c** — zakaz przekierowań i telekonferencji; rozmowy mogą być monitorowane i rejestrowane.
- **KKW art. 217c** — tymczasowo aresztowany korzysta z samoinkasującego aparatu co najmniej raz w tygodniu, w terminach porządku wewnętrznego.
- **KKW art. 8 § 3** — rozmowy z obrońcą nie podlegają kontroli; to wyjątek, którego nie wolno mieszać z rozmowami rodzinnymi.

## Operatorzy widoczni publicznie

Z publicznych opracowań i materiałów operatorów wynika, że rynek dzielą m.in.:

| Operator | Rola widoczna publicznie |
| --- | --- |
| Dialtech | infrastruktura, aparaty, karty |
| Galena | infrastruktura, aparaty, karty; skarga do KIO na konkurs PGSW |
| Integrated Solutions / Orange | infrastruktura i sieć; umowa WAN z CZSW |
| Telestrada (Whitephone) | infrastruktura, aparaty, karty |
| Pika Polska | aparaty i karty; stawki 0,10–0,15 zł/min |
| Papuga, Telepin, Ahmes, Telegrosik | operatorzy wirtualni / karty |

To nie jest lista pełna ani rekomendacja. Nazwy służą do researchu i testowych adapterów, nie do twierdzenia, że dany podmiot nadal działa w każdej jednostce.

## Ceny i model rozliczeń

- Według danych przywoływanych przez Telepolis (2026): minuta do sieci stacjonarnych **0,10–0,15 zł**, do komórkowych **0,18–0,29 zł** (cenniki podstawowe).
- Pika Polska publicznie podawała **0,10–0,15 zł/min** i naliczanie sekundowe.
- Dominujący model: **karta/prepaid kupowana w kantynie**, doładowanie konta, rozmowa z aparatu; brak karty = brak połączenia.
- Część jednostek testuje **słuchawkę w celi** z automatycznym przerwaniem po czasie; decyzja należy do dyrektora.
- Rozmowy są monitorowane i rejestrowane; wyjątek: obrońca.

## Publiczne postępowania i spory

- **CZSW BIP — zamówienia publiczne**: https://czsw.bip.gov.pl/publiccontracts/
  - „Świadczenie usług telefonii komórkowej oraz dostęp do systemu CKWT (bramki SMS)”, znak 15/26/KS, termin 13.11.2026, 36 miesięcy, opcja +25% abonamentów.
  - „Świadczenie usługi przesyłu danych przez sieć WAN wraz z usługami towarzyszącymi”, znak 4/26/KS.
- **TED 736861-2026**: ogłoszenie o zamówieniu na usługi telefonii komórkowej i bramkę SMS; wymóg wpisu do Rejestru Przedsiębiorców Telekomunikacyjnych i własnej sieci.
- **PGSW / konkurs 2023**: Polska Grupa SW miała zostać podwykonawcą infrastruktury; Galena zaskarżyła konkurs do KIO. KIO nakazała unieważnienie czynności, sprawa trafiła do sądu. Wartość ośmioletniej umowy szacowano na ponad 100 mln zł, a prowizja PGSW na min. 20% sprzedaży doładowań.
- **RPO 2016**: wystąpienie w sprawie Dialtech — skargi na dostępność, ceny, brak połączeń na 800 i na koszt rozmówcy. To dowód, że jakość i cennik są realnym problemem, nie tylko technicznym.

## Wnioski dla ePapug

1. **Nie budować budek.** Wejść jako usługa treściowa przez istniejącego operatora: krótki numer/IVR, rozliczenie per minuta lub per sesja, CDR od operatora.
2. **Rozliczać przez operatora, nie kartą.** Prepaid/operator billing omija PCI DSS i nie wymaga terminala w ZK.
3. **Cena musi być widoczna przed połączeniem.** Benchmark 0,10–0,29 zł/min; ePapug nie powinien być droższy niż zwykła rozmowa bez wyraźnej wartości i zgody.
4. **Obrońca to osobny kanał.** Rozmowy z obrońcą są wyłączone z kontroli; ePapug nie może ich podszywać ani nagrywać.
5. **Monopol i KIO to ryzyko kontraktowe.** Jeden operator centralny może zniknąć lub zmienić warunki; adaptery provider-agnostic i umowy per jednostka są konieczne.
6. **Publiczne postępowania dają dane do wyceny.** CZSW publikuje przedmiot, okres, opcje i wymagania; to lepsza podstawa negocjacji niż zgadywanie.

## Czego ten dokument nie twierdzi

- Nie twierdzi, że którykolwiek operator jest dostępny w danym ZK/AS.
- Nie podaje aktualnych cen jako gwarantowanych; to dane publiczne z podaną datą.
- Nie zastępuje analizy prawnej, DPIA ani umowy z operatorem.
