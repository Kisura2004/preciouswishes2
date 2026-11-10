import React from 'react';
import { useSiteConfig } from '../context/SiteConfigContext';

interface WishLogoProps {
  size?: number;
  className?: string;
}

export const WishLogo: React.FC<WishLogoProps> = ({
  size = 40,
  className = '',
}) => {
  const { siteConfig } = useSiteConfig();
  const customLogo = siteConfig?.branding?.logoSvg;

  // Calculate responsive height based on 4:3 aspect ratio (120x90)
  const height = Math.round((size * 3) / 4);

  // If admin has set a custom SVG string or image URL/Data URL
  if (customLogo && customLogo.trim().length > 0) {
    if (customLogo.trim().startsWith('<svg')) {
      return (
        <div
          style={{ width: size, height }}
          className={`inline-block shrink-0 transition-transform duration-300 hover:scale-105 flex items-center justify-center ${className}`}
          dangerouslySetInnerHTML={{ __html: customLogo }}
        />
      );
    } else {
      return (
        <img
          src={customLogo}
          alt="Site Logo"
          style={{ width: size, height, objectFit: 'contain' }}
          className={`inline-block shrink-0 transition-transform duration-300 hover:scale-105 ${className}`}
        />
      );
    }
  }

  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 120 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block shrink-0 transition-transform duration-300 hover:scale-105 ${className}`}
    >
      <defs>
        {/* Envelope Body Gradient */}
        <linearGradient id="envBodyGrad" x1="0" y1="0" x2="120" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#242730" />
          <stop offset="50%" stopColor="#15171d" />
          <stop offset="100%" stopColor="#0c0d11" />
        </linearGradient>

        {/* Top Flap Gradient (Crisp luxury stationery paper) */}
        <linearGradient id="envTopFlapGrad" x1="60" y1="3" x2="60" y2="47" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2c303c" />
          <stop offset="40%" stopColor="#20232c" />
          <stop offset="100%" stopColor="#14151b" />
        </linearGradient>

        {/* Side Flap Left Gradient */}
        <linearGradient id="envLeftFlapGrad" x1="3" y1="45" x2="60" y2="45" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#101116" />
          <stop offset="100%" stopColor="#171920" />
        </linearGradient>

        {/* Side Flap Right Gradient */}
        <linearGradient id="envRightFlapGrad" x1="117" y1="45" x2="60" y2="45" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#121318" />
          <stop offset="100%" stopColor="#191b23" />
        </linearGradient>

        {/* Bottom Flap Gradient */}
        <linearGradient id="envBottomFlapGrad" x1="60" y1="87" x2="60" y2="45" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e202a" />
          <stop offset="70%" stopColor="#161820" />
          <stop offset="100%" stopColor="#111217" />
        </linearGradient>

        {/* Flap Gold Foil Trim Accent */}
        <linearGradient id="envFoilTrimGrad" x1="15" y1="12" x2="105" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#a16207" stopOpacity="0.2" />
          <stop offset="25%" stopColor="#eab308" stopOpacity="0.75" />
          <stop offset="50%" stopColor="#fef08a" stopOpacity="0.95" />
          <stop offset="75%" stopColor="#eab308" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#a16207" stopOpacity="0.2" />
        </linearGradient>

        {/* Flap Shadow under Top V-Flap */}
        <linearGradient id="envVFlapShadow" x1="60" y1="40" x2="60" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </linearGradient>

        {/* Outer Metallic Gold Gradient for Seal Rim */}
        <linearGradient id="logoGoldRim" x1="20%" y1="10%" x2="80%" y2="90%">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="15%" stopColor="#fef08a" />
          <stop offset="35%" stopColor="#facc15" />
          <stop offset="55%" stopColor="#ca8a04" />
          <stop offset="75%" stopColor="#92400e" />
          <stop offset="90%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>

        {/* Inner Wax Bevel Shadow */}
        <linearGradient id="logoBevelShadow" x1="30%" y1="20%" x2="70%" y2="80%">
          <stop offset="0%" stopColor="#3d1a04" />
          <stop offset="50%" stopColor="#5a2707" />
          <stop offset="100%" stopColor="#240e02" />
        </linearGradient>

        {/* 3D Raised Heart Face Gradient */}
        <radialGradient id="logoGoldFace" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#fffde7" />
          <stop offset="18%" stopColor="#fef08a" />
          <stop offset="42%" stopColor="#eab308" />
          <stop offset="72%" stopColor="#b45309" />
          <stop offset="92%" stopColor="#78350f" />
          <stop offset="100%" stopColor="#451a03" />
        </radialGradient>

        {/* Specular Gloss Arc Highlight */}
        <linearGradient id="logoGloss" x1="15%" y1="0%" x2="45%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#fffbeb" stopOpacity="0.55" />
          <stop offset="85%" stopColor="#fde047" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#ca8a04" stopOpacity="0" />
        </linearGradient>

        {/* Seal Drop Shadow Filter */}
        <filter id="logoSealShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="0" stdDeviation="2.5" floodColor="#f59e0b" floodOpacity="0.25" />
          <feDropShadow dx="0" dy="3.5" stdDeviation="3.2" floodColor="#000000" floodOpacity="0.7" />
          <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="#000000" floodOpacity="0.45" />
        </filter>

        {/* Sparkle Filter */}
        <filter id="logoSparkle" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="0.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Envelope Outer Base Frame */}
      <rect
        x="3"
        y="3"
        width="114"
        height="84"
        rx="6"
        fill="url(#envBodyGrad)"
        stroke="#2e313b"
        strokeWidth="1.2"
      />

      {/* Left Flap */}
      <path
        d="M 3 3 L 60 46 L 3 87 Z"
        fill="url(#envLeftFlapGrad)"
        stroke="#1b1c24"
        strokeWidth="0.75"
      />

      {/* Right Flap */}
      <path
        d="M 117 3 L 60 46 L 117 87 Z"
        fill="url(#envRightFlapGrad)"
        stroke="#1b1c24"
        strokeWidth="0.75"
      />

      {/* Bottom Flap */}
      <path
        d="M 3 87 L 60 46 L 117 87 Z"
        fill="url(#envBottomFlapGrad)"
        stroke="#2b2d38"
        strokeWidth="0.75"
      />

      {/* Realistic Soft Shadow cast beneath Top V-Flap */}
      <path
        d="M 3 3 L 60 49 L 117 3 L 60 55 Z"
        fill="url(#envVFlapShadow)"
      />

      {/* Top V-Flap */}
      <path
        d="M 3 3 L 60 46 L 117 3 Z"
        fill="url(#envTopFlapGrad)"
        stroke="#3b3e4c"
        strokeWidth="0.8"
      />

      {/* Elegant Gold Foil Edge on Top V-Flap */}
      <path
        d="M 3 3 L 60 46 L 117 3"
        fill="none"
        stroke="url(#envFoilTrimGrad)"
        strokeWidth="0.9"
        strokeLinecap="round"
      />

      {/* Subtle Outer Bevel Inset Highlight Line */}
      <rect
        x="3"
        y="3"
        width="114"
        height="84"
        rx="6"
        fill="none"
        stroke="#474a58"
        strokeWidth="0.6"
        opacity="0.4"
      />

      {/* CENTRAL EMBOSSED 3D GOLDEN HEART WAX SEAL */}
      <g transform="translate(60, 44) scale(0.152) translate(-256, -260)" filter="url(#logoSealShadow)">
        {/* 1. Outer Wax Seal Rim (Stepped Beveled Border) */}
        <path
          d="M 256 404
             C 152 322, 102 264, 102 206
             C 102 152, 138 116, 192 116
             C 224 116, 245 132, 256 150
             C 267 132, 288 116, 320 116
             C 374 116, 410 152, 410 206
             C 410 264, 360 322, 256 404 Z"
          fill="url(#logoGoldRim)"
          stroke="#3d1a04"
          strokeWidth="4"
        />

        {/* 2. Recessed Shadow Groove */}
        <path
          d="M 256 388
             C 162 310, 118 256, 118 206
             C 118 160, 148 128, 194 128
             C 222 128, 243 142, 256 158
             C 269 142, 290 128, 318 128
             C 364 128, 394 160, 394 206
             C 394 256, 350 310, 256 388 Z"
          fill="url(#logoBevelShadow)"
          opacity="0.85"
        />

        {/* 3. Raised 3D Inner Heart Face */}
        <path
          d="M 256 376
             C 168 300, 128 250, 128 206
             C 128 166, 154 136, 196 136
             C 222 136, 242 148, 256 163
             C 270 148, 290 136, 316 136
             C 358 136, 384 166, 384 206
             C 384 250, 344 300, 256 376 Z"
          fill="url(#logoGoldFace)"
          stroke="#78350f"
          strokeWidth="2"
        />

        {/* 4. Top-Left Crest Specular Gloss Highlight Arc */}
        <path
          d="M 256 163
             C 244 148, 224 138, 196 138
             C 158 138, 134 164, 134 204
             C 134 228, 146 256, 172 292
             C 156 256, 148 230, 148 206
             C 148 174, 166 150, 196 150
             C 220 150, 238 160, 256 176 Z"
          fill="url(#logoGloss)"
        />

        {/* 5. Secondary Soft Ambient Rim Catch-light */}
        <path
          d="M 256 163
             C 268 148, 288 138, 316 138
             C 350 138, 372 160, 376 196
             C 370 168, 348 150, 316 150
             C 292 150, 274 160, 256 176 Z"
          fill="#ffffff"
          opacity="0.32"
        />

        {/* 6. Bottom V-Tip Specular Bounce Rim */}
        <path
          d="M 256 376
             C 268 366, 286 348, 304 326
             C 290 344, 272 360, 256 370
             C 240 360, 222 344, 208 326
             C 226 348, 244 366, 256 376 Z"
          fill="#fef08a"
          opacity="0.45"
        />

        {/* 7. Regal Celebratory Micro-Star Sparkle */}
        <g transform="translate(198, 148)" filter="url(#logoSparkle)">
          <path d="M 0 -15 Q 0 0 -15 0 Q 0 0 0 15 Q 0 0 15 0 Q 0 0 0 -15 Z" fill="#ffffff" />
          <circle cx="0" cy="0" r="3.5" fill="#fef08a" />
        </g>
      </g>
    </svg>
  );
};

export default WishLogo;
