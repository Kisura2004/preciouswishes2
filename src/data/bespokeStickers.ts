/**
 * Bespoke Handcrafted Vector Artwork & Sticker Asset Library
 * High-resolution vector stationery assets, wax seals, botanical engravings, and celebration graphics.
 * 100% vector SVG data URIs — zero external HTTP dependencies, sharp at 1000% zoom.
 */

import { GLOWING_GRAPHICS_LIST, GLOWING_GRAPHICS_MAP } from './glowingGraphics';

export interface BespokeAsset {
  id: string;
  label: string;
  category: 'botanical' | 'celebration' | 'wax_seals' | 'love' | 'milestones' | 'glowing';
  dataUri: string;
  defaultWidth: number;
  defaultHeight: number;
}

// Helper to convert clean SVG string into a valid SVG data URI
function svgToUri(svgString: string): string {
  const clean = svgString.replace(/\s+/g, ' ').trim();
  return `data:image/svg+xml;utf8,${encodeURIComponent(clean)}`;
}

// ----------------------------------------------------
// 1. BOTANICALS & FLORALS
// ----------------------------------------------------

const SVG_GOLDEN_EUCALYPTUS = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <path d="M50 92 C48 70 49 40 50 10" stroke="#ca8a04" stroke-width="2" stroke-linecap="round"/>
  <!-- Leaves left -->
  <path d="M49 75 C35 72 25 60 28 50 C38 52 48 64 49 75 Z" fill="#ca8a04" fill-opacity="0.25" stroke="#ca8a04" stroke-width="1.5"/>
  <path d="M49 55 C32 50 24 38 30 28 C40 32 47 44 49 55 Z" fill="#ca8a04" fill-opacity="0.3" stroke="#ca8a04" stroke-width="1.5"/>
  <path d="M50 35 C38 30 32 18 38 12 C46 16 49 26 50 35 Z" fill="#ca8a04" fill-opacity="0.35" stroke="#ca8a04" stroke-width="1.5"/>
  <!-- Leaves right -->
  <path d="M50 65 C65 62 74 50 70 40 C60 42 51 54 50 65 Z" fill="#ca8a04" fill-opacity="0.25" stroke="#ca8a04" stroke-width="1.5"/>
  <path d="M50 45 C67 40 75 28 69 18 C59 22 52 34 50 45 Z" fill="#ca8a04" fill-opacity="0.3" stroke="#ca8a04" stroke-width="1.5"/>
  <circle cx="50" cy="10" r="3" fill="#ca8a04"/>
  <circle cx="28" cy="50" r="1.5" fill="#ca8a04"/>
  <circle cx="70" cy="40" r="1.5" fill="#ca8a04"/>
</svg>
`);

const SVG_VINTAGE_ROSE = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <path d="M50 95 C49 78 52 62 50 48" stroke="#15803d" stroke-width="2" stroke-linecap="round"/>
  <!-- Leaves -->
  <path d="M51 72 C65 68 72 58 68 50 C58 54 52 64 51 72 Z" fill="#16a34a" fill-opacity="0.4" stroke="#15803d" stroke-width="1.5"/>
  <path d="M49 80 C35 78 28 68 32 60 C42 62 48 72 49 80 Z" fill="#16a34a" fill-opacity="0.4" stroke="#15803d" stroke-width="1.5"/>
  <!-- Rose Blossom Petals -->
  <circle cx="50" cy="32" r="22" fill="#be123c" fill-opacity="0.15" stroke="#e11d48" stroke-width="1.5"/>
  <path d="M36 32 C36 20 64 20 64 32 C64 44 36 44 36 32 Z" fill="#f43f5e" fill-opacity="0.5" stroke="#be123c" stroke-width="1.5"/>
  <path d="M42 28 C42 22 58 22 58 28 C58 36 42 36 42 28 Z" fill="#fda4af" stroke="#be123c" stroke-width="1.2"/>
  <circle cx="50" cy="28" r="4" fill="#881337"/>
</svg>
`);

const SVG_LAUREL_WREATH = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- Left Laurel Branch -->
  <path d="M48 88 C30 84 16 66 16 48 C16 30 30 16 46 12" stroke="#d97706" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M22 68 C14 62 14 52 24 54 Z" fill="#d97706" fill-opacity="0.35" stroke="#d97706" stroke-width="1"/>
  <path d="M18 50 C10 44 12 34 20 38 Z" fill="#d97706" fill-opacity="0.4" stroke="#d97706" stroke-width="1"/>
  <path d="M22 34 C16 26 22 18 28 24 Z" fill="#d97706" fill-opacity="0.45" stroke="#d97706" stroke-width="1"/>
  <path d="M34 20 C30 12 40 8 44 16 Z" fill="#d97706" fill-opacity="0.5" stroke="#d97706" stroke-width="1"/>
  <!-- Right Laurel Branch -->
  <path d="M52 88 C70 84 84 66 84 48 C84 30 70 16 54 12" stroke="#d97706" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M78 68 C86 62 86 52 76 54 Z" fill="#d97706" fill-opacity="0.35" stroke="#d97706" stroke-width="1"/>
  <path d="M82 50 C90 44 88 34 80 38 Z" fill="#d97706" fill-opacity="0.4" stroke="#d97706" stroke-width="1"/>
  <path d="M78 34 C84 26 78 18 72 24 Z" fill="#d97706" fill-opacity="0.45" stroke="#d97706" stroke-width="1"/>
  <path d="M66 20 C70 12 60 8 56 16 Z" fill="#d97706" fill-opacity="0.5" stroke="#d97706" stroke-width="1"/>
  <!-- Center Star -->
  <circle cx="50" cy="90" r="3" fill="#d97706"/>
