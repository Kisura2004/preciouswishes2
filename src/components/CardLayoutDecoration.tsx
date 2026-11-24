import React from 'react';
import { CardLayoutVariant, CardTone } from '../types';

interface CardLayoutDecorationProps {
  layoutVariant?: CardLayoutVariant;
  tone?: CardTone;
  isMini?: boolean;
  className?: string;
  recipientName?: string;
  senderName?: string;
}

/**
 * CardLayoutDecoration renders the structural, ornamental, and typographic
 * layout frameworks that differentiate greeting card interiors across 5 distinct styles:
 * 
 * 1. editorial-minimal: Asymmetric bold sans-serif headline, crisp paper texture, minimal corner date/issue badge, clean whitespace.
 * 2. vintage-postcard: Classic postcard split layout with vertical divider, decorative postage stamp + postmark in top right, lined "To / From" block on right.
 * 3. bold-pop: Vibrant color-blocking, thick brutalist/modern border, sticker badges, high-energy visual feel.
 * 4. luxury-foil: Double-line thin gold/metallic inner frame, classic serif typography, centered crest/monogram divider, dark or ivory luxury palette.
 * 5. botanical-quiet: Soft organic background wash, generous margins, clean minimal SVG corner accents (leaf/star/dove), calm serene pairing.
 */
