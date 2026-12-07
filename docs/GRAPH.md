# Graf powiązań ePapug

> Plik generowany przez `npm run graph`. Nie edytuj ręcznie. Stan korpusu: 2026-12-07. Hash grafu: `sha256:86e91dc60acd6628d2d1d3389dff40948c6fe5c9dbd5693395856410998edccd`.
>
> **Informacja, nie porada prawna.** Graf jest niepełny i nieprzejrzany przez prawnika. Brak krawędzi nie oznacza braku związku. Typ relacji pochodzi z frazy w tym samym zdaniu; zakresu tej frazy parser nie analizuje. Decyzje: [ADR-0005](ADR/0005-graf-powiazan.md). Dane: [GRAPH.json](GRAPH.json). Diagram: [graph/hierarchy.html](graph/hierarchy.html). Analiza graphify: [graphify/GRAPH_REPORT.md](graphify/GRAPH_REPORT.md).

## Liczby

Razem: 2605 węzłów, 7449 krawędzi.

| Węzły | Liczba |
| --- | --- |
| akt_zmieniajacy | 1499 |
| wzor | 577 |
| akt_zewnetrzny | 386 |
| procedura | 67 |
| zrodlo | 42 |
| akt | 34 |

| Typ krawędzi | Liczba |
| --- | --- |
| odeslanie | 2582 |
| nowelizacja | 2443 |
| podstawa_wzoru | 1596 |
| podstawa_procedury | 332 |
| odpowiednie | 179 |
| posilkowe | 112 |
| zrodlo_dotyczy | 92 |
| wylaczenie | 73 |
| nadrzednosc | 33 |
| w_zwiazku | 4 |
| zrodla_prawa | 2 |
| pierwszenstwo_umowy_przed_ustawa | 1 |

| Pochodzenie | Liczba |
| --- | --- |
| przepis | 2950 |
| metadane | 2443 |
| wzor | 1596 |
| procedura | 332 |
| rejestr_zrodel | 92 |
| konstytucja | 36 |

## Hierarchia (cytaty z Konstytucji)

| Relacja | Podstawa | Cytat |
| --- | --- | --- |
| zrodla_prawa | Konstytucja art. 87 | Źródłami powszechnie obowiązującego prawa Rzeczypospo- litej Polskiej są: Konstytucja, ustawy, ratyfikowane umowy między­ narodowe oraz rozporządzenia. |
| nadrzednosc | Konstytucja art. 8 | Konstytucja jest najwyższym prawem Rzeczypospolitej Pol- skiej. |
| pierwszenstwo_umowy_przed_ustawa | Konstytucja art. 91 | Umowa międzynarodowa ratyfikowana za uprzednią zgodą wyrażoną w ustawie ma pierwszeństwo przed ustawą, jeżeli usta- wy tej nie da się pogodzić z umową. |

Nadrzędność z art. 8 nie oznacza, że ktokolwiek zbadał zgodność ustaw z Konstytucją. Pierwszeństwo kodeksu przed inną ustawą: **nieustalona — wymaga prawnika** (parser nie ma przepisu do zacytowania).

## Pary materialne ↔ procesowe

Liczby to odesłania z tekstu. Samej kwalifikacji pary żaden przepis tu nie cytuje.

| Para | Charakter (opis redakcyjny) | 1 → 2 | 2 → 1 | Frazy (przykłady) | Kwalifikacja pary |
| --- | --- | --- | --- | --- | --- |
| Kodeks cywilny / Kodeks postępowania cywilnego | materialny ↔ procesowy | 2 | 20 | — | nieustalona — wymaga prawnika |
| Kodeks karny / Kodeks postępowania karnego | materialny ↔ procesowy | 0 | 68 | wylaczenie: art. 343; odpowiednie: art. 611 c | nieustalona — wymaga prawnika |
| Kodeks karny / Kodeks karny wykonawczy | materialny ↔ wykonawczy | 1 | 83 | odpowiednie: art. 186; odpowiednie: art. 239 | nieustalona — wymaga prawnika |
| Kodeks postępowania karnego / Kodeks karny wykonawczy | procesowy ↔ wykonawczy | 4 | 19 | odpowiednie: art. 232 b; odpowiednie: art. 187 a; posilkowe: art. 195 c | nieustalona — wymaga prawnika |
| Kodeks wykroczeń / Kodeks postępowania w sprawach o wykroczenia | materialny ↔ procesowy | 0 | 17 | — | nieustalona — wymaga prawnika |
| Kodeks postępowania administracyjnego / Prawo o postępowaniu przed sądami administracyjnymi | postępowanie administracyjne ↔ sądowoadministracyjne | 0 | 15 | odpowiednie: art. 3; odpowiednie: art. 64 f | nieustalona — wymaga prawnika |
| Ordynacja podatkowa / Prawo o postępowaniu przed sądami administracyjnymi | postępowanie podatkowe ↔ sądowoadministracyjne | 3 | 3 | wylaczenie: art. 20 zr; wylaczenie: art. 20 zz | nieustalona — wymaga prawnika |

## Najczęstsze odesłania między dokumentami (z tekstu przepisów)

| Z | Do | Krawędzie |
| --- | --- | --- |
| Kodeks karny wykonawczy | Kodeks karny | 83 |
| Kodeks postępowania karnego | Kodeks karny | 68 |
| Ustawa o ochronie danych osobowych | RODO — rozporządzenie 2016/679 (EUR-Lex) | 68 |
| Kodeks postępowania w sprawach o wykroczenia | Kodeks postępowania karnego | 67 |
| Ordynacja podatkowa | Ustawa z dnia 11 marca 2004 r. opodatkuod towarów i usług | 45 |
| Ordynacja podatkowa | Ustawa z dnia 15 lutego 1992 r. o podatku dochodowym odosób prawnych | 43 |
| Ordynacja podatkowa | Ustawa z dnia 26 lipca 1991 r. o podatkudochodowymodosóbfizycznych | 36 |
| Kodeks karny skarbowy | Kodeks postępowania karnego | 35 |
| Kodeks spółek handlowych | Ustawa z dnia 29 lipca 2005 r. o obrocie instrumentami finansowymi | 26 |
| Prawo o ruchu drogowym | Ustawa z dnia 5 stycznia 2011 r. o kierującychpojazdami | 24 |
| Prawo o ruchu drogowym | Ustawa z dnia 14 kwietnia 2023 r. o systemach homologacji pojazdów | 22 |
| Ustawa o systemie ubezpieczeń społecznych | Prawo przedsiębiorców | 22 |
| Ustawa o systemie ubezpieczeń społecznych | Ustawa z dnia 17 grudnia 1998 r. o emeryturach i rentach z Funduszu Ubezpieczeń Społecznych | 22 |
| Kodeks postępowania cywilnego | Kodeks cywilny | 20 |
| Kodeks karny wykonawczy | Kodeks postępowania karnego | 19 |
| Kodeks postępowania w sprawach o wykroczenia | Kodeks wykroczeń | 17 |
| Kodeks postępowania karnego | Kodeks karny skarbowy | 16 |
| Kodeks wyborczy | Ustawa z dnia 17 lutego 2005 r. o informatyzacji działalności podmiotów realizujących zadania publiczne | 15 |
| Prawo o postępowaniu przed sądami administracyjnymi | Kodeks postępowania administracyjnego | 15 |
| Ustawa o ochronie danych osobowych | Kodeks postępowania administracyjnego | 15 |
| Kodeks karny skarbowy | Kodeks karny | 14 |
| Kodeks postępowania administracyjnego | RODO — rozporządzenie 2016/679 (EUR-Lex) | 14 |
| Ordynacja podatkowa | Ustawa z dnia 16 października 2019 r. o rozstrzyganiusporówdotyczącychpodwójnego opodatkowania | 14 |
| Kodeks postępowania cywilnego | Ustawa z dnia 9 czerwca 2011 r. o wspieraniu rodzinyi systemiepieczyzastępczej | 13 |
| Kodeks wyborczy | Konstytucja RP | 12 |

