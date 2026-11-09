import React, { useEffect, useRef, useState } from 'react';

interface ScrollFadeProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  once?: boolean;
  key?: React.Key;
}

/**
 * ScrollFade
 * High-performance scroll-reveal component.
 * Animates elements in smoothly once they enter the viewport.
 * 
 * Crucial Stability Fix:
 * Uses `once: true` by default so elements remain visible once revealed.
 * Disconnecting upon entry completely prevents the infinite layout-oscillation glitch
 * that occurs when elements exit the top of the screen (where translate-y shifts the
 * element back across the intersection threshold, causing rapid flickering/jitter).
 */
export default function ScrollFade({
  children,
  className = '',
  delayMs = 0,
  once = true
}: ScrollFadeProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Fast check: If element is already in the viewport on mount, reveal immediately without layout jitter
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setIsVisible(true);
      if (once) return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) {
            // Permanently unobserve once visible to prevent exit glitches at top of viewport
            observer.unobserve(entry.target);
          }
        } else if (!once) {
          // If once is false, only reset when element scrolled off the BOTTOM of the screen.
          // NEVER reset when exiting off the TOP (boundingClientRect.top < 0) as that triggers
          // an infinite transform/intersection feedback loop.
          if (entry.boundingClientRect.top > 0) {
            setIsVisible(false);
          }
        }
      },
      {
        threshold: 0.08, // Trigger gently as soon as element begins entering
        rootMargin: '0px 0px -20px 0px'
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [once]);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delayMs}ms`
      }}
      className={`transition-all duration-700 ease-out transform ${
        isVisible
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 translate-y-8 scale-[0.98] pointer-events-none'
      } ${className}`}
    >
      {children}
    </div>
  );
}

