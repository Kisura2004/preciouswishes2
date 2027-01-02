import React, { useEffect, useRef, useState } from 'react';
import { CardDesign } from '../types';
import { FONTS_LIST, ALL_TEMPLATES_INCLUDING_LEGACY } from '../data/templatesCatalog';
import { BlurUpImage } from './BlurUpImage';
import EmojiImage from './EmojiImage';
import { Eye } from 'lucide-react';
import { buildTextStyle, getTextElementWidths } from '../utils/cardTextHelpers';
import { CardLayoutDecoration } from './CardLayoutDecoration';

export interface CardTemplatePreviewProps {
  title?: string;
  templateId?: string;
  headline?: string;
  message?: string;
  image?: string;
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
  fullResolution?: boolean;
}

const PORTRAIT_BASE_WIDTH = 500;
const PORTRAIT_BASE_HEIGHT = 700;

function getFontFamilyClass(fontId: string): string {
  const font = FONTS_LIST.find((f) => f.id === fontId);
  return font ? font.styleName : 'font-sans';
}

function resolvePreviewAssetUrl(url: string | undefined, fullResolution: boolean): string | undefined {
  if (!url || fullResolution) return url;
  return url.replace(
    /^(\/templates\/)(batch-\d+\/.+?)\.(webp|png|jpe?g)$/i,
    '$1thumbs/$2.webp'
  );
}

/**
 * CardTemplatePreview
 * Renders the exact canonical 500x700 (5:7 Portrait) card canvas scaled uniformly
 * to its container width so grid thumbnails, preview modals, the studio canvas,
 * and shared 3D cards match pixel-for-pixel with zero distortion or top clipping.
 */
