/**
 * Glowing Wish Card Graphics Library
 * 40 high-resolution luminous celebration graphics extracted from the newly aligned Wish Card Icon Grid.
 * Pixel-perfect alpha-matted PNG assets that glow vibrantly on dark luxury cards
 * and render crisply without dark boxes on soft pastel or white card stocks.
 */

export type GlowingCategory = 'celebration' | 'love' | 'celestial' | 'fortune' | 'peace';

export interface GlowingGraphicItem {
  id: string;
  num: number;
  label: string;
  url: string;
  category: GlowingCategory;
  tags: string[];
  defaultWidth: number;
  defaultHeight: number;
}

export const GLOWING_CATEGORIES = [
  { id: 'all', label: 'All Graphics (40)' },
  { id: 'celebration', label: '🎉 Celebration' },
  { id: 'love', label: '💖 Love & Keepsakes' },
  { id: 'celestial', label: '✨ Stars & Celestial' },
  { id: 'fortune', label: '🏆 Honor & Fortune' },
  { id: 'peace', label: '🕊️ Peace & Warmth' }
] as const;

export const GLOWING_GRAPHICS_LIST: GlowingGraphicItem[] = [
  // Row 1
  {
    id: 'glow_01_heart',
    num: 1,
    label: 'Glowing Heart Radiance',
    url: '/assets/graphics/glowing/glowing_icon_01.png',
    category: 'love',
    tags: ['heart', 'love', 'anniversary', 'romance', 'valentine', 'warm'],
    defaultWidth: 54,
    defaultHeight: 54
  },
  {
    id: 'glow_02_constellation',
    num: 2,
    label: 'Starlight Constellation',
    url: '/assets/graphics/glowing/glowing_icon_02.png',
    category: 'celestial',
    tags: ['star', 'starlight', 'celestial', 'magic', 'sparkle'],
    defaultWidth: 54,
    defaultHeight: 54
  },
  {
    id: 'glow_03_chalice',
    num: 3,
    label: 'Celebration Chalice',
    url: '/assets/graphics/glowing/glowing_icon_03.png',
    category: 'celebration',
    tags: ['chalice', 'toast', 'celebration', 'luxury', 'cheers'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_04_lantern',
    num: 4,
    label: 'Warm Wish Lantern',
    url: '/assets/graphics/glowing/glowing_icon_04.png',
    category: 'peace',
    tags: ['lantern', 'light', 'festival', 'diwali', 'peace', 'warmth'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_05_sparkle',
    num: 5,
    label: 'Nova Sparkle Flare',
    url: '/assets/graphics/glowing/glowing_icon_05.png',
    category: 'celestial',
    tags: ['sparkle', 'nova', 'flare', 'glitter', 'shimmer'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_06_starburst',
    num: 6,
    label: 'Golden Starburst',
    url: '/assets/graphics/glowing/glowing_icon_06.png',
    category: 'celebration',
    tags: ['starburst', 'gold', 'firework', 'magic', 'celebrate'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_07_diamond',
    num: 7,
    label: 'Sparkling Diamond Gem',
    url: '/assets/graphics/glowing/glowing_icon_07.png',
    category: 'love',
    tags: ['diamond', 'gem', 'crystal', 'luxury', 'precious', 'wedding'],
    defaultWidth: 50,
    defaultHeight: 50
  },
  {
    id: 'glow_08_ribbon',
    num: 8,
    label: 'Luminous Ribbon Banner',
    url: '/assets/graphics/glowing/glowing_icon_08.png',
    category: 'celebration',
    tags: ['ribbon', 'banner', 'streamer', 'festive', 'party'],
    defaultWidth: 52,
    defaultHeight: 52
  },

  // Row 2
  {
    id: 'glow_09_candle',
    num: 9,
    label: 'Glowing Birthday Candle',
    url: '/assets/graphics/glowing/glowing_icon_09.png',
    category: 'celebration',
    tags: ['candle', 'birthday', 'flame', 'wish', 'warmth'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_10_moon',
    num: 10,
    label: 'Celestial Crescent Moon',
    url: '/assets/graphics/glowing/glowing_icon_10.png',
    category: 'celestial',
    tags: ['moon', 'night', 'stars', 'dream', 'crescent', 'ramadan'],
    defaultWidth: 54,
    defaultHeight: 54
  },
  {
    id: 'glow_11_party_popper',
    num: 11,
    label: 'Golden Party Popper',
    url: '/assets/graphics/glowing/glowing_icon_11.png',
    category: 'celebration',
    tags: ['party', 'popper', 'confetti', 'celebration', 'surprise'],
    defaultWidth: 54,
    defaultHeight: 54
  },
  {
    id: 'glow_12_cake',
    num: 12,
    label: 'Radiant Birthday Cake',
    url: '/assets/graphics/glowing/glowing_icon_12.png',
    category: 'celebration',
    tags: ['cake', 'birthday', 'celebration', 'dessert', 'slice'],
    defaultWidth: 54,
    defaultHeight: 54
  },
  {
    id: 'glow_13_champagne_pop',
    num: 13,
    label: 'Gilded Champagne Sparkler',
    url: '/assets/graphics/glowing/glowing_icon_13.png',
    category: 'celebration',
    tags: ['champagne', 'bottle', 'sparkler', 'toast', 'newyear', 'wedding'],
    defaultWidth: 54,
    defaultHeight: 54
  },
  {
    id: 'glow_14_gift_box',
    num: 14,
    label: 'Luminous Surprise Gift',
    url: '/assets/graphics/glowing/glowing_icon_14.png',
    category: 'celebration',
    tags: ['gift', 'present', 'box', 'ribbon', 'holiday', 'birthday'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_15_feather',
    num: 15,
    label: 'Golden Wish Feather',
    url: '/assets/graphics/glowing/glowing_icon_15.png',
    category: 'peace',
    tags: ['feather', 'quill', 'poetry', 'peace', 'gentle'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_16_wand',
    num: 16,
    label: 'Shimmering Magic Wand',
    url: '/assets/graphics/glowing/glowing_icon_16.png',
    category: 'celebration',
    tags: ['wand', 'magic', 'fairy', 'wishes', 'sparkle'],
    defaultWidth: 52,
    defaultHeight: 52
  },

  // Row 3
  {
    id: 'glow_17_crown',
    num: 17,
    label: 'Glowing Aurora Crown',
    url: '/assets/graphics/glowing/glowing_icon_17.png',
    category: 'fortune',
    tags: ['crown', 'royal', 'queen', 'king', 'milestone', 'vip'],
    defaultWidth: 54,
    defaultHeight: 54
  },
  {
    id: 'glow_18_bell',
    num: 18,
    label: 'Starlight Bell Chime',
    url: '/assets/graphics/glowing/glowing_icon_18.png',
    category: 'fortune',
    tags: ['bell', 'wedding', 'chime', 'church', 'holiday', 'christmas'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_19_infinity',
    num: 19,
    label: 'Golden Infinity Love',
    url: '/assets/graphics/glowing/glowing_icon_19.png',
    category: 'love',
    tags: ['infinity', 'forever', 'love', 'always', 'anniversary'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_20_sunburst',
    num: 20,
    label: 'Radiant Sunburst Flare',
    url: '/assets/graphics/glowing/glowing_icon_20.png',
    category: 'celestial',
    tags: ['sun', 'sunburst', 'morning', 'bright', 'summer', 'goodluck'],
    defaultWidth: 54,
    defaultHeight: 54
  },
  {
    id: 'glow_21_butterfly',
    num: 21,
    label: 'Gilded Monarch Butterfly',
    url: '/assets/graphics/glowing/glowing_icon_21.png',
    category: 'love',
    tags: ['butterfly', 'wings', 'nature', 'transformation', 'spring'],
    defaultWidth: 54,
    defaultHeight: 54
  },
  {
    id: 'glow_22_champagne_flutes',
    num: 22,
    label: 'Sparkling Champagne Toast',
    url: '/assets/graphics/glowing/glowing_icon_22.png',
    category: 'celebration',
    tags: ['cheers', 'toast', 'champagne', 'flutes', 'glasses', 'wedding'],
    defaultWidth: 54,
    defaultHeight: 54
  },
  {
    id: 'glow_23_lotus',
    num: 23,
    label: 'Luminous Floral Bloom',
    url: '/assets/graphics/glowing/glowing_icon_23.png',
    category: 'peace',
    tags: ['flower', 'lotus', 'bloom', 'petal', 'peace', 'wellness'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_24_shooting_star',
    num: 24,
    label: 'Celestial Wishing Star',
    url: '/assets/graphics/glowing/glowing_icon_24.png',
    category: 'celestial',
    tags: ['star', 'shooting', 'wish', 'meteor', 'cosmic'],
    defaultWidth: 52,
    defaultHeight: 52
  },

  // Row 4
  {
    id: 'glow_25_heart_medallion',
    num: 25,
    label: 'Golden Heart Medallion',
    url: '/assets/graphics/glowing/glowing_icon_25.png',
    category: 'love',
    tags: ['heart', 'medallion', 'pendant', 'gold', 'love'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_26_balloon',
    num: 26,
    label: 'Shimmering Party Balloon',
    url: '/assets/graphics/glowing/glowing_icon_26.png',
    category: 'celebration',
    tags: ['balloon', 'party', 'birthday', 'float', 'cheer'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_27_tiara',
    num: 27,
    label: 'Radiant Diamond Tiara',
    url: '/assets/graphics/glowing/glowing_icon_27.png',
    category: 'love',
    tags: ['tiara', 'princess', 'bride', 'wedding', 'sparkle'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_28_dove',
    num: 28,
    label: 'Luminous Dove of Peace',
    url: '/assets/graphics/glowing/glowing_icon_28.png',
    category: 'peace',
    tags: ['dove', 'peace', 'bird', 'sympathy', 'wedding', 'grace'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_29_firework',
    num: 29,
    label: 'Golden Firework Blossom',
    url: '/assets/graphics/glowing/glowing_icon_29.png',
    category: 'celebration',
    tags: ['firework', 'explosion', 'festival', 'diwali', 'newyear'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_30_clover',
    num: 30,
    label: 'Emerald Wish Clover',
    url: '/assets/graphics/glowing/glowing_icon_30.png',
    category: 'fortune',
    tags: ['clover', 'luck', 'goodluck', 'green', 'irish', 'shamrock'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_31_trophy',
    num: 31,
    label: 'Golden Champion Trophy',
    url: '/assets/graphics/glowing/glowing_icon_31.png',
    category: 'fortune',
    tags: ['trophy', 'winner', 'achievement', 'success', 'champion'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_32_music',
    num: 32,
    label: 'Shimmering Treble Melody',
    url: '/assets/graphics/glowing/glowing_icon_32.png',
    category: 'celebration',
    tags: ['music', 'clef', 'melody', 'song', 'harmony', 'tune'],
    defaultWidth: 52,
    defaultHeight: 52
  },

  // Row 5
  {
    id: 'glow_33_wreath',
    num: 33,
    label: 'Radiant Royal Laurel',
    url: '/assets/graphics/glowing/glowing_icon_33.png',
    category: 'fortune',
    tags: ['wreath', 'laurel', 'honor', 'graduation', 'prestige'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_34_wine_glass',
    num: 34,
    label: 'Luminous Wine Toast',
    url: '/assets/graphics/glowing/glowing_icon_34.png',
    category: 'celebration',
    tags: ['wine', 'glass', 'toast', 'dinner', 'celebration'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_35_horseshoe',
    num: 35,
    label: 'Lucky Horseshoe Glow',
    url: '/assets/graphics/glowing/glowing_icon_35.png',
    category: 'fortune',
    tags: ['horseshoe', 'luck', 'fortune', 'talisman', 'blessing'],
    defaultWidth: 50,
    defaultHeight: 50
  },
  {
    id: 'glow_36_crystal',
    num: 36,
    label: 'Gilded Prism Crystal',
    url: '/assets/graphics/glowing/glowing_icon_36.png',
    category: 'celestial',
    tags: ['crystal', 'prism', 'refraction', 'gem', 'energy'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_37_garland',
    num: 37,
    label: 'Starlight Fairy Garland',
    url: '/assets/graphics/glowing/glowing_icon_37.png',
    category: 'celestial',
    tags: ['lights', 'garland', 'fairy', 'decor', 'festive'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_38_mask',
    num: 38,
    label: 'Radiant Masquerade Mask',
    url: '/assets/graphics/glowing/glowing_icon_38.png',
    category: 'celebration',
    tags: ['mask', 'masquerade', 'carnival', 'mystery', 'party'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_39_hourglass',
    num: 39,
    label: 'Luminous Wishing Hourglass',
    url: '/assets/graphics/glowing/glowing_icon_39.png',
    category: 'peace',
    tags: ['hourglass', 'time', 'milestone', 'memories', 'eternal'],
    defaultWidth: 52,
    defaultHeight: 52
  },
  {
    id: 'glow_40_seal',
    num: 40,
    label: 'Golden Celebration Seal',
    url: '/assets/graphics/glowing/glowing_icon_40.png',
    category: 'fortune',
    tags: ['seal', 'stamp', 'certified', 'official', 'gold', 'emblem'],
    defaultWidth: 52,
    defaultHeight: 52
  }
];

export const GLOWING_GRAPHICS_MAP: Record<string, string> = Object.fromEntries(
  GLOWING_GRAPHICS_LIST.map((item) => [item.id, item.url])
);
