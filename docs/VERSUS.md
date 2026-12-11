# Asystent Versus w ePapug

Stan: **feature flag domyślnie wyłączony**; nic nie wdrożono. Proxy działa w obrazie
`ghcr.io/dremaus/fleet-epapug`, a token Versus nigdy nie trafia do przeglądarki.

## Architektura

```text
przeglądarka (SPA)
  └─ POST /api/assistant/ask ──> Node w obrazie fleet-epapug
                                  ├─ maskPii(text)
                                  ├─ VersusClient.askWeb()  (services/ivr-gateway/src/versus-client.ts)
                                  └─ POST {EPAPUG_VERSUS_URL}/v1/web/ask
```

- `GET /api/assistant/status` zwraca **tylko** `{ "configured": true|false }`.
- `POST /api/assistant/ask` przyjmuje `{ "text": "..." }` (1–500 znaków), maskuje PII i wysyła pytanie
  do Versus. Odpowiedź bez cytatów jest zwracana jako `{ "answer": "brak źródła", "sources": [] }`.
- Endpointy są w tym samym originie co SPA; CORS nie jest potrzebny.
- Stary panel `/zapytaj` (bezpośredni Versus) pozostaje bez zmian. Nowy panel „Asystent redakcyjny” jest na stronie
  głównej pod treścią i sam się ukrywa, gdy status jest `false` (jego kod jest w obrazie niezależnie od
  `VITE_VERSUS_WEB_ENABLED`).

## Konfiguracja (tylko env serwera)

| Zmienna | Wymagana | Opis |
| --- | --- | --- |
| `EPAPUG_VERSUS_URL` | tak | Bazowy adres Versus, np. `http://versus:8088`. Nigdy nie trafia do odpowiedzi ani logów. |
| `EPAPUG_VERSUS_TOKEN` | tak | Token usługowy Versus. Tylko po stronie serwera; brak w bundlu, URL, logach i odpowiedziach. |
| `EPAPUG_VERSUS_DATA_MODE` | nie | `demo` = nie woła Versus; zwraca `brak źródła` (bezpieczny podgląd UI i testy). Domyślnie `live`. |
| `EPAPUG_ASSISTANT_RATE_LIMIT` | nie | Limit żądań na IP w oknie 60 s; domyślnie 10, zakres 1–100. |
| `EPAPUG_TRUST_PROXY` | nie | `1` włącza odczyt `X-Forwarded-For` (tylko od prywatnego adresu proxy; brany jest pierwszy publiczny adres od prawej). Domyślnie wyłączone: limit liczony po adresie połączenia. |
| `PORT` | nie | Port HTTP; domyślnie 8080. |

Bez `EPAPUG_VERSUS_URL` i `EPAPUG_VERSUS_TOKEN` status ma `configured:false`, a UI nie renderuje formularza.
`POST /ask` zwraca wtedy 503. Nie ma żadnego sekretu w `VITE_*`.

Serwer wstrzykuje do `index.html` znacznik `<meta name="epapug-assistant" content="true|false">`. Panel czyta go
synchronicznie: przy `false` nie renderuje się i **nie wykonuje żadnego zapytania**; przy `true` pokazuje formularz.
Statyczny build bez tego znacznika (np. `vite preview`) pyta `/api/assistant/status`, a odpowiedź `text/html`
traktuje jak `configured:false` (fallback SPA).

## Uruchomienie lokalne

```sh
npm ci
npm run build
npm run build:server
EPAPUG_VERSUS_URL=http://127.0.0.1:8088 \
EPAPUG_VERSUS_TOKEN=local-dummy \
EPAPUG_VERSUS_DATA_MODE=demo \
PORT=8080 node deploy/fleet/dist/deploy/fleet/server.js
```

- SPA: `http://127.0.0.1:8080/`
- Status: `http://127.0.0.1:8080/api/assistant/status`
- Ask: `curl -X POST http://127.0.0.1:8080/api/assistant/ask -H 'content-type: application/json' -d '{"text":"Popraw strukturę tego tekstu."}'`

