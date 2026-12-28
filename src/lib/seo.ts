import { useEffect } from 'react';
import { SITE_URL } from '../routeMeta';
import type { AlternateLink } from '../i18n/seo';

export { SITE_URL };

export interface UseSeoOptions {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  ogLocale?: string;
  alternates?: AlternateLink[];
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMeta(attr: 'name' | 'property', key: string): void {
  const el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (el) {
    el.remove();
  }
}

function upsertCanonical(href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function removeJsonLd(): void {
  const existing = document.head.querySelectorAll<HTMLScriptElement>(
    'script[type="application/ld+json"][data-seo-jsonld="true"]'
  );
  existing.forEach((el) => el.remove());
}

function upsertJsonLd(data: Record<string, unknown> | Array<Record<string, unknown>>): void {
  const items = Array.isArray(data) ? data : [data];
  removeJsonLd();
  for (const item of items) {
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.setAttribute('data-seo-jsonld', 'true');
    el.textContent = JSON.stringify(item);
    document.head.appendChild(el);
  }
}

function removeHreflangLinks(): void {
  const existing = document.head.querySelectorAll<HTMLLinkElement>(
    'link[rel="alternate"][data-seo-hreflang="true"]'
  );
  existing.forEach((el) => el.remove());
}

function upsertHreflangLinks(alternates: AlternateLink[]): void {
  removeHreflangLinks();
  for (const alt of alternates) {
    const el = document.createElement('link');
    el.setAttribute('rel', 'alternate');
    el.setAttribute('hreflang', alt.hreflang);
    el.setAttribute('href', alt.href);
    el.setAttribute('data-seo-hreflang', 'true');
    document.head.appendChild(el);
  }
}

export function buildCanonicalUrl(path: string): string {
  const cleanPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${cleanPath}`;
}

export function useSeo(options: UseSeoOptions | null): void {
  const hasOptions = options !== null;
  const title = options?.title;
  const description = options?.description;
  const path = options?.path;
  const noindex = options?.noindex ?? false;
  const ogLocale = options?.ogLocale;
  const alternates = options?.alternates;
  const jsonLd = options?.jsonLd;

  useEffect(() => {
    if (!hasOptions || title === undefined || description === undefined || path === undefined) {
      return;
    }
    const canonicalUrl = buildCanonicalUrl(path);

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertCanonical(canonicalUrl);

    if (ogLocale) {
      upsertMeta('property', 'og:locale', ogLocale);
    } else {
      removeMeta('property', 'og:locale');
    }

    if (alternates && alternates.length > 0) {
      upsertHreflangLinks(alternates);
    } else {
      removeHreflangLinks();
    }

    if (noindex) {
      upsertMeta('name', 'robots', 'noindex');
    } else {
      removeMeta('name', 'robots');
    }

    if (jsonLd) {
      upsertJsonLd(jsonLd);
    } else {
      removeJsonLd();
    }
  }, [hasOptions, title, description, path, noindex, ogLocale, alternates, jsonLd]);
}
