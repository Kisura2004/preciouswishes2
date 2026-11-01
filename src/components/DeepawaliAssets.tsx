import React, { useRef, useEffect } from 'react';

/**
 * Handcrafted Terracotta Clay Diya with Realistic Candle Flame Flicker & Amber Aura
 */
export function FlickeringDiyaSvg({
  size = 64,
  className = '',
  glow = true,
  onClick
}: {
  size?: number;
  className?: string;
  glow?: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`inline-block select-none transition-transform duration-300 hover:scale-110 cursor-pointer ${className}`}
      style={glow ? { filter: 'drop-shadow(0 0 20px rgba(245, 158, 11, 0.85))' } : undefined}
      title="Sacred Diya of Light - Click to hear festive blessing!"
    >
      <svg
        width={size}
        height={size * 0.9}
        viewBox="0 0 100 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Terracotta Clay Gradient */}
          <radialGradient id="diyaClay" cx="50%" cy="60%" r="55%">
            <stop offset="0%" stopColor="#d97706" />
            <stop offset="45%" stopColor="#b45309" />
            <stop offset="85%" stopColor="#78350f" />
            <stop offset="100%" stopColor="#451a03" />
          </radialGradient>
          {/* Golden Flame Gradient */}
          <radialGradient id="flameGoldCore" cx="50%" cy="70%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="25%" stopColor="#fef08a" />
            <stop offset="60%" stopColor="#f59e0b" />
            <stop offset="90%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#dc2626" />
          </radialGradient>
          {/* Outer Aura */}
          <radialGradient id="flameAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#f97316" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Diya Base Shadow */}
        <ellipse cx="50" cy="80" rx="36" ry="8" fill="#000000" opacity="0.3" />

        {/* Terracotta Clay Lamp Body */}
        <path
          d="M14 55 C16 75 35 84 50 84 C65 84 84 75 86 55 C88 50 82 48 50 48 C18 48 12 50 14 55 Z"
          fill="url(#diyaClay)"
        />

        {/* Top Rim of Diya Bowl */}
        <ellipse cx="50" cy="52" rx="36" ry="9" fill="#92400e" stroke="#fbbf24" strokeWidth="1.5" />
        <ellipse cx="50" cy="52" rx="32" ry="7" fill="#78350f" />

        {/* Golden Carved Filigree Dots along Rim */}
        {[20, 28, 36, 44, 50, 56, 64, 72, 80].map((dx, i) => (
          <circle key={i} cx={dx} cy={53 + Math.sin(i * 0.7) * 2} r="1.5" fill="#fde047" />
        ))}

        {/* Spout for Wick at Front Left */}
        <path d="M48 48 C49 42 51 42 52 48 Z" fill="#b45309" />

        {/* Pure Cotton Burning Wick */}
        <line x1="50" y1="48" x2="50" y2="40" stroke="#1f2937" strokeWidth="2.5" strokeLinecap="round" />

        {/* Animated Sacred Flame */}
        <g className="animate-candleFlicker">
          {/* Ambient Outer Aura */}
          <circle cx="50" cy="30" r="26" fill="url(#flameAura)" />

          {/* Teardrop Flame Body */}
          <path
            d="M50 8 C43 24 38 34 44 42 C48 48 52 48 56 42 C62 34 57 24 50 8 Z"
            fill="url(#flameGoldCore)"
          />

          {/* Inner Intense White-Hot Core */}
          <ellipse cx="50" cy="36" rx="3" ry="5.5" fill="#ffffff" opacity="0.9" />

          {/* Little Floating Ember Sparks */}
          <circle cx="47" cy="18" r="0.8" fill="#fef08a" className="animate-ping" />
          <circle cx="53" cy="14" r="0.8" fill="#fef08a" className="animate-pulse" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Sacred Geometric Symmetrical Rangoli Mandala with Vibrant Colored Petals
 */
