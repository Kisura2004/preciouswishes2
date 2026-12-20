import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Privacy-friendly, client-side analytics tracker.
 * Dispatches non-blocking, anonymized page views and events
 * (path, referrer domain, device category, timestamp).
 * Zero personal identity, zero cookies, zero PII collected.
 */
export function usePageTracker() {
  const location = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    // Skip tracking on localhost / local test environments to prevent 404s and data pollution
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') return;

    // Detect device category
    const width = window.innerWidth;
    let device: 'mobile' | 'desktop' | 'tablet' = 'desktop';
    if (width < 640) {
      device = 'mobile';
    } else if (width < 1024) {
      device = 'tablet';
    }

    const payload = {
      eventType: 'pageview',
      path: location.pathname + location.search,
      referrer: document.referrer ? new URL(document.referrer, window.location.origin).hostname : 'Direct',
      device,
      timestamp: new Date().toISOString()
    };

    // Use non-blocking sendBeacon or fetch
    try {
      if (navigator.sendBeacon) {
        const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
        navigator.sendBeacon('/api/analytics/track', blob);
      } else {
        fetch('/api/analytics/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          keepalive: true
        }).catch(() => {});
      }
    } catch {
      // Fail silently
    }
  }, [location.pathname, location.search]);
}

/**
 * Helper to record high-intent custom events (e.g. card creation, card shares).
 */
export function trackCustomEvent(
  eventType:
    | 'card_created'
    | 'card_opened'
    | 'card_shared'
    | 'return_card_clicked'
    | 'weddings_whatsapp_clicked',
  details?: { path?: string; cardId?: string; channel?: string }
) {
  if (typeof window === 'undefined') return;
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') return;

  const width = window.innerWidth;
  let device: 'mobile' | 'desktop' | 'tablet' = 'desktop';
  if (width < 640) device = 'mobile';
  else if (width < 1024) device = 'tablet';

  const payload = {
    eventType,
    path: details?.path || window.location.pathname,
    referrer: details?.channel || 'App',
    channel: details?.channel || '',
    device,
    cardId: details?.cardId,
    timestamp: new Date().toISOString()
  };

  try {
    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).catch(() => {});
  } catch {}
}
