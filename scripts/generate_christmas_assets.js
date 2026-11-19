import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const outDir = path.join(process.cwd(), 'public', 'assets', 'christmas');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// 1. Christmas Tree SVG
const svgTree = `<svg width="512" height="640" viewBox="0 0 160 208" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="treePineGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#15803d" />
      <stop offset="60%" stop-color="#166534" />
      <stop offset="100%" stop-color="#14532d" />
    </linearGradient>
    <linearGradient id="treePineGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#16a34a" />
      <stop offset="70%" stop-color="#15803d" />
      <stop offset="100%" stop-color="#0f3d20" />
    </linearGradient>
    <radialGradient id="starGlowGold" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="35%" stop-color="#fef08a" />
      <stop offset="70%" stop-color="#fbbf24" />
      <stop offset="100%" stop-color="#d97706" />
    </radialGradient>
    <radialGradient id="redBauble" cx="35%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#fca5a5" />
      <stop offset="30%" stop-color="#ef4444" />
      <stop offset="80%" stop-color="#991b1b" />
      <stop offset="100%" stop-color="#450a0a" />
    </radialGradient>
    <radialGradient id="goldBauble" cx="35%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#fef08a" />
      <stop offset="30%" stop-color="#f59e0b" />
      <stop offset="80%" stop-color="#b45309" />
      <stop offset="100%" stop-color="#78350f" />
    </radialGradient>
    <radialGradient id="blueBauble" cx="35%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#93c5fd" />
      <stop offset="30%" stop-color="#3b82f6" />
      <stop offset="80%" stop-color="#1d4ed8" />
      <stop offset="100%" stop-color="#172554" />
    </radialGradient>
    <linearGradient id="trunkWood" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#451a03" />
      <stop offset="50%" stop-color="#78350f" />
      <stop offset="100%" stop-color="#311302" />
    </linearGradient>
  </defs>
  <rect x="73" y="166" width="14" height="22" rx="2" fill="url(#trunkWood)" />
  <ellipse cx="80" cy="188" rx="22" ry="5" fill="#090508" opacity="0.4" />
  <path d="M80 120 L28 170 Q 42 165 52 168 Q 66 163 80 166 Q 94 163 108 168 Q 118 165 132 170 Z" fill="url(#treePineGrad1)" />
  <path d="M80 122 L34 166 Q 52 162 80 163 Q 108 162 126 166 Z" fill="url(#treePineGrad2)" opacity="0.85" />
  <path d="M80 92 L38 135 Q 52 130 64 133 Q 80 128 96 133 Q 108 130 122 135 Z" fill="url(#treePineGrad1)" />
  <path d="M80 94 L44 132 Q 62 128 80 129 Q 98 128 116 132 Z" fill="url(#treePineGrad2)" opacity="0.85" />
  <path d="M80 64 L48 102 Q 62 98 70 100 Q 80 96 90 100 Q 98 98 112 102 Z" fill="url(#treePineGrad1)" />
  <path d="M80 66 L52 100 Q 66 96 80 97 Q 94 96 108 100 Z" fill="url(#treePineGrad2)" opacity="0.85" />
  <path d="M80 34 L56 72 Q 68 68 80 70 Q 92 68 104 72 Z" fill="url(#treePineGrad1)" />
  <path d="M80 36 L60 70 Q 70 67 80 68 Q 90 67 100 70 Z" fill="url(#treePineGrad2)" opacity="0.85" />
  <circle cx="56" cy="155" r="4.5" fill="url(#redBauble)" />
  <circle cx="54.5" cy="153.5" r="1.2" fill="#ffffff" opacity="0.8" />
  <circle cx="104" cy="153" r="4.5" fill="url(#goldBauble)" />
  <circle cx="102.5" cy="151.5" r="1.2" fill="#ffffff" opacity="0.8" />
  <circle cx="80" cy="148" r="4" fill="url(#blueBauble)" />
  <circle cx="68" cy="120" r="3.5" fill="url(#goldBauble)" />
  <circle cx="92" cy="118" r="3.5" fill="url(#redBauble)" />
  <circle cx="76" cy="85" r="3" fill="url(#blueBauble)" />
  <circle cx="84" cy="55" r="2.8" fill="url(#goldBauble)" />
  <path d="M60 48 Q 80 54 100 48" stroke="#fef08a" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="2 3" opacity="0.9" fill="none" />
  <path d="M52 80 Q 80 92 108 80" stroke="#fef08a" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="2 3" opacity="0.9" fill="none" />
  <path d="M42 115 Q 80 132 118 115" stroke="#fef08a" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="2 3" opacity="0.9" fill="none" />
  <path d="M34 150 Q 80 172 126 150" stroke="#fef08a" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="2 3" opacity="0.9" fill="none" />
  <circle cx="80" cy="30" r="14" fill="url(#starGlowGold)" opacity="0.25" />
  <path d="M80 18 L83 26 L91 26 L85 31 L87 39 L80 34 L73 39 L75 31 L69 26 L77 26 Z" fill="url(#starGlowGold)" stroke="#d97706" stroke-width="0.75" />
  <circle cx="80" cy="29" r="1.5" fill="#ffffff" />
  <g transform="translate(42, 172)">
    <rect x="0" y="4" width="16" height="14" rx="1.5" fill="#dc2626" />
    <rect x="6.5" y="4" width="3" height="14" fill="#fbbf24" />
    <rect x="0" y="9.5" width="16" height="3" fill="#fbbf24" />
    <path d="M8 4 C5 0 2 3 8 4 C14 3 11 0 8 4" fill="#fbbf24" />
  </g>
  <g transform="translate(102, 174)">
    <rect x="0" y="4" width="15" height="12" rx="1.5" fill="#2563eb" />
    <rect x="6" y="4" width="3" height="12" fill="#f8fafc" />
    <rect x="0" y="8.5" width="15" height="3" fill="#f8fafc" />
    <path d="M7.5 4 C5 1 3 3 7.5 4 C12 3 10 1 7.5 4" fill="#f8fafc" />
  </g>
</svg>`;

