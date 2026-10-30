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

export function CuteBlackCatSvg({ size = 48, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ filter: 'drop-shadow(0 0 10px rgba(249, 115, 22, 0.45))' }}
    >
      {/* Ears */}
      <polygon points="16,8 24,24 12,22" fill="#18181b" />
      <polygon points="48,8 52,22 40,24" fill="#18181b" />
      <polygon points="18,12 23,22 15,21" fill="#f472b6" opacity="0.6" />
      <polygon points="46,12 49,21 41,22" fill="#f472b6" opacity="0.6" />

      {/* Head */}
      <ellipse cx="32" cy="30" rx="18" ry="15" fill="#18181b" />

      {/* Big Cute Glowing Amber Eyes */}
      <ellipse cx="25" cy="28" rx="4.5" ry="5.5" fill="#f59e0b" />
      <ellipse cx="39" cy="28" rx="4.5" ry="5.5" fill="#f59e0b" />
      <ellipse cx="25" cy="28" rx="2" ry="4.5" fill="#09090b" />
      <ellipse cx="39" cy="28" rx="2" ry="4.5" fill="#09090b" />
      <circle cx="26" cy="26" r="1.5" fill="#ffffff" />
      <circle cx="40" cy="26" r="1.5" fill="#ffffff" />

      {/* Cute Nose and Whiskers */}
      <polygon points="32,34 30.5,32 33.5,32" fill="#fda4af" />
      <line x1="16" y1="33" x2="6" y2="31" stroke="#a1a1aa" strokeWidth="0.8" />
      <line x1="16" y1="35" x2="7" y2="36" stroke="#a1a1aa" strokeWidth="0.8" />
      <line x1="48" y1="33" x2="58" y2="31" stroke="#a1a1aa" strokeWidth="0.8" />
      <line x1="48" y1="35" x2="57" y2="36" stroke="#a1a1aa" strokeWidth="0.8" />

      {/* Body & Paws */}
      <ellipse cx="32" cy="48" rx="14" ry="12" fill="#18181b" />
      <ellipse cx="27" cy="56" rx="4" ry="3" fill="#27272a" />
      <ellipse cx="37" cy="56" rx="4" ry="3" fill="#27272a" />
    </svg>
  );
}

export function SmilingSkeletonSvg({ size = 48, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ filter: 'drop-shadow(0 0 10px rgba(254, 240, 138, 0.45))' }}
    >
      {/* Cranium */}
      <ellipse cx="32" cy="24" rx="14" ry="13" fill="#f4f4f5" />
      <rect x="25" y="32" width="14" height="8" rx="3" fill="#f4f4f5" />

      {/* Large Dark Eye Sockets */}
      <ellipse cx="27" cy="24" rx="3.5" ry="4" fill="#18181b" />
      <ellipse cx="37" cy="24" rx="3.5" ry="4" fill="#18181b" />

      {/* Inverted Heart Nose */}
      <polygon points="32,29 30.5,32 33.5,32" fill="#18181b" />

      {/* Smiling Teeth */}
      <line x1="27" y1="36" x2="37" y2="36" stroke="#18181b" strokeWidth="1" />
      <line x1="29" y1="33" x2="29" y2="38" stroke="#18181b" strokeWidth="1" />
      <line x1="32" y1="33" x2="32" y2="38" stroke="#18181b" strokeWidth="1" />
      <line x1="35" y1="33" x2="35" y2="38" stroke="#18181b" strokeWidth="1" />

      {/* Spine & Ribs */}
      <line x1="32" y1="41" x2="32" y2="56" stroke="#f4f4f5" strokeWidth="3" />
      <path d="M24 45 Q 32 43 40 45" stroke="#f4f4f5" strokeWidth="2.2" fill="none" />
      <path d="M25 49 Q 32 47 39 49" stroke="#f4f4f5" strokeWidth="2.2" fill="none" />
      <path d="M26 53 Q 32 51 38 53" stroke="#f4f4f5" strokeWidth="2.2" fill="none" />
    </svg>
  );
}