</svg>
`);

const SVG_SAKURA_BLOSSOM = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- 5 Petals -->
  <g transform="translate(50,50)">
    <path d="M0 -8 C-10 -22 -16 -36 0 -44 C16 -36 10 -22 0 -8 Z" fill="#fbcfe8" stroke="#db2777" stroke-width="1.2"/>
    <path d="M0 -8 C-10 -22 -16 -36 0 -44 C16 -36 10 -22 0 -8 Z" fill="#fbcfe8" stroke="#db2777" stroke-width="1.2" transform="rotate(72)"/>
    <path d="M0 -8 C-10 -22 -16 -36 0 -44 C16 -36 10 -22 0 -8 Z" fill="#fbcfe8" stroke="#db2777" stroke-width="1.2" transform="rotate(144)"/>
    <path d="M0 -8 C-10 -22 -16 -36 0 -44 C16 -36 10 -22 0 -8 Z" fill="#fbcfe8" stroke="#db2777" stroke-width="1.2" transform="rotate(216)"/>
    <path d="M0 -8 C-10 -22 -16 -36 0 -44 C16 -36 10 -22 0 -8 Z" fill="#fbcfe8" stroke="#db2777" stroke-width="1.2" transform="rotate(288)"/>
    <!-- Pistils -->
    <circle cx="0" cy="0" r="7" fill="#f472b6" stroke="#9d174d" stroke-width="1"/>
    <circle cx="0" cy="-6" r="1.5" fill="#9d174d"/>
    <circle cx="5.5" cy="-2" r="1.5" fill="#9d174d"/>
    <circle cx="3.5" cy="5" r="1.5" fill="#9d174d"/>
    <circle cx="-3.5" cy="5" r="1.5" fill="#9d174d"/>
    <circle cx="-5.5" cy="-2" r="1.5" fill="#9d174d"/>
  </g>
</svg>
`);

const SVG_GOLDEN_SUNFLOWER = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <g transform="translate(50,50)">
    <!-- Radiating Petals -->
    ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(deg => `
      <path d="M0 -15 C-6 -26 -5 -40 0 -46 C5 -40 6 -26 0 -15 Z" fill="#f59e0b" stroke="#d97706" stroke-width="1" transform="rotate(${deg})"/>
    `).join('')}
    <!-- Center disk -->
    <circle cx="0" cy="0" r="16" fill="#78350f" stroke="#451a03" stroke-width="1.5"/>
    <circle cx="0" cy="0" r="10" fill="#451a03"/>
    <circle cx="0" cy="0" r="4" fill="#fbbf24" fill-opacity="0.6"/>
  </g>
</svg>
`);

const SVG_AUTUMN_MAPLE = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- Maple Leaf Contour -->
  <path d="M50 88 L50 70 M50 70 C36 68 20 54 12 40 C22 42 26 36 24 26 C34 32 38 30 42 20 C46 28 50 12 50 8 C50 12 54 28 58 20 C62 30 66 32 76 26 C74 36 78 42 88 40 C80 54 64 68 50 70 Z" 
    fill="#ea580c" fill-opacity="0.3" stroke="#c2410c" stroke-width="2" stroke-linejoin="round"/>
  <!-- Leaf Veins -->
  <path d="M50 70 L50 20 M50 56 L30 36 M50 56 L70 36 M50 44 L38 26 M50 44 L62 26" stroke="#9a3412" stroke-width="1.2" stroke-linecap="round"/>
  <!-- Stem -->
  <path d="M50 70 C50 80 52 90 54 94" stroke="#7c2d12" stroke-width="2" stroke-linecap="round"/>
</svg>
`);

// ----------------------------------------------------
// 2. CELEBRATION & PARTY
// ----------------------------------------------------

const SVG_TIERED_CAKE = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- Cake Base Plate -->
  <ellipse cx="50" cy="88" rx="42" ry="5" fill="#ca8a04" fill-opacity="0.4" stroke="#ca8a04" stroke-width="1.5"/>
  <!-- Tier 1 (Bottom) -->
  <rect x="18" y="60" width="64" height="25" rx="3" fill="#fdf2f8" stroke="#be185d" stroke-width="1.5"/>
  <path d="M18 68 Q34 74 50 68 Q66 74 82 68" stroke="#f472b6" stroke-width="2" fill="none"/>
  <!-- Tier 2 (Middle) -->
  <rect x="28" y="40" width="44" height="20" rx="3" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <path d="M28 47 Q50 53 72 47" stroke="#eab308" stroke-width="2" fill="none"/>
  <!-- Tier 3 (Top) -->
  <rect x="38" y="24" width="24" height="16" rx="2" fill="#fff1f2" stroke="#e11d48" stroke-width="1.5"/>
  <path d="M38 30 Q50 34 62 30" stroke="#f43f5e" stroke-width="1.5" fill="none"/>
  <!-- Candle -->
  <rect x="48.5" y="12" width="3" height="12" fill="#ca8a04"/>
  <!-- Candle Flame -->
  <path d="M50 4 C47 8 47 11 50 12 C53 11 53 8 50 4 Z" fill="#f59e0b" stroke="#d97706" stroke-width="0.8"/>
  <circle cx="50" cy="9" r="1.5" fill="#fef08a"/>
