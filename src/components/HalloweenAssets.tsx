import React from 'react';

// High-quality SVG Illustrated Halloween Assets (Replaces raw emojis)

export function FlyingBatSvg({ size = 24, className = '', color = '#18181b' }: { size?: number; className?: string; color?: string }) {
  return (
    <svg
      width={size}
      height={size * 0.65}
      viewBox="0 0 64 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M32 17C29 14 26 8 23 8C20 8 18 11 16 11C13 11 10 7 6 9C2 11 0 16 0 19C0 25 7 28 12 25C15 28 20 27 24 24C26 27 29 27 32 23C35 27 38 27 40 24C44 27 49 28 52 25C57 28 64 25 64 19C64 16 62 11 58 9C54 7 51 11 48 11C46 11 44 8 41 8C38 8 35 14 32 17Z"
        fill={color}
      />
      {/* Bat ears and head */}
      <path d="M29 14L30 10L32 12L34 10L35 14C34 16 30 16 29 14Z" fill={color} />
      {/* Eyes */}
      <circle cx="30.5" cy="13.5" r="0.8" fill="#fbbf24" />
      <circle cx="33.5" cy="13.5" r="0.8" fill="#fbbf24" />
    </svg>
  );
}

export function JackOLanternSvg({ size = 48, className = '', glow = true }: { size?: number; className?: string; glow?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={glow ? { filter: 'drop-shadow(0 0 12px rgba(249, 115, 22, 0.65))' } : undefined}
    >
      <defs>
        <radialGradient id="pumpkinBody" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="70%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#c2410c" />
        </radialGradient>
        <radialGradient id="pumpkinGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="60%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#ea580c" />
        </radialGradient>
        <linearGradient id="pumpkinStem" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#84cc16" />
          <stop offset="100%" stopColor="#3f6212" />
        </linearGradient>
      </defs>

      {/* Stem */}
      <path
        d="M48 24C48 14 55 9 60 7C61 10 59 15 55 20C53 23 51 25 48 24Z"
        fill="url(#pumpkinStem)"
      />

      {/* Outer Pumpkin Lobes */}
      <ellipse cx="28" cy="58" rx="22" ry="30" fill="#9a3412" opacity="0.6" />
      <ellipse cx="72" cy="58" rx="22" ry="30" fill="#9a3412" opacity="0.6" />

      {/* Main Ribbed Pumpkin Segments */}
      <ellipse cx="33" cy="58" rx="22" ry="31" fill="url(#pumpkinBody)" />
      <ellipse cx="67" cy="58" rx="22" ry="31" fill="url(#pumpkinBody)" />
      <ellipse cx="42" cy="59" rx="18" ry="33" fill="url(#pumpkinBody)" />
      <ellipse cx="58" cy="59" rx="18" ry="33" fill="url(#pumpkinBody)" />
      <ellipse cx="50" cy="60" rx="16" ry="34" fill="url(#pumpkinBody)" />

      {/* Carved Glowing Eyes */}
      <polygon points="36,44 46,47 38,53" fill="url(#pumpkinGlow)" />
      <polygon points="64,44 54,47 62,53" fill="url(#pumpkinGlow)" />

      {/* Carved Glowing Triangular Nose */}
      <polygon points="50,54 46,60 54,60" fill="url(#pumpkinGlow)" />

      {/* Jagged Jack-O-Lantern Mouth */}
      <path
        d="M28 66C32 72 40 78 50 78C60 78 68 72 72 66C68 68 64 66 62 69C60 66 58 66 56 70C54 66 52 66 50 69C48 66 46 66 44 70C42 66 40 66 38 69C36 66 32 68 28 66Z"
        fill="url(#pumpkinGlow)"
      />
    </svg>
  );
}

