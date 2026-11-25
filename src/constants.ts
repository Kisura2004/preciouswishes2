import { CardDesign, CardOccasion, CardLayoutVariant, CardTone, CardParticleEffect } from './types';
import { BESPOKE_STICKER_ASSETS, BESPOKE_ASSETS_MAP } from './data/bespokeStickers';
import { BATCH_1_TEMPLATES } from './data/batch1Templates';
import { BATCH_2_TEMPLATES } from './data/batch2Templates';
import { BATCH_3_TEMPLATES } from './data/batch3Templates';
import { BATCH_4_TEMPLATES } from './data/batch4Templates';

export const OCCASIONS_LIST = [
  { id: 'birthday', label: 'Birthday', icon: 'birthday', description: 'Warm birthday wishes for loved ones' },
  { id: 'thank-you', label: 'Thank You', icon: 'thankyou', description: 'Express heartfelt gratitude & appreciation' },
  { id: 'congratulations', label: 'Congratulations', icon: 'congratulations', description: 'Cheer for big wins & milestones' },
  { id: 'wedding', label: 'Wedding & Marriage', icon: 'wedding', description: 'Blessings for the happy couple' },
  { id: 'anniversary', label: 'Anniversary & Love', icon: 'anniversary', description: 'Celebrate love and lasting milestones' },
  { id: 'graduation', label: 'Graduation', icon: 'graduation', description: 'Honor academic success' },
  { id: 'get-well', label: 'Get Well Soon', icon: 'getwell', description: 'Comforting wishes for a speedy recovery' },
  { id: 'sympathy', label: 'Sympathy & Solace', icon: 'getwell', description: 'Comforting words of solace and remembrance' },
  { id: 'good-luck', label: 'Good Luck', icon: 'goodluck', description: 'Best wishes for new journeys' },
  { id: 'holidays-christmas', label: 'Christmas & New Year', icon: 'christmas', description: 'Festive blessings & seasonal joy' },
  { id: 'festivals', label: 'Diwali, Eid & Festivals', icon: 'deepawali', description: 'Joyous cultural and festive greetings' },
  { id: 'family-days', label: "Mother's & Father's Day", icon: 'mothersday', description: "Honor mothers, fathers, and family champions" },
  { id: 'custom', label: 'Blank Canvas', icon: 'custom', description: 'Design completely from scratch' }
] as const;

export const TRENDING_TAGS = [
  'Editorial Minimal',
  'Botanical & Floral',
  'Dark Gold Foil',
  'Vintage Postcard',
  'Bold Typography',
  'Cozy & Warm',
  'Diwali & Festivals',
  'Christmas & New Year',
  'Short & Funny',
  'Heartfelt'
] as const;

export const FONTS_LIST = [
  { id: 'font-serif', label: 'Classic Serif (Cormorant)', styleName: 'font-serif' },
  { id: 'font-sans', label: 'Clean Sans (Jakarta)', styleName: 'font-sans' },
  { id: 'font-cinzel', label: 'Roman Display (Cinzel)', styleName: 'font-cinzel' },
  { id: 'font-vibes', label: 'Elegant Script (Great Vibes)', styleName: 'font-vibes' },
  { id: 'font-dancing', label: 'Handwritten Script (Dancing)', styleName: 'font-dancing' },
  { id: 'font-pacifico', label: 'Playful Retro (Pacifico)', styleName: 'font-pacifico' },
  { id: 'font-josefin', label: 'Modern Geometric (Josefin)', styleName: 'font-josefin' },
  { id: 'font-caveat', label: 'Casual Handwriting (Caveat)', styleName: 'font-caveat' },
  { id: 'font-courier', label: 'Typewriter (Courier)', styleName: 'font-courier' }
];

export interface RatioProfile {
  id: 'landscape' | 'portrait' | 'square';
  name: string;
  label: string;
  icon: string;
  editorWidth: number;
  editorHeight: number;
  simPageWidth: number;
  simPageHeight: number;
  aspectClass: string;
  blockScale: number;
}