</svg>
`);

const SVG_CHAMPAGNE_FLUTES = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- Left Glass (tilted right) -->
  <g transform="translate(38,55) rotate(14)">
    <path d="M-8 -38 C-8 -15 8 -15 8 -38 Z" fill="#fef08a" fill-opacity="0.45" stroke="#ca8a04" stroke-width="1.5"/>
    <line x1="0" y1="-15" x2="0" y2="24" stroke="#ca8a04" stroke-width="1.5"/>
    <ellipse cx="0" cy="24" rx="10" ry="2.5" fill="#ca8a04" fill-opacity="0.5" stroke="#ca8a04" stroke-width="1.2"/>
  </g>
  <!-- Right Glass (tilted left) -->
  <g transform="translate(62,55) rotate(-14)">
    <path d="M-8 -38 C-8 -15 8 -15 8 -38 Z" fill="#fef08a" fill-opacity="0.45" stroke="#ca8a04" stroke-width="1.5"/>
    <line x1="0" y1="-15" x2="0" y2="24" stroke="#ca8a04" stroke-width="1.5"/>
    <ellipse cx="0" cy="24" rx="10" ry="2.5" fill="#ca8a04" fill-opacity="0.5" stroke="#ca8a04" stroke-width="1.2"/>
  </g>
  <!-- Toast Clink Sparkles -->
  <circle cx="50" cy="18" r="2.5" fill="#f59e0b"/>
  <circle cx="44" cy="14" r="1.5" fill="#ca8a04"/>
  <circle cx="56" cy="14" r="1.5" fill="#ca8a04"/>
  <circle cx="50" cy="10" r="1.2" fill="#ca8a04"/>
</svg>
`);

const SVG_CONFETTI_BURST = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- Popper base -->
  <path d="M20 80 L35 48 L52 65 Z" fill="#f43f5e" stroke="#be123c" stroke-width="1.5"/>
  <ellipse cx="43.5" cy="56.5" rx="12" ry="4" transform="rotate(-45 43.5 56.5)" fill="#ca8a04" stroke="#a16207" stroke-width="1"/>
  <!-- Flying Streamers -->
  <path d="M48 48 Q60 30 75 32 T90 20" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round" fill="none"/>
  <path d="M42 42 Q48 18 68 14 T84 8" stroke="#3b82f6" stroke-width="2.2" stroke-linecap="round" fill="none"/>
  <path d="M38 48 Q28 26 42 16" stroke="#10b981" stroke-width="2" stroke-linecap="round" fill="none"/>
  <!-- Confetti bits -->
  <rect x="68" y="26" width="5" height="5" rx="1" fill="#ec4899" transform="rotate(25 70 28)"/>
  <rect x="52" y="16" width="6" height="4" rx="1" fill="#8b5cf6" transform="rotate(-30 55 18)"/>
  <circle cx="78" cy="42" r="3" fill="#f59e0b"/>
  <circle cx="62" cy="38" r="2.5" fill="#10b981"/>
  <circle cx="86" cy="14" r="2.5" fill="#f43f5e"/>
</svg>
`);

const SVG_SILK_GIFT_BOX = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- Box Base -->
  <rect x="22" y="44" width="56" height="46" rx="4" fill="#be123c" fill-opacity="0.9" stroke="#9f1239" stroke-width="1.5"/>
  <!-- Box Lid -->
  <rect x="18" y="34" width="64" height="13" rx="3" fill="#e11d48" stroke="#be123c" stroke-width="1.5"/>
  <!-- Vertical Gold Ribbon -->
  <rect x="45" y="34" width="10" height="56" fill="#fbbf24" stroke="#d97706" stroke-width="0.8"/>
  <!-- Horizontal Gold Ribbon on Base -->
  <rect x="22" y="62" width="56" height="10" fill="#fbbf24" stroke="#d97706" stroke-width="0.8"/>
  <!-- Bow -->
  <path d="M50 34 C36 20 32 8 46 16 C50 20 50 30 50 34 Z" fill="#f59e0b" stroke="#d97706" stroke-width="1.2"/>
  <path d="M50 34 C64 20 68 8 54 16 C50 20 50 30 50 34 Z" fill="#f59e0b" stroke="#d97706" stroke-width="1.2"/>
  <circle cx="50" cy="34" r="4.5" fill="#fbbf24" stroke="#d97706" stroke-width="1"/>
</svg>
`);

// ----------------------------------------------------
// 3. WAX SEALS & MEDALLIONS
// ----------------------------------------------------

const SVG_CRIMSON_WAX_SEAL = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- Wavy Wax Edge -->
  <path d="M50 6 C62 4 72 12 80 20 C88 28 96 38 94 50 C92 62 86 72 78 80 C70 88 58 94 48 94 C36 94 24 88 16 80 C8 72 4 60 6 48 C8 36 14 26 22 18 C30 10 38 8 50 6 Z" 
    fill="#881337" stroke="#4c0519" stroke-width="2"/>
  <!-- Inner Rim -->
  <circle cx="50" cy="50" r="32" fill="#9f1239" stroke="#fda4af" stroke-width="1.5" stroke-opacity="0.5"/>
  <!-- Embossed Heart Motif -->
  <path d="M50 66 C50 66 32 54 32 42 C32 34 38 28 46 30 C50 32 50 34 50 34 C50 34 50 32 54 30 C62 28 68 34 68 42 C68 54 50 66 50 66 Z" 
    fill="#be123c" stroke="#fecdd3" stroke-width="1.8"/>
</svg>
`);

const SVG_ROYAL_CROWN = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- Crown Base Band -->
  <rect x="18" y="70" width="64" height="12" rx="2" fill="#ca8a04" stroke="#854d0e" stroke-width="1.5"/>
  <circle cx="26" cy="76" r="2" fill="#ffffff"/>
  <circle cx="38" cy="76" r="2.5" fill="#be123c"/>
  <circle cx="50" cy="76" r="3" fill="#ffffff"/>
  <circle cx="62" cy="76" r="2.5" fill="#be123c"/>
  <circle cx="74" cy="76" r="2" fill="#ffffff"/>
  <!-- Crown Peaks -->
  <path d="M18 70 L20 40 L36 56 L50 28 L64 56 L80 40 L82 70 Z" fill="#eab308" fill-opacity="0.9" stroke="#854d0e" stroke-width="1.8"/>
  <!-- Peak Jewels -->
  <circle cx="20" cy="38" r="3" fill="#fef08a" stroke="#854d0e" stroke-width="1"/>
  <circle cx="50" cy="26" r="4" fill="#fef08a" stroke="#854d0e" stroke-width="1"/>
  <circle cx="80" cy="38" r="3" fill="#fef08a" stroke="#854d0e" stroke-width="1"/>
</svg>
`);