export function SacredRangoliMandalaSvg({
  size = 120,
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
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ filter: 'drop-shadow(0 0 16px rgba(245, 158, 11, 0.4))' }}
      >
        <defs>
          <radialGradient id="rangoliCenter" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#ea580c" />
          </radialGradient>
        </defs>

        {/* Outer Ring of Lotus Petals (8 Directions) */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
          <g key={`petal_${i}`} transform={`rotate(${deg} 60 60)`}>
            {/* Outer Petal */}
            <path
              d="M60 12 C52 24 54 36 60 44 C66 36 68 24 60 12 Z"
              fill={i % 2 === 0 ? '#ef4444' : '#a855f7'}
              stroke="#fbbf24"
              strokeWidth="1"
            />
            {/* Tip Pearl Dot */}
            <circle cx="60" cy="10" r="2.5" fill="#fde047" />
          </g>
        ))}

        {/* Mid Ring of Contrasting Emerald & Gold Petals */}
        {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((deg, i) => (
          <g key={`mid_petal_${i}`} transform={`rotate(${deg} 60 60)`}>
            <path
              d="M60 26 C55 35 56 42 60 48 C64 42 65 35 60 26 Z"
              fill="#10b981"
              stroke="#fbbf24"
              strokeWidth="0.8"
            />
          </g>
        ))}

        {/* Concentric Golden Mandala Rings */}
        <circle cx="60" cy="60" r="32" stroke="#fbbf24" strokeWidth="2" strokeDasharray="3 3" />
        <circle cx="60" cy="60" r="24" fill="#78350f" stroke="#f59e0b" strokeWidth="1.5" />
        <circle cx="60" cy="60" r="16" fill="url(#rangoliCenter)" />

        {/* Center Diya Emblem */}
        <circle cx="60" cy="60" r="6" fill="#ffffff" />
        <circle cx="60" cy="60" r="3" fill="#f59e0b" />
      </svg>
    </div>
  );
}

/**
 * Animated Festive Sparkler / Fireworks Particle Layer for Deepawali
 */
export function SparklerFireworksLayer({
  className = ''
}: {
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    interface Spark {
      x: number;
      y: number;
      vx: number;
      vy: number;
      alpha: number;
      decay: number;
      color: string;
      size: number;
    }

    const sparks: Spark[] = [];
    const colors = ['#fde047', '#fbbf24', '#f97316', '#ef4444', '#a855f7', '#38bdf8', '#4ade80'];

    const createBurst = (cx: number, cy: number) => {
      const burstCount = 18 + Math.floor(Math.random() * 12);
      const color = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < burstCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.2 + Math.random() * 3.5;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.015 + Math.random() * 0.02,
          color,
          size: 1.2 + Math.random() * 1.8
        });
      }
    };

    let tick = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      tick++;
      if (tick % 45 === 0) {
        // Spawn ambient burst
        const bx = width * 0.15 + Math.random() * (width * 0.7);
        const by = height * 0.1 + Math.random() * (height * 0.45);
        createBurst(bx, by);
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.04; // gravity
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none z-10 w-full h-full ${className}`}
      aria-hidden="true"
    />
  );
}

/**
 * Traditional Marigold Garland Toran Svg
 */
export function MarigoldGarlandSvg({
  size = 40,
  className = ''
}: {
  size?: number;
  className?: string;
}) {
  return (
    <div className={`inline-block select-none ${className}`}>
      <svg width={size * 3} height={size} viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 10 Q 60 30 120 10" stroke="#15803d" strokeWidth="2.5" fill="none" />
        {[15, 35, 55, 75, 95, 110].map((mx, i) => (
          <g key={i}>
            <circle cx={mx} cy={12 + Math.sin(i * 0.6) * 10} r="8" fill={i % 2 === 0 ? "#f59e0b" : "#eab308"} />
            <circle cx={mx} cy={12 + Math.sin(i * 0.6) * 10} r="5" fill={i % 2 === 0 ? "#ea580c" : "#ca8a04"} />
          </g>
        ))}
      </svg>
    </div>
  );
}