export const RATIO_PROFILES: Record<'landscape' | 'portrait' | 'square', RatioProfile> = {
  landscape: {
    id: 'landscape',
    name: '4:3 Landscape',
    label: 'Landscape (4:3)',
    icon: 'landscape',
    editorWidth: 800,
    editorHeight: 600,
    simPageWidth: 400,
    simPageHeight: 300,
    aspectClass: 'aspect-[4/3]',
    blockScale: 0.5
  },
  portrait: {
    id: 'portrait',
    name: '5:7 Portrait',
    label: 'Portrait (5:7)',
    icon: 'portrait',
    editorWidth: 500,
    editorHeight: 700,
    simPageWidth: 300,
    simPageHeight: 420,
    aspectClass: 'aspect-[5/7]',
    blockScale: 0.6
  },
  square: {
    id: 'square',
    name: '1:1 Square',
    label: 'Square (1:1)',
    icon: 'square',
    editorWidth: 600,
    editorHeight: 600,
    simPageWidth: 360,
    simPageHeight: 360,
    aspectClass: 'aspect-[1/1]',
    blockScale: 0.6
  }
};

export const PRESET_GRADIENTS = [
  { name: 'Warm Parchment', value: 'linear-gradient(135deg, #fffdfa, #f5efe6)' },
  { name: 'Blush Rose', value: 'linear-gradient(135deg, #fff5f5, #fed7d7)' },
  { name: 'Soft Cream', value: 'linear-gradient(135deg, #fafaf9, #f5f5f4)' },
  { name: 'Golden Hour', value: 'linear-gradient(135deg, #fffaf0, #feebc8)' },
  { name: 'Sage Garden', value: 'linear-gradient(135deg, #f0fdf4, #dcfce7)' },
  { name: 'Sky Mist', value: 'linear-gradient(135deg, #f0f9ff, #e0f2fe)' },
  { name: 'Lavender Dusk', value: 'linear-gradient(135deg, #faf5ff, #f3e8ff)' },
  { name: 'Midnight Elegance', value: 'linear-gradient(135deg, #1c1917, #292524)' },
  { name: 'Pure White', value: '#ffffff' }
];

export const TEXT_GRADIENTS = [
  { name: 'Solid Color (None)', value: 'none' },
  { name: 'Gold Luxury', value: 'linear-gradient(135deg, #b45309, #f59e0b, #fef08a)' },
  { name: 'Rose Sunset', value: 'linear-gradient(135deg, #e11d48, #f43f5e, #fbbf24)' },
  { name: 'Ocean Wave', value: 'linear-gradient(135deg, #0369a1, #38bdf8, #818cf8)' },
  { name: 'Purple Glow', value: 'linear-gradient(135deg, #6b21a8, #c084fc, #f43f5e)' },
  { name: 'Emerald Spark', value: 'linear-gradient(135deg, #047857, #34d399, #facc15)' },
  { name: 'Chic Rainbow', value: 'linear-gradient(90deg, #ef4444, #f59e0b, #10b981, #3b82f6, #8b5cf6)' }
];

export const PRESET_BACKGROUND_IMAGES = [
  {
    name: 'Floral Romance',
    category: 'Floral',
    url: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=300&q=80'
  },
  {
    name: 'Botanical Gold',
    category: 'Wedding',
    url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=300&q=80'
  },
  {
    name: 'Sunset Coast',
    category: 'Sunset',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=300&q=80'
  },
  {
    name: 'Festive Lights',
    category: 'Holidays',
    url: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=300&q=80'
  },
  {
    name: 'Eucalyptus Leaf',
    category: 'Nature',
    url: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=300&q=80'
  },
  {
    name: 'Golden Sparkles',
    category: 'Party',
    url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=300&q=80'
  },
  {
    name: 'Sunlit Meadow',
    category: 'Healing',
    url: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=300&q=80'
  },
  {
    name: 'Starry Sky',
    category: 'Cosmic',
    url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=300&q=80'
  },
  {
    name: 'Birthday Party Confetti',
    category: 'Birthday',
    url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=300&q=80'
  },
  {
    name: 'Cozy Warm Candle Light',
    category: 'Warmth',
    url: 'https://images.unsplash.com/photo-1508672019048-805479767794?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1508672019048-805479767794?auto=format&fit=crop&w=300&q=80'
  },
  {
    name: 'Soft Lavender Blossom',
    category: 'Floral',
    url: 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?auto=format&fit=crop&w=300&q=80'
  },
  {
    name: 'Calm Turquoise Ocean',
    category: 'Nature',
    url: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=300&q=80'
  }
];

