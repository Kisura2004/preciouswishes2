import React from 'react';

interface WishLogoProps {
  size?: number;
  className?: string;
  alt?: string;
}

export const WishLogo: React.FC<WishLogoProps> = ({
  size = 40,
  className = '',
  alt = 'PreciousWishes Logo',
}) => {
  // Trimmed logo aspect ratio is ~1.48:1 (~3:2, 575x388)
  const height = Math.round((size * 388) / 575);

  return (
    <img
      src="/logo.png"
      alt={alt}
      width={size}
      height={height}
      style={{ width: size, height: 'auto', maxHeight: size }}
      className={`inline-block shrink-0 object-contain transition-transform duration-300 hover:scale-105 select-none ${className}`}
      loading="eager"
      decoding="async"
    />
  );
};

export default WishLogo;
