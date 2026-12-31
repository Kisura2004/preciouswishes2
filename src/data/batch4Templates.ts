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

  // 2a. newyear-2027-letterpress (SVG/CSS only, Midnight Navy & Antique Gold Letterpress)
  {
    id: 'newyear-2027-letterpress',
    title: 'Midnight Letterpress 2027',
    category: 'holidays-christmas',
    occasion: 'new-year',
    layoutVariant: 'midnight-letterpress-2027',
    headline: '2027',
    defaultMessage: 'Here is to the quiet moments, the brave beginnings and the people who make every year worth celebrating. Wishing you a gentle, joyful 2027.',
    tags: ['New Year 2027', 'Editorial Minimal', 'Dark Gold Foil'],
    tag: 'New Year 2027',
    keywords: ['new year', '2027', 'happy new year', 'letterpress', 'midnight', 'navy', 'gold', 'champagne', 'editorial'],
    description: 'Deep midnight navy letterpress cardstock with a fine antique gold inner border, large Cormorant Garamond 2027 numeral and a hand-drawn line champagne coupe.',
    design: {
      occasion: 'new-year',
      themeId: 'midnight-gold',
      layoutVariant: 'midnight-letterpress-2027',
      tone: 'warm',
      particleEffect: 'none',
      backgroundColor: '#14182B',
      aspectRatio: 'portrait',
      musicTrack: 'festive',
      musicInstrument: 'chime',
      coverTitle: '2027',
      coverSubtitle: 'Happy New Year',
      coverColor: '#14182B',
      elements: [
        {
          id: 'ny27-lp-eyebrow',
          type: 'text',
          x: 50,
          y: 16,
          width: 340,
          rotation: 0,
          zIndex: 2,
          text: 'H A P P Y   N E W   Y E A R',
          fontFamily: 'font-sans',
          fontSize: 10,
          color: '#B8975A',
          align: 'center',
          bold: false
        },
        {
          id: 'ny27-lp-headline',
          type: 'text',
          x: 50,
          y: 26,
          width: 360,
          rotation: 0,
          zIndex: 2,
          text: '2027',
          fontFamily: 'font-serif',
          fontSize: 64,
          color: '#F2E8D5',
          align: 'center',
          bold: false
        },
        {
          id: 'ny27-lp-message',
          type: 'text',
          x: 50,
          y: 48,
          width: 344,
          rotation: 0,
          zIndex: 2,
          text: 'Here is to the quiet moments, the brave beginnings and the people who make every year worth celebrating. Wishing you a gentle, joyful 2027.',
          fontFamily: 'font-serif',
          fontSize: 15,
          color: '#DFD6C3',
          align: 'center',
          bold: false
        }
      ]
    }
  },

  // 2. newyear-2027-coupe (Layout: numeral-header-photo, Photo)
  {
    id: 'newyear-2027-coupe',
    title: '2027 Champagne Coupe Minimalist Editorial',
    category: 'holidays-christmas',
    occasion: 'new-year',
    layoutVariant: 'numeral-header-photo',
    headline: '2027',
    defaultMessage: 'Happy New Year — here’s to fresh beginnings and days worth remembering.',
    tags: ['New Year 2027', 'Editorial Minimal'],
    tag: 'New Year 2027',
    keywords: ['new year', '2027', 'happy new year', 'champagne', 'celebration', 'minimal', 'modern'],
    description: 'Heavy warm cotton ivory cardstock with oversized dark charcoal editorial serif headline, single-line note, and sunlit champagne coupe photo anchored across the bottom half.',
    image: '/templates/batch-4/newyear-2027-coupe.webp',
    design: {
      occasion: 'new-year',
      layoutVariant: 'numeral-header-photo',
      tone: 'punchy',
      particleEffect: 'sparks',
      backgroundColor: '#F6F3EC',
      aspectRatio: 'portrait',
      musicTrack: 'festive',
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
