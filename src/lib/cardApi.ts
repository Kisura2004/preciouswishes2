import type { CardDesign, StoredCardRecord, StoredCardType } from '../types';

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
  draftId?: string;
  featureKey?: string;
}

export interface CreateShortCardResult {
  slug: string;
  url: string;
  ogImageUrl: string;
  savedRemotely: boolean;
  card?: StoredCardRecord;
  errorCode?: string;
  status?: number;
}

export function getCanonicalBaseHost(): string {
  if (typeof window === 'undefined') return 'https://preciouswishes.com';
  const origin = window.location.origin;
  return origin.includes('localhost') || origin.includes('127.0.0.1')
    ? origin
    : 'https://preciouswishes.com';
}

function stripHeavyInlineDataUrls(design: CardDesign): CardDesign {
  const copy: CardDesign = JSON.parse(JSON.stringify(design));
  if (copy.backgroundImage?.startsWith('data:image')) delete copy.backgroundImage;
  if (copy.coverImage?.startsWith('data:image')) delete copy.coverImage;
  if (copy.coverStampImage?.startsWith('data:image')) delete copy.coverStampImage;
  if (Array.isArray(copy.elements)) {
    copy.elements = copy.elements.filter((el) => !(el.type === 'image' && el.src?.startsWith('data:image')));
  }
  return copy;
}

function buildShortResult(
  baseHost: string,
  slug: string,
  input: CreateShortCardInput,
  savedRemotely: boolean,
  card?: StoredCardRecord
): CreateShortCardResult {
  const ogParams = new URLSearchParams({ slug });
  if (input.recipientName) ogParams.set('r', input.recipientName);
  if (input.senderName) ogParams.set('s', input.senderName);
  if (input.themeId) ogParams.set('theme', input.themeId);
  if (input.occasion) ogParams.set('occ', input.occasion);

  return {
    slug,
    url: `${baseHost}/c/${slug}`,
    ogImageUrl: `${baseHost}/api/og?${ogParams.toString()}`,
    savedRemotely,
    ...(card ? { card } : {}),
  };
}

export async function createShortCard(input: CreateShortCardInput): Promise<CreateShortCardResult> {
  const baseHost = getCanonicalBaseHost();

  try {
    let res = await fetch('/api/cards', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });

    // If uploaded photo data exceeds Vercel 4.5MB payload limit, retry once with compact inline images stripped
    if (res.status === 413 && input.design) {
      const compactInput: CreateShortCardInput = {
        ...input,
        design: stripHeavyInlineDataUrls(input.design),
      };
      res = await fetch('/api/cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(compactInput),
      });
    }

    if (res.ok) {
      const data = await res.json();
      if (data?.slug) {
        return buildShortResult(baseHost, String(data.slug), input, true, data.card);
      }
    } else if (res.status === 403) {
      const errData = await res.json().catch(() => ({}));
      if (errData?.code === 'UNLOCK_REQUIRED') {
        return {
          slug: '',
          url: '',
          ogImageUrl: '',
          savedRemotely: false,
          errorCode: 'UNLOCK_REQUIRED',
          status: 403,
        };
      }
    }
  } catch (err) {
    console.warn('[cardApi] Primary /api/cards save warning:', err);
  }

  // Secondary backend attempt via legacy /api/share if design is present
  if (input.design) {
    try {
      const shareRes = await fetch('/api/share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          design: input.design,
          recipientName: input.recipientName,
          senderName: input.senderName,
          title: input.title,
          message: input.message,
          themeId: input.themeId,
        }),
      });
      if (shareRes.ok) {
        const shareData = await shareRes.json();
        const slug = String(shareData?.slug || shareData?.id || '');
        if (slug) {
          return buildShortResult(baseHost, slug, input, true, shareData.card);
        }
      }
    } catch (err) {
      console.warn('[cardApi] Secondary /api/share fallback warning:', err);
    }
  }

  // Never generate bloated multi-KB #card= links when backend storage fails;
  // keep the URL short and signal savedRemotely: false so the UI can warn cleanly.
  const fallbackChars = '23456789abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ';
  let localSlug = '';
  for (let i = 0; i < 7; i++) {
    localSlug += fallbackChars.charAt(Math.floor(Math.random() * fallbackChars.length));
  }

  return buildShortResult(baseHost, localSlug, input, false);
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
