/**
 * Serwerowy punkt wejścia do wspólnego skanera PII.
 *
 * Implementacja znajduje się w `services/ivr-gateway/src/mask-pii.ts`, żeby serwer i bramka
 * używały dokładnie tej samej reguły dla ciągów cyfr. Ten plik istnieje, aby `server.ts`
 * mógł importować `./mask-pii.js` bez zależności od układu katalogów bramki.
 */
export { maskPii, PII_MARKERS } from '../../services/ivr-gateway/src/mask-pii.js';
