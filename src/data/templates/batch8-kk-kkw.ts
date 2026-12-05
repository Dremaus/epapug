import type { LetterTemplate, TemplateField } from '../../lib/types';
import { buildTemplate } from '../template-helpers';

/**
 * Partia 8 — KK i KKW: środki karne, środki zabezpieczające i codzienne prawa
 * osób pozbawionych wolności.
 *
 * Inspiracja: publiczne materiały Służby Więziennej, RPO i postępowania
 * telekomunikacyjne CZSW. Treść wzorów jest redakcyjna; każda podstawa pochodzi
 * z korpusu (KK/KKW). Nie kopiujemy formularzy ani treści zewnętrznych.
 */

const KK = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1342/text.pdf?type=T';
const KK_LABEL = 'Kodeks karny — tekst jednolity Dz.U. 2026 poz. 1342 (API Sejmu)';
const KKW = 'https://api.sejm.gov.pl/eli/acts/DU/2026/1307/text.pdf?type=T';
const KKW_LABEL = 'Kodeks karny wykonawczy — tekst jednolity Dz.U. 2026 poz. 1307 (API Sejmu)';

const BATCH = '2026-12-05-s8';

const kk = (article: string) => ({ actSlug: 'kk', actShort: 'KK', article });
const kkw = (article: string) => ({ actSlug: 'kkw', actShort: 'KKW', article });

function f(id: string, label: string, hint: string, type: TemplateField['type'] = 'textarea'): TemplateField {
  return { id, label, hint, type, required: true };
}

const NO_FEE = 'Nie podajemy kwot ani opłat; sprawdź aktualne przepisy i pouczenie.';
const NO_SEND = 'ePapug niczego nie wysyła ani nie składa. Pismo złóż osobiście za potwierdzeniem albo listem poleconym.';