export function FloatingGhostSvg({ size = 42, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size * 1.15}
      viewBox="0 0 64 74"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ filter: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.45))' }}
    >
      <defs>
        <linearGradient id="ghostShading" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="70%" stopColor="#f4f4f5" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#e4e4e7" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      {/* Ghost Flowing Body */}
      <path
        d="M32 4C18 4 10 16 10 28C10 40 6 52 6 62C6 66 10 68 14 65C18 62 22 66 26 64C30 62 34 66 38 64C42 62 46 66 50 64C54 66 58 64 58 60C58 52 54 40 54 28C54 16 46 4 32 4Z"
        fill="url(#ghostShading)"
      />

      {/* Floating Ghost Arms */}
      <path
        d="M10 32C4 32 2 37 4 41C7 43 11 39 12 36"
        fill="#ffffff"
        opacity="0.9"
      />
      <path
        d="M54 32C60 32 62 37 60 41C57 43 53 39 52 36"
        fill="#ffffff"
        opacity="0.9"
      />

      {/* Ghostly Hollow Dark Eyes */}
      <ellipse cx="26" cy="25" rx="3.5" ry="5" fill="#18181b" />
      <ellipse cx="38" cy="25" rx="3.5" ry="5" fill="#18181b" />
      
      {/* Eye catchlights */}
      <circle cx="27" cy="23.5" r="1.2" fill="#ffffff" />
      <circle cx="39" cy="23.5" r="1.2" fill="#ffffff" />

      {/* O-shaped Spooky Mouth */}
      <ellipse cx="32" cy="36" rx="2.8" ry="4" fill="#27272a" />

      {/* Cute Ghost Blush */}
      <ellipse cx="20" cy="30" rx="3" ry="1.5" fill="#fda4af" opacity="0.4" />
      <ellipse cx="44" cy="30" rx="3" ry="1.5" fill="#fda4af" opacity="0.4" />
    </svg>
  );
}

export function WitchHatSvg({ size = 32, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ filter: 'drop-shadow(0 0 8px rgba(147, 51, 234, 0.4))' }}
    >
      <defs>
        <linearGradient id="hatGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b0764" />
          <stop offset="50%" stopColor="#1e1b4b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {/* Brim */}
      <ellipse cx="32" cy="52" rx="30" ry="8" fill="#18181b" />
      <ellipse cx="32" cy="51" rx="28" ry="6" fill="#27272a" />

      {/* Pointed Cone with gentle curve */}
      <path
        d="M16 48C18 36 26 20 40 8C43 6 45 8 43 11C40 16 36 25 44 38C48 44 48 48 48 48Z"
        fill="url(#hatGradient)"
      />

      {/* Hat Ribbon / Band */}
      <path
        d="M17 46C22 44 42 44 47 46L48 50C42 48 22 48 16 50Z"
        fill="#ea580c"
      />

      {/* Golden Buckle */}
      <rect x="29" y="44" width="7" height="6" rx="1.5" fill="#fbbf24" stroke="#d97706" strokeWidth="1" />
      <rect x="31" y="45.5" width="3" height="3" fill="#18181b" />
    </svg>
  );
}

export function SpiderWebSvg({ size = 36, className = '', color = '#e4e4e7' }: { size?: number; className?: string; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke={color}
      strokeWidth="1.5"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      opacity="0.75"
    >
      {/* Corner Radiating Lines */}
      <line x1="0" y1="0" x2="48" y2="48" />
      <line x1="0" y1="0" x2="48" y2="24" />
      <line x1="0" y1="0" x2="24" y2="48" />
      <line x1="0" y1="0" x2="48" y2="0" />
      <line x1="0" y1="0" x2="0" y2="48" />

      {/* Arcs */}
      <path d="M0 16 Q 16 16 16 0" />
      <path d="M0 30 Q 30 30 30 0" />
      <path d="M0 44 Q 44 44 44 0" />

      {/* Small dangling spider */}
      <line x1="32" y1="32" x2="32" y2="42" strokeWidth="1" />
      <circle cx="32" cy="44" r="2.5" fill={color} stroke="none" />
      <path d="M30 43 Q 28 41 27 44" strokeWidth="1" />
      <path d="M34 43 Q 36 41 37 44" strokeWidth="1" />
    </svg>
  );
}

export function FullMoonSilhouetteSvg({ size = 56, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ filter: 'drop-shadow(0 0 14px rgba(254, 240, 138, 0.7))' }}
    >
      <defs>
        <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#fde047" />
        </radialGradient>
      </defs>

      {/* Radiant Full Moon */}
      <circle cx="32" cy="32" r="28" fill="url(#moonGlow)" />
      
      {/* Subtle Moon Craters */}
      <circle cx="22" cy="26" r="4.5" fill="#facc15" opacity="0.35" />
      <circle cx="38" cy="20" r="3" fill="#facc15" opacity="0.3" />
      <circle cx="42" cy="36" r="5" fill="#facc15" opacity="0.3" />
      <circle cx="28" cy="44" r="3.5" fill="#facc15" opacity="0.3" />

      {/* Silhouetted Flying Bat in front of moon */}
      <path
        d="M32 28C30 26 28 22 25 22C23 22 21 24 19 24C17 24 14 21 11 23C8 25 6 29 8 32C11 31 15 29 18 31C20 30 23 30 25 32C28 30 30 30 32 28Z"
        fill="#18181b"
      />
    </svg>
  );
}