const SVG_CELESTIAL_CRESCENT = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- Crescent Moon -->
  <path d="M52 14 C30 14 14 30 14 52 C14 74 30 90 52 90 C42 80 36 66 36 52 C36 38 42 24 52 14 Z" 
    fill="#ca8a04" fill-opacity="0.3" stroke="#ca8a04" stroke-width="2"/>
  <!-- Orbiting Star 1 -->
  <g transform="translate(64,36)">
    <path d="M0 -14 L3 -4 L13 -4 L5 2 L8 12 L0 6 L-8 12 L-5 2 L-13 -4 L-3 -4 Z" fill="#eab308" stroke="#ca8a04" stroke-width="1"/>
  </g>
  <!-- Orbiting Star 2 -->
  <circle cx="76" cy="62" r="3.5" fill="#fef08a" stroke="#ca8a04" stroke-width="1"/>
  <circle cx="58" cy="72" r="2" fill="#ca8a04"/>
</svg>
`);

const SVG_GOLDEN_STARS = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- Center Large Star -->
  <polygon points="50,15 54,35 74,38 58,50 63,70 50,57 37,70 42,50 26,38 46,35" fill="#fbbf24" stroke="#d97706" stroke-width="1.2"/>
  <!-- Top Right Small Star -->
  <polygon points="78,16 80,24 88,25 81,30 83,38 78,33 73,38 75,30 68,25 76,24" fill="#fef08a" stroke="#d97706" stroke-width="0.8"/>
  <!-- Bottom Left Small Star -->
  <polygon points="22,60 24,68 32,69 25,74 27,82 22,77 17,82 19,74 12,69 20,68" fill="#fde047" stroke="#d97706" stroke-width="0.8"/>
  <!-- Sparkle dots -->
  <circle cx="28" cy="22" r="2" fill="#fef08a"/>
  <circle cx="74" cy="68" r="2.5" fill="#fef08a"/>
  <circle cx="48" cy="85" r="1.5" fill="#fbbf24"/>
</svg>
`);

// ----------------------------------------------------
// 4. LOVE, KEEPSAKES & MILESTONES
// ----------------------------------------------------

const SVG_WEDDING_RINGS = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- Left Ring -->
  <circle cx="40" cy="54" r="22" stroke="#ca8a04" stroke-width="4" fill="none"/>
  <!-- Right Ring (Interlocking) -->
  <circle cx="60" cy="54" r="22" stroke="#eab308" stroke-width="4" fill="none"/>
  <!-- Diamond on Right Ring -->
  <g transform="translate(60,32)">
    <polygon points="0,-12 8,-4 0,4 -8,-4" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
    <line x1="-8" y1="-4" x2="8" y2="-4" stroke="#0284c7" stroke-width="0.8"/>
  </g>
</svg>
`);

const SVG_PEACE_DOVE = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- Flying Dove Silhouette -->
  <path d="M18 48 C22 40 32 34 42 36 C48 24 60 14 74 16 C68 28 62 38 58 44 C66 42 78 44 86 52 C74 54 62 58 54 64 C48 72 44 84 40 88 C40 76 36 68 28 64 C20 60 16 54 18 48 Z" 
    fill="#f8fafc" stroke="#64748b" stroke-width="1.8" stroke-linejoin="round"/>
  <!-- Beak Olive Sprig -->
  <path d="M86 52 C92 50 94 48 98 48" stroke="#15803d" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M92 47 C94 42 98 42 96 46 Z" fill="#22c55e" stroke="#15803d" stroke-width="0.8"/>
</svg>
`);

const SVG_GRADUATION_CAP = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- Cap Rhombus Top -->
  <polygon points="50,22 88,40 50,58 12,40" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
  <!-- Cap Skull Base -->
  <path d="M26 48 L26 64 C26 74 74 74 74 64 L74 48" fill="#334155" stroke="#0f172a" stroke-width="1.8"/>
  <!-- Golden Tassel -->
  <circle cx="50" cy="40" r="3" fill="#ca8a04"/>
  <path d="M50 40 Q72 44 76 68" stroke="#ca8a04" stroke-width="2" fill="none"/>
  <rect x="74" y="68" width="4" height="12" rx="1" fill="#eab308" stroke="#a16207" stroke-width="0.8"/>
</svg>
`);

const SVG_VICTORY_TROPHY = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- Cup Body -->
  <path d="M28 20 L72 20 C72 50 62 64 50 64 C38 64 28 50 28 20 Z" fill="#eab308" stroke="#854d0e" stroke-width="2"/>
  <!-- Left Handle -->
  <path d="M28 26 C16 26 14 46 29 48" stroke="#ca8a04" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <!-- Right Handle -->
  <path d="M72 26 C84 26 86 46 71 48" stroke="#ca8a04" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <!-- Stem & Base -->
  <rect x="46" y="64" width="8" height="14" fill="#ca8a04" stroke="#854d0e" stroke-width="1.5"/>
  <rect x="30" y="78" width="40" height="12" rx="2" fill="#1e293b" stroke="#0f172a" stroke-width="1.5"/>
  <circle cx="50" cy="38" r="6" fill="#fef08a" stroke="#854d0e" stroke-width="1"/>
</svg>
`);

