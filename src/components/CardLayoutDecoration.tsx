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
          <div className="absolute top-0 bottom-0 left-0 w-[46%] bg-stone-200/40" />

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
        </div>
      );

    // -------------------------------------------------------------------------
    // 11. magazine-cover (congrats-new-horizon)
    // -------------------------------------------------------------------------
    case 'magazine-cover':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Outer Thin Border */}
          <div className="absolute inset-2 sm:inset-3 border border-stone-800 rounded-sm" />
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

          {/* Laurel Branch Crest SVG Motif in Top Center with clean spacing */}
          <svg className="absolute top-6 left-1/2 -translate-x-1/2 w-12 h-12 text-amber-800/25 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M12 2C8 6 6 12 7 18C10 18 12 16 12 12C12 16 14 18 17 18C18 12 16 6 12 2Z" />
            <path d="M5 8C3 12 4 16 7 19" />
            <path d="M19 8C21 12 20 16 17 19" />
          </svg>
        </div>
      );

    // =========================================================================
    // BATCH 3 NEW LAYOUTS (12 Unique Variants - Redesigned by Graphic Designer)
    // =========================================================================

    // -------------------------------------------------------------------------
    // 13. apothecary-label (getwell-tea-apothecary)
    // -------------------------------------------------------------------------
    case 'apothecary-label':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Subtle warm herbal parchment grain & vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(254,243,199,0.15)_0%,rgba(180,83,9,0.06)_100%)]" />

          {/* Double thin hairline outer frame with rounded inner corners */}
          <div className="absolute inset-2 sm:inset-3 border-2 border-amber-900/40 rounded-lg shadow-[inset_0_0_12px_rgba(120,53,15,0.04)]" />
          <div className="absolute inset-3 sm:inset-4.5 border border-dashed border-amber-900/30 rounded-md" />

          {/* Intricate Victorian Filigree Corner Rosettes */}
          <svg className="absolute top-2 left-2 w-7 h-7 text-amber-900/50" viewBox="0 0 30 30" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M4 18C4 10 10 4 18 4M4 4h14v14" />
            <circle cx="9" cy="9" r="2" fill="currentColor" opacity="0.3" />
          </svg>
          <svg className="absolute top-2 right-2 w-7 h-7 text-amber-900/50 -scale-x-100" viewBox="0 0 30 30" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M4 18C4 10 10 4 18 4M4 4h14v14" />
            <circle cx="9" cy="9" r="2" fill="currentColor" opacity="0.3" />
          </svg>
          <svg className="absolute bottom-2 left-2 w-7 h-7 text-amber-900/50 -scale-y-100" viewBox="0 0 30 30" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M4 18C4 10 10 4 18 4M4 4h14v14" />
            <circle cx="9" cy="9" r="2" fill="currentColor" opacity="0.3" />
          </svg>
          <svg className="absolute bottom-2 right-2 w-7 h-7 text-amber-900/50 -scale-100" viewBox="0 0 30 30" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M4 18C4 10 10 4 18 4M4 4h14v14" />
            <circle cx="9" cy="9" r="2" fill="currentColor" opacity="0.3" />
          </svg>
        </div>
      );

    // =========================================================================
    // BATCH 3 LAYOUTS: REDESIGNED ASYMMETRIC BOUTIQUE PRINT (Zero random lines!)
    // =========================================================================

    // 13. tea-asymmetric-strip (getwell-steeping-tea)
    case 'tea-asymmetric-strip':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Warm Honeyed Cotton Paper Grain */}
          <div className="absolute inset-0 bg-stone-900/[0.02] mix-blend-multiply" />
          {/* Subtle Warm Amber Glow in Right Half */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_50%,rgba(217,119,6,0.06)_0%,transparent_60%)]" />
        </div>
      );

    // 14. fern-architectural-inset (getwell-sunlit-fern)
    case 'fern-architectural-inset':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Pale Eucalyptus Sage Paper Grain */}
          <div className="absolute inset-0 bg-stone-900/[0.025] mix-blend-multiply" />
        </div>
      );

    // 15. chamomile-botanical-scan (getwell-pressed-chamomile)
    case 'chamomile-botanical-scan':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Pristine Textured Ivory Watercolor Rag Grain */}
          <div className="absolute inset-0 bg-stone-900/[0.015] mix-blend-multiply" />
        </div>
      );

    // 16. healing-corner-letterpress (getwell-quiet-letterpress)
    case 'healing-corner-letterpress':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Warm Dove-Taupe Letterpress Stock Grain */}
          <div className="absolute inset-0 bg-stone-900/[0.025] mix-blend-multiply" />
        </div>
      );

    // 17. olive-botanical-scan (sympathy-pressed-olive)
    case 'olive-botanical-scan':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Soft Warm Off-White Museum Rag Grain */}
          <div className="absolute inset-0 bg-stone-900/[0.015] mix-blend-multiply" />
        </div>
      );

    // 18. horizon-mono-editorial (sympathy-quiet-horizon)
    case 'horizon-mono-editorial':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Speckled Recycled Oat Cardstock Fiber Grain */}
          <div className="absolute inset-0 bg-stone-900/[0.03] mix-blend-multiply" />
          <div className="absolute top-4 right-6 w-1 h-1 rounded-full bg-stone-500/20" />
          <div className="absolute bottom-8 left-8 w-1 h-1 rounded-full bg-stone-500/20" />
        </div>
      );

    // 19. candle-asymmetric-strip (sympathy-taper-candle)
    case 'candle-asymmetric-strip':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Deep Slate Charcoal Paper Grain */}
          <div className="absolute inset-0 bg-stone-950/[0.04] mix-blend-multiply" />
          {/* Warm Candlelight Atmospheric Aura */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_50%,rgba(245,158,11,0.08)_0%,transparent_60%)]" />
        </div>
      );

    // 20. solace-negative-letterpress (sympathy-stone-letterpress)
    case 'solace-negative-letterpress':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Mineral Stone-Grey Letterpress Stock Grain */}
          <div className="absolute inset-0 bg-stone-900/[0.025] mix-blend-multiply" />
        </div>
      );

    // 21. sunbeam-quadrant-editorial (goodluck-golden-sunbeam)
    case 'sunbeam-quadrant-editorial':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Warm Ochre-Sand Paper Grain */}
          <div className="absolute inset-0 bg-stone-900/[0.03] mix-blend-multiply" />
          {/* Sunlight Glow in Top Right */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(254,240,138,0.12)_0%,transparent_50%)]" />
        </div>
      );

    // 22. road-asymmetric-editorial (goodluck-open-road)
    case 'road-asymmetric-editorial':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Soft Sage-Grey Linen Paper Grain */}
          <div className="absolute inset-0 bg-stone-900/[0.025] mix-blend-multiply" />
        </div>
      );

    // 23. clover-botanical-scan (goodluck-clover-scan)
    case 'clover-botanical-scan':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Warm Textured Ivory Rag Paper Grain */}
          <div className="absolute inset-0 bg-stone-900/[0.015] mix-blend-multiply" />
        </div>
      );

    // 24. vermillion-edge-band (goodluck-bold-vermillion)
    case 'vermillion-edge-band':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Architectural Deep Forest-Olive Left Band (12% width) */}
          <div className="absolute top-0 bottom-0 left-0 w-[12%] bg-[#2B3E2F]" />
          {/* Oat-Linen Paper Texture for remaining body */}
          <div className="absolute inset-0 bg-stone-900/[0.02] mix-blend-multiply" />
        </div>
      );

    // =========================================================================
    // BATCH 4 LAYOUTS: ASYMMETRIC BOUTIQUE PRINT (Zero random lines!)
    // =========================================================================

    // 25. asymmetric-right-strip (xmas-pine-candlelight)
    case 'asymmetric-right-strip':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Deep Forest Pine Paper Grain */}
          <div className="absolute inset-0 bg-stone-950/[0.04] mix-blend-multiply" />
          {/* Subtle Warm Amber Vignette from Candlelight */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_50%,rgba(245,158,11,0.08)_0%,transparent_60%)]" />
        </div>
      );

    // 26. numeral-header-photo (newyear-2027-coupe)
    case 'numeral-header-photo':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Warm Ivory Cotton Stationery Grain */}
          <div className="absolute inset-0 bg-stone-900/[0.02] mix-blend-multiply" />
        </div>
      );

    // 27. negative-space-letterpress (xmas-burgundy-letterpress)
    case 'negative-space-letterpress':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Deep Burgundy Cotton Paper Grain & Ambient Center Warmth */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(245,215,160,0.06)_0%,transparent_70%)]" />
        </div>
      );

    // 28. corner-inset-editorial (newyear-winter-corner)
    case 'corner-inset-editorial':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Pale Stone-Linen Grain Texture */}
          <div className="absolute inset-0 bg-stone-900/[0.025] mix-blend-multiply" />
        </div>
      );

    // 33. botanical-scan-asymmetric (mothers-pressed-rose)
    case 'botanical-scan-asymmetric':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Pristine Textured Ivory Watercolor Rag Grain */}
          <div className="absolute inset-0 bg-stone-900/[0.015] mix-blend-multiply" />
        </div>
      );

    // 34. quiet-corner-letterpress (mothers-poem-letterpress)
    case 'quiet-corner-letterpress':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Pale Stone-Grey Letterpress Stock Grain */}
          <div className="absolute inset-0 bg-stone-900/[0.025] mix-blend-multiply" />
        </div>
      );

    // 35. top-left-mono-photo (fathers-coastal-monochrome)
    case 'top-left-mono-photo':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Speckled Recycled Oat Cardstock Fiber Grain */}
          <div className="absolute inset-0 bg-stone-900/[0.03] mix-blend-multiply" />
          {/* Natural fiber speckles */}
          <div className="absolute top-4 right-6 w-1 h-1 rounded-full bg-stone-500/20" />
          <div className="absolute bottom-8 left-8 w-1 h-1 rounded-full bg-stone-500/20" />
        </div>
      );

    // -------------------------------------------------------------------------
    // 36. architectural-edge-band (fathers-navy-architect)
    // -------------------------------------------------------------------------
    case 'architectural-edge-band':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Architectural Slate-Blue Vertical Band on Left Edge (12% width) */}
          <div className="absolute top-0 bottom-0 left-0 w-[12%] bg-[#3A4D5E]" />
          {/* Oat-Linen Paper Texture for the remaining body */}
          <div className="absolute inset-0 bg-stone-900/[0.02] mix-blend-multiply" />
        </div>
      );

    // =========================================================================
    // BATCH 5 LAYOUTS: COZY PINTEREST EDITION
    // =========================================================================

    case 'cozy-polaroid-morning':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          <div className="absolute inset-0 bg-amber-950/[0.02] mix-blend-multiply" />
          <div className="absolute inset-3 border border-[#D9CEBE]/80 rounded-xs" />
          <div className="absolute bottom-6 right-6 w-2 h-2 rounded-full bg-[#2A211B]/20" />
        </div>
      );

    case 'cozy-arch-hearth':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          <div className="absolute inset-0 bg-stone-900/[0.02] mix-blend-multiply" />
          <div className="absolute inset-3 border border-[#232722]/15 rounded-sm" />
        </div>
      );

    case 'cozy-editorial-recipe':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          <div className="absolute inset-0 bg-amber-950/[0.015] mix-blend-multiply" />
          <div className="absolute top-6 left-7 right-7 h-px bg-[#2B2018]/15" />
          <div className="absolute bottom-6 left-7 right-7 h-px bg-[#2B2018]/15" />
        </div>
      );

    case 'cozy-warm-split':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          <div className="absolute top-0 bottom-0 left-0 w-[52%] bg-black/20" />
          <div className="absolute inset-3 border border-amber-200/15 rounded-xs" />
        </div>
      );

    // =========================================================================
    // BATCH 6 LAYOUTS: UNIQUE RICH-COLOR EDITORIAL COLLECTION
    // =========================================================================

    case 'cobalt-duotone-frame':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(250,246,236,0.08)_0%,transparent_55%)]" />
          <div className="absolute inset-3.5 border border-[#FAF6EC]/25 rounded-xs" />
        </div>
      );

    case 'pistachio-matcha-card':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          <div className="absolute inset-0 bg-[#1F3022]/[0.02] mix-blend-multiply" />
          <div className="absolute top-4 left-6 right-6 h-px bg-[#1F3022]/20" />
        </div>
      );

    case 'plum-double-border':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(249,230,234,0.07)_0%,transparent_70%)]" />
          <div className="absolute inset-3.5 border border-[#F9E6EA]/30 rounded-xs" />
          <div className="absolute inset-5 border border-[#F9E6EA]/50 rounded-xs" />
        </div>
      );

    case 'sienna-scallop-arch':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Top Terracotta Color Field */}
          <div className="absolute top-0 left-0 right-0 h-[58%] bg-[#B85335]" />
          {/* Delicate Arch Framing Outline */}
          <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[310px] h-[336px] rounded-t-full border-t-2 border-x-2 border-[#FAF4EB]/65" />
        </div>
      );

    case 'periwinkle-diagonal-note':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.22)_0%,transparent_58%)]" />
          <div className="absolute inset-3.5 border border-[#172542]/15 rounded-xs" />
          {/* Minimalist Thin-Stroke Geometric Sunburst Accent Top-Right */}
          <svg
            className={`absolute top-6 right-6 text-[#172542]/70 ${isMini ? 'w-6 h-6' : 'w-11 h-11'}`}
            viewBox="0 0 40 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
          >
            <circle cx="20" cy="20" r="6" />
            <line x1="20" y1="3" x2="20" y2="9" />
            <line x1="20" y1="31" x2="20" y2="37" />
            <line x1="3" y1="20" x2="9" y2="20" />
            <line x1="31" y1="20" x2="37" y2="20" />
            <line x1="8" y1="8" x2="12" y2="12" />
            <line x1="28" y1="28" x2="32" y2="32" />
            <line x1="32" y1="8" x2="28" y2="12" />
            <line x1="12" y1="28" x2="8" y2="32" />
          </svg>
        </div>
      );

    case 'ochre-split-harvest':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Left Honey-Ochre Vertical Color Field */}
          <div className="absolute top-0 bottom-0 left-0 w-[48%] bg-[#D69A3A]" />
          <div className="absolute inset-3 border border-[#2B2012]/10 rounded-xs" />
        </div>
      );

    // =========================================================================
    // BATCH 8 LAYOUTS: PINTEREST EDITORIAL ATELIER COLLECTION
    // =========================================================================

    case 'herbal-pressed':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          <div className="absolute inset-3 border border-[#495742]/20 rounded-xs" />
          <div className="absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-[#495742]/45" />
          <div className="absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-[#495742]/45" />
          <div className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-[#495742]/45" />
          <div className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-[#495742]/45" />
        </div>
      );

    case 'mediterranean-tile':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          <div className="absolute inset-3 border border-[#1E477A]/20 rounded-xs" />
          <div className="absolute inset-4 border border-[#C9972C]/25 rounded-xs" />
        </div>
      );

    case 'celestial-constellation':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_28%,rgba(229,201,123,0.12)_0%,transparent_65%)]" />
          <div className="absolute inset-3 border border-[#E5C97B]/40 rounded-xs" />
          <div className="absolute inset-4.5 border border-[#E5C97B]/18 rounded-xs" />
          <div className="absolute top-[9%] left-1/2 -translate-x-1/2 w-[78%] h-[74%] rounded-t-full border-t border-x border-[#E5C97B]/30" />
          {/* Fine Vector Crescent Moon & North Star Crest */}
          <svg
            className={`absolute top-[13%] left-1/2 -translate-x-1/2 text-[#E5C97B]/85 ${isMini ? 'w-7 h-7' : 'w-11 h-11'}`}
            viewBox="0 0 48 48"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <path d="M27 10a13 13 0 1 0 11 19 10 10 0 1 1-11-19Z" fill="currentColor" fillOpacity="0.14" />
            <path d="M35 12v5M32.5 14.5h5" strokeLinecap="round" />
            <circle cx="14" cy="18" r="1" fill="currentColor" />
            <circle cx="38" cy="24" r="1" fill="currentColor" />
          </svg>
          {[
            'top-4 left-4',
            'top-4 right-4',
            'bottom-4 left-4',
            'bottom-4 right-4',
          ].map((pos, idx) => (
            <svg
              key={idx}
              className={`absolute ${pos} text-[#E5C97B]/65 ${isMini ? 'w-3 h-3' : 'w-4 h-4'}`}
              viewBox="0 0 16 16"
              fill="currentColor"
            >
              <path d="M8 0L9.6 6.4L16 8L9.6 9.6L8 16L6.4 9.6L0 8L6.4 6.4Z" />
            </svg>
          ))}
        </div>
      );

    case 'art-deco-arch':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          <div className="absolute inset-3 border border-[#D8B467]/45" />
          <div className="absolute inset-4.5 border border-[#D8B467]/25" />
          <div className="absolute top-3 left-3 w-3.5 h-3.5 border-b border-r border-[#D8B467]/55" />
          <div className="absolute top-3 right-3 w-3.5 h-3.5 border-b border-l border-[#D8B467]/55" />
          <div className="absolute bottom-3 left-3 w-3.5 h-3.5 border-t border-r border-[#D8B467]/55" />
          <div className="absolute bottom-3 right-3 w-3.5 h-3.5 border-t border-l border-[#D8B467]/55" />
        </div>
      );

    case 'film-strip-frame':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_18%,rgba(197,164,103,0.1)_0%,transparent_65%)]" />
          <div className="absolute inset-3 border border-[#8E6F4E]/28 rounded-xs" />
          <div className="absolute inset-4.5 border border-[#8E6F4E]/15 rounded-xs" />
          <svg
            className={`absolute top-[11%] left-1/2 -translate-x-1/2 text-[#9C7847]/70 ${isMini ? 'w-8 h-4' : 'w-14 h-6'}`}
            viewBox="0 0 64 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <path d="M4 12H24M40 12H60" />
            <circle cx="32" cy="12" r="4" />
            <path d="M32 4V7M32 17V20" />
          </svg>
          <div className="absolute bottom-6 left-12 right-12 h-px bg-[#8E6F4E]/20" />
        </div>
      );

    case 'kintsugi-wabi':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          <div className="absolute inset-3.5 border border-[#A58958]/25 rounded-xs" />
          <svg
            className={`absolute bottom-3 right-3 text-[#C49A45]/45 ${isMini ? 'w-6 h-6' : 'w-10 h-10'}`}
            viewBox="0 0 40 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <path d="M6 34 C14 28, 18 22, 26 18 C30 16, 33 10, 36 6" />
          </svg>
        </div>
      );

    // =========================================================================
    // NEW YEAR 2027: MIDNIGHT LETTERPRESS (SVG/CSS only, restrained antique gold)
    // =========================================================================

    case 'midnight-letterpress-2027':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-1 ${className}`}>
          {/* Subtle tactile cotton paper grain via fine repeating stipple (flat navy, no gradients/glows) */}
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'radial-gradient(#E8DEC8 0.55px, transparent 0.55px), radial-gradient(#0A0C18 0.5px, transparent 0.5px)',
              backgroundSize: '9px 9px, 13px 13px',
              backgroundPosition: '0 0, 4px 6px',
            }}
          />

          {/* Fine 1px antique gold inner border frame */}
          <div
            className={`absolute border border-[#B8975A] ${isMini ? 'inset-3' : 'inset-6'}`}
          />
          {/* Quiet secondary hairline inside corners */}
          <div
            className={`absolute border border-[#B8975A]/30 ${isMini ? 'inset-4' : 'inset-8'}`}
          />

          {/* Subtle engraved corner ticks */}
          <div className={`absolute bg-[#B8975A] ${isMini ? 'top-3 left-3 w-2 h-px' : 'top-6 left-6 w-3 h-px'}`} />
          <div className={`absolute bg-[#B8975A] ${isMini ? 'top-3 right-3 w-2 h-px' : 'top-6 right-6 w-3 h-px'}`} />
          <div className={`absolute bg-[#B8975A] ${isMini ? 'bottom-3 left-3 w-2 h-px' : 'bottom-6 left-6 w-3 h-px'}`} />
          <div className={`absolute bg-[#B8975A] ${isMini ? 'bottom-3 right-3 w-2 h-px' : 'bottom-6 right-6 w-3 h-px'}`} />

          {/* Fine horizontal editorial rule beneath header band */}
          <div
            className={`absolute left-1/2 -translate-x-1/2 h-px bg-[#B8975A]/55 ${
              isMini ? 'top-[37%] w-10' : 'top-[36.5%] w-16'
            }`}
          />

          {/* Delicate hand-drawn style antique gold line illustration: champagne coupe & fine-line stars */}
          <svg
            viewBox="0 0 240 165"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={`absolute left-1/2 -translate-x-1/2 ${
              isMini ? 'bottom-[8%] w-[52%] h-auto' : 'bottom-[10%] w-[50%] h-auto'
            }`}
          >
            {/* Fine-line 4-point stars */}
            <path d="M48 44 L50 52 L58 54 L50 56 L48 64 L46 56 L38 54 L46 52 Z" stroke="#B8975A" strokeWidth="0.95" strokeLinejoin="round" />
            <path d="M190 36 L191.5 42 L197.5 43.5 L191.5 45 L190 51 L188.5 45 L182.5 43.5 L188.5 42 Z" stroke="#B8975A" strokeWidth="0.95" strokeLinejoin="round" />
            <path d="M168 88 L169.1 92.4 L173.5 93.5 L169.1 94.6 L168 99 L166.9 94.6 L162.5 93.5 L166.9 92.4 Z" stroke="#B8975A" strokeWidth="0.85" strokeLinejoin="round" />
            <path d="M72 98 L73 102 L77 103 L73 104 L72 108 L71 104 L67 103 L71 102 Z" stroke="#B8975A" strokeWidth="0.85" strokeLinejoin="round" />
            <circle cx="84" cy="36" r="1.2" fill="#B8975A" />
            <circle cx="158" cy="28" r="1.2" fill="#B8975A" />
            <circle cx="204" cy="76" r="1" fill="#B8975A" opacity="0.8" />
            <circle cx="38" cy="84" r="1" fill="#B8975A" opacity="0.8" />

            {/* Subtle rising bubbles above the coupe */}
            <circle cx="116" cy="40" r="1.6" stroke="#B8975A" strokeWidth="0.85" />
            <circle cx="124" cy="31" r="1.15" stroke="#B8975A" strokeWidth="0.8" />
            <circle cx="120" cy="21" r="0.85" fill="#B8975A" opacity="0.9" />
            <circle cx="128" cy="47" r="1.25" stroke="#B8975A" strokeWidth="0.8" />

            {/* Hand-drawn champagne coupe silhouette */}
            {/* Top rim ellipse */}
            <path
              d="M84 58 C84 53.6 100.1 50 120 50 C139.9 50 156 53.6 156 58 C156 62.4 139.9 66 120 66 C100.1 66 84 62.4 84 58 Z"
              stroke="#B8975A"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            {/* Delicate liquid meniscus curve */}
            <path
              d="M88.5 64 C96 68.2 144 68.2 151.5 64"
              stroke="#B8975A"
              strokeWidth="0.85"
              strokeLinecap="round"
              opacity="0.7"
            />
            {/* Shallow bowl tapering into stem */}
            <path
              d="M84.4 58.6 C85.5 76 101 89.5 117.5 91.2 C118.2 91.3 118.4 92 118.4 93.2"
              stroke="#B8975A"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M155.6 58.6 C154.5 76 139 89.5 122.5 91.2 C121.8 91.3 121.6 92 121.6 93.2"
              stroke="#B8975A"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            {/* Slender double-line stem */}
            <path d="M118.6 92.8 L119 138.5" stroke="#B8975A" strokeWidth="1.15" strokeLinecap="round" />
            <path d="M121.4 92.8 L121 138.5" stroke="#B8975A" strokeWidth="1.15" strokeLinecap="round" />
            {/* Collar knot detail */}
            <path d="M116.5 92.8 C118.5 94 121.5 94 123.5 92.8" stroke="#B8975A" strokeWidth="0.9" strokeLinecap="round" />
            {/* Base foot ellipse */}
            <path
              d="M99 142 C100.5 139.2 111 137.8 120 137.8 C129 137.8 139.5 139.2 141 142 C141 145 131.6 147 120 147 C108.4 147 99 145 99 142 Z"
              stroke="#B8975A"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
            {/* Delicate side flourishes framing base */}
            <line x1="68" y1="143" x2="88" y2="143" stroke="#B8975A" strokeWidth="0.7" opacity="0.55" />
            <line x1="152" y1="143" x2="172" y2="143" stroke="#B8975A" strokeWidth="0.7" opacity="0.55" />
          </svg>
        </div>
      );

    default:
      return null;
  }
};
