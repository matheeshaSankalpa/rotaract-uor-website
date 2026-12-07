import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
export function useMetadata(
  title,
  description = 'Service, leadership and fellowship at the Rotaract Club of University of Ruhuna, Sri Lanka.',
  image,
) {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = `${title} | Rotaract Ruhuna`;
    function meta(key, value, property = false) {
      let el = document.head.querySelector(`meta[${property ? 'property' : 'name'}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(property ? 'property' : 'name', key);
        document.head.append(el);
      }
      el.content = value;
    }
    meta('description', description);
    meta('og:title', document.title, true);
    meta('og:description', description, true);
    const domain = import.meta.env.VITE_SITE_URL;
    document.querySelector('meta[property="og:image"]')?.remove();
    if (domain) {
      let canonical = document.head.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.append(canonical);
      }
      canonical.href = new URL(pathname, domain).href;
      meta('og:url', canonical.href, true);
      if (image) meta('og:image', new URL(image, domain).href, true);
    }
  }, [title, description, image, pathname]);
}
