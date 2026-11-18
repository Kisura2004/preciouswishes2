import React, { useState, useEffect, useRef } from 'react';

export interface BlurUpImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  aspectRatio?: string; // e.g. "aspect-[4/3]", "aspect-[3/4]", "h-32 w-full", etc.
  placeholderColor?: string; // Warm neutral default
  priority?: boolean; // Set true for above-the-fold hero cards (eager + fetchpriority=high)
  isHeroBanner?: boolean; // Set true only for full-bleed hero banners requiring w=1200
  objectFit?: 'cover' | 'contain' | 'fill';
  width?: number | string;
  height?: number | string;
  onLoad?: () => void;
  onError?: () => void;
  crossOrigin?: 'anonymous' | 'use-credentials' | '';
}

/**
 * BlurUpImage
 * High-performance, Core Web Vitals (CLS/LCP) optimized image with:
 * - Immediate layout reservation preventing Cumulative Layout Shift
 * - Warm stationery paper grain shimmer placeholder
 * - Progressive blur-up transition on load (blur-md scale-105 -> blur-0 scale-100)
 * - Native lazy loading and asynchronous decoding
 * - Graceful warm paper fallback on network error
 */
function getOptimizedUnsplashUrl(url: string, width: number, quality = 70, format = 'webp'): string {
  if (!url || !url.includes('images.unsplash.com')) return url;
  const baseUrl = url.split('?')[0];
  return `${baseUrl}?auto=format&fit=crop&w=${width}&q=${quality}&fm=${format}`;
}

export const BlurUpImage: React.FC<BlurUpImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  aspectRatio = 'aspect-[4/3]',
  placeholderColor = '#f5f0e8',
  priority = false,
  isHeroBanner = false,
  objectFit = 'cover',
  width = 400,
  height = 300,
  onLoad,
  onError,
  crossOrigin
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Responsive Unsplash WebP and size optimization:
  // Desktop grid cards render at 329x329 to 495x329, so capped at w=600&q=75&fm=webp
  // Mobile devices use w=480&q=70&fm=webp
  // Only full-bleed hero banners with isHeroBanner=true request up to w=1200
  const isUnsplash = typeof src === 'string' && src.includes('images.unsplash.com');
  const responsiveSrcSet = isUnsplash
    ? isHeroBanner
      ? `${getOptimizedUnsplashUrl(src, 480, 70, 'webp')} 480w, ${getOptimizedUnsplashUrl(src, 800, 75, 'webp')} 800w, ${getOptimizedUnsplashUrl(src, 1200, 80, 'webp')} 1200w`
      : `${getOptimizedUnsplashUrl(src, 480, 70, 'webp')} 480w, ${getOptimizedUnsplashUrl(src, 600, 75, 'webp')} 600w`
    : undefined;

  const responsiveSizes = isUnsplash
    ? isHeroBanner
      ? '(max-width: 640px) 480px, (max-width: 1024px) 800px, 1200px'
      : '(max-width: 640px) 480px, 600px'
    : undefined;

  const resolvedSrc = isUnsplash
    ? getOptimizedUnsplashUrl(src, isHeroBanner ? 1200 : 600, isHeroBanner ? 80 : 75, 'webp')
    : src;

  // Responsive Unsplash WebP and size optimization:
  // Desktop grid cards render at 329x329 to 495x329, so capped at w=600&q=75&fm=webp
  // Mobile devices use w=480&q=70&fm=webp
  // Only full-bleed hero banners with isHeroBanner=true request up to w=1200
  const isUnsplash = typeof src === 'string' && src.includes('images.unsplash.com');
  const responsiveSrcSet = isUnsplash
    ? isHeroBanner
      ? `${getOptimizedUnsplashUrl(src, 480, 70, 'webp')} 480w, ${getOptimizedUnsplashUrl(src, 800, 75, 'webp')} 800w, ${getOptimizedUnsplashUrl(src, 1200, 80, 'webp')} 1200w`
      : `${getOptimizedUnsplashUrl(src, 480, 70, 'webp')} 480w, ${getOptimizedUnsplashUrl(src, 600, 75, 'webp')} 600w`
    : undefined;

  const responsiveSizes = isUnsplash
    ? isHeroBanner
      ? '(max-width: 640px) 480px, (max-width: 1024px) 800px, 1200px'
      : '(max-width: 640px) 480px, 600px'
    : undefined;

  const resolvedSrc = isUnsplash
    ? getOptimizedUnsplashUrl(src, isHeroBanner ? 1200 : 600, isHeroBanner ? 80 : 75, 'webp')
    : src;

  // Synchronize loading state when src changes and detect instant cache hits
  useEffect(() => {
    setHasError(false);

    // If browser already has image fully cached/decoded in memory, mark as loaded immediately
    if (imgRef.current?.complete && imgRef.current?.naturalWidth > 0) {
      setIsLoaded(true);
      onLoad?.();
    } else {
      setIsLoaded(false);
    }
  }, [src]);

  const fitClass = 
    objectFit === 'contain' ? 'object-contain' :
    objectFit === 'fill' ? 'object-fill' : 
    'object-cover';

  return (
    <div
      className={`relative overflow-hidden select-none ${aspectRatio} ${containerClassName}`}
      style={{ backgroundColor: placeholderColor }}
    >
      {/* 1. Warm Paper Shimmer / Skeleton Placeholder (visible while loading) */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 z-0 flex items-center justify-center bg-gradient-to-br from-stone-100 via-amber-50/50 to-stone-200/80 animate-pulse">
          {/* Subtle warm paper texture lines */}
          <svg className="w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="blurup-pattern" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 0 10 L 20 10 M 10 0 L 10 20" fill="none" stroke="#b45309" strokeWidth="0.5" strokeOpacity="0.3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#blurup-pattern)" />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-shimmer" />
        </div>
      )}

      {/* 2. Graceful Error Fallback */}
      {hasError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center bg-stone-100/90 border border-stone-200">
          <svg className="w-6 h-6 text-stone-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-[10px] text-stone-500 font-mono">Stationery preview</span>
        </div>
      ) : (
        /* 3. High-Res Image with Blur-Up Crossfade and Responsive WebP */
        <img
          ref={imgRef}
          src={resolvedSrc}
          srcSet={responsiveSrcSet}
          sizes={responsiveSizes}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          crossOrigin={crossOrigin}
          referrerPolicy="no-referrer"
          onLoad={() => {
            setIsLoaded(true);
            onLoad?.();
          }}
          onError={() => {
            setHasError(true);
            onError?.();
          }}
          className={`w-full h-full ${fitClass} transition-opacity duration-300 ease-out ${
            isLoaded 
              ? 'opacity-100' 
              : 'opacity-90'
          } ${className}`}
        />
      )}
    </div>
  );
};

export default BlurUpImage;
