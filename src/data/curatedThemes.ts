import type { CardDesign, CardLayoutVariant, CardParticleEffect, FontPairingId } from '../types';

export type CuratedThemeId =
  | 'vintage-letterpress'
  | 'midnight-gold'
  | 'botanical-linen'
  | 'playful-pop'
  | 'terracotta-atelier';

export interface CuratedThemeConfig {
  id: CuratedThemeId;
  name: string;
  tagline: string;
  description: string;
  paperColor: string;
  paperGrainClass: 'paper-grain-light' | 'paper-grain-dark' | 'paper-linen-weave';
  isDarkPaper: boolean;
  frameColor: string;
  headlineColor: string;
  bodyColor: string;
  accentColor: string;
  coverBgColor: string;
  coverGradient: string;
  coverTextureUrl?: string;
  coverInkColor: string;
  waxColor: string;
  waxEdgeColor: string;
  waxRimColor: string;
  waxTextColor: string;
  layoutVariant: CardLayoutVariant;
  particleEffect: CardParticleEffect;
  defaultFontPairing: FontPairingId;
  previewSwatches: [string, string, string];
}

export interface FontPairingConfig {
  id: FontPairingId;
  name: string;
  subtitle: string;
  headlineFontClass: string;
  bodyFontClass: string;
  sampleHeadline: string;
  sampleBody: string;
}

export const FONT_PAIRINGS: Record<FontPairingId, FontPairingConfig> = {
  'editorial-serif': {
    id: 'editorial-serif',
    name: 'Editorial Serif',
    subtitle: 'Cormorant + Jakarta Sans',
    headlineFontClass: 'font-serif',
    bodyFontClass: 'font-sans',
    sampleHeadline: 'Serif Classic',
    sampleBody: 'Crisp modern note',
  },
  'modern-sans': {
    id: 'modern-sans',
    name: 'Modern Sans',
    subtitle: 'Josefin + Jakarta Sans',
    headlineFontClass: 'font-josefin',
    bodyFontClass: 'font-sans',
    sampleHeadline: 'CLEAN GEOMETRIC',
    sampleBody: 'Balanced & airy',
  },
  handwritten: {
    id: 'handwritten',
    name: 'Handwritten',
    subtitle: 'Dancing Script + Caveat',
    headlineFontClass: 'font-dancing',
    bodyFontClass: 'font-caveat',
    sampleHeadline: 'Warm Script',
    sampleBody: 'Hand-penned note',
  },
};

export const FONT_PAIRINGS_LIST: FontPairingConfig[] = Object.values(FONT_PAIRINGS);