## Stosowanie posiłkowe między aktami (lex generalis w zakresie zdania)

| Przepis | Cel | Cytat |
| --- | --- | --- |
| Ustawa o pomocy osobom uprawnionym do alimentów art. 25 | Kodeks postępowania administracyjnego | W sprawach nieuregulowanych stosuje się odpowiednio przepisy ustawy z dnia 14 czerwca 1960 r. – Kodeks postępowania administracyjnego. |
| Kodeks karny wykonawczy art. 192 | Kodeks cywilny | W zakresie nieuregulowanym w niniejszej ustawie do odpowiedzialności, o której mowa w § 1, stosuje się prze- pisy Kodeksu cywilnego. |
| Kodeks karny wykonawczy art. 195 c | Kodeks postępowania cywilnego | Do zarządu przymusowego stosuje się odpowiednio przepisy Kodeksu postępowania cywilnego o zarządzie przymusowym w zakresie nieuregulowanym przepisami ustawy – Kodeks postępowania karnego. |
| Kodeks karny wykonawczy art. 195 c | Kodeks postępowania karnego | Do zarządu przymusowego stosuje się odpowiednio przepisy Kodeksu postępowania cywilnego o zarządzie przymusowym w zakresie nieuregulowanym przepisami ustawy – Kodeks postępowania karnego. |
| Kodeks karny wykonawczy art. 1 | Kodeks postępowania karnego | W postępowaniu wykonawczym w kwestiach nieuregulowanych w niniejszym kodeksie stosuje się odpowiednio przepisy Kodeksu postępowania karnego. |
| Kodeks wyborczy art. 141 | Ustawa z dnia 27 czerwca 1997 r. o partiach politycznych | Do finansowania komitetów wyborczych partii politycznych w sprawach nieuregulowanych w kodeksie stosuje się przepisy ustawy z dnia 27 czerwca 1997 r. o partiach politycznych. |
| Kodeks wyborczy art. 420 | Prawo o postępowaniu przed sądami administracyjnymi | W zakresie nieuregulowanym w kodeksie do postępowania przed Naczelnym Sądem Administracyjnym stosuje się odpowiednio przepisy ustawy z dnia 30 sierpnia 2002 r. – Prawo o postępowaniu przed sądami administracyjnymi (Dz. U. z 2026 r. poz. 143 i 846) dotyczące spraw ze skarg, o których mowa w art. 3 § 2 pkt 1 tej ustawy, z wyłączeniem |
| Kodeks wyborczy art. 53 e | Ustawa z dnia 23 listopada 2012 r. Prawo pocztowe | Do przesyłki pakietu wyborczego w zakresie nieuregulowanym stosuje się przepisy ustawy z dnia 23 listopada 2012 r. – Prawo pocztowe dotyczące przesyłki poleconej. |
| Kodeks postępowania karnego art. 558 | Kodeks postępowania cywilnego | W sprawach o odszkodowanie za niesłuszne skazanie, tymczasowe aresztowanie lub zatrzymanie przepisy Kodeksu postępowania cywilnego stosuje się tylko w kwestiach nieuregulowanych w niniejszym kodeksie. |
| Kodeks pracy art. 300 | Kodeks cywilny | W sprawach nieunormowanych przepisami prawa pracy do stosunku pracy stosuje się odpowiednio przepisy Kodeksu cywilnego, jeżeli nie są one sprzeczne z zasadami prawa pracy. |
| Kodeks pracy art. 90 | Kodeks postępowania cywilnego | W sprawach nieunormowanych w art. 87 i 88 stosuje się odpowiednio przepisy Kodeksu postępowania cywil- nego i przepisy o egzekucji administracyjnej świadczeń pieniężnych. |
| Kodeks spółek handlowych art. 2 | Kodeks cywilny | W sprawach określonych w art. 1 § 1 nieuregulowanych w ustawie stosuje się przepisy Kodeksu cywilnego. |
| Ordynacja podatkowa art. 119 k | Ustawa z dnia 16 listopada 2016 r. oKrajowej Administracji Skarbowej | W sprawach nieuregulowanych w niniejszym rozdziale stosuje się przepisy działu IV oraz przepisy art. 45, art. 46, art. 49, art. 49b i art. 51 ustawy z dnia 16 listopada 2016 r. o Krajowej Administracji Skarbowej. |
| Ordynacja podatkowa art. 119 zf | Ustawa z dnia 16 listopada 2016 r. oKrajowej Administracji Skarbowej | nieuregulowanych w niniejszym rozdziale stosuje się odpowiednio przepisy art. 14b § 4, art. 14i § 2, art. 14r § 2 i 3, art. 119gc, art. 119h § 3, art. 119i, art. 119m § 1, art. 119s § 2, art. 119u i art. 119x § 5 oraz działu IV, z wyłączeniem art. 133, a także przepisy art. 45, art. 46, art. 49 i art. 51 ustawy z dnia 16 listopada 2016 r. o Krajowej Admini- stracji Skarbowej. |
| Ordynacja podatkowa art. 119 zz | Kodeks postępowania administracyjnego | W zakresie nieuregulowanym w niniejszym rozdziale do nakładania kary pieniężnej stosuje się przepisy działu IVA Kodeksu postępowania administracyjnego. |
| Ordynacja podatkowa art. 119 zz | Ustawa z dnia 16 listopada 2016 r. oKrajowej Administracji Skarbowej | nieuregulowanym w niniejszym dziale stosuje się odpowiednio przepisy art. 14d § 2, art. 14i § 2, art. 119x § 2, 4 i 5, art. 119y § 3, art. 120, art. 125, art. 126, art. 129, art. 130, art. 132, art. 135, art. 140, art. 143, art. 165 § 3i 3b,art. 165a,art. 168,art. 169 § 1–2i 4,art. 170,art. 187 § 3,art. 189 § 3,art. 197 § 1i 3,art. 208,art. 210 § 1, 4 i 5, art. 213–215 oraz przepisy działu IV rozdziałów 3a, 5, 6, 7, 9, 10, 14, 16, 23, a także przepisy art. 45, art. 46, art. 47a, art. 49, art. 49b i art. 51 ustawy z dnia 16 listopada 2016 r. o Krajowej Administracji Skarbowej. |
| Ordynacja podatkowa art. 138 o | Kodeks cywilny | W zakresie nieuregulowanym w niniejszym rozdziale stosuje się przepisy Kodeksu cywilnego oraz Kodeksu postępowania cywilnego. |
| Ordynacja podatkowa art. 138 o | Kodeks postępowania cywilnego | W zakresie nieuregulowanym w niniejszym rozdziale stosuje się przepisy Kodeksu cywilnego oraz Kodeksu postępowania cywilnego. |
| Ordynacja podatkowa art. 20 zt | Ustawa z dnia 11 marca 2004 r. opodatkuod towarów i usług | 4) opis i klasyfikację towaru lub usługi oraz właściwą stawkę podatku, przy czym w zakresie nieuregulowanym w niniej- szym dziale stosuje się odpowiednio przepisy art. 42b ust. 2 pkt 1–3, ust. 4, 5 i 7 oraz art. 42e ust. 1–3, ust. 4 zdanie pierwsze, ust. 6 i 7 ustawy z dnia 11 marca 2004 r. o podatku od towarów i usług; |
| Ordynacja podatkowa art. 20 zt | Ustawa z dnia 6 grudnia 2008 r. o podatku akcyzowym | samochodu osobowego – w układzie odpowiadającym Nomenklaturze Scalonej (CN), przy czym w zakresie nieuregulowanym w niniejszym dziale stosuje się odpowiednio przepisy art. 7e ust. 2 i 3 oraz art. 7f ust. 1–3, ust. 4 zdanie pierwsze, ust. 6 i 7 ustawy z dnia 6 grudnia 2008 r. o podatku akcyzowym; |
| Ordynacja podatkowa art. 20 zt | Ustawa z dnia 16 października 2019 r. o rozstrzyganiusporówdotyczącychpodwójnego opodatkowania | ocenę,żecenatransferowatransakcjikontrolowanejjestustalonanawarunkach,któreustaliłybymiędzy sobąpodmioty niepowiązane, przy czym w zakresie nieuregulowanym w niniejszym dziale stosuje się odpowiednio przepisy art. 83–86, art. 90, art. 92, art. 103, art. 104, art. 106 i art. 107 ustawy z dnia 16 października 2019 r. o rozstrzyganiu sporów dotyczących podwójnego opodatkowania oraz zawieraniu uprzednich porozumień cenowych; |
| Ordynacja podatkowa art. 86 m | Kodeks postępowania administracyjnego | W zakresie nieuregulowanym w niniejszym rozdziale do nakładania kary pieniężnej stosuje się przepisy działu IVA Kodeksu postępowania administracyjnego. |
| Ustawa o wspieraniu rodziny i systemie pieczy zastępczej art. 197 g | Kodeks postępowania administracyjnego | W sprawach nieuregulowanych w niniejszym dziale stosuje się przepisy ustawy z dnia 14 czerwca 1960 r. – Kodeks postępowania administracyjnego. |
| Ustawa o wspieraniu rodziny i systemie pieczy zastępczej art. 54 | Kodeks cywilny | W zakresie nieuregulowanym ustawą do umowy mają zastosowanie przepisy ustawy z dnia 23 kwietnia 1964 r. – Kodeks cywilny dotyczące umowy zlecenia. |
| Ustawa o wspieraniu rodziny i systemie pieczy zastępczej art. 75 | Kodeks cywilny | W zakresie nieuregulowanym ustawą do umowy mają zastosowanie przepisy ustawy z dnia 23 kwietnia 1964 r. – Kodeks cywilny dotyczące umowy zlecenia. |
| Ustawa o pomocy państwa w wychowywaniu dzieci art. 28 | Kodeks postępowania administracyjnego | W sprawach nieuregulowanych w niniejszej ustawie stosuje się przepisy ustawy z dnia 14 czerwca 1960 r. – Kodeks postępowania administracyjnego (Dz. U. z 2025 r. poz. 1691), z zastrzeżeniem ust. 2 oraz z zastrzeżeniem, żeorga- nem wyższego stopnia w stosunku do Zakładu |
| Prawo o postępowaniu przed sądami administracyjnymi art. 300 | Kodeks postępowania cywilnego | sprawach nieuregulowanych w ustawie do postępowania w zakresie obrotu zagranicznego stosuje się od- powiednio przepisy o ustroju sądów powszechnych oraz przepisy Kodeksu postępowania cywilnego dotyczące między- narodowego postępowania cywilnego. |
| Prawo lotnicze art. 103 d | Kodeks pracy | W sprawachdotyczącychczasupracyczłonkówzałógstatków powietrznych,nieuregulowanychwprzepisach art. 102a–103ca, stosuje się przepisy Kodeksu pracy. |
| Prawo lotnicze art. 184 | Prawo przedsiębiorców | W sprawach lotniczej działalności gospodarczej nieuregulowanych w ustawie stosuje się przepisy ustawy z dnia 6 marca 2018 r. – Prawo przedsiębiorców. |
| Prawo lotnicze art. 205 a | Ustawa z dnia 23 września 2016 r. o pozasądowym rozwiązywaniu sporów konsumenckich | W zakresie nieuregulowanym w ustawie stosuje się przepisy ustawy z dnia 23 września 2016 r. o pozasądowym rozwiązywaniu sporów konsumenckich, z tym że spór może być prowadzony pomiędzy przedsiębiorcami. |
| Prawo lotnicze art. 26 m | Ordynacja podatkowa | W zakresie nieuregulowanym w ustawie do opłat lotniczych i wpłaty lotniczej, stosuje się odpowiednio przepisy ustawy z dnia 29 sierpnia 1997 r. – Ordynacja podatkowa (Dz. U. z 2026 r. poz. 622, z późn. zm.24) ). |
| Prawo o ruchu drogowym art. 65 i | Kodeks postępowania administracyjnego | W sprawach nieuregulowanych w art. 65–65h stosuje się przepisy Kodeksu postępowania administracyjnego. |
| Prawo przedsiębiorców art. 59 | Kodeks postępowania administracyjnego | Do postępowań, o których mowa w ust. 6, 7 i 9, w zakresie nieuregulowanym stosuje się przepisy Kodeksu postępo- wania administracyjnego. |
| Ustawa o rehabilitacji zawodowej i społecznej oraz zatrudnianiu osób niepełnosprawnych art. 45 | Kodeks postępowania administracyjnego | Przy rozpatrywaniu i rozstrzyganiu spraw przez Fundusz, w zakresie nieuregulowanym w odrębnych przepisach, stosuje się przepisy Kodeksu postępowania administracyjnego. |
| Ustawa o rehabilitacji zawodowej i społecznej oraz zatrudnianiu osób niepełnosprawnych art. 66 | Kodeks cywilny | W sprawach nieunormowanych przepisami ustawy stosuje się Kodeks postępowania administracyjnego, Kodeks cywilny oraz Kodeks pracy. |
| Ustawa o rehabilitacji zawodowej i społecznej oraz zatrudnianiu osób niepełnosprawnych art. 66 | Kodeks postępowania administracyjnego | W sprawach nieunormowanych przepisami ustawy stosuje się Kodeks postępowania administracyjnego, Kodeks cywilny oraz Kodeks pracy. |
| Ustawa o rehabilitacji zawodowej i społecznej oraz zatrudnianiu osób niepełnosprawnych art. 66 | Kodeks pracy | W sprawach nieunormowanych przepisami ustawy stosuje się Kodeks postępowania administracyjnego, Kodeks cywilny oraz Kodeks pracy. |
| Ustawa o świadczeniach rodzinnych art. 32 | Kodeks postępowania administracyjnego | W sprawach nieuregulowanych w niniejszej ustawie stosuje się przepisy ustawy z dnia 14 czerwca 1960 r. – Kodeks postępowania administracyjnego (Dz. U. z 2025 r. poz. 1691), z zastrzeżeniem ust. 3. |
| Ustawa o świadczeniu wspierającym art. 30 | Kodeks postępowania administracyjnego | 1.W sprawachnieuregulowanychw niniejszejustawiestosuje sięprzepisyustawyz dnia14 czerwca1960 r. – Kodeks postępowania administracyjnego (Dz. U. z 2025 r. poz. 1691), przy czym: 1) jeżeli przepisyustawy z dnia14 czerwca1960 r.–Kodeks postępowania administracyjnegoprzewidują |
| Ustawa o świadczeniu wspierającym art. 30 | Kodeks postępowania administracyjnego | sprawachnieuregulowanychw niniejszejustawiestosuje sięprzepisyustawyz dnia14 czerwca1960 r. – Kodeks postępowania administracyjnego (Dz. U. z 2025 r. poz. 1691), przy czym: 1) jeżeli przepisyustawy z dnia14 czerwca1960 r.–Kodeks postępowania administracyjnegoprzewidują wydanieposta- nowieniakończącegopostępowaniew sprawie,ZakładUbezpieczeń Społecznychw tych przypadkachwydajedecyzję; |
| Ustawa o ochronie danych osobowych art. 100 | Kodeks postępowania cywilnego | przepisów o ochronie danych osobowych, o których mowa w art. 79 i art. 82 rozporządzenia 2016/679, w zakresie nieuregulowanym niniejszą ustawą stosuje się przepisy ustawy z dnia 17 listopada 1964 r. – Kodeks postępowania cywilnego. |
| Ustawa o ochronie danych osobowych art. 15 | RODO — rozporządzenie 2016/679 (EUR-Lex) | W sprawach dokonywania certyfikacji przez podmiot certyfikujący nieuregulowanych w rozporządzeniu 2016/679 i ustawie stosuje się postanowienia umowy cywilnoprawnej zawartej między podmiotem certyfikującym a podmiotem ubiegającym |
| Ustawa o ochronie danych osobowych art. 4 | RODO — rozporządzenie 2016/679 (EUR-Lex) | W zakresie nieuregulowanym w art. 14 ust. 5 rozporządzenia 2016/679 administrator wykonujący zadanie publiczne nie przekazuje informacji, o których mowa w art. 14 ust. 1, 2 i 4 rozporządzenia |
| Ustawa o ochronie danych osobowych art. 7 | Kodeks postępowania administracyjnego | nieuregulowanych w ustawie do postępowań administracyjnych przed Prezesem Urzędu Ochrony Danych Osobowych, zwanym dalej „Prezesem Urzędu”, o których mowa w rozdziałach 4–7 i 11, stosuje się ustawę z dnia 14 czerwca 1960 r. – Kodeks postępowania administracyjnego. |
| Ustawa o ochronie danych osobowych art. 92 | Kodeks cywilny | nieuregulowanym rozporządzeniem 2016/679, do roszczeń z tytułu naruszenia przepisów o ochronie danych osobowych, o których mowa w art. 79 i art. 82 tego rozporządzenia, stosuje się przepisy ustawy z dnia 23 kwietnia 1964 r. – Kodeks cywilny. |
| Ustawa o ochronie danych osobowych art. 92 | RODO — rozporządzenie 2016/679 (EUR-Lex) | W zakresie nieuregulowanym rozporządzeniem 2016/679, do roszczeń z tytułu naruszenia przepisów o ochronie danych osobowych, o których mowa w art. 79 i art. 82 tego rozporządzenia, |

