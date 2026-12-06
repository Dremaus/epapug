import type { LetterTemplate } from '../../lib/types';
import { NSA_II_FSK_1897_23, NSA_III_OSK_1632_24, SR_RADOM_I_C_291_24 } from '../case-anchors';
import { v, COMMON, SIGN } from '../template-helpers';

/**
 * Wzory redakcyjne dla spraw gospodarczych, podatkowych, konsumenckich i RODO.
 *
 * Zasady:
 * - każda podstawa prawna wskazuje akt i artykuł obecny w korpusie ePapug,
 *   z wyjątkiem RODO (poza korpusem — cytat za EUR-Lex),
 * - treść nie zastępuje urzędowego formularza ani porady prawnej,
 * - terminy i opłaty należy zweryfikować w aktualnym tekście przepisów.
 */
export const BUSINESS_TEMPLATES: LetterTemplate[] = [
  {
    id: 'biz-spolka-zoo-rejestracja',
    category: 'Gospodarcze',
    title: 'Rejestracja spółki z o.o. — lista dokumentów i pismo przewodnie',
    description:
      'Wzór redakcyjny pisma przewodniego do zgłoszenia spółki z o.o. do KRS wraz z listą dokumentów. Nie zastępuje wniosku w systemie S24 ani urzędowego formularza KRS. Podstawa: art. 157, 163, 164, 166 i 167 KSH.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/2000/1037/text.pdf?type=T',
    sourceLabel: 'Kodeks spółek handlowych — tekst (ISAP)',
    license:
      'Treść redakcyjna ePapug; podstawa: tekst ustawy (akt prawny nieobjęty prawem autorskim).',
    legalBasis: [
      { actSlug: 'ksh', actShort: 'KSH', article: '157' },
      { actSlug: 'ksh', actShort: 'KSH', article: '163' },
      { actSlug: 'ksh', actShort: 'KSH', article: '164' },
      { actSlug: 'ksh', actShort: 'KSH', article: '166' },
      { actSlug: 'ksh', actShort: 'KSH', article: '167' }
    ],
    authority: 'Sąd rejestrowy właściwy ze względu na siedzibę spółki',
    deadline:
      'Zgłoszenie co do zasady w terminie 6 miesięcy od zawarcia umowy spółki (art. 169 § 1 KSH); dla umowy zawartej przy wykorzystaniu wzorca — 7 dni (art. 169 § 2 KSH). Sprawdź aktualny stan prawny.',
    risk: 'high',
    attachments: [
      'Umowa spółki (akt notarialny albo wydruk z systemu S24)',
      'Oświadczenie wszystkich członków zarządu o wniesieniu wkładów w całości',
      'Dowód ustanowienia organów, jeżeli nie wynika z aktu notarialnego',
      'Lista wspólników i dokumenty dotyczące udziałów',
      'Potwierdzenie opłat sądowych i opłaty za ogłoszenie, jeżeli wymagane',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    fields: [
      { id: 'nazwaSpolki', label: 'Firma spółki', hint: 'Nazwa, pod którą spółka będzie działać.', type: 'text', required: true },
      { id: 'siedziba', label: 'Siedziba', hint: 'Miejscowość wskazana w umowie spółki.', type: 'text', required: true },
      { id: 'adres', label: 'Adres spółki', hint: 'Ulica, numer, kod pocztowy.', type: 'text', required: true },
      { id: 'kapitalZakladowy', label: 'Kapitał zakładowy', hint: 'Wysokość kapitału i liczba udziałów.', type: 'text', required: true },
      { id: 'wspolnicy', label: 'Wspólnicy i udziały', hint: 'Imiona, nazwiska i wartości nominalne udziałów.', type: 'textarea', required: true },
      { id: 'zarzad', label: 'Skład zarządu', hint: 'Imiona i nazwiska członków zarządu.', type: 'textarea', required: true },
      { id: 'reprezentacja', label: 'Sposób reprezentacji', hint: 'np. każdy członek zarządu samodzielnie.', type: 'text', required: true },
      { id: 'sad', label: 'Sąd rejestrowy', hint: 'Nazwa i adres sądu właściwego dla siedziby.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura sprawy', hint: 'Jeżeli sprawa już została zarejestrowana.', type: 'text', required: false },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: 'Podpisuje osoba uprawniona do reprezentacji.', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'sad', 'sąd rejestrowy')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura sprawy, jeżeli już nadana')}

PISMO PRZEWODNIE DO ZGŁOSZENIA SPÓŁKI Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ DO KRS

Działając w imieniu spółki w organizacji ${v(values, 'nazwaSpolki', 'firma spółki')}, z siedzibą w ${v(values, 'siedziba', 'siedziba')}, ${v(values, 'adres', 'adres spółki')}, zgłaszam zawiązanie spółki do rejestru przedsiębiorców.

Podstawa: art. 164 § 1 Kodeksu spółek handlowych. Zgłoszenie obejmuje dane wskazane w art. 166 § 1 KSH, a do wniosku dołącza się dokumenty wymienione w art. 167 § 1 KSH. Umowa spółki powinna określać elementy z art. 157 § 1 KSH i być zawarta w formie aktu notarialnego (art. 157 § 2 KSH), chyba że zastosowano odrębny tryb przewidziany w ustawie.

Dane spółki:
- firma: ${v(values, 'nazwaSpolki', 'firma spółki')};
- siedziba: ${v(values, 'siedziba', 'siedziba')};
- adres: ${v(values, 'adres', 'adres spółki')};
- kapitał zakładowy: ${v(values, 'kapitalZakladowy', 'kapitał zakładowy')};
- wspólnicy i udziały: ${v(values, 'wspolnicy', 'wspólnicy i udziały')};
- zarząd: ${v(values, 'zarzad', 'skład zarządu')};
- sposób reprezentacji: ${v(values, 'reprezentacja', 'sposób reprezentacji')}.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: niniejsze pismo jest wzorem redakcyjnym. Zgłoszenie składa się na urzędowym formularzu lub w systemie S24 — sprawdź aktualny wzór, opłaty i wymagania sądu rejestrowego. Złożenie wniosku nie oznacza wpisu do rejestru.${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy umowa spółki zawiera wszystkie elementy z art. 157 § 1 KSH.',
      'Zweryfikuj, czy wkłady zostały wniesione w całości przed zgłoszeniem.',
      'Ustal, czy wymagany jest akt notarialny, czy dopuszczalny jest wzorzec umowy.',
      'Przygotuj dokumenty z art. 167 § 1 KSH i podpisy zarządu.',
      'Sprawdź aktualne opłaty sądowe i sposób ich uiszczenia.',
      'Zachowaj potwierdzenie złożenia wniosku i numer sprawy w KRS.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'biz-krs-zmiana',
    category: 'Gospodarcze',
    title: 'Zgłoszenie zmiany danych do KRS',
    description:
      'Pismo przewodnie do zgłoszenia zmiany danych wpisanych do KRS, np. zmiany umowy spółki, adresu lub składu zarządu. Podstawa: art. 168, 255 i 256 KSH. Sprawdź, czy zmiana wymaga uchwały i aktu notarialnego.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/2000/1037/text.pdf?type=T',
    sourceLabel: 'Kodeks spółek handlowych — tekst (ISAP)',
    license:
      'Treść redakcyjna ePapug; podstawa: tekst ustawy (akt prawny nieobjęty prawem autorskim).',
    legalBasis: [
      { actSlug: 'ksh', actShort: 'KSH', article: '168' },
      { actSlug: 'ksh', actShort: 'KSH', article: '255' },
      { actSlug: 'ksh', actShort: 'KSH', article: '256' }
    ],
    authority: 'Sąd rejestrowy właściwy ze względu na siedzibę spółki',
    deadline:
      'Brak jednego terminu dla wszystkich zmian. Zmiany danych z art. 166 § 1 i § 2 KSH zgłasza zarząd (art. 168 KSH), a zmiana umowy spółki wymaga wpisu do rejestru (art. 255 § 1 KSH). Sprawdź aktualny przepis.',
    risk: 'high',
    attachments: [
      'Uchwała wspólników o zmianie umowy spółki',
      'Protokół notarialny uchwały, jeżeli wymagany',
      'Tekst jednolity zmienionej umowy spółki',
      'Dokumenty potwierdzające zmianę danych, np. oświadczenie o adresie',
      'Dowód opłaty sądowej',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    fields: [
      { id: 'nazwaSpolki', label: 'Firma spółki', hint: '', type: 'text', required: true },
      { id: 'krs', label: 'Numer KRS', hint: 'Numer wpisu do rejestru przedsiębiorców.', type: 'text', required: true },
      { id: 'siedziba', label: 'Siedziba', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'rodzajZmiany', label: 'Rodzaj zmiany', hint: 'np. zmiana umowy, adresu, zarządu.', type: 'select', required: true, options: ['Zmiana umowy spółki', 'Zmiana adresu', 'Zmiana składu zarządu', 'Zmiana wspólników', 'Inna zmiana'] },
      { id: 'opisZmiany', label: 'Opis zmiany', hint: 'Wskaż dane przed zmianą i po zmianie.', type: 'textarea', required: true },
      { id: 'uchwalaData', label: 'Data uchwały', hint: 'Data podjęcia uchwały, jeżeli dotyczy.', type: 'date', required: false },
      { id: 'sad', label: 'Sąd rejestrowy', hint: 'Nazwa i adres sądu.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: 'Podpisuje osoba uprawniona do reprezentacji.', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'sad', 'sąd rejestrowy')}

PISMO PRZEWODNIE DO ZGŁOSZENIA ZMIANY W KRS

W imieniu spółki ${v(values, 'nazwaSpolki', 'firma spółki')}, wpisanej do rejestru przedsiębiorców pod numerem KRS ${v(values, 'krs', 'numer KRS')}, z siedzibą w ${v(values, 'siedziba', 'siedziba')}, ${v(values, 'adres', 'adres')}, zgłaszam zmianę danych.

Rodzaj zmiany: ${v(values, 'rodzajZmiany', 'rodzaj zmiany')}.

Opis zmiany:
${v(values, 'opisZmiany', 'opis zmiany')}

Data uchwały: ${v(values, 'uchwalaData', 'data uchwały')}.

Podstawa: art. 168 KSH oraz art. 256 § 1 KSH. Zmiana umowy spółki wymaga uchwały wspólników i wpisu do rejestru (art. 255 § 1 KSH). Uchwała o zmianie umowy powinna być umieszczona w protokole sporządzonym przez notariusza, jeżeli wymaga tego art. 255 § 3 KSH.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: sprawdź, czy konkretna zmiana wymaga aktu notarialnego, zgody organu lub dodatkowych dokumentów. Zgłoszenie nie oznacza automatycznego wpisu zmiany.${SIGN(values)}`,
    checklist: [
      'Ustal, które dane w KRS mają zostać zmienione.',
      'Sprawdź, czy zmiana wymaga uchwały wspólników i protokołu notarialnego.',
      'Przygotuj tekst zmienionej umowy lub uchwały.',
      'Zweryfikuj aktualną opłatę sądową i formularz KRS.',
      'Zachowaj potwierdzenie złożenia i śledź wpis w KRS.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'biz-ceidg-wniosek',
    category: 'Gospodarcze',
    title: 'Wniosek o wpis do CEIDG — pismo przewodnie',
    description:
      'Wzór redakcyjny pisma przewodniego do wniosku o wpis do CEIDG. Wniosek składa się na urzędowym formularzu CEIDG-1 lub w systemie CEIDG; ten wzór nie zastępuje formularza. Podstawa: art. 3 i art. 36 Prawa przedsiębiorców; ustawa o CEIDG — sprawdź aktualny przepis.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/2018/646/text.pdf?type=T',
    sourceLabel: 'Prawo przedsiębiorców — tekst (ISAP)',
    license:
      'Treść redakcyjna ePapug; podstawa: tekst ustawy (akt prawny nieobjęty prawem autorskim).',
    legalBasis: [
      { actSlug: 'prawo-przedsiebiorcow', actShort: 'Prawo przedsiębiorców', article: '3' },
      { actSlug: 'prawo-przedsiebiorcow', actShort: 'Prawo przedsiębiorców', article: '36' }
    ],
    authority: 'Wójt, burmistrz, prezydent miasta / system CEIDG',
    deadline:
      'Brak jednego terminu na złożenie wniosku; wpis należy uzyskać przed rozpoczęciem działalności. Termin wpisu sprawdź w aktualnym tekście ustawy o CEIDG — nie jest ona częścią korpusu ePapug.',
    risk: 'elevated',
    attachments: [
      'Formularz CEIDG-1',
      'Dokumenty potwierdzające tytuł do lokalu, jeżeli są wymagane',
      'Pełnomocnictwo, jeżeli działa pełnomocnik',
      'Potwierdzenie opłaty, jeżeli jest wymagana'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'pesel', label: 'PESEL', hint: 'Dane identyfikacyjne przedsiębiorcy.', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: 'Adres zamieszkania lub do korespondencji.', type: 'text', required: true },
      { id: 'nazwaFirmy', label: 'Nazwa firmy', hint: 'Firma, pod którą działalność będzie wykonywana.', type: 'text', required: true },
      { id: 'adresDzialalnosci', label: 'Adres działalności', hint: 'Miejsce wykonywania działalności.', type: 'textarea', required: true },
      { id: 'pkd', label: 'Kody PKD', hint: 'Wskaż przeważający i pozostałe kody.', type: 'textarea', required: true },
      { id: 'dataRozpoczecia', label: 'Data rozpoczęcia', hint: 'Data rozpoczęcia działalności.', type: 'date', required: true },
      { id: 'formaOpodatkowania', label: 'Forma opodatkowania', hint: 'np. skala, podatek liniowy, ryczałt.', type: 'select', required: true, options: ['Skala podatkowa', 'Podatek liniowy', 'Ryczałt od przychodów ewidencjonowanych', 'Karta podatkowa', 'Inna / sprawdzę'] },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

WÓJTY, BURMISTRZOWIE, PREZYDENCI MIAST / SYSTEM CEIDG

WNIOSEK O WPIS DO CENTRALNEJ EWIDENCJI I INFORMACJI O DZIAŁALNOŚCI GOSPODARCZEJ

Wnoszę o wpis do Centralnej Ewidencji i Informacji o Działalności Gospodarczej.

Dane przedsiębiorcy:
- imię i nazwisko: ${v(values, 'imieNazwisko', 'imię i nazwisko')};
- PESEL: ${v(values, 'pesel', 'PESEL')};
- adres: ${v(values, 'adres', 'adres')};
- firma: ${v(values, 'nazwaFirmy', 'nazwa firmy')};
- adres wykonywania działalności: ${v(values, 'adresDzialalnosci', 'adres działalności')};
- kody PKD: ${v(values, 'pkd', 'kody PKD')};
- data rozpoczęcia: ${v(values, 'dataRozpoczecia', 'data rozpoczęcia')};
- forma opodatkowania: ${v(values, 'formaOpodatkowania', 'forma opodatkowania')}.

Podstawa: wniosek składa się na podstawie ustawy o Centralnej Ewidencji i Informacji o Działalności Gospodarczej i Punkcie Informacji dla Przedsiębiorcy — sprawdź aktualny przepis. Art. 3 Prawa przedsiębiorców definiuje działalność gospodarczą, a art. 36 Prawa przedsiębiorców wskazuje Punkt Informacji dla Przedsiębiorcy.

Oświadczam, że podane dane są zgodne z prawdą i aktualne na dzień złożenia wniosku.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: wniosek o wpis do CEIDG składa się na urzędowym formularzu CEIDG-1 lub w systemie CEIDG. Ten wzór ma charakter redakcyjny i nie zastępuje formularza. Sprawdź, czy planowana działalność wymaga koncesji, zezwolenia albo wpisu do rejestru działalności regulowanej.${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy wybrana forma działalności wymaga koncesji lub zezwolenia.',
      'Przygotuj dane do formularza CEIDG-1, w tym kody PKD.',
      'Ustal, czy potrzebny jest tytuł prawny do miejsca wykonywania działalności.',
      'Sprawdź aktualne zasady składania wniosku i podpisu elektronicznego.',
      'Zachowaj potwierdzenie wpisu i zweryfikuj dane w CEIDG.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'biz-koncesja-wniosek',
    category: 'Gospodarcze',
    title: 'Wniosek o udzielenie koncesji lub zezwolenia',
    description:
      'Wzór redakcyjny wniosku o koncesję lub zezwolenie. Zakres i warunki zależą od rodzaju działalności i przepisów odrębnych. Podstawa: art. 32, 37 i 41 Prawa przedsiębiorców.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/2018/646/text.pdf?type=T',
    sourceLabel: 'Prawo przedsiębiorców — tekst (ISAP)',
    license:
      'Treść redakcyjna ePapug; podstawa: tekst ustawy (akt prawny nieobjęty prawem autorskim).',
    legalBasis: [
      { actSlug: 'prawo-przedsiebiorcow', actShort: 'Prawo przedsiębiorców', article: '32' },
      { actSlug: 'prawo-przedsiebiorcow', actShort: 'Prawo przedsiębiorców', article: '37' },
      { actSlug: 'prawo-przedsiebiorcow', actShort: 'Prawo przedsiębiorców', article: '41' }
    ],
    authority: 'Organ koncesyjny lub organ zezwalający właściwy dla danego rodzaju działalności',
    deadline:
      'Termin rozpatrzenia wniosku zależy od przepisów odrębnych dla danej koncesji lub zezwolenia. Sprawdź aktualny przepis; Prawo przedsiębiorców nie ustanawia jednego terminu dla wszystkich spraw.',
    risk: 'high',
    attachments: [
      'Wniosek na urzędowym formularzu, jeżeli jest wymagany',
      'Dokumenty potwierdzające spełnienie warunków koncesji lub zezwolenia',
      'Zaświadczenia o niekaralności, jeżeli są wymagane',
      'Dowód uiszczenia opłaty',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    fields: [
      { id: 'nazwa', label: 'Firma przedsiębiorcy', hint: '', type: 'text', required: true },
      { id: 'siedziba', label: 'Siedziba', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'nip', label: 'NIP', hint: '', type: 'text', required: true },
      { id: 'krs', label: 'KRS', hint: 'Jeżeli przedsiębiorca jest wpisany do KRS.', type: 'text', required: false },
      { id: 'rodzajWniosku', label: 'Rodzaj wniosku', hint: 'Koncesja albo zezwolenie.', type: 'select', required: true, options: ['Koncesja', 'Zezwolenie'] },
      { id: 'rodzajDzialalnosci', label: 'Rodzaj działalności', hint: 'Opisz działalność objętą wnioskiem.', type: 'textarea', required: true },
      { id: 'organ', label: 'Organ', hint: 'Nazwa i adres organu koncesyjnego lub zezwalającego.', type: 'textarea', required: true },
      { id: 'uzasadnienie', label: 'Uzasadnienie i spełnienie warunków', hint: 'Wskaż dokumenty i okoliczności potwierdzające warunki.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ koncesyjny lub zezwalający')}

WNIOSEK O UDZIELENIE ${values.rodzajWniosku === 'Zezwolenie' ? 'ZEZWOLENIA' : 'KONCESJI'}

${
  values.rodzajWniosku === 'Zezwolenie'
    ? 'Na podstawie art. 41 ust. 1 Prawa przedsiębiorców wnoszę o udzielenie zezwolenia na wykonywanie działalności gospodarczej.'
    : 'Na podstawie art. 37 ust. 1 Prawa przedsiębiorców wnoszę o udzielenie koncesji na wykonywanie działalności gospodarczej.'
}

Dane przedsiębiorcy:
- firma: ${v(values, 'nazwa', 'firma przedsiębiorcy')};
- siedziba: ${v(values, 'siedziba', 'siedziba')};
- adres: ${v(values, 'adres', 'adres')};
- NIP: ${v(values, 'nip', 'NIP')};
- KRS: ${v(values, 'krs', 'KRS, jeżeli dotyczy')}.

Rodzaj działalności:
${v(values, 'rodzajDzialalnosci', 'rodzaj działalności')}

Uzasadnienie i spełnienie warunków:
${v(values, 'uzasadnienie', 'uzasadnienie i spełnienie warunków')}

Wskazuję, że zgodnie z art. 37 ust. 1 Prawa przedsiębiorców koncesja jest wymagana wyłącznie wtedy, gdy działalność nie może być wykonywana jako wolna albo po uzyskaniu wpisu do rejestru działalności regulowanej albo zezwolenia. Organ koncesyjny zamieszcza informację o warunkach uzyskania koncesji w Biuletynie Informacji Publicznej (art. 38 Prawa przedsiębiorców).

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: sprawdź przepisy odrębne dla danego rodzaju działalności, właściwy formularz, opłaty i termin rozpatrzenia wniosku. Złożenie wniosku nie oznacza udzielenia koncesji lub zezwolenia.${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy działalność rzeczywiście wymaga koncesji lub zezwolenia.',
      'Ustal właściwy organ i przepisy odrębne dla danej działalności.',
      'Przygotuj dokumenty potwierdzające spełnienie warunków.',
      'Sprawdź opłatę i urzędowy formularz wniosku.',
      'Zachowaj potwierdzenie złożenia i termin odpowiedzi organu.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'biz-rejestr-dzialalnosci-regulowanej',
    category: 'Gospodarcze',
    title: 'Wniosek o wpis do rejestru działalności regulowanej',
    description:
      'Wzór redakcyjny wniosku o wpis do rejestru działalności regulowanej wraz z oświadczeniem o spełnieniu warunków. Podstawa: art. 43 i 44 Prawa przedsiębiorców. Sprawdź przepisy odrębne dla danej działalności.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/2018/646/text.pdf?type=T',
    sourceLabel: 'Prawo przedsiębiorców — tekst (ISAP)',
    license:
      'Treść redakcyjna ePapug; podstawa: tekst ustawy (akt prawny nieobjęty prawem autorskim).',
    legalBasis: [
      { actSlug: 'prawo-przedsiebiorcow', actShort: 'Prawo przedsiębiorców', article: '43' },
      { actSlug: 'prawo-przedsiebiorcow', actShort: 'Prawo przedsiębiorców', article: '44' }
    ],
    authority: 'Organ prowadzący rejestr działalności regulowanej',
    deadline:
      'Termin wpisu zależy od przepisów odrębnych dla danej działalności. Sprawdź aktualny przepis; Prawo przedsiębiorców nie ustanawia jednego terminu dla wszystkich rejestrów.',
    risk: 'elevated',
    attachments: [
      'Oświadczenie o spełnieniu warunków wymaganych prawem',
      'Dokumenty wymagane przepisami odrębnymi',
      'Dowód opłaty, jeżeli jest wymagana',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    fields: [
      { id: 'nazwa', label: 'Firma przedsiębiorcy', hint: '', type: 'text', required: true },
      { id: 'siedziba', label: 'Siedziba', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'nip', label: 'NIP', hint: '', type: 'text', required: true },
      { id: 'rodzajDzialalnosci', label: 'Rodzaj działalności', hint: 'Wskaż działalność regulowaną.', type: 'textarea', required: true },
      { id: 'rejestr', label: 'Nazwa rejestru', hint: 'Rejestr działalności regulowanej właściwy dla działalności.', type: 'text', required: true },
      { id: 'organ', label: 'Organ prowadzący rejestr', hint: 'Nazwa i adres organu.', type: 'textarea', required: true },
      { id: 'oswiadczenie', label: 'Oświadczenie o spełnieniu warunków', hint: 'Opisz, jakie warunki spełniasz.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ prowadzący rejestr działalności regulowanej')}

WNIOSEK O WPIS DO REJESTRU DZIAŁALNOŚCI REGULOWANEJ

Na podstawie art. 43 ust. 1 i 2 Prawa przedsiębiorców wnoszę o wpis do ${v(values, 'rejestr', 'nazwa rejestru działalności regulowanej')}.

Dane przedsiębiorcy:
- firma: ${v(values, 'nazwa', 'firma przedsiębiorcy')};
- siedziba: ${v(values, 'siedziba', 'siedziba')};
- adres: ${v(values, 'adres', 'adres')};
- NIP: ${v(values, 'nip', 'NIP')}.

Rodzaj działalności:
${v(values, 'rodzajDzialalnosci', 'rodzaj działalności')}

Oświadczam, że spełniam warunki wymagane prawem do wykonywania tej działalności:
${v(values, 'oswiadczenie', 'oświadczenie o spełnieniu warunków')}

Wskazuję, że zgodnie z art. 43 ust. 1 Prawa przedsiębiorców działalność regulowaną można wykonywać po spełnieniu warunków określonych przepisami odrębnymi i po uzyskaniu wpisu do właściwego rejestru. Zgodnie z art. 44 ust. 1 Prawa przedsiębiorców wpis uprawnia do wykonywania działalności na terenie całego kraju i przez czas nieokreślony, chyba że przepisy odrębne stanowią inaczej.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: sprawdź przepisy odrębne dla danej działalności, urzędowy formularz, opłaty i skutki wpisu. Złożenie wniosku nie oznacza wpisu do rejestru.${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy działalność jest działalnością regulowaną.',
      'Ustal właściwy rejestr i organ prowadzący.',
      'Przygotuj oświadczenie o spełnieniu warunków i wymagane dokumenty.',
      'Sprawdź opłatę i urzędowy formularz.',
      'Zachowaj potwierdzenie złożenia i zweryfikuj wpis.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'biz-przeksztalcenie-wniosek',
    category: 'Gospodarcze',
    title: 'Zgłoszenie przekształcenia spółki — pismo przewodnie',
    description:
      'Wzór redakcyjny pisma przewodniego do zgłoszenia przekształcenia spółki. Podstawa: art. 551, 552, 556 i 557 KSH. Sprawdź plan przekształcenia i dokumenty wymagane dla spółki przekształconej.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/2000/1037/text.pdf?type=T',
    sourceLabel: 'Kodeks spółek handlowych — tekst (ISAP)',
    license:
      'Treść redakcyjna ePapug; podstawa: tekst ustawy (akt prawny nieobjęty prawem autorskim).',
    legalBasis: [
      { actSlug: 'ksh', actShort: 'KSH', article: '551' },
      { actSlug: 'ksh', actShort: 'KSH', article: '552' },
      { actSlug: 'ksh', actShort: 'KSH', article: '556' },
      { actSlug: 'ksh', actShort: 'KSH', article: '557' }
    ],
    authority: 'Sąd rejestrowy właściwy ze względu na siedzibę spółki przekształcanej',
    deadline:
      'Brak jednego terminu dla wszystkich przekształceń. Przekształcenie następuje z chwilą wpisu spółki przekształconej do rejestru (art. 552 KSH). Sprawdź terminy w planie przekształcenia i przepisach szczególnych.',
    risk: 'high',
    attachments: [
      'Plan przekształcenia wraz z załącznikami',
      'Uchwała o przekształceniu spółki',
      'Umowa lub statut spółki przekształconej',
      'Dokumenty powołania organów spółki przekształconej',
      'Sprawozdanie finansowe, jeżeli jest wymagane',
      'Dowód opłaty sądowej'
    ],
    fields: [
      { id: 'nazwaPrzeksztalcanej', label: 'Firma spółki przekształcanej', hint: '', type: 'text', required: true },
      { id: 'formaPrzeksztalcanej', label: 'Forma spółki przekształcanej', hint: 'np. spółka jawna, spółka z o.o.', type: 'text', required: true },
      { id: 'nazwaPrzeksztalconej', label: 'Firma spółki przekształconej', hint: '', type: 'text', required: true },
      { id: 'formaPrzeksztalconej', label: 'Forma spółki przekształconej', hint: 'np. spółka z o.o., spółka akcyjna.', type: 'text', required: true },
      { id: 'siedziba', label: 'Siedziba', hint: '', type: 'text', required: true },
      { id: 'krs', label: 'Numer KRS spółki przekształcanej', hint: '', type: 'text', required: true },
      { id: 'planData', label: 'Data planu przekształcenia', hint: '', type: 'date', required: true },
      { id: 'uchwalaData', label: 'Data uchwały o przekształceniu', hint: '', type: 'date', required: true },
      { id: 'sad', label: 'Sąd rejestrowy', hint: 'Nazwa i adres sądu.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'sad', 'sąd rejestrowy')}

PISMO PRZEWODNIE DO ZGŁOSZENIA PRZEKSZTAŁCENIA SPÓŁKI

Na podstawie art. 551 § 1 Kodeksu spółek handlowych zgłaszam przekształcenie spółki ${v(values, 'nazwaPrzeksztalcanej', 'firma spółki przekształcanej')} (${v(values, 'formaPrzeksztalcanej', 'forma spółki przekształcanej')}), wpisanej do rejestru pod numerem KRS ${v(values, 'krs', 'numer KRS')}, z siedzibą w ${v(values, 'siedziba', 'siedziba')}, w spółkę ${v(values, 'nazwaPrzeksztalconej', 'firma spółki przekształconej')} (${v(values, 'formaPrzeksztalconej', 'forma spółki przekształconej')}).

Plan przekształcenia sporządzono w dniu ${v(values, 'planData', 'data planu przekształcenia')}. Uchwałę o przekształceniu podjęto w dniu ${v(values, 'uchwalaData', 'data uchwały o przekształceniu')}.

Podstawa: przekształcenie wymaga sporządzenia planu przekształcenia, powzięcia uchwały o przekształceniu, powołania organów spółki przekształconej oraz dokonania wpisu do rejestru (art. 556 KSH). Plan przekształcenia przygotowuje zarząd albo wszyscy wspólnicy prowadzący sprawy spółki (art. 557 § 1 KSH). Spółka przekształcana staje się spółką przekształconą z chwilą wpisu spółki przekształconej do rejestru (art. 552 KSH).

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: sprawdź, czy przekształcenie wymaga opinii biegłego rewidenta, zgody organu lub dodatkowych dokumentów. Złożenie wniosku nie oznacza wpisu przekształcenia.${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy plan przekształcenia zawiera wymagane elementy.',
      'Zweryfikuj formę uchwały o przekształceniu i dokumenty organów.',
      'Ustal, czy potrzebna jest opinia biegłego rewidenta.',
      'Przygotuj dokumenty spółki przekształconej i opłatę sądową.',
      'Zachowaj potwierdzenie złożenia i śledź wpis w KRS.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'biz-interpretacja-pp',
    category: 'Gospodarcze',
    title: 'Wniosek o interpretację indywidualną prawa przedsiębiorców',
    description:
      'Wniosek o wydanie wyjaśnienia co do zakresu i sposobu stosowania przepisów, z których wynika obowiązek świadczenia daniny publicznej lub składek. Podstawa: art. 34 i 35 Prawa przedsiębiorców. To odrębny tryb od interpretacji podatkowej z Ordynacji podatkowej.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/2018/646/text.pdf?type=T',
    sourceLabel: 'Prawo przedsiębiorców — tekst (ISAP)',
    license:
      'Treść redakcyjna ePapug; podstawa: tekst ustawy (akt prawny nieobjęty prawem autorskim).',
    legalBasis: [
      { actSlug: 'prawo-przedsiebiorcow', actShort: 'Prawo przedsiębiorców', article: '34' },
      { actSlug: 'prawo-przedsiebiorcow', actShort: 'Prawo przedsiębiorców', article: '35' }
    ],
    authority: 'Właściwy organ lub właściwa państwowa jednostka organizacyjna',
    deadline:
      'Interpretację wydaje się bez zbędnej zwłoki, nie później niż w terminie 30 dni od wpływu kompletnego i opłaconego wniosku (art. 34 ust. 12 Prawa przedsiębiorców). Sprawdź aktualny stan prawny.',
    risk: 'elevated',
    attachments: [
      'Opis stanu faktycznego lub zdarzenia przyszłego',
      'Wskazanie przepisów objętych wnioskiem',
      'Dowód opłaty 40 zł, jeżeli została uiszczona',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    fields: [
      { id: 'nazwa', label: 'Firma przedsiębiorcy', hint: '', type: 'text', required: true },
      { id: 'nip', label: 'NIP', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres do korespondencji', hint: 'Jeżeli inny niż siedziba.', type: 'text', required: true },
      { id: 'organ', label: 'Organ', hint: 'Organ lub państwowa jednostka organizacyjna.', type: 'textarea', required: true },
      { id: 'przepisy', label: 'Przepisy objęte wnioskiem', hint: 'Wskaż konkretne artykuły i ustawę.', type: 'textarea', required: true },
      { id: 'stanFaktyczny', label: 'Stan faktyczny lub zdarzenie przyszłe', hint: 'Opisz wyczerpująco, bez ocen.', type: 'textarea', required: true },
      { id: 'pytanie', label: 'Pytanie', hint: 'Sformułuj jedno precyzyjne pytanie.', type: 'textarea', required: true },
      { id: 'stanowisko', label: 'Własne stanowisko', hint: 'Wskaż przepis i uzasadnienie.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'właściwy organ lub państwowa jednostka organizacyjna')}

WNIOSEK O WYDANIE INTERPRETACJI INDYWIDUALNEJ

Na podstawie art. 34 ust. 1 Prawa przedsiębiorców wnoszę o wydanie interpretacji indywidualnej w mojej indywidualnej sprawie.

Dane przedsiębiorcy:
- firma: ${v(values, 'nazwa', 'firma przedsiębiorcy')};
- NIP: ${v(values, 'nip', 'NIP')};
- adres do korespondencji: ${v(values, 'adres', 'adres do korespondencji')}.

Przepisy objęte wnioskiem:
${v(values, 'przepisy', 'przepisy objęte wnioskiem')}

Stan faktyczny lub zdarzenie przyszłe:
${v(values, 'stanFaktyczny', 'stan faktyczny lub zdarzenie przyszłe')}

Pytanie:
${v(values, 'pytanie', 'pytanie')}

Własne stanowisko:
${v(values, 'stanowisko', 'własne stanowisko')}

Wskazuję, że interpretacja indywidualna nie jest wiążąca dla przedsiębiorcy, ale przedsiębiorca nie może być obciążony sankcjami administracyjnymi, finansowymi lub karami w zakresie, w jakim zastosował się do uzyskanej interpretacji (art. 35 ust. 1 Prawa przedsiębiorców).

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: sprawdź, czy wniosek spełnia wymogi z art. 34 ust. 3 i 4 Prawa przedsiębiorców oraz czy wymagana jest opłata 40 zł (art. 34 ust. 6). Interpretacja nie gwarantuje korzystnego rozstrzygnięcia.${SIGN(values)}`,
    checklist: [
      'Wskaż konkretne przepisy, których interpretacji dotyczy wniosek.',
      'Opisz stan faktyczny wyczerpująco i bez ocen prawnych.',
      'Sformułuj własne stanowisko z uzasadnieniem.',
      'Sprawdź opłatę 40 zł i termin jej uiszczenia.',
      'Zachowaj potwierdzenie złożenia i termin odpowiedzi organu.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'pod-interpretacja-14b',
    category: 'Podatki',
    title: 'Wniosek o interpretację indywidualną (Ordynacja podatkowa)',
    description:
      'Wniosek do Dyrektora KIS o interpretację przepisów prawa podatkowego. Podstawa: art. 14b i 14d Ordynacji podatkowej; opłata z art. 14f. Wymaga wyczerpującego stanu faktycznego i własnego stanowiska (art. 14b § 3).',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1997/926/text.pdf?type=T',
    sourceLabel: 'Ordynacja podatkowa — tekst (ISAP)',
    license:
      'Treść redakcyjna ePapug; podstawa: tekst ustawy (akt prawny nieobjęty prawem autorskim).',
    legalBasis: [
      { actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '14b' },
      { actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '14d' },
      { actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '14f' }
    ],
    authority: 'Dyrektor Krajowej Informacji Skarbowej',
    deadline:
      'Interpretacja co do zasady w terminie 3 miesięcy od otrzymania wniosku (art. 14d § 1 Ordynacji podatkowej). Opłatę 40 zł wpłaca się w terminie 7 dni od złożenia wniosku (art. 14f § 1). Sprawdź aktualny stan prawny.',
    risk: 'high',
    attachments: [
      'Wniosek na wzorze urzędowym, jeżeli jest wymagany',
      'Opis stanu faktycznego lub zdarzenia przyszłego',
      'Własne stanowisko wraz z uzasadnieniem',
      'Dowód uiszczenia opłaty 40 zł',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    fields: [
      { id: 'nazwa', label: 'Imię i nazwisko / firma', hint: '', type: 'text', required: true },
      { id: 'nip', label: 'NIP', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: 'Adres do korespondencji.', type: 'text', required: true },
      { id: 'przepisy', label: 'Przepisy objęte wnioskiem', hint: 'Wskaż ustawę i artykuły.', type: 'textarea', required: true },
      { id: 'stanFaktyczny', label: 'Stan faktyczny lub zdarzenie przyszłe', hint: 'Opisz wyczerpująco, bez ocen.', type: 'textarea', required: true },
      { id: 'pytanie', label: 'Pytanie', hint: 'Jedno precyzyjne pytanie podatkowe.', type: 'textarea', required: true },
      { id: 'stanowisko', label: 'Własne stanowisko', hint: 'Wskaż przepis i uzasadnienie.', type: 'textarea', required: true },
      { id: 'oswiadczenie', label: 'Oświadczenie z art. 14b § 4', hint: 'Potwierdź brak toczącego się postępowania w tym zakresie.', type: 'checkbox', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

Dyrektor Krajowej Informacji Skarbowej

WNIOSEK O WYDANIE INTERPRETACJI INDYWIDUALNEJ

Na podstawie art. 14b § 1 Ordynacji podatkowej wnoszę o wydanie interpretacji indywidualnej przepisów prawa podatkowego.

Dane wnioskodawcy:
- imię i nazwisko / firma: ${v(values, 'nazwa', 'imię i nazwisko / firma')};
- NIP: ${v(values, 'nip', 'NIP')};
- adres: ${v(values, 'adres', 'adres')}.

Przepisy objęte wnioskiem:
${v(values, 'przepisy', 'przepisy objęte wnioskiem')}

Stan faktyczny lub zdarzenie przyszłe:
${v(values, 'stanFaktyczny', 'stan faktyczny lub zdarzenie przyszłe')}

Pytanie:
${v(values, 'pytanie', 'pytanie')}

Własne stanowisko:
${v(values, 'stanowisko', 'własne stanowisko')}

Oświadczam, że elementy stanu faktycznego objęte wnioskiem w dniu jego złożenia nie są przedmiotem toczącego się postępowania podatkowego, kontroli podatkowej, kontroli celno-skarbowej oraz że w tym zakresie sprawa nie została rozstrzygnięta co do istoty w decyzji lub postanowieniu organu podatkowego (art. 14b § 4 Ordynacji podatkowej).

Wnoszę o wydanie interpretacji w terminie określonym w art. 14d § 1 Ordynacji podatkowej. Opłatę w wysokości 40 zł uiściłem / uiszczę w terminie 7 dni od złożenia wniosku (art. 14f § 1 Ordynacji podatkowej).

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: sprawdź, czy wniosek nie dotyczy przepisów wyłączonych z interpretacji (art. 14b § 2a i § 5 Ordynacji podatkowej). Interpretacja nie gwarantuje korzystnego rozstrzygnięcia.${SIGN(values)}`,
    checklist: [
      'Opisz stan faktyczny lub zdarzenie przyszłe wyczerpująco.',
      'Zadaj jedno precyzyjne pytanie i wskaż przepisy.',
      'Przedstaw własne stanowisko z uzasadnieniem.',
      'Złóż oświadczenie z art. 14b § 4 Ordynacji podatkowej.',
      'Sprawdź opłatę 40 zł i termin jej uiszczenia.',
      'Zachowaj potwierdzenie złożenia wniosku.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'pod-korekta-81',
    category: 'Podatki',
    title: 'Korekta deklaracji podatkowej — pismo przewodnie',
    description:
      'Pismo przewodnie do korekty deklaracji. Podstawa: art. 81 i 81b Ordynacji podatkowej. Korektę składa się przez złożenie korygującej deklaracji; sprawdź, czy nie trwa postępowanie lub kontrola w tym zakresie.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1997/926/text.pdf?type=T',
    sourceLabel: 'Ordynacja podatkowa — tekst (ISAP)',
    license:
      'Treść redakcyjna ePapug; podstawa: tekst ustawy (akt prawny nieobjęty prawem autorskim).',
    legalBasis: [
      { actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '81' },
      { actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '81b' }
    ],
    authority: 'Organ podatkowy, do którego złożono deklarację',
    deadline:
      'Brak jednego terminu na korektę. Uprawnienie do korekty ulega zawieszeniu na czas trwania postępowania podatkowego lub kontroli podatkowej w zakresie objętym tym postępowaniem lub kontrolą (art. 81b § 1 pkt 1 Ordynacji podatkowej). Sprawdź aktualny przepis.',
    risk: 'elevated',
    attachments: [
      'Korygująca deklaracja',
      'Uzasadnienie korekty',
      'Dokumenty potwierdzające zmianę',
      'Dowód złożenia korekty'
    ],
    fields: [
      { id: 'nazwa', label: 'Imię i nazwisko / firma', hint: '', type: 'text', required: true },
      { id: 'nip', label: 'NIP', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ podatkowy', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'deklaracja', label: 'Rodzaj deklaracji', hint: 'np. VAT-7, PIT-36, CIT-8.', type: 'text', required: true },
      { id: 'okres', label: 'Okres rozliczeniowy', hint: 'Miesiąc, kwartał lub rok.', type: 'text', required: true },
      { id: 'kwotaPrzed', label: 'Kwota przed korektą', hint: 'Wartość wynikająca z deklaracji pierwotnej.', type: 'text', required: true },
      { id: 'kwotaPo', label: 'Kwota po korekcie', hint: 'Wartość po zmianie.', type: 'text', required: true },
      { id: 'powod', label: 'Powód korekty', hint: 'Opisz błąd i jego skutek.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ podatkowy')}

PISMO PRZEWODNIE DO KOREKTY DEKLARACJI

Na podstawie art. 81 § 1 Ordynacji podatkowej koryguję uprzednio złożoną deklarację ${v(values, 'deklaracja', 'rodzaj deklaracji')} za okres ${v(values, 'okres', 'okres rozliczeniowy')}.

Dane wnioskodawcy:
- imię i nazwisko / firma: ${v(values, 'nazwa', 'imię i nazwisko / firma')};
- NIP: ${v(values, 'nip', 'NIP')}.

Kwota przed korektą: ${v(values, 'kwotaPrzed', 'kwota przed korektą')}.
Kwota po korekcie: ${v(values, 'kwotaPo', 'kwota po korekcie')}.

Powód korekty:
${v(values, 'powod', 'powód korekty')}

Korekta następuje przez złożenie korygującej deklaracji (art. 81 § 2 Ordynacji podatkowej). Wskazuję, że uprawnienie do korekty ulega zawieszeniu na czas trwania postępowania podatkowego lub kontroli podatkowej w zakresie objętym tym postępowaniem lub kontrolą (art. 81b § 1 pkt 1 Ordynacji podatkowej).

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: korekta nie zawsze usuwa obowiązku zapłaty odsetek za zwłokę. Sprawdź skutki podatkowe korekty w swoim stanie faktycznym.${SIGN(values)}`,
    checklist: [
      'Ustal prawidłowe kwoty i okres rozliczeniowy.',
      'Sprawdź, czy nie trwa kontrola lub postępowanie w tym zakresie.',
      'Złóż korygującą deklarację w tym samym trybie co deklarację pierwotną.',
      'Dołącz uzasadnienie i dokumenty potwierdzające.',
      'Zachowaj potwierdzenie złożenia korekty.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'pod-zwrot-vat',
    category: 'Podatki',
    title: 'Wniosek o stwierdzenie i zwrot nadpłaty VAT',
    description:
      'Wzór redakcyjny pisma dotyczącego zwrotu nadpłaty VAT. Podstawową formą jest rozliczenie w deklaracji VAT; sprawdź art. 87 ustawy o VAT (poza korpusem). Podstawa: art. 72, 75 i 77 Ordynacji podatkowej.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1997/926/text.pdf?type=T',
    sourceLabel: 'Ordynacja podatkowa — tekst (ISAP)',
    license:
      'Treść redakcyjna ePapug; podstawa: tekst ustawy (akt prawny nieobjęty prawem autorskim).',
    legalBasis: [
      { actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '72' },
      { actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '75' },
      { actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '77' }
    ],
    authority: 'Naczelnik urzędu skarbowego właściwy w sprawie podatku VAT',
    deadline:
      'Termin i tryb zwrotu nadpłaty VAT określa art. 87 ustawy o VAT — sprawdź aktualny przepis. Ordynacja podatkowa wskazuje m.in. 30 dni od wydania decyzji stwierdzającej nadpłatę lub określającej jej wysokość (art. 77 § 1 pkt 2), chyba że przepis szczególny stanowi inaczej.',
    risk: 'high',
    attachments: [
      'Kopia deklaracji VAT za okres objęty wnioskiem',
      'Uzasadnienie powstania nadpłaty',
      'Dokumenty potwierdzające wysokość nadpłaty',
      'Kopia korekty deklaracji, jeżeli była składana',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    fields: [
      { id: 'nazwa', label: 'Imię i nazwisko / firma', hint: '', type: 'text', required: true },
      { id: 'nip', label: 'NIP', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Urząd skarbowy', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'okres', label: 'Okres rozliczeniowy', hint: 'Miesiąc lub kwartał.', type: 'text', required: true },
      { id: 'deklaracja', label: 'Rodzaj deklaracji', hint: 'np. VAT-7, VAT-7K.', type: 'text', required: true },
      { id: 'kwota', label: 'Kwota nadpłaty', hint: 'Wysokość kwoty do zwrotu.', type: 'text', required: true },
      { id: 'uzasadnienie', label: 'Uzasadnienie', hint: 'Wyjaśnij, z czego wynika nadpłata.', type: 'textarea', required: true },
      { id: 'rachunek', label: 'Rachunek bankowy', hint: 'Numer rachunku do zwrotu.', type: 'text', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'urząd skarbowy')}

WNIOSEK O STWIERDZENIE I ZWROT NADPŁATY VAT

Na podstawie art. 72 § 1 pkt 1 i art. 75 § 1 Ordynacji podatkowej wnoszę o stwierdzenie nadpłaty w podatku od towarów i usług za okres ${v(values, 'okres', 'okres rozliczeniowy')} w kwocie ${v(values, 'kwota', 'kwota nadpłaty')}.

Dane wnioskodawcy:
- imię i nazwisko / firma: ${v(values, 'nazwa', 'imię i nazwisko / firma')};
- NIP: ${v(values, 'nip', 'NIP')};
- deklaracja: ${v(values, 'deklaracja', 'rodzaj deklaracji')}.

Uzasadnienie:
${v(values, 'uzasadnienie', 'uzasadnienie')}

Wnoszę o zwrot nadpłaty na rachunek bankowy: ${v(values, 'rachunek', 'rachunek bankowy')}.

Wskazuję, że jeżeli z przepisów prawa podatkowego wynika obowiązek złożenia deklaracji, do wniosku o stwierdzenie nadpłaty dołącza się skorygowaną deklarację (art. 75 § 3 Ordynacji podatkowej). Zwrot nadpłaty następuje w terminie określonym w art. 77 Ordynacji podatkowej, z zastrzeżeniem odrębnego trybu dla podatku VAT.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: dla podatku VAT podstawowe znaczenie ma rozliczenie nadwyżki podatku naliczonego nad należnym w deklaracji oraz art. 87 ustawy o VAT — sprawdź aktualny przepis. Ten wzór nie zastępuje deklaracji i nie gwarantuje zwrotu.${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy nadpłata wynika z deklaracji VAT i jest prawidłowo wykazana.',
      'Ustal, czy konieczna jest korekta deklaracji.',
      'Przygotuj dokumenty potwierdzające wysokość nadpłaty.',
      'Sprawdź odrębny tryb i termin zwrotu VAT w art. 87 ustawy o VAT.',
      'Zachowaj potwierdzenie złożenia wniosku i deklaracji.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'pod-zaswiadczenie-306a',
    category: 'Podatki',
    title: 'Wniosek o wydanie zaświadczenia podatkowego',
    description:
      'Wniosek o zaświadczenie o stanie faktycznym lub prawnym. Podstawa: art. 306a Ordynacji podatkowej. Wskaż, jaki fakt ma potwierdzić zaświadczenie i dlaczego masz w tym interes prawny.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1997/926/text.pdf?type=T',
    sourceLabel: 'Ordynacja podatkowa — tekst (ISAP)',
    license:
      'Treść redakcyjna ePapug; podstawa: tekst ustawy (akt prawny nieobjęty prawem autorskim).',
    legalBasis: [{ actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '306a' }],
    authority: 'Organ podatkowy właściwy w sprawie',
    deadline:
      'Zaświadczenie wydaje się bez zbędnej zwłoki, nie później niż w terminie 7 dni od złożenia wniosku (art. 306a § 5 Ordynacji podatkowej), chyba że przepis stanowi inaczej.',
    risk: 'standard',
    attachments: [
      'Dowód uiszczenia opłaty skarbowej, jeżeli jest wymagana',
      'Dokumenty potwierdzające okoliczności',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    fields: [
      { id: 'nazwa', label: 'Imię i nazwisko / firma', hint: '', type: 'text', required: true },
      { id: 'nip', label: 'NIP', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ podatkowy', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'zaswiadczenie', label: 'Jakie zaświadczenie', hint: 'Opisz dokładnie treść zaświadczenia.', type: 'textarea', required: true },
      { id: 'cel', label: 'Cel i interes prawny', hint: 'Wyjaśnij, do czego potrzebne jest zaświadczenie.', type: 'textarea', required: true },
      { id: 'podstawa', label: 'Podstawa wymogu', hint: 'Przepis, który wymaga zaświadczenia, jeżeli istnieje.', type: 'text', required: false },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ podatkowy')}

WNIOSEK O WYDANIE ZAŚWIADCZENIA

Na podstawie art. 306a § 1 Ordynacji podatkowej wnoszę o wydanie zaświadczenia potwierdzającego stan faktyczny lub prawny.

Zakres zaświadczenia:
${v(values, 'zaswiadczenie', 'zakres zaświadczenia')}

Cel i interes prawny:
${v(values, 'cel', 'cel i interes prawny')}

Podstawa wymogu zaświadczenia: ${v(values, 'podstawa', 'przepis wymagający zaświadczenia, jeżeli istnieje')}.

Dane wnioskodawcy:
- imię i nazwisko / firma: ${v(values, 'nazwa', 'imię i nazwisko / firma')};
- NIP: ${v(values, 'nip', 'NIP')};
- adres: ${v(values, 'adres', 'adres')}.

Wskazuję, że zaświadczenie potwierdza stan faktyczny lub prawny istniejący w dniu jego wydania (art. 306a § 3 Ordynacji podatkowej) i jest wydawane w granicach żądania wnioskodawcy (art. 306a § 4).

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: sprawdź, czy wymagana jest opłata skarbowa i czy zaświadczenie nie jest wydawane w innym trybie.${SIGN(values)}`,
    checklist: [
      'Opisz dokładnie, jaki fakt ma potwierdzić zaświadczenie.',
      'Wskaż cel i interes prawny.',
      'Sprawdź, czy wymagana jest opłata skarbowa.',
      'Dołącz dokumenty potwierdzające okoliczności.',
      'Zachowaj potwierdzenie złożenia wniosku.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'pod-odwolanie-220',
    category: 'Podatki',
    title: 'Odwołanie od decyzji podatkowej',
    description:
      'Odwołanie od decyzji organu podatkowego pierwszej instancji. Podstawa: art. 220, 222 i 223 Ordynacji podatkowej. Wskaż zarzuty, istotę i zakres żądania oraz dowody.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1997/926/text.pdf?type=T',
    sourceLabel: 'Ordynacja podatkowa — tekst (ISAP)',
    license:
      'Treść redakcyjna ePapug; podstawa: tekst ustawy (akt prawny nieobjęty prawem autorskim).',
    legalBasis: [
      { actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '220' },
      { actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '222' },
      { actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '223' }
    ],
    authority: 'Organ podatkowy wyższego stopnia, za pośrednictwem organu, który wydał decyzję',
    deadline:
      '14 dni od dnia doręczenia decyzji stronie (art. 223 § 2 pkt 1 Ordynacji podatkowej). Sprawdź, czy nie zachodzi termin szczególny.',
    risk: 'high',
    attachments: [
      'Kopia decyzji',
      'Dowód doręczenia decyzji',
      'Dowody i dokumenty uzasadniające zarzuty',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    fields: [
      { id: 'nazwa', label: 'Imię i nazwisko / firma', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ, który wydał decyzję', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura decyzji', hint: '', type: 'text', required: true },
      { id: 'dataDecyzji', label: 'Data decyzji', hint: '', type: 'date', required: true },
      { id: 'dataDoreczenia', label: 'Data doręczenia', hint: 'Od tej daty liczy się 14 dni.', type: 'date', required: true },
      { id: 'zarzuty', label: 'Zarzuty', hint: 'Wskaż konkretne błędy ustaleń lub naruszenia przepisów.', type: 'textarea', required: true },
      { id: 'zadanie', label: 'Żądanie', hint: 'np. uchylenie, zmiana decyzji.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ, który wydał decyzję')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura decyzji')}

ODWOŁANIE OD DECYZJI PODATKOWEJ

Na podstawie art. 220 § 1 i art. 223 § 1 Ordynacji podatkowej wnoszę odwołanie od decyzji z dnia ${v(values, 'dataDecyzji', 'data decyzji')}, sygn. ${v(values, 'sygnatura', 'sygnatura decyzji')}, doręczonej mi w dniu ${v(values, 'dataDoreczenia', 'data doręczenia')}.

Zarzuty:
${v(values, 'zarzuty', 'zarzuty')}

Żądanie:
${v(values, 'zadanie', 'żądanie')}

Odwołanie zawiera zarzuty przeciw decyzji, określa istotę i zakres żądania oraz wskazuje dowody uzasadniające to żądanie (art. 222 Ordynacji podatkowej).

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: odwołanie wnosi się do organu odwoławczego za pośrednictwem organu, który wydał decyzję, w terminie 14 dni od doręczenia (art. 223 § 1 i § 2 pkt 1 Ordynacji podatkowej). Sprawdź pouczenie w decyzji.${SIGN(values)}`,
    checklist: [
      'Sprawdź datę doręczenia decyzji i licz termin 14 dni.',
      'Wskaż konkretne zarzuty, a nie ogólne niezadowolenie.',
      'Sformułuj żądanie: uchylenie albo zmiana decyzji.',
      'Dołącz dowody uzasadniające zarzuty.',
      'Złóż odwołanie za pośrednictwem organu pierwszej instancji.',
      'Zachowaj potwierdzenie złożenia lub nadania.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current',
    caseAnchors: [NSA_II_FSK_1897_23]
  },
  {
    id: 'pod-raty-67a',
    category: 'Podatki',
    title: 'Wniosek o rozłożenie zaległości podatkowej na raty',
    description:
      'Wniosek o ulgę w spłacie zobowiązania podatkowego. Podstawa: art. 67a § 1 pkt 2 i art. 67b Ordynacji podatkowej. Uzasadnij ważny interes podatnika lub interes publiczny.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1997/926/text.pdf?type=T',
    sourceLabel: 'Ordynacja podatkowa — tekst (ISAP)',
    license:
      'Treść redakcyjna ePapug; podstawa: tekst ustawy (akt prawny nieobjęty prawem autorskim).',
    legalBasis: [
      { actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '67a' },
      { actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '67b' }
    ],
    authority: 'Organ podatkowy właściwy w sprawie zobowiązania',
    deadline:
      'Brak sztywnego terminu. Złóż wniosek przed upływem terminu płatności lub niezwłocznie po powstaniu zaległości. Sprawdź aktualny przepis.',
    risk: 'elevated',
    attachments: [
      'Uzasadnienie ważnego interesu podatnika lub interesu publicznego',
      'Dokumenty o sytuacji finansowej',
      'Proponowany harmonogram spłat',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    fields: [
      { id: 'nazwa', label: 'Imię i nazwisko / firma', hint: '', type: 'text', required: true },
      { id: 'nip', label: 'NIP', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ podatkowy', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'zobowiazanie', label: 'Rodzaj zobowiązania', hint: 'np. VAT, PIT, CIT, składki.', type: 'text', required: true },
      { id: 'kwota', label: 'Kwota zaległości', hint: 'Wskaż kwotę główną i odsetki.', type: 'text', required: true },
      { id: 'harmonogram', label: 'Proponowany harmonogram', hint: 'Liczba rat i terminy.', type: 'textarea', required: true },
      { id: 'uzasadnienie', label: 'Uzasadnienie', hint: 'Opisz sytuację i ważny interes.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ podatkowy')}

WNIOSEK O ROZŁOŻENIE ZALEGŁOŚCI PODATKOWEJ NA RATY

Na podstawie art. 67a § 1 pkt 2 Ordynacji podatkowej wnoszę o rozłożenie na raty zapłaty zaległości podatkowej wraz z odsetkami za zwłokę.

Dane wnioskodawcy:
- imię i nazwisko / firma: ${v(values, 'nazwa', 'imię i nazwisko / firma')};
- NIP: ${v(values, 'nip', 'NIP')};
- rodzaj zobowiązania: ${v(values, 'zobowiazanie', 'rodzaj zobowiązania')};
- kwota zaległości: ${v(values, 'kwota', 'kwota zaległości')}.

Proponowany harmonogram:
${v(values, 'harmonogram', 'proponowany harmonogram')}

Uzasadnienie:
${v(values, 'uzasadnienie', 'uzasadnienie')}

Wskazuję, że zgodnie z art. 67a § 1 Ordynacji podatkowej organ podatkowy może udzielić ulgi w przypadkach uzasadnionych ważnym interesem podatnika lub interesem publicznym. Złożenie wniosku nie oznacza automatycznego udzielenia ulgi.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: sprawdź ograniczenia z art. 67b Ordynacji podatkowej, jeżeli ulga może stanowić pomoc publiczną lub pomoc de minimis. Sprawdź również, czy w Twojej sprawie możliwe jest wstrzymanie czynności egzekucyjnych — sam wniosek nie gwarantuje wstrzymania.${SIGN(values)}`,
    checklist: [
      'Ustal kwotę zaległości i odsetek.',
      'Przygotuj realny harmonogram spłat.',
      'Opisz ważny interes podatnika lub interes publiczny.',
      'Sprawdź ograniczenia z art. 67b Ordynacji podatkowej.',
      'Zachowaj potwierdzenie złożenia wniosku.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'pod-umorzenie-67a',
    category: 'Podatki',
    title: 'Wniosek o umorzenie zaległości podatkowej',
    description:
      'Wniosek o umorzenie zaległości, odsetek lub opłaty prolongacyjnej. Podstawa: art. 67a § 1 pkt 3 i art. 67b Ordynacji podatkowej. Uzasadnij ważny interes podatnika lub interes publiczny.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1997/926/text.pdf?type=T',
    sourceLabel: 'Ordynacja podatkowa — tekst (ISAP)',
    license:
      'Treść redakcyjna ePapug; podstawa: tekst ustawy (akt prawny nieobjęty prawem autorskim).',
    legalBasis: [
      { actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '67a' },
      { actSlug: 'ordynacja-podatkowa', actShort: 'Ordynacja podatkowa', article: '67b' }
    ],
    authority: 'Organ podatkowy właściwy w sprawie zobowiązania',
    deadline:
      'Brak sztywnego terminu. Złóż wniosek przed podjęciem egzekucji lub niezwłocznie po powstaniu zaległości. Sprawdź aktualny przepis.',
    risk: 'high',
    attachments: [
      'Uzasadnienie ważnego interesu podatnika lub interesu publicznego',
      'Dokumenty o sytuacji finansowej i rodzinnej',
      'Zaświadczenia o dochodach',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    fields: [
      { id: 'nazwa', label: 'Imię i nazwisko / firma', hint: '', type: 'text', required: true },
      { id: 'nip', label: 'NIP', hint: '', type: 'text', required: true },
      { id: 'organ', label: 'Organ podatkowy', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'zobowiazanie', label: 'Rodzaj zobowiązania', hint: 'np. VAT, PIT, CIT.', type: 'text', required: true },
      { id: 'kwota', label: 'Kwota zaległości', hint: 'Kwota główna, odsetki i opłata prolongacyjna.', type: 'text', required: true },
      { id: 'uzasadnienie', label: 'Uzasadnienie', hint: 'Opisz sytuację i ważny interes.', type: 'textarea', required: true },
      { id: 'oswiadczenie', label: 'Oświadczenie o prawdziwości danych', hint: 'Potwierdź, że dane są zgodne z prawdą.', type: 'checkbox', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'organ podatkowy')}

WNIOSEK O UMORZENIE ZALEGŁOŚCI PODATKOWEJ

Na podstawie art. 67a § 1 pkt 3 Ordynacji podatkowej wnoszę o umorzenie w całości / w części zaległości podatkowej, odsetek za zwłokę lub opłaty prolongacyjnej.

Dane wnioskodawcy:
- imię i nazwisko / firma: ${v(values, 'nazwa', 'imię i nazwisko / firma')};
- NIP: ${v(values, 'nip', 'NIP')};
- rodzaj zobowiązania: ${v(values, 'zobowiazanie', 'rodzaj zobowiązania')};
- kwota zaległości: ${v(values, 'kwota', 'kwota zaległości')}.

Uzasadnienie:
${v(values, 'uzasadnienie', 'uzasadnienie')}

Wskazuję, że umorzenie zaległości podatkowej powoduje również umorzenie odsetek za zwłokę w całości lub w takiej części, w jakiej została umorzona zaległość podatkowa (art. 67a § 2 Ordynacji podatkowej).

Oświadczam, że dane przedstawione we wniosku i załącznikach są zgodne z prawdą.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: organ podatkowy może udzielić ulgi, ale nie ma obowiązku jej uwzględnienia. Sprawdź ograniczenia z art. 67b Ordynacji podatkowej i aktualne przepisy o pomocy publicznej.${SIGN(values)}`,
    checklist: [
      'Ustal dokładną kwotę zaległości, odsetek i opłaty prolongacyjnej.',
      'Opisz ważny interes podatnika lub interes publiczny.',
      'Dołącz dokumenty o sytuacji finansowej.',
      'Sprawdź ograniczenia z art. 67b Ordynacji podatkowej.',
      'Zachowaj potwierdzenie złożenia wniosku.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'kons-reklamacja-7a',
    category: 'Konsument',
    title: 'Reklamacja konsumencka — niezgodność towaru z umową',
    description:
      'Reklamacja towaru konsumenckiego. Podstawa: art. 7a, 43a, 43c i 43d ustawy o prawach konsumenta. Wskaż wadę, żądanie i dowody. Sprawdź, czy nie upłynął termin odpowiedzialności.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/2014/827/text.pdf?type=T',
    sourceLabel: 'Ustawa o prawach konsumenta — tekst (ISAP)',
    license:
      'Treść redakcyjna ePapug; podstawa: tekst ustawy (akt prawny nieobjęty prawem autorskim).',
    legalBasis: [
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '7a' },
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '43a' },
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '43c' },
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '43d' }
    ],
    authority: 'Sprzedawca / przedsiębiorca',
    deadline:
      'Przedsiębiorca ma 14 dni na odpowiedź na reklamację (art. 7a ust. 1 ustawy o prawach konsumenta); brak odpowiedzi w terminie oznacza uznanie reklamacji (art. 7a ust. 2). Odpowiedzialność za brak zgodności co do zasady 2 lata od dostarczenia towaru (art. 43c ust. 1). Sprawdź aktualny stan prawny.',
    risk: 'elevated',
    attachments: [
      'Dowód zakupu',
      'Zdjęcia lub opis wady',
      'Korespondencja ze sprzedawcą',
      'Protokół serwisowy, jeżeli istnieje'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'sprzedawca', label: 'Sprzedawca', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'towar', label: 'Towar', hint: 'Nazwa i model.', type: 'text', required: true },
      { id: 'dataZakupu', label: 'Data zakupu', hint: '', type: 'date', required: true },
      { id: 'cena', label: 'Cena', hint: '', type: 'text', required: true },
      { id: 'wada', label: 'Opis wady', hint: 'Kiedy się ujawniła i na czym polega.', type: 'textarea', required: true },
      { id: 'zadanie', label: 'Żądanie', hint: 'np. naprawa, wymiana, obniżenie ceny.', type: 'select', required: true, options: ['Naprawa', 'Wymiana', 'Obniżenie ceny', 'Odstąpienie od umowy'] },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'sprzedawca', 'sprzedawca')}

REKLAMACJA KONSUMENCKA

Na podstawie art. 7a ust. 1 i art. 43a ustawy o prawach konsumenta reklamuję towar: ${v(values, 'towar', 'towar')}, zakupiony w dniu ${v(values, 'dataZakupu', 'data zakupu')} za ${v(values, 'cena', 'cena')}.

Opis wady:
${v(values, 'wada', 'opis wady')}

Żądanie: ${v(values, 'zadanie', 'żądanie')}.

Wskazuję, że towar jest niezgodny z umową. Przedsiębiorca ponosi odpowiedzialność za brak zgodności towaru z umową istniejący w chwili jego dostarczenia i ujawniony w ciągu dwóch lat od tej chwili, chyba że termin przydatności towaru do użycia jest dłuższy (art. 43c ust. 1 ustawy o prawach konsumenta).

Proszę o odpowiedź na reklamację w terminie 14 dni od jej otrzymania (art. 7a ust. 1 ustawy o prawach konsumenta). Jeżeli przedsiębiorca nie udzieli odpowiedzi w tym terminie, ustawa przewiduje skutek określony w art. 7a ust. 2.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: reklamacja nie jest gwarancją. Sprawdź, czy żądanie odpowiada przesłankom z art. 43d lub art. 43e ustawy o prawach konsumenta.${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy występujesz jako konsument.',
      'Opisz wadę i wskaż moment jej ujawnienia.',
      'Wybierz żądanie zgodne z art. 43d lub art. 43e.',
      'Dołącz dowód zakupu i zdjęcia wady.',
      'Zachowaj kopię reklamacji i dowód wysłania.',
      'Zanotuj termin 14 dni na odpowiedź przedsiębiorcy.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current',
    caseAnchors: [SR_RADOM_I_C_291_24]
  },
  {
    id: 'kons-odstapienie-27',
    category: 'Konsument',
    title: 'Odstąpienie od umowy zawartej na odległość',
    description:
      'Oświadczenie o odstąpieniu od umowy na odległość lub poza lokalem. Podstawa: art. 27, 28, 30 i 38 ustawy o prawach konsumenta. Sprawdź wyłączenia z art. 38.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/2014/827/text.pdf?type=T',
    sourceLabel: 'Ustawa o prawach konsumenta — tekst (ISAP)',
    license:
      'Treść redakcyjna ePapug; podstawa: tekst ustawy (akt prawny nieobjęty prawem autorskim).',
    legalBasis: [
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '27' },
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '28' },
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '30' },
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '38' }
    ],
    authority: 'Przedsiębiorca (sprzedawca / usługodawca)',
    deadline:
      '14 dni od dnia, w którym rozpoczął się bieg terminu (art. 27 ust. 1 i art. 28 ustawy o prawach konsumenta); w przypadku umowy poza lokalem podczas nieumówionej wizyty — 30 dni (art. 27 ust. 2). Do zachowania terminu wystarczy wysłanie oświadczenia przed jego upływem (art. 30 ust. 2). Sprawdź aktualny stan prawny.',
    risk: 'elevated',
    attachments: [
      'Kopia umowy lub potwierdzenie zamówienia',
      'Dowód zakupu',
      'Formularz odstąpienia, jeżeli został użyty',
      'Dowód wysłania oświadczenia'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'sprzedawca', label: 'Przedsiębiorca', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'umowa', label: 'Przedmiot umowy', hint: 'Towar lub usługa.', type: 'text', required: true },
      { id: 'dataUmowy', label: 'Data zawarcia umowy', hint: '', type: 'date', required: true },
      { id: 'sposobZawarcia', label: 'Sposób zawarcia', hint: 'np. sklep internetowy, telefon, wizyta poza lokalem.', type: 'select', required: true, options: ['Na odległość', 'Poza lokalem przedsiębiorstwa', 'Nieumówiona wizyta w miejscu zamieszkania'] },
      { id: 'zamowienie', label: 'Numer zamówienia / umowy', hint: 'Jeżeli istnieje.', type: 'text', required: false },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'sprzedawca', 'przedsiębiorca')}

OŚWIADCZENIE O ODSTĄPIENIU OD UMOWY

Na podstawie art. 27 ust. 1 ustawy o prawach konsumenta odstępuję od umowy dotyczącej: ${v(values, 'umowa', 'przedmiot umowy')}, zawartej w dniu ${v(values, 'dataUmowy', 'data zawarcia umowy')} w trybie: ${v(values, 'sposobZawarcia', 'sposób zawarcia umowy')}.

Numer zamówienia / umowy: ${v(values, 'zamowienie', 'numer zamówienia / umowy')}.

Nie podaję przyczyny odstąpienia. Oświadczenie składam w terminie określonym w art. 27 ustawy o prawach konsumenta. Bieg terminu reguluje art. 28, a do zachowania terminu wystarczy wysłanie oświadczenia przed jego upływem (art. 30 ust. 2).

Wnoszę o zwrot wszystkich otrzymanych ode mnie świadczeń, zgodnie z przepisami ustawy o prawach konsumenta.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: sprawdź, czy umowa nie jest objęta wyłączeniem z art. 38 ustawy o prawach konsumenta. To oświadczenie nie gwarantuje zwrotu środków — przedsiębiorca może zakwestionować jego skuteczność.${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy umowa została zawarta na odległość lub poza lokalem.',
      'Zweryfikuj wyłączenia z art. 38 ustawy o prawach konsumenta.',
      'Ustal datę rozpoczęcia biegu terminu.',
      'Wyślij oświadczenie przed upływem terminu i zachowaj dowód.',
      'Nie zwracaj towaru bez sprawdzenia zasad i kosztów zwrotu.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'kons-naprawa-wymiana',
    category: 'Konsument',
    title: 'Żądanie naprawy lub wymiany towaru',
    description:
      'Żądanie doprowadzenia towaru do zgodności z umową. Podstawa: art. 43a, 43b, 43c i 43d ustawy o prawach konsumenta. Wskaż wybrane żądanie i umożliw przedsiębiorcy ocenę wady.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/2014/827/text.pdf?type=T',
    sourceLabel: 'Ustawa o prawach konsumenta — tekst (ISAP)',
    license:
      'Treść redakcyjna ePapug; podstawa: tekst ustawy (akt prawny nieobjęty prawem autorskim).',
    legalBasis: [
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '43a' },
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '43b' },
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '43c' },
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '43d' }
    ],
    authority: 'Sprzedawca / przedsiębiorca',
    deadline:
      'Brak jednego terminu ustawowego na odpowiedź. Przedsiębiorca dokonuje naprawy lub wymiany w rozsądnym czasie od poinformowania o braku zgodności i bez nadmiernych niedogodności dla konsumenta (art. 43d ust. 4 ustawy o prawach konsumenta). Sprawdź aktualny stan prawny.',
    risk: 'elevated',
    attachments: [
      'Dowód zakupu',
      'Opis wady',
      'Zdjęcia lub nagranie wady',
      'Korespondencja ze sprzedawcą'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'sprzedawca', label: 'Sprzedawca', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'towar', label: 'Towar', hint: 'Nazwa i model.', type: 'text', required: true },
      { id: 'dataZakupu', label: 'Data zakupu', hint: '', type: 'date', required: true },
      { id: 'wada', label: 'Opis wady', hint: 'Kiedy się ujawniła i na czym polega.', type: 'textarea', required: true },
      { id: 'zadanie', label: 'Żądanie', hint: 'Naprawa albo wymiana.', type: 'select', required: true, options: ['Naprawa', 'Wymiana'] },
      { id: 'termin', label: 'Proponowany termin', hint: 'Jeżeli chcesz wskazać termin udostępnienia towaru.', type: 'text', required: false },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'sprzedawca', 'sprzedawca')}

ŻĄDANIE NAPRAWY LUB WYMIANY TOWARU

Na podstawie art. 43d ust. 1 ustawy o prawach konsumenta żądam ${values.zadanie === 'Wymiana' ? 'wymiany' : 'naprawy'} towaru: ${v(values, 'towar', 'towar')}, zakupionego w dniu ${v(values, 'dataZakupu', 'data zakupu')}.

Opis wady:
${v(values, 'wada', 'opis wady')}

Wskazuję, że towar jest niezgodny z umową w rozumieniu art. 43b ustawy o prawach konsumenta. Przedsiębiorca ponosi odpowiedzialność za brak zgodności istniejący w chwili dostarczenia towaru i ujawniony w ciągu dwóch lat od tej chwili, chyba że termin przydatności towaru do użycia jest dłuższy (art. 43c ust. 1).

Proponowany termin udostępnienia towaru: ${v(values, 'termin', 'proponowany termin')}.

Proszę o potwierdzenie przyjęcia zgłoszenia i wskazanie sposobu przekazania towaru. Zgodnie z art. 43d ust. 5 ustawy o prawach konsumenta konsument udostępnia przedsiębiorcy towar podlegający naprawie lub wymianie, a przedsiębiorca odbiera go na swój koszt.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: przedsiębiorca może odmówić naprawy lub wymiany w przypadkach z art. 43d ust. 2 ustawy o prawach konsumenta. Sprawdź aktualny stan prawny.${SIGN(values)}`,
    checklist: [
      'Sprawdź, czy towar jest niezgodny z umową.',
      'Wybierz naprawę albo wymianę.',
      'Opisz wadę i dołącz dowód zakupu.',
      'Wskaż sposób i termin udostępnienia towaru.',
      'Zachowaj potwierdzenie zgłoszenia i korespondencję.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'kons-obnizenie-ceny',
    category: 'Konsument',
    title: 'Żądanie obniżenia ceny albo odstąpienia od umowy',
    description:
      'Oświadczenie o obniżeniu ceny albo odstąpieniu od umowy z powodu braku zgodności towaru. Podstawa: art. 43a, 43e i 43f ustawy o prawach konsumenta. Sprawdź przesłanki z art. 43e ust. 1.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/2014/827/text.pdf?type=T',
    sourceLabel: 'Ustawa o prawach konsumenta — tekst (ISAP)',
    license:
      'Treść redakcyjna ePapug; podstawa: tekst ustawy (akt prawny nieobjęty prawem autorskim).',
    legalBasis: [
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '43a' },
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '43e' },
      { actSlug: 'prawa-konsumenta', actShort: 'Ustawa o prawach konsumenta', article: '43f' }
    ],
    authority: 'Sprzedawca / przedsiębiorca',
    deadline:
      'Przedsiębiorca zwraca kwoty należne z tytułu obniżenia ceny niezwłocznie, nie później niż w terminie 14 dni od otrzymania oświadczenia (art. 43e ust. 3 ustawy o prawach konsumenta). Sprawdź aktualny stan prawny.',
    risk: 'elevated',
    attachments: [
      'Dowód zakupu',
      'Opis wady',
      'Dowód wcześniejszego żądania naprawy lub wymiany',
      'Korespondencja ze sprzedawcą'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'sprzedawca', label: 'Sprzedawca', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'towar', label: 'Towar', hint: 'Nazwa i model.', type: 'text', required: true },
      { id: 'dataZakupu', label: 'Data zakupu', hint: '', type: 'date', required: true },
      { id: 'cena', label: 'Cena', hint: '', type: 'text', required: true },
      { id: 'wada', label: 'Opis wady', hint: 'Kiedy się ujawniła i na czym polega.', type: 'textarea', required: true },
      { id: 'zadanie', label: 'Żądanie', hint: 'Obniżenie ceny albo odstąpienie.', type: 'select', required: true, options: ['Obniżenie ceny', 'Odstąpienie od umowy'] },
      { id: 'uzasadnienie', label: 'Przesłanka z art. 43e ust. 1', hint: 'Wskaż, która przesłanka zachodzi.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'sprzedawca', 'sprzedawca')}

OŚWIADCZENIE O ${values.zadanie === 'Odstąpienie od umowy' ? 'ODSTĄPIENIU OD UMOWY' : 'OBNIŻENIU CENY'}

Na podstawie art. 43e ust. 1 ustawy o prawach konsumenta składam oświadczenie o ${values.zadanie === 'Odstąpienie od umowy' ? 'odstąpieniu od umowy' : 'obniżeniu ceny'} dotyczące towaru: ${v(values, 'towar', 'towar')}, zakupionego w dniu ${v(values, 'dataZakupu', 'data zakupu')} za ${v(values, 'cena', 'cena')}.

Opis wady:
${v(values, 'wada', 'opis wady')}

Przesłanka z art. 43e ust. 1:
${v(values, 'uzasadnienie', 'przesłanka z art. 43e ust. 1')}

Wskazuję, że obniżona cena musi pozostawać w takiej proporcji do ceny wynikającej z umowy, w jakiej wartość towaru niezgodnego z umową pozostaje do wartości towaru zgodnego z umową (art. 43e ust. 2 ustawy o prawach konsumenta).

Wnoszę o zwrot kwoty należnej wskutek obniżenia ceny / odstąpienia od umowy. Zgodnie z art. 43f ustawy o prawach konsumenta konsument może powstrzymać się z zapłatą ceny do chwili wykonania przez przedsiębiorcę obowiązków wynikających z art. 43d i art. 43e.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: sprawdź, czy zachodzi przesłanka z art. 43e ust. 1. W przypadku odstąpienia od umowy brak zgodności towaru z umową musi być istotny — domniemywa się, że jest istotny (art. 43e ust. 4).${SIGN(values)}`,
    checklist: [
      'Sprawdź, która przesłanka z art. 43e ust. 1 zachodzi.',
      'Opisz wadę i dołącz dowód zakupu.',
      'Wskaż kwotę obniżenia ceny lub żądanie odstąpienia.',
      'Dołącz dowód wcześniejszego żądania naprawy lub wymiany, jeżeli dotyczy.',
      'Zachowaj potwierdzenie złożenia oświadczenia.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'rodo-dostep-15',
    category: 'RODO',
    title: 'RODO — wniosek o dostęp do danych osobowych',
    description:
      'Wniosek na podstawie art. 15 RODO. RODO nie jest w korpusie tekstowym — źródło zewnętrzne EUR-Lex. Administrator powinien odpowiedzieć w terminie z art. 12 ust. 3 RODO.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
    sourceLabel: 'RODO — EUR-Lex (tekst rozporządzenia)',
    license:
      'Treść redakcyjna ePapug; podstawa: RODO (Dz. Urz. UE L 119 z 4.5.2016, z późniejszymi sprostowaniami).',
    legalBasis: [
      { actSlug: '', actShort: 'RODO', article: '15', sourceUrl: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
      { actSlug: '', actShort: 'RODO', article: '12', sourceUrl: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' }
    ],
    authority: 'Administrator danych osobowych',
    deadline:
      'Co do zasady miesiąc od otrzymania wniosku; przedłużenie o dwa miesiące w przypadkach z art. 12 ust. 3 RODO. Sprawdź aktualny tekst RODO.',
    risk: 'elevated',
    attachments: ['Dokument potwierdzający tożsamość, jeżeli administrator go zażąda'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'administrator', label: 'Administrator', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'zakres', label: 'Zakres danych', hint: 'Jakich danych lub jakiego przetwarzania dotyczy wniosek?', type: 'textarea', required: true },
      { id: 'cel', label: 'Cel wniosku', hint: 'np. weryfikacja przetwarzania, kopia danych.', type: 'text', required: false },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'administrator', 'administrator danych osobowych')}

WNIOSEK O DOSTĘP DO DANYCH OSOBOWYCH

Na podstawie art. 15 ust. 1 rozporządzenia Parlamentu Europejskiego i Rady (UE) 2016/679 (RODO) wnoszę o:

1) potwierdzenie, czy administrator przetwarza moje dane osobowe;
2) udostępnienie mi kopii danych podlegających przetwarzaniu (art. 15 ust. 3 RODO);
3) wskazanie celów przetwarzania, kategorii danych, odbiorców, okresu przechowywania, źródła danych oraz informacji o prawach i zautomatyzowanym podejmowaniu decyzji — w zakresie przewidzianym w art. 15 ust. 1 RODO.

Zakres danych: ${v(values, 'zakres', 'zakres danych')}.
Cel wniosku: ${v(values, 'cel', 'cel wniosku')}.

Proszę o odpowiedź w terminie określonym w art. 12 ust. 3 RODO. Jeżeli administrator przedłuży termin, proszę o poinformowanie mnie o przyczynach opóźnienia.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: RODO nie jest częścią korpusu tekstowego ePapug — cytat za EUR-Lex. Administrator może żądać informacji potrzebnych do potwierdzenia tożsamości (art. 12 ust. 6 RODO).${SIGN(values)}`,
    checklist: [
      'Wskaż administratora i zakres danych.',
      'Nie podawaj zbędnych danych wrażliwych.',
      'Zachowaj dowód wysłania wniosku.',
      'Zanotuj termin odpowiedzi z art. 12 ust. 3 RODO.',
      'Brak odpowiedzi — rozważ skargę do UODO.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'rodo-usuniecie-17',
    category: 'RODO',
    title: 'RODO — wniosek o usunięcie danych',
    description:
      'Wniosek o usunięcie danych na podstawie art. 17 RODO. Wskaż przesłankę z art. 17 ust. 1 i pamiętaj o wyjątkach z art. 17 ust. 3. RODO nie jest w korpusie — źródło EUR-Lex.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
    sourceLabel: 'RODO — EUR-Lex (tekst rozporządzenia)',
    license:
      'Treść redakcyjna ePapug; podstawa: RODO (Dz. Urz. UE L 119 z 4.5.2016, z późniejszymi sprostowaniami).',
    legalBasis: [
      { actSlug: '', actShort: 'RODO', article: '17', sourceUrl: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
      { actSlug: '', actShort: 'RODO', article: '12', sourceUrl: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' }
    ],
    authority: 'Administrator danych osobowych',
    deadline:
      'Co do zasady miesiąc od otrzymania wniosku; przedłużenie o dwa miesiące w przypadkach z art. 12 ust. 3 RODO. Sprawdź aktualny tekst RODO.',
    risk: 'elevated',
    attachments: [
      'Dokument potwierdzający tożsamość, jeżeli administrator go zażąda',
      'Dowód wcześniejszej korespondencji'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'administrator', label: 'Administrator', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'dane', label: 'Jakie dane', hint: 'Opisz dane lub kategorie danych.', type: 'textarea', required: true },
      { id: 'przeslanka', label: 'Przesłanka z art. 17 ust. 1', hint: 'Wskaż, dlaczego dane powinny zostać usunięte.', type: 'textarea', required: true },
      { id: 'uzasadnienie', label: 'Uzasadnienie', hint: 'Opisz stan faktyczny.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'administrator', 'administrator danych osobowych')}

WNIOSEK O USUNIĘCIE DANYCH OSOBOWYCH

Na podstawie art. 17 ust. 1 rozporządzenia Parlamentu Europejskiego i Rady (UE) 2016/679 (RODO) wnoszę o niezwłoczne usunięcie moich danych osobowych.

Dane objęte wnioskiem:
${v(values, 'dane', 'jakie dane')}

Przesłanka z art. 17 ust. 1:
${v(values, 'przeslanka', 'przesłanka z art. 17 ust. 1')}

Uzasadnienie:
${v(values, 'uzasadnienie', 'uzasadnienie')}

Proszę o potwierdzenie usunięcia danych. Jeżeli administrator uważa, że zachodzi wyjątek z art. 17 ust. 3 RODO, proszę o wskazanie podstawy prawnej i zakresu, w jakim dane będą nadal przetwarzane.

Proszę o odpowiedź w terminie określonym w art. 12 ust. 3 RODO.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: RODO nie jest częścią korpusu tekstowego ePapug — cytat za EUR-Lex. Prawo do usunięcia nie jest absolutne; sprawdź wyjątki z art. 17 ust. 3 RODO.${SIGN(values)}`,
    checklist: [
      'Wskaż administratora i dane objęte wnioskiem.',
      'Wskaż przesłankę z art. 17 ust. 1 RODO.',
      'Sprawdź, czy nie zachodzi wyjątek z art. 17 ust. 3 RODO.',
      'Zachowaj dowód wysłania wniosku.',
      'Zanotuj termin odpowiedzi z art. 12 ust. 3 RODO.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'rodo-sprzeciw-21',
    category: 'RODO',
    title: 'RODO — sprzeciw wobec przetwarzania danych',
    description:
      'Sprzeciw na podstawie art. 21 RODO. W przypadku marketingu bezpośredniego sprzeciw jest skuteczny bez potrzeby wykazywania szczególnej sytuacji; w innych przypadkach trzeba wskazać przyczyny. RODO nie jest w korpusie — źródło EUR-Lex.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
    sourceLabel: 'RODO — EUR-Lex (tekst rozporządzenia)',
    license:
      'Treść redakcyjna ePapug; podstawa: RODO (Dz. Urz. UE L 119 z 4.5.2016, z późniejszymi sprostowaniami).',
    legalBasis: [
      { actSlug: '', actShort: 'RODO', article: '21', sourceUrl: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
      { actSlug: '', actShort: 'RODO', article: '12', sourceUrl: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' }
    ],
    authority: 'Administrator danych osobowych',
    deadline:
      'Administrator powinien rozpatrzyć sprzeciw bez zbędnej zwłoki; sprawdź art. 21 ust. 1 i art. 12 ust. 3 RODO. Sprawdź aktualny tekst RODO.',
    risk: 'elevated',
    attachments: ['Dokument potwierdzający tożsamość, jeżeli administrator go zażąda'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'administrator', label: 'Administrator', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'zakres', label: 'Zakres przetwarzania', hint: 'Jakich danych i jakiego przetwarzania dotyczy sprzeciw?', type: 'textarea', required: true },
      { id: 'rodzaj', label: 'Rodzaj sprzeciwu', hint: 'Marketing bezpośredni albo inne cele.', type: 'select', required: true, options: ['Marketing bezpośredni', 'Inne cele przetwarzania'] },
      { id: 'uzasadnienie', label: 'Uzasadnienie', hint: 'W przypadku innych celów wskaż przyczyny związane z Twoją sytuacją.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'administrator', 'administrator danych osobowych')}

SPRZECIW WOBEC PRZETWARZANIA DANYCH OSOBOWYCH

Na podstawie art. 21 ust. 1 rozporządzenia Parlamentu Europejskiego i Rady (UE) 2016/679 (RODO) wnoszę sprzeciw wobec przetwarzania moich danych osobowych.

Zakres przetwarzania:
${v(values, 'zakres', 'zakres przetwarzania')}

Rodzaj sprzeciwu: ${v(values, 'rodzaj', 'rodzaj sprzeciwu')}.

Uzasadnienie:
${v(values, 'uzasadnienie', 'uzasadnienie')}

W przypadku sprzeciwu wobec przetwarzania danych na potrzeby marketingu bezpośredniego wskazuję, że sprzeciw jest skuteczny bez konieczności wykazywania szczególnej sytuacji (art. 21 ust. 2 RODO). W innych przypadkach administrator może kontynuować przetwarzanie, jeżeli wykaże istnienie ważnych prawnie uzasadnionych podstaw, które są nadrzędne wobec moich interesów, praw i wolności, lub podstaw do ustalenia, dochodzenia lub obrony roszczeń (art. 21 ust. 1 RODO).

Proszę o zaprzestanie przetwarzania danych w zakresie objętym sprzeciwem i o potwierdzenie realizacji sprzeciwu. Proszę o odpowiedź w terminie określonym w art. 12 ust. 3 RODO.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: RODO nie jest częścią korpusu tekstowego ePapug — cytat za EUR-Lex. Sprzeciw nie zawsze prowadzi do zaprzestania przetwarzania; sprawdź art. 21 ust. 1 RODO.${SIGN(values)}`,
    checklist: [
      'Wskaż administratora i zakres przetwarzania.',
      'Ustal, czy sprzeciw dotyczy marketingu bezpośredniego.',
      'W innych przypadkach wskaż przyczyny związane z Twoją sytuacją.',
      'Zachowaj dowód wysłania sprzeciwu.',
      'Zanotuj termin odpowiedzi z art. 12 ust. 3 RODO.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
  {
    id: 'rodo-skarga-77',
    category: 'RODO',
    title: 'Skarga do UODO na przetwarzanie danych',
    description:
      'Skarga do Prezesa Urzędu Ochrony Danych Osobowych. Podstawa: art. 77 RODO i art. 60 ustawy o ochronie danych osobowych. RODO nie jest w korpusie — źródło EUR-Lex. Opisz stan faktyczny i dołącz dowody.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
    sourceLabel: 'RODO — EUR-Lex (tekst rozporządzenia)',
    license:
      'Treść redakcyjna ePapug; podstawa: RODO (Dz. Urz. UE L 119 z 4.5.2016) oraz ustawa o ochronie danych osobowych.',
    legalBasis: [
      { actSlug: '', actShort: 'RODO', article: '77', sourceUrl: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
      { actSlug: 'uodo', actShort: 'Ustawa o ochronie danych osobowych', article: '60' }
    ],
    authority: 'Prezes Urzędu Ochrony Danych Osobowych',
    deadline:
      'RODO nie określa sztywnego terminu na złożenie skargi w art. 77. Złóż skargę niezwłocznie po naruszeniu i sprawdź aktualne informacje UODO. Sprawdź aktualny tekst RODO.',
    risk: 'high',
    attachments: [
      'Korespondencja z administratorem',
      'Dowody naruszenia',
      'Dokument potwierdzający tożsamość, jeżeli jest wymagany',
      'Pełnomocnictwo, jeżeli działa pełnomocnik'
    ],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'administrator', label: 'Administrator', hint: 'Nazwa i adres.', type: 'textarea', required: true },
      { id: 'opis', label: 'Opis stanu faktycznego', hint: 'Chronologicznie opisz zdarzenia.', type: 'textarea', required: true },
      { id: 'naruszenie', label: 'Na czym polega naruszenie', hint: 'Wskaż przepis RODO lub ustawy, jeśli go znasz.', type: 'textarea', required: true },
      { id: 'dzialania', label: 'Dotychczasowe działania', hint: 'Czy kontaktowałeś się z administratorem?', type: 'textarea', required: true },
      { id: 'dowody', label: 'Dowody', hint: 'Wymień załączniki.', type: 'textarea', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

Prezes Urzędu Ochrony Danych Osobowych
ul. Stawki 2
00-193 Warszawa

SKARGA NA PRZETWARZANIE DANYCH OSOBOWYCH

Na podstawie art. 77 ust. 1 rozporządzenia Parlamentu Europejskiego i Rady (UE) 2016/679 (RODO) oraz art. 60 ustawy o ochronie danych osobowych wnoszę skargę na przetwarzanie moich danych osobowych przez administratora: ${v(values, 'administrator', 'administrator')}.

Opis stanu faktycznego:
${v(values, 'opis', 'opis stanu faktycznego')}

Naruszenie:
${v(values, 'naruszenie', 'na czym polega naruszenie')}

Dotychczasowe działania:
${v(values, 'dzialania', 'dotychczasowe działania')}

Dowody:
${v(values, 'dowody', 'dowody')}

Wnoszę o rozpatrzenie skargi i podjęcie działań przewidzianych prawem. Wskazuję, że RODO nie jest częścią korpusu tekstowego ePapug — cytat za EUR-Lex.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

Uwaga: skarga do UODO nie jest pozwem o odszkodowanie i nie gwarantuje stwierdzenia naruszenia. Sprawdź aktualne wymagania formalne UODO.${SIGN(values)}`,
    checklist: [
      'Opisz stan faktyczny chronologicznie.',
      'Wskaż administratora i naruszenie.',
      'Dołącz korespondencję i dowody.',
      'Sprawdź aktualne wymagania formalne UODO.',
      'Zachowaj kopię skargi i potwierdzenie złożenia.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current',
    caseAnchors: [NSA_III_OSK_1632_24]
  }
];
