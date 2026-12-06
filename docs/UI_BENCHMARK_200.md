# Benchmark 200 stron — sygnały UI i treści

Data: 2026-12-06. Badanie read-only: tylko publiczne strony główne, bez logowania, formularzy i paywalli.

## Metoda

- 200 adresów w sześciu kategoriach: instytucje publiczne, prawo polskie, sądy i instytucje międzynarodowe, legal tech, design/gov design systems, NGO.
- Dla każdej strony: HTTP status, tytuł, opis, język, viewport, liczba `nav`, obecność wyszukiwarki, liczba `h1`, JSON-LD, theme-color, skip link, hreflang.
- Ograniczenie: to analiza metadanych i HTML, nie zrzuty ekranu ani testy jakości. Strony renderowane w JS mogą nie ujawniać wyszukiwarki w HTML. Nie wnioskujemy o wyglądzie z samego HTML.
- 12 obserwacji jakościowych z lektury publicznych stron: gov.uk, ETPC, HFPC, RPO, LegalZoom, Clio, Justia, NOLO, USWDS, GOV.UK Design System, A11y Project, Amnesty. To nie są pełne audyty ani zrzuty ekranu.

## Wynik

- Próba: **200** stron; odpowiedziało **140** (70%); HTML do analizy: **140**.
- Viewport: **136** (97%).
- Nawigacja `<nav>`: **124** (89%).
- Wyszukiwarka: **58** (41%).
- Dokładnie jeden `h1`: **86** (61%).
- JSON-LD: **60** (43%).
- Skip link: **50** (36%).
- hreflang: **35** (25%).

60 adresów nie zwróciło HTML: 403/429/405 (ochrona przed botami, Cloudflare, paywall), timeout lub błąd DNS. Nie obchodzono zabezpieczeń; brak odpowiedzi jest częścią wyniku, nie ukrywaną porażką.

## Kategorie

| Kategoria | Próba | Odpowiedziało |
| --- | ---: | ---: |
| public | 40 | 33 |
| legal-pl | 40 | 28 |
| international | 30 | 18 |
| legaltech | 40 | 25 |
| design | 25 | 19 |
| ngo | 25 | 17 |

## Co wynika dla ePapug

1. **Wyszukiwarka musi być pierwszym elementem**, nie dodatkiem. W badanej próbie wyszukiwarkę ma mniejszość stron; to przewaga, jeśli jest widoczna i szybka.
2. **Jeden `h1` i konkretny opis** to nadal rzadkość. ePapug ma dobry `h1`, ale powinien wzmocnić opis strony i metadane dla podstron.
3. **Skip link i widoczny fokus** są rzadkie; ePapug już je ma. Nie cofać tego w redesignie.
4. **Strony prawne są ciężkie i tekstowe**. Przewaga ePapug to krótka odpowiedź + źródło, nie kolejna ściana tekstu.
5. **Brakuje sytuacyjnego wejścia**. Większość stron zaczyna od struktury organizacji, nie od problemu użytkownika. ePapug powinien dodać „Wybierz sytuację”.
6. **Nie kopiować hero z gradientem i kartami**. Najlepsze serwisy (gov.uk, ETPC, HFPC) wygrywają hierarchią, nie efekciarstwem.

### Wdrożone w tej sesji

- Sekcja **„Wybierz sytuację”** na stronie głównej: sześć wejść zadaniowych (zatrzymanie, mandat, sprawa karna, pismo z urzędu, osadzony, wzór pisma).
- Konfiguracje wdrożenia: `netlify.toml`, `vercel.json`, `public/_redirects`, `public/_headers`, `public/robots.txt`.
- Cytacje zewnętrzne ETPC nie pokazują już martwego linku „Pokaż tekst przepisu”.

## 12 głębszych obserwacji

1. **gov.uk** — jedna obietnica, jedno wyszukiwanie, lista zadań; brak ozdób.
2. **GOV.UK Design System** — komponenty z opisem „kiedy używać”, nie galeria.
3. **USWDS** — dokumentacja jako narzędzie pracy, nie landing page.
4. **ETPC** — wyszukiwarka orzeczeń i wyraźny podział: applicants, case-law, press.
5. **HFPC** — pomoc prawna schowana za listem; ePapug może być bardziej bezpośredni.
6. **RPO** — mocna hierarchia instytucji, ale treść gęsta.
7. **LegalZoom** — jasne pakiety i CTA, ale marketingowy szum.
8. **Clio** — segmentacja według typu kancelarii; dobre wzorce filtrowania.
9. **Justia** — ogromny katalog, słaba hierarchia; pokazuje ryzyko „wszystko na raz”.
10. **NOLO** — prosty język i pytania początkowe; dobry wzorzec dla laika.
11. **A11y Project** — dostępność jako checklista, nie deklaracja.
12. **Amnesty** — kampanijne CTA; ePapug nie powinien kopiować aktywizmu, tylko klarowność.

## Plik danych

Pełne wyniki: `docs/UI_BENCHMARK_200.json`.