// 2. Santa Claus SVG
const svgSanta = `<svg width="512" height="512" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="santaGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fef3c7" stop-opacity="0.4" />
      <stop offset="100%" stop-color="#fef3c7" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="santaCap" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ef4444" />
      <stop offset="60%" stop-color="#dc2626" />
      <stop offset="100%" stop-color="#991b1b" />
    </linearGradient>
    <radialGradient id="santaCheek" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#f87171" stop-opacity="0.75" />
      <stop offset="100%" stop-color="#f87171" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="santaNose" cx="40%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#fecaca" />
      <stop offset="40%" stop-color="#f87171" />
      <stop offset="100%" stop-color="#dc2626" />
    </radialGradient>
    <linearGradient id="santaBeard" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="65%" stop-color="#f8fafc" />
      <stop offset="100%" stop-color="#e2e8f0" />
    </linearGradient>
  </defs>
  <circle cx="60" cy="62" r="54" fill="url(#santaGlow)" />
  <path d="M26 112 Q60 90 94 112 L98 120 L22 120 Z" fill="url(#santaCap)" />
  <ellipse cx="60" cy="98" rx="28" ry="7" fill="#ffffff" />
  <rect x="52" y="110" width="16" height="10" rx="2" fill="#fbbf24" stroke="#d97706" stroke-width="1" />
  <rect x="55" y="112" width="10" height="6" rx="1" fill="#18181b" />
  <circle cx="60" cy="56" r="22" fill="#fed7aa" />
  <circle cx="44" cy="58" r="7.5" fill="url(#santaCheek)" />
  <circle cx="76" cy="58" r="7.5" fill="url(#santaCheek)" />
  <path d="M46 50 Q50 46 54 50" stroke="#451a03" stroke-width="2.5" stroke-linecap="round" fill="none" />
  <path d="M66 50 Q70 46 74 50" stroke="#451a03" stroke-width="2.5" stroke-linecap="round" fill="none" />
  <path d="M44 44 Q50 40 56 43" stroke="#ffffff" stroke-width="3" stroke-linecap="round" fill="none" />
  <path d="M64 43 Q70 40 76 44" stroke="#ffffff" stroke-width="3" stroke-linecap="round" fill="none" />
  <circle cx="60" cy="56" r="4.5" fill="url(#santaNose)" />
  <path d="M38 58 Q34 76 44 94 Q60 108 76 94 Q86 76 82 58 Q72 65 60 65 Q48 65 38 58 Z" fill="url(#santaBeard)" />
  <path d="M60 62 C52 56 36 62 34 68 C42 74 55 68 60 72 C65 68 78 74 86 68 C84 62 68 56 60 62 Z" fill="#ffffff" />
  <path d="M54 70 Q60 76 66 70" stroke="#be123c" stroke-width="2" stroke-linecap="round" fill="none" />
  <path d="M36 40 Q58 20 84 36 Q96 44 100 58 Q98 64 92 62 Q88 48 80 40 Q58 32 36 40 Z" fill="url(#santaCap)" />
  <rect x="32" y="34" width="56" height="12" rx="6" fill="#ffffff" />
  <circle cx="94" cy="64" r="8" fill="#ffffff" />
  <circle cx="92" cy="62" r="2.5" fill="#f8fafc" />
</svg>`;

