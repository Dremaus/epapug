/*
 * ePapug — motyw przed pierwszym malowaniem.
 * Klasyczny skrypt w <head>, zgodny z CSP script-src 'self'.
 * Po zmianie tego pliku podnieś ?v w index.html (nginx cache'uje go rok).
 * Ustawienie UI w localStorage `epapug-theme` (light|dark|system), nie dane użytkownika.
 */
(function () {
  var KEY = 'epapug-theme';
  var LIGHT = '#f6f2e9';
  var DARK = '#141614';
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function readPreference() {
    try {
      var value = window.localStorage.getItem(KEY);
      return value === 'light' || value === 'dark' || value === 'system' ? value : 'system';
    } catch (error) {
      return 'system';
    }
  }

  function resolve(preference) {
    if (preference === 'system') return media && media.matches ? 'dark' : 'light';
    return preference;
  }

  function apply(preference) {
    var resolved = resolve(preference);
    root.setAttribute('data-theme', resolved);
    root.setAttribute('data-theme-preference', preference);
    root.style.colorScheme = resolved;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', resolved === 'dark' ? DARK : LIGHT);
    syncManifest(resolved);
    try {
      window.dispatchEvent(
        new CustomEvent('epapug-theme-change', { detail: { preference: preference, resolved: resolved } })
      );
    } catch (error) {
      /* CustomEvent niedostępny: motyw i tak jest już zastosowany. */
    }
  }

  function syncManifest(resolved) {
    var link = document.querySelector('link[rel="manifest"]');
    if (!link) return;
    var href = resolved === 'dark' ? '/manifest-dark.webmanifest?v=2' : '/manifest.webmanifest?v=2';
    if (link.getAttribute('href') !== href) link.setAttribute('href', href);
  }

  function set(preference) {
    var next = preference === 'light' || preference === 'dark' || preference === 'system' ? preference : 'system';
    try {
      window.localStorage.setItem(KEY, next);
    } catch (error) {
      /* Brak localStorage: motyw działa do końca sesji. */
    }
    apply(next);
  }

  window.epapugTheme = { key: KEY, get: readPreference, resolved: function () { return resolve(readPreference()); }, set: set };

  try {
    if (window.localStorage.getItem('epapug.disclaimer.consent')) root.setAttribute('data-consent', '1');
  } catch (error) {
    /* Brak localStorage: statyczny disclaimer zostaje widoczny do zamontowania Reacta. */
  }

  apply(readPreference());

  if (media) {
    var onSystemChange = function () {
      if (readPreference() === 'system') apply('system');
    };
    if (media.addEventListener) media.addEventListener('change', onSystemChange);
    else if (media.addListener) media.addListener(onSystemChange);
  }

  window.addEventListener('storage', function (event) {
    if (!event.key || event.key === KEY) apply(readPreference());
  });

  document.addEventListener('DOMContentLoaded', function () {
    syncManifest(resolve(readPreference()));
  });
})();