const SVG_DIYA_LAMP = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- Brass Clay Base -->
  <path d="M18 56 C24 78 76 78 82 56 C74 60 62 62 50 62 C38 62 26 60 18 56 Z" 
    fill="#b45309" stroke="#78350f" stroke-width="2"/>
  <ellipse cx="50" cy="56" rx="32" ry="7" fill="#d97706" stroke="#92400e" stroke-width="1.5"/>
  <!-- Flame -->
  <path d="M50 14 C40 28 42 42 50 48 C58 42 60 28 50 14 Z" fill="#f59e0b" stroke="#b45309" stroke-width="1"/>
  <path d="M50 24 C45 32 46 40 50 44 C54 40 55 32 50 24 Z" fill="#fef08a"/>
</svg>
`);

const SVG_COZY_COFFEE = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- Saucer -->
  <ellipse cx="50" cy="84" rx="36" ry="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/>
  <!-- Cup Body -->
  <path d="M24 38 L28 72 C28 78 72 78 72 72 L76 38 Z" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
  <!-- Cup Handle -->
  <path d="M74 44 C84 44 86 64 72 64" stroke="#64748b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <!-- Coffee Surface -->
  <ellipse cx="50" cy="38" rx="26" ry="6" fill="#78350f" stroke="#451a03" stroke-width="1.5"/>
  <!-- Steam Curves -->
  <path d="M42 26 C40 18 46 14 44 8" stroke="#cbd5e1" stroke-width="1.8" stroke-linecap="round" fill="none"/>
  <path d="M52 28 C50 18 56 12 54 6" stroke="#cbd5e1" stroke-width="1.8" stroke-linecap="round" fill="none"/>
</svg>
`);

const SVG_FOUR_LEAF_CLOVER = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <g transform="translate(50,46)">
    <!-- 4 Heart Leaves -->
    <path d="M0 0 C-10 -18 -26 -12 -16 0 C-26 12 -10 18 0 0 Z" fill="#15803d" stroke="#166534" stroke-width="1.2" transform="rotate(0)"/>
    <path d="M0 0 C-10 -18 -26 -12 -16 0 C-26 12 -10 18 0 0 Z" fill="#16a34a" stroke="#166534" stroke-width="1.2" transform="rotate(90)"/>
    <path d="M0 0 C-10 -18 -26 -12 -16 0 C-26 12 -10 18 0 0 Z" fill="#15803d" stroke="#166534" stroke-width="1.2" transform="rotate(180)"/>
    <path d="M0 0 C-10 -18 -26 -12 -16 0 C-26 12 -10 18 0 0 Z" fill="#16a34a" stroke="#166534" stroke-width="1.2" transform="rotate(270)"/>
    <circle cx="0" cy="0" r="3" fill="#22c55e"/>
  </g>
  <!-- Stem -->
  <path d="M50 46 C50 68 56 86 64 90" stroke="#15803d" stroke-width="2.2" stroke-linecap="round" fill="none"/>
</svg>
`);

const SVG_AUTUMN_PUMPKIN = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- Pumpkin Stem -->
  <path d="M50 24 C50 14 55 10 60 8 C57 14 54 18 52 24 Z" fill="#15803d" stroke="#14532d" stroke-width="1.2"/>
  <!-- Pumpkin Segments -->
  <ellipse cx="50" cy="58" rx="36" ry="32" fill="#ea580c" stroke="#c2410c" stroke-width="2"/>
  <ellipse cx="50" cy="58" rx="26" ry="33" fill="#f97316" stroke="#c2410c" stroke-width="1.8"/>
  <ellipse cx="50" cy="58" rx="14" ry="33.5" fill="#fb923c" stroke="#c2410c" stroke-width="1.5"/>
  <!-- Decorative Star Sparks -->
  <path d="M38 46 L40 50 L44 50 L41 53 L42 57 L38 54 L34 57 L35 53 L32 50 L36 50 Z" fill="#fef08a"/>
  <path d="M62 46 L64 50 L68 50 L65 53 L66 57 L62 54 L58 57 L59 53 L56 50 L60 50 Z" fill="#fef08a"/>
  <path d="M42 66 Q50 74 58 66 Q50 70 42 66 Z" fill="#451a03"/>
</svg>
`);

const SVG_MIDNIGHT_BAT = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- Bat Wings -->
  <path d="M50 44 C42 22 24 22 10 32 C14 42 22 46 28 42 C28 54 38 58 50 56 C62 58 72 54 72 42 C78 46 86 42 90 32 C76 22 58 22 50 44 Z" fill="#312e81" stroke="#818cf8" stroke-width="1.8"/>
  <path d="M50 48 C44 32 30 32 18 40 C22 46 28 48 32 46 C34 54 42 56 50 54 C58 56 66 54 68 46 C72 48 78 46 82 40 C70 32 56 32 50 48 Z" fill="#4338ca"/>
  <!-- Bat Ears and Head -->
  <polygon points="46,42 43,32 48,37" fill="#6366f1"/>
  <polygon points="54,42 57,32 52,37" fill="#6366f1"/>
  <circle cx="50" cy="42" r="6" fill="#1e1b4b"/>
  <circle cx="48" cy="41" r="1.2" fill="#fbbf24"/>
  <circle cx="52" cy="41" r="1.2" fill="#fbbf24"/>
</svg>
`);

const SVG_PARTY_BALLOONS = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- Strings -->
  <path d="M38 58 Q46 72 50 94" stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round"/>
  <path d="M62 58 Q54 72 50 94" stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round"/>
  <path d="M50 50 L50 94" stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round"/>
  <!-- Left Balloon (Coral Pink) -->
  <ellipse cx="38" cy="38" rx="16" ry="20" fill="#f43f5e" stroke="#be123c" stroke-width="1.5"/>
  <path d="M30 26 Q36 24 38 32" stroke="#fda4af" stroke-width="1.5" stroke-linecap="round"/>
  <polygon points="36,58 40,58 38,61" fill="#be123c"/>
  <!-- Right Balloon (Ocean Cyan) -->
  <ellipse cx="62" cy="40" rx="16" ry="20" fill="#0ea5e9" stroke="#0369a1" stroke-width="1.5"/>
  <path d="M54 28 Q60 26 62 34" stroke="#7dd3fc" stroke-width="1.5" stroke-linecap="round"/>
  <polygon points="60,60 64,60 62,63" fill="#0369a1"/>
  <!-- Center Balloon (Gold Amber) -->
  <ellipse cx="50" cy="30" rx="18" ry="22" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
  <path d="M42 16 Q48 14 50 24" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round"/>
  <polygon points="48,52 52,52 50,55" fill="#b45309"/>
</svg>
`);