// 3. Reindeer Rudolph SVG
const svgReindeer = `<svg width="512" height="512" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="reindeerFur" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#a16207" />
      <stop offset="50%" stop-color="#854d0e" />
      <stop offset="100%" stop-color="#713f12" />
    </linearGradient>
    <linearGradient id="goldAntlers" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fef08a" />
      <stop offset="50%" stop-color="#eab308" />
      <stop offset="100%" stop-color="#ca8a04" />
    </linearGradient>
    <radialGradient id="rudolphNose" cx="35%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#fca5a5" />
      <stop offset="35%" stop-color="#ef4444" />
      <stop offset="85%" stop-color="#b91c1c" />
      <stop offset="100%" stop-color="#7f1d1d" />
    </radialGradient>
    <radialGradient id="noseGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ef4444" stop-opacity="0.8" />
      <stop offset="50%" stop-color="#ef4444" stop-opacity="0.25" />
      <stop offset="100%" stop-color="#ef4444" stop-opacity="0" />
    </radialGradient>
  </defs>
  <g stroke="url(#goldAntlers)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <path d="M48 42 C44 26 36 18 28 14" />
    <path d="M42 30 C34 26 30 30 26 28" />
    <path d="M34 20 C28 18 26 22 22 20" />
    <path d="M72 42 C76 26 84 18 92 14" />
    <path d="M78 30 C86 26 90 30 94 28" />
    <path d="M86 20 C92 18 94 22 98 20" />
  </g>
  <ellipse cx="36" cy="48" rx="10" ry="5" transform="rotate(-30 36 48)" fill="url(#reindeerFur)" />
  <ellipse cx="36" cy="48" rx="6" ry="2.5" transform="rotate(-30 36 48)" fill="#fed7aa" />
  <ellipse cx="84" cy="48" rx="10" ry="5" transform="rotate(30 84 48)" fill="url(#reindeerFur)" />
  <ellipse cx="84" cy="48" rx="6" ry="2.5" transform="rotate(30 84 48)" fill="#fed7aa" />
  <path d="M44 42 C44 38 76 38 76 42 C82 52 82 72 74 86 C68 94 52 94 46 86 C38 72 38 52 44 42 Z" fill="url(#reindeerFur)" />
  <ellipse cx="60" cy="74" rx="15" ry="11" fill="#fef3c7" />
  <circle cx="48" cy="54" r="4.5" fill="#1c1917" />
  <circle cx="46.5" cy="52.5" r="1.5" fill="#ffffff" />
  <circle cx="72" cy="54" r="4.5" fill="#1c1917" />
  <circle cx="70.5" cy="52.5" r="1.5" fill="#ffffff" />
  <path d="M55 80 Q60 83 65 80" stroke="#78350f" stroke-width="2" stroke-linecap="round" fill="none" />
  <circle cx="60" cy="70" r="14" fill="url(#noseGlow)" />
  <circle cx="60" cy="70" r="6" fill="url(#rudolphNose)" />
  <circle cx="58" cy="68" r="2" fill="#ffffff" opacity="0.8" />
  <path d="M42 88 Q60 94 78 88 L80 98 Q60 104 40 98 Z" fill="#047857" />
  <path d="M40 98 L36 114 L46 112 L44 98 Z" fill="#dc2626" />
  <circle cx="60" cy="98" r="5" fill="#f59e0b" stroke="#b45309" stroke-width="1" />
  <path d="M58 98 L62 98" stroke="#78350f" stroke-width="1.2" />
  <circle cx="60" cy="100" r="1" fill="#78350f" />
</svg>`;

