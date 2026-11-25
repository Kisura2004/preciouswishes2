import { CardDesign, CardLayoutVariant } from '../types';

export interface Batch4Template {
  id: string;
  title: string;
  category: string;
  occasion: string;
  layoutVariant: CardLayoutVariant;
  headline: string;
  defaultMessage: string;
  tags: string[];
  tag: string;
  keywords: string[];
  description: string;
  image?: string;
  design: CardDesign;
}

export const BATCH_4_TEMPLATES: Batch4Template[] = [
  // =========================================================================
  // CATEGORY 10: CHRISTMAS & NEW YEAR (holidays-christmas) — 4 Distinct Designs
  // =========================================================================

  // 1. xmas-pine-candlelight (Layout: asymmetric-right-strip, Photo)
  {
    id: 'xmas-pine-candlelight',
    title: 'Pine & Taper Candlelight Tall Editorial',
    category: 'holidays-christmas',
    occasion: 'holidays-christmas',
    layoutVariant: 'asymmetric-right-strip',
    headline: 'Merry Christmas',
    defaultMessage: 'Wishing you slow mornings, warm company, and quiet joy this season.',
    tags: ['Christmas & New Year', 'Editorial Minimal', 'Cozy & Warm'],
    tag: 'Christmas & New Year',
    keywords: ['christmas', 'xmas', 'holiday', 'pine', 'candles', 'winter', 'minimalist', 'cozy'],
    description: 'Deep matte pine-green cardstock with tall vertical 35mm film photo tucked asymmetrically on the right and refined cream serif headline on the left.',
    image: '/templates/batch-4/xmas-pine-candlelight.webp',
    design: {
      occasion: 'holidays-christmas',
      layoutVariant: 'asymmetric-right-strip',
      tone: 'warm',
      particleEffect: 'none',
      backgroundColor: '#243B2E',
      aspectRatio: 'portrait',
      musicTrack: 'christmas',
      musicInstrument: 'celeste',
      coverTitle: 'MERRY CHRISTMAS',
      coverSubtitle: 'Warm company & quiet joy',
      coverColor: '#17271E',
      elements: [
        {
          id: 'xmas-pine-headline',
          type: 'text',
          x: 26,
          y: 27,
          width: 196,
          rotation: 0,
          zIndex: 2,
          text: 'Merry\nChristmas',
          fontFamily: 'font-serif',
          fontSize: 31,
          color: '#FAF7F2',
          align: 'left',
          bold: false
        },
        {
          id: 'xmas-pine-message',
          type: 'text',
          x: 26,
          y: 59,
          width: 196,
          rotation: 0,
          zIndex: 2,
          text: 'Wishing you slow mornings,\nwarm company, and quiet joy\nthis season.',
          fontFamily: 'font-serif',
          fontSize: 15.5,
          color: '#E5DFD3',
          align: 'left',
          bold: false
        },
        {
          id: 'xmas-pine-photo',
          type: 'image',
          x: 74,
          y: 50,
          width: 222,
          height: 640,
          rotation: 0,
          zIndex: 1,
          src: '/templates/batch-4/xmas-pine-candlelight.webp',
          objectFit: 'cover',
          borderRadius: 6
        }
      ]
    }
  },

  // 2. newyear-2027-coupe (Layout: numeral-header-photo, Photo)
  {
    id: 'newyear-2027-coupe',
    title: '2027 Champagne Coupe Minimalist Editorial',
    category: 'holidays-christmas',
    occasion: 'holidays-christmas',
    layoutVariant: 'numeral-header-photo',
    headline: '2027',
    defaultMessage: 'Happy New Year — here’s to fresh beginnings and days worth remembering.',
    tags: ['Christmas & New Year', 'Editorial Minimal'],
    tag: 'Christmas & New Year',
    keywords: ['new year', '2027', 'happy new year', 'champagne', 'celebration', 'minimal', 'modern'],
    description: 'Heavy warm cotton ivory cardstock with oversized dark charcoal editorial serif headline, single-line note, and sunlit champagne coupe photo anchored across the bottom half.',
    image: '/templates/batch-4/newyear-2027-coupe.webp',
    design: {
      occasion: 'holidays-christmas',
      layoutVariant: 'numeral-header-photo',
      tone: 'punchy',
      particleEffect: 'sparks',
      backgroundColor: '#F6F3EC',
      aspectRatio: 'portrait',
      musicTrack: 'celebrate',
      musicInstrument: 'chime',
      coverTitle: '2027',
      coverSubtitle: 'Happy New Year',
      coverColor: '#1C1917',
      elements: [
        {
          id: 'newyear-coupe-headline',
          type: 'text',
          x: 50,
          y: 18,
          width: 400,
          rotation: 0,
          zIndex: 2,
          text: '2027',
          fontFamily: 'font-serif',
          fontSize: 56,
          color: '#1C1917',
          align: 'center',
          bold: false
        },
        {
          id: 'newyear-coupe-message',
          type: 'text',
          x: 50,
          y: 33,
          width: 400,
          rotation: 0,
          zIndex: 2,
          text: 'Happy New Year — here’s to fresh beginnings and days worth remembering.',
          fontFamily: 'font-sans',
          fontSize: 17,
          color: '#44403C',
          align: 'center',
          bold: false
        },
        {
          id: 'newyear-coupe-photo',
          type: 'image',
          x: 50,
          y: 71,
          width: 420,
          height: 320,
          rotation: 0,
          zIndex: 1,
          src: '/templates/batch-4/newyear-2027-coupe.webp',
          objectFit: 'cover',
          borderRadius: 8
        }
      ]
    }
  },

  // 3. xmas-oxblood-letterpress (Layout: negative-space-letterpress, Zero Photo)
  {
    id: 'xmas-oxblood-letterpress',
    title: 'Oxblood Burgundy Pure Letterpress Season’s Greetings',
    category: 'holidays-christmas',
    occasion: 'holidays-christmas',
    layoutVariant: 'negative-space-letterpress',
    headline: 'Season’s Greetings',
    defaultMessage: 'Sending warmth, peace, and every good wish to you and yours this holiday season.',
    tags: ['Christmas & New Year', 'Editorial Minimal', 'Heartfelt'],
    tag: 'Christmas & New Year',
    keywords: ['christmas', 'seasons greetings', 'holiday', 'luxury', 'minimalist', 'formal', 'business', 'letterpress'],
    description: 'Deep matte oxblood burgundy cardstock with 80% intentional negative space, refined cream classic serif headline, and compact understated message.',
    design: {
      occasion: 'holidays-christmas',
      layoutVariant: 'negative-space-letterpress',
      tone: 'formal',
      particleEffect: 'none',
      backgroundColor: '#4A141E',
      aspectRatio: 'portrait',
      musicTrack: 'christmas',
      musicInstrument: 'celeste',
      coverTitle: 'SEASON’S GREETINGS',
      coverSubtitle: 'Warmth, peace, and good wishes',
      coverColor: '#2D0B12',
      elements: [
        {
          id: 'xmas-letterpress-headline',
          type: 'text',
          x: 50,
          y: 64,
          width: 380,
          rotation: 0,
          zIndex: 2,
          text: 'Season’s\nGreetings',
          fontFamily: 'font-serif',
          fontSize: 38,
          color: '#FAF7F2',
          align: 'left',
          bold: false
        },
        {
          id: 'xmas-letterpress-message',
          type: 'text',
          x: 50,
          y: 81,
          width: 380,
          rotation: 0,
          zIndex: 2,
          text: 'Sending warmth, peace, and every good wish\nto you and yours this holiday season.',
          fontFamily: 'font-serif',
          fontSize: 17.5,
          color: '#E7DCD0',
          align: 'left',
          bold: false
        }
      ]
    }
  },

  // 4. newyear-winter-corner (Layout: corner-inset-editorial, Photo)
  {
    id: 'newyear-winter-corner',
    title: 'Stone Linen Winter Cedar Inset Card',
    category: 'holidays-christmas',
    occasion: 'holidays-christmas',
    layoutVariant: 'corner-inset-editorial',
    headline: 'Warm Winter Wishes',
    defaultMessage: 'Hope the holidays give you a real chance to unplug, recharge, and head into the new year feeling bright.',
    tags: ['Christmas & New Year', 'Cozy & Warm', 'Editorial Minimal'],
    tag: 'Christmas & New Year',
    keywords: ['winter', 'holiday', 'christmas', 'new year', 'snow', 'minimal', 'cedar'],
    description: 'Warm pale stone-linen cardstock with small crisp sans-serif headline in the top-left and square-ish snowy evergreen photo tucked into the bottom-right quadrant.',
    image: '/templates/batch-4/newyear-winter-corner.webp',
    design: {
      occasion: 'holidays-christmas',
      layoutVariant: 'corner-inset-editorial',
      tone: 'warm',
      particleEffect: 'none',
      backgroundColor: '#ECE9E2',
      aspectRatio: 'portrait',
      musicTrack: 'christmas',
      musicInstrument: 'ambient',
      coverTitle: 'WARM WINTER WISHES',
      coverSubtitle: 'Unplug, recharge, and shine bright',
      coverColor: '#292524',
      elements: [
        {
          id: 'winter-corner-headline',
          type: 'text',
          x: 50,
          y: 16,
          width: 400,
          rotation: 0,
          zIndex: 2,
          text: 'Warm Winter Wishes',
          fontFamily: 'font-sans',
          fontSize: 36,
          color: '#1C1917',
          align: 'right',
          bold: true
        },
        {
          id: 'winter-corner-message',
          type: 'text',
          x: 50,
          y: 31,
          width: 400,
          rotation: 0,
          zIndex: 2,
          text: 'Hope the holidays give you a real chance to unplug, recharge,\nand head into the new year feeling bright.',
          fontFamily: 'font-sans',
          fontSize: 16.5,
          color: '#44403C',
          align: 'right',
          bold: false
        },
        {
          id: 'winter-corner-photo',
          type: 'image',
          x: 58,
          y: 69,
          width: 310,
          height: 310,
          rotation: 0,
          zIndex: 1,
          src: '/templates/batch-4/newyear-winter-corner.webp',
          objectFit: 'cover',
          borderRadius: 8
        }
      ]
    }
  },

  // =========================================================================
  // CATEGORY 11: DIWALI, EID & FESTIVALS (festivals) — 4 Distinct Designs
  // =========================================================================

  // 5. diwali-marigold-terracotta (Layout: top-right-quadrant-photo, Photo)
  {
    id: 'diwali-marigold-terracotta',
    title: 'Terracotta Sand Marigold & Diya Card',
    category: 'festivals',
    occasion: 'festivals',
    layoutVariant: 'top-right-quadrant-photo',
    headline: 'Happy Diwali',
    defaultMessage: 'May your home be filled with warmth, light, and good fortune.',
    tags: ['Diwali & Festivals', 'Cozy & Warm', 'Editorial Minimal'],
    tag: 'Diwali & Festivals',
    keywords: ['diwali', 'deepavali', 'festival of lights', 'marigold', 'diya', 'hindu', 'celebration', 'terracotta'],
    description: 'Warm matte terracotta-sand cardstock with tight vertical macro photo of glowing diya and marigolds in top-right, and bold grotesque headline at bottom-left.',
    image: '/templates/batch-4/diwali-marigold-terracotta.webp',
    design: {
      occasion: 'festivals',
      layoutVariant: 'top-right-quadrant-photo',
      tone: 'warm',
      particleEffect: 'sparks',
      backgroundColor: '#C9936B',
      aspectRatio: 'portrait',
      musicTrack: 'celebrate',
      musicInstrument: 'flute',
      coverTitle: 'HAPPY DIWALI',
      coverSubtitle: 'Warmth, light, and good fortune',
      coverColor: '#7C2D12',
      elements: [
        {
          id: 'diwali-terracotta-photo',
          type: 'image',
          x: 67,
          y: 31,
          width: 255,
          height: 325,
          rotation: 0,
          zIndex: 1,
          src: '/templates/batch-4/diwali-marigold-terracotta.webp',
          objectFit: 'cover',
          borderRadius: 8
        },
        {
          id: 'diwali-terracotta-headline',
          type: 'text',
          x: 45,
          y: 68,
          width: 370,
          rotation: 0,
          zIndex: 2,
          text: 'Happy\nDiwali',
          fontFamily: 'font-sans',
          fontSize: 35,
          color: '#1C1917',
          align: 'left',
          bold: true
        },
        {
          id: 'diwali-terracotta-message',
          type: 'text',
          x: 45,
          y: 83,
          width: 370,
          rotation: 0,
          zIndex: 2,
          text: 'May your home be filled with warmth, light, and good fortune.',
          fontFamily: 'font-sans',
          fontSize: 16.5,
          color: '#292524',
          align: 'left',
          bold: false
        }
      ]
    }
  },

  // 6. eid-arch-shadow (Layout: architectural-inset, Photo)
  {
    id: 'eid-arch-shadow',
    title: 'Muted Sage Linen Arched Shadow Eid Card',
    category: 'festivals',
    occasion: 'festivals',
    layoutVariant: 'architectural-inset',
    headline: 'Eid Mubarak',
    defaultMessage: 'Wishing you and your family peace, joy, and countless blessings.',
    tags: ['Diwali & Festivals', 'Editorial Minimal', 'Heartfelt'],
    tag: 'Diwali & Festivals',
    keywords: ['eid', 'eid mubarak', 'ramadan', 'islamic', 'festival', 'blessings', 'minimal', 'sage'],
    description: 'Soft muted sage-linen cardstock with atmospheric sunlight arched window shadow photo in upper-right, and refined dark charcoal serif headline in bottom-left.',
    image: '/templates/batch-4/eid-arch-shadow.webp',
    design: {
      occasion: 'festivals',
      layoutVariant: 'architectural-inset',
      tone: 'formal',
      particleEffect: 'none',
      backgroundColor: '#C9CBBF',
      aspectRatio: 'portrait',
      musicTrack: 'celebrate',
      musicInstrument: 'ambient',
      coverTitle: 'EID MUBARAK',
      coverSubtitle: 'Peace, joy, and countless blessings',
      coverColor: '#2D372E',
      elements: [
        {
          id: 'eid-arch-photo',
          type: 'image',
          x: 67,
          y: 31,
          width: 255,
          height: 325,
          rotation: 0,
          zIndex: 1,
          src: '/templates/batch-4/eid-arch-shadow.webp',
          objectFit: 'cover',
          borderRadius: 8
        },
        {
          id: 'eid-arch-headline',
          type: 'text',
          x: 45,
          y: 68,
          width: 370,
          rotation: 0,
          zIndex: 2,
          text: 'Eid\nMubarak',
          fontFamily: 'font-serif',
          fontSize: 35,
          color: '#1C1917',
          align: 'left',
          bold: false
        },
        {
          id: 'eid-arch-message',
          type: 'text',
          x: 45,
          y: 83,
          width: 370,
          rotation: 0,
          zIndex: 2,
          text: 'Wishing you and your family peace, joy, and countless blessings.',
          fontFamily: 'font-serif',
          fontSize: 16.5,
          color: '#292524',
          align: 'left',
          bold: false
        }
      ]
    }
  },

  // 7. avurudu-sunlit-marigolds (Layout: edge-bleed-left-strip, Photo)
  {
    id: 'avurudu-sunlit-marigolds',
    title: 'Warm Cotton Rag Avurudu Marigolds & Pahana',
    category: 'festivals',
    occasion: 'festivals',
    layoutVariant: 'edge-bleed-left-strip',
    headline: 'Suba Aluth Avuruddak',
    defaultMessage: 'Wishing you and your family a joyful, peaceful, and prosperous Sinhala & Tamil New Year.',
    tags: ['Diwali & Festivals', 'Heartfelt', 'Cozy & Warm'],
    tag: 'Diwali & Festivals',
    keywords: ['avurudu', 'sinhala new year', 'tamil new year', 'puthandu', 'sri lanka', 'cultural', 'new year', 'festival'],
    description: 'Warm off-white cotton rag cardstock with vertical 35mm film photograph of marigolds and antique brass oil lamp anchored along left, with refined typography on the right.',
    image: '/templates/batch-4/avurudu-sunlit-marigolds.webp',
    design: {
      occasion: 'festivals',
      layoutVariant: 'edge-bleed-left-strip',
      tone: 'warm',
      particleEffect: 'none',
      backgroundColor: '#F8F6F1',
      aspectRatio: 'portrait',
      musicTrack: 'celebrate',
      musicInstrument: 'flute',
      coverTitle: 'SUBA ALUTH AVURUDDAK',
      coverSubtitle: 'Prosperity, peace, and new beginnings',
      coverColor: '#78350F',
      elements: [
        {
          id: 'avurudu-left-photo',
          type: 'image',
          x: 26,
          y: 50,
          width: 222,
          height: 640,
          rotation: 0,
          zIndex: 1,
          src: '/templates/batch-4/avurudu-sunlit-marigolds.webp',
          objectFit: 'cover',
          borderRadius: 6
        },
        {
          id: 'avurudu-right-headline',
          type: 'text',
          x: 74,
          y: 30,
          width: 196,
          rotation: 0,
          zIndex: 2,
          text: 'Suba Aluth\nAvuruddak',
          fontFamily: 'font-serif',
          fontSize: 30,
          color: '#1C1917',
          align: 'left',
          bold: false
        },
        {
          id: 'avurudu-right-message',
          type: 'text',
          x: 74,
          y: 60,
          width: 196,
          rotation: 0,
          zIndex: 2,
          text: 'Wishing you and your family\na joyful, peaceful, and prosperous\nSinhala & Tamil New Year.',
          fontFamily: 'font-serif',
          fontSize: 15.5,
          color: '#44403C',
          align: 'left',
          bold: false
        }
      ]
    }
  },

  // 8. diwali-saffron-swiss (Layout: swiss-editorial-type, Zero Photo)
  {
    id: 'diwali-saffron-swiss',
    title: 'Saffron Ochre Swiss Editorial Festival of Lights',
    category: 'festivals',
    occasion: 'festivals',
    layoutVariant: 'swiss-editorial-type',
    headline: 'FESTIVAL OF LIGHTS',
    defaultMessage: 'Wishing you bright beginnings, abundant joy, and a year that shines from the inside out.',
    tags: ['Diwali & Festivals', 'Bold Typography'],
    tag: 'Diwali & Festivals',
    keywords: ['diwali', 'deepavali', 'festival', 'lights', 'modern', 'minimal', 'typography', 'saffron'],
    description: 'Vibrant matte editorial saffron-ochre cardstock with bold condensed dark-charcoal uppercase headline aligned flush-left across upper half and compact message at bottom-left.',
    design: {
      occasion: 'festivals',
      layoutVariant: 'swiss-editorial-type',
      tone: 'punchy',
      particleEffect: 'sparks',
      backgroundColor: '#DF9A36',
      aspectRatio: 'portrait',
      musicTrack: 'celebrate',
      musicInstrument: 'arcade',
      coverTitle: 'FESTIVAL OF LIGHTS',
      coverSubtitle: 'Bright beginnings & abundant joy',
      coverColor: '#78350F',
      elements: [
        {
          id: 'diwali-swiss-headline',
          type: 'text',
          x: 50,
          y: 34,
          width: 380,
          rotation: 0,
          zIndex: 2,
          text: 'FESTIVAL\nOF LIGHTS',
          fontFamily: 'font-sans',
          fontSize: 42,
          color: '#1C1917',
          align: 'left',
          bold: true
        },
        {
          id: 'diwali-swiss-message',
          type: 'text',
          x: 50,
          y: 68,
          width: 380,
          rotation: 0,
          zIndex: 2,
          text: 'Wishing you bright beginnings, abundant joy, and a year that shines from the inside out.',
          fontFamily: 'font-sans',
          fontSize: 18,
          color: '#292524',
          align: 'left',
          bold: false
        }
      ]
    }
  },

  // =========================================================================
  // CATEGORY 12: MOTHER'S & FATHER'S DAY (family-days) — 4 Distinct Designs
  // =========================================================================

  // 9. mothers-pressed-rose (Layout: botanical-scan-asymmetric, Photo)
  {
    id: 'mothers-pressed-rose',
    title: 'Archival Pressed Rose Stem Mother’s Day Card',
    category: 'family-days',
    occasion: 'family-days',
    layoutVariant: 'botanical-scan-asymmetric',
    headline: 'For Mom',
    defaultMessage: 'Thank you for your endless warmth, patience, and quiet strength.',
    tags: ['Botanical & Floral', 'Heartfelt', 'Editorial Minimal'],
    tag: 'Botanical & Floral',
    keywords: ['mothers day', 'mom', 'mother', 'floral', 'pressed flower', 'love', 'gratitude', 'rose'],
    description: 'Thick textured ivory rag paper with an authentic archival museum flatbed scan of real pressed garden rose stem off-center right, and delicate italic serif headline at bottom-left.',
    image: '/templates/batch-4/mothers-pressed-rose.webp',
    design: {
      occasion: 'family-days',
      layoutVariant: 'botanical-scan-asymmetric',
      tone: 'warm',
      particleEffect: 'petals',
      backgroundColor: '#F7F5F0',
      aspectRatio: 'portrait',
      musicTrack: 'custom',
      musicInstrument: 'violin',
      coverTitle: 'FOR MOM',
      coverSubtitle: 'Warmth, patience, and quiet strength',
      coverColor: '#4A141E',
      elements: [
        {
          id: 'mothers-rose-scan',
          type: 'image',
          x: 67,
          y: 31,
          width: 255,
          height: 325,
          rotation: 0,
          zIndex: 1,
          src: '/templates/batch-4/mothers-pressed-rose.webp',
          objectFit: 'contain',
          borderRadius: 8
        },
        {
          id: 'mothers-rose-headline',
          type: 'text',
          x: 45,
          y: 68,
          width: 370,
          rotation: 0,
          zIndex: 2,
          text: 'For Mom',
          fontFamily: 'font-serif',
          fontSize: 35,
          color: '#1C1917',
          align: 'left',
          bold: false,
          italic: true
        },
        {
          id: 'mothers-rose-message',
          type: 'text',
          x: 45,
          y: 83,
          width: 370,
          rotation: 0,
          zIndex: 2,
          text: 'Thank you for your endless warmth, patience, and quiet strength.',
          fontFamily: 'font-serif',
          fontSize: 16.5,
          color: '#44403C',
          align: 'left',
          bold: false,
          italic: true
        }
      ]
    }
  },

  // 10. mothers-stone-letterpress (Layout: quiet-corner-letterpress, Zero Photo)
  {
    id: 'mothers-stone-letterpress',
    title: 'Stone Grey Letterpress Quiet Mother’s Day Note',
    category: 'family-days',
    occasion: 'family-days',
    layoutVariant: 'quiet-corner-letterpress',
    headline: 'Happy Mother’s Day',
    defaultMessage: 'For every quiet sacrifice, every comforting word, and all the love you give so effortlessly—thank you for being you.',
    tags: ['Editorial Minimal', 'Heartfelt'],
    tag: 'Editorial Minimal',
    keywords: ['mothers day', 'mom', 'minimalist', 'letterpress', 'classic', 'thank you', 'stone'],
    description: 'Thick pale stone-grey letterpress cardstock with 80% open tactile paper texture, understated italic serif headline in the top-left, and a warm grounded note.',
    design: {
      occasion: 'family-days',
      layoutVariant: 'quiet-corner-letterpress',
      tone: 'formal',
      particleEffect: 'none',
      backgroundColor: '#DFDDD7',
      aspectRatio: 'portrait',
      musicTrack: 'custom',
      musicInstrument: 'celeste',
      coverTitle: 'HAPPY MOTHER’S DAY',
      coverSubtitle: 'With gratitude and love',
      coverColor: '#292524',
      elements: [
        {
          id: 'mothers-stone-headline',
          type: 'text',
          x: 50,
          y: 64,
          width: 380,
          rotation: 0,
          zIndex: 2,
          text: 'Happy Mother’s Day',
          fontFamily: 'font-serif',
          fontSize: 36,
          color: '#1C1917',
          align: 'left',
          bold: false,
          italic: true
        },
        {
          id: 'mothers-stone-message',
          type: 'text',
          x: 50,
          y: 81,
          width: 380,
          rotation: 0,
          zIndex: 2,
          text: 'For every quiet sacrifice, every comforting word, and all the love\nyou give so effortlessly—thank you for being you.',
          fontFamily: 'font-serif',
          fontSize: 17.5,
          color: '#383533',
          align: 'left',
          bold: false
        }
      ]
    }
  },

  // 11. fathers-coastal-monochrome (Layout: top-left-mono-photo, Photo)
  {
    id: 'fathers-coastal-monochrome',
    title: 'Recycled Oat Speckle Coastal B&W Father’s Day Card',
    category: 'family-days',
    occasion: 'family-days',
    layoutVariant: 'top-left-mono-photo',
    headline: 'Happy Father’s Day',
    defaultMessage: 'Grateful for your steady guidance and every lesson along the way.',
    tags: ['Editorial Minimal', 'Heartfelt'],
    tag: 'Editorial Minimal',
    keywords: ['fathers day', 'dad', 'father', 'monochrome', 'black and white', 'minimal', 'classic', 'coastal'],
    description: 'Speckled recycled oat cardstock with candid black-and-white 35mm Ilford film photo in upper-left and clean modern sans-serif typography flush-right at bottom-right.',
    image: '/templates/batch-4/fathers-coastal-monochrome.webp',
    design: {
      occasion: 'family-days',
      layoutVariant: 'top-left-mono-photo',
      tone: 'formal',
      particleEffect: 'none',
      backgroundColor: '#E6E2D8',
      aspectRatio: 'portrait',
      musicTrack: 'custom',
      musicInstrument: 'ambient',
      coverTitle: 'HAPPY FATHER’S DAY',
      coverSubtitle: 'Steady guidance & lessons along the way',
      coverColor: '#1C1917',
      elements: [
        {
          id: 'fathers-mono-photo',
          type: 'image',
          x: 33,
          y: 31,
          width: 255,
          height: 325,
          rotation: 0,
          zIndex: 1,
          src: '/templates/batch-4/fathers-coastal-monochrome.webp',
          objectFit: 'cover',
          borderRadius: 8
        },
        {
          id: 'fathers-mono-headline',
          type: 'text',
          x: 55,
          y: 68,
          width: 370,
          rotation: 0,
          zIndex: 2,
          text: 'Happy\nFather’s\nDay',
          fontFamily: 'font-sans',
          fontSize: 35,
          color: '#1C1917',
          align: 'right',
          bold: true
        },
        {
          id: 'fathers-mono-message',
          type: 'text',
          x: 55,
          y: 83,
          width: 370,
          rotation: 0,
          zIndex: 2,
          text: 'Grateful for your steady guidance and every lesson along the way.',
          fontFamily: 'font-sans',
          fontSize: 16.5,
          color: '#383533',
          align: 'right',
          bold: false
        }
      ]
    }
  },

  // 12. fathers-slate-stripe (Layout: architectural-edge-band, Zero Photo)
  {
    id: 'fathers-slate-stripe',
    title: 'Textured Oat Linen Slate Band Father’s Day Card',
    category: 'family-days',
    occasion: 'family-days',
    layoutVariant: 'architectural-edge-band',
    headline: 'Best Dad',
    defaultMessage: 'Thank you for always being the calmest voice in the room and the first one to show up when it matters.',
    tags: ['Editorial Minimal', 'Heartfelt', 'Bold Typography'],
    tag: 'Editorial Minimal',
    keywords: ['fathers day', 'dad', 'father', 'minimalist', 'architectural', 'modern', 'slate'],
    description: 'Thick textured oat-linen cardstock with an architectural vertical band of matte slate-blue ink along the left and understated dark charcoal serif typography flush-right.',
    design: {
      occasion: 'family-days',
      layoutVariant: 'architectural-edge-band',
      tone: 'formal',
      particleEffect: 'none',
      backgroundColor: '#E5DFD3',
      aspectRatio: 'portrait',
      musicTrack: 'custom',
      musicInstrument: 'ambient',
      coverTitle: 'BEST DAD',
      coverSubtitle: 'The calmest voice in the room',
      coverColor: '#334155',
      elements: [
        {
          id: 'fathers-slate-headline',
          type: 'text',
          x: 57,
          y: 32,
          width: 340,
          rotation: 0,
          zIndex: 2,
          text: 'Best Dad',
          fontFamily: 'font-serif',
          fontSize: 36,
          color: '#1C1917',
          align: 'right',
          bold: false
        },
        {
          id: 'fathers-slate-message',
          type: 'text',
          x: 57,
          y: 58,
          width: 340,
          rotation: 0,
          zIndex: 2,
          text: 'Thank you for always being the calmest voice in the room\nand the first one to show up when it matters.',
          fontFamily: 'font-sans',
          fontSize: 17.5,
          color: '#383533',
          align: 'right',
          bold: false
        }
      ]
    }
  }
];