Typy `odpowiednie`, `wylaczenie`, `w_zwiazku` i ich cytaty: [GRAPH.json](GRAPH.json).

## Klauzule posiłkowe bez nazwanego aktu

Krawędź akt → ten sam akt z flagą `cel_niewskazany`. Zwykle chodzi o przepisy tego samego aktu (art. 750 KC: o zleceniu; art. 239 Ordynacji: o odwołaniach), ale bywa inaczej (art. 89 KPK: postępowanie cywilne). Celu nie ustalamy automatycznie.

| Przepis | Cytat (skrócony) |
| --- | --- |
| Kodeks cywilny art. 612 | W przedmiotach nieuregulowanych przepisami niniejszego tytułu, do praw i obowiązków dostawcy i od- biorcy stosuje się odpowiednio przepisy o sprzedaży. |
| Kodeks cywilny art. 724 | Do nieuregulowanych innymi przepisami umów, na mocy których osobie fizycznej zostaje przekazana suma pieniężna z obowiązkiem jej zwrotu, niezwiązanych bezpośrednio z działalnością gospodarczą lub zawo |
| Kodeks cywilny art. 724 | Przepisy art. 720[1] –720[5] stosuje się odpowiednio także do nieuregulowanych innymi przepisami umów przenie- sienia na osobę fizyczną za wynagrodzeniem wierzytelności lub innych praw majątkowych, kt |
| Kodeks cywilny art. 750 | Do umów o świadczenie usług, które nie są uregulowane innymi przepisami, stosuje się odpowiednio prze- pisy o zleceniu. |
| Kodeks cywilny art. 981 | W sprawach nieuregulowanych w niniejszym rozdziale oraz w przepisach szczególnych do zapisu windy- kacyjnego stosuje się odpowiednio przepisy o zapisie zwykłym. |
| Kodeks karny wykonawczy art. 121 | W stosunku do skazanych pracujących, w zakresie nieuregulowanym w niniejszym kodeksie, stosuje się przepisy prawa pracy. |
| Kodeks morski art. 172 | Do umowy przewozu pasażera przepisy Kodeksu morskiego stosuje się w zakresie nieuregulowanym w rozpo- rządzeniu Parlamentu Europejskiego i Rady (UE) nr 1177/2010 z dnia 24 listopada 2010 r. o prawach  |
| Kodeks wyborczy art. 258 | W sprawach nieuregulowanych w niniejszym dziale stosuje się odpowiednio przepisy działu III kodeksu. |
| Kodeks wyborczy art. 338 | W sprawach nieuregulowanych w niniejszym dziale stosuje się odpowiednio przepisy działu III kodeksu. |
| Kodeks wyborczy art. 450 | Do wyborów do rad powiatów w zakresie nieuregulowanym stosuje się odpowiednio przepisy rozdziału 10 dotyczące wyborów do rad w gminach liczących powyżej 20 000 mieszkańców, chyba że przepisy niniejsze |
| Kodeks wyborczy art. 459 | Do wyborów do sejmików województw w zakresie nieuregulowanym stosuje się odpowiednio przepisy rozdziału 10 dotyczące wyborów do rad w gminach liczących powyżej 20 000 mieszkańców, chyba że przepisy ni |
| Kodeks wyborczy art. 470 | Do wyborów wójta w zakresie nieuregulowanym stosuje się odpowiednio przepisy art. 390 § 8 i art. 390a oraz przepisy rozdziałów 6, 7 i 10 działu VII, chyba że przepisy niniejszego działu stanowią inacz |
| Kodeks postępowania administracyjnego art. 122 f | W zakresie nieuregulowanym w § 1–4 do zaświadczenia o milczącym załatwieniu sprawy stosuje się przepisy działu VII. |
| Kodeks postępowania administracyjnego art. 122 | W sprawach nieuregulowanych w niniejszym rozdziale do ugody i postanowienia w sprawie jej zatwierdzenia lub odmowy zatwierdzenia stosuje się odpowiednio przepisy dotyczące decyzji. |
| Kodeks postępowania administracyjnego art. 140 | W sprawach nieuregulowanych w art. 136–139 w postępowaniu przed organami odwoławczymi mają odpo- wiednie zastosowanie przepisy o postępowaniu przed organami pierwszej instancji. |
| Kodeks postępowania administracyjnego art. 144 | W sprawach nieuregulowanych w niniejszym rozdziale do zażaleń mają odpowiednie zastosowanie przepisy dotyczące odwołań. |
| Kodeks postępowania cywilnego art. 1013 | W sprawach nieuregulowanych w niniejszym dziale stosuje się odpowiednio przepisy działu poprzedzającego. |
| Kodeks postępowania cywilnego art. 398 | W zakresie nieuregulowanym do postępowania ze skargi na orzeczenie referendarza sądowego stosuje się odpowiednio przepisy o zażaleniu. |
| Kodeks postępowania cywilnego art. 416 | W wypadkach nieuregulowanych przepisami niniejszego działu do postępowania wywołanego wniesie- niem skargi stosuje się odpowiednio przepisy o skardze kasacyjnej. |
| Kodeks postępowania cywilnego art. 479 | W zakresie nieuregulowanym w niniejszym rozdziale do zabezpieczenia środka dowodowego przepisy art. 738, art. 742 § 1 zdanie pierwsze, § 2 i 3 oraz art. 744–746 stosuje się odpowiednio. |
| Kodeks postępowania cywilnego art. 605 | W przedmiotach nieunormowanych w rozdziale niniejszym stosuje się odpowiednio przepisy o postępowaniu w sprawach z zakresu opieki. |
| Kodeks postępowania cywilnego art. 610 | W zakresie nieuregulowanym w niniejszym rozdziale do ogłoszenia i orzeczenia stosuje się odpowied- nio przepisy o stwierdzeniu nabycia spadku i przedmiotu zapisu windykacyjnego. |
| Kodeks postępowania cywilnego art. 638 | W postępowaniu o zabezpieczenie spadku, zmianę środka zabezpieczenia lub sporządzenie spisu inwentarza w spra- wach nieuregulowanych w niniejszym rozdziale stosuje się odpowiednio przepisy art. 759–77 |
| Kodeks postępowania cywilnego art. 763 | W zakresie nieuregulowanym w § 1–6 do wyłączenia komornika stosuje się odpowiednio przepisy o wyłączeniu sędziego. |
| Kodeks postępowania karnego art. 574 | W kwestiach nieuregulowanych przepisami niniejszego rozdziału do postępowania o wydanie wyroku łącz- nego stosuje się odpowiednio przepisy o postępowaniu zwyczajnym przed sądem pierwszej instancji. |
| Kodeks postępowania karnego art. 89 | W kwestiach dotyczących pełnomocnika, a nieunormowanych przez przepisy niniejszego kodeksu, stosuje się odpowiednio przepisy obowiązujące w postępowaniu cywilnym. |
| Kodeks pracy art. 205 | W sprawach nieuregulowanych przepisami niniejszego rozdziału do urlopów przysługujących młodocianym stosuje się przepisy działu siódmego. |
| Kodeks pracy art. 5 | Jeżeli stosunek pracy określonej kategorii pracowników regulują przepisy szczególne, przepisy kodeksu stosuje się w zakresie nieuregulowanym tymi przepisami. |
| Kodeks pracy art. 77 | Stosunek pracy na podstawie spółdzielczej umowy o pracę reguluje ustawa – Prawo spółdzielcze, a w zakresie nieuregulowanym odmiennie tą ustawą stosuje się odpowiednio przepisy Kodeksu pracy. |
| Kodeks rodzinny i opiekuńczy art. 178 | W zakresie nieuregulowanym przez przepisy, które przewidują ustanowienie kuratora, stosuje się odpowiednio do kurateli przepisy o opiece z zachowaniem przepisów poniższych. |
| Kodeks rodzinny i opiekuńczy art. 46 | W sprawach nieunormowanych w artykułach poprzedzających od chwili ustania wspólności ustawowej do majątku, który był nią objęty, jak również do podziału tego majątku, stosuje się odpowiednio przepisy  |
| Kodeks spółek handlowych art. 103 | W sprawach nieuregulowanych w niniejszym dziale do spółki komandytowej stosuje się odpowiednio przepisy o spółce jawnej, chyba że ustawa stanowi inaczej. |
| Kodeks spółek handlowych art. 11 | § 2.3) Do spółki kapitałowej w organizacji w sprawach nieuregulowanych w ustawie stosuje się odpowiednio przepisy dotyczące danej formy prawnej spółki po jej wpisie do rejestru. |
| Kodeks spółek handlowych art. 126 | W sprawach nieuregulowanych w niniejszym dziale do spółki komandytowo-akcyjnej stosuje się: 1) w zakresie stosunku prawnego komplementariuszy, zarówno między sobą, wobec wszystkich akcjonariuszy, jak  |
| Kodeks spółek handlowych art. 164 | Do zgłoszenia spółki do sądu rejestrowego w sprawach nieuregulowanych w ustawie stosuje się przepisy o Krajo- wym Rejestrze Sądowym. |
| Kodeks spółek handlowych art. 300 | Do zgłoszenia spółki do rejestru w sprawach nieuregulowanych w ustawie stosuje się przepisy o Krajowym Reje- strze Sądowym. |
| Kodeks spółek handlowych art. 300 | W sprawach nieuregulowanych w niniejszym rozdziale przepisy art. 461–464, art. 466–473, art. 475 § 1, art. 476 i art. 477 stosuje się odpowiednio do likwidacji spółki. |
| Kodeks spółek handlowych art. 316 | Do zgłoszenia spółki do sądu rejestrowego w sprawach nieuregulowanych w ustawie stosuje się przepisy o Krajo- wym Rejestrze Sądowym. |
| Kodeks spółek handlowych art. 89 | W sprawach nieuregulowanych w niniejszym dziale do spółki partnerskiej stosuje się odpowiednio przepisy o spółce jawnej, chyba że ustawa stanowi inaczej. |
| Ordynacja podatkowa art. 119 zf | W sprawach nieuregulowanych w niniejszym rozdziale stosuje się odpowiednio przepisy art. 14b § 4 i 5, art. 14d § 2 i 3, art. 14e § 1 pkt 2 i § 2–4, art. 14f § 3, art. 14i § 2, 4 i 5, art. 14r § 2 i 3, |
| Ordynacja podatkowa art. 119 zf | W sprawach nieuregulowanych w niniejszym rozdziale stosuje się odpowiednio przepisy art. 14u § 3 i 4, art. 14y § 2, art. 14za § 5, art. 14zd § 1 pkt 2 i § 4–6, art. 14zi, art. 120, art. 125, art. 126, |
| Ordynacja podatkowa art. 119 zz | W zakresie nieuregulowanym do postępowań, o których mowa w niniejszym rozdziale, stosuje się odpowiednio przepisy działu IV. |
| Ordynacja podatkowa art. 14 j | W zakresie nieuregulowanym w § 1–2a stosuje się odpowiednio przepisy niniejszego rozdziału. |
| Ordynacja podatkowa art. 14 r | W zakresie nieuregulowanym w § 1–4 przepisy niniejszego rozdziału stosuje się odpowiednio. |
| Ordynacja podatkowa art. 20 zf | W zakresie nieuregulowanym w niniejszym rozdziale do porozumień podatkowych przepisy działu IV roz- działu 11 stosuje się odpowiednio. |
| Ordynacja podatkowa art. 20 zq | W zakresienieuregulowanymw niniejszymrozdzialeprzepisydziałuIVrozdziału11 stosujesięodpowiednio. |
| Ordynacja podatkowa art. 20 zr | W zakresie nieuregulowanym w niniejszym dziale przepisy art. 168, art. 172, art. 173 i art. 175–177 oraz działu IV rozdziału 1 z wyłączeniem art. 127, rozdziałów 5 i 10 stosuje się odpowiednio. |
| Ordynacja podatkowa art. 20 zt | 2) ocenę, że do korzyści podatkowej wskazanej we wniosku o zawarcie porozumienia inwestycyjnego nie ma zastosowa- niaprzepisart. 119a§ 1,przyczymw zakresienieuregulowanymw niniejszymdzialestosujesięod |
| Ordynacja podatkowa art. 20 zt | 2a) opinię w sprawie opodatkowania wyrównawczego, przy czym w zakresie nieuregulowanym w niniejszym dziale sto- suje się odpowiednio przepisy art. 14t oraz art. 14u § 1, 2 i 10; |
| Ordynacja podatkowa art. 20 zz | W zakresie nieuregulowanym w niniejszym dziale do porozumienia inwestycyjnego stosuje się odpo- wiednio przepisy art. 168, art. 187 § 3, art. 197 § 1 i 3orazprzepisy działu IV rozdziału 1, z wyłączeni |
| Ordynacja podatkowa art. 235 | W sprawach nieuregulowanych w art. 220–234 w postępowaniu przed organami odwoławczymi mają odpo- wiednie zastosowanie przepisy o postępowaniu przed organami pierwszej instancji. |
| Ordynacja podatkowa art. 239 f | W sprawach nieuregulowanych w § 1 przepisy art. 33d–33g stosuje się odpowiednio. |
| Ordynacja podatkowa art. 239 | W sprawach nieuregulowanych w niniejszym rozdziale do zażaleń mają odpowiednie zastosowanie przepisy dotyczące odwołań. |
| Ordynacja podatkowa art. 280 | W sprawach nieuregulowanych w niniejszym dziale stosuje się odpowiednio przepisy art. 143, art. 193a oraz rozdziałów 1–3a, 5, 6, 9, z wyłączeniem art. 171a, rozdziałów 10, 14, 16, 22 i 23 działu IV. |
| Ordynacja podatkowa art. 292 | W sprawachnieuregulowanychw niniejszymdzialestosujesięodpowiednioprzepisyart. 102,art. 135,art. 138, art. 139 § 4, art. 140 § 2, art. 141 i art. 142, przepisy rozdziałów 1, 2, 3a, 5, 6, 9, z wyłączeni |
| Ordynacja podatkowa art. 306 k | W sprawach nieuregulowanych w art. 306a–306ia oraz art. 306l stosuje się odpowiednio przepisy rozdzia- łów 1–6, 8 i 9, z wyłączeniem art. 171a, rozdziałów 10–12, 14, 16 oraz 23 działu IV. |
| Ordynacja podatkowa art. 53 | Przepis § 1 stosuje się również do nieuregulowanych w terminie zaliczek na podatek w części przekraczającej wysokość podatku należnego za okres rozliczeniowy. |
| Ordynacja podatkowa art. 86 o | W zakresie nieuregulowanym w art. 86b–86ia stosuje się odpowiednio przepisy art. 120, art. 125, art. 126, art. 129, art. 130, art. 135, art. 140, art. 165 § 3b, art. 165a, art. 168, art. 170, art. 171 |
| Prawo o postępowaniu przed sądami administracyjnymi art. 285 k | W przypadkach nieuregulowanych przepisami niniejszego działu do postępowania wywołanego wniesie- niem skargi o stwierdzenie niezgodności z prawem prawomocnego orzeczenia stosuje się odpowiednio przepi |
| Prawo lotnicze art. 190 | Przepisy niniejszego działu stosuje się do przewozów lotniczych krajowych oraz, w zakresie nieuregulowa- nym odmiennie przez umowy międzynarodowe, do przewozów lotniczych międzynarodowych, wykonywanyc |
| Prawo lotnicze art. 196 | Do zezwoleń,o których mowa w ust. 2, w zakresie nieuregulowanymniniejsząustawą stosuje się odpowiednioprze- pisy ustawy, o której mowa w art. 184. |
| Prawo lotnicze art. 205 | Do umowy przewozu lotniczego, w tym czarteru lotniczego oraz do innych stosunków cywilnoprawnych związanych z przewozem lotniczym, nieuregulowanych przepisami niniejszej ustawy i umowami międzynarodow |
| Prawo oświatowe art. 183 | W zakresie nieuregulowanym w przepisach wydanych na podstawie art. 188 ust. 1 do niepublicznych placówek doskonalenia stosuje się przepisy rozdziału 8. |
| Prawo oświatowe art. 188 | W zakresie nieuregulowanym odmiennie w przepisach wydanych na podstawie ust. 1 do placówek doskonalenia stosuje się przepisy dotyczące placówek. |
| Prawo oświatowe art. 30 | W zakresie nieuregulowanym odmiennie w przepisach wydanych na podstawie ust. 4 i 5 do kolegiów pracowników służb społecznych stosuje się przepisy dotyczące szkół. |
| Prawo przedsiębiorców art. 45 | W zakresie nieuregulowanym w niniejszym rozdziale stosuje się odrębne przepisy. |

