import React from 'react';

/**
 * High-Quality Masterpiece Illustrated Christmas Pine Tree
 * Features multi-layered evergreen boughs, radiant golden star topper,
 * glossy glass ornaments, shimmering fairy light string, and wrapped gifts.
 */
export function HighQualityChristmasTreeSvg({
  size = 140,
  className = '',
  twinkle = true,
  onClick
}: {
  size?: number;
  className?: string;
  twinkle?: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`inline-block select-none transition-transform duration-300 hover:scale-105 ${className}`}
      style={{ filter: 'drop-shadow(0 0 24px rgba(251, 191, 36, 0.45))' }}
      title="Festive Holiday Tree"
    >
      <svg
        width={size}
        height={size * 1.3}
        viewBox="0 0 160 208"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="treePineGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#15803d" />
            <stop offset="60%" stopColor="#166534" />
            <stop offset="100%" stopColor="#14532d" />
          </linearGradient>
          <linearGradient id="treePineGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#16a34a" />
            <stop offset="70%" stopColor="#15803d" />
            <stop offset="100%" stopColor="#0f3d20" />
          </linearGradient>
          <radialGradient id="starGlowGold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#fef08a" />
            <stop offset="70%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#d97706" />
          </radialGradient>
          <radialGradient id="redBauble" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fca5a5" />
            <stop offset="30%" stopColor="#ef4444" />
            <stop offset="80%" stopColor="#991b1b" />
            <stop offset="100%" stopColor="#450a0a" />
          </radialGradient>
          <radialGradient id="goldBauble" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="30%" stopColor="#f59e0b" />
            <stop offset="80%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#78350f" />
          </radialGradient>
          <radialGradient id="blueBauble" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#93c5fd" />
            <stop offset="30%" stopColor="#3b82f6" />
            <stop offset="80%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#172554" />
          </radialGradient>
          <linearGradient id="trunkWood" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#451a03" />
            <stop offset="50%" stopColor="#78350f" />
            <stop offset="100%" stopColor="#311302" />
          </linearGradient>
        </defs>

        {/* Tree Trunk Base */}
        <rect x="73" y="166" width="14" height="22" rx="2" fill="url(#trunkWood)" />
        <ellipse cx="80" cy="188" rx="22" ry="5" fill="#090508" opacity="0.4" />

        {/* Layer 4: Bottom Widest Tier */}
        <path
          d="M80 120 L28 170 Q 42 165 52 168 Q 66 163 80 166 Q 94 163 108 168 Q 118 165 132 170 Z"
          fill="url(#treePineGrad1)"
        />
        <path
          d="M80 122 L34 166 Q 52 162 80 163 Q 108 162 126 166 Z"
          fill="url(#treePineGrad2)"
          opacity="0.85"
        />

        {/* Layer 3: Mid-Low Tier */}
        <path
          d="M80 92 L38 135 Q 52 130 64 133 Q 80 128 96 133 Q 108 130 122 135 Z"
          fill="url(#treePineGrad1)"
        />
        <path
          d="M80 94 L44 132 Q 62 128 80 129 Q 98 128 116 132 Z"
          fill="url(#treePineGrad2)"
          opacity="0.85"
        />

        {/* Layer 2: Mid-High Tier */}
        <path
          d="M80 62 L48 102 Q 62 98 72 100 Q 80 96 88 100 Q 98 98 112 102 Z"
          fill="url(#treePineGrad1)"
        />
        <path
          d="M80 64 L54 99 Q 67 96 80 97 Q 93 96 106 99 Z"
          fill="url(#treePineGrad2)"
          opacity="0.85"
        />

        {/* Layer 1: Top Needle Cone */}
        <path
          d="M80 30 L58 70 Q 70 66 80 68 Q 90 66 102 70 Z"
          fill="url(#treePineGrad1)"
        />
        <path
          d="M80 32 L64 67 Q 72 65 80 66 Q 88 65 96 67 Z"
          fill="url(#treePineGrad2)"
          opacity="0.85"
        />

        {/* String Fairy Lights Arc Across Branches */}
        <path
          d="M66 58 Q 80 64 94 58 M54 90 Q 80 98 106 90 M44 122 Q 80 132 116 122 M36 156 Q 80 168 124 156"
          stroke="#fde047"
          strokeWidth="0.8"
          strokeDasharray="2 3"
          fill="none"
          opacity="0.75"
        />

        {/* Glowing Twinkling Fairy Light Bulbs */}
        <g className={twinkle ? "animate-pulse" : ""}>
          <circle cx="70" cy="60" r="2.2" fill="#fef08a" style={{ filter: 'drop-shadow(0 0 4px #fbbf24)' }} />
          <circle cx="90" cy="59" r="2.2" fill="#fca5a5" style={{ filter: 'drop-shadow(0 0 4px #ef4444)' }} />
          <circle cx="58" cy="92" r="2.5" fill="#93c5fd" style={{ filter: 'drop-shadow(0 0 4px #3b82f6)' }} />
          <circle cx="78" cy="95" r="2.8" fill="#fef08a" style={{ filter: 'drop-shadow(0 0 4px #fbbf24)' }} />
          <circle cx="102" cy="92" r="2.5" fill="#86efac" style={{ filter: 'drop-shadow(0 0 4px #22c55e)' }} />
          <circle cx="48" cy="124" r="2.8" fill="#fca5a5" style={{ filter: 'drop-shadow(0 0 4px #ef4444)' }} />
          <circle cx="70" cy="129" r="3" fill="#fef08a" style={{ filter: 'drop-shadow(0 0 4px #fbbf24)' }} />
          <circle cx="92" cy="128" r="3" fill="#93c5fd" style={{ filter: 'drop-shadow(0 0 4px #3b82f6)' }} />
          <circle cx="112" cy="124" r="2.8" fill="#fef08a" style={{ filter: 'drop-shadow(0 0 4px #fbbf24)' }} />
          <circle cx="42" cy="158" r="3" fill="#fef08a" style={{ filter: 'drop-shadow(0 0 4px #fbbf24)' }} />
          <circle cx="64" cy="164" r="3.2" fill="#86efac" style={{ filter: 'drop-shadow(0 0 4px #22c55e)' }} />
          <circle cx="86" cy="165" r="3.2" fill="#fca5a5" style={{ filter: 'drop-shadow(0 0 4px #ef4444)' }} />
          <circle cx="106" cy="163" r="3" fill="#fef08a" style={{ filter: 'drop-shadow(0 0 4px #fbbf24)' }} />
          <circle cx="120" cy="157" r="2.8" fill="#93c5fd" style={{ filter: 'drop-shadow(0 0 4px #3b82f6)' }} />
        </g>

        {/* Glossy Ornament Baubles */}
        <circle cx="72" cy="46" r="4" fill="url(#redBauble)" />
        <circle cx="88" cy="48" r="3.5" fill="url(#goldBauble)" />
        <circle cx="56" cy="78" r="5" fill="url(#goldBauble)" />
        <circle cx="82" cy="76" r="5.5" fill="url(#redBauble)" />
        <circle cx="104" cy="80" r="4.5" fill="url(#blueBauble)" />
        <circle cx="46" cy="110" r="5.5" fill="url(#redBauble)" />
        <circle cx="68" cy="112" r="5" fill="url(#blueBauble)" />
        <circle cx="94" cy="110" r="5.5" fill="url(#goldBauble)" />
        <circle cx="114" cy="114" r="5" fill="url(#redBauble)" />
        <circle cx="38" cy="146" r="6" fill="url(#goldBauble)" />
        <circle cx="60" cy="148" r="5.5" fill="url(#redBauble)" />
        <circle cx="84" cy="150" r="6" fill="url(#blueBauble)" />
        <circle cx="104" cy="148" r="5.5" fill="url(#goldBauble)" />
        <circle cx="124" cy="144" r="5.5" fill="url(#redBauble)" />

        {/* Wrapped Gift Boxes with Ribbons at Tree Base */}
        {/* Red Gift Box */}
        <rect x="42" y="172" width="22" height="18" rx="2" fill="#dc2626" />
        <rect x="51" y="172" width="4" height="18" fill="#fbbf24" />
        <rect x="42" y="179" width="22" height="4" fill="#fbbf24" />
        <path d="M50 172 Q 47 167 52 168 Q 54 172 53 172 M54 172 Q 57 167 52 168" stroke="#fbbf24" strokeWidth="1.5" fill="none" />

        {/* Gold Luxury Gift Box */}
        <rect x="96" y="170" width="24" height="20" rx="2" fill="#d97706" />
        <rect x="106" y="170" width="4" height="20" fill="#fef08a" />
        <rect x="96" y="178" width="24" height="4" fill="#fef08a" />
        <path d="M105 170 Q 102 164 108 166 Q 110 170 108 170 M109 170 Q 112 164 108 166" stroke="#fef08a" strokeWidth="1.5" fill="none" />

        {/* Emerald Small Box */}
        <rect x="70" y="178" width="16" height="14" rx="2" fill="#047857" />
        <rect x="76" y="178" width="3" height="14" fill="#fca5a5" />

        {/* Radiant Top Star of Bethlehem */}
        <g style={{ filter: 'drop-shadow(0 0 16px rgba(251, 191, 36, 0.95))' }}>
          <polygon
            points="80,10 84,24 98,24 87,32 91,46 80,37 69,46 73,32 62,24 76,24"
            fill="url(#starGlowGold)"
          />
          <circle cx="80" cy="27" r="3.5" fill="#ffffff" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Animated Cinematic Snowfall Canvas Layer
 * Drifts delicate soft snowflakes with horizontal wind turbulence and gentle depth.
 */
export function SnowfallAnimationLayer({
  className = '',
  intensity = 'medium'
}: {
  className?: string;
  intensity?: 'light' | 'medium' | 'heavy';
}) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const count = intensity === 'heavy' ? 80 : intensity === 'medium' ? 50 : 30;
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1 + Math.random() * 2.5,
      d: 0.5 + Math.random() * 1.5,
      alpha: 0.3 + Math.random() * 0.6,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.02 + Math.random() * 0.03
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      flakes.forEach(f => {
        f.y += f.d;
        f.sway += f.swaySpeed;
        f.x += Math.sin(f.sway) * 0.6;

        if (f.y > height) {
          f.y = -5;
          f.x = Math.random() * width;
        }
        if (f.x > width) f.x = 0;
        if (f.x < 0) f.x = width;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
        ctx.fill();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none z-10 w-full h-full ${className}`}
      aria-hidden="true"
    />
  );
}

/**
 * Polished Golden Brass Bell Cluster with Red Velvet Ribbon Bow & Holly Leaves
 * Replaces cheap emojis in headers, seal badges, and corners.
 */
export function GoldenBellClusterSvg({
  size = 36,
  className = ''
}: {
  size?: number;
  className?: string;
}) {
  return (
    <div className={`inline-block select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ filter: 'drop-shadow(0 0 8px rgba(251, 191, 36, 0.5))' }}
      >
        <defs>
          <radialGradient id="bellGoldL" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="40%" stopColor="#f59e0b" />
            <stop offset="85%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#78350f" />
          </radialGradient>
        </defs>

        {/* Holly Leaves Behind Ribbon */}
        <path d="M22 18 C16 14 16 26 24 24" fill="#15803d" />
        <path d="M42 18 C48 14 48 26 40 24" fill="#15803d" />

        {/* Left Golden Bell */}
        <g transform="rotate(-15 26 36)">
          <path
            d="M20 28 C20 20 32 20 32 28 L35 44 C37 46 38 48 34 48 L18 48 C14 48 15 46 17 44 Z"
            fill="url(#bellGoldL)"
          />
          <ellipse cx="26" cy="48" rx="8" ry="2.5" fill="#d97706" />
          <circle cx="26" cy="50" r="2.5" fill="#92400e" />
        </g>

        {/* Right Golden Bell */}
        <g transform="rotate(15 38 36)">
          <path
            d="M32 28 C32 20 44 20 44 28 L47 44 C49 46 50 48 46 48 L30 48 C26 48 27 46 29 44 Z"
            fill="url(#bellGoldL)"
          />
          <ellipse cx="38" cy="48" rx="8" ry="2.5" fill="#d97706" />
          <circle cx="38" cy="50" r="2.5" fill="#92400e" />
        </g>

        {/* Red Velvet Ribbon & Bow */}
        <path
          d="M32 22 C26 14 20 22 28 25 C31 26 32 24 32 22 Z"
          fill="#dc2626"
        />
        <path
          d="M32 22 C38 14 44 22 36 25 C33 26 32 24 32 22 Z"
          fill="#dc2626"
        />
        <circle cx="32" cy="23" r="3.5" fill="#b91c1c" />

        {/* Holly Red Berries */}
        <circle cx="29" cy="18" r="2" fill="#ef4444" />
        <circle cx="35" cy="18" r="2" fill="#ef4444" />
        <circle cx="32" cy="15" r="2" fill="#ef4444" />
      </svg>
    </div>
  );
}

/**
 * Snow-Dusted Christmas Holly Ornament
 */
export function ChristmasHollySvg({
  size = 28,
  className = ''
}: {
  size?: number;
  className?: string;
}) {
  return (
    <div className={`inline-block select-none ${className}`}>
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 16 C10 8 4 16 10 20 C14 22 16 18 16 16 Z" fill="#15803d" />
        <path d="M16 16 C22 8 28 16 22 20 C18 22 16 18 16 16 Z" fill="#16a34a" />
        <circle cx="14" cy="15" r="2.5" fill="#dc2626" />
        <circle cx="18" cy="15" r="2.5" fill="#ef4444" />
        <circle cx="16" cy="18" r="2.2" fill="#b91c1c" />
      </svg>
    </div>
  );
}
