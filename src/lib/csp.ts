/**
 * Wspólny CSP dla produkcji (nginx) i lokalnego preview w E2E.
 * Bez `unsafe-inline` w style-src: dozwolone są tylko arkusze z 'self';
 * React ustawia style przez CSSOM, więc jego `style={{...}}` nie jest blokowany.
 */
export const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');