const SVG_WAX_SEAL_GOLD = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <path d="M50 6 C74 4 94 22 92 48 C94 74 74 94 50 92 C24 94 6 74 8 48 C6 24 24 4 50 6 Z" fill="#b45309" stroke="#78350f" stroke-width="2"/>
  <circle cx="50" cy="50" r="34" fill="#d97706" stroke="#fef08a" stroke-width="1.5"/>
  <circle cx="50" cy="50" r="30" fill="#f59e0b" stroke="#78350f" stroke-width="1" stroke-dasharray="2 3"/>
  <!-- Fleur-de-lis Crest -->
  <path d="M50 26 C47 36 43 42 50 64 C57 42 53 36 50 26 Z" fill="#78350f"/>
  <path d="M50 48 C42 42 32 46 34 54 C36 60 44 62 50 64 C44 62 36 60 34 54 C32 46 42 42 50 48 Z" fill="#78350f"/>
  <path d="M50 48 C58 42 68 46 66 54 C64 60 56 62 50 64 C56 62 64 60 66 54 C68 46 58 42 50 48 Z" fill="#78350f"/>
  <rect x="42" y="62" width="16" height="3" rx="1.5" fill="#78350f"/>
</svg>
`);

const SVG_LAVENDER_SPRIG = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <path d="M50 92 C49 70 51 45 50 14" stroke="#15803d" stroke-width="2" stroke-linecap="round"/>
  <!-- Lavender blossoms -->
  <ellipse cx="44" cy="22" rx="4" ry="6" fill="#8b5cf6" stroke="#6d28d9" stroke-width="1"/>
  <ellipse cx="56" cy="22" rx="4" ry="6" fill="#8b5cf6" stroke="#6d28d9" stroke-width="1"/>
  <ellipse cx="50" cy="16" rx="4" ry="6" fill="#a78bfa" stroke="#6d28d9" stroke-width="1"/>
  <ellipse cx="43" cy="34" rx="4.5" ry="6.5" fill="#7c3aed" stroke="#5b21b6" stroke-width="1"/>
  <ellipse cx="57" cy="34" rx="4.5" ry="6.5" fill="#7c3aed" stroke="#5b21b6" stroke-width="1"/>
  <ellipse cx="42" cy="46" rx="5" ry="7" fill="#8b5cf6" stroke="#6d28d9" stroke-width="1"/>
  <ellipse cx="58" cy="46" rx="5" ry="7" fill="#8b5cf6" stroke="#6d28d9" stroke-width="1"/>
  <ellipse cx="43" cy="58" rx="4.5" ry="6.5" fill="#7c3aed" stroke="#5b21b6" stroke-width="1"/>
  <ellipse cx="57" cy="58" rx="4.5" ry="6.5" fill="#7c3aed" stroke="#5b21b6" stroke-width="1"/>
  <!-- Green leaves -->
  <path d="M50 72 C38 68 34 58 40 52 C46 58 49 66 50 72 Z" fill="#16a34a" stroke="#15803d" stroke-width="1"/>
  <path d="M50 76 C62 72 66 62 60 56 C54 62 51 70 50 76 Z" fill="#16a34a" stroke="#15803d" stroke-width="1"/>
</svg>
`);

const SVG_PILLAR_CANDLE = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- Candle Holder Base -->
  <path d="M24 88 C32 84 68 84 76 88 L78 92 C68 94 32 94 22 92 Z" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>
  <rect x="42" y="80" width="16" height="8" rx="2" fill="#d97706" stroke="#78350f" stroke-width="1.2"/>
  <!-- Candle Body -->
  <rect x="36" y="38" width="28" height="42" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <ellipse cx="50" cy="38" rx="14" ry="4" fill="#fffbeb" stroke="#d97706" stroke-width="1"/>
  <!-- Wick -->
  <line x1="50" y1="36" x2="50" y2="28" stroke="#451a03" stroke-width="1.8" stroke-linecap="round"/>
  <!-- Candle Flame -->
  <ellipse cx="50" cy="20" rx="10" ry="14" fill="#f59e0b" fill-opacity="0.3"/>
  <path d="M50 10 C46 18 43 24 50 28 C57 24 54 18 50 10 Z" fill="#ea580c" stroke="#fef08a" stroke-width="1.2"/>
  <path d="M50 16 C48 20 46 24 50 26 C54 24 52 20 50 16 Z" fill="#fef08a"/>
