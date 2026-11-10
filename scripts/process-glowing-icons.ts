import sharp from 'sharp';
import path from 'path';
import fs from 'fs';

async function extractAndInspectAll() {
  const masterPath = path.resolve('assets/graphics/Glowing Wish Card Icon Grid.png');
  const outDir = path.resolve('public/assets/graphics/glowing');

  // Clean out previous graphics in public/assets/graphics/glowing
  if (fs.existsSync(outDir)) {
    const existing = fs.readdirSync(outDir);
    for (const f of existing) {
      fs.unlinkSync(path.join(outDir, f));
    }
  } else {
    fs.mkdirSync(outDir, { recursive: true });
  }

  // Copy master grid
  fs.copyFileSync(masterPath, path.resolve('public/assets/graphics/glowing_wish_card_icon_grid.png'));

  // Precise cell bounds inside grid lines
  const rowSlices = [
    { top: 20, bottom: 195 },   // Row 1
    { top: 200, bottom: 359 },  // Row 2
    { top: 364, bottom: 509 },  // Row 3
    { top: 514, bottom: 660 },  // Row 4
    { top: 665, bottom: 840 }   // Row 5
  ];

  const colSlices = [
    { left: 21, right: 257 },   // Col 1
    { left: 262, right: 483 },  // Col 2
    { left: 488, right: 695 },  // Col 3
    { left: 700, right: 905 },  // Col 4
    { left: 910, right: 1111 }, // Col 5
    { left: 1116, right: 1321 },// Col 6
    { left: 1326, right: 1524 },// Col 7
    { left: 1529, right: 1752 } // Col 8
  ];

  const blackFloor = 18;
  const iconsData = [];

  let index = 1;
  for (let r = 0; r < rowSlices.length; r++) {
    for (let c = 0; c < colSlices.length; c++) {
      const top = rowSlices[r].top;
      const height = rowSlices[r].bottom - top;
      const left = colSlices[c].left;
      const width = colSlices[c].right - left;

      const rawCell = await sharp(masterPath)
        .extract({ left, top, width, height })
        .raw()
        .toBuffer({ resolveWithObject: true });

      const cellData = rawCell.data;
      const channels = rawCell.info.channels;
      const outData = Buffer.alloc(width * height * 4);

      let maxR = 0, maxG = 0, maxB = 0;
      let brightCount = 0;

      for (let i = 0, j = 0; i < cellData.length; i += channels, j += 4) {
        const rVal = cellData[i];
        const gVal = cellData[i+1];
        const bVal = cellData[i+2];

        if (rVal > maxR) maxR = rVal;
        if (gVal > maxG) maxG = gVal;
        if (bVal > maxB) maxB = bVal;

        const maxVal = Math.max(rVal, gVal, bVal);

        if (maxVal <= blackFloor) {
          outData[j] = 0;
          outData[j+1] = 0;
          outData[j+2] = 0;
          outData[j+3] = 0;
          continue;
        }

        brightCount++;
        const adjustedMax = (maxVal - blackFloor) / (255 - blackFloor);
        const alphaFloat = Math.min(1, Math.pow(adjustedMax, 0.82));
        const alphaByte = Math.round(alphaFloat * 255);

        const unmultFactor = Math.max(0.01, adjustedMax);
        const rNorm = Math.min(255, Math.round(Math.max(0, rVal - blackFloor) / unmultFactor));
        const gNorm = Math.min(255, Math.round(Math.max(0, gVal - blackFloor) / unmultFactor));
        const bNorm = Math.min(255, Math.round(Math.max(0, bVal - blackFloor) / unmultFactor));

        outData[j] = rNorm;
        outData[j+1] = gNorm;
        outData[j+2] = bNorm;
        outData[j+3] = alphaByte;
      }

      const filename = `glowing_icon_${String(index).padStart(2, '0')}.png`;
      const outFilePath = path.join(outDir, filename);

      // Trim transparent border and add 8px padding
      const trimmedBuffer = await sharp(outData, { raw: { width, height, channels: 4 } })
        .trim({ threshold: 4 })
        .extend({
          top: 8,
          bottom: 8,
          left: 8,
          right: 8,
          background: { r: 0, g: 0, b: 0, alpha: 0 }
        })
        .png({ quality: 95, compressionLevel: 8 })
        .toBuffer();

      fs.writeFileSync(outFilePath, trimmedBuffer);

      const trimmedMeta = await sharp(trimmedBuffer).metadata();

      iconsData.push({
        index,
        file: filename,
        url: `/assets/graphics/glowing/${filename}`,
        row: r + 1,
        col: c + 1,
        width: trimmedMeta.width,
        height: trimmedMeta.height,
        brightCount,
        maxRGB: `rgb(${maxR},${maxG},${maxB})`
      });

      index++;
    }
  }

  console.log(`Successfully extracted ${iconsData.length} icons!`);
  console.log('Sample icons:');
  console.log(iconsData.slice(0, 10));
}

extractAndInspectAll().catch(console.error);