export const CardLayoutDecoration: React.FC<CardLayoutDecorationProps> = ({
  layoutVariant = 'luxury-foil',
  tone,
  isMini = false,
  className = '',
  recipientName,
  senderName
}) => {
  // If no variant or default luxury-foil
  const variant = layoutVariant || 'luxury-foil';

  switch (variant) {
    case 'editorial-minimal':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-5 ${className}`}>
          {/* Subtle paper grain texture indicator */}
          <div className="absolute inset-0 bg-stone-900/[0.02] mix-blend-multiply" />
          
          {/* Minimalist Top Bar: Issue / Edition Badge */}
          <div className={`absolute top-2.5 left-3 sm:top-3.5 sm:left-4 flex items-center gap-1.5 ${isMini ? 'text-[7px]' : 'text-[9px] sm:text-[10px]'} font-mono uppercase tracking-[0.2em] text-stone-600/90 font-medium`}>
            <span className="w-1.5 h-1.5 rounded-full bg-stone-800/80 inline-block" />
            <span>ED. 2026</span>
            <span className="text-stone-400">/</span>
            <span>VOL. 01</span>
          </div>

          {/* Top-Right Folio Crosshair */}
          <div className={`absolute top-2.5 right-3 sm:top-3.5 sm:right-4 font-mono ${isMini ? 'text-[7px]' : 'text-[9px] sm:text-[10px]'} text-stone-500/80 tracking-widest`}>
            № 001
          </div>

          {/* Asymmetric Left Accent Rule */}
          <div className={`absolute top-8 bottom-8 left-3 sm:left-4 w-[1px] bg-gradient-to-b from-stone-400/40 via-stone-400/20 to-transparent ${isMini ? 'hidden' : 'block'}`} />

          {/* Bottom Folio / Editorial Bar */}
          <div className={`absolute bottom-2.5 left-3 right-3 sm:bottom-3 sm:left-4 sm:right-4 flex justify-between items-center ${isMini ? 'text-[6px]' : 'text-[8px] sm:text-[9px]'} font-mono uppercase tracking-[0.18em] text-stone-500/80`}>
            <span>PRECIOUS WISHES STUDIO</span>
            <span className="tracking-[0.25em]">ORIGINAL ISSUE</span>
          </div>

          {/* Minimal corner crop marks */}
          <div className={`absolute top-1 left-1 w-2 h-2 border-t border-l border-stone-400/40 ${isMini ? 'hidden' : 'block'}`} />
          <div className={`absolute top-1 right-1 w-2 h-2 border-t border-r border-stone-400/40 ${isMini ? 'hidden' : 'block'}`} />
          <div className={`absolute bottom-1 left-1 w-2 h-2 border-b border-l border-stone-400/40 ${isMini ? 'hidden' : 'block'}`} />
          <div className={`absolute bottom-1 right-1 w-2 h-2 border-b border-r border-stone-400/40 ${isMini ? 'hidden' : 'block'}`} />
        </div>
      );

    case 'vintage-postcard':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-5 ${className}`}>
          {/* Subtle vintage postcard aged vignette */}
          <div className="absolute inset-0 bg-amber-950/[0.03] shadow-[inset_0_0_24px_rgba(120,53,15,0.06)]" />

          {/* Top Left: Vintage Postcard Header */}
          <div className="absolute top-2 left-3 sm:top-3 sm:left-4 flex flex-col">
            <span className={`font-serif tracking-[0.25em] font-black uppercase text-amber-950/70 ${isMini ? 'text-[7px]' : 'text-[9px] sm:text-[11px]'}`}>
              CARTE POSTALE
            </span>
            {!isMini && (
              <span className="text-[7px] tracking-widest text-amber-900/50 uppercase font-sans -mt-0.5">
                PAR AVION • AIR MAIL
              </span>
            )}
          </div>

          {/* Top Right: Decorative Vintage Postage Stamp + Postmark Graphic */}
          <div className="absolute top-2 right-2.5 sm:top-3 sm:right-3.5 flex items-start gap-1">
            {/* Circular Postmark Cancellation Graphic */}
            <div className={`relative ${isMini ? 'w-7 h-7 -mr-2' : 'w-10 h-10 sm:w-12 sm:h-12 -mr-3'} rounded-full border border-stone-700/40 flex flex-col items-center justify-center text-center rotate-[-12deg] z-10 opacity-70`}>
              <span className={`${isMini ? 'text-[4px]' : 'text-[6px] sm:text-[7px]'} font-mono uppercase tracking-tighter text-stone-800 font-bold leading-none`}>
                PRECIOUS
              </span>
              <span className={`${isMini ? 'text-[4px]' : 'text-[5px] sm:text-[6px]'} font-mono text-stone-700 leading-none my-0.5`}>
                ★ POST ★
              </span>
              <span className={`${isMini ? 'text-[3px]' : 'text-[5px]'} font-mono text-stone-600 leading-none`}>
                2026
              </span>
              {/* Wavy cancellation bars across stamp */}
              <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-5 sm:w-6 h-3 flex flex-col justify-between opacity-60">
                <div className="w-full h-[0.5px] bg-stone-700 rounded-full" />
                <div className="w-full h-[0.5px] bg-stone-700 rounded-full" />
                <div className="w-full h-[0.5px] bg-stone-700 rounded-full" />
              </div>
            </div>

            {/* Serrated Vintage Postage Stamp */}
            <div className={`relative ${isMini ? 'w-6 h-7' : 'w-8 h-10 sm:w-9 sm:h-11'} bg-amber-50 border border-stone-400/80 p-0.5 sm:p-1 flex flex-col items-center justify-between shadow-2xs rotate-[2deg]`}>
              <div className="w-full h-full border border-dashed border-stone-400/80 flex flex-col items-center justify-center p-0.5 text-center bg-amber-100/40">
                <svg className={`${isMini ? 'w-2.5 h-2.5' : 'w-3.5 h-3.5'} text-amber-900/70`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
                <span className={`${isMini ? 'text-[4px]' : 'text-[6px]'} font-serif font-black text-amber-950/80 mt-0.5`}>
                  25¢
                </span>
              </div>
            </div>
          </div>

          {/* Central Vertical Postcard Divider (52% split) */}
          <div className="absolute top-14 bottom-8 left-[52%] w-0 border-l border-dashed border-stone-400/60" />

          {/* Right Side: Horizontal Postcard Address Lines */}
          <div className={`absolute top-18 bottom-8 left-[55%] right-3 sm:right-4 flex flex-col justify-around py-1 ${isMini ? 'opacity-70' : ''}`}>
            <div className="border-b border-stone-400/50 pb-0.5 flex justify-between items-baseline">
              <span className={`${isMini ? 'text-[5px]' : 'text-[7px] sm:text-[8px]'} font-mono uppercase tracking-wider text-stone-600/80`}>
                TO:
              </span>
              <span className={`${isMini ? 'text-[5px]' : 'text-[7px] sm:text-[8px]'} font-serif italic text-stone-700/90 truncate max-w-[80px]`}>
                {recipientName || 'A Cherished Friend'}
              </span>
            </div>
            <div className="border-b border-stone-400/40 pb-0.5 flex justify-between items-baseline">
              <span className={`${isMini ? 'text-[5px]' : 'text-[7px] sm:text-[8px]'} font-mono uppercase tracking-wider text-stone-600/80`}>
                FROM:
              </span>
              <span className={`${isMini ? 'text-[5px]' : 'text-[7px] sm:text-[8px]'} font-serif italic text-stone-700/90 truncate max-w-[80px]`}>
                {senderName || 'With Affection'}
              </span>
            </div>
            <div className="border-b border-stone-400/40 pb-0.5">
              <span className={`${isMini ? 'text-[5px]' : 'text-[6px] sm:text-[7px]'} font-mono uppercase tracking-widest text-stone-400`}>
                PLACE / SPECIAL DELIVERY
              </span>
            </div>
            {!isMini && (
              <div className="border-b border-stone-400/40 pb-0.5">
                <span className="text-[6px] font-mono uppercase tracking-widest text-stone-400">
                  VIA PRECIOUS WISHES EXPRESS
                </span>
              </div>
            )}
          </div>
        </div>
      );

    case 'bold-pop':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-5 ${className}`}>
          {/* Thick Brutalist Outer Border */}
          <div className={`absolute ${isMini ? 'inset-1 border-[2px]' : 'inset-1.5 sm:inset-2 border-[3px] sm:border-[4px]'} border-stone-900 rounded-lg shadow-[3px_3px_0px_0px_rgba(0,0,0,0.9)]`} />

          {/* Top Center: High-Energy Floating Badge */}
          <div className="absolute top-2 sm:top-2.5 left-1/2 -translate-x-1/2 flex items-center justify-center">
            <span className={`inline-flex items-center gap-1 ${isMini ? 'px-1.5 py-0.5 text-[6px]' : 'px-2.5 py-1 text-[8px] sm:text-[9px]'} font-black uppercase tracking-wider bg-amber-300 text-stone-950 border border-stone-950 rounded-md shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] rotate-[-1.5deg]`}>
              <span>★</span>
              <span>SPECIAL DELIVERY</span>
              <span>★</span>
            </span>
          </div>

          {/* Bottom Right: Modern Sticker Stamp */}
          <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3">
            <span className={`inline-flex items-center gap-1 ${isMini ? 'px-1 py-0.5 text-[5px]' : 'px-2 py-0.5 text-[7px] sm:text-[8px]'} font-black uppercase tracking-tight bg-rose-500 text-white border border-stone-950 rounded-md shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] rotate-[3deg]`}>
              <span>100% HEART</span>
            </span>
          </div>

          {/* Modern Geometric Corner Badges */}
          <div className={`absolute top-3 left-3 ${isMini ? 'text-[7px]' : 'text-[10px]'} font-black text-stone-950`}>
            ✦
          </div>
          <div className={`absolute bottom-3 left-3 ${isMini ? 'text-[7px]' : 'text-[10px]'} font-black text-stone-950`}>
            ●
          </div>
        </div>
      );

    case 'luxury-foil':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-5 ${className}`}>
          {/* Outer Gold Foil Border */}
          <div
            className={`absolute ${isMini ? 'inset-1.5' : 'inset-2 sm:inset-3'} rounded-lg pointer-events-none`}
            style={{
              border: `${isMini ? 1 : 1.5}px solid #d4af37`,
              boxShadow: '0 0 6px rgba(212, 175, 55, 0.25), inset 0 0 6px rgba(212, 175, 55, 0.15)'
            }}
          />

          {/* Inset Inner Metallic Hairline Border */}
          <div
            className={`absolute ${isMini ? 'inset-2.5' : 'inset-3.5 sm:inset-5'} rounded-md pointer-events-none`}
            style={{
              border: '0.75px solid rgba(212, 175, 55, 0.55)',
            }}
          />

          {/* Four Ornate Gold Corner Florets */}
          {/* Top-Left Corner */}
          <div className={`absolute ${isMini ? 'top-1.5 left-1.5 w-2 h-2' : 'top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 w-3 h-3 sm:w-4 sm:h-4'} pointer-events-none text-amber-500/80`}>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
            </svg>
          </div>
          {/* Top-Right Corner */}
          <div className={`absolute ${isMini ? 'top-1.5 right-1.5 w-2 h-2' : 'top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 w-3 h-3 sm:w-4 sm:h-4'} pointer-events-none text-amber-500/80`}>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
            </svg>
          </div>
          {/* Bottom-Left Corner */}
          <div className={`absolute ${isMini ? 'bottom-1.5 left-1.5 w-2 h-2' : 'bottom-2.5 left-2.5 sm:bottom-3.5 sm:left-3.5 w-3 h-3 sm:w-4 sm:h-4'} pointer-events-none text-amber-500/80`}>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
            </svg>
          </div>
          {/* Bottom-Right Corner */}
          <div className={`absolute ${isMini ? 'bottom-1.5 right-1.5 w-2 h-2' : 'bottom-2.5 right-2.5 sm:bottom-3.5 sm:right-3.5 w-3 h-3 sm:w-4 sm:h-4'} pointer-events-none text-amber-500/80`}>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
            </svg>
          </div>

          {/* Centered Crest / Monogram Divider Header */}
          <div className={`absolute top-2 sm:top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 sm:gap-2 text-amber-600/80`}>
            <div className={`w-3 sm:w-6 h-[0.75px] bg-gradient-to-r from-transparent to-amber-500/60`} />
            <svg className={`${isMini ? 'w-2.5 h-2.5' : 'w-3.5 h-3.5 sm:w-4 sm:h-4'} text-amber-500`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 2L15 8L21 9L16.5 14L18 20L12 17L6 20L7.5 14L3 9L9 8L12 2Z" fill="currentColor" fillOpacity="0.2" />
            </svg>
            <div className={`w-3 sm:w-6 h-[0.75px] bg-gradient-to-l from-transparent to-amber-500/60`} />
          </div>

          {/* Subtle Bottom Roman Rule */}
          <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 text-amber-600/70">
            <div className={`w-4 sm:w-8 h-[0.5px] bg-gradient-to-r from-transparent to-amber-500/50`} />
            <span className={`${isMini ? 'text-[5px]' : 'text-[6px] sm:text-[7px]'} font-serif tracking-[0.25em] text-amber-600/80 uppercase`}>
              ✦ BESPOKE ✦
            </span>
            <div className={`w-4 sm:w-8 h-[0.5px] bg-gradient-to-l from-transparent to-amber-500/50`} />
          </div>
        </div>
      );

    case 'botanical-quiet':
      return (
        <div className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-5 ${className}`}>
          {/* Soft Organic Background Wash */}
          <div className="absolute inset-0 bg-emerald-950/[0.02] shadow-[inset_0_0_30px_rgba(16,185,129,0.04)]" />

          {/* Gentle Rounded Outer Frame */}
          <div className={`absolute ${isMini ? 'inset-1.5 border-[0.75px]' : 'inset-2 sm:inset-3 border-[1px]'} border-stone-300/40 rounded-xl`} />

          {/* Top-Left Delicate Botanical Olive/Leaf Sprig SVG */}
          <div className={`absolute ${isMini ? 'top-1 left-1 w-6 h-6' : 'top-2 left-2 sm:top-2.5 sm:left-2.5 w-10 h-10 sm:w-12 sm:h-12'} text-emerald-800/40 pointer-events-none`}>
            <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 15 C 30 25, 45 45, 55 75" />
              <path d="M28 24 C 36 20, 42 22, 40 28 C 38 34, 30 32, 28 24 Z" fill="currentColor" fillOpacity="0.25" />
              <path d="M38 38 C 48 34, 54 38, 50 44 C 46 50, 38 46, 38 38 Z" fill="currentColor" fillOpacity="0.25" />
              <path d="M47 55 C 57 52, 63 56, 60 62 C 56 68, 48 64, 47 55 Z" fill="currentColor" fillOpacity="0.25" />
              <circle cx="24" cy="30" r="2" fill="currentColor" />
              <circle cx="36" cy="46" r="2" fill="currentColor" />
            </svg>
          </div>

          {/* Bottom-Right Delicate Botanical Leaf Sprig SVG */}
          <div className={`absolute ${isMini ? 'bottom-1 right-1 w-6 h-6 rotate-180' : 'bottom-2 right-2 sm:bottom-2.5 sm:right-2.5 w-10 h-10 sm:w-12 sm:h-12 rotate-180'} text-emerald-800/40 pointer-events-none`}>
            <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 15 C 30 25, 45 45, 55 75" />
              <path d="M28 24 C 36 20, 42 22, 40 28 C 38 34, 30 32, 28 24 Z" fill="currentColor" fillOpacity="0.25" />
              <path d="M38 38 C 48 34, 54 38, 50 44 C 46 50, 38 46, 38 38 Z" fill="currentColor" fillOpacity="0.25" />
              <path d="M47 55 C 57 52, 63 56, 60 62 C 56 68, 48 64, 47 55 Z" fill="currentColor" fillOpacity="0.25" />
              <circle cx="24" cy="30" r="2" fill="currentColor" />
              <circle cx="36" cy="46" r="2" fill="currentColor" />
            </svg>
          </div>

          {/* Calm Centered Header/Footer Motif */}
          <div className="absolute top-2 sm:top-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 opacity-60">
            <span className={`${isMini ? 'text-[5px]' : 'text-[7px] sm:text-[8px]'} font-serif italic text-emerald-950/70 tracking-widest`}>
              peace & stillness
            </span>
          </div>

          {/* Subtle Bottom Accent Dot */}
          <div className="absolute bottom-2 sm:bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1 opacity-50">
            <span className="w-1 h-1 rounded-full bg-emerald-800/60" />
          </div>
        </div>
      );

    default:
      return null;
  }
};
