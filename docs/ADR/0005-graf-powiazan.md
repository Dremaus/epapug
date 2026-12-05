# ADR-0005: Graf powiązań między dokumentami — parser deterministyczny, graphify tylko do analizy

**Date**: 2026-12-05
**Status**: accepted
**Deciders**: właściciel (zlecenie sesji 5), agent, Council #7

## Context
ePapug odwołuje się do 24 aktów, 42 źródeł, 151 wzorów i 54 procedur. Potrzebny jest graf powiązań. Zakaz: żaden LLM nie ustala prawa ani relacji. Tekst aktów pochodzi z PDF i ma dzielenia wyrazów, nagłówki stron i przypisy.

## Decision
`scripts/lib/graph-core.mjs` (czysta funkcja) wydobywa krawędzie regexem z korpusu i z danych strukturalnych; `npm run graph` zapisuje `docs/GRAPH.json`, `docs/GRAPH.md` i `public/graph/related.json`. Skill graphify dostaje gotową ekstrakcję i robi tylko klastry oraz wizualizację (`scripts/graphify-export.py` → `docs/graphify/`). Jego semantyczna ekstrakcja LLM jest wyłączona.

## Model
- Węzły: `act:` (korpus), `ext:` (poza korpusem), `eli:` (akt zmieniający), `src:`, `tpl:`, `guide:`.
- Krawędź: `from`, `fromArticle`, `to`, `toArticles`, `quote`, `type`, `origin`, `stateDate`, opcjonalnie `signal`, `flags`.
- `origin`: `przepis` i `konstytucja` (cytat = dosłowny wycinek `text` artykułu), `metadane` (cytat = rekord `amendments`), `rejestr_zrodel`, `wzor`, `procedura` (powiązania redakcyjne; cytat = zapis w danych, `fromArticle` = null).
- `type` z przepisu pochodzi wyłącznie z frazy w tym samym zdaniu (`signal`): `wylaczenie`, `posilkowe`, `odpowiednie`, `w_zwiazku`, inaczej `odeslanie`. Przypisy o zmianach są odfiltrowane i tylko liczone.

## Pojęcia
- **Odesłanie**: przepis wymienia inny akt z nazwy lub daty. Nie oznacza, że relacja jest wzajemna ani wyczerpująca.
- **Posiłkowe**: fraza „w sprawach nieuregulowanych / nieunormowanych”. Cel jest ogólny (lex generalis) tylko w zakresie tego zdania.
- **Nieustalona — wymaga prawnika**: relacji (np. para materialne–procesowe, lex specialis) nie da się zacytować.
- **Nierozstrzygnięte**: wskazany artykuł nie istnieje w korpusie (luka, indeks górny). Nie tworzy krawędzi.

## Alternatives Considered
- **graphify z ekstrakcją LLM** — zakazane (LLM ustalałby relacje), niedeterministyczne.
- **Gotowa biblioteka** — `npm search "polish legal citation"` pokazał `sygn-akt` (sygnatury) i `eyecite-ts` (cytowania, którego opis nie wskazuje obsługi polskich przepisów; niesprawdzone). W repo nie było parsera odesłań (`rg`). Piszemy własny.
- **Graf artykuł–artykuł z odesłaniami wewnętrznymi** — tysiące krawędzi i największe ryzyko błędu z indeksów górnych; poza zakresem (wyjątek: klauzule posiłkowe wewnątrz aktu, np. art. 750 KC).

## Impact (change-impact, przed zmianą)
- Kod: nowe pliki w `scripts/`, `docs/`, `public/graph/`; zmiany w `ActPage.tsx`, `styles.css`, `package.json`, `skill-audit.mjs`, `unslop-detector.mjs` (tylko gdy wymaga tego bramka).
- Dane: `public/corpus` i `public/sources.json` bez zmian. Nowy plik pochodny `public/graph/related.json` (może się zdezaktualizować — test porównuje hash).
- Testy: Vitest (niezmienniki grafu), E2E (widok i brak przewijania w poziomie), axe.
- Rollback: revert commita; brak migracji.
- Niezweryfikowane: precyzja i kompletność parsera poza próbką.

## Consequences
- Plus: każda krawędź ma sprawdzalny cytat; ten sam korpus daje ten sam hash.
- Minus: odesłania opisowe („odrębne przepisy”, „przepisy o zleceniu”) nie mają konkretnego celu; „tej ustawy” i skróty zdefiniowane w akcie nie są rozwiązywane.
- Ryzyko: indeks górny sklejony z numerem (art. 23¹ → „231”) może wskazać istniejący artykuł o tym numerze. Test tego nie wykryje.

## Po wdrożeniu (zgodność planu z diffem)

Dodane reguły, których plan nie przewidywał:

- nazwa aktu wewnątrz tytułu („o zmianie Kodeksu cywilnego”) nie tworzy krawędzi;
- wzmianka opisowa („o którym mowa w…”, „w rozumieniu…”) daje zwykłe `odeslanie`;
- flagi `wiele_fraz` (sprzeczne frazy w zdaniu) i `cel_niewskazany` (klauzula posiłkowa bez nazwanego aktu);
- klucz pamięci podręcznej obejmuje dane, `PARSER_VERSION` i treść parsera.

Doszukiwanie kontekstu (iterative-retrieval): lista nierozstrzygniętych posłużyła jako zapytanie zwrotne. Przejrzenie tekstu korpusu pokazało zapis sufiksów ze spacją („23 a”); po mapowaniu liczba nierozstrzygniętych spadła ze 168 do 13.

Zasady kodu (coding-standards, typescript-patterns): parser to czyste funkcje bez I/O poza odczytem własnego źródła; dane panelu mają typy `RelatedActsFile` i `RelatedGroup`; klucz z adresu sprawdza `Object.hasOwn`.

Poza planem diffu: `docs/THREAT_MODEL.md` (T15), usunięcie HTML z CDN z eksportu graphify. `unslop-detector.mjs` nie wymagał zmian.
