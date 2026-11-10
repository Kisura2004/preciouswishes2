import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

// ICO binary generator supporting embedded PNG images
function createIco(images) {
  const count = images.length;
  const headerLen = 6;
  const dirLen = 16 * count;
  let offset = headerLen + dirLen;

  const header = Buffer.alloc(headerLen);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type 1 = icon
  header.writeUInt16LE(count, 4);

  const dirEntries = [];
  for (const img of images) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(img.width >= 256 ? 0 : img.width, 0);
    entry.writeUInt8(img.height >= 256 ? 0 : img.height, 1);
    entry.writeUInt8(0, 2); // palette
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bpp
    entry.writeUInt32LE(img.buffer.length, 8); // size
    entry.writeUInt32LE(offset, 12); // offset
    dirEntries.push(entry);
    offset += img.buffer.length;
  }

  return Buffer.concat([header, ...dirEntries, ...images.map(img => img.buffer)]);
}

// Full Luxury Stationery Envelope Logo SVG
function getLogoSvg() {
  return `<svg width="480" height="360" viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Envelope Body Gradient -->
    <linearGradient id="envBodyGrad" x1="0" y1="0" x2="120" y2="90" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#242730" />
      <stop offset="50%" stop-color="#15171d" />
      <stop offset="100%" stop-color="#0c0d11" />
    </linearGradient>

    <!-- Top Flap Gradient -->
    <linearGradient id="envTopFlapGrad" x1="60" y1="3" x2="60" y2="47" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#2c303c" />
      <stop offset="40%" stop-color="#20232c" />
      <stop offset="100%" stop-color="#14151b" />
    </linearGradient>

    <!-- Side Flap Left Gradient -->
    <linearGradient id="envLeftFlapGrad" x1="3" y1="45" x2="60" y2="45" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#101116" />
      <stop offset="100%" stop-color="#171920" />
    </linearGradient>

    <!-- Side Flap Right Gradient -->
    <linearGradient id="envRightFlapGrad" x1="117" y1="45" x2="60" y2="45" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#121318" />
      <stop offset="100%" stop-color="#191b23" />
    </linearGradient>

    <!-- Bottom Flap Gradient -->
    <linearGradient id="envBottomFlapGrad" x1="60" y1="87" x2="60" y2="45" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#1e202a" />
      <stop offset="70%" stop-color="#161820" />
      <stop offset="100%" stop-color="#111217" />
    </linearGradient>

    <!-- Flap Gold Foil Trim Accent -->
    <linearGradient id="envFoilTrimGrad" x1="15" y1="12" x2="105" y2="12" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#a16207" stop-opacity="0.2" />
      <stop offset="25%" stop-color="#eab308" stop-opacity="0.75" />
      <stop offset="50%" stop-color="#fef08a" stop-opacity="0.95" />
      <stop offset="75%" stop-color="#eab308" stop-opacity="0.75" />
      <stop offset="100%" stop-color="#a16207" stop-opacity="0.2" />
    </linearGradient>

    <!-- Flap Shadow under Top V-Flap -->
    <linearGradient id="envVFlapShadow" x1="60" y1="40" x2="60" y2="56" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.65" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </linearGradient>

    <!-- Outer Metallic Gold Gradient for Seal Rim -->
    <linearGradient id="logoGoldRim" x1="20%" y1="10%" x2="80%" y2="90%">
      <stop offset="0%" stop-color="#fffbeb" />
      <stop offset="15%" stop-color="#fef08a" />
      <stop offset="35%" stop-color="#facc15" />
      <stop offset="55%" stop-color="#ca8a04" />
      <stop offset="75%" stop-color="#92400e" />
      <stop offset="90%" stop-color="#b45309" />
      <stop offset="100%" stop-color="#451a03" />
    </linearGradient>

    <!-- Inner Wax Bevel Shadow -->
    <linearGradient id="logoBevelShadow" x1="30%" y1="20%" x2="70%" y2="80%">
      <stop offset="0%" stop-color="#3d1a04" />
      <stop offset="50%" stop-color="#5a2707" />
      <stop offset="100%" stop-color="#240e02" />
    </linearGradient>

    <!-- 3D Raised Heart Face Gradient -->
    <radialGradient id="logoGoldFace" cx="38%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#fffde7" />
      <stop offset="18%" stop-color="#fef08a" />
      <stop offset="42%" stop-color="#eab308" />
      <stop offset="72%" stop-color="#b45309" />
      <stop offset="92%" stop-color="#78350f" />
      <stop offset="100%" stop-color="#451a03" />
    </radialGradient>

    <!-- Specular Gloss Arc Highlight -->
    <linearGradient id="logoGloss" x1="15%" y1="0%" x2="45%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95" />
      <stop offset="45%" stop-color="#fffbeb" stop-opacity="0.55" />
      <stop offset="85%" stop-color="#fde047" stop-opacity="0.1" />
      <stop offset="100%" stop-color="#ca8a04" stop-opacity="0" />
    </linearGradient>

    <!-- Seal Drop Shadow Filter -->
    <filter id="logoSealShadow" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="0" stdDeviation="2.5" flood-color="#f59e0b" flood-opacity="0.25" />
      <feDropShadow dx="0" dy="3.5" stdDeviation="3.2" flood-color="#000000" flood-opacity="0.7" />
      <feDropShadow dx="0" dy="1" stdDeviation="1" flood-color="#000000" flood-opacity="0.45" />
    </filter>

    <filter id="logoSparkle" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="0.6" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <!-- Envelope Outer Base Frame -->
  <rect
    x="3"
    y="3"
    width="114"
    height="84"
    rx="6"
    fill="url(#envBodyGrad)"
    stroke="#2e313b"
    stroke-width="1.2"
  />

  <!-- Left Flap -->
  <path
    d="M 3 3 L 60 46 L 3 87 Z"
    fill="url(#envLeftFlapGrad)"
    stroke="#1b1c24"
    stroke-width="0.75"
  />

  <!-- Right Flap -->
  <path
    d="M 117 3 L 60 46 L 117 87 Z"
    fill="url(#envRightFlapGrad)"
    stroke="#1b1c24"
    stroke-width="0.75"
  />

  <!-- Bottom Flap -->
  <path
    d="M 3 87 L 60 46 L 117 87 Z"
    fill="url(#envBottomFlapGrad)"
    stroke="#2b2d38"
    stroke-width="0.75"
  />

  <!-- Realistic Soft Shadow cast beneath Top V-Flap -->
  <path
    d="M 3 3 L 60 49 L 117 3 L 60 55 Z"
    fill="url(#envVFlapShadow)"
  />

  <!-- Top V-Flap -->
  <path
    d="M 3 3 L 60 46 L 117 3 Z"
    fill="url(#envTopFlapGrad)"
    stroke="#3b3e4c"
    stroke-width="0.8"
  />

  <!-- Elegant Gold Foil Edge on Top V-Flap -->
  <path
    d="M 3 3 L 60 46 L 117 3"
    fill="none"
    stroke="url(#envFoilTrimGrad)"
    stroke-width="0.9"
    stroke-linecap="round"
  />

  <!-- Subtle Outer Bevel Inset Highlight Line -->
  <rect
    x="3"
    y="3"
    width="114"
    height="84"
    rx="6"
    fill="none"
    stroke="#474a58"
    stroke-width="0.6"
    opacity="0.4"
  />

  <!-- CENTRAL EMBOSSED 3D GOLDEN HEART WAX SEAL -->
  <g transform="translate(60, 44) scale(0.152) translate(-256, -260)" filter="url(#logoSealShadow)">
    <!-- 1. Outer Wax Seal Rim -->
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
      stroke-width="4"
    />

    <!-- 2. Recessed Shadow Groove -->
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

    <!-- 3. Raised 3D Inner Heart Face -->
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
      stroke-width="2"
    />

    <!-- 4. Top-Left Crest Specular Gloss Highlight Arc -->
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

    <!-- 5. Secondary Soft Ambient Rim Catch-light -->
    <path
      d="M 256 163
         C 268 148, 288 138, 316 138
         C 350 138, 372 160, 376 196
         C 370 168, 348 150, 316 150
         C 292 150, 274 160, 256 176 Z"
      fill="#ffffff"
      opacity="0.32"
    />

    <!-- 6. Bottom V-Tip Specular Bounce Rim -->
    <path
      d="M 256 376
         C 268 366, 286 348, 304 326
         C 290 344, 272 360, 256 370
         C 240 360, 222 344, 208 326
         C 226 348, 244 366, 256 376 Z"
      fill="#fef08a"
      opacity="0.45"
    />

    <!-- 7. Regal Celebratory Micro-Star Sparkle -->
    <g transform="translate(198, 148)" filter="url(#logoSparkle)">
      <path d="M 0 -15 Q 0 0 -15 0 Q 0 0 0 15 Q 0 0 15 0 Q 0 0 0 -15 Z" fill="#ffffff" />
      <circle cx="0" cy="0" r="3.5" fill="#fef08a" />
    </g>
  </g>
</svg>`;
}

