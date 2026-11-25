import React from 'react';
import { CardLayoutVariant } from '../../types';
import { BATCH_1_TEMPLATES } from '../../data/batch1Templates';
import { BATCH_2_TEMPLATES } from '../../data/batch2Templates';
import { BATCH_3_TEMPLATES } from '../../data/batch3Templates';
import { BATCH_4_TEMPLATES } from '../../data/batch4Templates';
import { BATCH_5_TEMPLATES } from '../../data/batch5Templates';
import { BATCH_6_TEMPLATES } from '../../data/batch6Templates';
const ALL_TEMPLATES = [...BATCH_5_TEMPLATES, ...BATCH_6_TEMPLATES, ...BATCH_1_TEMPLATES, ...BATCH_2_TEMPLATES, ...BATCH_3_TEMPLATES, ...BATCH_4_TEMPLATES];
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
  'letterpress-crest',
  // Batch 3 Layouts (Redesigned Asymmetric Boutique Print)
  'tea-asymmetric-strip',
  'fern-architectural-inset',
  'chamomile-botanical-scan',
  'healing-corner-letterpress',
  'olive-botanical-scan',
  'horizon-mono-editorial',
  'candle-asymmetric-strip',
  'solace-negative-letterpress',
  'sunbeam-quadrant-editorial',
  'road-asymmetric-editorial',
  'clover-botanical-scan',
  'vermillion-edge-band',
  // Batch 4 Layouts (Asymmetric Boutique Print)
  'asymmetric-right-strip',
  'numeral-header-photo',
  'negative-space-letterpress',
  'corner-inset-editorial',
  'top-right-quadrant-photo',
  'architectural-inset',
  'edge-bleed-left-strip',
  'swiss-editorial-type',
  'botanical-scan-asymmetric',
  'quiet-corner-letterpress',
  'top-left-mono-photo',
  'architectural-edge-band',
  // Batch 5 Layouts (Thanksgiving & Cozy Pinterest Editorial)
  'thanksgiving-editorial-strip',
  'thanksgiving-corner-inset',
  'thanksgiving-botanical-scan',
  'thanksgiving-negative-letterpress',
  'cozy-polaroid-morning',
  'cozy-arch-hearth',
  'cozy-editorial-recipe',
  'cozy-warm-split',
  // Batch 6 Layouts (Unique Rich-Color Editorial Collection)
  'cobalt-duotone-frame',
  'pistachio-matcha-card',
  'plum-double-border',
  'sienna-scallop-arch',
  'periwinkle-diagonal-note',
  'ochre-split-harvest'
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
  backgroundColor?: string;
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
  backgroundColor: propBg,
  isMini = false,
  className = '',
}) => {
  // Resolve template data if known - strictly prioritize templateId
  const template = templateId
    ? ALL_TEMPLATES.find((t) => t.id === templateId)
    : ALL_TEMPLATES.find((t) => t.layoutVariant === layoutVariant);

  const activeLayout = layoutVariant || template?.layoutVariant || 'editorial-frame';
  const activeHeadline = propHeadline !== undefined ? propHeadline : (template?.headline || 'Warm Wishes');
  const activeMessage = propMessage !== undefined ? propMessage : (template?.defaultMessage || 'Thinking of you and wishing you all the best.');
  const activeImage = propImage || template?.image;
  const activeBg = propBg || template?.design?.backgroundColor;

  // Render matching bespoke layout
  switch (activeLayout) {
    // -------------------------------------------------------------------------
    // -------------------------------------------------------------------------
    // 1. editorial-frame (bday-candlelight)
    // -------------------------------------------------------------------------
    case 'editorial-frame': {
      const bgColor = activeBg || '#FAF7F2';
      return (
        <div style={{ backgroundColor: bgColor }} className={`relative w-full h-full text-[#1C1917] flex flex-col justify-between overflow-hidden select-none ${isMini ? 'p-3' : 'p-6 sm:p-7'} ${className}`}>
          {/* Subtle paper texture overlay */}
          <div className="absolute inset-0 bg-stone-900/[0.02] mix-blend-multiply pointer-events-none" />

          {/* Centered Top Photo Box */}
          <div className="relative w-full my-auto z-10 flex flex-col">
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

            {/* Left-Aligned Crisp Typography with Ample Whitespace */}
            <div className="text-left space-y-2 mt-4 px-1">
              <h2 className={`font-serif font-light text-stone-900 tracking-tight leading-tight ${isMini ? 'text-xs sm:text-sm' : 'text-xl sm:text-2xl md:text-3xl'}`}>
                {activeHeadline}
              </h2>
              <p className={`font-sans text-stone-700 leading-relaxed font-light ${isMini ? 'text-[8px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
                {activeMessage}
              </p>
            </div>
          </div>
        </div>
      );
    }

    // -------------------------------------------------------------------------
    // 2. swiss-grid-poster (bday-cake-mandatory)
    // -------------------------------------------------------------------------
    case 'swiss-grid-poster': {
      const isGrad = template?.id === 'grad-hats-off';
      const bgColor = activeBg || (isGrad ? '#111827' : '#1E3A8A');
      const textColor = isGrad ? '#F9FAFB' : '#FEF3C7';
      const subTextColor = isGrad ? 'text-stone-300' : 'text-amber-100/90';
      const borderColor = isGrad ? 'border-stone-700/60' : 'border-amber-100/25';
      return (
        <div style={{ backgroundColor: bgColor }} className={`relative w-full h-full flex flex-col justify-center overflow-hidden select-none border ${borderColor} ${isMini ? 'p-3' : 'p-6 sm:p-7'} ${className}`}>
          {/* Swiss Grid Hairline Box */}
          <div className={`absolute inset-2 sm:inset-3 border ${borderColor} pointer-events-none`} />

          {/* Chunky Grotesque Left-Aligned Typography with Maximum Impact */}
          <div className="relative z-10 text-left space-y-4 px-2">
            <h2 style={{ color: textColor }} className={`font-sans font-black uppercase tracking-tight leading-[0.94] break-words ${isMini ? 'text-base sm:text-lg' : 'text-2xl sm:text-3xl md:text-[2.15rem]'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-sans font-medium ${subTextColor} leading-relaxed max-w-sm ${isMini ? 'text-[8px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );
    }

    // -------------------------------------------------------------------------
    // 3. polaroid-postcard (bday-golden-trip)
    // -------------------------------------------------------------------------
    case 'polaroid-postcard': {
      const bgColor = activeBg || '#F5EFE6';
      return (
        <div style={{ backgroundColor: bgColor }} className={`relative w-full h-full text-[#292524] flex flex-col justify-between overflow-hidden select-none ${isMini ? 'p-2.5' : 'p-5 sm:p-7'} ${className}`}>
          {/* Subtle Postcard Vignette */}
          <div className="absolute inset-0 bg-stone-950/[0.02] shadow-[inset_0_0_20px_rgba(120,53,15,0.05)] pointer-events-none" />

          {/* Polaroid Container */}
          <div className="relative z-10 w-[88%] mx-auto bg-white p-2 pb-3 sm:pb-4 rounded-xs shadow-md -rotate-2 transform border border-stone-200/80 my-auto">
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
            <p className={`font-caveat font-bold text-stone-800 text-center mt-1.5 truncate ${isMini ? 'text-[8px]' : 'text-xs sm:text-sm'}`}>
              {activeHeadline}
            </p>
          </div>

          {/* Note Area */}
          <div className="relative z-10 text-left px-2 pb-1">
            <p className={`font-caveat font-semibold text-stone-900 leading-snug ${isMini ? 'text-[8px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );
    }

    // -------------------------------------------------------------------------
    // 4. monogram-foil (bday-milestone-foil)
    // -------------------------------------------------------------------------
    case 'monogram-foil': {
      const isWedding = template?.id === 'wedding-emerald-vows';
      const bgColor = activeBg || (isWedding ? '#0B1F1A' : '#18181B');
      const foilBorder = isWedding ? 'border-[#E2C974]/80' : 'border-[#D4AF37]/80';
      const foilGlow = isWedding ? 'shadow-[0_0_8px_rgba(226,201,116,0.2)]' : 'shadow-[0_0_8px_rgba(212,175,55,0.2)]';
      return (
        <div style={{ backgroundColor: bgColor }} className={`relative w-full h-full text-[#FDFCF7] flex flex-col justify-center overflow-hidden select-none ${isMini ? 'p-3' : 'p-6 sm:p-7'} ${className}`}>
          {/* Double Gold Hairline Border Frame */}
          <div className={`absolute inset-2 sm:inset-3 border ${foilBorder} rounded-md pointer-events-none ${foilGlow}`} />
          <div className={`absolute inset-3 sm:inset-4.5 border ${foilBorder} opacity-40 rounded-xs pointer-events-none`} />

          {/* Centered Roman Serif Typography with Generous Whitespace */}
          <div className="relative z-10 text-center space-y-3 px-4">
            <h2 className={`font-cinzel tracking-[0.16em] uppercase text-[#FDFCF7] font-bold ${isMini ? 'text-xs sm:text-sm' : 'text-lg sm:text-2xl md:text-3xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-serif italic text-[#F3E8D0] leading-relaxed font-light max-w-xs mx-auto ${isMini ? 'text-[8px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );
    }

    // -------------------------------------------------------------------------
    // 5. arch-gallery (thanks-sunlit-meadow)
    // -------------------------------------------------------------------------
    case 'arch-gallery': {
      const isWedding = template?.id === 'wedding-peony-arch';
      const bgColor = activeBg || (isWedding ? '#F3F0EB' : '#FAF6F0');
      const textColor = isWedding ? '#1C1917' : '#24331E';
      const subTextColor = isWedding ? 'text-stone-600' : 'text-[#384632]';
      return (
        <div style={{ backgroundColor: bgColor }} className={`relative w-full h-full flex flex-col justify-between overflow-hidden select-none ${isMini ? 'p-3' : 'p-6 sm:p-7'} ${className}`}>
          {/* Minimalist Roman Arch Photo Mask */}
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

          {/* Centered Serif Typography */}
          <div className="relative z-10 text-center space-y-2 mt-3 px-2">
            <h2 style={{ color: textColor }} className={`font-serif font-medium ${isMini ? 'text-xs sm:text-sm' : 'text-xl sm:text-2xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-serif italic ${subTextColor} leading-relaxed font-light max-w-xs mx-auto ${isMini ? 'text-[8px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );
    }

    // -------------------------------------------------------------------------
    // 6. retro-ticket-stub (thanks-coffee-ticket)
    // -------------------------------------------------------------------------
    case 'retro-ticket-stub': {
      const isGrad = template?.id === 'grad-future-ticket';
      const outerBg = activeBg || (isGrad ? '#14532D' : '#C2410C');
      const innerBg = isGrad ? '#FDFCF7' : '#FFFBEB';
      const badgeText = isGrad ? 'DIPLOMA TICKET' : 'COFFEE VOUCHER';
      const badgeNum = isGrad ? '№ 2026' : '№ 88412';
      const primaryTextColor = isGrad ? '#14532D' : '#7C2D12';
      const secondaryTextColor = isGrad ? '#166534' : '#9A3412';
      return (
        <div style={{ backgroundColor: outerBg }} className={`relative w-full h-full flex flex-col justify-center items-center overflow-hidden select-none ${isMini ? 'p-2' : 'p-4 sm:p-6'} ${className}`}>
          {/* Inset Ticket Stub with Side Notches */}
          <div style={{ backgroundColor: innerBg }} className="relative w-full h-full rounded-xl shadow-lg border border-stone-300/40 flex flex-col justify-between p-4 sm:p-6 overflow-hidden text-left">
            {/* Scalloped Notches on Left & Right */}
            <div style={{ backgroundColor: outerBg }} className="absolute top-1/2 -translate-y-1/2 -left-3 w-6 h-6 rounded-full shadow-[inset_-2px_0_4px_rgba(0,0,0,0.2)]" />
            <div style={{ backgroundColor: outerBg }} className="absolute top-1/2 -translate-y-1/2 -right-3 w-6 h-6 rounded-full shadow-[inset_2px_0_4px_rgba(0,0,0,0.2)]" />

            {/* Top Ticket Header: Single Subtle Voucher Badge */}
            <div className="flex justify-between items-center">
              <span style={{ color: primaryTextColor }} className={`font-mono font-bold tracking-wider ${isMini ? 'text-[6px]' : 'text-[8px] sm:text-[9px]'}`}>
                {badgeText}
              </span>
              <span style={{ color: secondaryTextColor }} className={`font-mono font-semibold ${isMini ? 'text-[6px]' : 'text-[8px]'}`}>
                {badgeNum}
              </span>
            </div>

            {/* Main Ticket Center: Bold Headline and Message */}
            <div className="my-auto py-2">
              <h2 style={{ color: primaryTextColor }} className={`font-sans font-black uppercase tracking-tight leading-none ${isMini ? 'text-xs sm:text-sm' : 'text-xl sm:text-2xl md:text-3xl'}`}>
                {activeHeadline}
              </h2>
              <p style={{ color: secondaryTextColor }} className={`font-sans font-medium leading-snug mt-2 ${isMini ? 'text-[7px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
                {activeMessage}
              </p>
            </div>

            <div />
          </div>
        </div>
      );
    }

    // -------------------------------------------------------------------------
    // 7. botanical-note (thanks-olive-branch)
    // -------------------------------------------------------------------------
    case 'botanical-note':
      return (
        <div className={`relative w-full h-full bg-[#F2F5F1] text-[#162A1F] flex flex-col justify-center items-center overflow-hidden select-none ${isMini ? 'p-3' : 'p-6 sm:p-7'} ${className}`}>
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

          {/* Centered Editorial Serif Copy with Calming Whitespace */}
          <div className="relative z-10 text-center space-y-3 px-4 max-w-sm">
            <h2 className={`font-serif font-normal text-[#162A1F] tracking-wide ${isMini ? 'text-xs sm:text-sm' : 'text-xl sm:text-3xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-serif italic text-[#274032] leading-relaxed font-light ${isMini ? 'text-[8px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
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
          <div className="col-span-6 relative h-full bg-stone-300 overflow-hidden">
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

          {/* Right 52%: Clean Headline and Message with Generous Space */}
          <div className={`col-span-6 flex flex-col justify-center items-start text-left bg-[#E7E5E4] ${isMini ? 'p-3 space-y-1.5' : 'p-6 sm:p-7 space-y-3'}`}>
            <h2 className={`font-sans font-bold text-stone-950 tracking-tight leading-tight ${isMini ? 'text-xs sm:text-sm' : 'text-xl sm:text-2xl md:text-3xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-sans text-stone-700 leading-relaxed font-light ${isMini ? 'text-[7px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 9. bold-type-block (congrats-you-did-it)
    // -------------------------------------------------------------------------
    case 'bold-type-block': {
      const isAnniv = template?.id === 'anniv-still-you';
      const bgColor = activeBg || (isAnniv ? '#5B1422' : '#064E3B');
      const borderColor = isAnniv ? 'border-pink-200/25' : 'border-amber-200/30';
      return (
        <div style={{ backgroundColor: bgColor }} className={`relative w-full h-full flex flex-col justify-center overflow-hidden select-none border ${borderColor} ${isMini ? 'p-3' : 'p-6 sm:p-7'} ${className}`}>
          {/* Cream Inset Hairline Border */}
          <div className="absolute inset-2 sm:inset-3 border border-[#FEFCE8]/30 pointer-events-none" />

          {/* Massive Display Typography and Punchy Message */}
          <div className="relative z-10 text-left space-y-4 px-2">
            <h2 style={{ color: template?.id === 'anniv-still-you' ? '#FDF2F8' : '#FEFCE8' }} className={`font-sans font-black uppercase tracking-tighter leading-[0.88] whitespace-pre-line ${isMini ? 'text-2xl sm:text-3xl' : 'text-4xl sm:text-6xl md:text-7xl'}`}>
              {activeHeadline}
            </h2>
            <p style={{ color: template?.id === 'anniv-still-you' ? '#FCE7F3' : '#FEFCE8' }} className={`font-sans font-medium leading-relaxed max-w-sm ${isMini ? 'text-[8px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );
    }

    // -------------------------------------------------------------------------
    // 10. circular-medallion (congrats-champagne-circle)
    // -------------------------------------------------------------------------
    case 'circular-medallion': {
      const isCongrats = template?.id === 'congrats-champagne-circle';
      const bgColor = activeBg || (isCongrats ? '#0F172A' : '#F6F1EA');
      const textColor = isCongrats ? '#FDE68A' : '#78350F';
      const subTextColor = isCongrats ? 'text-stone-300' : 'text-stone-700';
      const ringBorder = isCongrats ? 'border-[#B45309]/50 ring-stone-900' : 'border-[#B45309]/30 ring-white';
      return (
        <div style={{ backgroundColor: bgColor }} className={`relative w-full h-full flex flex-col justify-between overflow-hidden select-none ${isMini ? 'p-3' : 'p-6 sm:p-7'} ${className}`}>
          {/* Circular Medallion Photo Crop */}
          <div className={`relative z-10 mx-auto my-auto aspect-square rounded-full overflow-hidden border-2 ${ringBorder} ring-4 shadow-md bg-stone-200 ${isMini ? 'w-16 h-16' : 'w-28 h-28 sm:w-36 sm:h-36'}`}>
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
          <div className="relative z-10 text-center space-y-2 pb-2 px-2">
            <h2 style={{ color: textColor }} className={`font-cinzel font-bold tracking-wide ${isMini ? 'text-xs sm:text-sm' : 'text-lg sm:text-2xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-serif italic ${subTextColor} leading-relaxed font-light max-w-xs mx-auto ${isMini ? 'text-[8px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );
    }

    // -------------------------------------------------------------------------
    // 11. magazine-cover (congrats-new-horizon)
    // -------------------------------------------------------------------------
    case 'magazine-cover':
      return (
        <div className={`relative w-full h-full bg-[#0F172A] text-white flex flex-col justify-end overflow-hidden select-none ${isMini ? 'p-3' : 'p-6 sm:p-7'} ${className}`}>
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
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-1 pointer-events-none" />

          {/* Bottom-Left Editorial Serif Headline + Message Sitting Cleanly on Scrim */}
          <div className="relative z-10 text-left space-y-2 pb-2">
            <h2 className={`font-serif font-light text-white tracking-tight drop-shadow-md leading-tight ${isMini ? 'text-sm sm:text-base' : 'text-xl sm:text-3xl md:text-4xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-sans text-stone-200/95 leading-relaxed font-light drop-shadow-sm max-w-sm ${isMini ? 'text-[8px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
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
        <div className={`relative w-full h-full bg-[#FFFFFF] text-[#1C1917] flex flex-col justify-center items-center overflow-hidden select-none ${isMini ? 'p-3' : 'p-6 sm:p-7'} ${className}`}>
          {/* Debossed Look Double Inner Border */}
          <div className="absolute inset-2 sm:inset-3 border border-stone-200 p-1 rounded-lg pointer-events-none" />
          <div className="absolute inset-3 sm:inset-4.5 border-2 border-stone-300/80 rounded-md pointer-events-none shadow-[inset_0_1px_3px_rgba(0,0,0,0.06)]" />

          {/* Vertical Flex Column with Laurel Wreath Emblem and Text with Proper gap-3 */}
          <div className="relative z-10 flex flex-col items-center text-center my-auto px-4 gap-3">
            <div className={`${isMini ? 'w-8 h-8' : 'w-12 h-12 sm:w-16 sm:h-16'} text-amber-700/80 shrink-0`}>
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

            <div className="space-y-2">
              <h2 className={`font-serif font-semibold text-stone-900 tracking-tight leading-tight ${isMini ? 'text-xs sm:text-sm' : 'text-xl sm:text-3xl'}`}>
                {activeHeadline}
              </h2>
              <p className={`font-serif text-stone-700 leading-relaxed font-light max-w-sm mx-auto ${isMini ? 'text-[7px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
                {activeMessage}
              </p>
            </div>
          </div>
        </div>
      );

    // =========================================================================
    // BATCH 3 NEW LAYOUTS (12 Unique Variants - Redesigned by Graphic Designer)
    // =========================================================================

    // -------------------------------------------------------------------------
    // -------------------------------------------------------------------------
    // 13. tea-asymmetric-strip (getwell-steeping-tea)
    // -------------------------------------------------------------------------
    case 'tea-asymmetric-strip':
      return (
        <div className={`relative w-full h-full bg-[#F8F4EC] text-[#1C1917] overflow-hidden select-none flex ${isMini ? 'p-2.5' : 'p-5 sm:p-7'} ${className}`}>
          {/* Left Column: Calming Serif Typography */}
          <div className="w-[50%] h-full flex flex-col justify-between z-10 pr-2">
            <div className="space-y-1.5 sm:space-y-3 pt-1">
              <h2 className={`font-serif font-normal text-stone-900 tracking-tight leading-tight whitespace-pre-line ${isMini ? 'text-xs sm:text-sm' : 'text-xl sm:text-3xl md:text-4xl'}`}>
                {activeHeadline}
              </h2>
              <p className={`font-serif text-stone-700 leading-relaxed font-light whitespace-pre-line max-w-[200px] ${isMini ? 'text-[6px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
                {activeMessage}
              </p>
            </div>
            {recipientName && (
              <span className={`font-serif italic text-stone-600 ${isMini ? 'text-[6px]' : 'text-xs'}`}>
                Dearest {recipientName}
              </span>
            )}
          </div>

          {/* Right Column: Tall Vertical 35mm Photo Inset */}
          <div className="w-[50%] h-full flex items-center justify-end z-10">
            <div className="w-[90%] h-[92%] rounded-2xs overflow-hidden shadow-md bg-stone-900 border border-amber-950/20">
              {activeImage ? (
                <BlurUpImage
                  src={activeImage}
                  alt={activeHeadline}
                  aspectRatio="h-full w-full"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-stone-800" />
              )}
            </div>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 14. fern-architectural-inset (getwell-sunlit-fern)
    // -------------------------------------------------------------------------
    case 'fern-architectural-inset':
      return (
        <div className={`relative w-full h-full bg-[#D6DDD3] text-[#1E251D] overflow-hidden select-none flex flex-col justify-between ${isMini ? 'p-2.5' : 'p-5 sm:p-7'} ${className}`}>
          {/* Upper-Right Architectural Plant Photo Inset */}
          <div className="relative z-10 w-full flex justify-end">
            <div className="w-[46%] aspect-[3/4] rounded-2xs overflow-hidden shadow-sm bg-stone-800 border border-stone-600/30">
              {activeImage ? (
                <BlurUpImage
                  src={activeImage}
                  alt={activeHeadline}
                  aspectRatio="h-full w-full"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-stone-700" />
              )}
            </div>
          </div>

          {/* Bottom-Left Calming Serif Typography */}
          <div className="relative z-10 space-y-1 sm:space-y-2 max-w-[220px] pb-1">
            <h2 className={`font-serif font-medium text-[#1E251D] tracking-tight leading-none ${isMini ? 'text-sm sm:text-lg' : 'text-2xl sm:text-5xl md:text-6xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-serif text-[#2F3B2C] leading-relaxed font-light ${isMini ? 'text-[6px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 15. chamomile-botanical-scan (getwell-pressed-chamomile)
    // -------------------------------------------------------------------------
    case 'chamomile-botanical-scan':
      return (
        <div className={`relative w-full h-full bg-[#FBF9F4] text-[#1C1917] overflow-hidden select-none flex flex-col justify-between ${isMini ? 'p-2.5' : 'p-5 sm:p-7'} ${className}`}>
          {/* Center-Right Archival Pressed Botanical Scan */}
          <div className="absolute top-4 right-4 sm:top-8 sm:right-8 w-[50%] h-[68%] z-10 pointer-events-none flex items-center justify-center">
            {activeImage ? (
              <img
                src={activeImage}
                alt={activeHeadline}
                className="w-full h-full object-contain filter drop-shadow-xs"
              />
            ) : null}
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Bottom-Left Italic Understated Serif Typography */}
          <div className="relative z-20 space-y-1 sm:space-y-1.5 max-w-[220px] pb-1">
            <h2 className={`font-serif font-normal text-stone-900 tracking-tight leading-none italic ${isMini ? 'text-sm sm:text-lg' : 'text-2xl sm:text-4xl md:text-5xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-serif italic text-stone-600 leading-relaxed font-light ${isMini ? 'text-[6px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 16. healing-corner-letterpress (getwell-quiet-letterpress)
    // -------------------------------------------------------------------------
    case 'healing-corner-letterpress':
      return (
        <div className={`relative w-full h-full bg-[#EBE6DE] text-[#262626] flex flex-col justify-end overflow-hidden select-none ${isMini ? 'p-3' : 'p-6 sm:p-9'} ${className}`}>
          {/* 80% Negative Space Quiet Corner Typography */}
          <div className="relative z-10 space-y-2 sm:space-y-3 pb-2 sm:pb-4 max-w-sm">
            <h2 className={`font-serif font-normal tracking-wide text-stone-900 leading-tight italic ${isMini ? 'text-sm sm:text-base' : 'text-2xl sm:text-4xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-serif text-stone-600 leading-relaxed font-light ${isMini ? 'text-[6px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 17. olive-botanical-scan (sympathy-pressed-olive)
    // -------------------------------------------------------------------------
    case 'olive-botanical-scan':
      return (
        <div className={`relative w-full h-full bg-[#FAF8F4] text-[#1C1917] overflow-hidden select-none flex flex-col justify-between ${isMini ? 'p-2.5' : 'p-5 sm:p-7'} ${className}`}>
          {/* Center-Right Archival Pressed Olive Branch */}
          <div className="absolute top-4 right-4 sm:top-8 sm:right-8 w-[50%] h-[68%] z-10 pointer-events-none flex items-center justify-center">
            {activeImage ? (
              <img
                src={activeImage}
                alt={activeHeadline}
                className="w-full h-full object-contain filter drop-shadow-xs"
              />
            ) : null}
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Bottom-Left Reverent Serif Typography */}
          <div className="relative z-20 space-y-1 sm:space-y-1.5 max-w-[220px] pb-1">
            <h2 className={`font-serif font-normal text-stone-900 tracking-tight leading-none ${isMini ? 'text-sm sm:text-lg' : 'text-xl sm:text-4xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-serif text-stone-600 leading-relaxed font-light ${isMini ? 'text-[6px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 18. horizon-mono-editorial (sympathy-quiet-horizon)
    // -------------------------------------------------------------------------
    case 'horizon-mono-editorial':
      return (
        <div className={`relative w-full h-full bg-[#E0DAD0] text-[#1C1917] overflow-hidden select-none flex flex-col justify-between ${isMini ? 'p-2.5' : 'p-5 sm:p-7'} ${className}`}>
          {/* Top-Left Monochrome Photo Inset */}
          <div className="relative z-10 w-[46%] aspect-[3/4] rounded-2xs overflow-hidden shadow-sm bg-stone-900 border border-stone-500/20">
            {activeImage ? (
              <BlurUpImage
                src={activeImage}
                alt={activeHeadline}
                aspectRatio="h-full w-full"
                className="w-full h-full object-cover grayscale"
              />
            ) : (
              <div className="w-full h-full bg-stone-700" />
            )}
          </div>

          {/* Bottom-Right Typography */}
          <div className="relative z-10 text-right space-y-1 sm:space-y-1.5 ml-auto max-w-[210px] pb-1">
            <h2 className={`font-serif font-normal text-stone-900 tracking-tight leading-tight ${isMini ? 'text-xs sm:text-base' : 'text-xl sm:text-3xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-serif text-stone-700 leading-relaxed font-normal ${isMini ? 'text-[6px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 19. candle-asymmetric-strip (sympathy-taper-candle)
    // -------------------------------------------------------------------------
    case 'candle-asymmetric-strip':
      return (
        <div className={`relative w-full h-full bg-[#22252A] text-[#FAF7F2] overflow-hidden select-none flex ${isMini ? 'p-2.5' : 'p-5 sm:p-7'} ${className}`}>
          {/* Left Column: Warm Solace Cream Typography */}
          <div className="w-[50%] h-full flex flex-col justify-between z-10 pr-2">
            <div className="space-y-1.5 sm:space-y-3 pt-1">
              <h2 className={`font-serif font-normal text-[#FAF7F2] tracking-tight leading-tight whitespace-pre-line ${isMini ? 'text-xs sm:text-sm' : 'text-xl sm:text-3xl md:text-4xl'}`}>
                {activeHeadline}
              </h2>
              <p className={`font-serif text-stone-300 leading-relaxed font-light whitespace-pre-line max-w-[200px] ${isMini ? 'text-[6px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
                {activeMessage}
              </p>
            </div>
            {recipientName && (
              <span className={`font-serif italic text-stone-400 ${isMini ? 'text-[6px]' : 'text-xs'}`}>
                With love to {recipientName}
              </span>
            )}
          </div>

          {/* Right Column: Tall Candle Photo Inset */}
          <div className="w-[50%] h-full flex items-center justify-end z-10">
            <div className="w-[90%] h-[92%] rounded-2xs overflow-hidden shadow-md bg-stone-900 border border-stone-800">
              {activeImage ? (
                <BlurUpImage
                  src={activeImage}
                  alt={activeHeadline}
                  aspectRatio="h-full w-full"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-stone-900" />
              )}
            </div>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 20. solace-negative-letterpress (sympathy-stone-letterpress)
    // -------------------------------------------------------------------------
    case 'solace-negative-letterpress':
      return (
        <div className={`relative w-full h-full bg-[#E4E0D8] text-[#1C1917] flex flex-col justify-end overflow-hidden select-none ${isMini ? 'p-3' : 'p-6 sm:p-9'} ${className}`}>
          {/* 80% Negative Space Reverent Solace Typography */}
          <div className="relative z-10 space-y-2 sm:space-y-3 pb-2 sm:pb-4 max-w-sm">
            <h2 className={`font-serif font-normal tracking-wide text-stone-900 leading-tight ${isMini ? 'text-sm sm:text-base' : 'text-2xl sm:text-4xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-serif text-stone-700 leading-relaxed font-light ${isMini ? 'text-[6px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 21. sunbeam-quadrant-editorial (goodluck-golden-sunbeam)
    // -------------------------------------------------------------------------
    case 'sunbeam-quadrant-editorial':
      return (
        <div className={`relative w-full h-full bg-[#D4A373] text-[#1C1917] overflow-hidden select-none flex flex-col justify-between ${isMini ? 'p-2.5' : 'p-5 sm:p-7'} ${className}`}>
          {/* Top-Right Quadrant Photo Inset */}
          <div className="relative z-10 w-full flex justify-end">
            <div className="w-[48%] aspect-[3/4] rounded-2xs overflow-hidden shadow-sm bg-stone-900 border border-amber-950/20">
              {activeImage ? (
                <BlurUpImage
                  src={activeImage}
                  alt={activeHeadline}
                  aspectRatio="h-full w-full"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-stone-800" />
              )}
            </div>
          </div>

          {/* Bottom-Left Bold Grotesque Type */}
          <div className="relative z-10 space-y-1 sm:space-y-1.5 max-w-[210px] pb-1">
            <h2 className={`font-sans font-extrabold text-stone-950 tracking-tight leading-tight ${isMini ? 'text-xs sm:text-base' : 'text-2xl sm:text-4xl md:text-5xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-sans text-stone-950/90 leading-relaxed font-medium ${isMini ? 'text-[6px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 22. road-asymmetric-editorial (goodluck-open-road)
    // -------------------------------------------------------------------------
    case 'road-asymmetric-editorial':
      return (
        <div className={`relative w-full h-full bg-[#BAC0B3] text-[#1C1917] overflow-hidden select-none flex flex-col justify-between ${isMini ? 'p-2.5' : 'p-5 sm:p-7'} ${className}`}>
          {/* Upper-Right Road Photo Inset */}
          <div className="relative z-10 w-full flex justify-end">
            <div className="w-[44%] aspect-[3/4] rounded-2xs overflow-hidden shadow-sm bg-stone-800 border border-stone-600/30">
              {activeImage ? (
                <BlurUpImage
                  src={activeImage}
                  alt={activeHeadline}
                  aspectRatio="h-full w-full"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-stone-700" />
              )}
            </div>
          </div>

          {/* Bottom-Left Clean Modern Serif */}
          <div className="relative z-10 space-y-1 sm:space-y-2 max-w-[220px] pb-1">
            <h2 className={`font-serif font-medium text-[#1C1917] tracking-tight leading-none ${isMini ? 'text-sm sm:text-lg' : 'text-2xl sm:text-5xl md:text-6xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-serif text-[#292524] leading-relaxed font-light ${isMini ? 'text-[6px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 23. clover-botanical-scan (goodluck-clover-scan)
    // -------------------------------------------------------------------------
    case 'clover-botanical-scan':
      return (
        <div className={`relative w-full h-full bg-[#F8F6F0] text-[#1C1917] overflow-hidden select-none flex flex-col justify-between ${isMini ? 'p-2.5' : 'p-5 sm:p-7'} ${className}`}>
          {/* Center-Right Archival Pressed Clover Sprig */}
          <div className="absolute top-4 right-4 sm:top-8 sm:right-8 w-[50%] h-[68%] z-10 pointer-events-none flex items-center justify-center">
            {activeImage ? (
              <img
                src={activeImage}
                alt={activeHeadline}
                className="w-full h-full object-contain filter drop-shadow-xs"
              />
            ) : null}
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Bottom-Left Editorial Headline */}
          <div className="relative z-20 space-y-1 sm:space-y-1.5 max-w-[220px] pb-1">
            <h2 className={`font-serif font-normal text-stone-900 tracking-tight leading-none ${isMini ? 'text-sm sm:text-lg' : 'text-xl sm:text-4xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-serif text-stone-600 leading-relaxed font-light ${isMini ? 'text-[6px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 24. vermillion-edge-band (goodluck-bold-vermillion)
    // -------------------------------------------------------------------------
    case 'vermillion-edge-band':
      return (
        <div className={`relative w-full h-full bg-[#F5F3ED] text-[#1C1917] overflow-hidden select-none flex ${className}`}>
          {/* Architectural Deep Forest-Olive Left Band (12% width) */}
          <div className="w-[12%] h-full bg-[#2B3E2F]" />

          {/* Content Area */}
          <div className={`w-[88%] h-full flex flex-col justify-between ${isMini ? 'p-2.5' : 'p-5 sm:p-7'}`}>
            <div className="space-y-2 sm:space-y-3 pt-2">
              <h2 className={`font-serif font-bold text-stone-900 tracking-tight leading-snug ${isMini ? 'text-xs sm:text-base' : 'text-2xl sm:text-4xl'}`}>
                {activeHeadline}
              </h2>
              <p className={`font-sans text-stone-700 leading-relaxed font-normal max-w-sm ${isMini ? 'text-[6px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
                {activeMessage}
              </p>
            </div>
            {recipientName && (
              <span className={`font-serif italic text-stone-800 ${isMini ? 'text-[5px]' : 'text-xs'}`}>
                To {recipientName}
              </span>
            )}
          </div>
        </div>
      );
    // -------------------------------------------------------------------------
    // 25. asymmetric-right-strip (xmas-pine-candlelight)
    // -------------------------------------------------------------------------
    case 'asymmetric-right-strip':
      return (
        <div className={`relative w-full h-full bg-[#243B2E] text-[#FAF7F2] overflow-hidden select-none flex ${isMini ? 'p-2.5' : 'p-5 sm:p-7'} ${className}`}>
          {/* Left Column: Refined Cream Serif Typography */}
          <div className="w-[50%] h-full flex flex-col justify-between z-10 pr-2">
            <div className="space-y-1.5 sm:space-y-3 pt-1">
              <h2 className={`font-serif font-normal text-[#FAF7F2] tracking-tight leading-tight whitespace-pre-line ${isMini ? 'text-xs sm:text-sm' : 'text-xl sm:text-3xl md:text-4xl'}`}>
                {activeHeadline}
              </h2>
              <p className={`font-serif text-stone-200/90 leading-relaxed font-light whitespace-pre-line max-w-[200px] ${isMini ? 'text-[6px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
                {activeMessage}
              </p>
            </div>
            {recipientName && (
              <span className={`font-serif italic text-stone-300 ${isMini ? 'text-[6px]' : 'text-xs'}`}>
                To {recipientName}
              </span>
            )}
          </div>

          {/* Right Column: Tall Vertical Asymmetric Photo Inset */}
          <div className="w-[50%] h-full flex items-center justify-end z-10">
            <div className="w-[90%] h-[92%] rounded-2xs overflow-hidden shadow-md bg-stone-900 border border-emerald-900/40">
              {activeImage ? (
                <BlurUpImage
                  src={activeImage}
                  alt={activeHeadline}
                  aspectRatio="h-full w-full"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-emerald-950" />
              )}
            </div>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 26. numeral-header-photo (newyear-2027-coupe)
    // -------------------------------------------------------------------------
    case 'numeral-header-photo':
      return (
        <div className={`relative w-full h-full bg-[#F8F6F0] text-[#1C1917] flex flex-col overflow-hidden select-none ${isMini ? 'p-2' : 'p-4 sm:p-6'} ${className}`}>
          {/* Top: Massive Year Numeral */}
          <div className="relative z-10 pt-1">
            <h1 className={`font-serif font-normal text-stone-900 tracking-tighter leading-none ${isMini ? 'text-3xl sm:text-4xl' : 'text-6xl sm:text-8xl md:text-9xl'}`}>
              2027
            </h1>
            <p className={`font-serif text-stone-600 font-light tracking-wide pt-1 pb-2 sm:pb-3 ${isMini ? 'text-[5px] line-clamp-1' : 'text-[8px] sm:text-xs'}`}>
              {activeHeadline} — {activeMessage}
            </p>
          </div>

          {/* Main Photo Inset */}
          <div className="relative z-10 flex-1 w-full flex items-center justify-center">
            <div className="w-full h-full max-h-[82%] rounded-2xs overflow-hidden shadow-xs bg-stone-200 border border-stone-300/60">
              {activeImage ? (
                <BlurUpImage
                  src={activeImage}
                  alt={activeHeadline}
                  aspectRatio="h-full w-full"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-stone-200" />
              )}
            </div>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 27. negative-space-letterpress (xmas-burgundy-letterpress)
    // -------------------------------------------------------------------------
    case 'negative-space-letterpress':
      return (
        <div className={`relative w-full h-full bg-[#3B141E] text-[#FDFBF7] flex flex-col justify-end overflow-hidden select-none ${isMini ? 'p-3' : 'p-6 sm:p-9'} ${className}`}>
          {/* Center ambient warm radial aura */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(245,215,160,0.08)_0%,transparent_65%)] pointer-events-none" />

          {/* Bottom-aligned 80% negative space typography */}
          <div className="relative z-10 space-y-2 sm:space-y-3 pb-2 sm:pb-4 max-w-sm">
            <h2 className={`font-serif font-normal italic tracking-wide text-amber-200/95 leading-tight ${isMini ? 'text-sm sm:text-base' : 'text-2xl sm:text-4xl md:text-5xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-serif text-stone-200/85 leading-relaxed font-light ${isMini ? 'text-[6px] line-clamp-2' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
            {recipientName && (
              <span className={`block font-serif italic text-amber-300/80 pt-1 ${isMini ? 'text-[5px]' : 'text-xs'}`}>
                Dearest {recipientName}
              </span>
            )}
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 28. corner-inset-editorial (newyear-winter-corner)
    // -------------------------------------------------------------------------
    case 'corner-inset-editorial':
      return (
        <div className={`relative w-full h-full bg-[#EFECE6] text-[#1A1A1A] flex flex-col justify-between overflow-hidden select-none ${isMini ? 'p-2.5' : 'p-5 sm:p-7'} ${className}`}>
          {/* Top-Left Square Photo Inset */}
          <div className="relative z-10 w-[52%] aspect-square rounded-2xs overflow-hidden shadow-xs bg-stone-300 border border-stone-300/70">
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

          {/* Bottom-Right Typography */}
          <div className="relative z-10 text-right space-y-1 sm:space-y-2 ml-auto max-w-[220px]">
            <h2 className={`font-serif font-semibold text-stone-900 tracking-tight leading-tight ${isMini ? 'text-xs sm:text-sm' : 'text-xl sm:text-3xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-sans text-stone-600 leading-relaxed font-normal ${isMini ? 'text-[6px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 29. top-right-quadrant-photo (diwali-marigold-terracotta)
    // -------------------------------------------------------------------------
    case 'top-right-quadrant-photo':
      return (
        <div className={`relative w-full h-full bg-[#C87D53] text-[#1C1917] overflow-hidden select-none flex flex-col justify-between ${isMini ? 'p-2.5' : 'p-5 sm:p-7'} ${className}`}>
          {/* Top-Right Quadrant Photo Inset */}
          <div className="relative z-10 w-full flex justify-end">
            <div className="w-[48%] aspect-[3/4] rounded-2xs overflow-hidden shadow-sm bg-stone-900 border border-amber-950/20">
              {activeImage ? (
                <BlurUpImage
                  src={activeImage}
                  alt={activeHeadline}
                  aspectRatio="h-full w-full"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-stone-800" />
              )}
            </div>
          </div>

          {/* Bottom-Left Bold Contemporary Type */}
          <div className="relative z-10 space-y-1 sm:space-y-1.5 max-w-[210px] pb-1">
            <h2 className={`font-sans font-extrabold text-stone-950 tracking-tight leading-tight ${isMini ? 'text-xs sm:text-base' : 'text-2xl sm:text-4xl md:text-5xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-sans text-stone-950/90 leading-relaxed font-medium ${isMini ? 'text-[6px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 30. architectural-inset (eid-arch-shadow)
    // -------------------------------------------------------------------------
    case 'architectural-inset':
      return (
        <div className={`relative w-full h-full bg-[#B5BAA3] text-[#222A20] overflow-hidden select-none flex flex-col justify-between ${isMini ? 'p-2.5' : 'p-5 sm:p-7'} ${className}`}>
          {/* Upper-Right Architectural Photo Inset */}
          <div className="relative z-10 w-full flex justify-end">
            <div className="w-[46%] aspect-[3/4] rounded-2xs overflow-hidden shadow-sm bg-stone-800 border border-stone-600/30">
              {activeImage ? (
                <BlurUpImage
                  src={activeImage}
                  alt={activeHeadline}
                  aspectRatio="h-full w-full"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-stone-700" />
              )}
            </div>
          </div>

          {/* Bottom-Left Elegant Serif Typography */}
          <div className="relative z-10 space-y-1 sm:space-y-2 max-w-[220px] pb-1">
            <h2 className={`font-serif font-medium text-[#222A20] tracking-tight leading-none ${isMini ? 'text-sm sm:text-lg' : 'text-2xl sm:text-5xl md:text-6xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-serif text-[#2F3B2C] leading-relaxed font-light ${isMini ? 'text-[6px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 31. edge-bleed-left-strip (avurudu-sunlit-marigolds)
    // -------------------------------------------------------------------------
    case 'edge-bleed-left-strip':
      return (
        <div className={`relative w-full h-full bg-[#FAF7F0] text-[#26231E] overflow-hidden select-none flex ${className}`}>
          {/* Full-Height Left Bleed Photo Strip */}
          <div className="w-[38%] h-full relative overflow-hidden bg-amber-900">
            {activeImage ? (
              <BlurUpImage
                src={activeImage}
                alt={activeHeadline}
                aspectRatio="h-full w-full"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-amber-800" />
            )}
          </div>

          {/* Right Content Area */}
          <div className={`w-[62%] h-full flex flex-col justify-center space-y-2 sm:space-y-3 z-10 ${isMini ? 'p-2' : 'p-4 sm:p-6'}`}>
            <h2 className={`font-serif font-bold text-amber-900 tracking-tight leading-snug ${isMini ? 'text-[11px] sm:text-xs' : 'text-lg sm:text-2xl md:text-3xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-serif text-stone-700 leading-relaxed font-normal ${isMini ? 'text-[6px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
            {recipientName && (
              <span className={`font-serif italic text-amber-800/90 pt-1 ${isMini ? 'text-[5px]' : 'text-xs'}`}>
                To {recipientName}
              </span>
            )}
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 32. swiss-editorial-type (diwali-saffron-type)
    // -------------------------------------------------------------------------
    case 'swiss-editorial-type':
      return (
        <div className={`relative w-full h-full bg-[#D37B1E] text-white flex flex-col justify-between overflow-hidden select-none ${isMini ? 'p-2.5' : 'p-5 sm:p-7'} ${className}`}>
          {/* Top Headline in Punchy Swiss Type */}
          <div className="relative z-10 space-y-1 pt-1">
            <h2 className={`font-sans font-black uppercase tracking-tighter text-white leading-none ${isMini ? 'text-lg sm:text-xl' : 'text-3xl sm:text-5xl md:text-6xl'}`}>
              {activeHeadline}
            </h2>
          </div>

          {/* Bottom Message in Crisp Clean Sans */}
          <div className="relative z-10 space-y-1.5 pb-1 max-w-sm">
            <p className={`font-sans font-normal text-white/95 leading-relaxed ${isMini ? 'text-[6px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
            <div className={`text-white/70 font-mono tracking-widest uppercase pt-1 ${isMini ? 'text-[5px]' : 'text-[8px]'}`}>
              DIWALI • FESTIVAL OF LIGHTS
            </div>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 33. botanical-scan-asymmetric (mothers-pressed-rose)
    // -------------------------------------------------------------------------
    case 'botanical-scan-asymmetric':
      return (
        <div className={`relative w-full h-full bg-[#FBF9F5] text-[#2A2624] overflow-hidden select-none flex flex-col justify-between ${isMini ? 'p-2.5' : 'p-5 sm:p-7'} ${className}`}>
          {/* Center-Right Flatbed Pressed Botanical Scan */}
          <div className="absolute top-4 right-4 sm:top-8 sm:right-8 w-[50%] h-[68%] z-10 pointer-events-none flex items-center justify-center">
            {activeImage ? (
              <img
                src={activeImage}
                alt={activeHeadline}
                className="w-full h-full object-contain filter drop-shadow-xs"
              />
            ) : null}
          </div>

          {/* Spacer to push typography to bottom-left */}
          <div className="flex-1" />

          {/* Bottom-Left Understated Serif Typography */}
          <div className="relative z-20 space-y-1 sm:space-y-1.5 max-w-[220px] pb-1">
            <h2 className={`font-serif font-normal text-stone-900 tracking-tight leading-none ${isMini ? 'text-sm sm:text-lg' : 'text-2xl sm:text-5xl md:text-6xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-serif italic text-stone-600 leading-relaxed font-light ${isMini ? 'text-[6px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 34. quiet-corner-letterpress (mothers-poem-letterpress)
    // -------------------------------------------------------------------------
    case 'quiet-corner-letterpress':
      return (
        <div className={`relative w-full h-full bg-[#F2EFEB] text-[#262626] flex flex-col justify-end overflow-hidden select-none ${isMini ? 'p-3' : 'p-6 sm:p-9'} ${className}`}>
          {/* 75% Negative Space Quiet Corner Typography */}
          <div className="relative z-10 space-y-2 sm:space-y-3 pb-2 sm:pb-4 max-w-sm">
            <h2 className={`font-serif font-normal tracking-wide text-stone-900 leading-tight ${isMini ? 'text-sm sm:text-base' : 'text-2xl sm:text-4xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-serif italic text-stone-600 leading-relaxed font-light ${isMini ? 'text-[6px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 35. top-left-mono-photo (fathers-coastal-monochrome)
    // -------------------------------------------------------------------------
    case 'top-left-mono-photo':
      return (
        <div className={`relative w-full h-full bg-[#DED6C7] text-[#212121] overflow-hidden select-none flex flex-col justify-between ${isMini ? 'p-2.5' : 'p-5 sm:p-7'} ${className}`}>
          {/* Top-Left Monochrome Photo Inset */}
          <div className="relative z-10 w-[46%] aspect-[3/4] rounded-2xs overflow-hidden shadow-sm bg-stone-900 border border-stone-500/20">
            {activeImage ? (
              <BlurUpImage
                src={activeImage}
                alt={activeHeadline}
                aspectRatio="h-full w-full"
                className="w-full h-full object-cover grayscale"
              />
            ) : (
              <div className="w-full h-full bg-stone-700" />
            )}
          </div>

          {/* Bottom-Right Typography */}
          <div className="relative z-10 text-right space-y-1 sm:space-y-1.5 ml-auto max-w-[210px] pb-1">
            <h2 className={`font-sans font-bold text-stone-900 tracking-tight leading-tight ${isMini ? 'text-xs sm:text-base' : 'text-2xl sm:text-4xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-sans text-stone-700 leading-relaxed font-normal ${isMini ? 'text-[6px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );

    // -------------------------------------------------------------------------
    // 36. architectural-edge-band (fathers-navy-architect)
    // -------------------------------------------------------------------------
    case 'architectural-edge-band':
      return (
        <div className={`relative w-full h-full bg-[#F5F3ED] text-[#1A202C] overflow-hidden select-none flex ${className}`}>
          {/* Architectural Slate-Blue Left Edge Band (12% width) */}
          <div className="w-[12%] h-full bg-[#3A4D5E]" />

          {/* Content Area */}
          <div className={`w-[88%] h-full flex flex-col justify-between ${isMini ? 'p-2.5' : 'p-5 sm:p-7'}`}>
            <div className="space-y-2 sm:space-y-3 pt-2">
              <h2 className={`font-serif font-bold text-slate-900 tracking-tight leading-snug ${isMini ? 'text-xs sm:text-base' : 'text-2xl sm:text-4xl'}`}>
                {activeHeadline}
              </h2>
              <p className={`font-sans text-stone-700 leading-relaxed font-normal max-w-sm ${isMini ? 'text-[6px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
                {activeMessage}
              </p>
            </div>
            {recipientName && (
              <span className={`font-serif italic text-slate-800 ${isMini ? 'text-[5px]' : 'text-xs'}`}>
                To {recipientName}
              </span>
            )}
          </div>
        </div>
      );

    // =========================================================================
    // BATCH 5: THANKSGIVING SPECIAL EDITION & COZY PINTEREST EDITORIAL LAYOUTS
    // =========================================================================

    // 37. thanksgiving-editorial-strip (thanksgiving-heirloom-table)
    case 'thanksgiving-editorial-strip': {
      const bgColor = activeBg || '#F3ECE1';
      return (
        <div style={{ backgroundColor: bgColor }} className={`relative w-full h-full text-[#2B1E16] flex overflow-hidden select-none ${isMini ? 'p-3' : 'p-5 sm:p-7'} ${className}`}>
          {/* Left Typography Column */}
          <div className="w-[46%] h-full flex flex-col justify-between pr-2 z-10">
            <div className="pt-1 sm:pt-3">
              <h2 className={`font-serif font-normal text-[#2B1E16] tracking-tight leading-[1.08] ${isMini ? 'text-xs sm:text-sm' : 'text-2xl sm:text-3xl'}`}>
                {activeHeadline}
              </h2>
            </div>

            <div className="pb-1 sm:pb-3 space-y-1.5">
              <p className={`font-serif text-[#5C4738] leading-relaxed font-normal ${isMini ? 'text-[7px] line-clamp-4' : 'text-xs sm:text-sm'}`}>
                {activeMessage}
              </p>
              {recipientName && (
                <span className={`block font-serif italic text-[#8A3B24] pt-1 ${isMini ? 'text-[6px]' : 'text-xs'}`}>
                  For {recipientName}
                </span>
              )}
            </div>
          </div>

          {/* Right Vertical Photo Inset */}
          <div className="w-[54%] h-full rounded-2xs overflow-hidden shadow-xs bg-stone-200 border border-[#D8CEBE]">
            {activeImage ? (
              <BlurUpImage
                src={activeImage}
                alt={activeHeadline}
                aspectRatio="h-full w-full"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-[#E3D8C8]" />
            )}
          </div>
        </div>
      );
    }

    // 38. thanksgiving-corner-inset (thanksgiving-amber-cider)
    case 'thanksgiving-corner-inset': {
      const bgColor = activeBg || '#291B13';
      return (
        <div style={{ backgroundColor: bgColor }} className={`relative w-full h-full text-[#FAF3E7] flex flex-col justify-between overflow-hidden select-none ${isMini ? 'p-3' : 'p-6 sm:p-7'} ${className}`}>
          {/* Top-Left Warm Cream Editorial Copy */}
          <div className="relative z-10 space-y-2 max-w-[260px]">
            <h2 className={`font-serif font-normal text-[#FAF3E7] tracking-tight leading-[1.08] ${isMini ? 'text-sm sm:text-base' : 'text-2xl sm:text-4xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-sans text-[#DECBB7] leading-relaxed font-light ${isMini ? 'text-[7px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
            {recipientName && (
              <span className={`block font-serif italic text-amber-200/85 pt-0.5 ${isMini ? 'text-[6px]' : 'text-xs'}`}>
                For {recipientName}
              </span>
            )}
          </div>

          {/* Bottom-Right Cozy Square Photo Inset */}
          <div className="relative z-10 ml-auto w-[64%] aspect-square rounded-2xs overflow-hidden shadow-md bg-[#1B110C] border border-amber-200/15 mt-3">
            {activeImage ? (
              <BlurUpImage
                src={activeImage}
                alt={activeHeadline}
                aspectRatio="h-full w-full"
                placeholderColor="#1B110C"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-[#3B261A]" />
            )}
          </div>
        </div>
      );
    }

    // 39. thanksgiving-botanical-scan (thanksgiving-dried-oak)
    case 'thanksgiving-botanical-scan': {
      const bgColor = activeBg || '#FAF6EE';
      return (
        <div style={{ backgroundColor: bgColor }} className={`relative w-full h-full text-[#2D221A] overflow-hidden select-none flex flex-col justify-between ${isMini ? 'p-3' : 'p-6 sm:p-7'} ${className}`}>
          {/* Upper-Right Botanical Herbarium Scan */}
          <div className="absolute top-3 right-3 sm:top-6 sm:right-6 w-[54%] h-[65%] z-10 pointer-events-none flex items-center justify-center">
            {activeImage ? (
              <img
                src={activeImage}
                alt={activeHeadline}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain mix-blend-multiply"
              />
            ) : null}
          </div>

          <div className="flex-1" />

          {/* Bottom-Left Understated Serif Typography */}
          <div className="relative z-20 space-y-1.5 max-w-[240px] pb-1">
            <h2 className={`font-serif font-normal text-[#2D221A] tracking-tight leading-[1.06] ${isMini ? 'text-sm sm:text-lg' : 'text-2xl sm:text-4xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-serif italic text-[#5F5248] leading-relaxed font-light ${isMini ? 'text-[7px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
            {recipientName && (
              <span className={`block font-serif italic text-[#8A3B24] pt-0.5 ${isMini ? 'text-[6px]' : 'text-xs'}`}>
                For {recipientName}
              </span>
            )}
          </div>
        </div>
      );
    }

    // 40. thanksgiving-negative-letterpress (thanksgiving-hearth-letterpress)
    case 'thanksgiving-negative-letterpress': {
      const bgColor = activeBg || '#8A3B24';
      return (
        <div style={{ backgroundColor: bgColor }} className={`relative w-full h-full text-[#FCF7EF] flex flex-col justify-end overflow-hidden select-none ${isMini ? 'p-4' : 'p-7 sm:p-9'} ${className}`}>
          <div className="relative z-10 space-y-2.5 max-w-sm pb-2">
            <h2 className={`font-serif italic font-normal text-[#FCF7EF] tracking-tight leading-tight ${isMini ? 'text-base sm:text-xl' : 'text-3xl sm:text-5xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-serif text-[#F3DEC9] leading-relaxed font-light ${isMini ? 'text-[7px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
            {recipientName && (
              <span className={`block font-serif italic text-[#FCECD7]/90 pt-1 ${isMini ? 'text-[6px]' : 'text-xs'}`}>
                With gratitude, for {recipientName}
              </span>
            )}
          </div>
        </div>
      );
    }

    // 41. cozy-polaroid-morning (cozy-morning-espresso)
    case 'cozy-polaroid-morning': {
      const bgColor = activeBg || '#F7F3EB';
      return (
        <div style={{ backgroundColor: bgColor }} className={`relative w-full h-full text-[#2A211B] flex flex-col justify-between overflow-hidden select-none ${isMini ? 'p-3' : 'p-6 sm:p-7'} ${className}`}>
          {/* Crisp 4:3 Editorial Photo Inset */}
          <div className="w-full aspect-[4/3] rounded-2xs overflow-hidden border border-[#DFD6C7] shadow-2xs bg-[#E8E0D2]">
            {activeImage ? (
              <BlurUpImage
                src={activeImage}
                alt={activeHeadline}
                aspectRatio="h-full w-full"
                placeholderColor="#E8E0D2"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-[#E8E0D2]" />
            )}
          </div>

          {/* Warm Left-Aligned Morning Note */}
          <div className="text-left space-y-1.5 pt-3 pb-1">
            <h2 className={`font-serif font-normal text-[#2A211B] tracking-tight leading-tight ${isMini ? 'text-xs sm:text-sm' : 'text-xl sm:text-3xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-sans text-[#5C5046] leading-relaxed font-light ${isMini ? 'text-[7px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );
    }

    // 42. cozy-arch-hearth (cozy-candle-rain-window)
    case 'cozy-arch-hearth': {
      const bgColor = activeBg || '#E9E5DB';
      return (
        <div style={{ backgroundColor: bgColor }} className={`relative w-full h-full text-[#232722] flex flex-col items-center justify-between overflow-hidden select-none ${isMini ? 'p-3' : 'p-6 sm:p-7'} ${className}`}>
          {/* Top Architectural Arch Photo */}
          <div className="w-[74%] aspect-[3/4] rounded-t-full rounded-b-sm overflow-hidden shadow-xs border border-stone-400/30 bg-[#D7D2C6]">
            {activeImage ? (
              <BlurUpImage
                src={activeImage}
                alt={activeHeadline}
                aspectRatio="h-full w-full"
                placeholderColor="#D7D2C6"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-[#D7D2C6]" />
            )}
          </div>

          {/* Calm Centered Bottom Copy */}
          <div className="text-center space-y-1.5 pt-3 max-w-xs">
            <h2 className={`font-serif font-normal text-[#232722] tracking-tight leading-tight ${isMini ? 'text-xs sm:text-sm' : 'text-xl sm:text-2xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-sans text-[#4F544C] leading-relaxed font-light ${isMini ? 'text-[7px] line-clamp-2' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );
    }

    // 43. cozy-editorial-recipe (cozy-bakery-birthday)
    case 'cozy-editorial-recipe': {
      const bgColor = activeBg || '#FAF4E8';
      return (
        <div style={{ backgroundColor: bgColor }} className={`relative w-full h-full text-[#2B2018] flex flex-col justify-between overflow-hidden select-none ${isMini ? 'p-3' : 'p-6 sm:p-7'} ${className}`}>
          <div className="pt-1">
            <h2 className={`font-serif italic font-normal text-[#2B2018] tracking-tight leading-none ${isMini ? 'text-sm sm:text-base' : 'text-2xl sm:text-4xl'}`}>
              {activeHeadline}
            </h2>
          </div>

          <div className="w-full aspect-[4/3] rounded-2xs overflow-hidden border border-[#E5DAC8] shadow-2xs my-2 bg-[#ECE2D0]">
            {activeImage ? (
              <BlurUpImage
                src={activeImage}
                alt={activeHeadline}
                aspectRatio="h-full w-full"
                placeholderColor="#ECE2D0"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-[#ECE2D0]" />
            )}
          </div>

          <p className={`font-sans text-[#524438] leading-relaxed font-light pb-1 ${isMini ? 'text-[7px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
            {activeMessage}
          </p>
        </div>
      );
    }

    // 44. cozy-warm-split (cozy-vinyl-evening)
    case 'cozy-warm-split': {
      const bgColor = activeBg || '#231A16';
      return (
        <div style={{ backgroundColor: bgColor }} className={`relative w-full h-full text-[#FAF3E7] flex overflow-hidden select-none ${isMini ? 'p-3' : 'p-5 sm:p-7'} ${className}`}>
          {/* Left Vertical Film Strip */}
          <div className="w-[52%] h-full rounded-2xs overflow-hidden shadow-md bg-[#16100D] border border-amber-200/15">
            {activeImage ? (
              <BlurUpImage
                src={activeImage}
                alt={activeHeadline}
                aspectRatio="h-full w-full"
                placeholderColor="#16100D"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-[#16100D]" />
            )}
          </div>

          {/* Right Cocoa-Walnut Editorial Column */}
          <div className="w-[48%] h-full flex flex-col justify-center pl-3 sm:pl-4 space-y-2.5 z-10">
            <h2 className={`font-serif font-normal text-[#FAF3E7] tracking-tight leading-[1.08] ${isMini ? 'text-xs sm:text-sm' : 'text-2xl sm:text-3xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-sans text-[#D8C7B6] leading-relaxed font-light ${isMini ? 'text-[7px] line-clamp-4' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );
    }

    // =========================================================================
    // BATCH 6: UNIQUE RICH-COLOR EDITORIAL COLLECTION
    // =========================================================================

    // 45. cobalt-duotone-frame (cobalt-editorial-gratitude)
    case 'cobalt-duotone-frame': {
      const bgColor = activeBg || '#1B3B82';
      return (
        <div style={{ backgroundColor: bgColor }} className={`relative w-full h-full text-[#FAF6EC] flex flex-col justify-between overflow-hidden select-none ${isMini ? 'p-3' : 'p-6 sm:p-7'} ${className}`}>
          {/* Top-Right Framed Editorial Photo */}
          <div className="ml-auto w-[62%] aspect-[3/4] rounded-2xs overflow-hidden shadow-md border border-[#FAF6EC]/35 bg-[#132A5E]">
            {activeImage ? (
              <BlurUpImage
                src={activeImage}
                alt={activeHeadline}
                aspectRatio="h-full w-full"
                placeholderColor="#132A5E"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-[#132A5E]" />
            )}
          </div>

          {/* Bottom-Left Cream Ink Typography */}
          <div className="text-left space-y-1.5 pt-3 max-w-[270px]">
            <h2 className={`font-serif font-normal text-[#FAF6EC] tracking-tight leading-[1.06] ${isMini ? 'text-sm sm:text-base' : 'text-2xl sm:text-4xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-sans text-[#DCE4F7] leading-relaxed font-light ${isMini ? 'text-[7px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );
    }

    // 46. pistachio-matcha-card (pistachio-botanical-birthday)
    case 'pistachio-matcha-card': {
      const bgColor = activeBg || '#DCE4CE';
      return (
        <div style={{ backgroundColor: bgColor }} className={`relative w-full h-full text-[#1F3022] flex flex-col justify-between overflow-hidden select-none ${className}`}>
          {/* Top Generous Typography Header */}
          <div className={`space-y-2 ${isMini ? 'p-3' : 'p-6 sm:p-7'}`}>
            <h2 className={`font-serif font-normal text-[#1F3022] tracking-tight leading-[1.02] ${isMini ? 'text-sm sm:text-lg' : 'text-3xl sm:text-5xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-sans text-[#394D3C] leading-relaxed font-light max-w-xs ${isMini ? 'text-[7px] line-clamp-2' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>

          {/* Full-Bleed Bottom Editorial Photo */}
          <div className="w-full h-[52%] overflow-hidden bg-[#C7D2B6] border-t border-[#1F3022]/15">
            {activeImage ? (
              <BlurUpImage
                src={activeImage}
                alt={activeHeadline}
                aspectRatio="h-full w-full"
                placeholderColor="#C7D2B6"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-[#C7D2B6]" />
            )}
          </div>
        </div>
      );
    }

    // 47. plum-double-border (plum-velvet-anniversary, Zero Photo)
    case 'plum-double-border': {
      const bgColor = activeBg || '#3A1D2E';
      return (
        <div style={{ backgroundColor: bgColor }} className={`relative w-full h-full text-[#F9E6EA] flex flex-col items-center justify-center overflow-hidden select-none ${isMini ? 'p-3' : 'p-6 sm:p-8'} ${className}`}>
          {/* Fine Double-Hairline Inner Frame */}
          <div className="w-full h-full border border-[#F9E6EA]/30 p-1.5 flex items-center justify-center">
            <div className={`w-full h-full border border-[#F9E6EA]/50 flex flex-col items-center justify-center text-center ${isMini ? 'p-2.5 space-y-2' : 'p-6 sm:p-8 space-y-4'}`}>
              <h2 className={`font-serif italic font-normal text-[#F9E6EA] tracking-tight leading-tight ${isMini ? 'text-base sm:text-xl' : 'text-3xl sm:text-5xl'}`}>
                {activeHeadline}
              </h2>
              <p className={`font-sans text-[#E7C5CE] leading-relaxed font-light max-w-xs ${isMini ? 'text-[7px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
                {activeMessage}
              </p>
            </div>
          </div>
        </div>
      );
    }

    // 48. sienna-scallop-arch (terracotta-arch-congrats)
    case 'sienna-scallop-arch': {
      const bgColor = activeBg || '#FAF4EB';
      return (
        <div style={{ backgroundColor: bgColor }} className={`relative w-full h-full text-[#2B1B15] flex flex-col justify-between overflow-hidden select-none ${className}`}>
          {/* Top Terracotta Color Block Housing Centered Arch Photo */}
          <div className={`w-full h-[60%] bg-[#B85335] flex items-end justify-center overflow-hidden ${isMini ? 'pt-3 px-4' : 'pt-6 px-8'}`}>
            <div className="w-[74%] h-full rounded-t-full overflow-hidden border-t-2 border-x-2 border-[#FAF4EB]/80 shadow-md bg-[#8E3C24]">
              {activeImage ? (
                <BlurUpImage
                  src={activeImage}
                  alt={activeHeadline}
                  aspectRatio="h-full w-full"
                  placeholderColor="#8E3C24"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-[#8E3C24]" />
              )}
            </div>
          </div>

          {/* Warm Cream Bottom Typography */}
          <div className={`h-[40%] flex flex-col items-center justify-center text-center ${isMini ? 'p-2.5 space-y-1' : 'p-5 sm:p-6 space-y-2'}`}>
            <h2 className={`font-serif font-normal text-[#2B1B15] tracking-tight leading-tight ${isMini ? 'text-xs sm:text-sm' : 'text-2xl sm:text-3xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-sans text-[#5B4036] leading-relaxed font-light max-w-xs ${isMini ? 'text-[7px] line-clamp-2' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );
    }

    // 49. periwinkle-diagonal-note (cornflower-sun-goodluck, Zero Photo)
    case 'periwinkle-diagonal-note': {
      const bgColor = activeBg || '#D9E2F2';
      return (
        <div style={{ backgroundColor: bgColor }} className={`relative w-full h-full text-[#172542] flex flex-col justify-between overflow-hidden select-none ${isMini ? 'p-3.5' : 'p-7 sm:p-9'} ${className}`}>
          {/* Minimalist Thin-Stroke Geometric Sunburst Accent Top-Right */}
          <div className="flex justify-end">
            <svg
              width={isMini ? 24 : 40}
              height={isMini ? 24 : 40}
              viewBox="0 0 40 40"
              fill="none"
              stroke="#172542"
              strokeWidth="1.25"
              className="opacity-70"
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

          <div className="space-y-3 my-auto pb-2">
            <h2 className={`font-serif font-normal text-[#172542] tracking-tight leading-[1.04] ${isMini ? 'text-base sm:text-xl' : 'text-3xl sm:text-5xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-sans text-[#304369] leading-relaxed font-light max-w-xs ${isMini ? 'text-[7px] line-clamp-3' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>
        </div>
      );
    }

    // 50. ochre-split-harvest (butter-ochre-thanksgiving)
    case 'ochre-split-harvest': {
      const bgColor = activeBg || '#FBF8F1';
      return (
        <div style={{ backgroundColor: bgColor }} className={`relative w-full h-full text-[#2B2012] flex overflow-hidden select-none ${className}`}>
          {/* Left Honey-Ochre Vertical Color Field */}
          <div className={`w-[48%] h-full bg-[#D69A3A] flex flex-col justify-between ${isMini ? 'p-2.5' : 'p-5 sm:p-6'}`}>
            <h2 className={`font-serif font-normal text-[#1F160A] tracking-tight leading-[1.06] ${isMini ? 'text-xs sm:text-sm' : 'text-2xl sm:text-3xl'}`}>
              {activeHeadline}
            </h2>
            <p className={`font-sans text-[#2B2012] leading-relaxed font-normal ${isMini ? 'text-[7px] line-clamp-4' : 'text-xs sm:text-sm'}`}>
              {activeMessage}
            </p>
          </div>

          {/* Right Vertical Sourdough Harvest Film Photo */}
          <div className="w-[52%] h-full overflow-hidden bg-[#E5DAC8]">
            {activeImage ? (
              <BlurUpImage
                src={activeImage}
                alt={activeHeadline}
                aspectRatio="h-full w-full"
                placeholderColor="#E5DAC8"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-[#E5DAC8]" />
            )}
          </div>
        </div>
      );
    }

    default:
      return null;
  }
};
