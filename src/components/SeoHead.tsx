import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const BASE = 'https://epapug.dremauslab.pl';

/**
 * Per-route canonical i og:url. SPA nie ma prerenderu, więc jeden statyczny
 * canonical w index.html wskazywałby wszystkie podstrony na stronę główną.
 */
export default function SeoHead() {
  const { pathname } = useLocation();
  useEffect(() => {
    const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const href = `${BASE}${clean}`;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = href;
    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = href;
  }, [pathname]);
  return null;
}