Pozostałe relacje lex specialis / lex generalis: **nieustalona — wymaga prawnika**.

## Akty spoza korpusu

368 węzłów zewnętrznych cytowanych w przepisach; 30 najczęstszych. Tytuły są wycięte z tekstu i bywają skrócone, więc jeden akt może mieć dwa węzły.

| Akt (poza korpusem) | Krawędzie |
| --- | --- |
| RODO — rozporządzenie 2016/679 (EUR-Lex) | 127 |
| Ustawa z dnia 26 lipca 1991 r. o podatkudochodowymodosóbfizycznych | 64 |
| Ustawa z dnia 11 marca 2004 r. opodatkuod towarów i usług | 60 |
| Ustawa z dnia 17 lutego 2005 r. o informatyzacji działalności podmiotów realizujących zadania publiczne | 53 |
| Ustawa z dnia 15 lutego 1992 r. o podatku dochodowym odosób prawnych | 52 |
| Ustawa z dnia 23 listopada 2012 r. Prawo pocztowe | 50 |
| Ustawa z dnia 17 grudnia 1998 r. o emeryturach i rentach z Funduszu Ubezpieczeń Społecznych | 34 |
| Ustawa z dnia 29 lipca 2005 r. o obrocie instrumentami finansowymi | 34 |
| Ustawa z dnia 18 listopada 2020 r. o doręczeniachelektronicznych | 34 |
| Ustawa z dnia 28 listopada 2003 r. o świadczeniach rodzinnych | 33 |
| Ustawa z dnia 5 stycznia 2011 r. o kierującychpojazdami | 30 |
| Ustawa z dnia 19 lipca 2019 r. o realizowaniuusługspołecznychprzezcentrumusług społecznych | 29 |
| Ustawa z dnia 9 czerwca 2011 r. o wspieraniu rodzinyi systemiepieczyzastępczej | 28 |
| Ustawa z dnia 27 sierpnia 1997 r. o rehabilitacji zawodowej i społecznej | 25 |
| Ustawa z dnia 26 stycznia 1982 r. Karta Nauczyciela | 24 |
| Ustawa z dnia 12 grudnia 2013 r. o cudzoziemcach | 24 |
| Ustawa z dnia 17 czerwca 1966 r. o postępowaniu egzekucyjnym w administracji | 22 |
| Ustawa z dnia 15 kwietnia 2011 r. o systemie informacji oświatowej | 22 |
| Ustawa z dnia 14 kwietnia 2023 r. o systemach homologacji pojazdów | 22 |
| Ustawa z dnia 27 sierpnia 2009 r. o finansach publicznych | 20 |
| Ustawa z dnia 19 sierpnia 2011 r. o usługach płatniczych | 19 |
| Ustawa z dnia 27 sierpnia 2004 r. oświadczeniachopiekizdrowotnejfinansowanychześrodków publicznych | 18 |
| Ustawa z dnia 16 listopada 2016 r. oKrajowej Administracji Skarbowej | 18 |
| Ustawa z dnia 24 września 2010 r. o ewidencji ludności | 17 |
| Ustawa z dnia 6 kwietnia 1990 r. o Policji | 16 |
| Ustawa z dnia 24 kwietnia 2003 r. o działalności pożytku publicznego i o wolontariacie | 16 |
| Ustawa z dnia 13 kwietnia 2007 r. o PaństwowejInspekcjiPracy | 16 |
| Ustawa z dnia 9 marca 2017 r. o wymianieinformacjipodatkowychz innymipaństwami | 15 |
| Ustawa z dnia 16 października 2019 r. o rozstrzyganiusporówdotyczącychpodwójnego opodatkowania | 15 |
| Ustawa z dnia 21 marca 1985 r. o drogachpublicznych | 14 |

