import { useEffect } from 'react';
import {
  formatSeoTitle,
  formatSeoDescription,
  BASE_APEX_URL,
  DEFAULT_OG_IMAGE,
  DEFAULT_KEYWORDS,
  SEO_BRAND_NAME
} from '../utils/seoMetadata';

interface MetadataProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  structuredData?: Record<string, any> | Array<Record<string, any>>;
  ogImage?: string;
  ogType?: 'website' | 'article';
  noindex?: boolean;
}

function setOrCreateMeta(selector: string, attrName: string, attrVal: string, content: string) {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrVal);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setOrCreateLink(rel: string, href: string, extraAttrs?: Record<string, string>) {
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
  if (extraAttrs) {
    for (const [key, val] of Object.entries(extraAttrs)) {
      el.setAttribute(key, val);
    }
  }
}

export function useDocumentMetadata({
  title,
  description,
  keywords,
  canonicalUrl,
  structuredData,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = 'website',
  noindex = false
}: MetadataProps) {
  useEffect(() => {
    // 1. Format Title strictly to 50–60 characters with primary keyword near front and " | Precious Wishes"
    const finalTitle = formatSeoTitle(title);
    document.title = finalTitle;

    // 2. Format Meta Description strictly to 140–160 characters with clear call to action
    const finalDescription = formatSeoDescription(description);

    // 3. Set Robots Directive
    setOrCreateMeta('meta[name="robots"]', 'name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');

    // 4. Set Meta Description & Keywords
    setOrCreateMeta('meta[name="description"]', 'name', 'description', finalDescription);
    setOrCreateMeta('meta[name="keywords"]', 'name', 'keywords', keywords || DEFAULT_KEYWORDS);
    setOrCreateMeta('meta[name="author"]', 'name', 'author', SEO_BRAND_NAME);

    // 5. Enforce Canonical Tag with apex domain
    let currentUrl: string;
    if (canonicalUrl) {
      currentUrl = canonicalUrl
        .replace(/^https?:\/\/(www\.)?preciouswishes\.com/i, BASE_APEX_URL)
        .replace(/(.)\/+$/, '$1');
      if (!currentUrl.startsWith(BASE_APEX_URL)) {
        const cleanP = currentUrl.replace(/^https?:\/\/[^/]+/, '');
        currentUrl = `${BASE_APEX_URL}${cleanP === '/' ? '/' : cleanP.replace(/\/+$/, '') || '/'}`;
      }
    } else {
      const cleanPath = window.location.pathname === '/' ? '' : window.location.pathname.replace(/\/+$/, '');
      currentUrl = `${BASE_APEX_URL}${cleanPath || '/'}`;
    }
    setOrCreateLink('canonical', currentUrl);

    // 6. Open Graph Tags
    setOrCreateMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SEO_BRAND_NAME);
    setOrCreateMeta('meta[property="og:title"]', 'property', 'og:title', finalTitle);
    setOrCreateMeta('meta[property="og:description"]', 'property', 'og:description', finalDescription);
    setOrCreateMeta('meta[property="og:url"]', 'property', 'og:url', currentUrl);
    setOrCreateMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    setOrCreateMeta('meta[property="og:image"]', 'property', 'og:image', ogImage);
    setOrCreateMeta('meta[property="og:image:width"]', 'property', 'og:image:width', '1200');
    setOrCreateMeta('meta[property="og:image:height"]', 'property', 'og:image:height', '630');
    setOrCreateMeta('meta[property="og:image:type"]', 'property', 'og:image:type', 'image/png');
    setOrCreateMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', finalTitle);

    // 7. Twitter Card Tags
    setOrCreateMeta('meta[property="twitter:card"]', 'property', 'twitter:card', 'summary_large_image');
    setOrCreateMeta('meta[property="twitter:title"]', 'property', 'twitter:title', finalTitle);
    setOrCreateMeta('meta[property="twitter:description"]', 'property', 'twitter:description', finalDescription);
    setOrCreateMeta('meta[property="twitter:image"]', 'property', 'twitter:image', ogImage);
    setOrCreateMeta('meta[property="twitter:image:alt"]', 'property', 'twitter:image:alt', finalTitle);
    setOrCreateMeta('meta[property="twitter:url"]', 'property', 'twitter:url', currentUrl);

    // 8. Ensure Favicon, Apple Touch Icon & Web Manifest links in <head>
    setOrCreateLink('icon', '/favicon.ico', { sizes: 'any' });
    setOrCreateLink('apple-touch-icon', '/apple-touch-icon.png', { sizes: '180x180' });
    setOrCreateLink('manifest', '/site.webmanifest');

    // 9. Structured Data (JSON-LD)
    let scriptJsonLd = document.getElementById('json-ld-structured-data') as HTMLScriptElement | null;
    const finalSchema = structuredData || getDefaultSchema(finalTitle, finalDescription, currentUrl);
    if (scriptJsonLd) {
      scriptJsonLd.textContent = JSON.stringify(finalSchema);
    } else {
      scriptJsonLd = document.createElement('script');
      scriptJsonLd.id = 'json-ld-structured-data';
      scriptJsonLd.type = 'application/ld+json';
      scriptJsonLd.textContent = JSON.stringify(finalSchema);
      document.head.appendChild(scriptJsonLd);
    }
  }, [title, description, keywords, canonicalUrl, structuredData, ogImage, ogType, noindex]);
}

function getDefaultSchema(title: string, description: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": title,
    "description": description,
    "url": url,
    "publisher": {
      "@type": "Organization",
      "name": SEO_BRAND_NAME,
      "logo": {
        "@type": "ImageObject",
        "url": `${BASE_APEX_URL}/logo.png`
      }
    }
  };
}