export function GothicHauntedManorSvg({ size = 56, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ filter: 'drop-shadow(0 0 12px rgba(168, 85, 247, 0.45))' }}
    >
      {/* Harvest Moon Backdrop */}
      <circle cx="44" cy="20" r="14" fill="#fde047" opacity="0.85" />
      
      {/* Flying Bat near Moon */}
      <path d="M46 14 C44 13 42 15 40 14 C42 16 44 16 46 14 Z" fill="#18181b" />

      {/* Gothic Manor Base and Spires */}
      <polygon points="12,58 52,58 50,38 14,38" fill="#18181b" />
      
      {/* Central Gothic Tower */}
      <rect x="26" y="24" width="12" height="24" fill="#18181b" />
      <polygon points="24,24 32,8 40,24" fill="#09090b" />
      <line x1="32" y1="8" x2="32" y2="3" stroke="#18181b" strokeWidth="1.2" />

      {/* Left Turret */}
      <rect x="14" y="32" width="8" height="16" fill="#18181b" />
      <polygon points="12,32 18,18 24,32" fill="#09090b" />

      {/* Right Turret */}
      <rect x="42" y="32" width="8" height="16" fill="#18181b" />
      <polygon points="40,32 46,18 52,32" fill="#09090b" />

      {/* Glowing Eerie Amber Windows */}
      <path d="M30 28 A 2 2 0 0 1 34 28 L 34 32 L 30 32 Z" fill="#f59e0b" />
      <path d="M16 36 A 1.5 1.5 0 0 1 19 36 L 19 40 L 16 40 Z" fill="#f59e0b" />
      <path d="M45 36 A 1.5 1.5 0 0 1 48 36 L 48 40 L 45 40 Z" fill="#f59e0b" />
      <path d="M29 46 A 3 3 0 0 1 35 46 L 35 58 L 29 58 Z" fill="#ea580c" />
    </svg>
  );
}

/**
 * Animated Bat with Wing Flapping Physics & Hover Swoop
 */
export function AnimatedBatSvg({
  size = 28,
  color = '#1c1917',
  glowColor = '#f97316',
  className = '',
  onClick
}: {
  size?: number;
  color?: string;
  glowColor?: string;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`inline-block cursor-pointer select-none transition-transform duration-200 hover:scale-125 ${className}`}
      title="Click to hear bat flutter!"
      style={{
        filter: `drop-shadow(0 0 6px ${glowColor}66)`
      }}
    >
      <svg
        width={size}
        height={size * 0.65}
        viewBox="0 0 64 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="animate-batFlap"
      >
        <path
          d="M32 17C29 14 26 8 23 8C20 8 18 11 16 11C13 11 10 7 6 9C2 11 0 16 0 19C0 25 7 28 12 25C15 28 20 27 24 24C26 27 29 27 32 23C35 27 38 27 40 24C44 27 49 28 52 25C57 28 64 25 64 19C64 16 62 11 58 9C54 7 51 11 48 11C46 11 44 8 41 8C38 8 35 14 32 17Z"
          fill={color}
        />
        <path d="M29 14L30 10L32 12L34 10L35 14C34 16 30 16 29 14Z" fill={color} />
        <circle cx="30.5" cy="13.5" r="1.1" fill="#facc15" />
        <circle cx="33.5" cy="13.5" r="1.1" fill="#facc15" />
      </svg>
    </div>
  );
}

/**
 * Animated Cobweb in Card Corner with Glistening Silk & Swaying Spider
 */
