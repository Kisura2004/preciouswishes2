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

async function generateAllAssets() {
  const rootDir = process.cwd();
  const publicDir = path.join(rootDir, 'public');
  const faviconSource = path.join(rootDir, 'src', 'assets', 'images', 'favicon.png');
  const logoSource = path.join(rootDir, 'src', 'assets', 'images', 'logo.png');

  if (!fs.existsSync(faviconSource)) {
    throw new Error(`Favicon source not found at: ${faviconSource}`);
  }
  if (!fs.existsSync(logoSource)) {
    throw new Error(`Logo source not found at: ${logoSource}`);
  }

  console.log('Generating site assets from new source images:');
  console.log(' - Favicon source:', faviconSource);
  console.log(' - Logo source:', logoSource);

  // 1. Favicon targets for Google Search (48px multiples), Mobile, and Desktop
  const faviconTargets = [
    { name: 'favicon-16x16.png', size: 16 },
    { name: 'favicon-32x32.png', size: 32 },
    { name: 'favicon-48x48.png', size: 48 },
    { name: 'favicon-96x96.png', size: 96 },
    { name: 'apple-touch-icon.png', size: 180 },
    { name: 'android-chrome-192x192.png', size: 192 },
    { name: 'android-chrome-512x512.png', size: 512 },
    { name: 'favicon.png', size: 512 }
  ];

  for (const t of faviconTargets) {
    const outPath = path.join(publicDir, t.name);
    await sharp(faviconSource)
      .resize(t.size, t.size, { fit: 'cover' })
      .png({ quality: 100, compressionLevel: 9 })
      .toFile(outPath);
    console.log(`Generated ${t.name} (${t.size}x${t.size})`);
  }

  // 2. Generate multi-resolution favicon.ico (16, 32, 48)
  const icoSizes = [16, 32, 48];
  const icoBuffers = [];
  for (const s of icoSizes) {
    const buf = await sharp(faviconSource)
      .resize(s, s, { fit: 'cover' })
      .png()
      .toBuffer();
    icoBuffers.push({ width: s, height: s, buffer: buf });
  }
  const icoBuffer = createIco(icoBuffers);
  fs.writeFileSync(path.join(publicDir, 'favicon.ico'), icoBuffer);
  console.log('Generated multi-resolution favicon.ico (16x16, 32x32, 48x48)');

  // 3. Generate favicon.svg wrapping the high-res 512x512 PNG
  const favicon512Base64 = (await sharp(faviconSource).resize(512, 512).png().toBuffer()).toString('base64');
  const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%">
  <image href="data:image/png;base64,${favicon512Base64}" width="512" height="512" />
</svg>`;
  fs.writeFileSync(path.join(publicDir, 'favicon.svg'), faviconSvg, 'utf8');
  console.log('Generated public/favicon.svg');

  // 4. Generate trimmed clean public/logo.png from src/assets/images/logo.png
  // Trim transparent empty space so the emblem fits beautifully and responsively everywhere
  const trimmedLogoBuffer = await sharp(logoSource)
    .trim()
    .png({ quality: 100, compressionLevel: 9 })
    .toBuffer();
  fs.writeFileSync(path.join(publicDir, 'logo.png'), trimmedLogoBuffer);
  console.log('Generated public/logo.png (trimmed high-res)');

  // 5. Generate public/logo.svg wrapping trimmed logo
  const logoMeta = await sharp(trimmedLogoBuffer).metadata();
  const logoBase64 = trimmedLogoBuffer.toString('base64');
  const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${logoMeta.width} ${logoMeta.height}" width="100%" height="100%">
  <image href="data:image/png;base64,${logoBase64}" width="${logoMeta.width}" height="${logoMeta.height}" />
</svg>`;
  fs.writeFileSync(path.join(publicDir, 'logo.svg'), logoSvg, 'utf8');
  console.log('Generated public/logo.svg');

  // 6. Generate preview-banner.png (1200x630 OpenGraph / Twitter social card / Google Search preview)
  // Clean centered emblem on rich dark background with subtle vignette
  const bannerWidth = 1200;
  const bannerHeight = 630;
  
  // Scale trimmed logo to fit comfortably inside banner (max width 600, max height 320)
  const bannerLogoBuffer = await sharp(trimmedLogoBuffer)
    .resize({ width: 550, height: 320, fit: 'inside' })
    .toBuffer();
  const bannerLogoMeta = await sharp(bannerLogoBuffer).metadata();

  const topOffset = Math.round((bannerHeight - bannerLogoMeta.height) / 2);
  const leftOffset = Math.round((bannerWidth - bannerLogoMeta.width) / 2);

  await sharp({
    create: {
      width: bannerWidth,
      height: bannerHeight,
      channels: 4,
      background: { r: 12, g: 18, b: 28, alpha: 1 }
    }
  })
  .composite([
    {
      input: bannerLogoBuffer,
      top: topOffset,
      left: leftOffset
    }
  ])
  .png({ quality: 95 })
  .toFile(path.join(publicDir, 'preview-banner.png'));
  console.log('Generated public/preview-banner.png (1200x630)');

  // 7. If dist directory exists, sync directly so local testing sees the new assets immediately
  const distDir = path.join(rootDir, 'dist');
  if (fs.existsSync(distDir)) {
    const syncFiles = [
      'favicon-16x16.png',
      'favicon-32x32.png',
      'favicon-48x48.png',
      'favicon-96x96.png',
      'apple-touch-icon.png',
      'android-chrome-192x192.png',
      'android-chrome-512x512.png',
      'favicon.png',
      'favicon.ico',
      'favicon.svg',
      'logo.png',
      'logo.svg',
      'preview-banner.png'
    ];
    for (const f of syncFiles) {
      const src = path.join(publicDir, f);
      const dest = path.join(distDir, f);
      if (fs.existsSync(src)) {
        fs.copyFileSync(src, dest);
      }
    }
    console.log('Synced all new assets to dist/');
  }

  console.log('All logo and favicon assets successfully generated!');
}

generateAllAssets().catch(console.error);
