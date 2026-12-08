# Inwentaryzacja stylów pod CSP

Data: 2026-12-09. Zakres: to, co trafia do przeglądarki w SPA ePapug.

## Atrybuty `style=` w HTML

- `index.html`: 2 wystąpienia w statycznym disclaimerze — przeniesione do klas:
  - `.disclaimer-actions` (`margin-top: 1rem`),
  - `.disclaimer-emergency` (`margin-top: 1rem; margin-bottom: 0`).
- `public/**`: 0 atrybutów `style=`.
- Zbudowany `dist/index.html`: 0 atrybutów `style=`, 0 elementów `<style>` (test `csp.test.ts` + E2E).

## React `style={{...}}`

- 168 wystąpień w `src/**/*.tsx` (stan po przeniesieniu disclaimera).
- React ustawia je przez CSSOM (`element.style`), a nie przez atrybut `style` w HTML, więc CSP `style-src 'self'` ich nie blokuje. Pozostawione bez zmian, żeby nie przepisywać 168 miejsc i nie zmieniać wyglądu.
- E2E pod ścisłym CSP przechodzi na `/`, `/akty/kk`, `/katalog-pism`, `/terminy` w 375/1280 × jasny/ciemny bez zdarzeń `securitypolicyviolation`.

## Elementy `<style>`

- Aplikacja w produkcji: 0 elementów `<style>`; CSS jest osobnym plikiem z `'self'`.
- `scripts/lib/graph-diagram.mjs` generuje `<style>` tylko do statycznego `docs/graph/hierarchy.html` (nie jest częścią SPA).

## Biblioteki

- `react`, `react-dom`, `react-router-dom`: style przez CSSOM, bez wstrzykiwania `<style>`.
- `docx`, `pdfjs-dist`: używane dopiero przy eksporcie/podglądzie; audytowane trasy nie wstrzykują `<style>`. Eksporty są zablokowane do przeglądu prawnego.
- Brak CSS-in-JS i bibliotek stylujących runtime.

## Polityka

`style-src 'self'` bez `unsafe-inline` w `deploy/fleet/nginx.conf` i w `preview.headers` (`src/lib/csp.ts`). Test `src/lib/csp.test.ts` pilnuje, że nginx używa dokładnie tej samej polityki.
