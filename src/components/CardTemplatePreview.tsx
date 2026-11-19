import React from 'react';
import { CardDesign } from '../types';
import { FONTS_LIST } from '../constants';
import { BlurUpImage } from './BlurUpImage';
import EmojiImage from './EmojiImage';
import { ArrowRight, Eye } from 'lucide-react';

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
  fullPreview?: boolean;
  onlyBackground?: boolean;
}

function getFontFamilyClass(fontId: string): string {
  const font = FONTS_LIST.find((f) => f.id === fontId);
  return font ? font.styleName : 'font-sans';
}

/**
 * CardTemplatePreview
 * Renders an authentic greeting card preview.
 * - In grid/loading mode (fullPreview = false): Displays a clean, elegant card cover
 *   with artwork, border, and cover badge, preventing miniature text clutter or
 *   scrolling glitches during initial load.
 * - In full preview mode (fullPreview = true): Renders the complete, high-fidelity
 *   interior card with typography, quotes, stickers, and graphics in their exact positions.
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
  fullPreview = true,
  onlyBackground = false,
}) => {
  // Resolve design properties
  const activeBgImage = design?.backgroundImage || backgroundImage;
  const activeBgColor = design?.backgroundColor || backgroundColor;
  const activeBgGradient = design?.backgroundGradient || backgroundGradient;
  const elements = design?.elements || [];

  // Standard uniform aspect ratio (4:5 portrait) across all card templates and previews
  const containerAspect = aspectRatio || 'aspect-[4/5]';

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
            alt={title ? `${title} Greeting Card Template Design` : 'PreciousWishes Greeting Card Template Preview'}
            width={400}
            height={500}
            aspectRatio="h-full w-full"
            priority={priority}
            placeholderColor={activeBgColor || '#f5f0e8'}
            className="w-full h-full object-cover"
          />
          {/* Contrast-enhancing color-matching overlay: blends the template's background color with the artwork to ensure text readability */}
          {!onlyBackground && (
            <div 
              className="absolute inset-0 bg-black/45 pointer-events-none" 
              style={{ 
                backgroundColor: activeBgColor ? `${activeBgColor}aa` : 'rgba(0,0,0,0.5)',
                mixBlendMode: 'multiply'
              }}
            />
          )}
        </div>
      ) : (
        <div
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03] z-0"
          style={{
            background: activeBgGradient || activeBgColor || '#fffdfa',
          }}
        />
      )}

      {/* 2. Paper Lighting & Contrast Vignette to guarantee text legibility */}
      {!onlyBackground ? (
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/70 pointer-events-none z-1" />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none z-1" />
      )}

      {/* 3. Decorative Border (if configured in template design) */}
      {design?.borderStyle && design.borderStyle !== 'none' && (
        <div
          className="absolute inset-1 pointer-events-none z-10"
          style={{
            border: `${Math.max(1, (design.borderWidth ?? 2) * (fullPreview ? 0.75 : 0.5))}px ${design.borderStyle} ${design.borderColor ?? '#d97706'}`,
            borderRadius: `${Math.max(2, (design.borderRadius ?? 8) * (fullPreview ? 0.75 : 0.5))}px`,
          }}
        />
      )}

      {/* 4. Card Content: Full authentic greeting card design preview */}
      {!onlyBackground && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden p-3 sm:p-4 z-10 flex flex-col justify-center">
          {elements.length > 0 ? (
            elements.map((el) => {
              const fontClass = el.type === 'text' ? getFontFamilyClass(el.fontFamily || 'font-sans') : '';
              // Scaled font size: crisp, readable text that fits cards perfectly
              const scaledFontSize = el.fontSize ? Math.max(9, Math.round(el.fontSize * 0.72)) : 13;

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
                        color: el.color || '#ffffff',
                        textAlign: el.align || 'center',
                        textShadow: el.textGlowColor
                          ? `0 0 ${Math.max(6, Math.round((el.textGlowRadius || 10) * 0.8))}px ${el.textGlowColor}, 0 2px 6px rgba(0,0,0,0.9)`
                          : el.textShadowColor
                          ? `0 2px 6px ${el.textShadowColor}, 0 1px 3px rgba(0,0,0,0.9)`
                          : '0 2px 8px rgba(0,0,0,0.95), 0 1px 3px rgba(0,0,0,0.95), 0 0 12px rgba(0,0,0,0.7)',
                        lineHeight: '1.35',
                      }}
                      className={`${fontClass} ${el.bold ? 'font-bold' : ''} ${el.italic ? 'italic' : ''} whitespace-pre-wrap select-none`}
                    >
                      {el.text || ''}
                    </p>
                  ) : el.type === 'image' ? (
                    <div
                      style={{
                        width: `${Math.max(45, Math.round((el.width || 120) * 0.72))}px`,
                        height: `${Math.max(35, Math.round((el.height || 100) * 0.72))}px`,
                        borderRadius: `${Math.max(4, Math.round((el.borderRadius ?? 8) * 0.72))}px`,
                      }}
                      className="overflow-hidden border border-white/80 shadow-sm"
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
                        width: `${Math.max(26, Math.round((el.width || el.fontSize || 40) * 0.8))}px`,
                        height: `${Math.max(26, Math.round((el.height || el.fontSize || 40) * 0.8))}px`,
                      }}
                      className="flex items-center justify-center filter drop-shadow-sm"
                    >
                      <EmojiImage emoji={el.src || ''} className="max-w-full max-h-full object-contain" />
                    </div>
                  ) : null}
                </div>
              );
            })
          ) : (
            <div className="flex flex-col items-center justify-center text-center p-4">
              <h4 className="text-base font-serif font-bold text-stone-900 px-4 py-2 rounded-2xl bg-white/90 backdrop-blur-xs border border-stone-200/80 shadow-md">
                {title}
              </h4>
            </div>
          )}
        </div>
      )}

      {/* 5. Optional explicit title overlay (when specifically requested) */}
      {showTitleOverlay && title && (
        <div className="absolute bottom-2.5 inset-x-2.5 z-20 pointer-events-none">
          <div className="bg-stone-900/80 backdrop-blur-sm text-white px-2.5 py-1 rounded-xl text-[10px] font-medium tracking-tight text-center truncate shadow-xs">
            {title}
          </div>
        </div>
      )}

      {/* 6. Hover Action Overlay */}
      {showHoverOverlay && (
        <div className="absolute inset-0 bg-stone-950/35 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-30 flex flex-col items-center justify-center p-3 pointer-events-none">
          <span className="px-3.5 py-2 rounded-xl bg-white/95 text-stone-950 text-xs font-bold shadow-md flex items-center gap-1.5 transform translate-y-1 group-hover:translate-y-0 transition-transform">
            <Eye size={13} className="text-amber-600" />
            <span>Click to Preview</span>
          </span>
        </div>
      )}
    </div>
  );
};

export default CardTemplatePreview;