export interface StockPhoto {
  id: string;
  title: string;
  category: string;
  keywords: string[];
  url: string;
  thumb: string;
}

export const STOCK_PHOTOS_GALLERY: StockPhoto[] = [
  // 1. PETS & ANIMALS
  {
    id: 'sp_dog1',
    title: 'Happy Golden Retriever Puppy',
    category: 'Pets',
    keywords: ['dog', 'puppy', 'pet', 'cute', 'paws', 'golden retriever', 'birthday', 'pawsome'],
    url: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_dog2',
    title: 'Playful Corgi Puppy',
    category: 'Pets',
    keywords: ['dog', 'corgi', 'puppy', 'cute', 'pet', 'paws', 'smile', 'pawsome'],
    url: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_cat1',
    title: 'Cute Tabby Kitten',
    category: 'Pets',
    keywords: ['cat', 'kitten', 'kitty', 'pet', 'cute', 'meow', 'purr', 'purrfect', 'birthday'],
    url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_cat2',
    title: 'Sleeping White Cat',
    category: 'Pets',
    keywords: ['cat', 'kitty', 'sleeping', 'fluffy', 'cozy', 'meow', 'cute', 'purrfect'],
    url: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=300&q=80'
  },

  // 2. MOM, DAD & FAMILY (INCLUDING CHILD HUGGING MOM SON & DAUGHTER)
  {
    id: 'sp_mom_son_hug',
    title: 'Mom & Son Warm Loving Hug',
    category: 'Mom & Family',
    keywords: ['child hugging mom', 'mom and son', 'mother son', 'child hugging mother', 'hug', 'mother', 'mom', 'son', 'family', 'love', 'appreciation', 'mothers day'],
    url: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_mom_daughter_hug',
    title: 'Mom & Daughter Sweet Embrace',
    category: 'Mom & Family',
    keywords: ['child hugging mom', 'mom and daughter', 'mother daughter', 'child hugging mother', 'hug', 'mother', 'mom', 'daughter', 'family', 'sweet', 'love', 'mothers day'],
    url: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_mother_child_smile',
    title: 'Mother & Child Sunshine Hug',
    category: 'Mom & Family',
    keywords: ['child hugging mom', 'mother child', 'mom', 'motherhood', 'hug', 'smile', 'family', 'sunshine', 'mama'],
    url: 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_dad_hero',
    title: 'Best Dad Outdoor Piggyback',
    category: 'Mom & Family',
    keywords: ['cheers to dad', 'dad', 'father', 'papa', 'dad and son', 'dad and daughter', 'fatherhood', 'hero', 'best dad', 'cheers'],
    url: 'https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_dad_sunset',
    title: 'Father Holding Child Hand Sunset',
    category: 'Mom & Family',
    keywords: ['cheers to dad', 'dad', 'father', 'papa', 'family', 'sunset', 'love', 'guidance', 'parent'],
    url: 'https://images.unsplash.com/photo-1508672019048-805479767794?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1508672019048-805479767794?auto=format&fit=crop&w=300&q=80'
  },

  // 3. STUDIO GHIBLI & ANIME ART
  {
    id: 'sp_ghibli_meadow',
    title: 'Studio Ghibli Sunset Meadow',
    category: 'Art & Anime',
    keywords: ['ghibli', 'studio ghibli', 'anime', 'anime art', 'whimsical', 'sunset', 'meadow', 'clouds', 'dreamy', 'watercolor art'],
    url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_ghibli_cloud_sky',
    title: 'Ghibli Pastel Clouds & Sky',
    category: 'Art & Anime',
    keywords: ['ghibli', 'studio ghibli', 'anime', 'sky', 'clouds', 'pink', 'blue', 'dreamy', 'fantasy'],
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_ghibli_starry_night',
    title: 'Ghibli Starry Night & Galaxy',
    category: 'Art & Anime',
    keywords: ['ghibli', 'studio ghibli', 'anime', 'stars', 'night', 'galaxy', 'cosmic', 'magical'],
    url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=300&q=80'
  },

  // 4. 3D ANIMATED CLIPART & CHARACTERS
  {
    id: 'sp_3d_cake',
    title: '3D Animated Birthday Cake',
    category: '3D Clipart',
    keywords: ['3d', '3d clipart', '3d animated', '3d render', 'pixar style', 'birthday cake', 'party', 'cute', 'clipart'],
    url: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_3d_gift',
    title: '3D Animated Sparkle Gift Box',
    category: '3D Clipart',
    keywords: ['3d', '3d clipart', '3d animated', '3d render', 'gift box', 'present', 'ribbon', 'surprise', 'birthday'],
    url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_3d_teddy',
    title: '3D Animated Cute Teddy Bear',
    category: '3D Clipart',
    keywords: ['3d', '3d clipart', '3d animated', '3d render', 'teddy bear', 'cute bear', 'toy', 'hearts', 'love'],
    url: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=300&q=80'
  },

  // 5. PENCIL ART & SKETCHING
  {
    id: 'sp_pencil_rose',
    title: 'Hand Drawn Pencil Sketch Rose',
    category: 'Pencil Art',
    keywords: ['pencil art', 'pencil sketch', 'pencil', 'sketch', 'hand drawn', 'rose', 'floral art', 'monochrome', 'drawing'],
    url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_pencil_botanical',
    title: 'Charcoal Pencil Botanical Leaves',
    category: 'Pencil Art',
    keywords: ['pencil art', 'pencil sketch', 'pencil', 'sketch', 'hand drawn', 'charcoal', 'botanical', 'drawing', 'art'],
    url: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=300&q=80'
  },

  // 6. GRADUATION & CELEBRATION
  {
    id: 'sp_grad_cap',
    title: 'Graduation Caps Sky Throw',
    category: 'Graduation',
    keywords: ['shine on graduate', 'graduate', 'graduation', 'grad', 'diploma', 'degree', 'college', 'school', 'caps', 'congratulations', 'shine on'],
    url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_grad_diploma',
    title: 'Graduate Student Holding Diploma',
    category: 'Graduation',
    keywords: ['shine on graduate', 'graduate', 'graduation', 'grad', 'diploma', 'degree', 'university', 'student', 'success'],
    url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=300&q=80'
  },

  // 7. BIRTHDAY & PARTY
  {
    id: 'sp_bday_cake',
    title: 'Birthday Cake & Candles',
    category: 'Birthday',
    keywords: ['cake', 'candles', 'birthday', 'celebration', 'party', 'sweet'],
    url: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_bday_balloons',
    title: 'Colorful Birthday Balloons',
    category: 'Birthday',
    keywords: ['balloons', 'party', 'confetti', 'birthday', 'joy', 'color'],
    url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_cake_choc_strawberry',
    title: 'Chocolate Ganache & Berry Cake',
    category: 'Birthday',
    keywords: ['cake', 'chocolate', 'berries', 'candles', 'birthday', 'celebration', 'party', 'dessert'],
    url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_cake_strawberry_shortcake',
    title: 'Strawberry Cream Shortcake',
    category: 'Birthday',
    keywords: ['cake', 'strawberry', 'cream', 'sponge', 'birthday', 'sweet', 'cute'],
    url: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_cake_pink_buttercream',
    title: 'Pastel Rose Buttercream Cake',
    category: 'Birthday',
    keywords: ['cake', 'pink', 'rose', 'floral', 'buttercream', 'birthday', 'elegant'],
    url: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_cake_rustic_naked',
    title: 'Rustic Wild Berry Naked Cake',
    category: 'Birthday',
    keywords: ['cake', 'rustic', 'berries', 'blackberries', 'blueberries', 'birthday', 'naked cake'],
    url: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_cake_cupcakes',
    title: 'Celebration Cupcake Trio with Candles',
    category: 'Birthday',
    keywords: ['cupcakes', 'candles', 'party', 'birthday', 'frosting', 'sweet'],
    url: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=300&q=80'
  },

  // 8. WEDDING & FLORAL
  {
    id: 'sp_wedding_rings',
    title: 'Wedding Bouquet & Rings',
    category: 'Wedding',
    keywords: ['wedding', 'rings', 'marriage', 'bride', 'bouquet', 'white roses', 'love'],
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_bride_bouquet',
    title: 'Bride Bridal Bouquet',
    category: 'Wedding',
    keywords: ['bride', 'wedding', 'bridal', 'bouquet', 'marriage', 'gown', 'white'],
    url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_groom_suit',
    title: 'Gentleman Groom Tuxedo',
    category: 'Wedding',
    keywords: ['groom', 'wedding', 'gentleman', 'suit', 'tuxedo', 'champagne', 'husband'],
    url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_rose_petals',
    title: 'Pink Rose Bouquet',
    category: 'Floral',
    keywords: ['rose', 'pink', 'flowers', 'floral', 'romantic', 'love', 'anniversary'],
    url: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_sunflower',
    title: 'Bright Sunlit Sunflower',
    category: 'Floral',
    keywords: ['sunflower', 'yellow', 'summer', 'bright', 'get well', 'happiness', 'flower'],
    url: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_eucalyptus',
    title: 'Sage Eucalyptus Leaves',
    category: 'Nature',
    keywords: ['eucalyptus', 'leaves', 'botanical', 'greenery', 'thank you', 'nature'],
    url: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_sunset_beach',
    title: 'Golden Sunset Ocean',
    category: 'Nature',
    keywords: ['sunset', 'beach', 'ocean', 'romantic', 'golden hour', 'sea', 'waves'],
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_mountain_peak',
    title: 'Mountain Peak Adventure',
    category: 'Nature',
    keywords: ['mountain', 'adventure', 'son', 'boy', 'hike', 'sky', 'summit'],
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_cherry_blossoms',
    title: 'Spring Cherry Blossoms',
    category: 'Nature',
    keywords: ['cherry blossom', 'sakura', 'spring', 'flowers', 'pink', 'japan'],
    url: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_cozy_coffee',
    title: 'Steaming Coffee Mug',
    category: 'Cozy',
    keywords: ['coffee', 'latte', 'cozy', 'warmth', 'mug', 'rustic', 'book'],
    url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_misty_forest',
    title: 'Misty Pine Forest',
    category: 'Nature',
    keywords: ['forest', 'pine', 'trees', 'mist', 'woods', 'green', 'peaceful'],
    url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_xmas_lights',
    title: 'Festive Twinkle Lights',
    category: 'Holidays',
    keywords: ['christmas', 'holidays', 'twinkle lights', 'sparkle', 'warmth', 'winter'],
    url: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_sparkler_party',
    title: 'Golden Sparklers Night',
    category: 'Party',
    keywords: ['sparkler', 'party', 'fireworks', 'celebration', 'congratulations', 'gold'],
    url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_baby_teddy',
    title: 'Cozy Baby Soft Pastel',
    category: 'Baby',
    keywords: ['baby', 'newborn', 'teddy bear', 'cute', 'pastel', 'shower', 'infant'],
    url: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 'sp_office_boss',
    title: 'Architectural Marble Office',
    category: 'Work',
    keywords: ['office', 'boss', 'coworker', 'colleague', 'manager', 'architecture', 'gold'],
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=300&q=80'
  }
];

