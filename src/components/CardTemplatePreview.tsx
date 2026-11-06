import React from 'react';
import { CardDesign } from '../types';
import { FONTS_LIST, RATIO_PROFILES } from '../constants';
import { BlurUpImage } from './BlurUpImage';
import EmojiImage from './EmojiImage';
import { Sparkles, ArrowRight } from 'lucide-react';

export interface CardTemplatePreviewProps {
  title?: string;
  design?: CardDesign;
  backgroundImage?: string;
  backgroundColor?: string;
  backgroundGradient?: string;
  priority?: boolean;
  className?: string;
  aspectRatio?: string;
  onClick?: () => void;
  showHoverOverlay?: boolean;
  showTitleOverlay?: boolean;
}

function getFontFamilyClass(fontId: string): string {
  const font = FONTS_LIST.find((f) => f.id === fontId);
  return font ? font.styleName : 'font-sans';
}

/**
 * CardTemplatePreview
 * Renders an authentic, high-fidelity miniature greeting card preview.
 * Fully showcases the actual card contents: typography, heartfelt messages, 
 * decorative borders, photos, stickers, and layout—ensuring visitors can clearly
 * read and preview what is inside each card template.
 */
export const CardTemplatePreview: React.FC<CardTemplatePreviewProps> = ({
  title = '',
  design,
  backgroundImage,
  backgroundColor = '#fffdfa',
  backgroundGradient,
  priority = false,
  className = '',
  aspectRatio,
  onClick,
  showHoverOverlay = true,
  showTitleOverlay = false,
}) => {
  // Resolve design properties
  const activeBgImage = design?.backgroundImage || backgroundImage;
  const activeBgColor = design?.backgroundColor || backgroundColor;
  const activeBgGradient = design?.backgroundGradient || backgroundGradient;
  const elements = design?.elements || [];

  // Determine proportion
  const ratioKey = (design?.aspectRatio || 'portrait') as 'portrait' | 'landscape' | 'square';
  const defaultAspectClass =
    ratioKey === 'portrait'
      ? 'aspect-[4/5]'
      : ratioKey === 'square'
      ? 'aspect-square'
      : 'aspect-[4/3]';

  const containerAspect = aspectRatio || defaultAspectClass;

  return (
    <div
      onClick={onClick}
      className={`relative w-full ${containerAspect} rounded-2xl overflow-hidden cursor-pointer group shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-200/90 select-none bg-stone-100 flex flex-col justify-center items-center text-left ${className}`}
    >
      {/* 1. Card Background Artwork / Paper Tone */}
      {activeBgImage ? (
        <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03] overflow-hidden z-0">
          <BlurUpImage
            src={activeBgImage}
            alt={title || 'Template artwork preview'}
            aspectRatio="h-full w-full"
            priority={priority}
            placeholderColor={activeBgColor || '#f5f0e8'}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03] z-0"
          style={{
            background: activeBgGradient || activeBgColor || '#fffdfa',
          }}
        />
      )}

      {/* 2. Tactile Paper Lighting & Vignette for physical stationery warmth */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/20 pointer-events-none opacity-60 group-hover:opacity-40 transition-opacity z-1" />

      {/* 3. Decorative Border (if configured in template design) */}
      {design?.borderStyle && design.borderStyle !== 'none' && (
        <div
          className="absolute inset-1 pointer-events-none z-10"
          style={{
            border: `${Math.max(1, (design.borderWidth ?? 2) * 0.5)}px ${design.borderStyle} ${design.borderColor ?? '#d97706'}`,
            borderRadius: `${Math.max(2, (design.borderRadius ?? 8) * 0.5)}px`,
          }}
        />
      )}

      {/* 4. Visible Card Contents: Typography, Messages, Stickers & Photos */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden p-3.5 z-10 flex flex-col justify-center">
        {elements.length > 0 ? (
          elements.map((el) => {
            const fontClass = el.type === 'text' ? getFontFamilyClass(el.fontFamily || 'font-sans') : '';
            // Proportional font scaling for miniature card legibility
            const scaledFontSize = el.fontSize ? Math.max(9, Math.round(el.fontSize * 0.44)) : 11;

            return (
              <div
                key={el.id}
                style={{
                  position: 'absolute',
                  left: `${el.x}%`,
                  top: `${el.y}%`,
                  transform: `translate(-50%, -50%) rotate(${el.rotation || 0}deg)`,
                  zIndex: el.zIndex || 1,
                  maxWidth: '88%',
                }}
              >
                {el.type === 'text' ? (
                  <p
                    style={{
                      fontSize: `${scaledFontSize}px`,
                      color: el.color || '#1c1917',
                      textAlign: el.align || 'center',
                      textShadow: el.textGlowColor
                        ? `0 0 ${Math.max(3, Math.round((el.textGlowRadius || 8) * 0.5))}px ${el.textGlowColor}`
                        : el.textShadowColor
                        ? `0 1px 3px ${el.textShadowColor}`
                        : '0 1px 2px rgba(0,0,0,0.3)',
                      lineHeight: '1.25',
                    }}
                    className={`${fontClass} ${el.bold ? 'font-bold' : ''} ${el.italic ? 'italic' : ''} whitespace-pre-wrap line-clamp-3 select-none`}
                  >
                    {el.text || ''}
                  </p>
                ) : el.type === 'image' ? (
                  <div
                    style={{
                      width: `${Math.max(38, Math.round((el.width || 120) * 0.4))}px`,
                      height: `${Math.max(32, Math.round((el.height || 100) * 0.4))}px`,
                      borderRadius: `${Math.max(3, Math.round((el.borderRadius ?? 8) * 0.4))}px`,
                    }}
                    className="overflow-hidden border border-white/80 shadow-xs"
                  >
                    <BlurUpImage
                      src={el.src}
                      alt="Card element"
                      aspectRatio="h-full w-full"
                      priority={priority}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : el.type === 'sticker' ? (
                  <div
                    style={{
                      width: `${Math.max(20, Math.round((el.width || el.fontSize || 40) * 0.6))}px`,
                      height: `${Math.max(20, Math.round((el.height || el.fontSize || 40) * 0.6))}px`,
                    }}
                    className="flex items-center justify-center filter drop-shadow-xs"
                  >
                    <EmojiImage emoji={el.src || '✨'} className="max-w-full max-h-full object-contain" />
                  </div>
                ) : null}
              </div>
            );
          })
        ) : (
          /* Fallback if template has no elements: subtle title presentation */
          <div className="flex flex-col items-center justify-center text-center p-3">
            <h4 className="text-xs font-serif font-bold text-stone-900 px-3 py-1.5 rounded-xl bg-white/90 backdrop-blur-xs border border-stone-200/80 shadow-xs line-clamp-2">
              {title}
            </h4>
          </div>
        )}
      </div>

      {/* 5. Optional explicit title overlay (when specifically requested) */}
      {showTitleOverlay && title && (
        <div className="absolute bottom-2.5 inset-x-2.5 z-20 pointer-events-none">
          <div className="bg-stone-900/80 backdrop-blur-sm text-white px-2.5 py-1 rounded-xl text-[10px] font-medium tracking-tight text-center truncate shadow-xs">
            {title}
          </div>
        </div>
      )}

      {/* 6. Subtle Hover Action Overlay */}
      {showHoverOverlay && (
        <div className="absolute inset-0 bg-stone-950/35 backdrop-blur-[1.5px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-30 flex flex-col items-center justify-center p-3 gap-1.5 pointer-events-none">
          <span className="px-3.5 py-1.5 rounded-full bg-white text-stone-950 text-xs font-bold shadow-md flex items-center gap-1.5 transform translate-y-1 group-hover:translate-y-0 transition-transform">
            <span>Customize Card</span>
            <ArrowRight size={12} className="text-amber-600" />
          </span>
          <span className="text-[10px] text-amber-100 font-mono tracking-wide flex items-center gap-1">
            <Sparkles size={10} className="text-amber-300" />
            <span>Interactive 3D unboxing</span>
          </span>
        </div>
      )}
    </div>
  );
};

export default CardTemplatePreview;