export const BATCH8_KK_KKW: LetterTemplate[] = [
  // ── KKW: telefon i kontakt ──────────────────────────────────────────────
  buildTemplate({
    id: 'karne8-kkw-rozmowa-dodatkowa',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o dodatkową rozmowę telefoniczną w zakładzie karnym',
    description: 'Wniosek do dyrektora ZK/AS o rozmowę poza terminem lub dodatkową rozmowę. Podstawa: art. 105b KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('105b'), kkw('105c')],
    authority: 'Dyrektor zakładu karnego lub aresztu śledczego.',
    deadline: 'Brak ustawowego terminu; art. 105b § 1–2 KKW i porządek wewnętrzny jednostki.',
    risk: 'elevated',
    attachments: ['Kopia karty telefonicznej lub potwierdzenie konta', 'Dowód ważnej sprawy rodzinnej, jeżeli dotyczy'],
    checklist: [
      'Sprawdź, czy rozmowa ma być na Twój koszt, koszt rozmówcy, czy na koszt zakładu.',
      'Wskaż numer i osobę; nie podawaj numerów, których nie chcesz ujawnić.',
      'Pamiętaj, że rozmowy mogą być monitorowane i rejestrowane; wyjątek dotyczy obrońcy.',
      'Nie planuj przekierowań ani telekonferencji — art. 105c KKW ich zakazuje.',
      NO_SEND
    ],
    heading: 'WNIOSEK O DODATKOWĄ ROZMOWĘ TELEFONICZNĄ',
    intro: 'Na podstawie art. 105b Kodeksu karnego wykonawczego wnoszę o umożliwienie dodatkowej rozmowy telefonicznej.',
    sections: [
      { field: f('numer', 'Numer telefonu', 'Numer, na który ma być wykonane połączenie.', 'text'), heading: 'Numer i osoba' },
      { field: f('osoba', 'Osoba rozmówcy', 'Imię i nazwisko oraz relacja.', 'text') },
      { field: f('termin', 'Proponowany termin', 'Data i godzina albo zakres godzin.', 'text'), heading: 'Termin' },
      { field: f('powod', 'Powód', 'Krótko: sprawa rodzinna, zdrowotna, urzędowa. Bez szczegółów wrażliwych.', 'textarea'), heading: 'Uzasadnienie' }
    ],
    requests: ['zezwolenie na dodatkową rozmowę telefoniczną', 'wskazanie terminu i sposobu realizacji'],
    note: 'Dyrektor może udzielić zgody, ale nie ma obowiązku. Decyzja zależy od porządku wewnętrznego i bezpieczeństwa jednostki. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne8-kkw-rozmowa-obronca',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o kontakt telefoniczny z obrońcą',
    description: 'Wniosek o rozmowę z obrońcą lub pełnomocnikiem. Podstawa: art. 8 § 3 i art. 105b KKW; rozmowa z obrońcą nie podlega kontroli.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('8'), kkw('105b'), kkw('105c')],
    authority: 'Dyrektor ZK/AS; kontakt z obrońcą organizuje jednostka.',
    deadline: 'Brak terminu ustawowego; art. 8 § 3 KKW. Sprawdź porządek wewnętrzny i status obrońcy.',
    risk: 'high',
    attachments: ['Dane obrońcy lub pełnomocnika', 'Kopia pełnomocnictwa, jeżeli jest'],
    checklist: [
      'Wskaż, czy chodzi o obrońcę w postępowaniu karnym, czy pełnomocnika w innej sprawie.',
      'Nie podszywaj rozmowy z obrońcą pod rozmowę rodzinną; to odrębny, niekontrolowany kanał.',
      'Nie proś o przekierowanie ani telekonferencję — art. 105c KKW tego zakazuje.',
      'Jeżeli odmówiono kontaktu, zaskarż decyzję do sądu penitencjarnego.',
      NO_SEND
    ],
    heading: 'WNIOSEK O KONTAKT TELEFONICZNY Z OBROŃCĄ',
    intro: 'Na podstawie art. 8 § 3 w związku z art. 105b Kodeksu karnego wykonawczego wnoszę o umożliwienie kontaktu telefonicznego z obrońcą.',
    sections: [
      { field: f('obronca', 'Obrońca / pełnomocnik', 'Imię i nazwisko, kancelaria, numer telefonu.', 'textarea'), heading: 'Obrońca' },
      { field: f('sygnaturaSprawy', 'Sygnatura sprawy', 'Sygnatura postępowania karnego lub wykonawczego.', 'text'), heading: 'Sprawa' },
      { field: f('termin', 'Termin kontaktu', 'Proponowany termin lub informacja o pilności.', 'text'), heading: 'Termin' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Krótko: potrzeba kontaktu, np. termin czynności, apelacja, wniosek.', 'textarea'), heading: 'Uzasadnienie' }
    ],
    requests: ['umożliwienie kontaktu telefonicznego z obrońcą', 'zapewnienie warunków poufności zgodnie z art. 8 § 3 KKW'],
    note: 'Rozmowy z obrońcą nie podlegają kontroli. Nie używaj tego kanału do przekazywania treści, które nie dotyczą obrony. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne8-kkw-skarga-odmowa-telefonu',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Skarga na odmowę dostępu do telefonu',
    description: 'Skarga do sądu penitencjarnego na decyzję dyrektora odmawiającą rozmowy telefonicznej. Podstawa: art. 7 i art. 105b KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('7'), kkw('105b'), kkw('6')],
    authority: 'Sąd penitencjarny właściwy dla jednostki.',
    deadline: 'Art. 7 KKW; sprawdź pouczenie i termin do wniesienia skargi.',
    risk: 'high',
    attachments: ['Kopia decyzji lub pisemnej odmowy', 'Dowód złożenia wniosku o rozmowę', 'Kopia skargi dla siebie'],
    checklist: [
      'Opisz, o jaką rozmowę prosiłeś i kiedy złożyłeś wniosek.',
      'Wskaż konkretną decyzję lub zachowanie, które zaskarżasz.',
      'Nie kwestionuj ogólnie „złego traktowania” — wskaż naruszenie prawa.',
      'Skarga do sądu penitencjarnego nie jest apelacją od wyroku.',
      NO_SEND
    ],
    heading: 'SKARGA NA DECYZJĘ O ODMOWIE ROZMOWY TELEFONICZNEJ',
    intro: 'Na podstawie art. 7 w związku z art. 105b Kodeksu karnego wykonawczego zaskarżam decyzję o odmowie dostępu do telefonu.',
    sections: [
      { field: f('decyzja', 'Decyzja lub odmowa', 'Data, forma i treść decyzji.', 'textarea'), heading: 'Zaskarżona decyzja' },
      { field: f('wniosek', 'Wcześniejszy wniosek', 'Kiedy i o co prosiłeś; numer pisma.', 'textarea'), heading: 'Wniosek' },
      { field: f('zarzuty', 'Zarzuty', 'Wskaż, jaki przepis lub porządek wewnętrzny naruszono.', 'textarea'), heading: 'Zarzuty' },
      { field: f('zadanie', 'Żądanie', 'Czego oczekujesz od sądu.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['uchylenie decyzji o odmowie', 'umożliwienie rozmowy zgodnie z art. 105b KKW'],
    note: 'Sąd bada zgodność decyzji z prawem, nie celowość. Jeśli nie znasz podstawy prawnej, skonsultuj skargę z prawnikiem. ' + NO_FEE
  }),

  // ── KKW: widzenia, posiłki, zakupy, zdrowie ─────────────────────────────
  buildTemplate({
    id: 'karne8-kkw-widzenie-dodatkowe',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o dodatkowe lub dłuższe widzenie',
    description: 'Wniosek o dodatkowe lub dłuższe widzenie. Podstawa: art. 105a i art. 138 KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('105a'), kkw('138')],
    authority: 'Dyrektor zakładu karnego lub aresztu śledczego.',
    deadline: 'Brak terminu ustawowego; art. 105a i art. 138 KKW oraz porządek wewnętrzny.',
    risk: 'elevated',
    attachments: ['Dane osoby odwiedzającej', 'Dokument potwierdzający relację, jeżeli wymagany'],
    checklist: [
      'Widzenie standardowo trwa 60 minut i przysługuje jedno dziennie — sprawdź art. 105a KKW.',
      'Wskaż, czy prosisz o dodatkowe widzenie, dłuższe widzenie, czy widzenie bez dozorującego.',
      'Uzasadnij ważnym interesem rodzinnym lub wychowawczym.',
      'Nie planuj przekazywania przedmiotów poza kontrolą.',
      NO_SEND
    ],
    heading: 'WNIOSEK O DODATKOWE LUB DŁUŻSZE WIDZENIE',
    intro: 'Na podstawie art. 105a w związku z art. 138 Kodeksu karnego wykonawczego wnoszę o dodatkowe lub dłuższe widzenie.',
    sections: [
      { field: f('osoba', 'Osoba odwiedzająca', 'Imię i nazwisko, relacja, dane do weryfikacji.', 'textarea'), heading: 'Osoba' },
      { field: f('termin', 'Proponowany termin', 'Data i godzina.', 'text'), heading: 'Termin' },
      { field: f('wymiar', 'Wymiar', 'Dodatkowe, dłuższe, bez dozorującego — wskaż.', 'text'), heading: 'Rodzaj widzenia' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Krótko: sytuacja rodzinna, zdrowotna, wychowawcza.', 'textarea'), heading: 'Uzasadnienie' }
    ],
    requests: ['udzielenie zgody na dodatkowe lub dłuższe widzenie', 'wskazanie terminu i warunków'],
    note: 'Dyrektor może udzielić zgody w uzasadnionych wypadkach. Widzenie może być monitorowane. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne8-kkw-widzenie-bez-dozoru',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o widzenie bez osoby dozorującej',
    description: 'Wniosek o widzenie bez dozorującego. Podstawa: art. 105a i art. 138 KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('105a'), kkw('138')],
    authority: 'Dyrektor zakładu karnego lub aresztu śledczego.',
    deadline: 'Brak terminu ustawowego; art. 105a i art. 138 KKW.',
    risk: 'elevated',
    attachments: ['Dane osoby odwiedzającej', 'Dokument potwierdzający relację'],
    checklist: [
      'Sprawdź, czy widzenie bez dozorującego jest przewidziane w porządku wewnętrznym.',
      'Wskaż, czy prosisz o widzenie w oddzielnym pomieszczeniu.',
      'Uzasadnij zaufaniem i brakiem zagrożenia bezpieczeństwa.',
      'Nie planuj przekazywania przedmiotów ani informacji poza kontrolą.',
      NO_SEND
    ],
    heading: 'WNIOSEK O WIDZENIE BEZ OSOBY DOZORUJĄCEJ',
    intro: 'Na podstawie art. 105a w związku z art. 138 Kodeksu karnego wykonawczego wnoszę o widzenie bez osoby dozorującej.',
    sections: [
      { field: f('osoba', 'Osoba odwiedzająca', 'Imię i nazwisko, relacja.', 'textarea'), heading: 'Osoba' },
      { field: f('termin', 'Termin', 'Data i godzina.', 'text'), heading: 'Termin' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego widzenie bez dozoru jest uzasadnione.', 'textarea'), heading: 'Uzasadnienie' },
      { field: f('podstawa', 'Podstawa z porządku wewnętrznego', 'Wskaż regulamin lub decyzję, jeżeli znasz.', 'text'), heading: 'Podstawa' }
    ],
    requests: ['zezwolenie na widzenie bez osoby dozorującej', 'wskazanie warunków widzenia'],
    note: 'To nie jest prawo bezwarunkowe; decyzja zależy od dyrektora i bezpieczeństwa. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne8-kkw-posilek-dietetyczny',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o posiłek zgodny z dietą lub wymogami religijnymi',
    description: 'Wniosek o odpowiednie wyżywienie. Podstawa: art. 109 KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('109'), kkw('102')],
    authority: 'Dyrektor zakładu karnego / kierownik kuchni.',
    deadline: 'Brak terminu ustawowego; art. 109 KKW.',
    risk: 'standard',
    attachments: ['Zaświadczenie lekarskie o diecie', 'Oświadczenie o wymogach religijnych'],
    checklist: [
      'Wskaż konkretną dietę lub wymóg religijny, nie ogólne „złe jedzenie”.',
      'Dołącz zaświadczenie lekarskie, jeżeli dieta wynika ze zdrowia.',
      'Sprawdź, czy jednostka ma możliwość realizacji diety.',
      'Nie żądaj konkretnych produktów ani kwot — cel jest odpowiednie wyżywienie.',
      NO_SEND
    ],
    heading: 'WNIOSEK O POSIŁEK ZGODNY Z DIETĄ LUB WYMOGAMI RELIGIJNYMI',
    intro: 'Na podstawie art. 109 Kodeksu karnego wykonawczego wnoszę o zapewnienie posiłków odpowiednich do mojego stanu zdrowia lub wymogów religijnych.',
    sections: [
      { field: f('dieta', 'Dieta lub wymóg', 'Np. dieta cukrzycowa, bezglutenowa, wegetariańska.', 'text'), heading: 'Dieta' },
      { field: f('wskazania', 'Wskazania', 'Zdrowotne lub religijne; bez danych wrażliwych, jeżeli nie są konieczne.', 'textarea'), heading: 'Wskazania' },
      { field: f('dokumentacja', 'Dokumentacja', 'Zaświadczenie lekarskie lub oświadczenie.', 'textarea'), heading: 'Dokumentacja' },
      { field: f('zadanie', 'Oczekiwanie', 'Co ma zmienić się w wyżywieniu.', 'textarea'), heading: 'Oczekiwanie' }
    ],
    requests: ['zapewnienie posiłków zgodnych z dietą lub wymogami religijnymi'],
    note: 'Art. 109 KKW wymaga posiłków o odpowiedniej wartości odżywczej, z uwzględnieniem pracy, wieku, a w miarę możliwości wymogów religijnych. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne8-kkw-zakupy-kantyna',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o umożliwienie zakupów w kantynie',
    description: 'Wniosek o zakupy artykułów dopuszczonych do sprzedaży. Podstawa: art. 113a KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('113a'), kkw('102')],
    authority: 'Dyrektor zakładu karnego / administracja kantyny.',
    deadline: 'Brak terminu ustawowego; art. 113a KKW i porządek wewnętrzny.',
    risk: 'standard',
    attachments: ['Lista artykułów', 'Potwierdzenie środków w depozycie, jeżeli wymagane'],
    checklist: [
      'Sprawdź, czy artykuł jest dopuszczony do sprzedaży w jednostce.',
      'Wskaż, czy problem dotyczy częstotliwości, asortymentu, czy dostępności.',
      'Nie podawaj kwot ani nie żądaj kredytu.',
      'Zakupy nie mogą naruszać porządku ani bezpieczeństwa.',
      NO_SEND
    ],
    heading: 'WNIOSEK O UMOŻLIWIENIE ZAKUPÓW W KANTYNIE',
    intro: 'Na podstawie art. 113a Kodeksu karnego wykonawczego wnoszę o umożliwienie zakupów zgodnie z obowiązującym porządkiem wewnętrznym.',
    sections: [
      { field: f('asortyment', 'Asortyment', 'Czego dotyczy wniosek.', 'textarea'), heading: 'Asortyment' },
      { field: f('problem', 'Problem', 'Np. brak możliwości zakupu, ograniczenie częstotliwości.', 'textarea'), heading: 'Problem' },
      { field: f('dataZdarzenia', 'Data zdarzenia', 'Kiedy problem wystąpił.', 'text'), heading: 'Data' },
      { field: f('zadanie', 'Oczekiwanie', 'Co ma zostać umożliwione.', 'textarea'), heading: 'Oczekiwanie' }
    ],
    requests: ['umożliwienie zakupów zgodnie z art. 113a KKW'],
    note: 'Art. 113a KKW daje prawo co najmniej trzy razy w miesiącu, w granicach porządku wewnętrznego. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne8-kkw-opieka-zdrowotna',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o świadczenie zdrowotne w zakładzie karnym',
    description: 'Wniosek o badanie lub leczenie. Podstawa: art. 115 KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('115'), kkw('102')],
    authority: 'Dyrektor ZK/AS, kierownik ambulatorium, lekarz.',
    deadline: 'Brak terminu ustawowego; art. 115 KKW. Sprawy nagłe kieruj do służby medycznej jednostki.',
    risk: 'elevated',
    attachments: ['Dokumentacja medyczna', 'Lista leków', 'Opis objawów'],
    checklist: [
      'Opisz objawy i ich wpływ na codzienne funkcjonowanie.',
      'Wskaż, czy prosisz o badanie, lek, konsultację specjalisty, czy hospitalizację.',
      'Dołącz dokumentację, jeżeli ją masz.',
      'W zagrożeniu życia zgłoś się do funkcjonariusza lub służby medycznej natychmiast.',
      NO_SEND
    ],
    heading: 'WNIOSEK O ŚWIADCZENIE ZDROWOTNE',
    intro: 'Na podstawie art. 115 Kodeksu karnego wykonawczego wnoszę o udzielenie świadczenia zdrowotnego.',
    sections: [
      { field: f('problem', 'Problem zdrowotny', 'Objawy, czas trwania, wpływ na funkcjonowanie.', 'textarea'), heading: 'Problem' },
      { field: f('lekarz', 'Lekarz / placówka', 'Do kogo kierujesz wniosek.', 'text'), heading: 'Adresat' },
      { field: f('dokumentacja', 'Dokumentacja', 'Co dołączasz.', 'textarea'), heading: 'Dokumentacja' },
      { field: f('zadanie', 'Oczekiwanie', 'Badanie, lek, konsultacja, hospitalizacja.', 'textarea'), heading: 'Oczekiwanie' }
    ],
    requests: ['udzielenie świadczenia zdrowotnego', 'zapewnienie leków i diagnostyki zgodnie z art. 115 KKW'],
    note: 'Art. 115 KKW zapewnia bezpłatne świadczenia zdrowotne, leki i artykuły sanitarne. To nie jest wybór dowolnego lekarza. ' + NO_FEE
  }),

  // ── KKW: dyscyplina, system, klasyfikacja, zwolnienie ───────────────────
  buildTemplate({
    id: 'karne8-kkw-uchylenie-kary-dyscyplinarnej',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o uchylenie lub złagodzenie kary dyscyplinarnej',
    description: 'Wniosek po wymierzeniu kary dyscyplinarnej. Podstawa: art. 142–145 KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('142'), kkw('143'), kkw('145')],
    authority: 'Dyrektor zakładu karnego; organ odwoławczy zgodnie z KKW.',
    deadline: 'Sprawdź pouczenie i termin odwołania; art. 142–145 KKW.',
    risk: 'elevated',
    attachments: ['Kopia decyzji o karze', 'Dowody lub zeznania świadków', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wskaż konkretną karę, datę i czyn, za który ją wymierzono.',
      'Podważ fakty lub proporcjonalność, nie „zły nastrój” funkcjonariusza.',
      'Wskaż dowody: świadkowie, monitoring, dokumentacja.',
      'Nie groź i nie obrażaj — to osłabia wniosek.',
      NO_SEND
    ],
    heading: 'WNIOSEK O UCHYLENIE LUB ZŁAGODZENIE KARY DYSCYPLINARNEJ',
    intro: 'Na podstawie art. 142–145 Kodeksu karnego wykonawczego wnoszę o uchylenie lub złagodzenie kary dyscyplinarnej.',
    sections: [
      { field: f('kara', 'Kara', 'Rodzaj, wymiar, data.', 'text'), heading: 'Kara' },
      { field: f('czyn', 'Czyn', 'Czego dotyczyło przekroczenie.', 'textarea'), heading: 'Czyn' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Fakty, proporcjonalność, dowody.', 'textarea'), heading: 'Uzasadnienie' },
      { field: f('dowody', 'Dowody', 'Świadkowie, monitoring, dokumenty.', 'textarea'), heading: 'Dowody' }
    ],
    requests: ['uchylenie kary dyscyplinarnej', 'ewentualnie złagodzenie kary'],
    note: 'Kara dyscyplinarna może być zaskarżona w trybie KKW. Sprawdź pouczenie; ePapug nie gwarantuje wyniku. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne8-kkw-system-programowany',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o objęcie systemem programowanego oddziaływania',
    description: 'Wniosek o udział w systemie programowanego oddziaływania. Podstawa: art. 95 i art. 98 KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('95'), kkw('98'), kkw('81')],
    authority: 'Komisja penitencjarna / dyrektor zakładu karnego.',
    deadline: 'Brak terminu ustawowego; art. 95 i art. 98 KKW.',
    risk: 'standard',
    attachments: ['Opis dotychczasowego zachowania', 'Zaświadczenia o nauce lub pracy', 'Opinia wychowawcy, jeżeli jest'],
    checklist: [
      'Wskaż, dlaczego chcesz uczestniczyć w programie i co chcesz osiągnąć.',
      'Nie obiecuj zachowań, których nie możesz zrealizować.',
      'Sprawdź, czy jednostka prowadzi system programowanego oddziaływania.',
      'Zgoda na współudział w programie jest dobrowolna.',
      NO_SEND
    ],
    heading: 'WNIOSEK O OBJĘCIE SYSTEMEM PROGRAMOWANEGO ODDZIAŁYWANIA',
    intro: 'Na podstawie art. 95 i art. 98 Kodeksu karnego wykonawczego wnoszę o objęcie mnie systemem programowanego oddziaływania.',
    sections: [
      { field: f('program', 'Program', 'Jakie działania chcesz podjąć: praca, nauka, terapia, zajęcia.', 'textarea'), heading: 'Program' },
      { field: f('zgoda', 'Zgoda', 'Potwierdź dobrowolny udział.', 'text'), heading: 'Zgoda' },
      { field: f('cele', 'Cele', 'Co ma zmienić udział w programie.', 'textarea'), heading: 'Cele' },
      { field: f('zadanie', 'Oczekiwanie', 'O co konkretnie wnosisz.', 'textarea'), heading: 'Oczekiwanie' }
    ],
    requests: ['objęcie systemem programowanego oddziaływania', 'uwzględnienie wniosku w indywidualnym programie'],
    note: 'System programowanego oddziaływania wymaga zgody i współudziału skazanego. Decyzja należy do komisji penitencjarnej. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne8-kkw-zmiana-klasyfikacji',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o zmianę klasyfikacji lub typu zakładu karnego',
    description: 'Wniosek o przeniesienie do innego typu zakładu lub zmiany systemu. Podstawa: art. 82, 89 i 100 KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('82'), kkw('89'), kkw('100')],
    authority: 'Komisja penitencjarna / dyrektor zakładu karnego.',
    deadline: 'Brak terminu ustawowego; art. 82, 89 i 100 KKW.',
    risk: 'elevated',
    attachments: ['Opis zachowania w zakładzie', 'Dokumenty o nauce lub pracy', 'Opinia wychowawcy, jeżeli jest'],
    checklist: [
      'Wskaż, o jaki typ zakładu lub system wnosisz.',
      'Uzasadnij postawą, zachowaniem i warunkami odbywania kary.',
      'Nie twierdź, że przeniesienie jest gwarantowane.',
      'Sprawdź, czy nie zachodzą przeciwwskazania bezpieczeństwa.',
      NO_SEND
    ],
    heading: 'WNIOSEK O ZMIANĘ KLASYFIKACJI LUB TYPU ZAKŁADU KARNEGO',
    intro: 'Na podstawie art. 82, art. 89 i art. 100 Kodeksu karnego wykonawczego wnoszę o zmianę klasyfikacji lub typu zakładu karnego.',
    sections: [
      { field: f('typ', 'Wnioskowany typ', 'Zamknięty, półotwarty, otwarty — wskaż.', 'text'), heading: 'Typ zakładu' },
      { field: f('system', 'System', 'Programowany, terapeutyczny, zwykły.', 'text'), heading: 'System' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Postawa, zachowanie, warunki.', 'textarea'), heading: 'Uzasadnienie' },
      { field: f('zadanie', 'Oczekiwanie', 'O co konkretnie wnosisz.', 'textarea'), heading: 'Oczekiwanie' }
    ],
    requests: ['zmianę klasyfikacji', 'przeniesienie do wskazanego typu zakładu, jeżeli są ku temu podstawy'],
    note: 'Decyzja należy do komisji penitencjarnej i dyrektora; sąd może mieć własne zastrzeżenia. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne8-kkw-przygotowanie-do-zwolnienia',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o przygotowanie do zwolnienia i pomoc postpenitencjarną',
    description: 'Wniosek o kontakt z kuratorem, pomoc w znalezieniu pracy lub miejsca pobytu. Podstawa: art. 164 i 166 KKW.',
    sourceUrl: KKW,
    sourceLabel: KKW_LABEL,
    legalBasis: [kkw('164'), kkw('166'), kkw('165')],
    authority: 'Dyrektor zakładu karnego, kurator sądowy, organy pomocy społecznej.',
    deadline: 'Brak terminu ustawowego; art. 164 i 166 KKW. Złóż przed przewidywanym zwolnieniem.',
    risk: 'elevated',
    attachments: ['Informacja o przewidywanym zwolnieniu', 'Dokumenty o zatrudnieniu lub miejsce pobytu', 'Kontakt do rodziny lub organizacji'],
    checklist: [
      'Wskaż przewidywany termin zwolnienia i przyszłe miejsce pobytu.',
      'Napisz, jakiej pomocy potrzebujesz: praca, mieszkanie, leczenie, dokumenty.',
      'Nie podawaj danych, które nie są konieczne.',
      'Pamiętaj, że pomoc jest doraźna, nie gwarantowana.',
      NO_SEND
    ],
    heading: 'WNIOSEK O PRZYGOTOWANIE DO ZWOLNIENIA I POMOC POSTPENITENCJARNĄ',
    intro: 'Na podstawie art. 164 i art. 166 Kodeksu karnego wykonawczego wnoszę o przygotowanie do zwolnienia i pomoc w readaptacji.',
    sections: [
      { field: f('dataZwolnienia', 'Przewidywane zwolnienie', 'Data lub okres.', 'text'), heading: 'Termin' },
      { field: f('miejscePobytu', 'Przyszłe miejsce pobytu', 'Miejscowość lub adres, jeżeli znany.', 'text'), heading: 'Miejsce' },
      { field: f('potrzeby', 'Potrzeby', 'Praca, mieszkanie, leczenie, dokumenty.', 'textarea'), heading: 'Potrzeby' },
      { field: f('zadanie', 'Oczekiwanie', 'Kontakt z kuratorem, organizacją, urzędem.', 'textarea'), heading: 'Oczekiwanie' }
    ],
    requests: ['kontakt z kuratorem sądowym', 'pomoc w znalezieniu zatrudnienia lub zakwaterowania', 'informację o dostępnych formach pomocy'],
    note: 'Art. 164 KKW dotyczy okresu do 6 miesięcy przed zwolnieniem. Pomoc jest doraźna i zależy od dostępnych instytucji. ' + NO_FEE
  }),

  // ── KK: środki karne ────────────────────────────────────────────────────
  buildTemplate({
    id: 'karne8-kk-nawiazka',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek pokrzywdzonego o orzeczenie nawiązki',
    description: 'Wniosek o nawiązkę na rzecz pokrzywdzonego lub Funduszu. Podstawa: art. 47 KK.',
    sourceUrl: KK,
    sourceLabel: KK_LABEL,
    legalBasis: [kk('47'), kk('48')],
    authority: 'Sąd karny prowadzący sprawę.',
    deadline: 'Złóż przed zamknięciem przewodu sądowego; sprawdź art. 47 KK i pouczenie.',
    risk: 'elevated',
    attachments: ['Dowody szkody lub krzywdy', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wskaż czyn, którego dotyczy sprawa, i swoją rolę pokrzywdzonego.',
      'Opisz skutki: uszczerbek na zdrowiu, rozstrój, szkodę.',
      'Nie podawaj kwoty, jeżeli nie masz podstawy; sąd orzeka w granicach ustawy.',
      'Nawiązka nie zastępuje odszkodowania cywilnego.',
      NO_SEND
    ],
    heading: 'WNIOSEK O ORZECZENIE NAWIĄZKI',
    intro: 'Na podstawie art. 47 Kodeksu karnego wnoszę o orzeczenie nawiązki.',
    sections: [
      { field: f('czyn', 'Czyn', 'Opis czynu i sygnatura sprawy.', 'textarea'), heading: 'Czyn' },
      { field: f('skutki', 'Skutki', 'Szkoda, uszczerbek, rozstrój zdrowia.', 'textarea'), heading: 'Skutki' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego nawiązka jest uzasadniona.', 'textarea'), heading: 'Uzasadnienie' },
      { field: f('zadanie', 'Żądanie', 'Orzeczenie nawiązki na wskazany cel.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['orzeczenie nawiązki', 'uwzględnienie wniosku w wyroku'],
    note: 'Nawiązka jest środkiem karnym, nie odszkodowaniem. Kwotę i cel określa sąd. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne8-kk-podanie-wyroku',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o podanie wyroku do publicznej wiadomości',
    description: 'Wniosek o orzeczenie podania wyroku do publicznej wiadomości. Podstawa: art. 43b KK.',
    sourceUrl: KK,
    sourceLabel: KK_LABEL,
    legalBasis: [kk('43b'), kk('215')],
    authority: 'Sąd karny prowadzący sprawę.',
    deadline: 'Złóż przed zamknięciem przewodu sądowego; sprawdź art. 43b KK.',
    risk: 'elevated',
    attachments: ['Opis społecznego oddziaływania sprawy', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wskaż, dlaczego podanie wyroku do publicznej wiadomości jest celowe.',
      'Uwzględnij interes pokrzywdzonego — art. 43b KK go chroni.',
      'Nie żądaj ujawnienia danych wrażliwych.',
      'Sąd może, ale nie musi, orzec ten środek.',
      NO_SEND
    ],
    heading: 'WNIOSEK O PODANIE WYROKU DO PUBLICZNEJ WIADOMOŚCI',
    intro: 'Na podstawie art. 43b Kodeksu karnego wnoszę o orzeczenie podania wyroku do publicznej wiadomości.',
    sections: [
      { field: f('wyrok', 'Sprawa i wyrok', 'Sygnatura, sąd, przedmiot.', 'textarea'), heading: 'Sprawa' },
      { field: f('sposob', 'Sposób podania', 'Np. publikacja w prasie, tablica w zakładzie pracy.', 'textarea'), heading: 'Sposób' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Społeczne oddziaływanie, interes pokrzywdzonego.', 'textarea'), heading: 'Uzasadnienie' },
      { field: f('interes', 'Interes pokrzywdzonego', 'Dlaczego nie narusza to interesu pokrzywdzonego.', 'textarea'), heading: 'Interes' }
    ],
    requests: ['orzeczenie podania wyroku do publicznej wiadomości w wskazany sposób'],
    note: 'Art. 43b KK wymaga celu społecznego i poszanowania interesu pokrzywdzonego. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne8-kk-zakaz-pojazdow',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o orzeczenie zakazu prowadzenia pojazdów',
    description: 'Wniosek pokrzywdzonego o zakaz prowadzenia pojazdów. Podstawa: art. 42 KK.',
    sourceUrl: KK,
    sourceLabel: KK_LABEL,
    legalBasis: [kk('42'), kk('43')],
    authority: 'Sąd karny prowadzący sprawę.',
    deadline: 'Złóż przed zamknięciem przewodu sądowego; sprawdź art. 42 KK.',
    risk: 'elevated',
    attachments: ['Opis zagrożenia bezpieczeństwa', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wskaż, że sprawa dotyczy przestępstwa przeciwko bezpieczeństwu w komunikacji.',
      'Opisz, dlaczego dalsze prowadzenie pojazdu zagraża bezpieczeństwu.',
      'Nie żądaj konkretnego okresu bez podstawy; sąd orzeka w granicach ustawy.',
      'Zakaz może być orzeczony obok kary.',
      NO_SEND
    ],
    heading: 'WNIOSEK O ORZECZENIE ZAKAZU PROWADZENIA POJAZDÓW',
    intro: 'Na podstawie art. 42 Kodeksu karnego wnoszę o orzeczenie zakazu prowadzenia pojazdów.',
    sections: [
      { field: f('wyrok', 'Sprawa', 'Sygnatura i opis czynu.', 'textarea'), heading: 'Sprawa' },
      { field: f('pojazd', 'Rodzaj pojazdu', 'Samochód, motocykl, inne.', 'text'), heading: 'Pojazd' },
      { field: f('okres', 'Okres', 'Wnioskowany okres lub „w granicach ustawy”.', 'text'), heading: 'Okres' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Zagrożenie bezpieczeństwa.', 'textarea'), heading: 'Uzasadnienie' }
    ],
    requests: ['orzeczenie zakazu prowadzenia pojazdów'],
    note: 'Zakaz prowadzenia pojazdów jest środkiem karnym; sąd ocenia przesłanki z art. 42 KK. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne8-kk-zakaz-kontaktowania',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o zakaz kontaktowania się lub zbliżania',
    description: 'Wniosek o zakaz kontaktowania się, zbliżania lub opuszczenia lokalu. Podstawa: art. 41a KK.',
    sourceUrl: KK,
    sourceLabel: KK_LABEL,
    legalBasis: [kk('41a'), kk('39')],
    authority: 'Sąd karny prowadzący sprawę.',
    deadline: 'Złóż przed zamknięciem przewodu sądowego; sprawdź art. 41a KK.',
    risk: 'high',
    attachments: ['Opis zagrożenia', 'Dowody wcześniejszych kontaktów', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wskaż osobę, której dotyczy zakaz, i relację.',
      'Opisz konkretne zachowania, nie ogólne obawy.',
      'Nie podawaj adresu, jeżeli nie jest konieczny; wystarczy oznaczenie.',
      'W sprawie przemocy lub zagrożenia życia dzwoń pod 112 lub zgłoś się do służb.',
      NO_SEND
    ],
    heading: 'WNIOSEK O ORZECZENIE ZAKAZU KONTAKTOWANIA SIĘ LUB ZBLIŻANIA',
    intro: 'Na podstawie art. 41a Kodeksu karnego wnoszę o orzeczenie zakazu kontaktowania się lub zbliżania.',
    sections: [
      { field: f('osoba', 'Osoba', 'Oznaczenie osoby, której dotyczy zakaz.', 'textarea'), heading: 'Osoba' },
      { field: f('zakres', 'Zakres', 'Kontakt, zbliżanie, opuszczenie lokalu.', 'textarea'), heading: 'Zakres' },
      { field: f('okres', 'Okres', 'Wnioskowany okres.', 'text'), heading: 'Okres' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Konkretne zachowania i zagrożenie.', 'textarea'), heading: 'Uzasadnienie' }
    ],
    requests: ['orzeczenie zakazu kontaktowania się', 'orzeczenie zakazu zbliżania się'],
    note: 'To środek karny o wysokim ryzyku. W sytuacji bezpośredniego zagrożenia nie czekaj na wyrok — dzwoń pod 112. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne8-kk-przepadek',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o orzeczenie przepadku przedmiotów',
    description: 'Wniosek o przepadek przedmiotów lub korzyści. Podstawa: art. 44 i 45 KK.',
    sourceUrl: KK,
    sourceLabel: KK_LABEL,
    legalBasis: [kk('44'), kk('45')],
    authority: 'Sąd karny prowadzący sprawę.',
    deadline: 'Złóż przed zamknięciem przewodu sądowego; sprawdź art. 44–45 KK.',
    risk: 'elevated',
    attachments: ['Opis przedmiotów lub korzyści', 'Dowody pochodzenia', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wskaż przedmiot lub korzyść i związek z czynem.',
      'Nie żądaj przepadku rzeczy osoby trzeciej bez podstawy.',
      'Pamiętaj, że przepadek orzeka sąd, a nie pokrzywdzony.',
      'Nie podawaj wartości, jeżeli nie masz dowodu.',
      NO_SEND
    ],
    heading: 'WNIOSEK O ORZECZENIE PRZEPADKU',
    intro: 'Na podstawie art. 44 i art. 45 Kodeksu karnego wnoszę o orzeczenie przepadku.',
    sections: [
      { field: f('przedmiot', 'Przedmiot lub korzyść', 'Opis, właściciel, związek z czynem.', 'textarea'), heading: 'Przedmiot' },
      { field: f('zwiazek', 'Związek z czynem', 'Pochodzenie lub przeznaczenie.', 'textarea'), heading: 'Związek' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego przepadek jest uzasadniony.', 'textarea'), heading: 'Uzasadnienie' },
      { field: f('zadanie', 'Żądanie', 'Co ma orzec sąd.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['orzeczenie przepadku wskazanych przedmiotów lub korzyści'],
    note: 'Przepadek to środek o charakterze majątkowym; sąd bada podstawy z art. 44–45 KK. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne8-kk-swiadczenie-pieniezne',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o orzeczenie świadczenia pieniężnego',
    description: 'Wniosek o świadczenie pieniężne na Fundusz Pomocy Pokrzywdzonym. Podstawa: art. 43a KK.',
    sourceUrl: KK,
    sourceLabel: KK_LABEL,
    legalBasis: [kk('43a'), kk('39')],
    authority: 'Sąd karny prowadzący sprawę.',
    deadline: 'Złóż przed zamknięciem przewodu sądowego; sprawdź art. 43a KK.',
    risk: 'elevated',
    attachments: ['Opis czynu i szkody', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wskaż, czy sprawa należy do wypadków wskazanych w ustawie.',
      'Nie podawaj kwoty bez podstawy; sąd orzeka w granicach ustawy.',
      'Świadczenie pieniężne nie jest karą grzywny.',
      'Nie zastępuje ono odszkodowania cywilnego.',
      NO_SEND
    ],
    heading: 'WNIOSEK O ORZECZENIE ŚWIADCZENIA PIENIĘŻNEGO',
    intro: 'Na podstawie art. 43a Kodeksu karnego wnoszę o orzeczenie świadczenia pieniężnego.',
    sections: [
      { field: f('czyn', 'Czyn', 'Opis i sygnatura.', 'textarea'), heading: 'Czyn' },
      { field: f('szkoda', 'Szkoda', 'Skutki dla pokrzywdzonego.', 'textarea'), heading: 'Szkoda' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego środek jest uzasadniony.', 'textarea'), heading: 'Uzasadnienie' },
      { field: f('zadanie', 'Żądanie', 'Orzeczenie świadczenia na Fundusz.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['orzeczenie świadczenia pieniężnego na Fundusz Pomocy Pokrzywdzonym'],
    note: 'Świadczenie pieniężne z art. 43a KK jest odrębne od grzywny i od odszkodowania. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne8-kk-pozbawienie-praw',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o orzeczenie pozbawienia praw publicznych',
    description: 'Wniosek o pozbawienie praw publicznych. Podstawa: art. 40 KK.',
    sourceUrl: KK,
    sourceLabel: KK_LABEL,
    legalBasis: [kk('40'), kk('39')],
    authority: 'Sąd karny prowadzący sprawę.',
    deadline: 'Złóż przed zamknięciem przewodu sądowego; sprawdź art. 40 KK.',
    risk: 'elevated',
    attachments: ['Opis czynu i pełnionej funkcji', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wskaż, jaką funkcję lub prawo ma objąć pozbawienie.',
      'Uzasadnij je rodzajem i wagą czynu.',
      'To środek o silnym skutku; nie żądaj go bez potrzeby.',
      'Sąd orzeka w granicach art. 40 KK.',
      NO_SEND
    ],
    heading: 'WNIOSEK O ORZECZENIE POZBAWIENIA PRAW PUBLICZNYCH',
    intro: 'Na podstawie art. 40 Kodeksu karnego wnoszę o orzeczenie pozbawienia praw publicznych.',
    sections: [
      { field: f('wyrok', 'Sprawa', 'Sygnatura i opis czynu.', 'textarea'), heading: 'Sprawa' },
      { field: f('funkcja', 'Funkcja lub prawo', 'Czego ma dotyczyć pozbawienie.', 'textarea'), heading: 'Zakres' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Rodzaj i waga czynu.', 'textarea'), heading: 'Uzasadnienie' },
      { field: f('zadanie', 'Żądanie', 'Orzeczenie pozbawienia praw.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['orzeczenie pozbawienia praw publicznych'],
    note: 'Pozbawienie praw publicznych obejmuje m.in. prawa wyborcze i pełnienie funkcji — sprawdź art. 40 KK. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne8-kk-odstapienie-od-kary',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o odstąpienie od wymierzenia kary w sprawie karnej',
    description: 'Wniosek o odstąpienie od kary w wypadku z art. 61 KK. To nie jest gwarantowane.',
    sourceUrl: KK,
    sourceLabel: KK_LABEL,
    legalBasis: [kk('61'), kk('60')],
    authority: 'Sąd karny prowadzący sprawę.',
    deadline: 'Złóż przed wyrokiem; sprawdź art. 61 KK.',
    risk: 'high',
    attachments: ['Dowody okoliczności łagodzących', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wskaż konkretny wypadek ustawowy, nie ogólne „zasługuję”.',
      'Opisz rolę podrzędną i wkład w zapobieżenie skutkom, jeżeli dotyczy.',
      'Nie obiecuj współpracy, której nie możesz zrealizować.',
      'Sąd może odstąpić, ale nie musi.',
      NO_SEND
    ],
    heading: 'WNIOSEK O ODSTĄPIENIE OD WYMIERZENIA KARY',
    intro: 'Na podstawie art. 61 Kodeksu karnego wnoszę o odstąpienie od wymierzenia kary.',
    sections: [
      { field: f('czyn', 'Czyn', 'Opis i sygnatura.', 'textarea'), heading: 'Czyn' },
      { field: f('okolicznosci', 'Okoliczności', 'Rola, współpraca, zapobieżenie skutkom.', 'textarea'), heading: 'Okoliczności' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego zachodzi wypadek z art. 61 KK.', 'textarea'), heading: 'Uzasadnienie' },
      { field: f('zadanie', 'Żądanie', 'Odstąpienie od kary.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['odstąpienie od wymierzenia kary'],
    note: 'Art. 61 KK nie daje prawa do bezkarności; sąd ocenia przesłanki. To sprawa wysokiego ryzyka. ' + NO_FEE
  }),

  // ── KK: środki zabezpieczające ──────────────────────────────────────────
  buildTemplate({
    id: 'karne8-kk-srodek-zabezpieczajacy',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o orzeczenie środka zabezpieczającego',
    description: 'Wniosek o elektroniczną kontrolę, terapię lub pobyt w zakładzie psychiatrycznym. Podstawa: art. 93a–93b KK.',
    sourceUrl: KK,
    sourceLabel: KK_LABEL,
    legalBasis: [kk('93a'), kk('93b'), kk('93c')],
    authority: 'Sąd karny lub sąd wykonawczy.',
    deadline: 'Brak terminu ustawowego; art. 93a–93c KK. Sprawdź etap postępowania.',
    risk: 'high',
    attachments: ['Opinia psychiatryczna lub psychologiczna', 'Dokumentacja leczenia', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wskaż, wobec kogo i w jakim stanie orzeczono lub rozważa się środek.',
      'Opisz wysokie prawdopodobieństwo ponownego czynu i związek z chorobą.',
      'Nie wybieraj samodzielnie środka bez opinii; sąd decyduje.',
      'To środek o wysokim ryzyku — skonsultuj z prawnikiem i lekarzem.',
      NO_SEND
    ],
    heading: 'WNIOSEK O ORZECZENIE ŚRODKA ZABEZPIECZAJĄCEGO',
    intro: 'Na podstawie art. 93a i art. 93b Kodeksu karnego wnoszę o rozważenie orzeczenia środka zabezpieczającego.',
    sections: [
      { field: f('sprawca', 'Sprawca', 'Oznaczenie osoby, sygnatura.', 'textarea'), heading: 'Sprawca' },
      { field: f('choroba', 'Stan zdrowia', 'Diagnoza lub opinia, bez zbędnych danych.', 'textarea'), heading: 'Stan zdrowia' },
      { field: f('zagrozenie', 'Zagrożenie', 'Ryzyko ponownego czynu.', 'textarea'), heading: 'Zagrożenie' },
      { field: f('srodek', 'Wnioskowany środek', 'Kontrola, terapia, zakład psychiatryczny.', 'text'), heading: 'Środek' }
    ],
    requests: ['orzeczenie wskazanego środka zabezpieczającego', 'przeprowadzenie opinii biegłych'],
    note: 'Środki zabezpieczające nie są karą. Sąd orzeka je tylko przy spełnieniu przesłanek z art. 93a–93c KK. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne8-kk-uchylenie-srodka-zabezpieczajacego',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o uchylenie lub zmianę środka zabezpieczającego',
    description: 'Wniosek o uchylenie elektronicznej kontroli, terapii lub pobytu w zakładzie. Podstawa: art. 93d KK.',
    sourceUrl: KK,
    sourceLabel: KK_LABEL,
    legalBasis: [kk('93d'), kk('93a')],
    authority: 'Sąd wykonawczy.',
    deadline: 'Brak terminu ustawowego; art. 93d KK. Sprawdź etap wykonania.',
    risk: 'high',
    attachments: ['Opinia lekarza lub terapeuty', 'Dowody zmiany stanu zdrowia', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wskaż, jaki środek jest stosowany i od kiedy.',
      'Opisz zmianę stanu zdrowia lub brak dalszych przesłanek.',
      'Dołącz opinię; bez niej wniosek jest słaby.',
      'Sąd może uchylić, zmienić albo utrzymać środek.',
      NO_SEND
    ],
    heading: 'WNIOSEK O UCHYLENIE LUB ZMIANĘ ŚRODKA ZABEZPIECZAJĄCEGO',
    intro: 'Na podstawie art. 93d Kodeksu karnego wnoszę o uchylenie lub zmianę środka zabezpieczającego.',
    sections: [
      { field: f('srodek', 'Stosowany środek', 'Rodzaj i data orzeczenia.', 'textarea'), heading: 'Środek' },
      { field: f('zmiana', 'Zmiana stanu', 'Co się zmieniło od orzeczenia.', 'textarea'), heading: 'Zmiana' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego dalsze stosowanie nie jest konieczne.', 'textarea'), heading: 'Uzasadnienie' },
      { field: f('zadanie', 'Żądanie', 'Uchylenie lub zmiana.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['uchylenie środka zabezpieczającego', 'ewentualnie zmianę na łagodniejszy środek'],
    note: 'Art. 93d KK pozwala sądowi uchylić lub zmienić środek. Decyzja wymaga opinii i oceny ryzyka. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne8-kk-terapia',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o terapię lub terapię uzależnień',
    description: 'Wniosek o orzeczenie terapii jako środka zabezpieczającego. Podstawa: art. 93a i 93f KK.',
    sourceUrl: KK,
    sourceLabel: KK_LABEL,
    legalBasis: [kk('93a'), kk('93f')],
    authority: 'Sąd karny lub sąd wykonawczy.',
    deadline: 'Brak terminu ustawowego; art. 93a i 93f KK.',
    risk: 'high',
    attachments: ['Opinia terapeuty lub lekarza', 'Dokumentacja leczenia', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wskaż, czy chodzi o terapię, terapię uzależnień, czy terapię farmakologiczną.',
      'Opisz cel terapeutyczny i gotowość współpracy.',
      'Nie obiecuj efektu, którego nie możesz zagwarantować.',
      'Sąd ocenia, czy terapia jest konieczna i wystarczająca.',
      NO_SEND
    ],
    heading: 'WNIOSEK O ORZECZENIE TERAPII',
    intro: 'Na podstawie art. 93a i art. 93f Kodeksu karnego wnoszę o rozważenie orzeczenia terapii.',
    sections: [
      { field: f('srodek', 'Rodzaj terapii', 'Terapia, terapia uzależnień, farmakologiczna.', 'text'), heading: 'Terapia' },
      { field: f('placowka', 'Placówka', 'Wskazana placówka lub „do wskazania przez sąd”.', 'text'), heading: 'Placówka' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Cel terapeutyczny i potrzeba.', 'textarea'), heading: 'Uzasadnienie' },
      { field: f('zadanie', 'Żądanie', 'Orzeczenie terapii.', 'textarea'), heading: 'Żądanie' }
    ],
    requests: ['orzeczenie terapii jako środka zabezpieczającego'],
    note: 'Terapia jako środek zabezpieczający wymaga przesłanek z art. 93a–93c KK. ' + NO_FEE
  }),
  buildTemplate({
    id: 'karne8-kk-elektroniczna-kontrola',
    addedIn: BATCH,
    category: 'Karne',
    title: 'Wniosek o elektroniczną kontrolę miejsca pobytu',
    description: 'Wniosek o orzeczenie elektronicznej kontroli jako środka zabezpieczającego. Podstawa: art. 93a i 93e KK.',
    sourceUrl: KK,
    sourceLabel: KK_LABEL,
    legalBasis: [kk('93a'), kk('93e')],
    authority: 'Sąd karny lub sąd wykonawczy.',
    deadline: 'Brak terminu ustawowego; art. 93a i 93e KK.',
    risk: 'high',
    attachments: ['Opinia o stanie zdrowia i ryzyku', 'Informacja o miejscu pobytu', 'Kopia wniosku dla siebie'],
    checklist: [
      'Wskaż, czy kontrola ma zastąpić pobyt w zakładzie, czy go uzupełnić.',
      'Opisz miejsce pobytu i warunki techniczne.',
      'Nie zakładaj zgody właściciela miejsca; sprawdź to.',
      'Sąd ocenia, czy kontrola wystarczy dla bezpieczeństwa.',
      NO_SEND
    ],
    heading: 'WNIOSEK O ORZECZENIE ELEKTRONICZNEJ KONTROLI MIEJSCA POBYTU',
    intro: 'Na podstawie art. 93a i art. 93e Kodeksu karnego wnoszę o rozważenie orzeczenia elektronicznej kontroli miejsca pobytu.',
    sections: [
      { field: f('srodek', 'Środek', 'Elektroniczna kontrola miejsca pobytu.', 'text'), heading: 'Środek' },
      { field: f('miejsce', 'Miejsce pobytu', 'Adres lub oznaczenie.', 'textarea'), heading: 'Miejsce' },
      { field: f('warunki', 'Warunki techniczne', 'Zgoda właściciela, zasięg, instalacja.', 'textarea'), heading: 'Warunki' },
      { field: f('uzasadnienie', 'Uzasadnienie', 'Dlaczego kontrola jest wystarczająca.', 'textarea'), heading: 'Uzasadnienie' }
    ],
    requests: ['orzeczenie elektronicznej kontroli miejsca pobytu'],
    note: 'Elektroniczna kontrola jest środkiem zabezpieczającym; wymaga przesłanek z art. 93a–93c KK i warunków technicznych. ' + NO_FEE
  })
];