// 4. Golden Bells SVG
const svgBells = `<svg width="512" height="512" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="bellGoldL" cx="35%" cy="30%" r="65%">
      <stop offset="0%" stop-color="#fef08a" />
      <stop offset="40%" stop-color="#f59e0b" />
      <stop offset="85%" stop-color="#b45309" />
      <stop offset="100%" stop-color="#78350f" />
    </radialGradient>
  </defs>
  <path d="M22 18 C16 14 16 26 24 24" fill="#15803d" />
  <path d="M42 18 C48 14 48 26 40 24" fill="#15803d" />
  <g transform="rotate(-15 26 36)">
    <path d="M20 28 C20 20 32 20 32 28 L35 44 C37 46 38 48 34 48 L18 48 C14 48 15 46 17 44 Z" fill="url(#bellGoldL)" />
    <ellipse cx="26" cy="48" rx="8" ry="2.5" fill="#d97706" />
    <circle cx="26" cy="50" r="2.5" fill="#92400e" />
  </g>
  <g transform="rotate(15 38 36)">
    <path d="M32 28 C32 20 44 20 44 28 L47 44 C49 46 50 48 46 48 L30 48 C26 48 27 46 29 44 Z" fill="url(#bellGoldL)" />
    <ellipse cx="38" cy="48" rx="8" ry="2.5" fill="#d97706" />
    <circle cx="38" cy="50" r="2.5" fill="#92400e" />
  </g>
  <path d="M32 22 C26 14 20 22 28 25 C31 26 32 24 32 22 Z" fill="#dc2626" />
  <path d="M32 22 C38 14 44 22 36 25 C33 26 32 24 32 22 Z" fill="#dc2626" />
  <circle cx="32" cy="23" r="3.5" fill="#b91c1c" />
  <circle cx="29" cy="18" r="2" fill="#ef4444" />
  <circle cx="35" cy="18" r="2" fill="#ef4444" />
  <circle cx="32" cy="15" r="2" fill="#ef4444" />
</svg>`;

// 5. Holly Berries SVG
const svgHolly = `<svg width="512" height="512" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M16 16 C10 8 4 16 10 20 C14 22 16 18 16 16 Z" fill="#15803d" />
  <path d="M16 16 C22 8 28 16 22 20 C18 22 16 18 16 16 Z" fill="#16a34a" />
  <circle cx="14" cy="15" r="2.5" fill="#dc2626" />
  <circle cx="18" cy="15" r="2.5" fill="#ef4444" />
  <circle cx="16" cy="18" r="2.2" fill="#b91c1c" />
</svg>`;

const assets = [
  { name: 'christmas_tree', svg: svgTree, w: 512, h: 640 },
  { name: 'santa_claus', svg: svgSanta, w: 512, h: 512 },
  { name: 'reindeer_rudolph', svg: svgReindeer, w: 512, h: 512 },
  { name: 'golden_bells', svg: svgBells, w: 512, h: 512 },
  { name: 'holly_berries', svg: svgHolly, w: 512, h: 512 }
];

async function generate() {
  for (const a of assets) {
    const pngPath = path.join(outDir, `${a.name}.png`);
    const webpPath = path.join(outDir, `${a.name}.webp`);

    await sharp(Buffer.from(a.svg))
      .resize(a.w, a.h)
      .png({ quality: 100 })
      .toFile(pngPath);

    await sharp(Buffer.from(a.svg))
      .resize(a.w, a.h)
      .webp({ quality: 95 })
      .toFile(webpPath);

    console.log(`Generated ${a.name}.png and ${a.name}.webp`);
  }
}

generate().catch(err => {
  console.error('Error generating assets:', err);
  process.exit(1);
});