export const CURATED_THEMES: Record<CuratedThemeId, CuratedThemeConfig> = {
  'vintage-letterpress': {
    id: 'vintage-letterpress',
    name: 'Vintage Letterpress',
    tagline: 'Cream cotton paper & crimson wax',
    description: 'Warm archival cotton paper with serif typography and a traditional crimson wax seal.',
    paperColor: '#FAF4E8',
    paperGrainClass: 'paper-grain-light',
    isDarkPaper: false,
    frameColor: '#D6C4A8',
    headlineColor: '#251812',
    bodyColor: '#5C463B',
    accentColor: '#8E1B2B',
    coverBgColor: '#F1E5D1',
    coverGradient: 'linear-gradient(145deg, #F5ECDC 0%, #E7D6BC 100%)',
    coverTextureUrl: '/assets/envelope/cover-ivory-linen.webp',
    coverInkColor: '#2B1B14',
    waxColor: '#9B1C2E',
    waxEdgeColor: '#69101D',
    waxRimColor: '#D4AF37',
    waxTextColor: '#FDF7EC',
    layoutVariant: 'editorial-frame',
    particleEffect: 'petals',
    defaultFontPairing: 'editorial-serif',
    previewSwatches: ['#FAF4E8', '#9B1C2E', '#251812'],
  },
  'midnight-gold': {
    id: 'midnight-gold',
    name: 'Midnight Gold',
    tagline: 'Matte charcoal & brushed gold foil',
    description: 'Deep charcoal matte stock with metallic gold double borders and clean modern typography.',
    paperColor: '#13141A',
    paperGrainClass: 'paper-grain-dark',
    isDarkPaper: true,
    frameColor: '#D4AF37',
    headlineColor: '#FAF5E8',
    bodyColor: '#D8CEBA',
    accentColor: '#E3BE62',
    coverBgColor: '#161821',
    coverGradient: 'linear-gradient(145deg, #1E202B 0%, #0E1016 100%)',
    coverTextureUrl: '/assets/envelope/cover-midnight-obsidian.webp',
    coverInkColor: '#FAF5E8',
    waxColor: '#C9A243',
    waxEdgeColor: '#85651D',
    waxRimColor: '#F5DF98',
    waxTextColor: '#15130E',
    layoutVariant: 'luxury-foil',
    particleEffect: 'sparks',
    defaultFontPairing: 'modern-sans',
    previewSwatches: ['#13141A', '#D4AF37', '#FAF5E8'],
  },
  'botanical-linen': {
    id: 'botanical-linen',
    name: 'Botanical Linen',
    tagline: 'Soft sage linen & organic script',
    description: 'Woven off-white sage linen texture, delicate floral foliage accents, and warm script.',
    paperColor: '#EFF3EC',
    paperGrainClass: 'paper-linen-weave',
    isDarkPaper: false,
    frameColor: '#9FB59B',
    headlineColor: '#1F3025',
    bodyColor: '#4B6353',
    accentColor: '#3E6449',
    coverBgColor: '#DCE6D7',
    coverGradient: 'linear-gradient(145deg, #E5EDE0 0%, #CEDAC8 100%)',
    coverTextureUrl: '/assets/envelope/cover-botanical-sage.webp',
    coverInkColor: '#1F3025',
    waxColor: '#486F54',
    waxEdgeColor: '#2D4835',
    waxRimColor: '#C7D8C0',
    waxTextColor: '#F7FAF5',
    layoutVariant: 'botanical-quiet',
    particleEffect: 'petals',
    defaultFontPairing: 'handwritten',
    previewSwatches: ['#EFF3EC', '#486F54', '#1F3025'],
  },
  'playful-pop': {
    id: 'playful-pop',
    name: 'Playful Pop',
    tagline: 'Editorial color & joyful confetti',
    description: 'Crisp gallery stock with vivid coral-cobalt framing, clean sans headings, and confetti.',
    paperColor: '#FFF7EE',
    paperGrainClass: 'paper-grain-light',
    isDarkPaper: false,
    frameColor: '#1C1917',
    headlineColor: '#18181B',
    bodyColor: '#474752',
    accentColor: '#E11D48',
    coverBgColor: '#FFECE4',
    coverGradient: 'linear-gradient(145deg, #FFF1EA 0%, #FFD6C8 100%)',
    coverTextureUrl: '/assets/envelope/cover-blush-chamomile.webp',
    coverInkColor: '#18181B',
    waxColor: '#E11D48',
    waxEdgeColor: '#9F1239',
    waxRimColor: '#FDE047',
    waxTextColor: '#FFF8F4',
    layoutVariant: 'bold-pop',
    particleEffect: 'confetti',
    defaultFontPairing: 'modern-sans',
    previewSwatches: ['#FFF7EE', '#E11D48', '#1D4ED8'],
  },
  'terracotta-atelier': {
    id: 'terracotta-atelier',
    name: 'Terracotta Atelier',
    tagline: 'Sunlit clay & hearth warmth',
    description: 'Sunbaked parchment with warm sienna accents, sculpted clay seal, and intimate serifs.',
    paperColor: '#FBF2EA',
    paperGrainClass: 'paper-grain-light',
    isDarkPaper: false,
    frameColor: '#CC7E62',
    headlineColor: '#2B1B15',
    bodyColor: '#69463A',
    accentColor: '#B54B2E',
    coverBgColor: '#B85335',
    coverGradient: 'linear-gradient(145deg, #C75D3D 0%, #963B22 100%)',
    coverTextureUrl: '/assets/envelope/cover-terracotta-blush.webp',
    coverInkColor: '#FDF6EE',
    waxColor: '#D4A359',
    waxEdgeColor: '#9A6F30',
    waxRimColor: '#FCE8C5',
    waxTextColor: '#2B1B15',
    layoutVariant: 'vintage-postcard',
    particleEffect: 'fireflies',
    defaultFontPairing: 'editorial-serif',
    previewSwatches: ['#FBF2EA', '#B85335', '#2B1B15'],
  },
};