</svg>
`);

const SVG_GARDEN_BUTTERFLY = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- Left Upper Wing -->
  <path d="M48 46 C34 20 12 24 14 44 C16 56 34 54 48 48 Z" fill="#f97316" stroke="#c2410c" stroke-width="1.5"/>
  <circle cx="28" cy="38" r="4" fill="#fef08a"/>
  <!-- Right Upper Wing -->
  <path d="M52 46 C66 20 88 24 86 44 C84 56 66 54 52 48 Z" fill="#f97316" stroke="#c2410c" stroke-width="1.5"/>
  <circle cx="72" cy="38" r="4" fill="#fef08a"/>
  <!-- Left Lower Wing -->
  <path d="M48 50 C36 54 22 62 26 76 C32 84 46 72 48 54 Z" fill="#ea580c" stroke="#9a3412" stroke-width="1.5"/>
  <circle cx="34" cy="68" r="3" fill="#fef08a"/>
  <!-- Right Lower Wing -->
  <path d="M52 50 C64 54 78 62 74 76 C68 84 54 72 52 54 Z" fill="#ea580c" stroke="#9a3412" stroke-width="1.5"/>
  <circle cx="66" cy="68" r="3" fill="#fef08a"/>
  <!-- Butterfly Body -->
  <ellipse cx="50" cy="50" rx="3.5" ry="18" fill="#1c1917"/>
  <!-- Antennae -->
  <path d="M49 34 Q42 22 36 22" stroke="#1c1917" stroke-width="1.2" stroke-linecap="round" fill="none"/>
  <path d="M51 34 Q58 22 64 22" stroke="#1c1917" stroke-width="1.2" stroke-linecap="round" fill="none"/>
  <circle cx="36" cy="22" r="1.5" fill="#1c1917"/>
  <circle cx="64" cy="22" r="1.5" fill="#1c1917"/>
</svg>
`);

const SVG_MUSIC_CLEF = svgToUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
  <!-- Treble Clef Golden Art -->
  <path d="M52 14 C48 14 44 24 48 36 C52 46 64 54 62 66 C60 76 48 80 40 76 C34 72 32 64 38 58 C44 54 52 58 50 64 C48 68 44 68 42 66" stroke="#ca8a04" stroke-width="2.5" stroke-linecap="round" fill="none"/>
  <path d="M50 10 L50 82 C50 88 44 92 38 90 C32 88 32 80 38 78 C44 76 50 80 50 82" stroke="#ca8a04" stroke-width="2.5" stroke-linecap="round" fill="none"/>
  <circle cx="38" cy="84" r="3" fill="#ca8a04"/>
  <!-- Music Note accents -->
  <circle cx="74" cy="30" r="4" fill="#eab308"/>
  <line x1="78" y1="30" x2="78" y2="16" stroke="#ca8a04" stroke-width="2"/>
  <circle cx="22" cy="40" r="3.5" fill="#eab308"/>
  <line x1="25.5" y1="40" x2="25.5" y2="28" stroke="#ca8a04" stroke-width="1.8"/>