export interface BirthdayCakeOption {
  id: string;
  name: string;
  flavor: string;
  category: 'chocolate' | 'strawberry' | 'confetti' | 'aesthetic' | 'classic' | 'cupcakes';
  tag: string;
  url: string;
  thumb: string;
  description: string;
}

export const BIRTHDAY_CAKES_LIST: BirthdayCakeOption[] = [
  {
    id: 'cake_choc_strawberry',
    name: 'Chocolate Ganache & Berries',
    flavor: 'Dark Chocolate & Berries',
    category: 'chocolate',
    tag: 'Rich & Decadent',
    url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=80',
    description: 'Triple layer chocolate drip cake loaded with fresh raspberries and glowing birthday candles.'
  },
  {
    id: 'cake_strawberry_shortcake',
    name: 'Fresh Strawberry Shortcake',
    flavor: 'Strawberry & Whipped Cream',
    category: 'strawberry',
    tag: 'Light & Sweet',
    url: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=300&q=80',
    description: 'Fluffy Japanese sponge cake crowned with glazed strawberries and light vanilla chantilly cream.'
  },
  {
    id: 'cake_confetti_sprinkles',
    name: 'Rainbow Funfetti Party Cake',
    flavor: 'Vanilla Funfetti & Sprinkles',
    category: 'confetti',
    tag: 'Party Favorite',
    url: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=300&q=80',
    description: 'Vibrant rainbow confetti sprinkles, buttercream rosettes, and blazing celebratory candles.'
  },
  {
    id: 'cake_pink_buttercream',
    name: 'Pastel Rose Buttercream',
    flavor: 'Rose & Vanilla Buttercream',
    category: 'aesthetic',
    tag: 'Elegant & Dreamy',
    url: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=300&q=80',
    description: 'Delicate pastel pink cake with hand-piped floral petals and soft golden accents.'
  },
  {
    id: 'cake_sparkler_glamour',
    name: 'Midnight Sparkler Celebration',
    flavor: 'Champagne & Salted Caramel',
    category: 'classic',
    tag: 'Luxury Glamour',
    url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=300&q=80',
    description: 'Glamorous tiered party cake surrounded by golden bokeh sparklers and festive confetti.'
  },
  {
    id: 'cake_rustic_naked',
    name: 'Rustic Wild Berry Sponge',
    flavor: 'Wild Blackberry & Lemon Sponge',
    category: 'strawberry',
    tag: 'Farmhouse Rustic',
    url: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=300&q=80',
    description: 'Natural semi-naked rustic sponge cake crowned with blackberries, blueberries, and powdered sugar.'
  },
  {
    id: 'cake_bento_minimalist',
    name: 'Minimalist Bento Cake',
    flavor: 'Aesthetic Milk Cream',
    category: 'aesthetic',
    tag: 'Trendy & Cute',
    url: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=300&q=80',
    description: 'Pastel aesthetic minimalist lunchbox bento cake with vintage scalloped border piping.'
  },
  {
    id: 'cake_cupcake_trio',
    name: 'Celebration Cupcake Trio',
    flavor: 'Velvet, Lemon & Vanilla Cupcakes',
    category: 'cupcakes',
    tag: 'Cute & Bite-sized',
    url: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=300&q=80',
    description: 'Gourmet artisanal cupcakes topped with swirling pastel frosting and sparkling party candles.'
  },
  {
    id: 'cake_red_velvet',
    name: 'Ruby Red Velvet Layer Cake',
    flavor: 'Classic Red Velvet & Cream Cheese',
    category: 'classic',
    tag: 'Timeless Classic',
    url: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=300&q=80',
    description: 'Deep crimson red velvet cake frosted with silky cream cheese and fine chocolate shavings.'
  },
  {
    id: 'cake_macaron_delight',
    name: 'French Macaron Party Cake',
    flavor: 'Pistachio, Raspberry & Macaron',
    category: 'aesthetic',
    tag: 'Parisian Patisserie',
    url: 'https://images.unsplash.com/photo-1562440499-64c9a111f713?auto=format&fit=crop&w=1000&q=80',
    thumb: 'https://images.unsplash.com/photo-1562440499-64c9a111f713?auto=format&fit=crop&w=300&q=80',
    description: 'Handcrafted Parisian celebration cake decorated with colorful French macarons and fresh fruit.'
  }
];

