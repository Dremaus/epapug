# Audyt UI/SEO/A11y — ePapug (2026-12-08)

To bramka techniczna, nie deklaracja WCAG ani przegląd prawny.

## Przed / po

| Miara | Przed (wdrożona strona) | Po (lokalny build) |
| --- | ---: | ---: |
| axe violations | 0 | 0 |
| wiersze z poziomym overflow | 16 | 0 |
| kontrolki < 44 px | 126 | 0 |
| problemy SEO (H1/canonical/description) | 6 | 0 |
| sitemap | SPA fallback (200) | prawdziwy XML |
| robots | prawdziwy | prawdziwy + Sitemap |
| linki 404 | 0 | 0 |

## Co sprawdza skrypt

`scripts/audit-ui.mjs`:

- 7 szerokości: 320, 360, 375, 414, 768, 1024, 1280 px,
- motyw jasny i ciemny,
- tekst 100% i 200% (root font-size),
- poziomy overflow, kontrolki < 44 px, H1, canonical, meta description, hreflang,
- axe na 320 i 1280 px,
- linki wewnętrzne i `robots.txt` / `sitemap.xml` (sprawdza, czy nie są SPA fallbackiem).

## Wydajność

- Lighthouse lokalnie, mediana z 3: **performance 0.81**, accessibility **1.00**, best-practices **1.00**, SEO **1.00**.
- Jeden przebieg na wdrożonej stronie: performance 0.77 (nie mediana, inny host).
- `dist/assets` przed: **4 451 396 B**; po: **4 451 941 B** (+545 B).

## Czego nie dowodzi

- 200% tekstu to emulacja root font-size, nie realny zoom przeglądarki.
- Nakładanie elementów i ucięte etykiety wymagają oceny człowieka ze zrzutów.
- 404 w SPA: hosting może zwracać 200 przez fallback; skrypt odnotowuje status, nie naprawia hosta.
- Lighthouse lokalny nie jest pomiarem wdrożonej strony ani gwarancją wyniku.
- Zrzuty: `docs/audit/before/` i `docs/audit/after/` (320/768/1280, light/dark).
