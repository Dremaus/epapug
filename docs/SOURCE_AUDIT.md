# Audyt źródeł (10%)

Data: 2026-12-05.

## Metoda

Z 42 źródeł wybrano co dziesiąte (5 pozycji). Dla każdego ponownie otwarto URL, sprawdzono status HTTP (fetch, a przy błędzie klienta — curl) i podjęto próbę potwierdzenia pierwszych 7 słów cytatu w treści. PDF-y i strony bez treści są oznaczone jako wymagające ręcznej weryfikacji.

## Wynik

- Sprawdzono: **5**.
- Linki żywe (HTTP < 400): **5/5**.
- Cytaty potwierdzone automatycznie: **1/5**.
- Źródła w rejestrze oznaczone `rejected`: **2**.

| ID | HTTP | Klient | Cytat | Uwaga |
| --- | ---: | --- | --- | --- |
| uodo-poradnik-naruszenia-2025 | 200 | curl | — | brak treści (curl); status sprawdzony |
| uzp-ekomentarz-art-16 | 200 | curl | — | brak treści (curl); status sprawdzony |
| nsa-iii-osk-2184-22 | 200 | fetch | tak | cytat znaleziony |
| kolasa-2024-ai-rodo | 200 | fetch | — | PDF — cytatu nie sprawdzono automatycznie |
| pip-stosunek-pracy-html | 200 | fetch | — | cytat zbyt krótki do automatycznego testu |

## Wnioski

- Wszystkie wybrane linki odpowiadają, ale część blokuje prosty klient HTTP (UODO, UZP) — to nie dowód fałszywego źródła, tylko ograniczenie audytu.
- Cytat z PDF (Kolasa) nie jest automatycznie weryfikowalny; rejestr podaje DOI i abstrakt.
- Dla źródeł, których cytatu nie potwierdzono automatycznie, `confidence` w rejestrze należy traktować ostrożnie do czasu ręcznego otwarcia.
- Audyt 10% z 1000 źródeł nie został wykonany, bo rejestr ma 42 źródeł.
- Audyt nie weryfikuje aktualności ani zgodności autora; to nie jest audyt prawny.