export function IntricateCornerCobweb({
  position = 'top-left',
  size = 76,
  color = '#e2e8f0',
  spiderColor = '#0f172a',
  className = ''
}: {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  size?: number;
  color?: string;
  spiderColor?: string;
  className?: string;
}) {
  const getTransform = () => {
    switch (position) {
      case 'top-right': return 'scaleX(-1)';
      case 'bottom-left': return 'scaleY(-1)';
      case 'bottom-right': return 'scale(-1, -1)';
      default: return 'none';
    }
  };

  return (
    <div
      className={`pointer-events-none select-none z-10 ${className}`}
      style={{
        transform: getTransform(),
        filter: 'drop-shadow(0 0 4px rgba(255,255,255,0.25))'
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      >
        {/* Radial Foundation Anchor Threads */}
        <line x1="0" y1="0" x2="100" y2="0" strokeWidth="1.5" opacity="0.8" />
        <line x1="0" y1="0" x2="0" y2="100" strokeWidth="1.5" opacity="0.8" />
        <line x1="0" y1="0" x2="95" y2="35" opacity="0.6" />
        <line x1="0" y1="0" x2="85" y2="85" opacity="0.75" />
        <line x1="0" y1="0" x2="35" y2="95" opacity="0.6" />
        <line x1="0" y1="0" x2="60" y2="95" opacity="0.5" />
        <line x1="0" y1="0" x2="95" y2="60" opacity="0.5" />

        {/* Concentric Catenary Arcs */}
        <path d="M0 20 Q 15 18 20 0" opacity="0.8" />
        <path d="M0 40 Q 30 36 40 0" opacity="0.75" />
        <path d="M0 60 Q 48 54 60 0" opacity="0.75" />
        <path d="M0 80 Q 65 72 80 0" opacity="0.7" />
        <path d="M0 98 Q 80 88 98 0" opacity="0.65" />

        {/* Intermediate delicate web strand bridges */}
        <path d="M12 12 Q 24 24 12 36" opacity="0.5" strokeDasharray="1 2" />
        <path d="M26 26 Q 48 48 26 70" opacity="0.4" strokeDasharray="1 2" />

        {/* Glistening Dew Drops */}
        <circle cx="20" cy="18" r="1.5" fill="#f8fafc" stroke="none" opacity="0.9" />
        <circle cx="45" cy="42" r="1.8" fill="#f8fafc" stroke="none" opacity="0.9" />
        <circle cx="70" cy="24" r="1.5" fill="#f8fafc" stroke="none" opacity="0.9" />

        {/* Dangling Animated Spider on Thread */}
        <g className="animate-spiderSwing origin-top">
          <line x1="65" y1="45" x2="65" y2="68" stroke="#cbd5e1" strokeWidth="0.8" />
          <circle cx="65" cy="72" r="4.5" fill={spiderColor} stroke="none" />
          <circle cx="65" cy="67" r="3" fill={spiderColor} stroke="none" />
          {/* Glowing Red Spider Eyes */}
          <circle cx="63.8" cy="66.5" r="0.7" fill="#ef4444" stroke="none" />
          <circle cx="66.2" cy="66.5" r="0.7" fill="#ef4444" stroke="none" />
          {/* Spidery Legs */}
          <path d="M62 70 Q 56 66 57 74" stroke={spiderColor} strokeWidth="1" fill="none" />
          <path d="M68 70 Q 74 66 73 74" stroke={spiderColor} strokeWidth="1" fill="none" />
          <path d="M62 72 Q 55 72 58 78" stroke={spiderColor} strokeWidth="1" fill="none" />
          <path d="M68 72 Q 75 72 72 78" stroke={spiderColor} strokeWidth="1" fill="none" />
        </g>
      </svg>
    </div>
  );
}

/**
 * High-Standard Jack-O'-Lantern with Realistic Flame Candlelight Flicker
 */
export function FlickeringJackOLanternSvg({
  size = 54,
  carvingStyle = 'classic_grin',
  glow = true,
  className = '',
  onClick
}: {
  size?: number;
  carvingStyle?: 'classic_grin' | 'vampire_fangs' | 'playful_smile' | 'witchy_stars' | 'cat_face';
  glow?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`inline-block cursor-pointer select-none transition-transform duration-300 hover:scale-110 ${className}`}
      title="Click to hear candle ember shimmer!"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={glow ? { filter: 'drop-shadow(0 0 16px rgba(249, 115, 22, 0.75))' } : undefined}
      >
        <defs>
          <radialGradient id={`pumpBody_${size}`} cx="48%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="65%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#9a3412" />
          </radialGradient>
          <radialGradient id={`pumpFlame_${size}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="45%" stopColor="#fbbf24" />
            <stop offset="85%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#ea580c" />
          </radialGradient>
        </defs>

        {/* Stem with Leaf Curve */}
        <path
          d="M49 22C49 12 56 6 62 4C63 8 61 14 56 19C54 22 52 24 49 22Z"
          fill="#3f6212"
        />
        <path d="M51 14 C55 10 58 11 60 7" stroke="#84cc16" strokeWidth="1.2" fill="none" />

        {/* Outer Shadowed Lobes */}
        <ellipse cx="26" cy="56" rx="20" ry="28" fill="#7c2d12" opacity="0.7" />
        <ellipse cx="74" cy="56" rx="20" ry="28" fill="#7c2d12" opacity="0.7" />

        {/* 3D Ribbed Lobes */}
        <ellipse cx="32" cy="57" rx="21" ry="30" fill={`url(#pumpBody_${size})`} />
        <ellipse cx="68" cy="57" rx="21" ry="30" fill={`url(#pumpBody_${size})`} />
        <ellipse cx="42" cy="58" rx="18" ry="32" fill={`url(#pumpBody_${size})`} />
        <ellipse cx="58" cy="58" rx="18" ry="32" fill={`url(#pumpBody_${size})`} />
        <ellipse cx="50" cy="59" rx="15" ry="33" fill={`url(#pumpBody_${size})`} />

        {/* Subtle Top Cap Ridge Highlights */}
        <ellipse cx="50" cy="32" rx="24" ry="7" fill="#fb923c" opacity="0.3" />

        {/* Flame Glow Group with Live CSS Flicker */}
        <g className="animate-candleFlicker">
          {carvingStyle === 'vampire_fangs' ? (
            <>
              {/* Slanted Eerie Eyes */}
              <polygon points="32,44 45,48 36,54" fill={`url(#pumpFlame_${size})`} />
              <polygon points="68,44 55,48 64,54" fill={`url(#pumpFlame_${size})`} />
              {/* Nose */}
              <polygon points="50,54 46,60 54,60" fill={`url(#pumpFlame_${size})`} />
              {/* Vampire Fangs Smile */}
              <path
                d="M26 67 C36 78 64 78 74 67 C68 69 66 68 64 73 L62 67 C56 68 54 68 52 74 L50 67 C48 68 46 68 44 74 L42 67 C38 68 34 69 26 67 Z"
                fill={`url(#pumpFlame_${size})`}
              />
            </>
          ) : carvingStyle === 'witchy_stars' ? (
            <>
              {/* Star Eyes */}
              <polygon points="38,44 40,49 45,49 41,52 43,57 38,54 33,57 35,52 31,49 36,49" fill={`url(#pumpFlame_${size})`} />
              <polygon points="62,44 64,49 69,49 65,52 67,57 62,54 57,57 59,52 55,49 60,49" fill={`url(#pumpFlame_${size})`} />
              {/* Crescent Nose */}
              <path d="M48 54 A 4 4 0 0 0 52 62 A 5 5 0 0 1 48 54" fill={`url(#pumpFlame_${size})`} />
              {/* Curved Sweet Smile with Teeth */}
              <path
                d="M30 68 C40 76 60 76 70 68 C64 71 60 70 58 74 C56 70 52 71 50 75 C48 71 44 70 42 74 C40 71 36 71 30 68 Z"
                fill={`url(#pumpFlame_${size})`}
              />
            </>
          ) : carvingStyle === 'cat_face' ? (
            <>
              {/* Cat-eye slit carvings */}
              <ellipse cx="37" cy="48" rx="7" ry="5" fill={`url(#pumpFlame_${size})`} />
              <ellipse cx="63" cy="48" rx="7" ry="5" fill={`url(#pumpFlame_${size})`} />
              <ellipse cx="37" cy="48" rx="2" ry="5" fill="#7c2d12" />
              <ellipse cx="63" cy="48" rx="2" ry="5" fill="#7c2d12" />
              {/* Triangle Nose */}
              <polygon points="50,55 47,59 53,59" fill={`url(#pumpFlame_${size})`} />
              {/* Cat Whiskers Carvings */}
              <line x1="26" y1="58" x2="16" y2="56" stroke="#fbbf24" strokeWidth="1.5" />
              <line x1="26" y1="62" x2="17" y2="64" stroke="#fbbf24" strokeWidth="1.5" />
              <line x1="74" y1="58" x2="84" y2="56" stroke="#fbbf24" strokeWidth="1.5" />
              <line x1="74" y1="62" x2="83" y2="64" stroke="#fbbf24" strokeWidth="1.5" />
              {/* W-mouth */}
              <path d="M42 66 Q 46 72 50 67 Q 54 72 58 66" stroke="#fbbf24" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </>
          ) : (
            <>
              {/* Classic Grinning Carved Jack-O'-Lantern */}
              <polygon points="35,45 46,48 37,55" fill={`url(#pumpFlame_${size})`} />
              <polygon points="65,45 54,48 63,55" fill={`url(#pumpFlame_${size})`} />
              <polygon points="50,54 46,60 54,60" fill={`url(#pumpFlame_${size})`} />
              <path
                d="M28 66 C32 73 40 79 50 79 C60 79 68 73 72 66 C68 68 64 66 62 70 C60 67 58 67 56 71 C54 67 52 67 50 70 C48 67 46 67 44 71 C42 67 40 67 38 70 C36 67 32 68 28 66 Z"
                fill={`url(#pumpFlame_${size})`}
              />
            </>
          )}
        </g>
      </svg>
    </div>
  );
}

/**
 * Articulated Smiling Skeleton with Skull, Ribcage, and Waving Hand
 */
export function ArticulatedSkeletonSvg({
  size = 64,
  waving = true,
  className = '',
  onClick
}: {
  size?: number;
  waving?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`inline-block cursor-pointer select-none transition-transform duration-300 hover:scale-110 ${className}`}
      title="Click to hear bone rattle!"
      style={{ filter: 'drop-shadow(0 0 10px rgba(254, 240, 138, 0.5))' }}
    >
      <svg
        width={size}
        height={size * 1.15}
        viewBox="0 0 80 92"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Skull Head */}
        <ellipse cx="40" cy="24" rx="16" ry="15" fill="#f8fafc" />
        <rect x="32" y="34" width="16" height="10" rx="4" fill="#f8fafc" />

        {/* Big Dark Smiling Eye Sockets */}
        <ellipse cx="34" cy="23" rx="4" ry="4.5" fill="#0f172a" />
        <ellipse cx="46" cy="23" rx="4" ry="4.5" fill="#0f172a" />

        {/* Amber Eye Highlights */}
        <circle cx="34" cy="23" r="1.5" fill="#fbbf24" className="animate-pulse" />
        <circle cx="46" cy="23" r="1.5" fill="#fbbf24" className="animate-pulse" />

        {/* Inverted Heart Nose */}
        <path d="M40 28 L38 32 L42 32 Z" fill="#0f172a" />

        {/* Happy Teeth */}
        <line x1="34" y1="39" x2="46" y2="39" stroke="#0f172a" strokeWidth="1.2" />
        <line x1="36" y1="36" x2="36" y2="42" stroke="#0f172a" strokeWidth="1.2" />
        <line x1="40" y1="36" x2="40" y2="42" stroke="#0f172a" strokeWidth="1.2" />
        <line x1="44" y1="36" x2="44" y2="42" stroke="#0f172a" strokeWidth="1.2" />

        {/* Spine */}
        <line x1="40" y1="44" x2="40" y2="68" stroke="#f8fafc" strokeWidth="4" strokeLinecap="round" />

        {/* Articulated Ribcage */}
        <path d="M28 49 Q 40 46 52 49" stroke="#f8fafc" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M29 55 Q 40 52 51 55" stroke="#f8fafc" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M31 61 Q 40 58 49 61" stroke="#f8fafc" strokeWidth="2.8" fill="none" strokeLinecap="round" />

        {/* Pelvis */}
        <path d="M33 68 C35 72 45 72 47 68" stroke="#f8fafc" strokeWidth="4" strokeLinecap="round" fill="none" />

        {/* Left Arm Resting */}
        <path d="M28 48 Q 20 56 22 66" stroke="#f8fafc" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        <circle cx="22" cy="67" r="2" fill="#f8fafc" />

        {/* Right Waving Arm */}
        <g className={waving ? "animate-skeletonWave origin-bottom-left" : ""}>
          <path d="M52 48 Q 62 44 65 32" stroke="#f8fafc" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          {/* Bone Fingers Waving */}
          <line x1="65" y1="32" x2="63" y2="25" stroke="#f8fafc" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="66" y1="32" x2="66" y2="24" stroke="#f8fafc" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="67" y1="32" x2="70" y2="26" stroke="#f8fafc" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Bubbling Witch's Cauldron with Glowing Mystic Steam
 */
export function WitchCauldronSvg({
  size = 54,
  className = '',
  onClick
}: {
  size?: number;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`inline-block cursor-pointer select-none transition-transform duration-300 hover:scale-110 ${className}`}
      title="Click to hear mystic potion magic!"
      style={{ filter: 'drop-shadow(0 0 14px rgba(168, 85, 247, 0.6))' }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="cauldronBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#27272a" />
            <stop offset="60%" stopColor="#18181b" />
            <stop offset="100%" stopColor="#09090b" />
          </linearGradient>
          <radialGradient id="potionGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="50%" stopColor="#c084fc" />
            <stop offset="100%" stopColor="#22c55e" />
          </radialGradient>
        </defs>

        {/* Rising Bubbles */}
        <circle cx="36" cy="18" r="3" fill="#4ade80" opacity="0.8" className="animate-bounce" />
        <circle cx="46" cy="14" r="2.2" fill="#c084fc" opacity="0.8" className="animate-pulse" />
        <circle cx="42" cy="22" r="3.5" fill="#4ade80" opacity="0.85" />

        {/* Cauldron Rim */}
        <ellipse cx="40" cy="30" rx="24" ry="7" fill="#3f3f46" stroke="#52525b" strokeWidth="1" />
        
        {/* Bubbling Potion Surface */}
        <ellipse cx="40" cy="30" rx="20" ry="5" fill="url(#potionGlow)" />

        {/* Cauldron Pot Belly */}
        <path
          d="M18 32 C14 56 26 70 40 70 C54 70 66 56 62 32 Z"
          fill="url(#cauldronBody)"
        />

        {/* Side Handles */}
        <path d="M16 38 C10 38 10 48 16 48" stroke="#3f3f46" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M64 38 C70 38 70 48 64 48" stroke="#3f3f46" strokeWidth="2.5" fill="none" strokeLinecap="round" />

        {/* Feet */}
        <path d="M25 68 L21 75" stroke="#18181b" strokeWidth="4" strokeLinecap="round" />
        <path d="M55 68 L59 75" stroke="#18181b" strokeWidth="4" strokeLinecap="round" />
        <path d="M40 70 L40 76" stroke="#18181b" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/**
 * Animated Bat Swarm Layer with 3 Swooping Bats Across the Card
 */
export function BatSwarmLayer({
  onBatClick
}: {
  onBatClick?: () => void;
}) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
      {/* Bat 1: Swooping across top left to top right */}
      <div 
        className="absolute top-2 left-6 pointer-events-auto animate-batSwoop1"
        onClick={onBatClick}
      >
        <AnimatedBatSvg size={26} color="#09090b" glowColor="#f97316" />
      </div>

      {/* Bat 2: Fluttering top right down toward center */}
      <div 
        className="absolute top-8 right-8 pointer-events-auto animate-batSwoop2"
        onClick={onBatClick}
      >
        <AnimatedBatSvg size={22} color="#09090b" glowColor="#c084fc" />
      </div>

      {/* Bat 3: Darting near bottom left */}
      <div 
        className="absolute bottom-6 left-10 pointer-events-auto animate-batSwoop3"
        onClick={onBatClick}
      >
        <AnimatedBatSvg size={20} color="#09090b" glowColor="#fbbf24" />
      </div>
    </div>
  );
}

/**
 * Detailed Gothic Black Haunted House with Flickering Windows, Spires, and Bats
 */
export function DetailedBlackHauntedHouseSvg({
  size = 72,
  className = '',
  onClick
}: {
  size?: number;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`inline-block select-none transition-transform duration-300 hover:scale-105 ${className}`}
      style={{ filter: 'drop-shadow(0 0 16px rgba(147, 51, 234, 0.45))' }}
      title="Black Haunted House"
    >
      <svg
        width={size}
        height={size * 1.15}
        viewBox="0 0 100 115"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="houseDarkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e102d" />
            <stop offset="60%" stopColor="#0d0515" />
            <stop offset="100%" stopColor="#030106" />
          </linearGradient>
        </defs>

        {/* Full Luminous Autumn Moon in Background */}
        <circle cx="70" cy="35" r="22" fill="#fde047" opacity="0.85" />
        <circle cx="64" cy="30" r="4" fill="#facc15" opacity="0.4" />
        <circle cx="76" cy="38" r="3" fill="#facc15" opacity="0.3" />

        {/* Flying Bats around the Moon */}
        <path d="M72 26 C69 24 66 26 64 25 C66 28 69 28 72 26 Z" fill="#030106" />
        <path d="M58 20 C55 18 52 20 50 19 C52 22 55 22 58 20 Z" fill="#030106" />

        {/* Main Manor Body */}
        <path
          d="M10 115 L10 65 L25 50 L25 35 L38 15 L52 35 L52 50 L70 38 L88 38 L95 50 L95 115 Z"
          fill="url(#houseDarkGrad)"
        />

        {/* Tall Steeple Tower */}
        <polygon points="25,35 38,10 52,35" fill="#050208" />
        <line x1="38" y1="10" x2="38" y2="3" stroke="#3b1d5c" strokeWidth="1.5" />
        <path d="M35,5 L41,5 M36,7 L40,7" stroke="#3b1d5c" strokeWidth="1" />

        {/* Right Turret Spire */}
        <polygon points="70,38 79,20 88,38" fill="#050208" />

        {/* Crooked Chimney */}
        <rect x="56" y="32" width="6" height="15" fill="#050208" transform="rotate(-6 56 32)" />

        {/* Lit Glowing Windows with Live Candle Flicker */}
        <g className="animate-candleFlicker">
          {/* Main Tower Arched Window */}
          <path d="M34 38 C34 33 42 33 42 38 L42 46 L34 46 Z" fill="#fbbf24" />
          <line x1="38" y1="34" x2="38" y2="46" stroke="#050208" strokeWidth="1" />
          <line x1="34" y1="41" x2="42" y2="41" stroke="#050208" strokeWidth="1" />

          {/* Lower Windows */}
          <rect x="18" y="72" width="8" height="12" rx="1.5" fill="#f97316" />
          <rect x="32" y="70" width="8" height="12" rx="1.5" fill="#fbbf24" />
          <rect x="62" y="60" width="9" height="13" rx="1.5" fill="#fbbf24" />
          <rect x="76" y="60" width="9" height="13" rx="1.5" fill="#f97316" />
          <rect x="68" y="82" width="8" height="11" rx="1.5" fill="#fbbf24" />
        </g>

        {/* Iron Gates & Ground Fence */}
        <line x1="5" y1="108" x2="95" y2="108" stroke="#18181b" strokeWidth="1.8" />
        {[10, 22, 34, 46, 58, 70, 82, 92].map((fx, i) => (
          <g key={i}>
            <line x1={fx} y1="96" x2={fx} y2="115" stroke="#18181b" strokeWidth="1.2" />
            <polygon points={`${fx},92 ${fx-1.5},96 ${fx+1.5},96`} fill="#3f3f46" />
          </g>
        ))}

        {/* Dead Gnarled Tree Branch */}
        <path d="M8 115 Q 2 90 6 75 Q -2 65 -6 55" stroke="#09040e" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M6 75 Q 12 68 15 60" stroke="#09040e" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
}


