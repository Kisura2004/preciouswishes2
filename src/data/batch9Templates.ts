import { CardDesign, CardLayoutVariant } from '../types';

export interface Batch9Template {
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

export const BATCH_9_TEMPLATES: Batch9Template[] = [
  // 1. Parisian Patisserie Soiree Birthday
  {
    id: 'pinterest-patisserie-soiree-birthday',
    title: 'Parisian Patisserie Soirée Birthday',
    category: 'birthday',
    occasion: 'birthday',
    layoutVariant: 'editorial-frame',
    headline: 'A Sweet Year Ahead',
    defaultMessage: 'Wishing you slow sunlit mornings, unforgettable evenings gathered around good company, and a year filled with every small joy you deserve.',
    tags: ['Cozy & Warm', 'Editorial Minimal', 'Heartfelt'],
    tag: 'Cozy & Warm',
    keywords: ['birthday', 'paris', 'patisserie', 'tart', 'candle', 'pinterest', 'editorial', 'watercolor', 'warm'],
    description: 'Warm alabaster cotton cardstock with a delicate French berry tart illustration, brass taper candle, and fine espresso serif typography.',
    image: '/templates/batch-9/patisserie-soiree-birthday.webp',
    design: {
      occasion: 'birthday',
      layoutVariant: 'editorial-frame',
      tone: 'warm',
      particleEffect: 'confetti',
      backgroundColor: '#FAF5EB',
      backgroundImage: '/templates/batch-9/patisserie-soiree-birthday.webp',
      backgroundImageOpacity: 100,
      backgroundImageBlur: 0,
      backgroundImageFit: 'cover',
      aspectRatio: 'portrait',
      themeId: 'warm-parchment',
      fontPairing: 'editorial-serif',
      musicTrack: 'birthday',
      musicInstrument: 'celeste',
      coverTitle: 'PATISSERIE EDITION',
      coverSubtitle: 'Warm birthday wishes',
      coverColor: '#3B2B22',
      elements: [
        {
          id: 'b9-patis-eyebrow',
          type: 'text',
          x: 50,
          y: 16,
          text: 'JOYEUX ANNIVERSAIRE',
          fontSize: 10,
          color: '#9A6F52',
          fontFamily: 'font-sans',
          bold: true,
          align: 'center',
          rotation: 0,
          zIndex: 10
        },
        {
          id: 'b9-patis-title',
          type: 'text',
          x: 50,
          y: 28,
          text: 'A Sweet Year\nAhead',
          fontSize: 34,
          color: '#2A1F18',
          fontFamily: 'font-serif',
          italic: true,
          align: 'center',
          rotation: 0,
          zIndex: 10
        },
        {
          id: 'b9-patis-body',
          type: 'text',
          x: 50,
          y: 47,
          text: 'Wishing you slow sunlit mornings, unforgettable evenings gathered around good company, and a year filled with every small joy you deserve.',
          fontSize: 14,
          color: '#57463B',
          fontFamily: 'font-serif',
          align: 'center',
          width: 350,
          rotation: 0,
          zIndex: 10
        },
        {
          id: 'b9-patis-sign',
          type: 'text',
          x: 34,
          y: 78,
          text: 'Celebrate today\nwith all my love',
          fontSize: 16,
          color: '#8C6248',
          fontFamily: 'font-vibes',
          align: 'left',
          rotation: 0,
          zIndex: 10
        }
      ]
    }
  },

  // 2. Heirloom Velvet & Vellum Wedding
  {
    id: 'pinterest-velvet-vellum-wedding',
    title: 'Heirloom Velvet & Vellum Wedding',
    category: 'wedding',
    occasion: 'wedding',
    layoutVariant: 'monogram-foil',
    headline: 'Together Forever',
    defaultMessage: 'May your marriage be anchored in patience, brightened by everyday laughter, and enriched by every season you build side by side.',
    tags: ['Botanical & Floral', 'Editorial Minimal', 'Heartfelt'],
    tag: 'Botanical & Floral',
    keywords: ['wedding', 'ranunculus', 'ribbon', 'heirloom', 'vellum', 'pinterest', 'floral', 'romance', 'bride'],
    description: 'Hand-pressed champagne cotton paper framed with airy white ranunculus watercolor blossoms and sheer sage silk ribbon.',
    image: '/templates/batch-9/velvet-vellum-wedding.webp',
    design: {
      occasion: 'wedding',
      layoutVariant: 'monogram-foil',
      tone: 'formal',
      particleEffect: 'petals',
      backgroundColor: '#F9F4EC',
      backgroundImage: '/templates/batch-9/velvet-vellum-wedding.webp',
      backgroundImageOpacity: 100,
      backgroundImageBlur: 0,
      backgroundImageFit: 'cover',
      aspectRatio: 'portrait',
      themeId: 'ivory-grace',
      fontPairing: 'editorial-serif',
      musicTrack: 'wedding',
      musicInstrument: 'violin',
      coverTitle: 'FOR THE NEWLYWEDS',
      coverSubtitle: 'Heirloom keepsake',
      coverColor: '#3E463B',
      elements: [
        {
          id: 'b9-wed-eyebrow',
          type: 'text',
          x: 50,
          y: 32,
          text: 'WITH WARMEST CONGRATULATIONS',
          fontSize: 9.5,
          color: '#737D6B',
          fontFamily: 'font-sans',
          bold: true,
          align: 'center',
          rotation: 0,
          zIndex: 10
        },
        {
          id: 'b9-wed-title',
          type: 'text',
          x: 50,
          y: 43,
          text: 'Together Forever',
          fontSize: 38,
          color: '#2B3128',
          fontFamily: 'font-vibes',
          align: 'center',
          rotation: 0,
          zIndex: 10
        },
        {
          id: 'b9-wed-body',
          type: 'text',
          x: 50,
          y: 59,
          text: 'May your marriage be anchored in patience, brightened by everyday laughter, and enriched by every season you build side by side.',
          fontSize: 13.5,
          color: '#4F574A',
          fontFamily: 'font-serif',
          align: 'center',
          width: 340,
          rotation: 0,
          zIndex: 10
        },
        {
          id: 'b9-wed-sign',
          type: 'text',
          x: 56,
          y: 75,
          text: 'TO A LIFETIME OF GRACE',
          fontSize: 9.5,
          color: '#887A61',
          fontFamily: 'font-cinzel',
          bold: true,
          align: 'center',
          rotation: 0,
          zIndex: 10
        }
      ]
    }
  },

  // 3. Twilight Amalfi Balcony Anniversary
  {
    id: 'pinterest-amalfi-twilight-anniversary',
    title: 'Twilight Amalfi Balcony Anniversary',
    category: 'anniversary',
    occasion: 'anniversary',
    layoutVariant: 'arch-gallery',
    headline: 'Always & Still You',
    defaultMessage: 'Through every quiet evening and every bright horizon, choosing you remains the easiest and truest story of my life.',
    tags: ['Dark Gold Foil', 'Heartfelt', 'Vintage Postcard'],
    tag: 'Dark Gold Foil',
    keywords: ['anniversary', 'amalfi', 'twilight', 'romance', 'love', 'lantern', 'italy', 'pinterest', 'night'],
    description: 'Deep velvety Mediterranean night sky over olive stone arches illuminated by a glowing coastal brass lantern.',
    image: '/templates/batch-9/amalfi-twilight-anniversary.webp',
    design: {
      occasion: 'anniversary',
      layoutVariant: 'arch-gallery',
      tone: 'warm',
      particleEffect: 'fireflies',
      backgroundColor: '#141D35',
      backgroundImage: '/templates/batch-9/amalfi-twilight-anniversary.webp',
      backgroundImageOpacity: 100,
      backgroundImageBlur: 0,
      backgroundImageFit: 'cover',
      aspectRatio: 'portrait',
      themeId: 'midnight-gold',
      fontPairing: 'editorial-serif',
      musicTrack: 'romantic',
      musicInstrument: 'chime',
      coverTitle: 'ANOTHER YEAR TOGETHER',
      coverSubtitle: 'Amalfi twilight edition',
      coverColor: '#11182C',
      elements: [
        {
          id: 'b9-amalfi-eyebrow',
          type: 'text',
          x: 50,
          y: 17,
          text: 'HAPPY ANNIVERSARY',
          fontSize: 10,
          color: '#E6C67A',
          fontFamily: 'font-sans',
          bold: true,
          align: 'center',
          rotation: 0,
          zIndex: 10
        },
        {
          id: 'b9-amalfi-title',
          type: 'text',
          x: 50,
          y: 30,
          text: 'Always &\nStill You',
          fontSize: 34,
          color: '#FAF3E3',
          fontFamily: 'font-serif',
          italic: true,
          align: 'center',
          rotation: 0,
          zIndex: 10
        },
        {
          id: 'b9-amalfi-body',
          type: 'text',
          x: 50,
          y: 49,
          text: 'Through every quiet evening and every bright horizon, choosing you remains the easiest and truest story of my life.',
          fontSize: 14,
          color: '#E3DEC9',
          fontFamily: 'font-serif',
          align: 'center',
          width: 340,
          rotation: 0,
          zIndex: 10
        },
        {
          id: 'b9-amalfi-sign',
          type: 'text',
          x: 50,
          y: 63,
          text: 'Every year grows brighter',
          fontSize: 18,
          color: '#F1D48A',
          fontFamily: 'font-vibes',
          align: 'center',
          rotation: 0,
          zIndex: 10
        }
      ]
    }
  },

  // 4. Linen Press & Chamomile Thank You
  {
    id: 'pinterest-pressed-chamomile-thanks',
    title: 'Pressed Chamomile Linen Thank You',
    category: 'thank-you',
    occasion: 'thank-you',
    layoutVariant: 'botanical-note',
    headline: 'Grateful Beyond Words',
    defaultMessage: 'Thank you for stepping in with such grace, thoughtfulness, and quiet generosity. It meant far more than a simple note can express.',
    tags: ['Botanical & Floral', 'Editorial Minimal', 'Heartfelt'],
    tag: 'Editorial Minimal',
    keywords: ['thank you', 'gratitude', 'chamomile', 'linen', 'pressed', 'arch', 'pinterest', 'minimalist'],
    description: 'Tactile oatmeal-flax cotton linen framed in an embossed arch with delicate chamomile stems and gold hairline trim.',
    image: '/templates/batch-9/pressed-chamomile-thankyou.webp',
    design: {
      occasion: 'thank-you',
      layoutVariant: 'botanical-note',
      tone: 'warm',
      particleEffect: 'petals',
      backgroundColor: '#F4EDE0',
      backgroundImage: '/templates/batch-9/pressed-chamomile-thankyou.webp',
      backgroundImageOpacity: 100,
      backgroundImageBlur: 0,
      backgroundImageFit: 'cover',
      aspectRatio: 'portrait',
      themeId: 'botanical-garden',
      fontPairing: 'editorial-serif',
      musicTrack: 'gratitude',
      musicInstrument: 'flute',
      coverTitle: 'WITH SINCERE THANKS',
      coverSubtitle: 'Pressed chamomile stationery',
      coverColor: '#4F5A47',
      elements: [
        {
          id: 'b9-cham-eyebrow',
          type: 'text',
          x: 50,
          y: 23,
          text: 'A NOTE OF APPRECIATION',
          fontSize: 9.5,
          color: '#8D734B',
          fontFamily: 'font-sans',
          bold: true,
          align: 'center',
          rotation: 0,
          zIndex: 10
        },
        {
          id: 'b9-cham-title',
          type: 'text',
          x: 50,
          y: 35,
          text: 'Grateful\nBeyond Words',
          fontSize: 32,
          color: '#283124',
          fontFamily: 'font-serif',
          italic: true,
          align: 'center',
          rotation: 0,
          zIndex: 10
        },
        {
          id: 'b9-cham-body',
          type: 'text',
          x: 50,
          y: 54,
          text: 'Thank you for stepping in with such grace, thoughtfulness, and quiet generosity. It meant far more than a simple note can express.',
          fontSize: 13.5,
          color: '#4E5649',
          fontFamily: 'font-serif',
          align: 'center',
          width: 325,
          rotation: 0,
          zIndex: 10
        },
        {
          id: 'b9-cham-sign',
          type: 'text',
          x: 54,
          y: 72,
          text: 'With warmest thanks,',
          fontSize: 18,
          color: '#63533C',
          fontFamily: 'font-vibes',
          align: 'center',
          rotation: 0,
          zIndex: 10
        }
      ]
    }
  },

  // 5. Gilded Emerald Laurel Congratulations
  {
    id: 'pinterest-gilded-laurel-congrats',
    title: 'Gilded Emerald Laurel Achievement',
    category: 'congratulations',
    occasion: 'congratulations',
    layoutVariant: 'art-deco-arch',
    headline: 'Well Earned,\nBrightly Won',
    defaultMessage: 'Every late night, steady step, and quiet belief brought you to this moment. So deeply proud to celebrate your milestone.',
    tags: ['Dark Gold Foil', 'Bold Typography', 'Editorial Minimal'],
    tag: 'Dark Gold Foil',
    keywords: ['congratulations', 'promotion', 'achievement', 'emerald', 'gold', 'foil', 'laurel', 'milestone', 'pinterest'],
    description: 'Deep hunter emerald silk card framed by burnished gold Art Deco lines, foil laurel crest, and refined Roman serif typography.',
    image: '/templates/batch-9/gilded-laurel-congrats.webp',
    design: {
      occasion: 'congratulations',
      layoutVariant: 'art-deco-arch',
      tone: 'punchy',
      particleEffect: 'sparks',
      backgroundColor: '#11271C',
      backgroundImage: '/templates/batch-9/gilded-laurel-congrats.webp',
      backgroundImageOpacity: 100,
      backgroundImageBlur: 0,
      backgroundImageFit: 'cover',
      aspectRatio: 'portrait',
      themeId: 'emerald-atelier',
      fontPairing: 'editorial-serif',
      musicTrack: 'celebrate',
      musicInstrument: 'chime',
      coverTitle: 'BRAVO & CONGRATULATIONS',
      coverSubtitle: 'Gilded laurel edition',
      coverColor: '#0E2017',
      elements: [
        {
          id: 'b9-laur-eyebrow',
          type: 'text',
          x: 50,
          y: 26,
          text: 'CONGRATULATIONS',
          fontSize: 10,
          color: '#DFBE6F',
          fontFamily: 'font-cinzel',
          bold: true,
          align: 'center',
          rotation: 0,
          zIndex: 10
        },
        {
          id: 'b9-laur-title',
          type: 'text',
          x: 50,
          y: 40,
          text: 'Well Earned,\nBrightly Won',
          fontSize: 32,
          color: '#FCF7EA',
          fontFamily: 'font-serif',
          italic: true,
          align: 'center',
          rotation: 0,
          zIndex: 10
        },
        {
          id: 'b9-laur-body',
          type: 'text',
          x: 50,
          y: 59,
          text: 'Every late night, steady step, and quiet belief brought you to this moment. So deeply proud to celebrate your milestone.',
          fontSize: 13.5,
          color: '#DDE5DB',
          fontFamily: 'font-serif',
          align: 'center',
          width: 335,
          rotation: 0,
          zIndex: 10
        },
        {
          id: 'b9-laur-sign',
          type: 'text',
          x: 50,
          y: 76,
          text: 'CHEERS TO WHAT COMES NEXT',
          fontSize: 9.5,
          color: '#D4AF37',
          fontFamily: 'font-sans',
          bold: true,
          align: 'center',
          rotation: 0,
          zIndex: 10
        }
      ]
    }
  },

  // 6. Oxford Vellum & Wax Crest Graduation
  {
    id: 'pinterest-oxford-vellum-graduation',
    title: 'Oxford Parchment & Wax Crest',
    category: 'graduation',
    occasion: 'graduation',
    layoutVariant: 'letterpress-crest',
    headline: 'Class Honours',
    defaultMessage: 'Years of curiosity, dedication, and quiet resilience have led to this proud day. Step boldly into every chapter ahead.',
    tags: ['Editorial Minimal', 'Vintage Postcard', 'Heartfelt'],
    tag: 'Vintage Postcard',
    keywords: ['graduation', 'oxford', 'honours', 'degree', 'diploma', 'wax seal', 'parchment', 'pinterest', 'classic'],
    description: 'Archival cream parchment stationery with fine double bookplate ruling and a crimson embossed olive crest.',
    image: '/templates/batch-9/oxford-vellum-graduation.webp',
    design: {
      occasion: 'graduation',
      layoutVariant: 'letterpress-crest',
      tone: 'formal',
      particleEffect: 'confetti',
      backgroundColor: '#F4ECE0',
      backgroundImage: '/templates/batch-9/oxford-vellum-graduation.webp',
      backgroundImageOpacity: 100,
      backgroundImageBlur: 0,
      backgroundImageFit: 'cover',
      aspectRatio: 'portrait',
      themeId: 'ivory-grace',
      fontPairing: 'editorial-serif',
      musicTrack: 'celebrate',
      musicInstrument: 'celeste',
      coverTitle: 'COMMENCEMENT HONOURS',
      coverSubtitle: 'Oxford parchment edition',
      coverColor: '#3B2F23',
      elements: [
        {
          id: 'b9-oxf-eyebrow',
          type: 'text',
          x: 50,
          y: 22,
          text: 'TO THE GRADUATE',
          fontSize: 10,
          color: '#8A352E',
          fontFamily: 'font-sans',
          bold: true,
          align: 'center',
          rotation: 0,
          zIndex: 10
        },
        {
          id: 'b9-oxf-title',
          type: 'text',
          x: 50,
          y: 34,
          text: 'Congratulations\non Your Milestone',
          fontSize: 27,
          color: '#2D231B',
          fontFamily: 'font-cinzel',
          bold: true,
          align: 'center',
          rotation: 0,
          zIndex: 10
        },
        {
          id: 'b9-oxf-body',
          type: 'text',
          x: 50,
          y: 54,
          text: 'Years of curiosity, dedication, and quiet resilience have led to this proud day. Step boldly into every chapter ahead.',
          fontSize: 14,
          color: '#524438',
          fontFamily: 'font-serif',
          align: 'center',
          width: 335,
          rotation: 0,
          zIndex: 10
        },
        {
          id: 'b9-oxf-sign',
          type: 'text',
          x: 50,
          y: 72,
          text: 'So proud of you',
          fontSize: 20,
          color: '#8A352E',
          fontFamily: 'font-vibes',
          align: 'center',
          rotation: 0,
          zIndex: 10
        }
      ]
    }
  }
];
