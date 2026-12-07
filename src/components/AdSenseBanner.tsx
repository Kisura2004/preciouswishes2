import React, { useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    adsbygoogle?: any[];
  }
}

interface AdSenseBannerProps {
  slot?: string;
  format?: 'auto' | 'fluid' | 'horizontal' | 'rectangle';
  className?: string;
  minHeight?: string;
}

export default function AdSenseBanner({
  slot,
  format = 'auto',
  className = '',
  minHeight = '120px'
}: AdSenseBannerProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const adRef = useRef<HTMLModElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Use IntersectionObserver to lazy-load ads strictly when approaching viewport
    if ('IntersectionObserver' in window && containerRef.current) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        },
        { rootMargin: '300px' }
      );
      observer.observe(containerRef.current);
      return () => observer.disconnect();
    } else {
      setIsVisible(true);
    }
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    try {
      if (typeof window !== 'undefined' && adRef.current) {
        // Push ad only if not already loaded in this slot
        if (!adRef.current.getAttribute('data-adsbygoogle-status')) {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        }
      }
    } catch {
      // Gracefully catch ad-blocker or dev environment exceptions
    }
  }, [isVisible]);

  // Only assign valid numeric ad slot IDs (not the account publisher ID or dummy strings)
  const isDummySlot = slot === '7890123456' || slot === '1234567890' || slot === '0123456789';
  const validSlot = slot && !isDummySlot && slot !== '3327472051439291' && /^\d{8,12}$/.test(slot) ? slot : undefined;

  // Never render empty bordered "Advertisement" placeholder boxes when no explicit slot ID is configured;
  // Google Auto Ads places responsive units natively across eligible editorial routes.
  if (!validSlot) {
    return null;
  }

  return (
    <aside
      ref={containerRef}
      aria-label="Advertisement"
      className={`w-full max-w-4xl mx-auto my-8 px-4 text-center ${className}`}
    >
      <div className="text-[10px] font-mono uppercase tracking-widest text-stone-600 mb-1 select-none">
        Advertisement
      </div>
      <div
        className="w-full rounded-2xl bg-stone-50/60 border border-stone-200/60 p-3 flex items-center justify-center overflow-hidden transition"
        style={{ minHeight }}
      >
        {isVisible && (
          <ins
            ref={adRef}
            className="adsbygoogle block w-full text-center"
            style={{ display: 'block', minHeight: '90px' }}
            data-ad-client="ca-pub-3327472051439291"
            data-ad-slot={validSlot}
            data-ad-format={format}
            data-full-width-responsive="true"
          />
        )}
      </div>
    </aside>
  );
}
