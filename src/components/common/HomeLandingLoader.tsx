import React, { useEffect, useState } from 'react';
import { CatHeartLogo } from '../CatHeartLogo';

export interface HomeLandingLoaderProps {
  ready: boolean;
  progress: number;
}

/**
 * Refined nocturnal stationery loading overlay shown once per session while
 * critical homepage assets (fonts, logo, hero backdrop/3D canvas, and top card
 * previews) finish loading together so everything reveals cleanly in one beat.
 */
export const HomeLandingLoader: React.FC<HomeLandingLoaderProps> = ({ ready, progress }) => {
  const [unmounted, setUnmounted] = useState(false);
  const clamped = Math.max(8, Math.min(100, Math.round(progress)));

  useEffect(() => {
    if (!ready) return;
    const t = window.setTimeout(() => setUnmounted(true), 680);
    return () => window.clearTimeout(t);
  }, [ready]);

  if (unmounted) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading PreciousWishes"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center transition-opacity duration-700 ease-out ${
        ready ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background:
          'radial-gradient(ellipse at 50% 42%, #17120c 0%, #0b0907 58%, #050403 100%)',
      }}
    >
      {/* Subtle warm ambient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 46%, rgba(197,164,103,0.14) 0%, transparent 46%)',
        }}
      />

      <div className="relative flex flex-col items-center gap-6 px-6">
        {/* Logo framed by a delicate antique-gold orbital ring */}
        <div className="relative flex items-center justify-center w-28 h-28">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-[#C5A467]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-transparent border-t-[#C5A467]/85 border-r-[#C5A467]/30 animate-spin"
            style={{ animationDuration: '2.2s' }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-2.5 rounded-full bg-[#C5A467]/10 blur-xl animate-pulse"
          />
          <CatHeartLogo size={68} priority={true} className="relative" />
        </div>

        <div className="flex flex-col items-center gap-2 text-center">
          <span className="font-serif text-2xl sm:text-3xl tracking-wide text-[#FCF8EF]">
            PreciousWishes
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#C5A467]/80">
            Preparing your stationery
          </span>
        </div>

        {/* Hairline antique-gold progress bar */}
        <div className="w-44 sm:w-52 h-[2px] rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#8A6732] via-[#E5C88B] to-[#C5A467] transition-all duration-300 ease-out"
            style={{ width: `${clamped}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default HomeLandingLoader;
