import type { CaseAnchor } from '../lib/types';

/**
 * Publicznie opisane rozstrzygnięcia. Nie są przeglądem wzorów ani dowodem
 * skuteczności konkretnego pisma. Każdy wpis mówi, co pokazuje i czego nie
 * dowodzi. Przed użyciem sprawdź aktualny stan prawny i pełny tekst orzeczenia.
 */

export const W_W_POLAND: CaseAnchor = {
  id: 'ww-poland-31842-20',
  label: 'W.W. przeciwko Polsce',
  court: 'ETPC',
  caseRef: '31842/20',
  date: '2024-07-11',
  outcome: 'naruszenie art. 8; zadośćuczynienie 8 000 EUR i 2 153 EUR kosztów',
  summary:
    'Trybunał uznał, że odmowa kontynuacji terapii hormonalnej w więzieniu naruszyła art. 8 Konwencji. Skarga została uznana za dopuszczalną, a Trybunał przyznał zadośćuczynienie i zwrot kosztów.',
  proves:
    'Skarga indywidualna, wniosek o środek tymczasowy i żądanie słusznego zadośćuczynienia mogą zostać rozpatrzone; w tej sprawie zakończyły się stwierdzeniem naruszenia i zasądzeniem kwoty.',
  doesNotProve:
    'Nie oznacza, że ten wzór jest poprawny, że każda podobna sprawa będzie dopuszczalna ani że Trybunał przyzna takie same kwoty.',
  url: 'https://hudoc.echr.coe.int/eng?i=001-234807'
};

export const W_W_RULE39: CaseAnchor = {
  id: 'ww-poland-rule39',
  label: 'W.W. przeciwko Polsce — środek tymczasowy',
  court: 'ETPC',
  caseRef: '31842/20',
  date: '2024-07-11',
  outcome: 'Rule 39 wskazany, a następnie uchylony po wyroku',
  summary:
    'W sprawie pilnej terapii hormonalnej Trybunał wskazał rządowi środek tymczasowy. Po wydaniu wyroku wskazanie zostało uchylone.',
  proves:
    'Rule 39 może być wskazany w sprawie bezpośredniego ryzyka dla zdrowia osoby pozbawionej wolności; nie jest wyrokiem co do meritum.',
  doesNotProve:
    'Nie oznacza, że każdy wniosek o Rule 39 zostanie uwzględniony ani że środek zastąpi skargę i zwykłe środki krajowe.',
  url: 'https://hudoc.echr.coe.int/eng?i=001-234807'
};

export const ORCHOWSKI_POLAND: CaseAnchor = {
  id: 'orchowski-poland-17885-04',
  label: 'Orchowski przeciwko Polsce',
  court: 'ETPC',
  caseRef: '17885/04',
  date: '2009-10-22',
  outcome: 'naruszenie art. 3; 3 000 EUR zadośćuczynienia',
  summary:
    'Trybunał stwierdził naruszenie art. 3 z powodu przeludnienia i złych warunków detencji. Wcześniejsze skargi krajowe skarżącego były uznawane za niezasadne.',
  proves:
    'Zarzut warunków detencji może być przedmiotem skargi do ETPC po wyczerpaniu skutecznych środków krajowych; Trybunał bada także, czy krajowy system skarg jest skuteczny.',
  doesNotProve:
    'Nie oznacza, że skarga do dyrektora zakładu karnego w konkretnej sprawie zostanie uwzględniona ani że każda sprawa zakończy się stwierdzeniem naruszenia.',
  url: 'https://hudoc.echr.coe.int/eng?i=001-95314'
};

export const PIECHOWICZ_POLAND: CaseAnchor = {
  id: 'piechowicz-poland-20071-07',
  label: 'Piechowicz przeciwko Polsce',
  court: 'ETPC',
  caseRef: '20071/07',
  date: '2012-04-17',
  outcome: 'naruszenie art. 3 i art. 8',
  summary:
    'Trybunał uznał sposób stosowania reżimu „więźnia niebezpiecznego” za naruszenie art. 3 i art. 8 Konwencji.',
  proves:
    'Sposób traktowania osoby pozbawionej wolności i warunki reżimu mogą być kontrolowane przez Trybunał; skarga może prowadzić do stwierdzenia naruszenia.',
  doesNotProve:
    'Nie oznacza, że każde podobne traktowanie jest naruszeniem ani że skarga w konkretnej sprawie zostanie uwzględniona. Wynik zależy od faktów i dowodów.',
  url: 'https://hudoc.echr.coe.int/eng?i=001-110499'
};

export const HFHR_SDE: CaseAnchor = {
  id: 'hfhr-sde-2020',
  label: 'Interwencja HFPC — pani M.',
  court: 'Sąd Okręgowy (opis HFPC)',
  caseRef: 'sprawa opisana przez HFPC',
  date: '2020-05-28',
  outcome: 'zgoda na odbycie kary w systemie dozoru elektronicznego',
  summary:
    'Po interwencji Helsińskiej Fundacji Praw Człowieka sąd zgodził się na odbycie przez skazaną kary w systemie dozoru elektronicznego.',
  proves:
    'Wniosek o dozór elektroniczny może zostać uwzględniony, a interwencja organizacji może pomóc w przedstawieniu argumentów o stanie zdrowia i warunkach.',
  doesNotProve:
    'Nie oznacza, że ten wzór jest poprawny ani że podobna sprawa zakończy się tak samo. Opis dotyczy jednej sprawy z 2020 r. i nie jest opinią prawną.',
  url: 'https://hfhr.pl/aktualnosci/skuteczna-interwencja-hfpc-sad-okregowy-udzielil-zgode-na-odbycie-kary-pozbawienia'
};