async function generateAllAssets() {
  const publicDir = path.join(process.cwd(), 'public');
  const svgPath = path.join(publicDir, 'favicon.svg');
  const svgBuffer = fs.readFileSync(svgPath);

  // 1. Standard PNG Icon targets for Google Search, Mobile, and Desktop
  const targets = [
    { name: 'favicon-16x16.png', size: 16 },
    { name: 'favicon-32x32.png', size: 32 },
    { name: 'apple-touch-icon.png', size: 180 },
    { name: 'android-chrome-192x192.png', size: 192 },
    { name: 'android-chrome-512x512.png', size: 512 },
    { name: 'favicon.png', size: 512 }
  ];

  for (const t of targets) {
    const outPath = path.join(publicDir, t.name);
    await sharp(svgBuffer)
      .resize(t.size, t.size)
      .png()
      .toFile(outPath);
    console.log(`Generated ${t.name} (${t.size}x${t.size})`);
  }

  // 2. Generate multi-resolution favicon.ico (16, 32, 48)
  const icoSizes = [16, 32, 48];
  const icoBuffers = [];
  for (const s of icoSizes) {
    const buf = await sharp(svgBuffer).resize(s, s).png().toBuffer();
    icoBuffers.push({ width: s, height: s, buffer: buf });
  }
  const icoBuffer = createIco(icoBuffers);
  fs.writeFileSync(path.join(publicDir, 'favicon.ico'), icoBuffer);
  console.log('Generated multi-resolution favicon.ico (16x16, 32x32, 48x48)');

  // 3. Generate public/logo.svg and public/logo.png
  const logoSvg = getLogoSvg();
  fs.writeFileSync(path.join(publicDir, 'logo.svg'), logoSvg, 'utf8');
  await sharp(Buffer.from(logoSvg))
    .resize(512, 384)
    .png()
    .toFile(path.join(publicDir, 'logo.png'));
  console.log('Generated public/logo.svg and public/logo.png');

  // 4. Generate preview-banner.png (1200x630 OpenGraph / Twitter social card)
  // Centered luxury emblem on rich dark obsidian backdrop with gold branding
  const bannerWidth = 1200;
  const bannerHeight = 630;
  const emblemSize = 340;
  const emblemBuffer = await sharp(svgBuffer).resize(emblemSize, emblemSize).png().toBuffer();

  await sharp({
    create: {
      width: bannerWidth,
      height: bannerHeight,
      channels: 4,
      background: { r: 15, g: 17, b: 22, alpha: 1 }
    }
  })
  .composite([
    {
      input: emblemBuffer,
      top: Math.round((bannerHeight - emblemSize) / 2),
      left: Math.round((bannerWidth - emblemSize) / 2)
    }
  ])
  .png()
  .toFile(path.join(publicDir, 'preview-banner.png'));
  console.log('Generated public/preview-banner.png (1200x630)');
}

generateAllAssets().catch(console.error);
