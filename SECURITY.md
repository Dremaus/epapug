# Bezpieczeństwo

## Wersje

Projekt jest demonstratorem w wersji `0.x`. Nie ma gwarantowanego wsparcia dla starszych wersji ani SLA.

## Jak zgłosić problem

**Nie zgłaszaj podatności w publicznym issue.** Użyj prywatnego zgłoszenia w zakładce **Security → Advisories** w repozytorium GitHub:

`https://github.com/Dremaus/epapug/security/advisories/new`

Jeżeli nie możesz użyć GitHub Advisories, napisz do maintainera przez GitHub (`@Dremaus`) i poproś o prywatny kanał. Nie wysyłaj sekretów, danych osobowych ani dokumentów z prawdziwych spraw.

## Co jest w zakresie

- aplikacja statyczna i jej kod w `src/`,
- lokalne szyfrowanie „Moich spraw” (AES-GCM, PBKDF2),
- lokalne czytanie plików (PDF, DOCX, tekst) i analiza słów kluczowych,
- zależności npm,
- konfiguracja wdrożenia statycznego.

## Poza zakresem

- porada prawna i poprawność merytoryczna wzorów (to nie jest przegląd prawny),
- bezpieczeństwo urządzenia użytkownika i przeglądarki,
- strony zewnętrzne, do których prowadzą linki,
- operatorzy i kanał ZK/AS, które nie są wdrożone produkcyjnie.

## Zasady zgłoszenia

- Podaj wersję, przeglądarkę i kroki odtworzenia.
- Użyj danych syntetycznych, nie prawdziwych dokumentów.
- Nie publikuj szczegółów przed ustaleniem terminu ujawnienia.
- Nie testuj na cudzych systemach ani danych.

## Reakcja

Maintainer postara się potwierdzić zgłoszenie i ocenić wpływ. To projekt społecznościowy: nie ma gwarantowanego czasu reakcji ani nagród. Naprawa i ujawnienie są uzgadniane z zgłaszającym.
