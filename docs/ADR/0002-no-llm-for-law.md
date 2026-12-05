# ADR 0002 — Brak LLM w ustalaniu przepisów

Data: 2026-12-05. Status: przyjęte.

## Kontekst

Specyfikacja wymaga, by każde twierdzenie prawne miało cytat, a brak źródła kończył się odmową. Modele językowe potrafią generować przekonujące, ale fałszywe artykuły i sygnatury. W aplikacji prawnej taki błąd jest niewidoczny dla użytkownika i może mieć skutki procesowe.

## Decyzja

Nie używamy LLM do ustalania przepisów, wnioskowania prawniczego ani generowania klauzul. Wyszukiwanie jest deterministyczne: normalizacja, synonimy, scoring po tekście artykułów. LLM nie jest wywoływany w aplikacji. Wzory są generowane z pól i szablonów redakcyjnych, bez modelu.

## Alternatywy

- **RAG z LLM i weryfikacją cytatu:** możliwy w przyszłości, ale wymaga walidatora cytatu i Audytu; nie w v0.1.
- **LLM tylko do streszczeń:** dopuszczalne po dodaniu walidacji każdego zdania, ale nie teraz.

## Konsekwencje

- (+) Każdy wynik pochodzi z tekstu w korpusie.
- (+) Brak kosztów API, brak wysyłania pytań do dostawców, brak AI Act.
- (−) Użytkownik musi znać język ustawy; wyszukiwanie nie tłumaczy „zalał mnie sąsiad” na „art. 415 KC”.
- (−) Brak streszczeń i odpowiedzi narracyjnych; UI pokazuje cytaty, nie eseje.

## Zasada

Brak źródła = brak odpowiedzi. Odmowa jest funkcją, nie błędem.
