# Incydent PR #7 — nota faktograficzna

Data noty: 2026-12-07. Status: **decyzja właściciela otwarta**. To nie jest ocena prawna ani potwierdzenie usunięcia danych.

## Co zrobiono i kiedy

- W rejestrze źródeł obszaru dziecka wykryto dane osobowe. Przygotowano wersję po redakcji na gałęzi `feat/prawa-rodzicielskie-v2` (PR #8).
- **Przed pisemną zgodą właściciela** zamknięto PR #7 i usunięto gałąź `feat/prawa-rodzicielskie-niepelnosprawnosc`. To działanie niezatwierdzone; nie jest traktowane jako zgoda na cokolwiek.
- Zgodnie z decyzją orkiestratora: **nie przywracamy gałęzi, nie otwieramy #7, nie robimy force-push, nie kontaktujemy się z GitHub Support** bez zgody właściciela.
- Zamknięcie PR i usunięcie gałęzi **nie usuwa** obiektów z GitHuba.

## Status ekspozycji (sprawdzone 2026-12-07)

- `master` **nie zawiera** pliku rejestru źródeł; PR #8 jest **OPEN i draft**, niezmergowany.
- Stare commity z zamkniętego PR #7 pozostają osiągalne na GitHubie. **Pełna lista SHA i dróg dostępu jest u właściciela, poza repo** i nie jest publikowana w tym dokumencie.
- SHA i trasy **nie są obecne w bieżącej treści tej noty i naszych opisów**, ale **nie zostały usunięte z historii**: pozostają w historii edycji komentarzy, forkach, klonach, cache, mirrorach i logach CI. To ograniczenie widoczności w bieżących tekstach, nie eliminacja danych.
- To nie potwierdza usunięcia danych. Liczba forków i klonów nie została zweryfikowana.

## Czego ta nota nie robi

- Nie cytuje danych osobowych ani treści commitów.
- Nie podaje SHA, refów ani instrukcji wyszukiwania starych commitów.
- Nie twierdzi, że dane są usunięte, bezpieczne albo że sprawa jest zamknięta.
- Nie kwalifikuje zdarzenia pod RODO ani innymi przepisami.

## Lista kontrolna dla właściciela

| Opcja | Plusy | Minusy | Wpływ na forki i klony |
| --- | --- | --- | --- |
| **A. GitHub Support — „sensitive data removal”** | Może usunąć widok cache/refy po stronie GitHuba; ścieżka oficjalna; nie wymaga force-push | Nie usuwa kopii w forkach, klonach, archiwach ani cache zewnętrznych; wymaga zgody i czasu; wynik nie jest gwarantowany | Forks/klony zachowują dane; trzeba poinformować ich właścicieli |
| **B. Przepisanie historii** | Usuwa obiekty z nowych refów, jeśli zostaną wyczyszczone | Wymaga force-push i koordynacji; zmienia SHA; może zostawić obiekty w PR refach/cache; ryzyko ponownego wystawienia przy błędzie | Każdy fork/klon się rozjeżdża; wymagane re-clone; nie usuwa kopii już pobranych |
| **C. Pozostawienie bez zmian** | Brak dalszych nieodwracalnych działań; zachowany ślad audytowy | Dane pozostają osiągalne przez publiczne API/refy; ekspozycja trwa | Forks/klony bez zmian; ryzyko trwa |

### Po każdej decyzji

1. Weryfikacja przez właściciela lub GitHub Support: czy wskazane obiekty nadal są osiągalne.
2. Sprawdź wyszukiwarki i cache; poproś o deindeksację, jeśli to właściwe.
3. Ustal, czy trzeba poinformować właścicieli forków i osób, które sklonowały repo.
4. Udokumentuj decyzję i jej podstawę w rejestrze incydentu; ta nota nie zastępuje rejestru prawnego.
5. Nie publikuj dodatkowych szczegółów ani danych z rejestru.

**Decyzja należy do właściciela.** Agent nie wykona żadnej z opcji A–C bez pisemnej zgody. Właściciel wskazuje horyzont decyzji; brak decyzji oznacza brak działania (opcja C), nie zgodę na dalsze kroki.
