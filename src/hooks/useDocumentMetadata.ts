import { useEffect } from 'react';
import {
  formatSeoTitle,
  formatSeoDescription,
  BASE_APEX_URL,
  DEFAULT_OG_IMAGE,
  DEFAULT_KEYWORDS,
  SEO_BRAND_NAME,
} from '../utils/seoCore';

interface MetadataProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  structuredData?: Record<string, any> | Array<Record<string, any>>;
  ogImage?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  ogImageType?: string;
  ogImageAlt?: string;
  ogType?: 'website' | 'article';
  siteName?: string;
  author?: string;
  rawTitle?: boolean;
  rawDescription?: boolean;
  noindex?: boolean;
  robots?: string;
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
  ogImageWidth = 1200,
  ogImageHeight = 630,
  ogImageType = 'image/png',
  ogImageAlt,
  ogType = 'website',
  siteName = SEO_BRAND_NAME,
  author = SEO_BRAND_NAME,
  rawTitle = false,
  rawDescription = false,
  noindex = false,
  robots
}: MetadataProps) {
  useEffect(() => {
    // 1. Format Title (preserve exact title when requested for standalone sub-sites like /weddings)
    const finalTitle = rawTitle ? title : formatSeoTitle(title);
    document.title = finalTitle;

    // 2. Format Meta Description
    const finalDescription = rawDescription ? description : formatSeoDescription(description);

    // 3. Set Robots Directive
    setOrCreateMeta('meta[name="robots"]', 'name', 'robots', robots || (noindex ? 'noindex, nofollow' : 'index, follow'));

    // 4. Set Meta Description & Keywords
    setOrCreateMeta('meta[name="description"]', 'name', 'description', finalDescription);
    setOrCreateMeta('meta[name="keywords"]', 'name', 'keywords', keywords || DEFAULT_KEYWORDS);
    setOrCreateMeta('meta[name="author"]', 'name', 'author', author);

    // 5. Enforce Canonical Tag with apex domain
    const activePath = window.location.pathname === '/' ? '/' : window.location.pathname.replace(/\/+$/, '') || '/';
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
      currentUrl = `${BASE_APEX_URL}${activePath}`;
    }
    setOrCreateLink('canonical', currentUrl);

    const resolvedAlt = ogImageAlt || finalTitle;

    // 6. Open Graph Tags
    setOrCreateMeta('meta[property="og:site_name"]', 'property', 'og:site_name', siteName);
    setOrCreateMeta('meta[property="og:title"]', 'property', 'og:title', finalTitle);
    setOrCreateMeta('meta[property="og:description"]', 'property', 'og:description', finalDescription);
    setOrCreateMeta('meta[property="og:url"]', 'property', 'og:url', currentUrl);
    setOrCreateMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    setOrCreateMeta('meta[property="og:image"]', 'property', 'og:image', ogImage);
    if (ogImage.startsWith('https://')) {
      setOrCreateMeta('meta[property="og:image:secure_url"]', 'property', 'og:image:secure_url', ogImage);
    } else {
      document.querySelector('meta[property="og:image:secure_url"]')?.remove();
    }
    if (ogImageWidth > 0 && ogImageHeight > 0) {
      setOrCreateMeta('meta[property="og:image:width"]', 'property', 'og:image:width', String(ogImageWidth));
      setOrCreateMeta('meta[property="og:image:height"]', 'property', 'og:image:height', String(ogImageHeight));
    } else {
      document.querySelector('meta[property="og:image:width"]')?.remove();
      document.querySelector('meta[property="og:image:height"]')?.remove();
    }
    setOrCreateMeta('meta[property="og:image:type"]', 'property', 'og:image:type', ogImageType);
    setOrCreateMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', resolvedAlt);

    // 7. Twitter Card Tags
    setOrCreateMeta('meta[property="twitter:card"]', 'property', 'twitter:card', 'summary_large_image');
    setOrCreateMeta('meta[property="twitter:title"]', 'property', 'twitter:title', finalTitle);
    setOrCreateMeta('meta[property="twitter:description"]', 'property', 'twitter:description', finalDescription);
    setOrCreateMeta('meta[property="twitter:image"]', 'property', 'twitter:image', ogImage);
    setOrCreateMeta('meta[property="twitter:image:alt"]', 'property', 'twitter:image:alt', resolvedAlt);
    setOrCreateMeta('meta[property="twitter:url"]', 'property', 'twitter:url', currentUrl);

    // 8. Preserve unified Favicon, Apple Touch Icon & Web Manifest links in <head>
    if (!document.querySelector('link[rel="icon"]')) {
      setOrCreateLink('icon', '/favicon-48x48.png', { sizes: '48x48', type: 'image/png' });
    }
    if (!document.querySelector('link[rel="apple-touch-icon"]')) {
      setOrCreateLink('apple-touch-icon', '/apple-touch-icon.png', { sizes: '180x180' });
    }
    if (!document.querySelector('link[rel="manifest"]')) {
      setOrCreateLink('manifest', '/site.webmanifest');
    }

    // 9. Structured Data (JSON-LD)
    const writeSchema = (schemaObj: any) => {
      let scriptJsonLd = document.getElementById('json-ld-structured-data') as HTMLScriptElement | null;
      const jsonLdString = JSON.stringify(schemaObj, null, 2);
      if (scriptJsonLd) {
        scriptJsonLd.textContent = jsonLdString;
      } else {
        scriptJsonLd = document.createElement('script');
        scriptJsonLd.id = 'json-ld-structured-data';
        scriptJsonLd.type = 'application/ld+json';
        scriptJsonLd.textContent = jsonLdString;
        document.head.appendChild(scriptJsonLd);
      }
    };

    let cancelled = false;
    if (structuredData) {
      writeSchema(structuredData);
    } else {
      import('../utils/seoMetadata')
        .then(({ getStructuredDataForPath }) => {
          if (!cancelled) {
            writeSchema(getStructuredDataForPath(activePath));
          }
        })
        .catch(() => {});
    }

    return () => {
      cancelled = true;
    };
  }, [title, description, keywords, canonicalUrl, structuredData, ogImage, ogImageWidth, ogImageHeight, ogImageType, ogImageAlt, ogType, siteName, author, rawTitle, rawDescription, noindex, robots]);
}
