import React, { useEffect, useState, useCallback } from 'react';
import { globalSynth } from '../utils/audioSynth';

interface FlyingBatInstance {
  id: number;
  trajectory: 'diagonal-up' | 'diagonal-down' | 'swoop-arc' | 'dive-bomb';
  scale: number;
  speed: number; // in seconds
  delay: number;
  glow: string;
}

export function ScreenBatFlyby({
  autoSpawnInterval = 14000,
  enableSound = true
}: {
  autoSpawnInterval?: number;
  enableSound?: boolean;
}) {
  const [activeBats, setActiveBats] = useState<FlyingBatInstance[]>([]);

  const spawnBat = useCallback((forceSound = enableSound) => {
    const trajectories: FlyingBatInstance['trajectory'][] = [
      'diagonal-up',
      'diagonal-down',
      'swoop-arc',
      'dive-bomb'
    ];
    const chosenTrajectory = trajectories[Math.floor(Math.random() * trajectories.length)];
    const glowColors = ['#f97316', '#fbbf24', '#c084fc', '#ea580c'];

    const newBat: FlyingBatInstance = {
      id: Date.now() + Math.random(),
      trajectory: chosenTrajectory,
      scale: 1.2 + Math.random() * 0.8,
      speed: 3.2 + Math.random() * 1.5,
      delay: 0,
      glow: glowColors[Math.floor(Math.random() * glowColors.length)]
    };

    setActiveBats(prev => [...prev, newBat]);

    if (forceSound) {
      try {
        globalSynth.playSpookySound('bats');
      } catch {}
    }

    // Clean up bat after animation duration
    setTimeout(() => {
      setActiveBats(prev => prev.filter(b => b.id !== newBat.id));
    }, (newBat.speed + 1) * 1000);
  }, [enableSound]);

  // Initial greeting bat after 1.5 seconds on mount
  useEffect(() => {
    const initialTimer = setTimeout(() => {
      spawnBat(false);
    }, 1800);

    // Periodic automatic flight across screen (Google AI Studio easter egg style)
    const intervalTimer = setInterval(() => {
      spawnBat(false);
    }, autoSpawnInterval);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalTimer);
    };
  }, [autoSpawnInterval, spawnBat]);

  return (
    <>
      <style>{`
        @keyframes batFlyDiagonalUp {
          0% {
            transform: translate3d(-120px, 85vh, 0) scale(0.4) rotate(25deg);
            opacity: 0;
          }
          10% {
            opacity: 0.95;
          }
          45% {
            transform: translate3d(45vw, 40vh, 200px) scale(2.2) rotate(-8deg);
          }
          90% {
            opacity: 0.95;
          }
          100% {
            transform: translate3d(115vw, -120px, 0) scale(0.8) rotate(15deg);
            opacity: 0;
          }
        }

        @keyframes batFlyDiagonalDown {
          0% {
            transform: translate3d(110vw, 10vh, 0) scale(0.5) rotate(-35deg);
            opacity: 0;
          }
          12% {
            opacity: 0.95;
          }
          50% {
            transform: translate3d(40vw, 45vh, 150px) scale(2.0) rotate(10deg);
          }
          88% {
            opacity: 0.95;
          }
          100% {
            transform: translate3d(-120px, 90vh, 0) scale(0.7) rotate(-20deg);
            opacity: 0;
          }
        }

        @keyframes batFlySwoopArc {
          0% {
            transform: translate3d(-100px, 30vh, 0) scale(0.5) rotate(15deg);
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          40% {
            transform: translate3d(35vw, 65vh, 250px) scale(2.4) rotate(5deg);
          }
          70% {
            transform: translate3d(75vw, 25vh, 100px) scale(1.6) rotate(-15deg);
          }
          100% {
            transform: translate3d(115vw, 15vh, 0) scale(0.6) rotate(-8deg);
            opacity: 0;
          }
        }

        @keyframes batFlyDiveBomb {
          0% {
            transform: translate3d(50vw, -100px, 0) scale(0.3) rotate(80deg);
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          45% {
            transform: translate3d(52vw, 50vh, 300px) scale(2.6) rotate(10deg);
          }
          75% {
            transform: translate3d(85vw, 85vh, 50px) scale(1.4) rotate(-30deg);
          }
          100% {
            transform: translate3d(110vw, 105vh, 0) scale(0.8) rotate(-45deg);
            opacity: 0;
          }
        }

        @keyframes heroBatWingFlap {
          0%, 100% {
            transform: scaleY(1) rotate(0deg);
          }
          50% {
            transform: scaleY(-0.35) rotate(-12deg);
          }
        }
      `}</style>

      {/* Full-Screen Pointer-Events-None Overlay for Flying Bats */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" aria-hidden="true">
        {activeBats.map(bat => {
          let animationName = 'batFlyDiagonalUp';
          if (bat.trajectory === 'diagonal-down') animationName = 'batFlyDiagonalDown';
          if (bat.trajectory === 'swoop-arc') animationName = 'batFlySwoopArc';
          if (bat.trajectory === 'dive-bomb') animationName = 'batFlyDiveBomb';

          return (
            <div
              key={bat.id}
              className="absolute top-0 left-0 will-change-transform"
              style={{
                animation: `${animationName} ${bat.speed}s cubic-bezier(0.25, 1, 0.5, 1) forwards`,
                animationDelay: `${bat.delay}s`,
                filter: `drop-shadow(0 0 16px ${bat.glow})`
              }}
            >
              <div
                className="transform transition-transform cursor-pointer pointer-events-auto"
                onClick={() => {
                  try {
                    globalSynth.playSpookySound('bats');
                  } catch {}
                }}
                title="Swooping Bat! Click to hear flutter!"
              >
                <svg
                  width={88 * bat.scale}
                  height={54 * bat.scale}
                  viewBox="0 0 88 54"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="overflow-visible"
                >
                  <defs>
                    <radialGradient id={`batGrad_${bat.id}`} cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#1f142b" />
                      <stop offset="80%" stopColor="#09040e" />
                      <stop offset="100%" stopColor="#000000" />
                    </radialGradient>
                  </defs>

                  {/* Left Wing Flapping Group */}
                  <g
                    className="origin-[44px_27px]"
                    style={{ animation: 'heroBatWingFlap 0.16s ease-in-out infinite' }}
                  >
                    <path
                      d="M44 26 C38 18 28 6 18 6 C12 6 8 11 4 14 C0 17 0 24 6 27 C10 29 16 27 20 25 C24 29 32 28 36 26 C38 30 42 28 44 26 Z"
                      fill={`url(#batGrad_${bat.id})`}
                    />
                    {/* Wing Bone Struts */}
                    <path
                      d="M44 26 L18 6 C14 12 10 18 6 27"
                      stroke="#3b1d5c"
                      strokeWidth="1.2"
                      fill="none"
                    />
                    <path
                      d="M26 14 L20 25"
                      stroke="#3b1d5c"
                      strokeWidth="0.8"
                      fill="none"
                    />
                  </g>

                  {/* Right Wing Flapping Group (mirrored) */}
                  <g
                    className="origin-[44px_27px]"
                    style={{ animation: 'heroBatWingFlap 0.16s ease-in-out infinite' }}
                  >
                    <path
                      d="M44 26 C50 18 60 6 70 6 C76 6 80 11 84 14 C88 17 88 24 82 27 C78 29 72 27 68 25 C64 29 56 28 52 26 C50 30 46 28 44 26 Z"
                      fill={`url(#batGrad_${bat.id})`}
                    />
                    {/* Wing Bone Struts */}
                    <path
                      d="M44 26 L70 6 C74 12 78 18 82 27"
                      stroke="#3b1d5c"
                      strokeWidth="1.2"
                      fill="none"
                    />
                    <path
                      d="M62 14 L68 25"
                      stroke="#3b1d5c"
                      strokeWidth="0.8"
                      fill="none"
                    />
                  </g>

                  {/* Bat Torso Body */}
                  <ellipse cx="44" cy="27" rx="5.5" ry="11" fill="#09040e" />

                  {/* Bat Head & Pointy Ears */}
                  <ellipse cx="44" cy="18" rx="5" ry="5.5" fill="#09040e" />
                  <polygon points="40,16 38,9 43,14" fill="#09040e" />
                  <polygon points="48,16 50,9 45,14" fill="#09040e" />

                  {/* Glowing Amber Eyes */}
                  <circle cx="42" cy="18" r="1.3" fill={bat.glow} className="animate-pulse" />
                  <circle cx="46" cy="18" r="1.3" fill={bat.glow} className="animate-pulse" />
                </svg>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