export const STICKERS_GALLERY = BESPOKE_STICKER_ASSETS.map((asset) => ({
  id: asset.id,
  emoji: asset.dataUri,
  category: asset.category,
  label: asset.label,
  tags: asset.tags
}));

export interface QuickTemplate {
  id: string;
  title: string;
  occasion: string;
  category?: string;
  description: string;
  tag: string;
  tags?: string[];
  keywords: string[];
  layoutVariant?: CardLayoutVariant;
  tone?: CardTone;
  particleEffect?: CardParticleEffect;
  headline?: string;
  defaultMessage?: string;
  image?: string;
  design: CardDesign;
}

export const QUICK_BUILD_TEMPLATES: QuickTemplate[] = [...BATCH_1_TEMPLATES, ...BATCH_2_TEMPLATES, ...BATCH_3_TEMPLATES, ...BATCH_4_TEMPLATES] as unknown as QuickTemplate[];

export const TEMPLATES_PRESETS: Record<string, CardDesign[]> = {
  birthday: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'birthday' || t.category === 'birthday').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  'thank-you': QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'thank-you' || t.category === 'thank-you' || t.occasion === 'thankyou').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  congratulations: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'congratulations' || t.category === 'congratulations').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  wedding: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'wedding' || t.category === 'wedding').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  anniversary: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'anniversary' || t.category === 'anniversary').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  graduation: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'graduation' || t.category === 'graduation').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  'get-well': QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'get-well' || t.category === 'get-well' || t.occasion === 'getwell').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  sympathy: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'sympathy' || t.category === 'sympathy').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  'good-luck': QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'good-luck' || t.category === 'good-luck' || t.occasion === 'goodluck').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  'holidays-christmas': QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'holidays-christmas' || t.category === 'holidays-christmas' || t.occasion === 'christmas').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  festivals: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'festivals' || t.category === 'festivals' || t.occasion === 'deepawali').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  'family-days': QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'family-days' || t.category === 'family-days' || t.occasion === 'mothersday').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  // Legacy aliases
  thankyou: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'thank-you' || t.category === 'thank-you' || t.occasion === 'thankyou').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  getwell: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'get-well' || t.category === 'get-well' || t.occasion === 'getwell').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  goodluck: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'good-luck' || t.category === 'good-luck' || t.occasion === 'goodluck').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  christmas: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'holidays-christmas' || t.category === 'holidays-christmas' || t.occasion === 'christmas').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  deepawali: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'festivals' || t.category === 'festivals' || t.occasion === 'deepawali').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  mothersday: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'family-days' || t.category === 'family-days' || t.occasion === 'mothersday').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  halloween: [],
  apology: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'sympathy' || t.category === 'sympathy').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
};

