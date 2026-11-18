import React from 'react';

interface WishLogoProps {
  size?: number;
  className?: string;
  alt?: string;
  priority?: boolean;
}

export const WishLogo: React.FC<WishLogoProps> = ({
  size = 40,
  className = '',
  alt = 'PreciousWishes Logo',
  priority = false,
}) => {
  // Trimmed logo aspect ratio is ~1.48:1 (~3:2, 208x140)
  const height = Math.round((size * 140) / 208);

  return (
    <picture className={`inline-block shrink-0 ${className}`} style={{ width: size, height }}>
      <source srcSet="/logo.webp" type="image/webp" />
      <img
        src="/logo.png"
        alt={alt}
        width={size}
        height={height}
        style={{ width: size, height, aspectRatio: '208 / 140' }}
        className="inline-block shrink-0 object-contain transition-transform duration-300 hover:scale-105 select-none w-full h-full"
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </picture>
  );
};

export default WishLogo;
