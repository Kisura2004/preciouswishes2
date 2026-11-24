import React from 'react';
import { CardLayoutVariant } from '../../types';
import { BATCH_1_TEMPLATES, Batch1Template } from '../../data/batch1Templates';
import { BlurUpImage } from '../BlurUpImage';

export const MODULAR_LAYOUT_VARIANTS = new Set<string>([
  'editorial-frame',
  'swiss-grid-poster',
  'polaroid-postcard',
  'monogram-foil',
  'arch-gallery',
  'retro-ticket-stub',
  'botanical-note',
  'split-vertical',
  'bold-type-block',
  'circular-medallion',
  'magazine-cover',
  'letterpress-crest'
]);

export function isModularLayoutVariant(variant?: string): boolean {
  return Boolean(variant && MODULAR_LAYOUT_VARIANTS.has(variant));
}

export interface ModularCardInteriorProps {
  templateId?: string;
  layoutVariant?: CardLayoutVariant | string;
  headline?: string;
  message?: string;
  recipientName?: string;
  senderName?: string;
  image?: string;
  isMini?: boolean;
  className?: string;
}

export const ModularCardInterior: React.FC<ModularCardInteriorProps> = ({
  templateId,
  layoutVariant,
  headline: propHeadline,
  message: propMessage,
  recipientName,
  senderName,
  image: propImage,
  isMini = false,
  className = '',
}) => {
  // Resolve template data if known
  const template: Batch1Template | undefined = BATCH_1_TEMPLATES.find(
    (t) => t.id === templateId || t.layoutVariant === layoutVariant
  );

  const activeLayout = layoutVariant || template?.layoutVariant || 'editorial-frame';
  const activeHeadline = propHeadline !== undefined ? propHeadline : (template?.headline || 'Warm Wishes');
  const activeMessage = propMessage !== undefined ? propMessage : (template?.defaultMessage || 'Thinking of you and wishing you all the best.');
  const activeImage = propImage || template?.image;

  // Render matching bespoke layout
  switch (activeLayout) {
    // -------------------------------------------------------------------------
    // 1. editorial-frame (bday-candlelight)
    // -------------------------------------------------------------------------
    case 'editorial-frame':
      return (
        <div className={`relative w-full h-full bg-[#FAF7F2] text-[#1C1917] flex flex-col justify-between overflow-hidden select-none ${isMini ? 'p-2.5' : 'p-5 sm:p-7'} ${className}`}>
          {/* Subtle paper texture overlay */}
          <div className="absolute inset-0 bg-stone-900/[0.02] mix-blend-multiply pointer-events-none" />

          {/* Top Folio Header */}
          <div className="flex justify-between items-center text-[7px] sm:text-[9px] font-mono tracking-[0.2em] text-stone-500 uppercase z-10">
            <span>ED. 2026 // CANDLELIGHT</span>
            <span>№ 01</span>
          </div>

          {/* Centered Top Photo Box (52% height) */}
          <div className="relative w-full my-auto z-10 flex flex-col space-y-3 sm:space-y-4">
            <div className="w-full aspect-[4/3] rounded-sm overflow-hidden border border-stone-300/80 shadow-2xs bg-stone-200">
              {activeImage ? (
                <BlurUpImage
                  src={activeImage}
                  alt={activeHeadline}
                  aspectRatio="h-full w-full"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-stone-300" />
              )}
            </div>

            {/* Left-Aligned Charcoal Typography */}
            <div className="text-left space-y-1 sm:space-y-1.5 px-0.5">
              <h2 className={`font-serif font-light text-stone-900 tracking-tight leading-tight ${isMini ? 'text-xs sm:text-sm' : 'text-xl sm:text-2xl md:text-3xl'}`}>
                {activeHeadline}
              </h2>
              <div className={`w-8 h-[1px] bg-stone-400/60 ${isMini ? 'hidden' : 'block'}`} />
              <p className={`font-sans text-stone-700 leading-relaxed font-light ${isMini ? 'text-[8px] line-clamp-2' : 'text-xs sm:text-sm'}`}>
                {activeMessage}
              </p>
            </div>
          </div>

          {/* Bottom Folio */}
          <div className="flex justify-between items-center text-[6px] sm:text-[8px] font-mono tracking-widest text-stone-400 uppercase z-10">
            <span>PRECIOUS WISHES</span>
            <span>ORIGINAL EDITION</span>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 2. swiss-grid-poster (bday-cake-mandatory)
    // -------------------------------------------------------------------------
    case 'swiss-grid-poster':
      return (
        <div className={`relative w-full h-full bg-[#1E3A8A] text-[#FEF3C7] flex flex-col justify-between overflow-hidden select-none border border-amber-200/20 ${isMini ? 'p-2' : 'p-4 sm:p-6'} ${className}`}>
          {/* Swiss Grid Hairline Box */}
          <div className="absolute inset-2 sm:inset-3 border border-amber-100/25 pointer-events-none" />

          {/* Top Swiss Meta Bar */}
          <div className="relative z-10 flex justify-between items-start border-b border-amber-100/25 pb-2">
            <div className="flex flex-col text-left">
              <span className={`font-mono font-bold uppercase tracking-widest text-amber-200 ${isMini ? 'text-[6px]' : 'text-[8px] sm:text-[9px]'}`}>
                SYS.BDAY // NO. 02
              </span>
              <span className={`font-mono text-amber-300/70 tracking-tight ${isMini ? 'text-[5px]' : 'text-[7px]'}`}>
                PROTOCOL: MANDATORY
              </span>
            </div>

            {/* Line-Art Birthday Cake SVG Icon */}
            <div className={`${isMini ? 'w-4 h-4' : 'w-7 h-7 sm:w-8 sm:h-8'} text-amber-200 shrink-0`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" />
                <path d="M4 16s2-1 4-1 4 1 4 1 2-1 4-1 4 1 4 1" />
                <path d="M2 21h20" />
                <path d="M12 7v4" />
                <path d="M12 3a1 1 0 0 1 1 1c0 .5-.5 1-1 1s-1-.5-1-1a1 1 0 0 1 1-1z" fill="currentColor" />
              </svg>
            </div>
          </div>

          {/* Chunky Grotesque Asymmetric Headline */}
          <div className="relative z-10 my-auto text-left py-2">
            <h2 className={`font-sans font-black uppercase text-[#FEF3C7] tracking-tight leading-[0.92] ${isMini ? 'text-sm sm:text-base' : 'text-2xl sm:text-4xl md:text-5xl'}`}>
              {activeHeadline}
            </h2>
          </div>

          {/* Lower Grid Block */}
          <div className="relative z-10 border-t border-amber-100/25 pt-2 text-left">
            <p className={`font-sans font-medium text-amber-100/95 leading-snug ${isMini ? 'text-[8px] line-clamp-2' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
            <div className="flex justify-between items-center mt-2 text-[6px] sm:text-[8px] font-mono text-amber-200/80">
              <span>DESIGN: SWISS GRID</span>
              <span>100% HEARTFELT</span>
            </div>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 3. polaroid-postcard (bday-golden-trip)
    // -------------------------------------------------------------------------
    case 'polaroid-postcard':
      return (
        <div className={`relative w-full h-full bg-[#F3ECE1] text-[#292524] flex flex-col justify-between overflow-hidden select-none ${isMini ? 'p-2' : 'p-3.5 sm:p-5'} ${className}`}>
          {/* Subtle Postcard Vignette */}
          <div className="absolute inset-0 bg-stone-950/[0.02] shadow-[inset_0_0_20px_rgba(120,53,15,0.05)] pointer-events-none" />

          {/* Top Polaroid Container (Tilted -2deg) */}
          <div className="relative z-10 w-[88%] mx-auto bg-white p-2 pb-3 sm:pb-4 rounded-xs shadow-md -rotate-2 transform border border-stone-200/80">
            <div className="w-full aspect-[4/3] rounded-2xs overflow-hidden bg-stone-200">
              {activeImage ? (
                <BlurUpImage
                  src={activeImage}
                  alt={activeHeadline}
                  aspectRatio="h-full w-full"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-stone-300" />
              )}
            </div>
            <p className={`font-caveat font-bold text-stone-800 text-center mt-1 truncate ${isMini ? 'text-[8px]' : 'text-xs sm:text-sm'}`}>
              {activeHeadline}
            </p>
          </div>

          {/* Dashed Horizontal Divider */}
          <div className="relative z-10 w-full border-b border-dashed border-stone-400/60 my-1" />

          {/* Bottom 2-Column Postcard Split */}
          <div className="relative z-10 grid grid-cols-12 gap-2 text-left items-start">
            {/* Left 60%: Handwritten Note */}
            <div className="col-span-7 flex flex-col justify-start">
              <p className={`font-caveat font-semibold text-stone-900 leading-tight ${isMini ? 'text-[8px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
                {activeMessage}
              </p>
            </div>

            {/* Right 40%: Stamp & Address Lines */}
            <div className="col-span-5 flex flex-col space-y-1 border-l border-stone-300/60 pl-2">
              <div className="flex justify-end">
                <div className={`${isMini ? 'w-5 h-6 text-[4px]' : 'w-7 h-8 sm:w-8 sm:h-9 text-[6px]'} border border-dashed border-amber-900/40 bg-amber-50 p-0.5 flex flex-col items-center justify-center font-mono font-bold text-amber-950`}>
                  <span>25¢</span>
                  <span className="text-[4px]">POST</span>
                </div>
              </div>
              <div className="border-b border-stone-400/50 pb-0.5 text-[6px] sm:text-[7px] font-mono text-stone-500">
                TO: {recipientName || 'A Cherished Friend'}
              </div>
              <div className="border-b border-stone-400/50 pb-0.5 text-[6px] sm:text-[7px] font-mono text-stone-500">
                FROM: {senderName || 'With Affection'}
              </div>
            </div>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 4. monogram-foil (bday-milestone-foil)
    // -------------------------------------------------------------------------
    case 'monogram-foil':
      return (
        <div className={`relative w-full h-full bg-[#0D1321] text-[#FDFCF7] flex flex-col justify-between overflow-hidden select-none ${isMini ? 'p-2.5' : 'p-5 sm:p-7'} ${className}`}>
          {/* Double Gold Hairline Border Frame */}
          <div className="absolute inset-2 sm:inset-3 border border-[#D4AF37]/80 rounded-md pointer-events-none shadow-[0_0_8px_rgba(212,175,55,0.2)]" />
          <div className="absolute inset-3 sm:inset-4.5 border border-[#D4AF37]/40 rounded-xs pointer-events-none" />

          {/* Centered Top 8-Point Starburst SVG Crest */}
          <div className="relative z-10 flex flex-col items-center text-center mt-2">
            <div className={`${isMini ? 'w-5 h-5' : 'w-8 h-8 sm:w-10 sm:h-10'} text-[#D4AF37] mb-1`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                <polygon points="12 2 14.5 9.5 22 12 14.5 14.5 12 22 9.5 14.5 2 12 9.5 9.5 12 2" />
                <polygon points="12 5 13.8 10.2 19 12 13.8 13.8 12 19 10.2 13.8 5 12 10.2 10.2 12 5" fill="currentColor" fillOpacity="0.25" />
              </svg>
            </div>
            <span className={`font-mono text-[#D4AF37] uppercase tracking-[0.25em] ${isMini ? 'text-[5px]' : 'text-[7px] sm:text-[8px]'}`}>
              MILESTONE EDITION
            </span>
          </div>

          {/* Centered Roman Serif Typography */}
          <div className="relative z-10 my-auto text-center space-y-2 px-2 sm:px-4">
            <h2 className={`font-cinzel tracking-[0.18em] uppercase text-[#FDFCF7] font-bold ${isMini ? 'text-xs sm:text-sm' : 'text-lg sm:text-2xl'}`}>
              {activeHeadline}
            </h2>
            <div className="flex items-center justify-center gap-1.5 text-[#D4AF37]/70 text-xs">
              <span className="w-4 h-[0.75px] bg-[#D4AF37]/60" />
              <span>❖</span>
              <span className="w-4 h-[0.75px] bg-[#D4AF37]/60" />
            </div>
            <p className={`font-serif italic text-[#F3E8D0] leading-relaxed font-light ${isMini ? 'text-[8px] line-clamp-2' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>

          {/* Bottom Foil Seal */}
          <div className="relative z-10 flex justify-center items-center text-[6px] sm:text-[7px] font-mono tracking-[0.2em] text-[#D4AF37]/80 uppercase">
            <span>✦ MMXIV • CELEBRATION ✦</span>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 5. arch-gallery (thanks-sunlit-meadow)
    // -------------------------------------------------------------------------
    case 'arch-gallery':
      return (
        <div className={`relative w-full h-full bg-[#EFECE6] text-[#24331E] flex flex-col justify-between overflow-hidden select-none ${isMini ? 'p-2.5' : 'p-4 sm:p-6'} ${className}`}>
          {/* Top Label */}
          <div className="relative z-10 text-center text-[7px] sm:text-[9px] font-mono tracking-[0.2em] text-[#3A4A33] uppercase">
            <span>WITH DEEPEST GRATITUDE</span>
          </div>

          {/* Minimalist Roman Arch Photo Mask (Top 50%) */}
          <div className="relative z-10 w-[72%] sm:w-[65%] mx-auto my-auto aspect-[3/4] rounded-t-full overflow-hidden border border-stone-300/80 shadow-xs bg-stone-200">
            {activeImage ? (
              <BlurUpImage
                src={activeImage}
                alt={activeHeadline}
                aspectRatio="h-full w-full"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-stone-300" />
            )}
          </div>

          {/* Centered Olive Serif Typography */}
          <div className="relative z-10 text-center space-y-1 pb-1">
            <h2 className={`font-serif font-medium text-[#24331E] ${isMini ? 'text-xs sm:text-sm' : 'text-lg sm:text-2xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-serif italic text-[#384632] leading-relaxed font-light ${isMini ? 'text-[8px] line-clamp-2' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 6. retro-ticket-stub (thanks-coffee-ticket)
    // -------------------------------------------------------------------------
    case 'retro-ticket-stub':
      return (
        <div className={`relative w-full h-full bg-[#C2410C] text-[#7C2D12] flex flex-col justify-center items-center overflow-hidden select-none ${isMini ? 'p-1.5' : 'p-3.5 sm:p-5'} ${className}`}>
          {/* Inset Cream Ticket Stub with Side Notches */}
          <div className="relative w-full h-full bg-[#FFFBEB] rounded-xl shadow-lg border border-amber-900/20 flex flex-col justify-between p-3 sm:p-5 overflow-hidden text-left">
            {/* Scalloped Notches on Left & Right */}
            <div className="absolute top-1/2 -translate-y-1/2 -left-3 w-6 h-6 rounded-full bg-[#C2410C] shadow-[inset_-2px_0_4px_rgba(0,0,0,0.2)]" />
            <div className="absolute top-1/2 -translate-y-1/2 -right-3 w-6 h-6 rounded-full bg-[#C2410C] shadow-[inset_2px_0_4px_rgba(0,0,0,0.2)]" />

            {/* Top Ticket Header: Espresso Cup & Voucher Metadata */}
            <div className="flex justify-between items-start border-b-2 border-dashed border-[#C2410C]/30 pb-2">
              <div className="flex items-center gap-1.5">
                <div className={`${isMini ? 'w-4 h-4' : 'w-6 h-6 sm:w-7 sm:h-7'} text-[#C2410C]`}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                    <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
                    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                    <line x1="6" y1="1" x2="6" y2="4" />
                    <line x1="10" y1="1" x2="10" y2="4" />
                    <line x1="14" y1="1" x2="14" y2="4" />
                  </svg>
                </div>
                <span className={`font-mono font-bold uppercase tracking-wider text-[#C2410C] ${isMini ? 'text-[6px]' : 'text-[8px] sm:text-[9px]'}`}>
                  OFFICIAL VOUCHER
                </span>
              </div>
              <span className={`font-mono text-[#9A3412] font-semibold ${isMini ? 'text-[5px]' : 'text-[7px]'}`}>
                NO. 001 • ADMIT ONE
              </span>
            </div>

            {/* Main Ticket Center: Bold Headline */}
            <div className="my-auto py-1">
              <h2 className={`font-sans font-black uppercase text-[#7C2D12] tracking-tight leading-none ${isMini ? 'text-xs sm:text-sm' : 'text-xl sm:text-2xl md:text-3xl'}`}>
                {activeHeadline}
              </h2>
              <p className={`font-sans font-medium text-[#9A3412] leading-snug mt-1.5 ${isMini ? 'text-[7px] line-clamp-2' : 'text-xs sm:text-sm'}`}>
                {activeMessage}
              </p>
            </div>

            {/* Bottom Ticket Bar: Barcode Lines */}
            <div className="border-t-2 border-dashed border-[#C2410C]/30 pt-1.5 flex justify-between items-center text-[#7C2D12]">
              <div className="flex gap-0.5 items-center h-3 sm:h-4 opacity-70">
                <span className="w-[1.5px] h-full bg-[#7C2D12]" />
                <span className="w-[3px] h-full bg-[#7C2D12]" />
                <span className="w-[1px] h-full bg-[#7C2D12]" />
                <span className="w-[2px] h-full bg-[#7C2D12]" />
                <span className="w-[1.5px] h-full bg-[#7C2D12]" />
                <span className="w-[3px] h-full bg-[#7C2D12]" />
              </div>
              <span className={`font-mono text-[6px] sm:text-[7px] uppercase tracking-widest text-[#C2410C] font-bold`}>
                ★ REDEEMABLE ANYTIME ★
              </span>
            </div>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 7. botanical-note (thanks-olive-branch)
    // -------------------------------------------------------------------------
    case 'botanical-note':
      return (
        <div className={`relative w-full h-full bg-[#F2F5F1] text-[#162A1F] flex flex-col justify-between items-center overflow-hidden select-none ${isMini ? 'p-3' : 'p-5 sm:p-7'} ${className}`}>
          {/* Subtle Sage Border */}
          <div className="absolute inset-2 sm:inset-3 border border-[#2E4F3E]/20 rounded-xl pointer-events-none" />

          {/* Delicate Olive Branch SVG in Top-Right Corner */}
          <div className={`absolute top-0 right-0 ${isMini ? 'w-14 h-14' : 'w-24 h-24 sm:w-28 sm:h-28'} text-[#2E4F3E] opacity-75 pointer-events-none`}>
            <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
              <path d="M90 10 C 65 25, 45 55, 30 85" />
              <path d="M72 18 C 65 14, 58 16, 60 22 C 62 28, 70 26, 72 18 Z" fill="currentColor" fillOpacity="0.25" />
              <path d="M60 30 C 50 26, 44 30, 48 36 C 52 42, 60 38, 60 30 Z" fill="currentColor" fillOpacity="0.25" />
              <path d="M50 48 C 40 44, 34 48, 38 54 C 42 60, 50 56, 50 48 Z" fill="currentColor" fillOpacity="0.25" />
              <path d="M42 66 C 32 62, 26 66, 30 72 C 34 78, 42 74, 42 66 Z" fill="currentColor" fillOpacity="0.25" />
              <circle cx="76" cy="24" r="1.5" fill="currentColor" />
              <circle cx="58" cy="42" r="1.5" fill="currentColor" />
            </svg>
          </div>

          {/* Top Label */}
          <div className="relative z-10 text-[7px] sm:text-[8px] font-mono tracking-[0.25em] text-[#2E4F3E]/70 uppercase">
            <span>PEACE & GRATITUDE</span>
          </div>

          {/* Centered Editorial Serif Copy */}
          <div className="relative z-10 my-auto text-center space-y-2 px-3 sm:px-6">
            <h2 className={`font-serif font-normal text-[#162A1F] tracking-wide ${isMini ? 'text-xs sm:text-sm' : 'text-xl sm:text-2xl'}`}>
              {activeHeadline}
            </h2>
            <div className="text-xs text-[#2E4F3E]/50">· ❦ ·</div>
            <p className={`font-serif italic text-[#274032] leading-relaxed font-light ${isMini ? 'text-[8px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>

          {/* Bottom Monogram */}
          <div className="relative z-10 text-[6px] sm:text-[7px] font-mono tracking-widest text-[#2E4F3E]/60 uppercase">
            <span>PRECIOUS WISHES BOTANICALS</span>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 8. split-vertical (thanks-ceramic-split)
    // -------------------------------------------------------------------------
    case 'split-vertical':
      return (
        <div className={`relative w-full h-full bg-[#E7E5E4] text-[#1C1917] grid grid-cols-12 overflow-hidden select-none ${className}`}>
          {/* Left 48%: Edge-to-Edge Vertical Photograph */}
          <div className="col-span-6 relative h-full bg-stone-300 overflow-hidden border-r border-stone-300">
            {activeImage ? (
              <BlurUpImage
                src={activeImage}
                alt={activeHeadline}
                aspectRatio="h-full w-full"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-stone-400" />
            )}
          </div>

          {/* Right 52%: Warm Stone Modern Sans Typography */}
          <div className={`col-span-6 flex flex-col justify-center items-start text-left bg-[#E7E5E4] ${isMini ? 'p-2 space-y-1' : 'p-4 sm:p-6 space-y-2.5'}`}>
            <span className={`font-mono uppercase tracking-widest text-stone-500 font-bold ${isMini ? 'text-[5px]' : 'text-[7px] sm:text-[8px]'}`}>
              NOTE // GRATITUDE
            </span>
            <h2 className={`font-sans font-bold text-stone-950 tracking-tight leading-tight ${isMini ? 'text-xs sm:text-sm' : 'text-xl sm:text-2xl md:text-3xl'}`}>
              {activeHeadline}
            </h2>
            <div className={`w-8 h-[2px] bg-stone-900 ${isMini ? 'hidden' : 'block'}`} />
            <p className={`font-sans text-stone-700 leading-relaxed font-light ${isMini ? 'text-[7px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 9. bold-type-block (congrats-you-did-it)
    // -------------------------------------------------------------------------
    case 'bold-type-block':
      return (
        <div className={`relative w-full h-full bg-[#064E3B] text-[#FEFCE8] flex flex-col justify-between overflow-hidden select-none border border-amber-200/30 ${isMini ? 'p-2' : 'p-4 sm:p-6'} ${className}`}>
          {/* Cream Inset Hairline Border */}
          <div className="absolute inset-2 sm:inset-3 border border-[#FEFCE8]/30 pointer-events-none" />

          {/* Top Label */}
          <div className="relative z-10 flex justify-between items-center text-[6px] sm:text-[8px] font-mono uppercase tracking-widest text-amber-200/80">
            <span>OFFICIAL CELEBRATION</span>
            <span>✦ ✦ ✦</span>
          </div>

          {/* Upper 60%: Massive Stacked Display Typography */}
          <div className="relative z-10 my-auto text-left py-1">
            <h2 className={`font-sans font-black uppercase text-[#FEFCE8] tracking-tighter leading-[0.86] ${isMini ? 'text-2xl sm:text-3xl' : 'text-4xl sm:text-6xl md:text-7xl'}`}>
              YOU<br />DID<br />IT!
            </h2>
          </div>

          {/* Lower 40%: Punchy Note */}
          <div className="relative z-10 border-t border-[#FEFCE8]/30 pt-2 text-left">
            <p className={`font-sans font-medium text-[#FEFCE8]/95 leading-snug ${isMini ? 'text-[8px] line-clamp-2' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
            <div className="flex justify-between items-center mt-2 text-[6px] sm:text-[8px] font-mono text-amber-200/80">
              <span>VICTORY CONFIRMED</span>
              <span>100% EARNED</span>
            </div>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 10. circular-medallion (congrats-champagne-circle)
    // -------------------------------------------------------------------------
    case 'circular-medallion':
      return (
        <div className={`relative w-full h-full bg-[#FAF5EB] text-[#78350F] flex flex-col justify-between overflow-hidden select-none ${isMini ? 'p-2.5' : 'p-4 sm:p-6'} ${className}`}>
          {/* Top Label */}
          <div className="relative z-10 text-center text-[7px] sm:text-[8px] font-mono tracking-[0.25em] text-[#B45309] uppercase">
            <span>CELEBRATION // TOAST</span>
          </div>

          {/* Circular Medallion Photo Crop */}
          <div className={`relative z-10 mx-auto my-auto aspect-square rounded-full overflow-hidden border-2 border-[#B45309]/30 ring-4 ring-white shadow-md bg-stone-200 ${isMini ? 'w-16 h-16' : 'w-28 h-28 sm:w-36 sm:h-36'}`}>
            {activeImage ? (
              <BlurUpImage
                src={activeImage}
                alt={activeHeadline}
                aspectRatio="h-full w-full"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-stone-300" />
            )}
          </div>

          {/* Bottom Refined Roman Typography */}
          <div className="relative z-10 text-center space-y-1 pb-1">
            <h2 className={`font-cinzel font-bold text-[#78350F] tracking-wide ${isMini ? 'text-xs sm:text-sm' : 'text-lg sm:text-2xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-serif italic text-stone-700 leading-relaxed font-light ${isMini ? 'text-[8px] line-clamp-2' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 11. magazine-cover (congrats-new-horizon)
    // -------------------------------------------------------------------------
    case 'magazine-cover':
      return (
        <div className={`relative w-full h-full bg-[#0F172A] text-white flex flex-col justify-between overflow-hidden select-none ${isMini ? 'p-2.5' : 'p-4 sm:p-6'} ${className}`}>
          {/* Full-Bleed Photograph Background */}
          {activeImage && (
            <div className="absolute inset-0 z-0">
              <BlurUpImage
                src={activeImage}
                alt={activeHeadline}
                aspectRatio="h-full w-full"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Guaranteed WCAG AAA Dark Bottom-to-Top Gradient Scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20 z-1 pointer-events-none" />

          {/* Top Masthead */}
          <div className="relative z-10 flex justify-between items-center text-[7px] sm:text-[9px] font-mono tracking-[0.25em] text-white/80 uppercase">
            <span>PRECIOUS WISHES</span>
            <span>SPECIAL EDITION // NEW CHAPTER</span>
          </div>

          {/* Bottom-Left Editorial Serif Headline + Message */}
          <div className="relative z-10 text-left space-y-1.5 pb-1">
            <span className={`inline-block px-1.5 py-0.5 rounded-full bg-white/20 backdrop-blur-xs font-mono uppercase tracking-wider text-white ${isMini ? 'text-[5px]' : 'text-[7px] sm:text-[8px]'}`}>
              CONGRATULATIONS
            </span>
            <h2 className={`font-serif font-light text-white tracking-tight drop-shadow-md leading-tight ${isMini ? 'text-sm sm:text-base' : 'text-xl sm:text-2xl md:text-3xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-sans text-stone-200/95 leading-relaxed font-light drop-shadow-sm ${isMini ? 'text-[8px] line-clamp-2' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 12. letterpress-crest (congrats-laurel-crest)
    // -------------------------------------------------------------------------
    case 'letterpress-crest':
      return (
        <div className={`relative w-full h-full bg-[#FFFFFF] text-[#1C1917] flex flex-col justify-between items-center overflow-hidden select-none ${isMini ? 'p-2.5' : 'p-4 sm:p-6'} ${className}`}>
          {/* Debossed Look Double Inner Border */}
          <div className="absolute inset-2 sm:inset-3 border border-stone-200 p-1 rounded-lg pointer-events-none" />
          <div className="absolute inset-3 sm:inset-4.5 border-2 border-stone-300/80 rounded-md pointer-events-none shadow-[inset_0_1px_3px_rgba(0,0,0,0.06)]" />

          {/* Top Kicker */}
          <div className="relative z-10 text-center text-[6px] sm:text-[8px] font-mono tracking-[0.25em] text-stone-500 uppercase mt-1">
            <span>HONOR & DISTINCTION</span>
          </div>

          {/* Center Laurel Wreath Crest SVG */}
          <div className="relative z-10 flex flex-col items-center text-center my-auto px-3 sm:px-6">
            <div className={`${isMini ? 'w-8 h-8' : 'w-12 h-12 sm:w-16 sm:h-16'} text-amber-700/80 mb-1`}>
              <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                <path d="M30 75 C 20 60, 20 35, 35 20 C 37 18, 40 22, 38 25 C 32 35, 30 55, 40 70 Z" />
                <path d="M70 75 C 80 60, 80 35, 65 20 C 63 18, 60 22, 62 25 C 68 35, 70 55, 60 70 Z" />
                <path d="M22 45 C 16 42, 18 36, 25 38 C 28 42, 25 46, 22 45 Z" fill="currentColor" fillOpacity="0.25" />
                <path d="M26 32 C 20 28, 23 22, 30 25 C 32 29, 29 33, 26 32 Z" fill="currentColor" fillOpacity="0.25" />
                <path d="M22 60 C 16 57, 18 51, 25 53 C 28 57, 25 61, 22 60 Z" fill="currentColor" fillOpacity="0.25" />
                <path d="M78 45 C 84 42, 82 36, 75 38 C 72 42, 75 46, 78 45 Z" fill="currentColor" fillOpacity="0.25" />
                <path d="M74 32 C 80 28, 77 22, 70 25 C 68 29, 71 33, 74 32 Z" fill="currentColor" fillOpacity="0.25" />
                <path d="M78 60 C 84 57, 82 51, 75 53 C 72 57, 75 61, 78 60 Z" fill="currentColor" fillOpacity="0.25" />
                <polygon points="50 42 52 47 57 47 53 50 54 55 50 52 46 55 47 50 43 47 48 47" fill="currentColor" />
                <path d="M42 76 C 47 74, 53 74, 58 76" />
              </svg>
            </div>

            <h2 className={`font-serif font-semibold text-stone-900 tracking-tight ${isMini ? 'text-xs sm:text-sm' : 'text-lg sm:text-2xl'}`}>
              {activeHeadline}
            </h2>

            <p className={`font-serif text-stone-700 leading-relaxed font-light mt-1.5 ${isMini ? 'text-[7px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>

          {/* Bottom Tribute Seal */}
          <div className="relative z-10 text-[6px] sm:text-[7px] font-mono tracking-[0.2em] text-stone-400 uppercase pb-1">
            <span>✦ AN OFFICIAL TRIBUTE ✦</span>
          </div>
        </div>
      );

    default:
      return null;
  }
};