export interface TemplateStockBackground {
  id: string;
  templateId: string;
  title: string;
  occasion: string;
  category: string;
  url: string;
  thumb: string;
  defaultOpacity?: number;
  defaultBlur?: number;
  keywords: string[];
}

export const TEMPLATE_STOCK_BACKGROUNDS: TemplateStockBackground[] = (() => {
  const seenUrls = new Set<string>();
  const list: TemplateStockBackground[] = [];

  // 1. Gather all unique backgrounds from QUICK_BUILD_TEMPLATES
  for (const tpl of QUICK_BUILD_TEMPLATES) {
    const bg = tpl.design?.backgroundImage;
    if (bg && typeof bg === 'string' && bg.trim() && !seenUrls.has(bg)) {
      seenUrls.add(bg);
      // For Unsplash images, create a lightweight crisp thumbnail URL
      const thumb = bg.includes('images.unsplash.com')
        ? bg.replace(/w=\d+/, 'w=400').replace(/q=\d+/, 'q=75')
        : bg;

      list.push({
        id: `tpl_bg_${tpl.id}`,
        templateId: tpl.id,
        title: tpl.title,
        occasion: tpl.occasion,
        category: tpl.occasion,
        url: bg,
        thumb,
        defaultOpacity: tpl.design.backgroundImageOpacity ?? 85,
        defaultBlur: tpl.design.backgroundImageBlur ?? 0,
        keywords: tpl.keywords || []
      });
    }
  }

  // 2. Also incorporate any additional preset background images if not already seen
  for (const preset of PRESET_BACKGROUND_IMAGES) {
    if (preset.url && !seenUrls.has(preset.url)) {
      seenUrls.add(preset.url);
      list.push({
        id: `preset_bg_${preset.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}`,
        templateId: 'preset',
        title: preset.name,
        occasion: preset.category.toLowerCase(),
        category: preset.category,
        url: preset.url,
        thumb: preset.thumb || preset.url,
        defaultOpacity: 85,
        defaultBlur: 0,
        keywords: [preset.category.toLowerCase(), preset.name.toLowerCase()]
      });
    }
  }

  return list;
})();