export const CardTemplatePreview: React.FC<CardTemplatePreviewProps> = ({
  title = '',
  templateId,
  headline,
  message,
  image,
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
  fullResolution = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number>(0.56);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Read ResizeObserver contentRect so Chromium never triggers synchronous forced reflows on mount
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver((entries) => {
        const entry = entries[0];
        const w = entry?.contentRect.width || 0;
        if (w > 0) {
          const nextScale = w / PORTRAIT_BASE_WIDTH;
          setScale((prev) => (Math.abs(prev - nextScale) > 0.002 ? nextScale : prev));
        }
      });
      ro.observe(el);
      return () => ro.disconnect();
    }

    const rafId = window.requestAnimationFrame(() => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / PORTRAIT_BASE_WIDTH);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const matchedTemplate = ALL_TEMPLATES_INCLUDING_LEGACY.find(
    (t) => (templateId && t.id === templateId) || (title && t.title === title) || t.design === design
  );

  const resolvedDesign = design || matchedTemplate?.design;
  const activeBgImage = resolvePreviewAssetUrl(resolvedDesign?.backgroundImage || backgroundImage, fullResolution);
  const activeBgColor = resolvedDesign?.backgroundColor || backgroundColor;
  const activeBgGradient = resolvedDesign?.backgroundGradient || backgroundGradient;
  const elements = resolvedDesign?.elements || [];

  // Canonical 5:7 portrait ratio matching CardWorkspace & shared 3D cards
  const containerAspect = aspectRatio || 'aspect-[5/7]';

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      className={`relative w-full ${containerAspect} rounded-2xl overflow-hidden cursor-pointer group shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-200/90 select-none bg-stone-100 text-left ${className}`}
    >
      {onlyBackground ? (
        <>
          {activeBgImage ? (
            <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.03] overflow-hidden z-0">
              <BlurUpImage
                src={activeBgImage}
                alt={title ? `${title} Greeting Card Template Design` : 'PreciousWishes Greeting Card Template Preview'}
                width={380}
                height={532}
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
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-white/10 pointer-events-none opacity-20 z-1" />
        </>
      ) : (
        /* Unclipped, undistorted 500x700 Portrait stage matching shared & studio view 1:1 */
        <div
          style={{
            width: `${PORTRAIT_BASE_WIDTH}px`,
            height: `${PORTRAIT_BASE_HEIGHT}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            background: activeBgGradient || activeBgColor || '#FFFFFF',
          }}
          className="absolute top-0 left-0 overflow-hidden pointer-events-none"
        >
          {/* Background Image Layer (lazy <img> unless tiled so below-the-fold cards defer network loads) */}
          {activeBgImage && (
            resolvedDesign?.backgroundImageFit === 'tile' ? (
              <div
                className="pointer-events-none absolute inset-0 z-0"
                style={{
                  backgroundImage: `url('${activeBgImage}')`,
                  backgroundSize: 'auto',
                  backgroundRepeat: 'repeat',
                  backgroundPosition: 'center',
                  opacity: (resolvedDesign?.backgroundImageOpacity ?? 100) / 100,
                  filter: `blur(${resolvedDesign?.backgroundImageBlur || 0}px) brightness(${resolvedDesign?.backgroundImageBrightness ?? 100}%) contrast(${resolvedDesign?.backgroundImageContrast ?? 100}%)`,
                }}
              />
            ) : (
              <img
                src={activeBgImage}
                srcSet={
                  !fullResolution && /\/(christmas-hero-trees|nordic-evergreen)\.webp$/i.test(activeBgImage)
                    ? `${activeBgImage.replace(/\.webp$/i, '-520w.webp')} 520w, ${activeBgImage} 900w`
                    : undefined
                }
                sizes={
                  !fullResolution && /\/(christmas-hero-trees|nordic-evergreen)\.webp$/i.test(activeBgImage)
                    ? '(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 24vw'
                    : undefined
                }
                alt={title ? `${title} greeting card template background` : 'Greeting card background artwork'}
                width={PORTRAIT_BASE_WIDTH}
                height={PORTRAIT_BASE_HEIGHT}
                loading={priority ? 'eager' : 'lazy'}
                decoding="async"
                fetchPriority={priority ? 'high' : 'low'}
                className="pointer-events-none absolute inset-0 w-full h-full z-0"
                style={{
                  objectFit: resolvedDesign?.backgroundImageFit === 'contain' ? 'contain' : 'cover',
                  objectPosition: 'center',
                  opacity: (resolvedDesign?.backgroundImageOpacity ?? 100) / 100,
                  filter: `blur(${resolvedDesign?.backgroundImageBlur || 0}px) brightness(${resolvedDesign?.backgroundImageBrightness ?? 100}%) contrast(${resolvedDesign?.backgroundImageContrast ?? 100}%)`,
                }}
              />
            )
          )}

          {/* Pattern Overlays */}
          {resolvedDesign?.backgroundPattern === 'dots' && (
            <div className="pointer-events-none absolute inset-0 pattern-dots opacity-40 z-0" />
          )}
          {resolvedDesign?.backgroundPattern === 'dots-white' && (
            <div className="pointer-events-none absolute inset-0 pattern-dots-white opacity-40 z-0" />
          )}
          {resolvedDesign?.backgroundPattern === 'grid' && (
            <div className="pointer-events-none absolute inset-0 pattern-grid opacity-50 z-0" />
          )}
          {resolvedDesign?.backgroundPattern === 'grid-white' && (
            <div className="pointer-events-none absolute inset-0 pattern-grid-white opacity-50 z-0" />
          )}
          {resolvedDesign?.backgroundPattern === 'stripes' && (
            <div className="pointer-events-none absolute inset-0 pattern-stripes opacity-40 z-0" />
          )}
          {resolvedDesign?.backgroundPattern === 'stripes-white' && (
            <div className="pointer-events-none absolute inset-0 pattern-stripes-white opacity-40 z-0" />
          )}
          {resolvedDesign?.backgroundPattern === 'crosshatch' && (
            <div className="pointer-events-none absolute inset-0 pattern-crosshatch opacity-40 z-0" />
          )}
          {resolvedDesign?.backgroundPattern === 'mesh' && (
            <div className="pointer-events-none absolute inset-0 pattern-mesh opacity-70 z-0" />
          )}

          {/* Custom Border (if configured) */}
          {resolvedDesign?.borderStyle && resolvedDesign.borderStyle !== 'none' && (
            <div
              className="pointer-events-none absolute z-10"
              style={{
                inset: `${resolvedDesign.borderMargin ?? 12}px`,
                border: `${resolvedDesign.borderWidth ?? 2}px ${resolvedDesign.borderStyle} ${resolvedDesign.borderColor ?? '#d97706'}`,
                borderRadius: `${resolvedDesign.borderRadius ?? 8}px`,
              }}
            />
          )}

          {/* Structural Stationery Layout Framing */}
          <CardLayoutDecoration
            layoutVariant={resolvedDesign?.layoutVariant}
            tone={resolvedDesign?.tone}
            isMini={!fullPreview}
          />

          {/* Elements rendered at exact 500x700 Studio & Shared Coordinates */}
          {elements.length > 0 ? (
            elements.map((el) => {
              const fontClass = el.type === 'text' ? getFontFamilyClass(el.fontFamily || 'font-sans') : '';
              const widthStyles = getTextElementWidths(el, 'portrait', false);

              return (
                <div
                  key={el.id}
                  style={{
                    position: 'absolute',
                    left: `${el.x}%`,
                    top: `${el.y}%`,
                    zIndex: el.zIndex || 1,
                    transform: `translate(-50%, -50%) rotate(${el.rotation || 0}deg)`,
                    ...(el.type === 'text' ? { maxWidth: '94%', width: el.width && el.width > 0 ? `${el.width}px` : 'max-content' } : {}),
                  }}
                  className="p-2 select-none"
                >
                  {el.type === 'text' ? (
                    <p
                      style={{
                        ...buildTextStyle(el),
                        width: el.width && el.width > 0 ? '100%' : 'auto',
                        maxWidth: el.width && el.width > 0 ? '100%' : (widthStyles.maxWidth.endsWith('%') ? '100%' : widthStyles.maxWidth),
                        whiteSpace: 'pre-wrap',
                        wordBreak: 'normal',
                        overflowWrap: 'normal',
                        ...(el.fontSize && el.fontSize >= 38 && (el.text || '').length <= 22 ? { fontSize: `${Math.min(el.fontSize, 46)}px` } : {}),
                      }}
                      className={`${fontClass} leading-relaxed ${el.bold ? 'font-bold' : ''} ${el.italic ? 'italic' : ''}`}
                    >
                      {el.text || ''}
                    </p>
                  ) : el.type === 'sticker' ? (
                    <div
                      style={{
                        width: `${el.width || el.fontSize || 40}px`,
                        height: `${el.height || el.fontSize || 40}px`,
                      }}
                      className="flex items-center justify-center select-none"
                    >
                      <EmojiImage
                        emoji={el.src}
                        className="max-w-full max-h-full object-contain pointer-events-none select-none"
                      />
                    </div>
                  ) : el.type === 'image' ? (
                    <div
                      style={{
                        width: `${el.width || 120}px`,
                        height: `${el.height || 100}px`,
                        borderRadius: `${el.borderRadius || 0}px`,
                      }}
                      className="overflow-hidden border border-stone-200/40 shadow-sm"
                    >
                      <BlurUpImage
                        src={resolvePreviewAssetUrl(el.src, fullResolution) || ''}
                        alt={title ? `${title} Greeting Card Image` : 'Card element'}
                        aspectRatio="h-full w-full"
                        priority={priority}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : null}
                </div>
              );
            })
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-10 text-center space-y-5 z-10">
              {(image || matchedTemplate?.image) && (
                <div className="w-[340px] h-[250px] rounded-xl overflow-hidden shadow-md border border-stone-200/60">
                  <BlurUpImage
                    src={resolvePreviewAssetUrl(image || matchedTemplate?.image, fullResolution) || ''}
                    alt={title || 'Card preview'}
                    aspectRatio="h-full w-full"
                    priority={priority}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <h3 className="font-serif text-4xl font-bold text-stone-900 leading-tight max-w-[390px]">
                {headline || matchedTemplate?.headline || title}
              </h3>
              {(message || matchedTemplate?.defaultMessage) && (
                <p className="font-sans text-lg text-stone-700 leading-relaxed max-w-[380px]">
                  {message || matchedTemplate?.defaultMessage}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Optional explicit title overlay (when specifically requested) */}
      {showTitleOverlay && title && (
        <div className="absolute bottom-2.5 inset-x-2.5 z-20 pointer-events-none">
          <div className="bg-stone-900/80 backdrop-blur-sm text-white px-2.5 py-1 rounded-xl text-[10px] font-medium tracking-tight text-center truncate shadow-xs">
            {title}
          </div>
        </div>
      )}

      {/* Hover Action Overlay */}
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
