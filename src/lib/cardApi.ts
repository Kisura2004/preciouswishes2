import type { CardDesign, StoredCardRecord, StoredCardType } from '../types';
import { serializeCard } from '../utils';

export interface CreateShortCardInput {
  cardType: StoredCardType;
  recipientName?: string;
  senderName?: string;
  title?: string;
  message?: string;
  occasion?: string;
  themeId?: string;
  fontPairing?: string;
  mediaUrls?: string[];
  design?: CardDesign | null;
  payload?: Record<string, any> | null;
}

export interface CreateShortCardResult {
  slug: string;
  url: string;
  ogImageUrl: string;
  savedRemotely: boolean;
  card?: StoredCardRecord;
}

export function getCanonicalBaseHost(): string {
  if (typeof window === 'undefined') return 'https://preciouswishes.com';
  const origin = window.location.origin;
  return origin.includes('localhost') || origin.includes('127.0.0.1')
    ? origin
    : 'https://preciouswishes.com';
}

export async function createShortCard(input: CreateShortCardInput): Promise<CreateShortCardResult> {
  const baseHost = getCanonicalBaseHost();

  try {
    const res = await fetch('/api/cards', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });

    if (res.ok) {
      const data = await res.json();
      if (data?.slug) {
        const slug = String(data.slug);
        const ogParams = new URLSearchParams({ slug });
        if (input.recipientName) ogParams.set('r', input.recipientName);
        if (input.senderName) ogParams.set('s', input.senderName);
        if (input.themeId) ogParams.set('theme', input.themeId);
        if (input.occasion) ogParams.set('occ', input.occasion);

        return {
          slug,
          url: `${baseHost}/c/${slug}`,
          ogImageUrl: `${baseHost}/api/og?${ogParams.toString()}`,
          savedRemotely: true,
          card: data.card,
        };
      }
    }
  } catch (err) {
    console.warn('[cardApi] Primary /api/cards save fallback:', err);
  }

  // Fallback legacy /api/share or URL hash encoding if DB endpoint unreachable
  const fallbackChars = '23456789abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ';
  let localSlug = '';
  for (let i = 0; i < 7; i++) {
    localSlug += fallbackChars.charAt(Math.floor(Math.random() * fallbackChars.length));
  }

  let fallbackUrl = `${baseHost}/c/${localSlug}`;
  if (input.design) {
    fallbackUrl = `${baseHost}/c/${localSlug}#card=${serializeCard(input.design)}`;
  }

  return {
    slug: localSlug,
    url: fallbackUrl,
    ogImageUrl: `${baseHost}/api/og?slug=${encodeURIComponent(localSlug)}`,
    savedRemotely: false,
  };
}

export function getPreloadedInitialCard(slug?: string): StoredCardRecord | null {
  if (typeof window === 'undefined') return null;
  const preloaded = (window as any).__INITIAL_CARD__ as StoredCardRecord | undefined;
  if (!preloaded) return null;
  if (slug && preloaded.slug !== slug) return null;
  return preloaded;
}

export async function fetchCardBySlug(slug: string): Promise<StoredCardRecord | null> {
  const preloaded = getPreloadedInitialCard(slug);
  if (preloaded) return preloaded;

  try {
    const res = await fetch(`/api/cards/${encodeURIComponent(slug)}`);
    if (res.ok) {
      const data = await res.json();
      if (data?.card) return data.card as StoredCardRecord;
    }
  } catch (err) {
    console.warn('[cardApi] /api/cards lookup fallback:', err);
  }

  return null;
}