## Obraz i healthcheck

`deploy/fleet/Dockerfile`:

- build: `npm run build && npm run build:server` (TypeScript jest kompilowany; **bez**
  `--experimental-strip-types`),
- runtime: `node:22-alpine`, użytkownik `node`, port 8080,
- `HEALTHCHECK` odpytuje `/api/assistant/status` i sprawdza, że odpowiedź zawiera `"configured"`.

Workflow `.github/workflows/assistant-proxy.yml` buduje obraz i sprawdza:

- `/` = 200 `text/html`,
- `/api/assistant/status` = JSON (`configured:false` bez env, `configured:true` w demo),
- brak tokenu i URL Versus w statusie,
- `POST /ask` w demo = `brak źródła`.

`ci.yml` nie jest zmieniany. `fleet-image.yml` nadal publikuje obraz, ale probe CPU sprawdza teraz Node
(`deploy/fleet/cpu-probe.sh`, rodzaj `node`).

## PII i limity

Przed wysłaniem maskowane są:

- e-mail, telefon (także `+48` i 9 cyfr bez separatorów),
- PESEL/NIP/konto jako 9/10/11/26 cyfr z dowolnymi separatorami (spacja, kropka, myślnik, `/`, `_`
  i ich powtórzenia), bez sumy kontrolnej,
- każdy inny ciąg co najmniej 9 cyfr jako `[NUMER]`,
- IBAN alfanumeryczny.

Daty (8 cyfr, `RRRR-MM-DD`, `DD.MM.RRRR`), godziny (`06:00`), ułamki (`12/3`) i kwoty z walutą lub
częścią dziesiętną zostają bez zmian. Maskowanie jest celowo zachłanne: fałszywa maska jest bezpieczniejsza
niż wyciek. Wspólny skaner dla serwera i bramki: `services/ivr-gateway/src/mask-pii.ts`; serwer importuje
go przez `deploy/fleet/mask-pii.ts`. Testy: `services/ivr-gateway/test/assistant-mask.test.ts`.

Proxy:

- limit ciała 16 KiB, tekst 500 znaków,
- limit per IP (domyślnie 10/min) z `X-Forwarded-For` tylko od zaufanego proxy (Caddy; loopback/RFC1918),
- 429 z `Retry-After`, 5xx i timeout (także odczytu ciała) → `Asystent chwilowo niedostępny`,
- `fetch(..., { redirect: 'error' })`, brak podążania za przekierowaniem na inny host,
- brak logowania ciała, URL Versus i tokenu.

## Wdrożenie i pamięć

- Port kontenera: **8080**. Caddy/Traefik kieruje na niego ruch; publiczny port nie jest wystawiany bezpośrednio.
- Healthcheck: `/api/assistant/status` (JSON), nie `/`.
- Limit pamięci: **256 MB** w PR do repo home-server (poza tym repozytorium). Obecny compose ma 128 MB i tmpfs
  nginx; Node + statyczne pliki potrzebują zapasu, a tmpfs `/var/cache/nginx` i `/var/run` nie są już potrzebne.
  Healthcheck w home-server powinien wskazywać `/api/assistant/status`, nie `/`. W tym PR nie zmieniamy
  home-server ani nie wdrażamy.
- Sekrety wyłącznie w env na hoście (root 600), nigdy w repo, obrazie, logach, czacie lub odpowiedzi.

## Testy

```sh
npm run typecheck:services
npm run test:services
npm test
npm run build
npm run build:server
npx playwright test e2e/assistant.spec.ts --workers=1
```

E2E: 375 px, klawiatura (Enter na przycisku), etykiety dla czytnika, axe WCAG 2.2 AA, brak poziomego przewijania,
brak POST `/ask` bez konfiguracji, fallback SPA `200 text/html` = panel ukryty.
