import React, { useEffect, useRef } from 'react';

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
  slot = '3327472051439291',
  format = 'auto',
  className = '',
  minHeight = '120px'
}: AdSenseBannerProps) {
  const adRef = useRef<HTMLModElement | null>(null);

  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && adRef.current) {
        // Push ad only if not already loaded in this slot
        if (!adRef.current.getAttribute('data-adsbygoogle-status')) {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        }
      }
    } catch (e) {
      // Gracefully catch ad-blocker or dev environment exceptions
    }
  }, []);

  return (
    <aside
      aria-label="Advertisement"
      className={`w-full max-w-4xl mx-auto my-8 px-4 text-center ${className}`}
    >
      <div className="text-[10px] font-mono uppercase tracking-widest text-stone-400 mb-1 select-none">
        Advertisement
      </div>
      <div
        className="w-full rounded-2xl bg-stone-50/60 border border-stone-200/60 p-3 flex items-center justify-center overflow-hidden transition"
        style={{ minHeight }}
      >
        <ins
          ref={adRef}
          className="adsbygoogle block w-full text-center"
          style={{ display: 'block', minHeight: '90px' }}
          data-ad-client="ca-pub-3327472051439291"
          data-ad-slot={slot}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}
