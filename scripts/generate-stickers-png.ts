import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

async function main() {
  const stickersFile = path.join(process.cwd(), 'src', 'data', 'bespokeStickers.ts');
  const code = fs.readFileSync(stickersFile, 'utf8');

  // Extract each SVG string between svgToUri(` ... `)
  const regex = /const (SVG_[A-Z0-9_]+)\s*=\s*svgToUri\(`([\s\S]*?)`\);/g;
  let match: RegExpExecArray | null;
  const svgs: { name: string; svg: string }[] = [];

  while ((match = regex.exec(code)) !== null) {
    svgs.push({
      name: match[1],
      svg: match[2].trim()
    });
  }

  console.log(`Found ${svgs.length} vector SVG definitions.`);

  const outDir = path.join(process.cwd(), 'public', 'assets', 'stickers');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const nameMapping: Record<string, string> = {
    SVG_GOLDEN_EUCALYPTUS: 'golden_laurel_wreath',
    SVG_VINTAGE_ROSE: 'blush_english_rose',
    SVG_LAUREL_WREATH: 'golden_laurel_branch',
    SVG_SAKURA_BLOSSOM: 'sakura_blossoms',
    SVG_GOLDEN_SUNFLOWER: 'golden_sunflower',
    SVG_AUTUMN_MAPLE: 'autumn_maple',
    SVG_TIERED_CAKE: 'artisan_birthday_cake',
    SVG_CHAMPAGNE_FLUTES: 'golden_champagne_flutes',
    SVG_CONFETTI_BURST: 'confetti_burst',
    SVG_SILK_GIFT_BOX: 'silk_gift_box',
    SVG_CRIMSON_WAX_SEAL: 'crimson_heart_seal',
    SVG_ROYAL_CROWN: 'royal_gold_seal',
    SVG_CELESTIAL_CRESCENT: 'celestial_crescent_moon',
    SVG_GOLDEN_STARS: 'golden_stars',
    SVG_WEDDING_RINGS: 'diamond_wedding_rings',
    SVG_PEACE_DOVE: 'peace_dove',
    SVG_GRADUATION_CAP: 'graduation_cap_scroll',
    SVG_VICTORY_TROPHY: 'champions_trophy',
    SVG_DIYA_LAMP: 'diwali_terracotta_diya',
    SVG_COZY_COFFEE: 'cozy_ceramic_coffee',
    SVG_FOUR_LEAF_CLOVER: 'lucky_clover',
    SVG_AUTUMN_PUMPKIN: 'autumn_pumpkin',
    SVG_MIDNIGHT_BAT: 'midnight_bat',
    SVG_PARTY_BALLOONS: 'party_balloons',
    SVG_WAX_SEAL_GOLD: 'royal_gold_seal_alt',
    SVG_LAVENDER_SPRIG: 'lavender_sprig',
    SVG_PILLAR_CANDLE: 'pillar_candle',
    SVG_GARDEN_BUTTERFLY: 'monarch_butterfly',
    SVG_MUSIC_CLEF: 'music_clef'
  };

  let rendered = 0;
  for (const item of svgs) {
    const filename = nameMapping[item.name] || item.name.toLowerCase();
    try {
      const pngPath = path.join(outDir, `${filename}.png`);
      // Render at high resolution 512x512 with transparent background
      await sharp(Buffer.from(item.svg), { density: 300 })
        .resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png()
        .toFile(pngPath);
      rendered++;
    } catch (err) {
      console.warn(`Could not render PNG for ${item.name}:`, err);
    }
  }

  console.log(`✅ Successfully generated ${rendered} transparent PNG vector assets in ${outDir}!`);
}

main().catch(console.error);