</svg>
`);

// ----------------------------------------------------
// EXPORTED BESPOKE ASSET REGISTRY
// ----------------------------------------------------

export const BESPOKE_STICKER_ASSETS: BespokeAsset[] = [
  // Glowing Wish Collection (40 Luminous Wish Card Icons)
  ...GLOWING_GRAPHICS_LIST.map((item) => ({
    id: item.id,
    label: item.label,
    category: 'glowing' as const,
    dataUri: item.url,
    defaultWidth: item.defaultWidth,
    defaultHeight: item.defaultHeight
  })),

  // Botanicals
  { id: 'art_vintage_rose', label: 'English Garden Rose', category: 'botanical', dataUri: SVG_VINTAGE_ROSE, defaultWidth: 52, defaultHeight: 52 },
  { id: 'art_laurel_wreath', label: 'Golden Laurel Wreath', category: 'botanical', dataUri: SVG_LAUREL_WREATH, defaultWidth: 52, defaultHeight: 52 },
  { id: 'art_sakura_blossom', label: 'Sakura Cherry Blossom', category: 'botanical', dataUri: SVG_SAKURA_BLOSSOM, defaultWidth: 50, defaultHeight: 50 },
  { id: 'art_golden_sunflower', label: 'Botanical Sunflower', category: 'botanical', dataUri: SVG_GOLDEN_SUNFLOWER, defaultWidth: 52, defaultHeight: 52 },
  { id: 'art_autumn_maple', label: 'Autumn Sugar Maple', category: 'botanical', dataUri: SVG_AUTUMN_MAPLE, defaultWidth: 50, defaultHeight: 50 },
  { id: 'art_gold_eucalyptus', label: 'Gilded Laurel Wreath', category: 'botanical', dataUri: SVG_GOLDEN_EUCALYPTUS, defaultWidth: 52, defaultHeight: 52 },
  { id: 'art_lavender_sprig', label: 'Botanical Lavender', category: 'botanical', dataUri: SVG_LAVENDER_SPRIG, defaultWidth: 48, defaultHeight: 48 },
  { id: 'art_lucky_clover', label: 'Four Leaf Clover', category: 'botanical', dataUri: SVG_FOUR_LEAF_CLOVER, defaultWidth: 48, defaultHeight: 48 },

  // Celebration
  { id: 'art_tiered_cake', label: 'Artisan Birthday Cake', category: 'celebration', dataUri: SVG_TIERED_CAKE, defaultWidth: 54, defaultHeight: 54 },
  { id: 'art_champagne_flutes', label: 'Crystal Champagne Toast', category: 'celebration', dataUri: SVG_CHAMPAGNE_FLUTES, defaultWidth: 52, defaultHeight: 52 },
  { id: 'art_silk_gift_box', label: 'Satin Ribbon Gift Box', category: 'celebration', dataUri: SVG_SILK_GIFT_BOX, defaultWidth: 50, defaultHeight: 50 },
  { id: 'art_party_balloons', label: 'Pearlescent Party Balloons', category: 'celebration', dataUri: SVG_PARTY_BALLOONS, defaultWidth: 52, defaultHeight: 52 },
  { id: 'art_confetti_burst', label: 'Confetti Party Cannon', category: 'celebration', dataUri: SVG_CONFETTI_BURST, defaultWidth: 52, defaultHeight: 52 },
  { id: 'art_music_clef', label: 'Golden Treble Clef', category: 'celebration', dataUri: SVG_MUSIC_CLEF, defaultWidth: 50, defaultHeight: 50 },

  // Wax Seals & Medallions
  { id: 'art_crimson_wax_seal', label: 'Crimson Heart Wax Seal', category: 'wax_seals', dataUri: SVG_CRIMSON_WAX_SEAL, defaultWidth: 48, defaultHeight: 48 },
  { id: 'art_wax_seal_gold', label: 'Imperial Gold Seal', category: 'wax_seals', dataUri: SVG_WAX_SEAL_GOLD, defaultWidth: 50, defaultHeight: 50 },
  { id: 'art_royal_crown', label: 'Royal Monogram Crown', category: 'wax_seals', dataUri: SVG_ROYAL_CROWN, defaultWidth: 50, defaultHeight: 50 },
  { id: 'art_celestial_moon', label: 'Celestial Filigree Crescent', category: 'wax_seals', dataUri: SVG_CELESTIAL_CRESCENT, defaultWidth: 50, defaultHeight: 50 },
  { id: 'art_golden_stars', label: 'Radiant Golden Stars', category: 'wax_seals', dataUri: SVG_GOLDEN_STARS, defaultWidth: 50, defaultHeight: 50 },
  { id: 'art_pillar_candle', label: 'Ivory Pillar Candle', category: 'wax_seals', dataUri: SVG_PILLAR_CANDLE, defaultWidth: 50, defaultHeight: 50 },

  // Love & Keepsakes
  { id: 'art_wedding_rings', label: 'Diamond Wedding Rings', category: 'love', dataUri: SVG_WEDDING_RINGS, defaultWidth: 52, defaultHeight: 52 },
  { id: 'art_garden_butterfly', label: 'Watercolor Monarch Butterfly', category: 'love', dataUri: SVG_GARDEN_BUTTERFLY, defaultWidth: 50, defaultHeight: 50 },
  { id: 'art_cozy_coffee', label: 'Artisan Latte Heart Mug', category: 'love', dataUri: SVG_COZY_COFFEE, defaultWidth: 50, defaultHeight: 50 },
  { id: 'art_peace_dove', label: 'Dove of Peace & Solace', category: 'love', dataUri: SVG_PEACE_DOVE, defaultWidth: 52, defaultHeight: 52 },

  // Milestones & Seasonal
  { id: 'art_graduation_cap', label: 'Graduation Cap & Diploma', category: 'milestones', dataUri: SVG_GRADUATION_CAP, defaultWidth: 52, defaultHeight: 52 },
  { id: 'art_victory_trophy', label: 'Gold Champion Trophy', category: 'milestones', dataUri: SVG_VICTORY_TROPHY, defaultWidth: 52, defaultHeight: 52 },
  { id: 'art_festive_diya', label: 'Auspicious Clay Diya', category: 'milestones', dataUri: SVG_DIYA_LAMP, defaultWidth: 50, defaultHeight: 50 },
  { id: 'art_autumn_pumpkin', label: 'Autumn Harvest Pumpkin', category: 'milestones', dataUri: SVG_AUTUMN_PUMPKIN, defaultWidth: 50, defaultHeight: 50 },
  { id: 'art_midnight_bat', label: 'Midnight Bat', category: 'milestones', dataUri: SVG_MIDNIGHT_BAT, defaultWidth: 50, defaultHeight: 50 }
];

export const ASSET_CATEGORIES = [
  { id: 'all', label: 'All Artwork' },
  { id: 'glowing', label: '✨ Glowing Icons' },
  { id: 'celebration', label: 'Celebration' },
  { id: 'botanical', label: 'Botanicals' },
  { id: 'wax_seals', label: 'Wax Seals' },
  { id: 'love', label: 'Love & Keepsakes' },
  { id: 'milestones', label: 'Milestones & Achievements' }
] as const;

export const BESPOKE_ASSETS_MAP: Record<string, string> = {
  ...GLOWING_GRAPHICS_MAP,
  art_tiered_cake: SVG_TIERED_CAKE,
  art_champagne_flutes: SVG_CHAMPAGNE_FLUTES,
  art_silk_gift_box: SVG_SILK_GIFT_BOX,
  art_party_balloons: SVG_PARTY_BALLOONS,
  art_confetti_burst: SVG_CONFETTI_BURST,
  art_vintage_rose: SVG_VINTAGE_ROSE,
  art_laurel_wreath: SVG_LAUREL_WREATH,
  art_gold_eucalyptus: SVG_GOLDEN_EUCALYPTUS,
  art_sakura_blossom: SVG_SAKURA_BLOSSOM,
  art_golden_sunflower: SVG_GOLDEN_SUNFLOWER,
  art_autumn_maple: SVG_AUTUMN_MAPLE,
  art_lavender_sprig: SVG_LAVENDER_SPRIG,
  art_crimson_wax_seal: SVG_CRIMSON_WAX_SEAL,
  art_wax_seal_gold: SVG_WAX_SEAL_GOLD,
  art_royal_crown: SVG_ROYAL_CROWN,
  art_celestial_moon: SVG_CELESTIAL_CRESCENT,
  art_pillar_candle: SVG_PILLAR_CANDLE,
  art_golden_stars: SVG_GOLDEN_STARS,
  art_wedding_rings: SVG_WEDDING_RINGS,
  art_peace_dove: SVG_PEACE_DOVE,
  art_garden_butterfly: SVG_GARDEN_BUTTERFLY,
  art_cozy_coffee: SVG_COZY_COFFEE,
  art_graduation_cap: SVG_GRADUATION_CAP,
  art_victory_trophy: SVG_VICTORY_TROPHY,
  art_festive_diya: SVG_DIYA_LAMP,
  art_lucky_clover: SVG_FOUR_LEAF_CLOVER,
  art_autumn_pumpkin: SVG_AUTUMN_PUMPKIN,
  art_midnight_bat: SVG_MIDNIGHT_BAT,
  art_music_clef: SVG_MUSIC_CLEF
};
