import { CardDesign, CardLayoutVariant, CardTone, CardParticleEffect } from '../types';
import { BESPOKE_ASSETS_MAP } from './bespokeStickers';

export interface GalleryShowcaseCard {
  id: string;
  title: string;
  occasion: string;
  tag: string;
  cozyNote: string;
  description: string;
  layoutVariant?: CardLayoutVariant;
  tone?: CardTone;
  particleEffect?: CardParticleEffect;
  design: CardDesign;
  createdAt?: string;
}

export const CURATED_GALLERY_SHOWCASE: GalleryShowcaseCard[] = [
  {
    id: 'showcase_ghibli_sunset',
    title: 'Studio Ghibli Sunset Meadow',
    occasion: 'anniversary',
    tag: 'Editorial Modern • Romance',
    cozyNote: 'Twilight pastel palette with clean asymmetric headline',
    description: 'Dreamy watercolor sunset meadow with an asymmetric editorial headline, fine paper grain, and cherry blossoms.',
    layoutVariant: 'editorial-minimal',
    tone: 'warm',
    particleEffect: 'petals',
    design: {
      occasion: 'anniversary',
      layoutVariant: 'editorial-minimal',
      tone: 'warm',
      particleEffect: 'petals',
      backgroundColor: '#fdf2f8',
      backgroundImage: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80',
      backgroundImageOpacity: 92,
      backgroundImageFit: 'cover',
      aspectRatio: 'portrait',
      musicTrack: 'anniversary',
      coverColor: '#e11d48',
      coverGradient: 'linear-gradient(135deg, #be123c, #fb7185)',
      coverTitle: 'For My One & Only',
      coverSubtitle: 'A gentle twilight wish delivered with love',
      coverEmoji: 'none',
      coverStampImage: BESPOKE_ASSETS_MAP.cherry_blossom,
      elements: [
        { id: 'gb1', type: 'text', x: 40, y: 22, rotation: 0, zIndex: 2, text: 'Happy Anniversary', fontFamily: 'font-dancing', fontSize: 36, color: '#ffffff', align: 'left', bold: true, textShadowColor: 'rgba(190, 18, 60, 0.8)', textShadowBlur: 10 },
        { id: 'gb2', type: 'text', x: 40, y: 44, rotation: 0, zIndex: 3, text: 'Still my favorite human in the world.', fontFamily: 'font-vibes', fontSize: 26, color: '#fef08a', align: 'left', textGlowColor: '#facc15', textGlowRadius: 10 },
        { id: 'gb3', type: 'text', x: 50, y: 74, rotation: 0, zIndex: 4, text: 'Life with you is the easiest, sweetest adventure. Thanks for every laugh, late-night snack run, and quiet morning tea.', fontFamily: 'font-sans', fontSize: 14, color: '#ffffff', align: 'center', textShadowColor: 'rgba(0,0,0,0.4)', textShadowBlur: 4 }
      ]
    }
  },
  {
    id: 'showcase_cottagecore_wildflowers',
    title: 'Cottagecore Wildflower Haven',
    occasion: 'anniversary',
    tag: 'Vintage Postcard Split',
    cozyNote: 'Sun-dappled meadow with postmark & handwritten note',
    description: 'Golden sunlit meadow blossoms designed in an authentic vintage postcard split layout with postage stamp, postmark cancellation, and address lines.',
    layoutVariant: 'vintage-postcard',
    tone: 'playful',
    particleEffect: 'fireflies',
    design: {
      occasion: 'anniversary',
      layoutVariant: 'vintage-postcard',
      tone: 'playful',
      particleEffect: 'fireflies',
      backgroundColor: '#fffdf7',
      backgroundImage: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80',
      backgroundImageOpacity: 88,
      aspectRatio: 'portrait',
      musicTrack: 'anniversary',
      coverColor: '#d97706',
      coverGradient: 'linear-gradient(135deg, #b45309, #f59e0b, #fed7aa)',
      coverTitle: 'Our Story in Sunlight',
      coverSubtitle: 'Handcrafted with warmth and quiet joy',
      coverEmoji: 'none',
      coverStampImage: BESPOKE_ASSETS_MAP.radiant_sunflower,
      elements: [
        { id: 'cw1', type: 'text', x: 30, y: 32, rotation: 0, zIndex: 2, text: 'Still falling for you.', fontFamily: 'font-caveat', fontSize: 32, color: '#451a03', align: 'center', bold: true, textShadowColor: 'rgba(255,255,255,0.7)', textShadowBlur: 8 },
        { id: 'cw2', type: 'text', x: 30, y: 55, rotation: 0, zIndex: 3, text: 'Another year of choosing you, every single day. Happy anniversary, my love!', fontFamily: 'font-sans', fontSize: 13, color: '#271003', align: 'center' }
      ]
    }
  },
  {
    id: 'showcase_warm_terracotta',
    title: 'Warm Terracotta & Dried Botanicals',
    occasion: 'thankyou',
    tag: 'Bold Pop Accent',
    cozyNote: 'Earthy tones with chunky sticker badges & high energy',
    description: 'Modern neo-brutalist pop card with chunky borders, sticker badges, and high-energy heartfelt appreciation.',
    layoutVariant: 'bold-pop',
    tone: 'punchy',
    particleEffect: 'confetti',
    design: {
      occasion: 'thankyou',
      layoutVariant: 'bold-pop',
      tone: 'punchy',
      particleEffect: 'confetti',
      backgroundColor: '#fef3c7',
      backgroundImage: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1200&q=80',
      backgroundImageOpacity: 85,
      aspectRatio: 'landscape',
      musicTrack: 'thankyou',
      coverColor: '#b45309',
      coverGradient: 'linear-gradient(135deg, #78350f, #d97706)',
      coverTitle: 'Deeply Thankful',
      coverSubtitle: 'For your kindness, care, and generosity',
      coverEmoji: 'none',
      coverStampImage: BESPOKE_ASSETS_MAP.maple_leaf,
      elements: [
        { id: 'wt1', type: 'text', x: 50, y: 28, rotation: 0, zIndex: 2, text: 'BIG BIG THANKS!', fontFamily: 'font-sans', fontSize: 32, color: '#1c1917', align: 'center', bold: true },
        { id: 'wt2', type: 'text', x: 50, y: 52, rotation: 0, zIndex: 3, text: 'Seriously, you are the absolute best.', fontFamily: 'font-caveat', fontSize: 26, color: '#9a3412', align: 'center', bold: true },
        { id: 'wt3', type: 'text', x: 50, y: 74, rotation: 0, zIndex: 4, text: 'Could not have pulled this off without you. Thank you for showing up and having my back!', fontFamily: 'font-sans', fontSize: 14, color: '#292524', align: 'center' }
      ]
    }
  },
  {
    id: 'showcase_cozy_hearth',
    title: 'Heirloom Table & Harvest Glow',
    occasion: 'thanksgiving',
    tag: 'Thanksgiving & Cozy',
    cozyNote: 'Beeswax taper candlelight, linen textures & quiet autumn gratitude',
    description: 'A deeply comforting Thanksgiving evening card featuring 35mm autumn film warmth, heirloom pumpkin styling, and gentle harvest melodies.',
    layoutVariant: 'thanksgiving-editorial-strip',
    tone: 'warm',
    particleEffect: 'petals',
    design: {
      occasion: 'thanksgiving',
      layoutVariant: 'thanksgiving-editorial-strip',
      tone: 'warm',
      particleEffect: 'petals',
      backgroundColor: '#F3ECE1',
      backgroundImage: '/templates/batch-5/thanksgiving-heirloom-table.webp',
      backgroundImageOpacity: 95,
      aspectRatio: 'portrait',
      musicTrack: 'thanksgiving',
      coverColor: '#3D2B1F',
      coverGradient: 'linear-gradient(135deg, #3D2B1F, #6e2d13, #b45309)',
      coverTitle: 'Gather & Give Thanks',
      coverSubtitle: 'May your hearth be cozy and your spirits bright',
      coverEmoji: 'none',
      coverStampImage: BESPOKE_ASSETS_MAP.christmas_tree,
      elements: [
        { id: 'ch1', type: 'text', x: 50, y: 24, rotation: 0, zIndex: 2, text: 'WARM HOLIDAY WISHES', fontFamily: 'font-cinzel', fontSize: 24, color: '#fef08a', align: 'center', bold: true, textShadowColor: '#b45309', textShadowBlur: 8 },
        { id: 'ch2', type: 'text', x: 50, y: 46, rotation: 0, zIndex: 3, text: 'May Your Days Be Cozy & Bright', fontFamily: 'font-dancing', fontSize: 30, color: '#ffffff', align: 'center', textShadowColor: 'rgba(0,0,0,0.6)', textShadowBlur: 6 },
        { id: 'ch3', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 4, text: 'Warm drinks, hot cocoa, and restful moments with the ones you love most.', fontFamily: 'font-sans', fontSize: 14, color: '#fef3c7', align: 'center' }
      ]
    }
  },
  {
    id: 'showcase_floral_birthday',
    title: 'Floral Watercolor Birthday Bloom',
    occasion: 'birthday',
    tag: 'Botanical Quiet Elegance',
    cozyNote: 'Peony blossoms with clean corner botanical leaf sprigs',
    description: 'Bright and cheerful spring watercolor card featuring morning sunshine, peony blossoms, and serene botanical corner accents.',
    layoutVariant: 'botanical-quiet',
    tone: 'playful',
    particleEffect: 'petals',
    design: {
      occasion: 'birthday',
      layoutVariant: 'botanical-quiet',
      tone: 'playful',
      particleEffect: 'petals',
      backgroundColor: '#fff7ed',
      backgroundImage: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=80',
      backgroundImageOpacity: 88,
      aspectRatio: 'square',
      musicTrack: 'birthday',
      coverColor: '#ec4899',
      coverGradient: 'linear-gradient(135deg, #db2777, #f472b6, #fbbf24)',
      coverTitle: 'Happy Birthday Celebration',
      coverSubtitle: 'Wishing you sunshine and sweet surprises',
      coverEmoji: 'none',
      coverStampImage: BESPOKE_ASSETS_MAP.cake,
      elements: [
        { id: 'fb1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 2, text: 'HAPPIEST BIRTHDAY!', fontFamily: 'font-dancing', fontSize: 34, color: '#831843', align: 'center', bold: true },
        { id: 'fb2', type: 'text', x: 50, y: 48, rotation: 0, zIndex: 3, text: 'Cheers to another year of you', fontFamily: 'font-vibes', fontSize: 26, color: '#9d174d', align: 'center' },
        { id: 'fb3', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 4, text: 'May this year bring you good coffee, easy mornings, and all the big wins you have been chasing. Have the best celebration!', fontFamily: 'font-sans', fontSize: 13.5, color: '#500724', align: 'center' }
      ]
    }
  },
  {
    id: 'showcase_champagne_twilight',
    title: 'Champagne Sparkle & Golden Twilight',
    occasion: 'birthday',
    tag: 'Bold Pop Celebration',
    cozyNote: 'Festive bubbles with punchy celebration badges',
    description: 'Golden hour bokeh background with warm celebratory energy, thick bold frame, and celebratory confetti particles.',
    layoutVariant: 'bold-pop',
    tone: 'punchy',
    particleEffect: 'confetti',
    design: {
      occasion: 'birthday',
      layoutVariant: 'bold-pop',
      tone: 'punchy',
      particleEffect: 'confetti',
      backgroundColor: '#fefce8',
      backgroundImage: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=80',
      backgroundImageOpacity: 90,
      aspectRatio: 'landscape',
      musicTrack: 'birthday',
      coverColor: '#ca8a04',
      coverGradient: 'linear-gradient(135deg, #a16207, #eab308, #fde047)',
      coverTitle: 'Raise a Toast',
      coverSubtitle: 'To another year of brilliance and joy',
      coverEmoji: 'none',
      coverStampImage: BESPOKE_ASSETS_MAP.champagne_toast,
      elements: [
        { id: 'ct1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 2, text: 'ANOTHER YEAR OLDER & BOLDER', fontFamily: 'font-sans', fontSize: 26, color: '#1c1917', align: 'center', bold: true },
        { id: 'ct2', type: 'text', x: 50, y: 50, rotation: 0, zIndex: 3, text: 'Happy Birthday!', fontFamily: 'font-vibes', fontSize: 36, color: '#854d0e', align: 'center' },
        { id: 'ct3', type: 'text', x: 50, y: 74, rotation: 0, zIndex: 4, text: 'Time to celebrate you! Eat the cake, dance a little, and make this your best chapter yet.', fontFamily: 'font-sans', fontSize: 14, color: '#422006', align: 'center' }
      ]
    }
  },
  {
    id: 'showcase_eucalyptus_wedding',
    title: 'Eucalyptus & Ivory Linen Wedding',
    occasion: 'wedding',
    tag: 'Luxury Gold Foil Crest',
    cozyNote: 'Fresh organic greens with timeless Roman lettering',
    description: 'Calm and sophisticated ivory linen with soft watercolor eucalyptus foliage and a double metallic gold frame.',
    layoutVariant: 'luxury-foil',
    tone: 'formal',
    particleEffect: 'petals',
    design: {
      occasion: 'wedding',
      layoutVariant: 'luxury-foil',
      tone: 'formal',
      particleEffect: 'petals',
      backgroundColor: '#f8fafc',
      backgroundImage: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80',
      backgroundImageOpacity: 86,
      aspectRatio: 'portrait',
      musicTrack: 'wedding',
      coverColor: '#0f766e',
      coverGradient: 'linear-gradient(135deg, #115e59, #0d9488, #99f6e4)',
      coverTitle: 'To Love & Cherish',
      coverSubtitle: 'Celebrating two hearts joined in harmony',
      coverEmoji: 'none',
      coverStampImage: BESPOKE_ASSETS_MAP.wedding_rings,
      elements: [
        { id: 'ew1', type: 'text', x: 50, y: 22, rotation: 0, zIndex: 2, text: 'CONGRATULATIONS ON YOUR WEDDING', fontFamily: 'font-cinzel', fontSize: 24, color: '#134e4a', align: 'center', bold: true },
        { id: 'ew2', type: 'text', x: 50, y: 44, rotation: 0, zIndex: 3, text: 'A Lifetime of Love Begins Today', fontFamily: 'font-serif', fontSize: 28, color: '#115e59', align: 'center', italic: true },
        { id: 'ew3', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 4, text: 'May your marriage be filled with tender moments, deep understanding, and boundless laughter for all the years to come.', fontFamily: 'font-sans', fontSize: 14, color: '#042f2e', align: 'center' }
      ]
    }
  },
  {
    id: 'showcase_lavender_dusk',
    title: 'Lavender Fields at Golden Sunset',
    occasion: 'thankyou',
    tag: 'Editorial Minimalist Folio',
    cozyNote: 'Fragrant purple meadows under a warm twilight sky',
    description: 'Serene landscape featuring fragrant blooming lavender fields with minimalist editorial folio and warm well-wishes.',
    layoutVariant: 'editorial-minimal',
    tone: 'warm',
    particleEffect: 'fireflies',
    design: {
      occasion: 'thankyou',
      layoutVariant: 'editorial-minimal',
      tone: 'warm',
      particleEffect: 'fireflies',
      backgroundColor: '#faf5ff',
      backgroundImage: 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?auto=format&fit=crop&w=1200&q=80',
      backgroundImageOpacity: 88,
      aspectRatio: 'landscape',
      musicTrack: 'thankyou',
      coverColor: '#7e22ce',
      coverGradient: 'linear-gradient(135deg, #581c87, #9333ea, #e9d5ff)',
      coverTitle: 'Peace & Serenity',
      coverSubtitle: 'Sending gentle thoughts your way',
      coverEmoji: 'none',
      coverStampImage: BESPOKE_ASSETS_MAP.monarch_butterfly,
      elements: [
        { id: 'lf1', type: 'text', x: 38, y: 26, rotation: 0, zIndex: 2, text: 'THINKING OF YOU', fontFamily: 'font-cinzel', fontSize: 22, color: '#581c87', align: 'left', bold: true },
        { id: 'lf2', type: 'text', x: 38, y: 48, rotation: 0, zIndex: 3, text: 'Sending Comfort & Good Energy', fontFamily: 'font-dancing', fontSize: 28, color: '#6b21a8', align: 'left' },
        { id: 'lf3', type: 'text', x: 50, y: 74, rotation: 0, zIndex: 4, text: 'Just a reminder that you are doing great. Take a deep breath today, go slow, and know you are deeply appreciated.', fontFamily: 'font-sans', fontSize: 14, color: '#3b0764', align: 'center' }
      ]
    }
  },
  {
    id: 'showcase_golden_horizon_congrats',
    title: 'A Grand Triumph & Golden Horizon',
    occasion: 'congratulations',
    tag: 'Bold Typography • Milestone',
    cozyNote: 'Deep twilight mountain peak with champagne gold type',
    description: 'Breathtaking sunrise ridge celebrating a major milestone, graduation, or personal triumph with bold celebratory typography.',
    layoutVariant: 'magazine-cover',
    tone: 'formal',
    particleEffect: 'sparks',
    design: {
      occasion: 'congratulations',
      layoutVariant: 'magazine-cover',
      tone: 'formal',
      particleEffect: 'sparks',
      backgroundColor: '#0f172a',
      backgroundImage: '/templates/batch-1/congrats-new-horizon.webp',
      backgroundImageOpacity: 95,
      aspectRatio: 'portrait',
      musicTrack: 'congratulations',
      coverColor: '#0f172a',
      coverGradient: 'linear-gradient(135deg, #0f172a, #1e293b, #d97706)',
      coverTitle: 'A GRAND TRIUMPH',
      coverSubtitle: 'Celebrating your achievement',
      coverEmoji: 'none',
      coverStampImage: BESPOKE_ASSETS_MAP.laurel_crest,
      elements: [
        { id: 'gc1', type: 'text', x: 50, y: 28, rotation: 0, zIndex: 2, text: 'A GRAND TRIUMPH', fontFamily: 'font-serif', fontSize: 32, color: '#fef3c7', align: 'center', bold: true },
        { id: 'gc2', type: 'text', x: 50, y: 52, rotation: 0, zIndex: 3, text: 'You set the standard.', fontFamily: 'font-sans', fontSize: 22, color: '#fde68a', align: 'center' },
        { id: 'gc3', type: 'text', x: 50, y: 74, rotation: 0, zIndex: 4, text: 'Here is to the grit, vision, and heart that carried you to this moment. Could not be prouder of everything you have accomplished.', fontFamily: 'font-sans', fontSize: 13.5, color: '#ffffff', align: 'center' }
      ]
    }
  }
];
