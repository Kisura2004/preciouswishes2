import sharp from 'sharp';
import path from 'path';
import fs from 'fs';

async function processAllExactGrid() {
  const masterPath = path.resolve('assets/graphics/Glowing Wish Card Icon Grid.png');
  const publicDir = path.resolve('public/assets/graphics/glowing');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const cols = 8;
  const rows = 5;
  const totalW = 1774;
  const totalH = 887;

  const blackFloor = 22; // threshold for background noise
  const processedList = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const index = r * cols + c + 1;
      const left = Math.round((c * totalW) / cols);
      const right = Math.round(((c + 1) * totalW) / cols);
      const top = Math.round((r * totalH) / rows);
      const bottom = Math.round(((r + 1) * totalH) / rows);

      const cellW = right - left;
      const cellH = bottom - top;

      // Extract cell from master
      const cellRaw = await sharp(masterPath)
        .extract({ left, top, width: cellW, height: cellH })
        .raw()
        .toBuffer({ resolveWithObject: true });

      const cellData = cellRaw.data;
      const outData = Buffer.alloc(cellW * cellH * 4);

      for (let i = 0; i < cellData.length; i += 4) {
        const rVal = cellData[i];
        const gVal = cellData[i+1];
        const bVal = cellData[i+2];
        const maxVal = Math.max(rVal, gVal, bVal);

        if (maxVal <= blackFloor) {
          outData[i] = 0;
          outData[i+1] = 0;
          outData[i+2] = 0;
          outData[i+3] = 0;
          continue;
        }

        const adjustedMax = (maxVal - blackFloor) / (255 - blackFloor);
        // Alpha curve preserves radiant glow without leaving dark halos
        const alphaFloat = Math.min(1, Math.pow(adjustedMax, 0.82));
        const alphaByte = Math.round(alphaFloat * 255);

        const unmultFactor = Math.max(0.01, adjustedMax);
        const rNorm = Math.min(255, Math.round(Math.max(0, rVal - blackFloor) / unmultFactor));
        const gNorm = Math.min(255, Math.round(Math.max(0, gVal - blackFloor) / unmultFactor));
        const bNorm = Math.min(255, Math.round(Math.max(0, bVal - blackFloor) / unmultFactor));

        outData[i] = rNorm;
        outData[i+1] = gNorm;
        outData[i+2] = bNorm;
        outData[i+3] = alphaByte;
      }

      const filename = `glowing_icon_${String(index).padStart(2, '0')}.png`;
      const outFilePath = path.join(publicDir, filename);

      // Trim excess transparent border and add balanced 8px padding
      const trimmed = await sharp(outData, { raw: { width: cellW, height: cellH, channels: 4 } })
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

      fs.writeFileSync(outFilePath, trimmed);

      processedList.push({
        index,
        file: filename,
        url: `/assets/graphics/glowing/${filename}`,
        row: r + 1,
        col: c + 1
      });
    }
  }

  console.log(`Generated ${processedList.length} exact grid icons in ${publicDir}`);
}

processAllExactGrid().catch(console.error);