## Luki

- **Kodeks pracy**, art. 266–280: brak artykułów w korpusie — odesłań z tych i do tych artykułów graf nie zawiera.
- **Kodeks postępowania administracyjnego**, art. 164–179: brak artykułów w korpusie — odesłań z tych i do tych artykułów graf nie zawiera.
- **Kodeks postępowania administracyjnego**, art. 190–216: brak artykułów w korpusie — odesłań z tych i do tych artykułów graf nie zawiera.
- **Kodeks postępowania cywilnego**, art. 694–715: brak artykułów w korpusie — odesłań z tych i do tych artykułów graf nie zawiera.
- **Kodeks postępowania karnego**, art. 468–484: brak artykułów w korpusie — odesłań z tych i do tych artykułów graf nie zawiera.
- **Kodeks spółek handlowych**, art. 596–609: brak artykułów w korpusie — odesłań z tych i do tych artykułów graf nie zawiera.
- **Ordynacja podatkowa**, art. 307–323: brak artykułów w korpusie — odesłań z tych i do tych artykułów graf nie zawiera.
- **Ustawa o wspieraniu rodziny i systemie pieczy zastępczej**, art. 201–225: brak artykułów w korpusie — odesłań z tych i do tych artykułów graf nie zawiera.
- **Ustawa o pomocy państwa w wychowywaniu dzieci**, art. 31–47: brak artykułów w korpusie — odesłań z tych i do tych artykułów graf nie zawiera.
- **Prawo o ruchu drogowym**, art. 87–99: brak artykułów w korpusie — odesłań z tych i do tych artykułów graf nie zawiera.
- **Prawo o ruchu drogowym**, art. 101–113: brak artykułów w korpusie — odesłań z tych i do tych artykułów graf nie zawiera.
- **Ustawa o świadczeniach rodzinnych**, art. 34–46: brak artykułów w korpusie — odesłań z tych i do tych artykułów graf nie zawiera.
- **Ustawa o świadczeniu wspierającym**, art. 33–58: brak artykułów w korpusie — odesłań z tych i do tych artykułów graf nie zawiera.
- Pominięte wzmianki o aktach w przypisach o zmianach: 220.
- Nierozstrzygnięte odesłania (wskazany artykuł nie istnieje w korpusie): 17.
- Listy z 400 pozycjami są obcięte (flaga `lista_obcieta`). Akty bez krawędzi nowelizacji w metadanych: Ustawa o pomocy osobom uprawnionym do alimentów, Ustawa o wspieraniu rodziny i systemie pieczy zastępczej, Ustawa o pomocy państwa w wychowywaniu dzieci, Prawo oświatowe, Ustawa o przeciwdziałaniu przemocy domowej, Ustawa o rehabilitacji zawodowej i społecznej oraz zatrudnianiu osób niepełnosprawnych, Ustawa o świadczeniach rodzinnych, Ustawa o świadczeniu wspierającym, Ustawa o systemie oświaty, Ustawa o wsparciu kobiet w ciąży i rodzin „Za życiem”.
- Parser nie rozwiązuje „tej ustawy”, skrótów zdefiniowanych w akcie, odesłań opisowych („odrębne przepisy”) ani odesłań wewnątrz aktu poza klauzulami posiłkowymi.
- Indeks górny sklejony z numerem (art. 23¹ zapisany jako „231”) może wskazać istniejący artykuł o tym numerze. Przed użyciem krawędzi sprawdź cytat w tekście źródłowym.

