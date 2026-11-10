/**
 * Handcrafted Celebration Graphics & Sticker Library
 * 40 high-resolution luminous celebration graphics extracted from the Wish Card Icon Grid.
 * Pixel-perfect alpha-matted PNG assets that glow vibrantly on dark luxury cards
 * and render crisply without dark boxes on soft pastel or white card stocks.
 */

import { GLOWING_GRAPHICS_LIST, GLOWING_GRAPHICS_MAP, GLOWING_CATEGORIES } from './glowingGraphics';

export interface BespokeAsset {
  id: string;
  label: string;
  category: 'celebration' | 'love' | 'celestial' | 'fortune' | 'peace' | 'glowing';
  dataUri: string;
  src: string;
  defaultWidth: number;
  defaultHeight: number;
}

// ----------------------------------------------------
// EXPORTED ASSET REGISTRY (40 GLOWING GRAPHICS)
// ----------------------------------------------------

export const BESPOKE_STICKER_ASSETS: BespokeAsset[] = GLOWING_GRAPHICS_LIST.map((item) => ({
  id: item.id,
  label: item.label,
  category: item.category,
  dataUri: item.url,
  src: item.url,
  defaultWidth: item.defaultWidth,
  defaultHeight: item.defaultHeight
}));

export const ASSET_CATEGORIES = GLOWING_CATEGORIES;

// Map containing all new glowing graphics, with aliases for legacy template keys
export const BESPOKE_ASSETS_MAP: Record<string, string> = {
  ...GLOWING_GRAPHICS_MAP,
  // Backward-compatible aliases mapping legacy keys directly to the new glowing graphics
  art_tiered_cake: GLOWING_GRAPHICS_MAP.glow_12_cake,
  art_champagne_flutes: GLOWING_GRAPHICS_MAP.glow_22_champagne_flutes,
  art_silk_gift_box: GLOWING_GRAPHICS_MAP.glow_14_gift_box,
  art_party_balloons: GLOWING_GRAPHICS_MAP.glow_26_balloon,
  art_confetti_burst: GLOWING_GRAPHICS_MAP.glow_11_party_popper,
  art_vintage_rose: GLOWING_GRAPHICS_MAP.glow_01_heart,
  art_laurel_wreath: GLOWING_GRAPHICS_MAP.glow_33_wreath,
  art_gold_eucalyptus: GLOWING_GRAPHICS_MAP.glow_33_wreath,
  art_sakura_blossom: GLOWING_GRAPHICS_MAP.glow_23_lotus,
  art_golden_sunflower: GLOWING_GRAPHICS_MAP.glow_20_sunburst,
  art_autumn_maple: GLOWING_GRAPHICS_MAP.glow_05_sparkle,
  art_lavender_sprig: GLOWING_GRAPHICS_MAP.glow_23_lotus,
  art_crimson_wax_seal: GLOWING_GRAPHICS_MAP.glow_25_heart_medallion,
  art_wax_seal_gold: GLOWING_GRAPHICS_MAP.glow_40_seal,
  art_royal_crown: GLOWING_GRAPHICS_MAP.glow_17_crown,
  art_celestial_moon: GLOWING_GRAPHICS_MAP.glow_10_moon,
  art_pillar_candle: GLOWING_GRAPHICS_MAP.glow_09_candle,
  art_golden_stars: GLOWING_GRAPHICS_MAP.glow_02_constellation,
  art_wedding_rings: GLOWING_GRAPHICS_MAP.glow_19_infinity,
  art_peace_dove: GLOWING_GRAPHICS_MAP.glow_28_dove,
  art_garden_butterfly: GLOWING_GRAPHICS_MAP.glow_21_butterfly,
  art_cozy_coffee: GLOWING_GRAPHICS_MAP.glow_04_lantern,
  art_graduation_cap: GLOWING_GRAPHICS_MAP.glow_33_wreath,
  art_victory_trophy: GLOWING_GRAPHICS_MAP.glow_31_trophy,
  art_festive_diya: GLOWING_GRAPHICS_MAP.glow_04_lantern,
  art_lucky_clover: GLOWING_GRAPHICS_MAP.glow_30_clover,
  art_autumn_pumpkin: GLOWING_GRAPHICS_MAP.glow_04_lantern,
  art_midnight_bat: GLOWING_GRAPHICS_MAP.glow_10_moon,
  art_music_clef: GLOWING_GRAPHICS_MAP.glow_32_music
};