export const CURATED_THEMES_LIST: CuratedThemeConfig[] = Object.values(CURATED_THEMES);

function getThemeConfig(themeId?: string | null): CuratedThemeConfig | null {
  if (!themeId) return null;
  const key = themeId.toLowerCase().trim() as CuratedThemeId;
  return CURATED_THEMES[key] || null;
}

export function resolveCardTheme(design?: CardDesign | null): CuratedThemeConfig {
  const direct = getThemeConfig(design?.themeId);
  if (direct) return direct;

  // Infer closest theme cleanly from existing design attributes
  const bg = (design?.backgroundColor || '').toLowerCase();
  const variant = (design?.layoutVariant || '').toLowerCase();
  if (variant.includes('foil') || bg.startsWith('#0') || bg.startsWith('#1') || bg.startsWith('#2')) {
    return CURATED_THEMES['midnight-gold'];
  }
  if (variant.includes('botanical') || variant.includes('fern') || variant.includes('olive')) {
    return CURATED_THEMES['botanical-linen'];
  }
  if (variant.includes('bold') || variant.includes('swiss') || variant.includes('cobalt')) {
    return CURATED_THEMES['playful-pop'];
  }
  if (variant.includes('sienna') || variant.includes('terracotta') || design?.occasion === 'thank-you') {
    return CURATED_THEMES['terracotta-atelier'];
  }
  return CURATED_THEMES['vintage-letterpress'];
}

export function applyCuratedThemeToDesign(design: CardDesign, themeId: CuratedThemeId): CardDesign {
  const theme = CURATED_THEMES[themeId];
  if (!theme) return design;
  const pairing = FONT_PAIRINGS[theme.defaultFontPairing];

  const updatedElements = (design.elements || []).map((el, idx) => {
    if (el.type !== 'text') return el;
    const isHeadline =
      el.id?.endsWith('-hl') ||
      el.id?.includes('headline') ||
      el.id === 'init_title' ||
      (el.fontSize || 0) >= 24 ||
      idx === 0;

    return {
      ...el,
      color: isHeadline ? theme.headlineColor : theme.bodyColor,
      fontFamily: pairing
        ? isHeadline
          ? pairing.headlineFontClass
          : pairing.bodyFontClass
        : el.fontFamily,
    };
  });

  return {
    ...design,
    themeId: theme.id,
    fontPairing: theme.defaultFontPairing,
    layoutVariant: theme.layoutVariant,
    particleEffect: theme.particleEffect,
    backgroundColor: theme.paperColor,
    backgroundGradient: undefined,
    backgroundImage: undefined,
    backgroundPattern: 'none',
    coverColor: theme.coverBgColor,
    coverGradient: theme.coverGradient,
    elements: updatedElements,
  };
}

export function applyFontPairingToDesign(design: CardDesign, pairingId: FontPairingId): CardDesign {
  const pairing = FONT_PAIRINGS[pairingId];
  if (!pairing) return design;

  const updatedElements = (design.elements || []).map((el, idx) => {
    if (el.type !== 'text') return el;
    const isHeadline =
      el.id?.endsWith('-hl') ||
      el.id?.includes('headline') ||
      el.id === 'init_title' ||
      (el.fontSize || 0) >= 24 ||
      idx === 0;

    return {
      ...el,
      fontFamily: isHeadline ? pairing.headlineFontClass : pairing.bodyFontClass,
    };
  });

  return {
    ...design,
    fontPairing: pairing.id,
    elements: updatedElements,
  };
}

let studioFontsInjected = false;
export function ensureStudioFontsLoaded(): void {
  if (typeof document === 'undefined' || studioFontsInjected) return;
  studioFontsInjected = true;
  const href =
    'https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&family=Cinzel:wght@600;700&family=Dancing+Script:wght@600;700&family=Great+Vibes&family=Instrument+Serif:ital@0;1&family=Josefin+Sans:wght@400;600;700&display=swap';
  if (document.querySelector(`link[href="${href}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  document.head.appendChild(link);
}