Pierwsze 40 nierozstrzygniętych:

| Skąd | Cel | Artykuł | Powód |
| --- | --- | --- | --- |
| Ustawa o pomocy osobom uprawnionym do alimentów art. 8 | Kodeks rodzinny i opiekuńczy | 132i | brak artykułu o tym numerze w korpusie (możliwy indeks górny sklejony z numerem) |
| Kodeks postępowania w sprawach o wykroczenia art. 121 | Kodeks postępowania karnego | 618l | brak artykułu o tym numerze w korpusie (możliwy indeks górny sklejony z numerem) |
| Kodeks rodzinny i opiekuńczy art. 101 | Kodeks postępowania cywilnego | 6401 | brak artykułu o tym numerze w korpusie (możliwy indeks górny sklejony z numerem) |
| Kodeks rodzinny i opiekuńczy art. 101 | Kodeks postępowania cywilnego | 6401 | brak artykułu o tym numerze w korpusie (możliwy indeks górny sklejony z numerem) |
| Kodeks rodzinny i opiekuńczy art. 156 | Kodeks postępowania cywilnego | 6401 | brak artykułu o tym numerze w korpusie (możliwy indeks górny sklejony z numerem) |
| Kodeks spółek handlowych art. 300 | Kodeks postępowania cywilnego | 9113 | brak artykułu o tym numerze w korpusie (możliwy indeks górny sklejony z numerem) |
| Kodeks spółek handlowych art. 328 | Kodeks postępowania cywilnego | 9113 | brak artykułu o tym numerze w korpusie (możliwy indeks górny sklejony z numerem) |
| Kodeks wykroczeń art. 52 aa | Prawo o ruchu drogowym | 65ja | brak artykułu o tym numerze w korpusie (możliwy indeks górny sklejony z numerem) |
| Kodeks wykroczeń art. 90 | Prawo o ruchu drogowym | 65ja | brak artykułu o tym numerze w korpusie (możliwy indeks górny sklejony z numerem) |
| Ordynacja podatkowa art. 336 | Kodeks postępowania administracyjnego | 177 | brak artykułu o tym numerze w korpusie (możliwy indeks górny sklejony z numerem) |
| Prawo o postępowaniu przed sądami administracyjnymi art. 146 | Ordynacja podatkowa | 119zzl | brak artykułu o tym numerze w korpusie (możliwy indeks górny sklejony z numerem) |
| Prawo o postępowaniu przed sądami administracyjnymi art. 3 | Ordynacja podatkowa | 119zzl | brak artykułu o tym numerze w korpusie (możliwy indeks górny sklejony z numerem) |
| Prawo o postępowaniu przed sądami administracyjnymi art. 57 a | Ordynacja podatkowa | 119zzl | brak artykułu o tym numerze w korpusie (możliwy indeks górny sklejony z numerem) |
| Ustawa o przeciwdziałaniu przemocy domowej art. 12 a | Kodeks postępowania cywilnego | 59810 | brak artykułu o tym numerze w korpusie (możliwy indeks górny sklejony z numerem) |
| Ustawa o przeciwdziałaniu przemocy domowej art. 12 a | Kodeks postępowania cywilnego | 59811 | brak artykułu o tym numerze w korpusie (możliwy indeks górny sklejony z numerem) |
| Ustawa o przeciwdziałaniu przemocy domowej art. 12 a | Kodeks postępowania cywilnego | 59812 | brak artykułu o tym numerze w korpusie (możliwy indeks górny sklejony z numerem) |
| Ustawa o ochronie danych osobowych art. 49 | Kodeks pracy | 775 | brak artykułu o tym numerze w korpusie (możliwy indeks górny sklejony z numerem) |
