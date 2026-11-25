import { CardDesign, CardLayoutVariant } from '../types';

export interface Batch3Template {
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

export const BATCH_3_TEMPLATES: Batch3Template[] = [
  // =========================================================================
  // CATEGORY 7: GET WELL SOON (get-well) — 4 Boutique Editorial Designs
  // =========================================================================

  // 1. getwell-steeping-tea (Layout: tea-asymmetric-strip, Photo)
  {
    id: 'getwell-steeping-tea',
    title: 'Steeping Tea Calm Morning Healing Card',
    category: 'get-well',
    occasion: 'get-well',
    layoutVariant: 'tea-asymmetric-strip',
    headline: 'Gentle Days',
    defaultMessage: 'Take all the quiet, rest, and time you need. Sending you warmth and steady healing.',
    tags: ['Cozy & Warm', 'Editorial Minimal', 'Heartfelt'],
    tag: 'Cozy & Warm',
    keywords: ['get well', 'healing', 'recovery', 'rest', 'tea', 'cozy', 'peaceful', 'comfort'],
    description: 'Warm honeyed cream cotton rag cardstock with tall vertical 35mm film photograph of steaming chamomile tea and refined dark amber-charcoal serif typography.',
    image: '/templates/batch-3/getwell-steeping-tea.webp',
    design: {
      occasion: 'get-well',
      layoutVariant: 'tea-asymmetric-strip',
      tone: 'warm',
      particleEffect: 'none',
      backgroundColor: '#F8F4EC',
      aspectRatio: 'portrait',
      musicTrack: 'getwell',
      musicInstrument: 'flute',
      coverTitle: 'GENTLE DAYS',
      coverSubtitle: 'Warmth and steady healing',
      coverColor: '#78350F',
      elements: [
        {
          id: 'getwell-tea-headline',
          type: 'text',
          x: 26,
          y: 27,
          width: 196,
          rotation: 0,
          zIndex: 2,
          text: 'Gentle\nDays',
          fontFamily: 'font-serif',
          fontSize: 31,
          color: '#1C1917',
          align: 'left',
          bold: false
        },
        {
          id: 'getwell-tea-message',
          type: 'text',
          x: 26,
          y: 59,
          width: 196,
          rotation: 0,
          zIndex: 2,
          text: 'Take all the quiet, rest, and time you need.\nSending you warmth and steady healing.',
          fontFamily: 'font-serif',
          fontSize: 15.5,
          color: '#44403C',
          align: 'left',
          bold: false
        },
        {
          id: 'getwell-tea-photo',
          type: 'image',
          x: 74,
          y: 50,
          width: 222,
          height: 640,
          rotation: 0,
          zIndex: 1,
          src: '/templates/batch-3/getwell-steeping-tea.webp',
          objectFit: 'cover',
          borderRadius: 6
        }
      ]
    }
  },

  // 2. getwell-sunlit-fern (Layout: fern-architectural-inset, Photo)
  {
    id: 'getwell-sunlit-fern',
    title: 'Sunlit Fern Sage Linen Rest Card',
    category: 'get-well',
    occasion: 'get-well',
    layoutVariant: 'fern-architectural-inset',
    headline: 'Rest & Heal',
    defaultMessage: 'No rushing, no obligations. Wishing you peaceful days of rest and gentle restoration.',
    tags: ['Botanical & Floral', 'Editorial Minimal', 'Heartfelt'],
    tag: 'Botanical & Floral',
    keywords: ['get well', 'sunlight', 'plants', 'nature', 'peace', 'healing', 'greenery'],
    description: 'Pale eucalyptus sage-linen cardstock with sunlit fern photo in upper-right and tall elegant dark-slate serif headline in bottom-left.',
    image: '/templates/batch-3/getwell-sunlit-fern.webp',
    design: {
      occasion: 'get-well',
      layoutVariant: 'fern-architectural-inset',
      tone: 'formal',
      particleEffect: 'none',
      backgroundColor: '#D6DDD3',
      aspectRatio: 'portrait',
      musicTrack: 'getwell',
      musicInstrument: 'ambient',
      coverTitle: 'REST & HEAL',
      coverSubtitle: 'Peaceful restoration',
      coverColor: '#2D372E',
      elements: [
        {
          id: 'getwell-fern-photo',
          type: 'image',
          x: 67,
          y: 31,
          width: 255,
          height: 325,
          rotation: 0,
          zIndex: 1,
          src: '/templates/batch-3/getwell-sunlit-fern.webp',
          objectFit: 'cover',
          borderRadius: 8
        },
        {
          id: 'getwell-fern-headline',
          type: 'text',
          x: 45,
          y: 68,
          width: 370,
          rotation: 0,
          zIndex: 2,
          text: 'Rest &\nHeal',
          fontFamily: 'font-serif',
          fontSize: 35,
          color: '#1E251D',
          align: 'left',
          bold: false
        },
        {
          id: 'getwell-fern-message',
          type: 'text',
          x: 45,
          y: 83,
          width: 370,
          rotation: 0,
          zIndex: 2,
          text: 'No rushing, no obligations. Wishing you peaceful days\nof rest and gentle restoration.',
          fontFamily: 'font-serif',
          fontSize: 16.5,
          color: '#2F3B2C',
          align: 'left',
          bold: false
        }
      ]
    }
  },

  // 3. getwell-pressed-chamomile (Layout: chamomile-botanical-scan, Photo)
  {
    id: 'getwell-pressed-chamomile',
    title: 'Pressed Wild Chamomile Stem Botanical Card',
    category: 'get-well',
    occasion: 'get-well',
    layoutVariant: 'chamomile-botanical-scan',
    headline: 'Thinking of You',
    defaultMessage: 'Wishing you quiet mornings, deep comfort, and a gentle path to feeling whole again.',
    tags: ['Botanical & Floral', 'Heartfelt', 'Editorial Minimal'],
    tag: 'Botanical & Floral',
    keywords: ['get well', 'chamomile', 'botanical', 'pressed flowers', 'floral', 'care', 'comfort'],
    description: 'Pristine warm ivory watercolor paper with archival museum flatbed scan of pressed wild chamomile off-center right, and delicate italic serif headline at bottom-left.',
    image: '/templates/batch-3/getwell-pressed-chamomile.webp',
    design: {
      occasion: 'get-well',
      layoutVariant: 'chamomile-botanical-scan',
      tone: 'warm',
      particleEffect: 'petals',
      backgroundColor: '#FBF9F4',
      aspectRatio: 'portrait',
      musicTrack: 'getwell',
      musicInstrument: 'violin',
      coverTitle: 'THINKING OF YOU',
      coverSubtitle: 'Quiet mornings & deep comfort',
      coverColor: '#78350F',
      elements: [
        {
          id: 'getwell-chamomile-photo',
          type: 'image',
          x: 67,
          y: 31,
          width: 255,
          height: 325,
          rotation: 0,
          zIndex: 1,
          src: '/templates/batch-3/getwell-pressed-chamomile.webp',
          objectFit: 'contain',
          borderRadius: 8
        },
        {
          id: 'getwell-chamomile-headline',
          type: 'text',
          x: 45,
          y: 68,
          width: 370,
          rotation: 0,
          zIndex: 2,
          text: 'Thinking of You',
          fontFamily: 'font-serif',
          fontSize: 35,
          color: '#1C1917',
          align: 'left',
          bold: false,
          italic: true
        },
        {
          id: 'getwell-chamomile-message',
          type: 'text',
          x: 45,
          y: 83,
          width: 370,
          rotation: 0,
          zIndex: 2,
          text: 'Wishing you quiet mornings, deep comfort,\nand a gentle path to feeling whole again.',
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

  // 4. getwell-quiet-letterpress (Layout: healing-corner-letterpress, Zero Photo)
  {
    id: 'getwell-quiet-letterpress',
    title: 'Warm Dove-Taupe Pure Letterpress Care Note',
    category: 'get-well',
    occasion: 'get-well',
    layoutVariant: 'healing-corner-letterpress',
    headline: 'Take Gentle Care',
    defaultMessage: 'May each day bring a little more ease, a little more strength, and all the rest you deserve.',
    tags: ['Editorial Minimal', 'Heartfelt', 'Cozy & Warm'],
    tag: 'Editorial Minimal',
    keywords: ['get well', 'letterpress', 'minimalist', 'comfort', 'recovery', 'care'],
    description: 'Warm dove-taupe letterpress cardstock with 80% open tactile paper texture, understated italic serif headline in the top-left, and a deeply comforting message.',
    design: {
      occasion: 'get-well',
      layoutVariant: 'healing-corner-letterpress',
      tone: 'formal',
      particleEffect: 'none',
      backgroundColor: '#EBE6DE',
      aspectRatio: 'portrait',
      musicTrack: 'getwell',
      musicInstrument: 'celeste',
      coverTitle: 'TAKE GENTLE CARE',
      coverSubtitle: 'Ease, strength, and rest',
      coverColor: '#383533',
      elements: [
        {
          id: 'getwell-letterpress-headline',
          type: 'text',
          x: 50,
          y: 64,
          width: 380,
          rotation: 0,
          zIndex: 2,
          text: 'Take Gentle Care',
          fontFamily: 'font-serif',
          fontSize: 38,
          color: '#1C1917',
          align: 'left',
          bold: false,
          italic: true
        },
        {
          id: 'getwell-letterpress-message',
          type: 'text',
          x: 50,
          y: 81,
          width: 380,
          rotation: 0,
          zIndex: 2,
          text: 'May each day bring a little more ease, a little more strength,\nand all the rest you deserve.',
          fontFamily: 'font-serif',
          fontSize: 17.5,
          color: '#383533',
          align: 'left',
          bold: false
        }
      ]
    }
  },

  // =========================================================================
  // CATEGORY 8: SYMPATHY & SOLACE (sympathy) — 4 Boutique Editorial Designs
  // =========================================================================

  // 5. sympathy-pressed-olive (Layout: olive-botanical-scan, Photo)
  {
    id: 'sympathy-pressed-olive',
    title: 'Archival Pressed Olive Branch Solace Card',
    category: 'sympathy',
    occasion: 'sympathy',
    layoutVariant: 'olive-botanical-scan',
    headline: 'In Loving Remembrance',
    defaultMessage: 'Holding you close in thought and wishing you quiet comfort and peace in the days ahead.',
    tags: ['Botanical & Floral', 'Heartfelt', 'Editorial Minimal'],
    tag: 'Heartfelt',
    keywords: ['sympathy', 'condolence', 'remembrance', 'olive branch', 'peace', 'grief', 'comfort'],
    description: 'Soft warm off-white museum rag paper with archival flatbed scan of pressed olive branch, with reverent classic serif typography at bottom-left.',
    image: '/templates/batch-3/sympathy-pressed-olive.webp',
    design: {
      occasion: 'sympathy',
      layoutVariant: 'olive-botanical-scan',
      tone: 'formal',
      particleEffect: 'none',
      backgroundColor: '#FAF8F4',
      aspectRatio: 'portrait',
      musicTrack: 'custom',
      musicInstrument: 'ambient',
      coverTitle: 'IN LOVING REMEMBRANCE',
      coverSubtitle: 'Quiet comfort and peace',
      coverColor: '#292524',
      elements: [
        {
          id: 'sympathy-olive-photo',
          type: 'image',
          x: 67,
          y: 31,
          width: 255,
          height: 325,
          rotation: 0,
          zIndex: 1,
          src: '/templates/batch-3/sympathy-pressed-olive.webp',
          objectFit: 'contain',
          borderRadius: 8
        },
        {
          id: 'sympathy-olive-headline',
          type: 'text',
          x: 45,
          y: 68,
          width: 370,
          rotation: 0,
          zIndex: 2,
          text: 'In Loving Remembrance',
          fontFamily: 'font-serif',
          fontSize: 35,
          color: '#1C1917',
          align: 'left',
          bold: false
        },
        {
          id: 'sympathy-olive-message',
          type: 'text',
          x: 45,
          y: 83,
          width: 370,
          rotation: 0,
          zIndex: 2,
          text: 'Holding you close in thought and wishing you quiet comfort\nand peace in the days ahead.',
          fontFamily: 'font-serif',
          fontSize: 16.5,
          color: '#44403C',
          align: 'left',
          bold: false
        }
      ]
    }
  },

  // 6. sympathy-quiet-horizon (Layout: horizon-mono-editorial, Photo)
  {
    id: 'sympathy-quiet-horizon',
    title: 'Misty Ocean Horizon B&W Condolence Card',
    category: 'sympathy',
    occasion: 'sympathy',
    layoutVariant: 'horizon-mono-editorial',
    headline: 'With Deepest Sympathy',
    defaultMessage: 'Words cannot ease the weight of loss, but may the love around you bring gentle solace.',
    tags: ['Editorial Minimal', 'Heartfelt'],
    tag: 'Editorial Minimal',
    keywords: ['sympathy', 'condolence', 'loss', 'horizon', 'ocean', 'black and white', 'monochrome'],
    description: 'Speckled recycled oat cardstock with 35mm Ilford black-and-white photograph of misty coastal waters in upper-left and clean charcoal typography at bottom-right.',
    image: '/templates/batch-3/sympathy-quiet-horizon.webp',
    design: {
      occasion: 'sympathy',
      layoutVariant: 'horizon-mono-editorial',
      tone: 'formal',
      particleEffect: 'none',
      backgroundColor: '#E0DAD0',
      aspectRatio: 'portrait',
      musicTrack: 'custom',
      musicInstrument: 'ambient',
      coverTitle: 'WITH DEEPEST SYMPATHY',
      coverSubtitle: 'Gentle solace in sorrow',
      coverColor: '#1C1917',
      elements: [
        {
          id: 'sympathy-horizon-photo',
          type: 'image',
          x: 33,
          y: 31,
          width: 255,
          height: 325,
          rotation: 0,
          zIndex: 1,
          src: '/templates/batch-3/sympathy-quiet-horizon.webp',
          objectFit: 'cover',
          borderRadius: 8
        },
        {
          id: 'sympathy-horizon-headline',
          type: 'text',
          x: 55,
          y: 68,
          width: 370,
          rotation: 0,
          zIndex: 2,
          text: 'With\nDeepest\nSympathy',
          fontFamily: 'font-serif',
          fontSize: 35,
          color: '#1C1917',
          align: 'right',
          bold: false
        },
        {
          id: 'sympathy-horizon-message',
          type: 'text',
          x: 55,
          y: 83,
          width: 370,
          rotation: 0,
          zIndex: 2,
          text: 'Words cannot ease the weight of loss,\nbut may the love around you bring gentle solace.',
          fontFamily: 'font-serif',
          fontSize: 16.5,
          color: '#383533',
          align: 'right',
          bold: false
        }
      ]
    }
  },

  // 7. sympathy-taper-candle (Layout: candle-asymmetric-strip, Photo)
  {
    id: 'sympathy-taper-candle',
    title: 'Beeswax Taper Candle Warm Solace Card',
    category: 'sympathy',
    occasion: 'sympathy',
    layoutVariant: 'candle-asymmetric-strip',
    headline: 'Quiet Solace',
    defaultMessage: 'May gentle memories bring light to your darkest days. Thinking of you always.',
    tags: ['Cozy & Warm', 'Editorial Minimal', 'Heartfelt'],
    tag: 'Heartfelt',
    keywords: ['sympathy', 'candle', 'light', 'remembrance', 'solace', 'warmth', 'condolence'],
    description: 'Deep charcoal-slate matte paper with tall vertical 35mm photograph of glowing taper candle in stoneware holder and warm cream serif typography.',
    image: '/templates/batch-3/sympathy-taper-candle.webp',
    design: {
      occasion: 'sympathy',
      layoutVariant: 'candle-asymmetric-strip',
      tone: 'warm',
      particleEffect: 'none',
      backgroundColor: '#22252A',
      aspectRatio: 'portrait',
      musicTrack: 'custom',
      musicInstrument: 'celeste',
      coverTitle: 'QUIET SOLACE',
      coverSubtitle: 'Gentle memories and light',
      coverColor: '#17191C',
      elements: [
        {
          id: 'sympathy-candle-headline',
          type: 'text',
          x: 26,
          y: 27,
          width: 196,
          rotation: 0,
          zIndex: 2,
          text: 'Quiet\nSolace',
          fontFamily: 'font-serif',
          fontSize: 31,
          color: '#FAF7F2',
          align: 'left',
          bold: false
        },
        {
          id: 'sympathy-candle-message',
          type: 'text',
          x: 26,
          y: 59,
          width: 196,
          rotation: 0,
          zIndex: 2,
          text: 'May gentle memories bring light to your darkest days.\nThinking of you always.',
          fontFamily: 'font-serif',
          fontSize: 15.5,
          color: '#E0DDD7',
          align: 'left',
          bold: false
        },
        {
          id: 'sympathy-candle-photo',
          type: 'image',
          x: 74,
          y: 50,
          width: 222,
          height: 640,
          rotation: 0,
          zIndex: 1,
          src: '/templates/batch-3/sympathy-taper-candle.webp',
          objectFit: 'cover',
          borderRadius: 6
        }
      ]
    }
  },

  // 8. sympathy-stone-letterpress (Layout: solace-negative-letterpress, Zero Photo)
  {
    id: 'sympathy-stone-letterpress',
    title: 'Mineral Stone Pure Letterpress Solace Note',
    category: 'sympathy',
    occasion: 'sympathy',
    layoutVariant: 'solace-negative-letterpress',
    headline: 'Forever Held in Memory',
    defaultMessage: 'May peace find you in the quiet moments, and may love surround you when words fall short.',
    tags: ['Editorial Minimal', 'Heartfelt'],
    tag: 'Editorial Minimal',
    keywords: ['sympathy', 'condolences', 'memory', 'peace', 'letterpress', 'minimal'],
    description: 'Heavy mineral stone-grey cardstock with 80% intentional negative space, dark slate classic serif headline, and heartfelt quiet prose.',
    design: {
      occasion: 'sympathy',
      layoutVariant: 'solace-negative-letterpress',
      tone: 'formal',
      particleEffect: 'none',
      backgroundColor: '#E4E0D8',
      aspectRatio: 'portrait',
      musicTrack: 'custom',
      musicInstrument: 'ambient',
      coverTitle: 'FOREVER HELD IN MEMORY',
      coverSubtitle: 'Peace in the quiet moments',
      coverColor: '#292524',
      elements: [
        {
          id: 'sympathy-stone-headline',
          type: 'text',
          x: 50,
          y: 64,
          width: 380,
          rotation: 0,
          zIndex: 2,
          text: 'Forever Held\nin Memory',
          fontFamily: 'font-serif',
          fontSize: 38,
          color: '#1C1917',
          align: 'left',
          bold: false
        },
        {
          id: 'sympathy-stone-message',
          type: 'text',
          x: 50,
          y: 81,
          width: 380,
          rotation: 0,
          zIndex: 2,
          text: 'May peace find you in the quiet moments,\nand may love surround you when words fall short.',
          fontFamily: 'font-serif',
          fontSize: 17.5,
          color: '#383533',
          align: 'left',
          bold: false
        }
      ]
    }
  },

  // =========================================================================
  // CATEGORY 9: GOOD LUCK (good-luck) — 4 Boutique Editorial Designs
  // =========================================================================

  // 9. goodluck-golden-sunbeam (Layout: sunbeam-quadrant-editorial, Photo)
  {
    id: 'goodluck-golden-sunbeam',
    title: 'Golden Sunbeam Sandstone Modern Success Card',
    category: 'good-luck',
    occasion: 'good-luck',
    layoutVariant: 'sunbeam-quadrant-editorial',
    headline: 'To New Horizons',
    defaultMessage: 'You have worked tirelessly for this moment. Go forward with pride, courage, and complete confidence.',
    tags: ['Bold Typography', 'Editorial Minimal'],
    tag: 'Bold Typography',
    keywords: ['good luck', 'new journey', 'horizon', 'sunlight', 'courage', 'future', 'success'],
    description: 'Warm ochre-sand cardstock with 35mm golden sunlight architectural photograph in top-right, and bold contemporary headline at bottom-left.',
    image: '/templates/batch-3/goodluck-golden-sunbeam.webp',
    design: {
      occasion: 'good-luck',
      layoutVariant: 'sunbeam-quadrant-editorial',
      tone: 'punchy',
      particleEffect: 'sparks',
      backgroundColor: '#D4A373',
      aspectRatio: 'portrait',
      musicTrack: 'celebrate',
      musicInstrument: 'chime',
      coverTitle: 'TO NEW HORIZONS',
      coverSubtitle: 'Pride, courage, and confidence',
      coverColor: '#78350F',
      elements: [
        {
          id: 'goodluck-sunbeam-photo',
          type: 'image',
          x: 67,
          y: 31,
          width: 255,
          height: 325,
          rotation: 0,
          zIndex: 1,
          src: '/templates/batch-3/goodluck-golden-sunbeam.webp',
          objectFit: 'cover',
          borderRadius: 8
        },
        {
          id: 'goodluck-sunbeam-headline',
          type: 'text',
          x: 45,
          y: 68,
          width: 370,
          rotation: 0,
          zIndex: 2,
          text: 'To New\nHorizons',
          fontFamily: 'font-sans',
          fontSize: 35,
          color: '#1C1917',
          align: 'left',
          bold: true
        },
        {
          id: 'goodluck-sunbeam-message',
          type: 'text',
          x: 45,
          y: 83,
          width: 370,
          rotation: 0,
          zIndex: 2,
          text: 'You have worked tirelessly for this moment. Go forward\nwith pride, courage, and complete confidence.',
          fontFamily: 'font-sans',
          fontSize: 16.5,
          color: '#292524',
          align: 'left',
          bold: false
        }
      ]
    }
  },

  // 10. goodluck-open-road (Layout: road-asymmetric-editorial, Photo)
  {
    id: 'goodluck-open-road',
    title: 'Sage Linen Open Road New Chapter Card',
    category: 'good-luck',
    occasion: 'good-luck',
    layoutVariant: 'road-asymmetric-editorial',
    headline: 'The Best Is Ahead',
    defaultMessage: 'Wishing you open roads, incredible momentum, and all the success you so richly deserve.',
    tags: ['Editorial Minimal', 'Heartfelt'],
    tag: 'Editorial Minimal',
    keywords: ['good luck', 'journey', 'adventure', 'future', 'career', 'new job', 'moving'],
    description: 'Soft sage-grey linen cardstock with 35mm open road photograph in upper-right and clean modern serif typography at bottom-left.',
    image: '/templates/batch-3/goodluck-open-road.webp',
    design: {
      occasion: 'good-luck',
      layoutVariant: 'road-asymmetric-editorial',
      tone: 'formal',
      particleEffect: 'none',
      backgroundColor: '#BAC0B3',
      aspectRatio: 'portrait',
      musicTrack: 'celebrate',
      musicInstrument: 'ambient',
      coverTitle: 'THE BEST IS AHEAD',
      coverSubtitle: 'Open roads and momentum',
      coverColor: '#2D372E',
      elements: [
        {
          id: 'goodluck-road-photo',
          type: 'image',
          x: 67,
          y: 31,
          width: 255,
          height: 325,
          rotation: 0,
          zIndex: 1,
          src: '/templates/batch-3/goodluck-open-road.webp',
          objectFit: 'cover',
          borderRadius: 8
        },
        {
          id: 'goodluck-road-headline',
          type: 'text',
          x: 45,
          y: 68,
          width: 370,
          rotation: 0,
          zIndex: 2,
          text: 'The Best\nIs Ahead',
          fontFamily: 'font-serif',
          fontSize: 35,
          color: '#1C1917',
          align: 'left',
          bold: false
        },
        {
          id: 'goodluck-road-message',
          type: 'text',
          x: 45,
          y: 83,
          width: 370,
          rotation: 0,
          zIndex: 2,
          text: 'Wishing you open roads, incredible momentum,\nand all the success you so richly deserve.',
          fontFamily: 'font-serif',
          fontSize: 16.5,
          color: '#292524',
          align: 'left',
          bold: false
        }
      ]
    }
  },

  // 11. goodluck-clover-scan (Layout: clover-botanical-scan, Photo)
  {
    id: 'goodluck-clover-scan',
    title: 'Archival Pressed Clover Sprig Good Fortune Card',
    category: 'good-luck',
    occasion: 'good-luck',
    layoutVariant: 'clover-botanical-scan',
    headline: 'Wishing You Every Success',
    defaultMessage: 'Here’s to the bold next chapter, the big leaps, and all the wonderful things waiting for you.',
    tags: ['Botanical & Floral', 'Editorial Minimal', 'Heartfelt'],
    tag: 'Botanical & Floral',
    keywords: ['good luck', 'clover', 'botanical', 'fortune', 'new chapter', 'success'],
    description: 'Warm textured ivory rag paper with archival museum flatbed scan of pressed botanical sprig off-center right, and refined editorial headline at bottom-left.',
    image: '/templates/batch-3/goodluck-clover-scan.webp',
    design: {
      occasion: 'good-luck',
      layoutVariant: 'clover-botanical-scan',
      tone: 'warm',
      particleEffect: 'petals',
      backgroundColor: '#F8F6F0',
      aspectRatio: 'portrait',
      musicTrack: 'celebrate',
      musicInstrument: 'violin',
      coverTitle: 'WISHING YOU EVERY SUCCESS',
      coverSubtitle: 'Bold next chapters & big leaps',
      coverColor: '#1C1917',
      elements: [
        {
          id: 'goodluck-clover-photo',
          type: 'image',
          x: 67,
          y: 31,
          width: 255,
          height: 325,
          rotation: 0,
          zIndex: 1,
          src: '/templates/batch-3/goodluck-clover-scan.webp',
          objectFit: 'contain',
          borderRadius: 8
        },
        {
          id: 'goodluck-clover-headline',
          type: 'text',
          x: 45,
          y: 68,
          width: 370,
          rotation: 0,
          zIndex: 2,
          text: 'Wishing You\nEvery Success',
          fontFamily: 'font-serif',
          fontSize: 35,
          color: '#1C1917',
          align: 'left',
          bold: false
        },
        {
          id: 'goodluck-clover-message',
          type: 'text',
          x: 45,
          y: 83,
          width: 370,
          rotation: 0,
          zIndex: 2,
          text: 'Here’s to the bold next chapter, the big leaps,\nand all the wonderful things waiting for you.',
          fontFamily: 'font-serif',
          fontSize: 16.5,
          color: '#44403C',
          align: 'left',
          bold: false
        }
      ]
    }
  },

  // 12. goodluck-bold-vermillion (Layout: vermillion-edge-band, Zero Photo)
  {
    id: 'goodluck-bold-vermillion',
    title: 'Architectural Forest Band Courage Card',
    category: 'good-luck',
    occasion: 'good-luck',
    layoutVariant: 'vermillion-edge-band',
    headline: 'Boldly Forward',
    defaultMessage: 'Every step you have taken has led to this open door. Walk in with your head held high.',
    tags: ['Bold Typography', 'Editorial Minimal'],
    tag: 'Bold Typography',
    keywords: ['good luck', 'career', 'new job', 'bold', 'minimalist', 'success', 'courage'],
    description: 'Thick textured oat-linen cardstock with an architectural vertical band of deep forest ink along the left and confident dark charcoal typography flush-right.',
    design: {
      occasion: 'good-luck',
      layoutVariant: 'vermillion-edge-band',
      tone: 'formal',
      particleEffect: 'none',
      backgroundColor: '#F5F3ED',
      aspectRatio: 'portrait',
      musicTrack: 'celebrate',
      musicInstrument: 'ambient',
      coverTitle: 'BOLDLY FORWARD',
      coverSubtitle: 'Walk in with your head held high',
      coverColor: '#2B3E2F',
      elements: [
        {
          id: 'goodluck-vermillion-headline',
          type: 'text',
          x: 57,
          y: 32,
          width: 340,
          rotation: 0,
          zIndex: 2,
          text: 'Boldly\nForward',
          fontFamily: 'font-serif',
          fontSize: 38,
          color: '#1C1917',
          align: 'right',
          bold: false
        },
        {
          id: 'goodluck-vermillion-message',
          type: 'text',
          x: 57,
          y: 58,
          width: 340,
          rotation: 0,
          zIndex: 2,
          text: 'Every step you have taken has led to this open door.\nWalk in with your head held high.',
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
