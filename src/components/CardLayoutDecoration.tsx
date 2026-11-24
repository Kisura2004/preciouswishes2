import React from 'react';
import { CardLayoutVariant, CardTone } from '../types';

interface CardLayoutDecorationProps {
  layoutVariant?: CardLayoutVariant | string;
  tone?: CardTone;
  isMini?: boolean;
  className?: string;
  recipientName?: string;
  senderName?: string;
}

/**
 * CardLayoutDecoration renders the structural, ornamental, and stationery
 * framing frameworks across all 12 bespoke template layouts:
 * 
 * It renders paper textures, foil borders, hairline rules, corner flourishes,
 * and decorative SVGs WITHOUT any static text.
 * All text content (headlines, messages, badges, dates, footers) lives in
 * `design.elements` so that users can freely click, edit, style, and move every element!
 */
export const CardLayoutDecoration: React.FC<CardLayoutDecorationProps> = ({
  layoutVariant = 'luxury-foil',
  tone,
  isMini = false,
  className = '',
}) => {
  const variant = layoutVariant || 'luxury-foil';

  switch (variant) {
    // -------------------------------------------------------------------------
    // 1. editorial-frame (bday-candlelight)
    // -------------------------------------------------------------------------
    case 'editorial-frame':
    case 'editorial-minimal':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Subtle paper grain texture */}
          <div className="absolute inset-0 bg-stone-900/[0.02] mix-blend-multiply" />
          
          {/* Inset Double Hairline Border */}
          <div className="absolute inset-2 sm:inset-3 border border-stone-300/80 rounded-sm" />
          <div className="absolute inset-2.5 sm:inset-4 border border-stone-200/50 rounded-xs" />

          {/* Minimalist corner crop marks */}
          <div className="absolute top-1 left-1 w-2.5 h-2.5 border-t border-l border-stone-400/50" />
          <div className="absolute top-1 right-1 w-2.5 h-2.5 border-t border-r border-stone-400/50" />
          <div className="absolute bottom-1 left-1 w-2.5 h-2.5 border-b border-l border-stone-400/50" />
          <div className="absolute bottom-1 right-1 w-2.5 h-2.5 border-b border-r border-stone-400/50" />
        </div>
      );

    // -------------------------------------------------------------------------
    // 2. swiss-grid-poster (bday-cake-mandatory)
    // -------------------------------------------------------------------------
    case 'swiss-grid-poster':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Geometric Grid Border */}
          <div className="absolute inset-2 sm:inset-3 border-2 border-amber-200/30 rounded-xs" />
          
          {/* Horizontal Grid Divider Rules */}
          <div className="absolute top-[16%] left-3 right-3 h-[1px] bg-amber-200/20" />
          <div className="absolute top-[28%] left-3 right-3 h-[1px] bg-amber-200/20" />
          <div className="absolute top-[70%] left-3 right-3 h-[1px] bg-amber-200/20" />
          <div className="absolute top-[84%] left-3 right-3 h-[1px] bg-amber-200/20" />

          {/* Accent Corner Blocks */}
          <div className="absolute top-2 left-2 w-2 h-2 bg-amber-300/40" />
          <div className="absolute top-2 right-2 w-2 h-2 bg-amber-300/40" />
          <div className="absolute bottom-2 left-2 w-2 h-2 bg-amber-300/40" />
          <div className="absolute bottom-2 right-2 w-2 h-2 bg-amber-300/40" />
        </div>
      );

    // -------------------------------------------------------------------------
    // 3. polaroid-postcard (bday-golden-trip)
    // -------------------------------------------------------------------------
    case 'polaroid-postcard':
    case 'vintage-postcard':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Subtle vintage postcard aged vignette */}
          <div className="absolute inset-0 bg-amber-950/[0.03] shadow-[inset_0_0_24px_rgba(120,53,15,0.06)]" />

          {/* Circular Postmark Cancellation Graphic in Top Right */}
          <div className={`absolute top-2 right-3 ${isMini ? 'w-8 h-8' : 'w-12 h-12 sm:w-14 sm:h-14'} rounded-full border border-amber-900/30 flex items-center justify-center rotate-[-12deg] opacity-60`}>
            <div className="w-[85%] h-[85%] rounded-full border border-dashed border-amber-900/25 flex items-center justify-center">
              <span className="text-[6px] font-mono text-amber-900/40">★ 2026 ★</span>
            </div>
          </div>

          {/* Subtle Center Divider Line */}
          <div className="absolute top-[58%] bottom-10 left-1/2 -translate-x-1/2 w-[1px] bg-stone-300/40 border-r border-dashed border-stone-300/60 hidden sm:block" />
        </div>
      );

    // -------------------------------------------------------------------------
    // 4. monogram-foil (bday-milestone-foil)
    // -------------------------------------------------------------------------
    case 'monogram-foil':
    case 'luxury-foil':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Outer Gold Foil Border */}
          <div className="absolute inset-2 sm:inset-3 border border-amber-400/40 rounded-sm" />
          
          {/* Inner Delicate Gold Foil Border */}
          <div className="absolute inset-3 sm:inset-4 border border-amber-400/20 rounded-xs" />

          {/* Ornate Gold Foil Corner Motifs */}
          <div className={`absolute top-2 left-2 ${isMini ? 'w-3 h-3' : 'w-5 h-5'} border-t-2 border-l-2 border-amber-400/60`} />
          <div className={`absolute top-2 right-2 ${isMini ? 'w-3 h-3' : 'w-5 h-5'} border-t-2 border-r-2 border-amber-400/60`} />
          <div className={`absolute bottom-2 left-2 ${isMini ? 'w-3 h-3' : 'w-5 h-5'} border-b-2 border-l-2 border-amber-400/60`} />
          <div className={`absolute bottom-2 right-2 ${isMini ? 'w-3 h-3' : 'w-5 h-5'} border-b-2 border-r-2 border-amber-400/60`} />

          {/* Subtle Center Foil Crest Divider */}
          <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-16 h-[1px] bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
          <div className="absolute bottom-[16%] left-1/2 -translate-x-1/2 w-20 h-[1px] bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
        </div>
      );

    // -------------------------------------------------------------------------
    // 5. arch-gallery (thanks-sunlit-meadow)
    // -------------------------------------------------------------------------
    case 'arch-gallery':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Inset Botanical Framing Border */}
          <div className="absolute inset-2.5 sm:inset-3.5 border border-amber-700/20 rounded-2xl" />

          {/* Subtle Arched Guideline for center photo */}
          <div className="absolute top-[16%] left-1/2 -translate-x-1/2 w-[62%] h-[42%] border border-amber-800/15 rounded-t-full pointer-events-none" />

          {/* Soft Floral Leaf Corner Accents (SVGs) */}
          <svg className="absolute top-2.5 left-2.5 w-6 h-6 text-amber-800/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
            <path d="M4 20C4 12 12 4 20 4C20 12 12 20 4 20Z" />
            <path d="M4 20L14 10" />
          </svg>
          <svg className="absolute top-2.5 right-2.5 w-6 h-6 text-amber-800/30 -scale-x-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
            <path d="M4 20C4 12 12 4 20 4C20 12 12 20 4 20Z" />
            <path d="M4 20L14 10" />
          </svg>
        </div>
      );

    // -------------------------------------------------------------------------
    // 6. retro-ticket-stub (thanks-coffee-ticket)
    // -------------------------------------------------------------------------
    case 'retro-ticket-stub':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Ticket Border Frame */}
          <div className="absolute inset-2 sm:inset-3 border-2 border-amber-800/30 rounded-lg" />

          {/* Perforated Dashed Coupon Divider Line */}
          <div className="absolute top-[68%] left-2 right-2 border-b-2 border-dashed border-amber-800/30" />

          {/* Ticket Edge Semicircle Cutout Notches */}
          <div className="absolute top-[68%] -left-3 -translate-y-1/2 w-6 h-6 rounded-full bg-stone-100 border border-amber-800/30" />
          <div className="absolute top-[68%] -right-3 -translate-y-1/2 w-6 h-6 rounded-full bg-stone-100 border border-amber-800/30" />
        </div>
      );

    // -------------------------------------------------------------------------
    // 7. botanical-note (thanks-olive-branch)
    // -------------------------------------------------------------------------
    case 'botanical-note':
    case 'botanical-quiet':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Subtle Linen Wash */}
          <div className="absolute inset-0 bg-[#365314]/[0.02]" />

          {/* Fine Hairline Border */}
          <div className="absolute inset-3 sm:inset-4 border border-lime-800/20 rounded-md" />

          {/* Olive Leaf Botanical Watermark Motifs */}
          <svg className="absolute bottom-4 right-4 w-16 h-16 text-lime-900/10 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M12 22C12 14 18 8 22 4C14 8 8 14 2 22" />
            <path d="M7 17C9 13 14 11 18 10" />
            <path d="M10 13C12 9 17 7 21 6" />
          </svg>
          <svg className="absolute top-4 left-4 w-12 h-12 text-lime-900/10 -scale-100 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M12 22C12 14 18 8 22 4C14 8 8 14 2 22" />
          </svg>
        </div>
      );

    // -------------------------------------------------------------------------
    // 8. split-vertical (thanks-ceramic-split)
    // -------------------------------------------------------------------------
    case 'split-vertical':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Left Tinted Background Panel (46% width) */}
          <div className="absolute top-0 bottom-0 left-0 w-[46%] bg-stone-200/40 border-r border-stone-300/60" />

          {/* Fine Outer Inset Rule */}
          <div className="absolute inset-2 sm:inset-3 border border-stone-300/40 rounded-sm" />
        </div>
      );

    // -------------------------------------------------------------------------
    // 9. bold-type-block (congrats-you-did-it)
    // -------------------------------------------------------------------------
    case 'bold-type-block':
    case 'bold-pop':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Thick Solid Brutalist Border Frame */}
          <div className="absolute inset-2 sm:inset-3 border-2 border-emerald-400/30 rounded-xs" />
          <div className="absolute inset-3 sm:inset-4 border border-emerald-400/15" />

          {/* Geometric Corner Blocks */}
          <div className="absolute top-2 left-2 w-3 h-3 bg-emerald-400/40" />
          <div className="absolute top-2 right-2 w-3 h-3 bg-emerald-400/40" />
          <div className="absolute bottom-2 left-2 w-3 h-3 bg-emerald-400/40" />
          <div className="absolute bottom-2 right-2 w-3 h-3 bg-emerald-400/40" />

          {/* Horizontal Accent Ticks */}
          <div className="absolute top-[52%] left-3 right-3 h-[1px] bg-emerald-400/20" />
        </div>
      );

    // -------------------------------------------------------------------------
    // 10. circular-medallion (congrats-champagne-circle)
    // -------------------------------------------------------------------------
    case 'circular-medallion':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Delicate Inset Slate Frame */}
          <div className="absolute inset-2 sm:inset-3 border border-amber-300/20 rounded-md" />

          {/* Concentric Medallion Guideline Circles around center photo */}
          <div className="absolute top-[34%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full border border-amber-300/20 pointer-events-none" />
          <div className="absolute top-[34%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-dashed border-amber-300/15 pointer-events-none" />

          {/* Starburst Accent Points */}
          <div className="absolute top-[34%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-[1px] bg-gradient-to-r from-transparent via-amber-300/15 to-transparent pointer-events-none" />
        </div>
      );

    // -------------------------------------------------------------------------
    // 11. magazine-cover (congrats-new-horizon)
    // -------------------------------------------------------------------------
    case 'magazine-cover':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Editorial Masthead Top Rule */}
          <div className="absolute top-[14%] left-3 right-3 h-[1px] bg-stone-700/60" />
          
          {/* Outer Thin Border */}
          <div className="absolute inset-2 sm:inset-3 border border-stone-800 rounded-sm" />

          {/* Story Divider Rule */}
          <div className="absolute top-[75%] left-4 right-4 h-[1px] bg-stone-700/40" />

          {/* Minimal Corner Crosshairs */}
          <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-amber-500/40" />
          <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-amber-500/40" />
        </div>
      );

    // -------------------------------------------------------------------------
    // 12. letterpress-crest (congrats-laurel-crest)
    // -------------------------------------------------------------------------
    case 'letterpress-crest':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Heavy Cotton Paper Embossed Border */}
          <div className="absolute inset-2 sm:inset-3 border border-stone-300 rounded-sm shadow-[inset_0_1px_4px_rgba(0,0,0,0.03)]" />
          <div className="absolute inset-3 sm:inset-4 border border-stone-200/80 rounded-xs" />

          {/* Laurel Branch Crest SVG Motif in Top Center */}
          <svg className="absolute top-4 left-1/2 -translate-x-1/2 w-14 h-14 text-amber-800/20 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M12 2C8 6 6 12 7 18C10 18 12 16 12 12C12 16 14 18 17 18C18 12 16 6 12 2Z" />
            <path d="M5 8C3 12 4 16 7 19" />
            <path d="M19 8C21 12 20 16 17 19" />
          </svg>

          {/* Subtle Bottom Seal Ring */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full border border-amber-800/15 pointer-events-none" />
        </div>
      );

    default:
      return null;
  }
};
