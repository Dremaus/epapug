# ADR 0001 — Statyczna SPA z korpusem z API Sejmu

Data: 2026-12-05. Status: przyjęte.

## Kontekst

ePapug ma być aplikacją przeglądarkową o prawie polskim, dostępną bez konta i bez backendu, z tekstami aktów i cytowaniem. Zespół jest jednoosobowy, budżet na infrastrukturę zerowy, a ryzyko fałszywego cytatu wysokie.

## Decyzja

Budujemy statyczną SPA (Vite + React + TypeScript). Korpus jest generowany build-time przez `scripts/fetch-corpus.mjs` z oficjalnego API Sejmu i serwowany jako pliki JSON. Wyszukiwanie działa w przeglądarce, deterministycznie. Nie ma backendu, bazy danych ani kont użytkowników.

## Alternatywy

- **Backend + baza + Elasticsearch:** lepsze wyszukiwanie i wersjonowanie, ale koszt, DevOps, RODO i nowa powierzchnia ataku.
- **SaaS wyszukiwania:** wygodny, ale wysyła zapytania użytkownika do trzeciej strony i utrudnia audyt.
- **LLM + RAG:** szybkie odpowiedzi, ale ryzyko halucynacji i brak cytowalności bez weryfikacji. Odrzucone jako podstawa ustalania przepisów.

## Konsekwencje

- (+) Brak backendu eliminuje CSRF, sesje, rate limiting serwerowy i wyciek bazy.
- (+) Korpus jest jawny, wersjonowany hashem i łatwy do audytu.
- (−) Brak wersji historycznych i orzecznictwa w korpusie.
- (−) Duży `search.json` (~7,5 MB) i wolny cold start na słabym łączu.
- (−) Aktualizacja wymaga ponownego builda i publikacji.

## Warunki ponownej oceny

Gdy pojawi się potrzeba wersji historycznych, orzecznictwa, kont i synchronizacji — wtedy backend i magazyn dokumentów, ale z zachowaniem zasady „cytat albo cisza”.
