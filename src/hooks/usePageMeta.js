import { useEffect } from 'react';
import { SITE } from '../data/site';

const upsert = (selector, create) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  return el;
};

const setMeta = (attr, key, content) => {
  upsert(`meta[${attr}="${key}"]`, () => {
    const el = document.createElement('meta');
    el.setAttribute(attr, key);
    return el;
  }).setAttribute('content', content);
};

/** Per-route title, description, canonical URL and Open Graph tags (no extra dependency). */
export default function usePageMeta({ title, description, path = '/' }) {
  useEffect(() => {
    const url = `${SITE.url}${path === '/' ? '' : path}`;
    document.title = title;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    upsert('link[rel="canonical"]', () => {
      const el = document.createElement('link');
      el.rel = 'canonical';
      return el;
    }).setAttribute('href', url);
  }, [title, description, path]);
}
