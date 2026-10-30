import React, { useState } from 'react';
import { FlickeringJackOLanternSvg, ArticulatedSkeletonSvg, AnimatedBatSvg } from './HalloweenAssets';
import { globalSynth } from '../utils/audioSynth';

export function HauntedHouseBackgroundSurround({
  children,
  className = ''
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [activeChimneyBat, setActiveChimneyBat] = useState<boolean>(false);

  const handleHouseClick = () => {
    try {
      globalSynth.playSpookySound('thunder');
      setActiveChimneyBat(true);
      setTimeout(() => setActiveChimneyBat(false), 3000);
    } catch {}
  };

  return (
    <div className={`relative w-full ${className}`}>
      {/* ========================================================== */}
      {/* ATMOSPHERIC BACKGROUND SILHOUETTE: HAUNTED HOUSES ALL AROUND */}
      {/* ========================================================== */}
      <div className="absolute -inset-x-4 sm:-inset-x-12 -inset-y-8 pointer-events-none overflow-hidden z-0 select-none">
        
        {/* Full Luminous Harvest Moon in Far Distance */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-gradient-to-b from-amber-200/25 via-orange-500/15 to-transparent blur-2xl opacity-60 pointer-events-none" />

        {/* ---------------------------------------------------- */}
        {/* LEFT FLANK: GOTHIC HAUNTED MANOR & SKELETON GATE */}
        {/* ---------------------------------------------------- */}
        <div 
          className="absolute -left-6 sm:-left-12 bottom-6 sm:bottom-12 w-64 sm:w-80 pointer-events-auto opacity-75 sm:opacity-90 transition-opacity hover:opacity-100 hidden md:block"
          onClick={handleHouseClick}
          title="Gothic Haunted Manor! Click to summon storm thunder!"
        >
          {/* Swooping Bats over Manor Roof */}
          <div className="absolute -top-12 left-12 animate-batSwoop1">
            <AnimatedBatSvg size={30} color="#09040e" glowColor="#f97316" />
          </div>
          <div className="absolute -top-6 right-8 animate-batSwoop2">
            <AnimatedBatSvg size={24} color="#09040e" glowColor="#fbbf24" />
          </div>

          {activeChimneyBat && (
            <div className="absolute -top-16 left-24 animate-bounce">
              <AnimatedBatSvg size={34} color="#000000" glowColor="#ef4444" />
            </div>
          )}

          {/* SVG Silhouette of Left Haunted Manor */}
          <svg viewBox="0 0 320 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full drop-shadow-2xl">
            <defs>
              <linearGradient id="leftManorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#140a1e" />
                <stop offset="60%" stopColor="#09040e" />
                <stop offset="100%" stopColor="#030105" />
              </linearGradient>
            </defs>

            {/* Manor Body */}
            <path
              d="M30 400 L30 240 L70 200 L70 120 L100 70 L130 120 L130 180 L180 140 L230 140 L260 170 L260 400 Z"
              fill="url(#leftManorGrad)"
            />

            {/* Left Tower Steeple & Weather Vane */}
            <path d="M70 120 L100 40 L130 120 Z" fill="#09040e" />
            <line x1="100" y1="40" x2="100" y2="18" stroke="#3b1d5c" strokeWidth="2" />
            <path d="M96 22 L104 22 M98 26 L102 26" stroke="#3b1d5c" strokeWidth="1.5" />

            {/* Right Wing Turret */}
            <path d="M180 140 L205 85 L230 140 Z" fill="#09040e" />

            {/* Crooked Chimneys */}
            <path d="M140 160 L140 105 L155 105 L155 160 Z" fill="#09040e" />
            <path d="M235 180 L235 130 L248 130 L248 180 Z" fill="#09040e" />

            {/* Lit Glowing Windows with Flicker */}
            <g className="animate-candleFlicker">
              {/* Tower Arch Window */}
              <path d="M92 135 C92 125 108 125 108 135 L108 155 L92 155 Z" fill="#fbbf24" opacity="0.9" />
              <line x1="100" y1="128" x2="100" y2="155" stroke="#09040e" strokeWidth="1.2" />
              <line x1="92" y1="145" x2="108" y2="145" stroke="#09040e" strokeWidth="1.2" />

              {/* Lower Windows */}
              <rect x="50" y="240" width="18" height="26" rx="3" fill="#f97316" opacity="0.85" />
              <rect x="80" y="240" width="18" height="26" rx="3" fill="#fbbf24" opacity="0.9" />
              <rect x="145" y="220" width="22" height="30" rx="3" fill="#fbbf24" opacity="0.85" />
              <rect x="195" y="220" width="22" height="30" rx="3" fill="#f97316" opacity="0.85" />
              <rect x="150" y="280" width="20" height="28" rx="3" fill="#fbbf24" opacity="0.85" />
            </g>

            {/* Gnarled Bare Tree next to Manor */}
            <path
              d="M260 400 Q 275 310 270 250 Q 285 200 310 160 M270 250 Q 255 210 235 185 M275 270 Q 300 240 315 220"
              stroke="#09040e"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
            />

            {/* Wrought Iron Fence */}
            <line x1="10" y1="380" x2="310" y2="380" stroke="#18181b" strokeWidth="3" />
            <line x1="10" y1="360" x2="310" y2="360" stroke="#18181b" strokeWidth="2.5" />
            {[20, 50, 80, 110, 140, 170, 200, 230, 260, 290].map((fx, i) => (
              <g key={i}>
                <line x1={fx} y1="345" x2={fx} y2="400" stroke="#18181b" strokeWidth="2.5" />
                <polygon points={`${fx},338 ${fx-3},345 ${fx+3},345`} fill="#3f3f46" />
              </g>
            ))}
          </svg>

          {/* Skeletons & Carved Pumpkins at Left Manor Gate */}
          <div className="absolute bottom-2 left-6 flex items-end gap-3 z-10">
            <ArticulatedSkeletonSvg size={48} waving={true} />
            <FlickeringJackOLanternSvg size={36} carvingStyle="classic_grin" glow={true} />
          </div>
        </div>

        {/* ---------------------------------------------------- */}
        {/* RIGHT FLANK: GOTHIC SPIRE CASTLE & DANCING SKELETON */}
        {/* ---------------------------------------------------- */}
        <div 
          className="absolute -right-6 sm:-right-12 bottom-6 sm:bottom-12 w-64 sm:w-80 pointer-events-auto opacity-75 sm:opacity-90 transition-opacity hover:opacity-100 hidden md:block"
          onClick={handleHouseClick}
          title="Spooky Victorian Castle! Click to summon thunder!"
        >
          {/* Bats Swooping Above Right Castle */}
          <div className="absolute -top-14 right-10 animate-batSwoop2">
            <AnimatedBatSvg size={32} color="#09040e" glowColor="#ea580c" />
          </div>
          <div className="absolute -top-6 left-12 animate-batSwoop3">
            <AnimatedBatSvg size={26} color="#09040e" glowColor="#c084fc" />
          </div>

          {/* SVG Silhouette of Right Castle */}
          <svg viewBox="0 0 320 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full drop-shadow-2xl">
            <defs>
              <linearGradient id="rightCastleGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#140a1e" />
                <stop offset="60%" stopColor="#09040e" />
                <stop offset="100%" stopColor="#030105" />
              </linearGradient>
            </defs>

            {/* Castle Body */}
            <path
              d="M290 400 L290 230 L250 190 L250 110 L220 50 L190 110 L190 170 L140 140 L90 140 L60 180 L60 400 Z"
              fill="url(#rightCastleGrad)"
            />

            {/* Tallest Spire */}
            <path d="M250 110 L220 30 L190 110 Z" fill="#09040e" />
            <line x1="220" y1="30" x2="220" y2="8" stroke="#3b1d5c" strokeWidth="2" />
            <circle cx="220" cy="8" r="3" fill="#f97316" />

            {/* Second Tower Spire */}
            <path d="M140 140 L115 80 L90 140 Z" fill="#09040e" />

            {/* Crooked Chimney */}
            <path d="M70 180 L70 125 L85 125 L85 180 Z" fill="#09040e" />

            {/* Lit Windows with Candlelight Flicker */}
            <g className="animate-candleFlicker">
              <path d="M228 135 C228 125 212 125 212 135 L212 155 L228 155 Z" fill="#fbbf24" opacity="0.9" />
              <rect x="250" y="240" width="18" height="26" rx="3" fill="#f97316" opacity="0.85" />
              <rect x="220" y="240" width="18" height="26" rx="3" fill="#fbbf24" opacity="0.9" />
              <rect x="150" y="210" width="22" height="30" rx="3" fill="#fbbf24" opacity="0.85" />
              <rect x="100" y="210" width="22" height="30" rx="3" fill="#f97316" opacity="0.85" />
              <rect x="145" y="270" width="22" height="28" rx="3" fill="#fbbf24" opacity="0.85" />
            </g>

            {/* Dead Branching Tree */}
            <path
              d="M60 400 Q 45 310 50 250 Q 30 200 10 160 M50 250 Q 65 210 85 185 M45 270 Q 20 240 5 220"
              stroke="#09040e"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
            />

            {/* Fence */}
            <line x1="10" y1="380" x2="310" y2="380" stroke="#18181b" strokeWidth="3" />
            <line x1="10" y1="360" x2="310" y2="360" stroke="#18181b" strokeWidth="2.5" />
            {[30, 60, 90, 120, 150, 180, 210, 240, 270, 300].map((fx, i) => (
              <g key={i}>
                <line x1={fx} y1="345" x2={fx} y2="400" stroke="#18181b" strokeWidth="2.5" />
                <polygon points={`${fx},338 ${fx-3},345 ${fx+3},345`} fill="#3f3f46" />
              </g>
            ))}
          </svg>

          {/* Skeletons & Carved Pumpkins at Right Castle Gate */}
          <div className="absolute bottom-2 right-6 flex items-end gap-3 z-10">
            <FlickeringJackOLanternSvg size={38} carvingStyle="vampire_fangs" glow={true} />
            <ArticulatedSkeletonSvg size={48} waving={true} />
          </div>
        </div>

        {/* ---------------------------------------------------- */}
        {/* TOP SILHOUETTE: HAUNTED HORIZON SPIRES & ROOFTOPS    */}
        {/* ---------------------------------------------------- */}
        <div className="absolute top-0 inset-x-0 h-16 sm:h-24 pointer-events-none opacity-40">
          <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="w-full h-full fill-[#07030b]">
            <path d="M0 0 L0 50 L80 40 L120 15 L160 40 L240 45 L320 20 L380 48 L460 30 L520 10 L580 35 L680 45 L740 18 L820 40 L900 25 L980 45 L1060 12 L1140 40 L1200 48 L1200 0 Z" />
          </svg>
        </div>

      </div>

      {/* ========================================================== */}
      {/* FOREGROUND CARDS & INTERACTIVE CONTENT */}
      {/* ========================================================== */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
