import { CardDesign, CardOccasion } from './types';
import { BESPOKE_STICKER_ASSETS, BESPOKE_ASSETS_MAP } from './data/bespokeStickers';

export const OCCASIONS_LIST = [
  { id: 'birthday', label: 'Birthday', icon: 'birthday', description: 'Warm birthday wishes for loved ones' },
  { id: 'halloween', label: 'Halloween', icon: 'halloween', description: 'Spooky greetings, costume parties & haunted wishes' },
  { id: 'mothersday', label: "Mother's Day", icon: 'mothersday', description: "Honor mom with loving Mother's Day wishes" },
  { id: 'anniversary', label: 'Anniversary', icon: 'anniversary', description: 'Celebrate love and lasting milestones' },
  { id: 'thankyou', label: 'Thank You', icon: 'thankyou', description: 'Express heartfelt gratitude & appreciation' },
  { id: 'christmas', label: 'Holidays & Christmas', icon: 'christmas', description: 'Festive blessings & seasonal joy' },
  { id: 'wedding', label: 'Wedding & Marriage', icon: 'wedding', description: 'Blessings for the happy couple' },
  { id: 'getwell', label: 'Get Well Soon', icon: 'getwell', description: 'Comforting wishes for a speedy recovery' },
  { id: 'congratulations', label: 'Congratulations', icon: 'congratulations', description: 'Cheer for big wins & milestones' },
  { id: 'goodluck', label: 'Good Luck', icon: 'goodluck', description: 'Best wishes for new journeys' },
  { id: 'graduation', label: 'Graduation', icon: 'graduation', description: 'Honor academic success' },
  { id: 'sympathy', label: 'Sympathy & Solace', icon: 'getwell', description: 'Comforting words of solace and remembrance' },
  { id: 'apology', label: 'Apology', icon: 'apology', description: 'Sincere words of reconciliation' },
  { id: 'custom', label: 'Blank Canvas', icon: 'custom', description: 'Design completely from scratch' }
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
  description: string;
  tag: string;
  keywords: string[];
  design: CardDesign;
}

export const QUICK_BUILD_TEMPLATES: QuickTemplate[] = [
  // ==========================================
  // PHYSICAL ATELIER & SEASONAL MASTERPIECES
  // ==========================================
  {
    id: 'celestial_aurora_destiny',
    title: 'Infinite Starlight & Grand Horizons',
    occasion: 'goodluck',
    tag: 'Starlight Destiny',
    keywords: ['good luck', 'destiny', 'celestial', 'stars', 'moon', 'aurora', 'wishes', 'future', 'dream', 'adventure', 'success', 'courage'],
    description: 'Cosmic mountain starlight backdrop with radiant filigree moon, inspiring quote on courage, and golden blessings for bold new adventures',
    design: {
      occasion: 'goodluck',
      backgroundColor: '#030712',
      backgroundImage: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85',
      backgroundImageOpacity: 80,
      borderStyle: 'solid',
      borderColor: '#38bdf8',
      borderWidth: 1,
      borderRadius: 16,
      borderMargin: 12,
      aspectRatio: 'portrait',
      musicTrack: 'goodluck',
      musicInstrument: 'ambient',
      coverTitle: 'FOR YOUR NEXT GREAT CHAPTER',
      coverSubtitle: 'May the stars illuminate your courage',
      coverColor: '#090d16',
      coverEmoji: '✨',
      elements: [
        { id: 'cad_kicker', type: 'text', x: 50, y: 24, rotation: 0, zIndex: 2, text: 'THE UNIVERSE FAVORS THE BOLD', fontFamily: 'font-cinzel', fontSize: 10, color: '#fef08a', align: 'center', bold: true },
        { id: 'cad_title', type: 'text', x: 50, y: 36, rotation: 0, zIndex: 3, text: 'May the Stars Guide You', fontFamily: 'font-vibes', fontSize: 38, color: '#ffffff', align: 'center', bold: true, textGlowColor: '#38bdf8', textGlowRadius: 14 },
        { id: 'cad_quote', type: 'text', x: 50, y: 52, rotation: 0, zIndex: 4, text: '“There is a rhythm in the cosmos that answers the brave heart. Go boldly into the chapters unwritten, where courage meets destiny.”', fontFamily: 'font-serif', fontSize: 14, color: '#e0f2fe', align: 'center', italic: true },
        { id: 'cad_body', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 5, text: 'Wishing you boundless luck, shining triumphs, and golden breakthroughs on your extraordinary new journey.', fontFamily: 'font-sans', fontSize: 12, color: '#bae6fd', align: 'center' }
      ]
    }
  },
  {
    id: 'nordic_sage_sanctuary_healing',
    title: 'Misty Pine Sanctuary & Restorative Healing',
    occasion: 'getwell',
    tag: 'Restorative Calm',
    keywords: ['get well', 'healing', 'comfort', 'peace', 'botanical', 'eucalyptus', 'calm', 'rest', 'gentle', 'wellness', 'recovery', 'nature'],
    description: 'Tranquil misty forest path in Scandinavian emerald tones, gilded eucalyptus, inspiring words of rest, and gentle healing wishes',
    design: {
      occasion: 'getwell',
      backgroundColor: '#052e16',
      backgroundImage: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85',
      backgroundImageOpacity: 82,
      borderStyle: 'solid',
      borderColor: '#86efac',
      borderWidth: 1,
      borderRadius: 16,
      borderMargin: 12,
      aspectRatio: 'portrait',
      musicTrack: 'getwell',
      musicInstrument: 'celeste',
      coverTitle: 'PEACE, GENTLE REST & HEALING',
      coverSubtitle: 'Sending quiet restorative warmth your way',
      coverColor: '#052e16',
      coverEmoji: '🌿',
      elements: [
        { id: 'nsh_kicker', type: 'text', x: 50, y: 25, rotation: 0, zIndex: 2, text: 'A SACRED SANCTUARY FOR RECOVERY', fontFamily: 'font-cinzel', fontSize: 10, color: '#bbf7d0', align: 'center', bold: true },
        { id: 'nsh_title', type: 'text', x: 50, y: 38, rotation: 0, zIndex: 3, text: 'Wishing You Deep Healing', fontFamily: 'font-vibes', fontSize: 38, color: '#ffffff', align: 'center', bold: true, textGlowColor: '#22c55e', textGlowRadius: 12 },
        { id: 'nsh_quote', type: 'text', x: 50, y: 54, rotation: 0, zIndex: 4, text: '“In the quiet sanctuary of rest, the body listens, the spirit mends, and every tomorrow brings renewed vitality and light.”', fontFamily: 'font-serif', fontSize: 14, color: '#dcfce7', align: 'center', italic: true },
        { id: 'nsh_body', type: 'text', x: 50, y: 74, rotation: 0, zIndex: 5, text: 'Take all the quiet, unhurried time you need to recharge and heal. You are held closely in our thoughts, prayers, and warmest wishes.', fontFamily: 'font-sans', fontSize: 12, color: '#f0fdf4', align: 'center' }
      ]
    }
  },
  {
    id: 'imperial_laurel_triumphant_gold',
    title: 'Midnight Sparklers & Triumphant Honors',
    occasion: 'congratulations',
    tag: 'Grand Triumph',
    keywords: ['congratulations', 'triumph', 'milestone', 'champion', 'success', 'trophy', 'honor', 'winner', 'achievement', 'pride', 'victory'],
    description: 'Golden celebratory sparklers ambiance with champion trophy, quotation on greatness, and magnificent standing ovation',
    design: {
      occasion: 'congratulations',
      backgroundColor: '#0c0a09',
      backgroundImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=85',
      backgroundImageOpacity: 82,
      borderStyle: 'double',
      borderColor: '#eab308',
      borderWidth: 3,
      borderRadius: 12,
      borderMargin: 14,
      aspectRatio: 'portrait',
      musicTrack: 'congratulations',
      musicInstrument: 'chime',
      coverTitle: 'HONORING YOUR GREAT VICTORY',
      coverSubtitle: 'A triumph worthy of celebratory fanfare',
      coverColor: '#17120a',
      coverEmoji: '🏆',
      elements: [
        { id: 'ilt_kicker', type: 'text', x: 50, y: 25, rotation: 0, zIndex: 2, text: 'EXCELLENCE • COURAGE • TRIUMPH', fontFamily: 'font-cinzel', fontSize: 10, color: '#fbbf24', align: 'center', bold: true },
        { id: 'ilt_title', type: 'text', x: 50, y: 37, rotation: 0, zIndex: 3, text: 'A Magnificent Victory!', fontFamily: 'font-vibes', fontSize: 40, color: '#ffffff', align: 'center', bold: true, textGlowColor: '#f59e0b', textGlowRadius: 14 },
        { id: 'ilt_quote', type: 'text', x: 50, y: 53, rotation: 0, zIndex: 4, text: '“Great achievements are not born from chance, but carved by courage, late nights, and the relentless devotion of a passionate spirit.”', fontFamily: 'font-serif', fontSize: 14, color: '#fef3c7', align: 'center', italic: true },
        { id: 'ilt_body', type: 'text', x: 50, y: 73, rotation: 0, zIndex: 5, text: 'A standing ovation for your incredible milestone! May this proud summit be only the opening overture to a lifetime of extraordinary triumphs.', fontFamily: 'font-sans', fontSize: 12, color: '#fef9c3', align: 'center' }
      ]
    }
  },
  {
    id: 'golden_sunflower_cottagecore_warmth',
    title: 'Sunlit Wildflower Meadow & Pure Gratitude',
    occasion: 'thankyou',
    tag: 'Sunlit Gratitude',
    keywords: ['thank you', 'friendship', 'sunflower', 'sunshine', 'cheer', 'cottagecore', 'warmth', 'summer', 'joy', 'kindness', 'gratitude'],
    description: 'Golden hour wildflower meadow with botanical sunflower, dancing monarch butterfly, heartwarming quote, and sincere appreciation',
    design: {
      occasion: 'thankyou',
      backgroundColor: '#1c0d02',
      backgroundImage: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85',
      backgroundImageOpacity: 80,
      borderStyle: 'solid',
      borderColor: '#f59e0b',
      borderWidth: 1,
      borderRadius: 16,
      borderMargin: 12,
      aspectRatio: 'portrait',
      musicTrack: 'thankyou',
      musicInstrument: 'flute',
      coverTitle: 'WITH SINCERE & WARM THANKS',
      coverSubtitle: 'You bring genuine light to every room',
      coverColor: '#451a03',
      coverEmoji: '🌻',
      elements: [
        { id: 'gsw_kicker', type: 'text', x: 50, y: 24, rotation: 0, zIndex: 2, text: 'KINDNESS • SUNSHINE • APPRECIATION', fontFamily: 'font-cinzel', fontSize: 10, color: '#fef08a', align: 'center', bold: true },
        { id: 'gsw_title', type: 'text', x: 50, y: 36, rotation: 0, zIndex: 3, text: 'You Bring Sunshine to the World', fontFamily: 'font-vibes', fontSize: 38, color: '#ffffff', align: 'center', bold: true, textGlowColor: '#f59e0b', textGlowRadius: 14 },
        { id: 'gsw_quote', type: 'text', x: 50, y: 53, rotation: 0, zIndex: 4, text: '“Gratitude is the memory of the heart. When words cannot measure the depth of kindness received, warmth and love fill the silence.”', fontFamily: 'font-serif', fontSize: 14, color: '#ffedd5', align: 'center', italic: true },
        { id: 'gsw_body', type: 'text', x: 50, y: 73, rotation: 0, zIndex: 5, text: 'Thank you from the bottom of my heart for your generous support, thoughtful care, and beautiful spirit. Having someone like you is an absolute treasure.', fontFamily: 'font-sans', fontSize: 12, color: '#fef3c7', align: 'center' }
      ]
    }
  },
  {
    id: 'provencal_lavender_afternoon_tea',
    title: 'Blush Tea Rose Garden & Endless Love',
    occasion: 'mothersday',
    tag: 'Mother’s Grace',
    keywords: ['mother', 'mothers day', 'love', 'lavender', 'rose', 'gentle', 'afternoon tea', 'provence', 'blossoms', 'grateful', 'mom', 'family'],
    description: 'Dreamy French rose garden in soft morning light with blush English rose, tender tribute quote, and deeply loving gratitude for Mom',
    design: {
      occasion: 'mothersday',
      backgroundColor: '#1a0515',
      backgroundImage: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=85',
      backgroundImageOpacity: 80,
      borderStyle: 'solid',
      borderColor: '#f472b6',
      borderWidth: 1,
      borderRadius: 16,
      borderMargin: 12,
      aspectRatio: 'portrait',
      musicTrack: 'anniversary',
      musicInstrument: 'violin',
      coverTitle: 'TO THE SWEETEST MOTHER IN THE WORLD',
      coverSubtitle: 'With all my endless devotion & gratitude',
      coverColor: '#4a044e',
      coverEmoji: '🌸',
      elements: [
        { id: 'pla_kicker', type: 'text', x: 50, y: 24, rotation: 0, zIndex: 1, text: 'HONORING A LIFETIME OF UNCONDITIONAL DEVOTION', fontFamily: 'font-cinzel', fontSize: 9, color: '#fbcfe8', align: 'center', bold: true },
        { id: 'pla_title', type: 'text', x: 50, y: 38, rotation: 0, zIndex: 2, text: 'Dearest Mom, With All My Heart', fontFamily: 'font-vibes', fontSize: 38, color: '#ffffff', align: 'center', bold: true, textGlowColor: '#e11d48', textGlowRadius: 14 },
        { id: 'pla_quote', type: 'text', x: 50, y: 54, rotation: 0, zIndex: 3, text: '“A mother’s love is the quiet harbor in every storm, the steady lamp in every dark room, and the softest, safest place in the whole world.”', fontFamily: 'font-serif', fontSize: 14, color: '#ffe4e6', align: 'center', italic: true },
        { id: 'pla_body', type: 'text', x: 50, y: 74, rotation: 0, zIndex: 4, text: 'Thank you for every silent sacrifice, every warm embrace, and every piece of wisdom you shared. You are my greatest inspiration and our purest blessing.', fontFamily: 'font-sans', fontSize: 12, color: '#fff1f2', align: 'center' }
      ]
    }
  },
  {
    id: 'coastal_sunset_diamond_vows',
    title: 'Golden Sunset Horizon & Eternal Vows',
    occasion: 'wedding',
    tag: 'Eternal Horizon',
    keywords: ['wedding', 'marriage', 'sunset', 'ocean', 'vows', 'romance', 'forever', 'celebration', 'rings', 'couple', 'love', 'anniversary'],
    description: 'Breathtaking coastal ocean sunset with interlocking gold diamond rings, poetic marriage vows quote, and lifetime wedding blessings',
    design: {
      occasion: 'wedding',
      backgroundColor: '#1c0d12',
      backgroundImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85',
      backgroundImageOpacity: 82,
      borderStyle: 'solid',
      borderColor: '#fb7185',
      borderWidth: 1,
      borderRadius: 16,
      borderMargin: 12,
      aspectRatio: 'portrait',
      musicTrack: 'wedding',
      musicInstrument: 'celeste',
      coverTitle: 'TWO LIVES, ONE SACRED VOW',
      coverSubtitle: 'May your journey together be magical',
      coverColor: '#3b0717',
      coverEmoji: '💍',
      elements: [
        { id: 'csd_kicker', type: 'text', x: 50, y: 25, rotation: 0, zIndex: 2, text: 'TWO HEARTS • ONE BOUNDLESS HORIZON', fontFamily: 'font-cinzel', fontSize: 10, color: '#fef08a', align: 'center', bold: true },
        { id: 'csd_title', type: 'text', x: 50, y: 37, rotation: 0, zIndex: 3, text: 'A Lifetime of Endless Love', fontFamily: 'font-vibes', fontSize: 40, color: '#ffffff', align: 'center', bold: true, textGlowColor: '#f43f5e', textGlowRadius: 14 },
        { id: 'csd_quote', type: 'text', x: 50, y: 54, rotation: 0, zIndex: 4, text: '“True love is not just looking at one another, but looking outward together in the same direction, across every tide, sunset, and season.”', fontFamily: 'font-serif', fontSize: 14, color: '#fff1f2', align: 'center', italic: true },
        { id: 'csd_body', type: 'text', x: 50, y: 73, rotation: 0, zIndex: 5, text: 'May your marriage be anchored in deep friendship, filled with laughter, and crowned with tender devotion. Congratulations on your magnificent wedding day!', fontFamily: 'font-sans', fontSize: 12, color: '#ffedd5', align: 'center' }
      ]
    }
  },
  {
    id: 'oxford_navy_graduation_distinction',
    title: 'University Quad & Valedictorian Honors',
    occasion: 'graduation',
    tag: 'Scholastic Commencement',
    keywords: ['graduation', 'diploma', 'degree', 'honors', 'oxford', 'navy', 'achievement', 'academic', 'valedictorian', 'success', 'commencement'],
    description: 'Sunlit university commencement quad with mortarboard cap, inspiring quote on wisdom, and distinguished graduation honors',
    design: {
      occasion: 'graduation',
      backgroundColor: '#060d1f',
      backgroundImage: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=85',
      backgroundImageOpacity: 82,
      borderStyle: 'double',
      borderColor: '#ca8a04',
      borderWidth: 3,
      borderRadius: 12,
      borderMargin: 14,
      aspectRatio: 'portrait',
      musicTrack: 'graduation',
      musicInstrument: 'chime',
      coverTitle: 'COMMENCEMENT HONORS & TRIUMPH',
      coverSubtitle: 'Celebrating your brilliant milestone',
      coverColor: '#0c1527',
      coverEmoji: '🎓',
      elements: [
        { id: 'ong_kicker', type: 'text', x: 50, y: 25, rotation: 0, zIndex: 2, text: 'ACADEMIC COMMENCEMENT & HIGHEST HONORS', fontFamily: 'font-cinzel', fontSize: 10, color: '#fef08a', align: 'center', bold: true },
        { id: 'ong_title', type: 'text', x: 50, y: 37, rotation: 0, zIndex: 3, text: 'The World Awaits Your Brilliance', fontFamily: 'font-vibes', fontSize: 38, color: '#ffffff', align: 'center', bold: true, textGlowColor: '#60a5fa', textGlowRadius: 14 },
        { id: 'ong_quote', type: 'text', x: 50, y: 53, rotation: 0, zIndex: 4, text: '“Education is not the filling of a vessel, but the kindling of a flame. Go boldly into the world and ignite new wonders of discovery.”', fontFamily: 'font-serif', fontSize: 14, color: '#e0f2fe', align: 'center', italic: true },
        { id: 'ong_body', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 5, text: 'Your intellectual curiosity, relentless perseverance, and fearless ambition have carried you to this proud pinnacle. Step proudly into your magnificent future!', fontFamily: 'font-sans', fontSize: 12, color: '#dbeafe', align: 'center' }
      ]
    }
  },
  {
    id: 'eternal_solace_peaceful_grace',
    title: 'Misty Lake Solace & White Peace Dove',
    occasion: 'sympathy',
    tag: 'Comfort & Remembrance',
    keywords: ['sympathy', 'condolence', 'peace', 'remembrance', 'in loving memory', 'solace', 'grace', 'comfort', 'quiet'],
    description: 'Serene mountain lake mist at sunrise with graceful flying white dove, quote of eternal memory, and heartfelt sympathy',
    design: {
      occasion: 'sympathy',
      backgroundColor: '#0c1410',
      backgroundImage: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=85',
      backgroundImageOpacity: 82,
      borderStyle: 'solid',
      borderColor: '#6ee7b7',
      borderWidth: 1,
      borderRadius: 16,
      borderMargin: 12,
      aspectRatio: 'portrait',
      musicTrack: 'peaceful',
      musicInstrument: 'celeste',
      coverTitle: 'HOLDING YOU IN GENTLE THOUGHTS',
      coverSubtitle: 'With heartfelt sympathy & quiet grace',
      coverColor: '#1e2922',
      coverEmoji: '🕊️',
      elements: [
        { id: 'esp_kicker', type: 'text', x: 50, y: 25, rotation: 0, zIndex: 2, text: 'IN LOVING REMEMBRANCE & GENTLE COMFORT', fontFamily: 'font-cinzel', fontSize: 9, color: '#d1fae5', align: 'center', bold: true },
        { id: 'esp_title', type: 'text', x: 50, y: 38, rotation: 0, zIndex: 3, text: 'Holding You in Gentle Peace', fontFamily: 'font-vibes', fontSize: 38, color: '#ffffff', align: 'center', bold: true, textGlowColor: '#34d399', textGlowRadius: 14 },
        { id: 'esp_quote', type: 'text', x: 50, y: 55, rotation: 0, zIndex: 4, text: '“Those we love do not go away; they walk beside us every day—unseen, unheard, but always near, still loved, still missed, and very dear.”', fontFamily: 'font-serif', fontSize: 14, color: '#ecfdf5', align: 'center', italic: true },
        { id: 'esp_body', type: 'text', x: 50, y: 75, rotation: 0, zIndex: 5, text: 'May the tender memories of your beloved bring quiet solace and soft strength to your spirit in the days ahead. Walking beside you in heartfelt thoughts.', fontFamily: 'font-sans', fontSize: 12, color: '#f0fdf4', align: 'center' }
      ]
    }
  },
  {
    id: 'retro_arcade_pixel_birthday',
    title: 'Midnight Sparkler Toast & Birthday Joy',
    occasion: 'birthday',
    tag: 'Golden Glamour Birthday',
    keywords: ['birthday', 'celebration', 'champagne', 'party', 'cake', 'sparklers', 'joy', 'milestone', 'cheers'],
    description: 'Glittering midnight champagne sparklers with artisan tiered cake, inspiring life quote, and radiant birthday blessings',
    design: {
      occasion: 'birthday',
      backgroundColor: '#09090b',
      backgroundImage: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=85',
      backgroundImageOpacity: 82,
      borderStyle: 'solid',
      borderColor: '#fbbf24',
      borderWidth: 1,
      borderRadius: 16,
      borderMargin: 12,
      aspectRatio: 'portrait',
      musicTrack: 'birthday',
      musicInstrument: 'flute',
      coverTitle: 'A CELEBRATION OF YOUR BRILLIANT LIFE',
      coverSubtitle: 'Raising a golden glass in your honor',
      coverColor: '#181102',
      coverEmoji: '🎂',
      elements: [
        { id: 'rab_kicker', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 3, text: 'A MAGNIFICENT CELEBRATION OF LIFE', fontFamily: 'font-cinzel', fontSize: 10, color: '#fef08a', align: 'center', bold: true },
        { id: 'rab_title', type: 'text', x: 50, y: 38, rotation: 0, zIndex: 4, text: 'Cheers to Your Best Year Yet!', fontFamily: 'font-vibes', fontSize: 40, color: '#ffffff', align: 'center', bold: true, textGlowColor: '#f59e0b', textGlowRadius: 14 },
        { id: 'rab_quote', type: 'text', x: 50, y: 54, rotation: 0, zIndex: 5, text: '“Count your life by smiles, not tears. Count your age by friends, not years. May every wish you make today return to you as boundless happiness.”', fontFamily: 'font-serif', fontSize: 14, color: '#fef3c7', align: 'center', italic: true },
        { id: 'rab_body', type: 'text', x: 50, y: 74, rotation: 0, zIndex: 6, text: 'Raising a golden glass to celebrate the remarkable person you are! Wishing you a year overflowing with vibrant health, deep laughter, and triumphant joy.', fontFamily: 'font-sans', fontSize: 12, color: '#fef9c3', align: 'center' }
      ]
    }
  },
  {
    id: 'luxury_velvet_rose_anniversary',
    title: 'Imperial Velvet Rose & Golden Vows',
    occasion: 'anniversary',
    tag: 'Velvet Romance',
    keywords: ['anniversary', 'wedding', 'love', 'velvet', 'rose', 'luxury', 'romance', 'forever', 'celebration'],
    description: 'Deep royal velvet stationery with botanical English tea rose, diamond rings, and eternal romantic vows',
    design: {
      occasion: 'anniversary',
      backgroundColor: '#1a050b',
      backgroundImage: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=85',
      backgroundImageOpacity: 80,
      borderStyle: 'solid',
      borderColor: '#be123c',
      borderWidth: 1,
      borderRadius: 16,
      borderMargin: 12,
      aspectRatio: 'portrait',
      musicTrack: 'wedding',
      musicInstrument: 'violin',
      coverTitle: 'A LIFETIME OF ENDLESS DEVOTION',
      coverSubtitle: 'To my love, my anchor, and my heart',
      coverColor: '#270a11',
      coverEmoji: '🌹',
      elements: [
        { id: 'lvr_kicker', type: 'text', x: 50, y: 24, rotation: 0, zIndex: 1, text: 'SACRED PROMISE & ETERNAL DEVOTION', fontFamily: 'font-cinzel', fontSize: 10, color: '#fbcfe8', align: 'center', bold: true },
        { id: 'lvr_title', type: 'text', x: 50, y: 38, rotation: 0, zIndex: 2, text: 'Forever & Always My Love', fontFamily: 'font-vibes', fontSize: 40, color: '#ffffff', align: 'center', bold: true, textGlowColor: '#e11d48', textGlowRadius: 14 },
        { id: 'lvr_quote', type: 'text', x: 50, y: 54, rotation: 0, zIndex: 3, text: '“Whatever our souls are made of, yours and mine are the same. With you, every single year is a deeper love and a brighter grace.”', fontFamily: 'font-serif', fontSize: 14, color: '#ffe4e6', align: 'center', italic: true },
        { id: 'lvr_body', type: 'text', x: 50, y: 74, rotation: 0, zIndex: 4, text: 'Happy Anniversary! Every heartbeat whispers your name. Thank you for walking through this beautiful lifetime beside me with endless patience, laughter, and true love.', fontFamily: 'font-sans', fontSize: 12, color: '#fecdd3', align: 'center' }
      ]
    }
  },
  {
    id: 'golden_jubilee_champagne_celebration',
    title: 'Midnight Sparkler & Golden Jubilee Birthday',
    occasion: 'birthday',
    tag: 'Grand Jubilee',
    keywords: ['birthday', 'celebration', 'champagne', 'milestone', 'jubilee', 'golden', 'party', 'cake'],
    description: 'Opulent midnight black and gilded celebration stationery with artisan cake, champagne flutes, and milestone honors',
    design: {
      occasion: 'birthday',
      backgroundColor: '#0a0a0d',
      backgroundImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85',
      backgroundImageOpacity: 80,
      borderStyle: 'double',
      borderColor: '#f59e0b',
      borderWidth: 3,
      borderRadius: 12,
      borderMargin: 14,
      aspectRatio: 'portrait',
      musicTrack: 'birthday',
      musicInstrument: 'flute',
      coverTitle: 'A GRAND MILESTONE CELEBRATION',
      coverSubtitle: 'Raising our finest vintage in your honor',
      coverColor: '#17120a',
      coverEmoji: '🥂',
      elements: [
        { id: 'gjc_kicker', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 3, text: 'A MAGNIFICENT CELEBRATION OF LIFE', fontFamily: 'font-cinzel', fontSize: 10, color: '#fbbf24', align: 'center', bold: true },
        { id: 'gjc_title', type: 'text', x: 50, y: 38, rotation: 0, zIndex: 4, text: 'Happy Birthday, Joy & Triumphs!', fontFamily: 'font-vibes', fontSize: 40, color: '#ffffff', align: 'center', bold: true, textGlowColor: '#f59e0b', textGlowRadius: 14 },
        { id: 'gjc_quote', type: 'text', x: 50, y: 54, rotation: 0, zIndex: 5, text: '“The secret of genius is to carry the spirit of youth into old age, and to meet each rising sun with laughter, curiosity, and champagne.”', fontFamily: 'font-serif', fontSize: 14, color: '#fef3c7', align: 'center', italic: true },
        { id: 'gjc_body', type: 'text', x: 50, y: 74, rotation: 0, zIndex: 6, text: 'Raising our crystal flutes to your remarkable journey, generous heart, and sparkling spirit! May your year ahead be crowned with boundless happiness and health.', fontFamily: 'font-sans', fontSize: 12, color: '#fef9c3', align: 'center' }
      ]
    }
  },
  {
    id: 'botanical_solace_sakura_gratitude',
    title: 'Spring Cherry Blossom & Pure Gratitude',
    occasion: 'thankyou',
    tag: 'Sakura Bloom',
    keywords: ['thank you', 'gratitude', 'sakura', 'blossoms', 'peace', 'gentle', 'spring', 'botanical'],
    description: 'Serene Japanese-inspired square stationery with fresh cherry blossom boughs, golden laurel, and sincere thank-you sentiments',
    design: {
      occasion: 'thankyou',
      backgroundColor: '#1f0c18',
      backgroundImage: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=1200&q=85',
      backgroundImageOpacity: 80,
      borderStyle: 'solid',
      borderColor: '#f472b6',
      borderWidth: 1,
      borderRadius: 16,
      borderMargin: 12,
      aspectRatio: 'portrait',
      musicTrack: 'thankyou',
      musicInstrument: 'celeste',
      coverTitle: 'WITH PROFOUND GRATITUDE & WARMTH',
      coverSubtitle: 'Like blossoms that brighten the morning',
      coverColor: '#2a0a20',
      coverEmoji: '🌸',
      elements: [
        { id: 'bss_kicker', type: 'text', x: 50, y: 24, rotation: 0, zIndex: 2, text: 'GRACE • KINDNESS • APPRECIATION', fontFamily: 'font-cinzel', fontSize: 10, color: '#fbcfe8', align: 'center', bold: true },
        { id: 'bss_title', type: 'text', x: 50, y: 38, rotation: 0, zIndex: 3, text: 'Thank You for Your Gentle Light', fontFamily: 'font-vibes', fontSize: 38, color: '#ffffff', align: 'center', bold: true, textGlowColor: '#e11d48', textGlowRadius: 14 },
        { id: 'bss_quote', type: 'text', x: 50, y: 54, rotation: 0, zIndex: 4, text: '“Kindness is like spring sakura blooming in silence; its fragrance lingers long after the breeze has passed, warming every heart it touches.”', fontFamily: 'font-serif', fontSize: 14, color: '#fce7f3', align: 'center', italic: true },
        { id: 'bss_body', type: 'text', x: 50, y: 74, rotation: 0, zIndex: 5, text: 'Your heartfelt generosity and gentle encouragement made all the difference in the world. Thank you for being such a wonderful, uplifting soul in my life.', fontFamily: 'font-sans', fontSize: 12, color: '#fdf2f8', align: 'center' }
      ]
    }
  },
  {
    id: 'vintage_press_champagne_milestone',
    title: 'Champagne Noir & Golden Milestone',
    occasion: 'birthday',
    tag: 'Letterpress Milestone',
    keywords: ['birthday', 'champagne', 'confetti', 'milestone', 'celebration', 'gold', 'elegant birthday', 'letterpress'],
    description: 'Sophisticated midnight obsidian canvas with celebratory toast typography and milestone blessings',
    design: {
      occasion: 'birthday',
      backgroundColor: '#18181b',
      backgroundImage: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=85',
      backgroundImageOpacity: 82,
      borderStyle: 'double',
      borderColor: '#fbbf24',
      borderWidth: 3,
      borderRadius: 12,
      borderMargin: 14,
      aspectRatio: 'portrait',
      musicTrack: 'birthday',
      musicInstrument: 'flute',
      coverTitle: 'AN EXTRAORDINARY MILESTONE',
      coverSubtitle: 'Raising a crystal glass in your honor',
      coverColor: '#18181b',
      coverEmoji: '🥂',
      elements: [
        { id: 'vpm1', type: 'text', x: 50, y: 25, rotation: 0, zIndex: 2, text: 'LANDMARK MILESTONE CELEBRATION', fontFamily: 'font-cinzel', fontSize: 11, color: '#fbbf24', align: 'center', bold: true },
        { id: 'vpm3', type: 'text', x: 50, y: 38, rotation: 0, zIndex: 3, text: 'Happy Birthday', fontFamily: 'font-serif', fontSize: 38, color: '#ffffff', align: 'center', bold: true, italic: true },
        { id: 'vpm4', type: 'text', x: 50, y: 48, rotation: 0, zIndex: 4, text: '── ✦ ──', fontFamily: 'font-cinzel', fontSize: 14, color: '#f59e0b', align: 'center' },
        { id: 'vpm5', type: 'text', x: 50, y: 64, rotation: 0, zIndex: 5, text: 'Raising a crystal glass to your remarkable journey, the wisdom you radiate, and the extraordinary adventures waiting on your horizon.', fontFamily: 'font-cormorant', fontSize: 15, color: '#fef3c7', align: 'center' },
        { id: 'vpm6', type: 'text', x: 50, y: 80, rotation: 0, zIndex: 6, text: 'Cheers to Life, Laughter & Great Triumph', fontFamily: 'font-serif', fontSize: 11, color: '#f59e0b', align: 'center' }
      ]
    }
  },
  {
    id: 'sakura_washi_springtime_gratitude',
    title: 'Blush Silk & Sakura Petals Gratitude',
    occasion: 'thankyou',
    tag: 'Quiet Sakura',
    keywords: ['thank you', 'sakura', 'cherry blossom', 'gratitude', 'spring', 'washi paper', 'serene', 'botanical'],
    description: 'Delicate blush rose silk washi paper with flowing script and heartfelt thank-you sentiments',
    design: {
      occasion: 'thankyou',
      backgroundColor: '#fff1f2',
      backgroundImage: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=1200&q=85',
      backgroundImageOpacity: 85,
      borderStyle: 'solid',
      borderColor: '#f472b6',
      borderWidth: 1,
      borderRadius: 16,
      borderMargin: 12,
      aspectRatio: 'portrait',
      musicTrack: 'thankyou',
      musicInstrument: 'celeste',
      coverTitle: 'WITH SINCERE APPRECIATION',
      coverSubtitle: 'Your kindness is a breath of spring',
      coverColor: '#3d0a1d',
      coverEmoji: '🌸',
      elements: [
        { id: 'swg2', type: 'text', x: 50, y: 25, rotation: 0, zIndex: 2, text: 'QUIET REFLECTION & SINCERE THANKS', fontFamily: 'font-cinzel', fontSize: 11, color: '#9f1239', align: 'center', bold: true },
        { id: 'swg3', type: 'text', x: 50, y: 38, rotation: 0, zIndex: 3, text: 'Thank You So Much', fontFamily: 'font-vibes', fontSize: 40, color: '#881337', align: 'center', bold: true },
        { id: 'swg4', type: 'text', x: 50, y: 48, rotation: 0, zIndex: 4, text: '── ✦ ──', fontFamily: 'font-cinzel', fontSize: 14, color: '#be123c', align: 'center' },
        { id: 'swg5', type: 'text', x: 50, y: 64, rotation: 0, zIndex: 5, text: 'Your unexpected kindness touched my heart like gentle morning sunshine. Thank you for your unfailing generosity, steadfast warmth, and gracious spirit.', fontFamily: 'font-cormorant', fontSize: 15, color: '#4c0519', align: 'center', italic: true },
        { id: 'swg6', type: 'text', x: 50, y: 80, rotation: 0, zIndex: 6, text: 'With Deepest Appreciation & Gratitude', fontFamily: 'font-serif', fontSize: 11, color: '#9f1239', align: 'center' }
      ]
    }
  },
  {
    id: 'autumn_amber_harvest_thanksgiving',
    title: 'Warm Amber Harvest & Thanksgiving',
    occasion: 'thankyou',
    tag: 'Harvest Table',
    keywords: ['thanksgiving', 'harvest', 'autumn', 'gratitude', 'fall leaves', 'family gathering', 'warmth'],
    description: 'Cozy autumn terracotta stationery with golden typography, autumn foliage, and family gratitude sentiments',
    design: {
      occasion: 'thankyou',
      backgroundColor: '#451a03',
      backgroundImage: 'https://images.unsplash.com/photo-1507371341162-763b5e419408?auto=format&fit=crop&w=1200&q=85',
      backgroundImageOpacity: 82,
      borderStyle: 'solid',
      borderColor: '#f59e0b',
      borderWidth: 1,
      borderRadius: 16,
      borderMargin: 12,
      aspectRatio: 'portrait',
      musicTrack: 'acoustic',
      musicInstrument: 'flute',
      coverTitle: 'HARVEST BLESSINGS & GRATITUDE',
      coverSubtitle: 'Gathering around warmth, family & grace',
      coverColor: '#361502',
      coverEmoji: '🍁',
      elements: [
        { id: 'aah1', type: 'text', x: 50, y: 22, rotation: 0, zIndex: 2, text: 'HARVEST TABLE • SEASON OF GRATITUDE', fontFamily: 'font-cinzel', fontSize: 11, color: '#fef08a', align: 'center', bold: true },
        { id: 'aah3', type: 'text', x: 50, y: 36, rotation: 0, zIndex: 3, text: 'Happy Thanksgiving', fontFamily: 'font-dancing', fontSize: 36, color: '#fef08a', align: 'center', bold: true },
        { id: 'aah4', type: 'text', x: 50, y: 46, rotation: 0, zIndex: 4, text: '── ✦ ──', fontFamily: 'font-cinzel', fontSize: 14, color: '#fbbf24', align: 'center' },
        { id: 'aah5', type: 'text', x: 50, y: 62, rotation: 0, zIndex: 5, text: 'Wishing you a harvest of boundless blessings, warm food around a crowded table, and sweet memories with those who bring peace and laughter to your life.', fontFamily: 'font-sans', fontSize: 14, color: '#ffedd5', align: 'center' },
        { id: 'aah6', type: 'text', x: 50, y: 78, rotation: 0, zIndex: 6, text: 'Grateful for Family, Friendship & Grace', fontFamily: 'font-serif', fontSize: 11, color: '#fed7aa', align: 'center' }
      ]
    }
  },
  {
    id: 'celestial_starlight_graduation_achievement',
    title: 'Midnight Nebula & Starlight Achievement',
    occasion: 'graduation',
    tag: 'Celestial Milestone',
    keywords: ['graduation', 'achievement', 'success', 'celestial', 'starlight', 'future', 'inspiration'],
    description: 'Deep midnight indigo starlight stationery with inspirational milestone blessing and stellar typography',
    design: {
      occasion: 'graduation',
      backgroundColor: '#090d16',
      backgroundImage: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1200&q=85',
      backgroundImageOpacity: 82,
      borderStyle: 'double',
      borderColor: '#818cf8',
      borderWidth: 2,
      borderRadius: 14,
      borderMargin: 12,
      aspectRatio: 'portrait',
      musicTrack: 'graduation',
      musicInstrument: 'ambient',
      coverTitle: 'THE SUMMIT OF ACHIEVEMENT',
      coverSubtitle: 'May your future shine like the stars',
      coverColor: '#090d16',
      coverEmoji: '✨',
      elements: [
        { id: 'csg1', type: 'text', x: 50, y: 25, rotation: 0, zIndex: 2, text: 'ACADEMIC EXCELLENCE & HONORS', fontFamily: 'font-cinzel', fontSize: 11, color: '#c7d2fe', align: 'center', bold: true },
        { id: 'csg3', type: 'text', x: 50, y: 38, rotation: 0, zIndex: 3, text: 'The Future Awaits', fontFamily: 'font-vibes', fontSize: 40, color: '#ffffff', align: 'center', bold: true },
        { id: 'csg4', type: 'text', x: 50, y: 48, rotation: 0, zIndex: 4, text: '── ✦ ──', fontFamily: 'font-cinzel', fontSize: 14, color: '#818cf8', align: 'center' },
        { id: 'csg5', type: 'text', x: 50, y: 64, rotation: 0, zIndex: 5, text: 'Congratulations on reaching this summit. Your perseverance, intellectual courage, and relentless dedication have made this victory truly magnificent.', fontFamily: 'font-sans', fontSize: 14, color: '#e2e8f0', align: 'center' },
        { id: 'csg6', type: 'text', x: 50, y: 80, rotation: 0, zIndex: 6, text: 'Go Forth with Courage, Curiosity & Grace', fontFamily: 'font-serif', fontSize: 11, color: '#a5b4fc', align: 'center' }
      ]
    }
  },
  {
    id: 'gentle_solace_peaceful_sympathy',
    title: 'Quiet Solace & Peaceful Remembrance',
    occasion: 'sympathy',
    tag: 'Quiet Solace',
    keywords: ['sympathy', 'condolence', 'grief', 'solace', 'comfort', 'peace', 'remembrance', 'thinking of you'],
    description: 'Serene warm stone textured stationery with dignified typography and comforting condolence message',
    design: {
      occasion: 'sympathy',
      backgroundColor: '#f5f5f4',
      backgroundImage: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=85',
      backgroundImageOpacity: 82,
      borderStyle: 'solid',
      borderColor: '#86efac',
      borderWidth: 1,
      borderRadius: 16,
      borderMargin: 12,
      aspectRatio: 'portrait',
      musicTrack: 'getwell',
      musicInstrument: 'celeste',
      coverTitle: 'PEACE, SOLACE & REMEMBRANCE',
      coverSubtitle: 'Holding you gently in our warmest thoughts',
      coverColor: '#1c241c',
      coverEmoji: '🕊️',
      elements: [
        { id: 'gsp1', type: 'text', x: 50, y: 24, rotation: 0, zIndex: 2, text: 'GENTLE COMFORT & SOLACE', fontFamily: 'font-cinzel', fontSize: 11, color: '#3f6212', align: 'center', bold: true },
        { id: 'gsp3', type: 'text', x: 50, y: 38, rotation: 0, zIndex: 3, text: 'With Deepest Sympathy', fontFamily: 'font-serif', fontSize: 34, color: '#14532d', align: 'center', italic: true },
        { id: 'gsp4', type: 'text', x: 50, y: 48, rotation: 0, zIndex: 4, text: '── ✦ ──', fontFamily: 'font-cinzel', fontSize: 14, color: '#4d7c0f', align: 'center' },
        { id: 'gsp5', type: 'text', x: 50, y: 64, rotation: 0, zIndex: 5, text: 'May the tender memories of your beloved bring quiet solace and gentle strength to your spirit during the days ahead. We walk beside you in thoughts.', fontFamily: 'font-cormorant', fontSize: 15, color: '#1e3a1e', align: 'center', italic: true },
        { id: 'gsp6', type: 'text', x: 50, y: 80, rotation: 0, zIndex: 6, text: 'In Loving Remembrance & Lifelong Care', fontFamily: 'font-serif', fontSize: 11, color: '#3f6212', align: 'center' }
      ]
    }
  },
  // ==========================================
  // HALLOWEEN SPECIAL EVENT TEMPLATES
  // ==========================================
  {
    id: 'halloween_spooky_haunted_eve',
    title: 'Spooky Haunted Halloween Eve',
    occasion: 'halloween',
    tag: 'Halloween Special',
    keywords: ['halloween', 'spooky', 'pumpkin', 'ghost', 'haunted', 'bats', 'trick or treat', 'october', 'autumn'],
    description: 'Eerie midnight skies with glowing carved pumpkins, spooky bats, and gothic Halloween typography',
    design: {
      occasion: 'halloween',
      backgroundColor: '#09090b',
      backgroundImage: 'https://images.unsplash.com/photo-1508361001413-7a9dca21d08a?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'portrait',
      musicTrack: 'halloween',
      elements: [
        { id: 'hlw1', type: 'text', x: 50, y: 22, rotation: 0, zIndex: 2, text: 'HAPPY HALLOWEEN', fontFamily: 'font-cinzel', fontSize: 34, color: '#f97316', align: 'center', bold: true, textGlowColor: '#ea580c', textGlowRadius: 16 },
        { id: 'hlw2', type: 'text', x: 50, y: 44, rotation: -2, zIndex: 3, text: 'Trick or Treat & Spooky Screams!', fontFamily: 'font-dancing', fontSize: 26, color: '#fef08a', align: 'center', bold: true },
        { id: 'hlw3', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 4, text: 'Wishing you a night full of witchy brews, sweet candy treats, and thrilling autumn chills!', fontFamily: 'font-sans', fontSize: 15, color: '#f4f4f5', align: 'center' }
      ]
    }
  },
  {
    id: 'halloween_cozy_pumpkin_patch',
    title: 'Autumn Pumpkin Patch & Sweet Boo',
    occasion: 'halloween',
    tag: 'Cozy Halloween',
    keywords: ['halloween', 'pumpkin patch', 'cute ghost', 'boo', 'candy', 'cozy autumn', 'fall', 'spooky'],
    description: 'Warm golden autumn harvest palette with cute ghosts, pumpkin spice aesthetic, and playful vibes',
    design: {
      occasion: 'halloween',
      backgroundColor: '#451a03',
      backgroundImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'portrait',
      musicTrack: 'halloween',
      elements: [
        { id: 'hlc1', type: 'text', x: 50, y: 22, rotation: 0, zIndex: 2, text: 'JUST CREEPIN’ IT REAL', fontFamily: 'font-caveat', fontSize: 40, color: '#fed7aa', align: 'center', bold: true },
        { id: 'hlc2', type: 'text', x: 50, y: 46, rotation: 0, zIndex: 3, text: 'HAVE A FA-BOO-LOUS HALLOWEEN', fontFamily: 'font-serif', fontSize: 22, color: '#fbbf24', align: 'center', bold: true },
        { id: 'hlc3', type: 'text', x: 50, y: 74, rotation: 0, zIndex: 4, text: 'May your cauldron bubble with happiness, sweet laughter, and mounds of chocolate candy!', fontFamily: 'font-sans', fontSize: 14, color: '#ffedd5', align: 'center' }
      ]
    }
  },
  {
    id: 'halloween_midnight_pumpkin_cat',
    title: 'Midnight Pumpkin & Shadow Cat',
    occasion: 'halloween',
    tag: 'Spooky & Cozy',
    keywords: ['halloween', 'black cat', 'pumpkin', 'jack-o-lantern', 'candle', 'autumn', 'spooky'],
    description: 'Flickering warm candle glow, carved jack-o\'-lantern, and charming black cat under starry midnight skies',
    design: {
      occasion: 'halloween',
      backgroundColor: '#1c0a02',
      backgroundImage: 'https://images.unsplash.com/photo-1508759073847-9ca702cec7d2?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'portrait',
      musicTrack: 'halloween',
      elements: [
        { id: 'hmp1', type: 'text', x: 50, y: 20, rotation: 0, zIndex: 2, text: 'HAPPY HALLOWEEN', fontFamily: 'font-cinzel', fontSize: 32, color: '#f97316', align: 'center', bold: true, textGlowColor: '#ea580c', textGlowRadius: 14 },
        { id: 'hmp2', type: 'text', x: 50, y: 44, rotation: -1, zIndex: 3, text: 'Wicked Whispers & Candlelight', fontFamily: 'font-dancing', fontSize: 24, color: '#fed7aa', align: 'center', bold: true },
        { id: 'hmp3', type: 'text', x: 50, y: 74, rotation: 0, zIndex: 4, text: 'May your night be blessed with cozy autumn magic, sweet treats, and feline curiosity!', fontFamily: 'font-sans', fontSize: 14, color: '#ffedd5', align: 'center' }
      ]
    }
  },
  {
    id: 'autumn_harvest_cozy_blessings',
    title: 'Warm Autumn Harvest & Thanksgiving Blessings',
    occasion: 'thankyou',
    tag: 'Thanksgiving & Autumn',
    keywords: ['thanksgiving', 'autumn', 'harvest', 'gratitude', 'blessings', 'pumpkin spice', 'leaves', 'thank you'],
    description: 'Golden autumnal leaves, rustic harvest textures, and warm grateful sentiments for loved ones',
    design: {
      occasion: 'thankyou',
      backgroundColor: '#2e1807',
      backgroundImage: 'https://images.unsplash.com/photo-1507371341162-763b5e419408?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'portrait',
      musicTrack: 'acoustic',
      elements: [
        { id: 'ath1', type: 'text', x: 50, y: 22, rotation: 0, zIndex: 2, text: 'Grateful & Blessed', fontFamily: 'font-serif', fontSize: 36, color: '#fef3c7', align: 'center', bold: true },
        { id: 'ath2', type: 'text', x: 50, y: 44, rotation: 0, zIndex: 3, text: 'Warm Autumn Harvest Wishes', fontFamily: 'font-dancing', fontSize: 26, color: '#fbbf24', align: 'center' },
        { id: 'ath3', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 4, text: 'Wishing you cozy evenings, laughter around the dinner table, and hearts full of gratitude this season.', fontFamily: 'font-sans', fontSize: 14, color: '#ffedd5', align: 'center' }
      ]
    }
  },
  {
    id: 'cozy_coffee_warm_healing',
    title: 'Steaming Coffee & Gentle Healing',
    occasion: 'getwell',
    tag: 'Cozy Rest & Get Well',
    keywords: ['get well', 'coffee', 'rest', 'healing', 'comfort', 'tea', 'warmth'],
    description: 'Warm steaming ceramic mug, soft bookish textures, and gentle comfort for quiet healing days',
    design: {
      occasion: 'getwell',
      backgroundColor: '#1f1610',
      backgroundImage: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'portrait',
      musicTrack: 'meditation',
      elements: [
        { id: 'ccw1', type: 'text', x: 50, y: 22, rotation: 0, zIndex: 2, text: 'REST & HEAL GENTLY', fontFamily: 'font-serif', fontSize: 32, color: '#fef3c7', align: 'center', bold: true },
        { id: 'ccw2', type: 'text', x: 50, y: 44, rotation: -1, zIndex: 3, text: 'Sending Warm Thoughts & Cozy Hugs', fontFamily: 'font-caveat', fontSize: 26, color: '#fdba74', align: 'center', bold: true },
        { id: 'ccw3', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 4, text: 'Take all the quiet time you need to rest and recover. You are held closely in my heart and thoughts.', fontFamily: 'font-sans', fontSize: 14, color: '#f5f5f4', align: 'center' }
      ]
    }
  },
  // ==========================================
  // FEATURED AESTHETIC & HUMAN-CRAFTED TEMPLATES
  // ==========================================
  {
    id: 'ghibli_sunset_meadow',
    title: 'Studio Ghibli Sunset Meadow',
    occasion: 'anniversary',
    tag: 'Ghibli Style • Romantic',
    keywords: ['ghibli', 'anime', 'sunset', 'dreamy', 'pastel', 'meadow', 'clouds', 'romantic', 'love', 'canva'],
    description: 'Dreamy Ghibli-inspired watercolor sunset meadow with soft glowing hand-script typography',
    design: {
      occasion: 'anniversary',
      backgroundColor: '#fdf2f8',
      backgroundImage: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'portrait',
      musicTrack: 'anniversary',
      elements: [
        { id: 'gfd1', type: 'text', x: 50, y: 22, rotation: 0, zIndex: 2, text: 'HAPPY ANNIVERSARY', fontFamily: 'font-dancing', fontSize: 36, color: '#ffffff', align: 'center', bold: true, textShadowColor: '#be123c', textShadowBlur: 8 },
        { id: 'gfd2', type: 'text', x: 50, y: 46, rotation: 0, zIndex: 3, text: 'You are my favorite dream come true', fontFamily: 'font-vibes', fontSize: 28, color: '#fef08a', align: 'center', textGlowColor: '#facc15', textGlowRadius: 10 },
        { id: 'gfd3', type: 'text', x: 50, y: 74, rotation: 0, zIndex: 4, text: 'Living life by your side feels like stepping straight into a magical Studio Ghibli fairytale. I love you endlessly!', fontFamily: 'font-sans', fontSize: 14, color: '#ffffff', align: 'center' }
      ]
    }
  },
  {
    id: 'canva_terracotta_editorial',
    title: 'Terracotta & Gold Editorial',
    occasion: 'anniversary',
    tag: 'Canva Editorial',
    keywords: ['canva', 'minimalist', 'editorial', 'terracotta', 'rose gold', 'modern', 'aesthetic', 'chic', 'romantic'],
    description: 'Sophisticated magazine-style editorial layout with terracotta frame & gold leaf accents',
    design: {
      occasion: 'anniversary',
      backgroundColor: '#fef3c7',
      backgroundImage: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'portrait',
      musicTrack: 'anniversary',
      elements: [
        { id: 'gfe1', type: 'text', x: 50, y: 22, rotation: 0, zIndex: 1, text: 'TO MY FAVORITE PERSON', fontFamily: 'font-cinzel', fontSize: 26, color: '#881337', align: 'center', bold: true },
        { id: 'gfe2', type: 'text', x: 50, y: 44, rotation: 0, zIndex: 2, text: 'CELEBRATING OUR LOVE', fontFamily: 'font-serif', fontSize: 34, color: '#9f1239', align: 'center', bold: true, italic: true },
        { id: 'gfe3', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 3, text: 'Thank you for filling my ordinary days with extraordinary magic, endless warmth, and boundless joy.', fontFamily: 'font-sans', fontSize: 15, color: '#4c0519', align: 'center' }
      ]
    }
  },
  {
    id: 'cottagecore_wildflowers',
    title: 'Cottagecore Wildflower Haven',
    occasion: 'anniversary',
    tag: 'Cottagecore Warmth',
    keywords: ['cottagecore', 'flowers', 'wildflowers', 'golden hour', 'sunlight', 'warm', 'cozy', 'romantic'],
    description: 'Golden sun-dappled wildflower fields with warm amber tones and intimate handwriting',
    design: {
      occasion: 'anniversary',
      backgroundColor: '#fffbe3',
      backgroundImage: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'portrait',
      musicTrack: 'anniversary',
      elements: [
        { id: 'gfc1', type: 'text', x: 50, y: 25, rotation: 0, zIndex: 1, text: 'Home Is Wherever You Are', fontFamily: 'font-caveat', fontSize: 42, color: '#451a03', align: 'center', bold: true },
        { id: 'gfc2', type: 'text', x: 50, y: 52, rotation: 0, zIndex: 2, text: 'OUR SPECIAL DAY', fontFamily: 'font-josefin', fontSize: 22, color: '#78350f', align: 'center', bold: true },
        { id: 'gfc3', type: 'text', x: 50, y: 76, rotation: 0, zIndex: 3, text: 'Loving you is as natural as breathing and as warm as a gentle summer afternoon. Thank you for being my world.', fontFamily: 'font-sans', fontSize: 15, color: '#271003', align: 'center' }
      ]
    }
  },
  {
    id: 'midnight_velvet_rose',
    title: 'Midnight Velvet & Rose Gold',
    occasion: 'anniversary',
    tag: 'Dark Luxury',
    keywords: ['dark mode', 'velvet', 'rose gold', 'luxury', 'glamour', 'romantic', 'night', 'stars'],
    description: 'Deep plum & starry midnight canvas illuminated by glittering rose gold calligraphy',
    design: {
      occasion: 'anniversary',
      backgroundColor: '#1e1b4b',
      backgroundImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'portrait',
      musicTrack: 'anniversary',
      elements: [
        { id: 'gfm1', type: 'text', x: 50, y: 24, rotation: 0, zIndex: 1, text: 'My Soulmate & Best Friend', fontFamily: 'font-vibes', fontSize: 44, color: '#fca5a5', align: 'center', textGlowColor: '#f43f5e', textGlowRadius: 12 },
        { id: 'gfm2', type: 'text', x: 50, y: 50, rotation: 0, zIndex: 2, text: 'TO EVERLASTING LOVE', fontFamily: 'font-cinzel', fontSize: 24, color: '#fef08a', align: 'center', bold: true, textGradient: 'linear-gradient(135deg, #fef08a, #facc15, #f43f5e)' },
        { id: 'gfm3', type: 'text', x: 50, y: 78, rotation: 0, zIndex: 3, text: 'In a galaxy of billions, my heart will always choose you. Today, tomorrow, and for all eternity.', fontFamily: 'font-sans', fontSize: 15, color: '#f1f5f9', align: 'center' }
      ]
    }
  },
  // 1. FLORAL WATERCOLOR BIRTHDAY (BACKGROUND ART)
  {
    id: 'bday_floral_art',
    title: 'Floral Watercolor Bloom',
    occasion: 'birthday',
    tag: 'Floral Background Art',
    keywords: ['floral', 'flower', 'rose', 'watercolor', 'pink', 'art', 'background art', 'mom', 'women', 'chic'],
    description: 'Elegantly framed watercolor florals with gold accents for heartfelt birthday wishes',
    design: {
      occasion: 'birthday',
      backgroundColor: '#fffdfa',
      backgroundImage: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'portrait',
      musicTrack: 'birthday',
      elements: [
        { id: 'fa1', type: 'text', x: 50, y: 28, rotation: 0, zIndex: 1, text: 'HAPPY BIRTHDAY', fontFamily: 'font-serif', fontSize: 34, color: '#3b0764', align: 'center', bold: true },
        { id: 'fa2', type: 'text', x: 50, y: 68, rotation: 0, zIndex: 2, text: 'May your special day bloom with happiness, sweet memories, and endless love.', fontFamily: 'font-sans', fontSize: 16, color: '#581c87', align: 'center' }
      ]
    }
  },

  // 2. BOTANICAL GOLD WEDDING (BACKGROUND ART)
  {
    id: 'wed_gold_art',
    title: 'Botanical Gold Luxury',
    occasion: 'wedding',
    tag: 'Wedding & Gold Art',
    keywords: ['wedding', 'marriage', 'botanical', 'eucalyptus', 'gold', 'background art', 'luxury', 'bride'],
    description: 'White botanical blooms and delicate gold leaf framing for wedding blessings',
    design: {
      occasion: 'wedding',
      backgroundColor: '#ffffff',
      backgroundImage: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'portrait',
      musicTrack: 'wedding',
      elements: [
        { id: 'wg1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'TWO HEARTS, ONE JOURNEY', fontFamily: 'font-cinzel', fontSize: 28, color: '#1e293b', align: 'center', bold: true },
        { id: 'wg2', type: 'text', x: 50, y: 70, rotation: 0, zIndex: 2, text: 'Wishing you a lifetime of joy, unconditional love, and unforgettable laughter as you begin forever together.', fontFamily: 'font-sans', fontSize: 15, color: '#334155', align: 'center' }
      ]
    }
  },

  // 3. SUNSET COAST ANNIVERSARY (BACKGROUND ART)
  {
    id: 'anniv_sunset_art',
    title: 'Golden Sunset Serenade',
    occasion: 'anniversary',
    tag: 'Sunset & Romance',
    keywords: ['sunset', 'ocean', 'romantic', 'anniversary', 'beach', 'couple', 'love', 'golden hour', 'background art'],
    description: 'Romantic golden hour beach ocean backdrop with flowing script',
    design: {
      occasion: 'anniversary',
      backgroundColor: '#0f172a',
      backgroundImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'portrait',
      musicTrack: 'anniversary',
      elements: [
        { id: 'sa1', type: 'text', x: 50, y: 28, rotation: 0, zIndex: 1, text: 'Happy Anniversary', fontFamily: 'font-vibes', fontSize: 42, color: '#ffffff', align: 'center' },
        { id: 'sa2', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 2, text: 'Every sunset with you is a promise of a beautiful tomorrow. Celebrating our love today and always.', fontFamily: 'font-sans', fontSize: 15, color: '#f8fafc', align: 'center' }
      ]
    }
  },

  // 4. COZY FESTIVE LIGHTS HOLIDAY (BACKGROUND ART)
  {
    id: 'xmas_winter_art',
    title: 'Cozy Holiday Lights',
    occasion: 'christmas',
    tag: 'Festive Lights Art',
    keywords: ['winter', 'christmas', 'holidays', 'twinkle lights', 'pine', 'festive', 'cozy', 'xmas', 'background art'],
    description: 'Warm glowing holiday lights and evergreen boughs for seasonal cheer',
    design: {
      occasion: 'christmas',
      backgroundColor: '#1c1917',
      backgroundImage: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'portrait',
      musicTrack: 'christmas',
      elements: [
        { id: 'xw1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'WARM HOLIDAY WISHES', fontFamily: 'font-cinzel', fontSize: 32, color: '#fef08a', align: 'center', bold: true },
        { id: 'xw2', type: 'text', x: 50, y: 70, rotation: 0, zIndex: 2, text: 'May the peace, warmth, and magic of the holiday season fill your home with laughter and love.', fontFamily: 'font-sans', fontSize: 15, color: '#fef2f2', align: 'center' }
      ]
    }
  },

  // 5. EUCALYPTUS GRATITUDE (BACKGROUND ART)
  {
    id: 'ty_botanical_art',
    title: 'Eucalyptus Leaf Gratitude',
    occasion: 'thankyou',
    tag: 'Aesthetic Greenery',
    keywords: ['thank you', 'eucalyptus', 'botanical', 'sage green', 'nature', 'gratitude', 'mentor', 'background art'],
    description: 'Serene eucalyptus foliage framing classic green typography',
    design: {
      occasion: 'thankyou',
      backgroundColor: '#f0fdf4',
      backgroundImage: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'portrait',
      musicTrack: 'thankyou',
      elements: [
        { id: 'tb1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'THANK YOU SO MUCH', fontFamily: 'font-serif', fontSize: 32, color: '#14532d', align: 'center', bold: true },
        { id: 'tb2', type: 'text', x: 50, y: 70, rotation: 0, zIndex: 2, text: 'With sincere appreciation for your kindness, encouragement, and thoughtful guidance.', fontFamily: 'font-sans', fontSize: 15, color: '#166534', align: 'center' }
      ]
    }
  },

  // 6. GOLDEN SPARKLE CELEBRATION (BACKGROUND ART)
  {
    id: 'congrat_sparkle_art',
    title: 'Golden Sparkle Milestone',
    occasion: 'congratulations',
    tag: 'Party & Celebration',
    keywords: ['party', 'celebration', 'confetti', 'sparkles', 'gold', 'success', 'win', 'graduation', 'background art'],
    description: 'Festive party bokeh and sparkling gold confetti background',
    design: {
      occasion: 'congratulations',
      backgroundColor: '#172554',
      backgroundImage: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'congratulations',
      elements: [
        { id: 'cs1', type: 'text', x: 50, y: 28, rotation: 0, zIndex: 1, text: 'CONGRATULATIONS!', fontFamily: 'font-pacifico', fontSize: 34, color: '#ffffff', align: 'center' },
        { id: 'cs2', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 2, text: 'Here’s to your big achievement! So proud of your hard work and well-deserved success.', fontFamily: 'font-sans', fontSize: 15, color: '#fef9c3', align: 'center' }
      ]
    }
  },

  // DOG / PET LOVER TEMPLATE
  {
    id: 'bday_dog_photo',
    title: 'Pawsome Birthday Dog',
    occasion: 'birthday',
    tag: 'Dog & Pet Lover Birthday',
    keywords: ['pawsome birthday wishes', 'pawsome', 'dog', 'puppy', 'pet', 'dog birthday', 'photo card', 'paws', 'cute', 'animal photo', 'pet lover', 'canine'],
    description: 'Adorable Golden Retriever puppy portrait framed with sweet birthday wishes',
    design: {
      occasion: 'birthday',
      backgroundColor: '#fffbe1',
      backgroundGradient: 'linear-gradient(135deg, #fef9c3, #fef08a)',
      backgroundImage: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'birthday',
      elements: [
        { id: 'dp1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'HAVE A PAWSOME BIRTHDAY!', fontFamily: 'font-pacifico', fontSize: 32, color: '#ffffff', align: 'center', textShadowColor: '#854d0e', textShadowBlur: 8 },
        { id: 'dp3', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 2, text: 'Wishing you tail-wagging fun, tasty treats, and endless belly rubs!', fontFamily: 'font-sans', fontSize: 15, color: '#fef08a', align: 'center', bold: true }
      ]
    }
  },

  // CAT PHOTO CARD TEMPLATE
  {
    id: 'bday_cat_photo',
    title: 'Purrfect Kitten Portrait',
    occasion: 'birthday',
    tag: 'Pet Portrait Photo Card',
    keywords: ['cat', 'kitty', 'cat birthday', 'photo card', 'purrfect', 'cute', 'meow', 'pet photo'],
    description: 'Adorably framed kitten photo card with cozy birthday blessings',
    design: {
      occasion: 'birthday',
      backgroundColor: '#f5f3ff',
      backgroundGradient: 'linear-gradient(135deg, #f5f3ff, #ddd6fe)',
      backgroundImage: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'birthday',
      elements: [
        { id: 'cp1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'HAVE A PURRFECT BIRTHDAY', fontFamily: 'font-serif', fontSize: 32, color: '#ffffff', align: 'center', bold: true, textShadowColor: '#4c1d95', textShadowBlur: 8 },
        { id: 'cp3', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 2, text: 'May your special day be cozy, sweet, and filled with magic purrs!', fontFamily: 'font-sans', fontSize: 15, color: '#f3e8ff', align: 'center' }
      ]
    }
  },

  // DOG THEMED PAWSOME BIRTHDAY
  {
    id: 'bday_dog',
    title: 'Pawsome Birthday Wishes',
    occasion: 'birthday',
    tag: 'Dog & Pet Lovers',
    keywords: ['pawsome birthday wishes', 'pawsome', 'dog', 'dog theme', 'dog birthday', 'puppy', 'pet', 'paws', 'animal', 'cute', 'funny', 'corgi'],
    description: 'Playful Corgi puppy portrait for dog lovers and pet parents',
    design: {
      occasion: 'birthday',
      backgroundColor: '#fffbe1',
      backgroundGradient: 'linear-gradient(135deg, #fef9c3, #fde047)',
      backgroundImage: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'birthday',
      elements: [
        { id: 'dg1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'PAWSOME BIRTHDAY WISHES!', fontFamily: 'font-pacifico', fontSize: 32, color: '#ffffff', align: 'center', textShadowColor: '#713f12', textShadowBlur: 10 },
        { id: 'dg3', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 2, text: 'Wishing you a tail-wagging, treat-filled day packed with endless puppy joy!', fontFamily: 'font-sans', fontSize: 15, color: '#fef9c3', align: 'center', bold: true }
      ]
    }
  },

  // CAT THEMED BIRTHDAY
  {
    id: 'bday_cat',
    title: 'Purrfect Birthday Wishes',
    occasion: 'birthday',
    tag: 'Cat Lovers',
    keywords: ['cat', 'cat theme', 'kitty', 'pet', 'purrfect', 'meow', 'cute', 'funny'],
    description: 'Adorable cat portrait photo card with sweet birthday blessings',
    design: {
      occasion: 'birthday',
      backgroundColor: '#f5f3ff',
      backgroundGradient: 'linear-gradient(135deg, #f5f3ff, #ddd6fe)',
      backgroundImage: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'birthday',
      elements: [
        { id: 'ct1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'HAVE A PURRFECT BIRTHDAY', fontFamily: 'font-serif', fontSize: 30, color: '#ffffff', align: 'center', bold: true },
        { id: 'ct3', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 2, text: 'Hope your day is filled with cozy naps, sweet treats, and feline magic. Happy Birthday!', fontFamily: 'font-sans', fontSize: 15, color: '#f3e8ff', align: 'center' }
      ]
    }
  },

  // MOM & SON HUG TEMPLATE
  {
    id: 'bday_mom_son',
    title: 'Warm Hugs for Mom (Mom & Son)',
    occasion: 'mothersday',
    tag: 'Child Hugging Mom',
    keywords: ['child hugging mom', 'mom and son', 'mother son', 'child hugging mother', 'hug', 'mom', 'mother', 'son', 'family', 'appreciation', 'mothers day', 'mama'],
    description: 'Heartfelt embrace between mother and son with warm glowing sunset framing',
    design: {
      occasion: 'mothersday',
      backgroundColor: '#fff5f5',
      backgroundImage: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'birthday',
      elements: [
        { id: 'ms1', type: 'text', x: 50, y: 24, rotation: 0, zIndex: 1, text: 'TO THE BEST MOM IN THE WORLD', fontFamily: 'font-serif', fontSize: 30, color: '#ffffff', align: 'center', bold: true, textShadowColor: '#881337', textShadowBlur: 10 },
        { id: 'ms2', type: 'text', x: 50, y: 74, rotation: 0, zIndex: 2, text: 'Thank you for every warm hug, every gentle word, and endless unconditional love. Forever grateful to be your son!', fontFamily: 'font-sans', fontSize: 15, color: '#fef2f2', align: 'center', bold: true }
      ]
    }
  },

  // MOM & DAUGHTER HUG TEMPLATE
  {
    id: 'bday_mom_daughter',
    title: 'Sweet Mother & Daughter Hug',
    occasion: 'mothersday',
    tag: 'Child Hugging Mom',
    keywords: ['child hugging mom', 'mom and daughter', 'mother daughter', 'child hugging mother', 'hug', 'mom', 'mother', 'daughter', 'family', 'sweet', 'love', 'mothers day'],
    description: 'Loving embrace between mother and daughter with soft pink blossom tones',
    design: {
      occasion: 'mothersday',
      backgroundColor: '#fdf2f8',
      backgroundImage: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'birthday',
      elements: [
        { id: 'md1', type: 'text', x: 50, y: 24, rotation: 0, zIndex: 1, text: 'SWEETEST HUGS FOR MOM', fontFamily: 'font-vibes', fontSize: 40, color: '#ffffff', align: 'center', textShadowColor: '#9f1239', textShadowBlur: 10 },
        { id: 'md2', type: 'text', x: 50, y: 74, rotation: 0, zIndex: 2, text: 'You are my role model, my best friend, and my guiding star. Sending you the tightest hugs and warmest love!', fontFamily: 'font-sans', fontSize: 15, color: '#fff1f2', align: 'center', bold: true }
      ]
    }
  },

  // BIRTHDAY MOM
  {
    id: 'bday_mom',
    title: 'Warmest Hugs for Mom',
    occasion: 'birthday',
    tag: 'Mom',
    keywords: ['mom', 'mother', 'mama', 'floral', 'heartfelt', 'appreciation', 'women', 'child hugging mom'],
    description: 'Gentle floral photography framing heartfelt appreciation for Mom',
    design: {
      occasion: 'birthday',
      backgroundColor: '#fff5f5',
      backgroundImage: 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'birthday',
      elements: [
        { id: 'bm1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'HAPPY BIRTHDAY, MOM', fontFamily: 'font-serif', fontSize: 32, color: '#ffffff', align: 'center', bold: true, textShadowColor: '#4c0519', textShadowBlur: 8 },
        { id: 'bm2', type: 'text', x: 50, y: 70, rotation: 0, zIndex: 2, text: 'Thank you for your infinite warmth, endless grace, and unwavering support. Wishing you a day as beautiful as your heart.', fontFamily: 'font-sans', fontSize: 15, color: '#fef2f2', align: 'center' }
      ]
    }
  },

  // BIRTHDAY DAD (CHEERS TO DAD)
  {
    id: 'bday_dad',
    title: 'Cheers to Dad',
    occasion: 'birthday',
    tag: 'Dad',
    keywords: ['cheers to dad', 'cheers', 'dad', 'father', 'papa', 'daddy', 'gentleman', 'hero', 'best dad', 'birthday dad', 'fatherhood'],
    description: 'Refined warm amber photography & golden cheers toast for Dad',
    design: {
      occasion: 'birthday',
      backgroundColor: '#f8fafc',
      backgroundImage: 'https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'birthday',
      elements: [
        { id: 'bd1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'CHEERS TO DAD!', fontFamily: 'font-cinzel', fontSize: 34, color: '#ffffff', align: 'center', bold: true, textShadowColor: '#78350f', textShadowBlur: 10 },
        { id: 'bd2', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 2, text: 'To the man who taught me strength, patience, and how to enjoy the journey. Happy Birthday & cheers to a great year ahead!', fontFamily: 'font-sans', fontSize: 15, color: '#fef08a', align: 'center', bold: true }
      ]
    }
  },

  // BIRTHDAY GRANDMA
  {
    id: 'bday_grandma',
    title: 'Love & Comfort for Grandma',
    occasion: 'birthday',
    tag: 'Grandma',
    keywords: ['grandma', 'grandmother', 'granny', 'nanna', 'family', 'sweet', 'vintage'],
    description: 'Soft tea-rose bouquet background with gentle calligraphy',
    design: {
      occasion: 'birthday',
      backgroundColor: '#fdf2f8',
      backgroundImage: 'https://images.unsplash.com/photo-1507290439931-a861b5a38200?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'portrait',
      musicTrack: 'birthday',
      elements: [
        { id: 'bgm1', type: 'text', x: 50, y: 24, rotation: 0, zIndex: 1, text: 'Happy Birthday Grandma', fontFamily: 'font-vibes', fontSize: 38, color: '#831843', align: 'center' },
        { id: 'bgm2', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 2, text: 'Your wisdom and loving smiles make our world complete. Sending you tight hugs and sweet birthday blessings.', fontFamily: 'font-sans', fontSize: 15, color: '#500724', align: 'center' }
      ]
    }
  },

  // BIRTHDAY GRANDPA
  {
    id: 'bday_grandpa',
    title: 'Salute to Grandpa',
    occasion: 'birthday',
    tag: 'Grandpa',
    keywords: ['grandpa', 'grandfather', 'gramps', 'family', 'wisdom', 'golden'],
    description: 'Warm sunlit nature backdrop for Grandpa',
    design: {
      occasion: 'birthday',
      backgroundColor: '#fffaf0',
      backgroundImage: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'birthday',
      elements: [
        { id: 'bgp1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'HAPPY BIRTHDAY, GRANDPA', fontFamily: 'font-cinzel', fontSize: 28, color: '#27272a', align: 'center', bold: true },
        { id: 'bgp2', type: 'text', x: 50, y: 70, rotation: 0, zIndex: 2, text: 'Thank you for every story, every wise advice, and every golden moment. Wishing you health, joy, and peace!', fontFamily: 'font-sans', fontSize: 15, color: '#18181b', align: 'center' }
      ]
    }
  },

  // BIRTHDAY GIRLFRIEND
  {
    id: 'bday_girlfriend',
    title: 'To My Everything',
    occasion: 'birthday',
    tag: 'Girlfriend',
    keywords: ['girlfriend', 'love', 'romantic', 'partner', 'babe', 'sweetheart', 'blush'],
    description: 'Romantic pink rose petal photography for your girlfriend or partner',
    design: {
      occasion: 'birthday',
      backgroundColor: '#fff1f2',
      backgroundImage: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'square',
      musicTrack: 'birthday',
      elements: [
        { id: 'bgf1', type: 'text', x: 50, y: 24, rotation: 0, zIndex: 1, text: 'Happy Birthday, My Love', fontFamily: 'font-vibes', fontSize: 38, color: '#be123c', align: 'center' },
        { id: 'bgf2', type: 'text', x: 50, y: 74, rotation: 0, zIndex: 2, text: 'You bring endless light and happiness into my life every single day. Here’s to celebrating you today and always!', fontFamily: 'font-sans', fontSize: 14, color: '#881337', align: 'center' }
      ]
    }
  },

  // BIRTHDAY BOYFRIEND
  {
    id: 'bday_boyfriend',
    title: 'To My Favorite Human',
    occasion: 'birthday',
    tag: 'Boyfriend',
    keywords: ['boyfriend', 'partner', 'love', 'handsome', 'babe', 'guy', 'modern'],
    description: 'Starry cosmic night sky backdrop for your boyfriend or partner',
    design: {
      occasion: 'birthday',
      backgroundColor: '#0f172a',
      backgroundImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'birthday',
      elements: [
        { id: 'bbf1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'HAPPY BIRTHDAY, HANDSOME!', fontFamily: 'font-josefin', fontSize: 28, color: '#ffffff', align: 'center', bold: true },
        { id: 'bbf2', type: 'text', x: 50, y: 70, rotation: 0, zIndex: 2, text: 'To my partner in crime and my favorite human. Hope your day is filled with everything you love!', fontFamily: 'font-sans', fontSize: 15, color: '#f1f5f9', align: 'center' }
      ]
    }
  },

  // BIRTHDAY BEST FRIEND
  {
    id: 'bday_friend',
    title: 'To My Best Friend',
    occasion: 'birthday',
    tag: 'Best Friend',
    keywords: ['friend', 'best friend', 'bestie', 'buddy', 'bff', 'party', 'funny', 'retro'],
    description: 'Vibrant party balloons & confetti photo backdrop for best friends',
    design: {
      occasion: 'birthday',
      backgroundColor: '#fef08a',
      backgroundImage: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'birthday',
      elements: [
        { id: 'bff1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'HAPPY BIRTHDAY BESTIE!', fontFamily: 'font-pacifico', fontSize: 32, color: '#312e81', align: 'center' },
        { id: 'bff2', type: 'text', x: 50, y: 70, rotation: 0, zIndex: 2, text: 'Another year older, none the wiser! So grateful for all our late-night talks, endless laughs, and crazy memories.', fontFamily: 'font-sans', fontSize: 15, color: '#1e1b4b', align: 'center' }
      ]
    }
  },

  // ANNIVERSARY COUPLE
  {
    id: 'anniv_couple',
    title: 'Golden Love Anniversary',
    occasion: 'anniversary',
    tag: 'Parents & Couples',
    keywords: ['anniversary', 'marriage', 'couple', 'parents', 'love', 'golden', 'romantic'],
    description: 'Warm gold bouquet & romance photography for anniversaries',
    design: {
      occasion: 'anniversary',
      backgroundColor: '#fffaf0',
      backgroundImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'anniversary',
      elements: [
        { id: 'an1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'Happy Anniversary', fontFamily: 'font-serif', fontSize: 34, color: '#1e293b', align: 'center', bold: true },
        { id: 'an2', type: 'text', x: 50, y: 70, rotation: 0, zIndex: 2, text: 'May the love you share continue to grow stronger with every passing year. Celebrating your beautiful journey together!', fontFamily: 'font-sans', fontSize: 15, color: '#334155', align: 'center' }
      ]
    }
  },

  // THANK YOU TEACHER
  {
    id: 'ty_teacher',
    title: 'Heartfelt Gratitude',
    occasion: 'thankyou',
    tag: 'Teacher & Mentor',
    keywords: ['thank you', 'teacher', 'mentor', 'gratitude', 'boss', 'colleague', 'appreciation'],
    description: 'Serene sunlit sunflower photo backdrop for educators and mentors',
    design: {
      occasion: 'thankyou',
      backgroundColor: '#f0fdf4',
      backgroundImage: 'https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'thankyou',
      elements: [
        { id: 'ty1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'THANK YOU SO MUCH', fontFamily: 'font-serif', fontSize: 32, color: '#14532d', align: 'center', bold: true },
        { id: 'ty2', type: 'text', x: 50, y: 70, rotation: 0, zIndex: 2, text: 'Your kindness, guidance, and patience mean the world. Thank you for making such a positive difference!', fontFamily: 'font-sans', fontSize: 15, color: '#166534', align: 'center' }
      ]
    }
  },

  // CHRISTMAS
  {
    id: 'xmas_family',
    title: 'Warm Holiday Wishes',
    occasion: 'christmas',
    tag: 'Holidays & Christmas',
    keywords: ['christmas', 'xmas', 'holidays', 'family', 'winter', 'festive', 'tree'],
    description: 'Cozy holiday twinkle lights backdrop',
    design: {
      occasion: 'christmas',
      backgroundColor: '#fef2f2',
      backgroundImage: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'christmas',
      elements: [
        { id: 'xm1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'MERRY CHRISTMAS', fontFamily: 'font-cinzel', fontSize: 32, color: '#fef08a', align: 'center', bold: true },
        { id: 'xm2', type: 'text', x: 50, y: 70, rotation: 0, zIndex: 2, text: 'Wishing you and your family a season filled with warm memories, cozy laughter, and peaceful joy!', fontFamily: 'font-sans', fontSize: 15, color: '#fef2f2', align: 'center' }
      ]
    }
  },

  // WEDDING
  {
    id: 'wed_newlyweds',
    title: 'To The Happy Couple',
    occasion: 'wedding',
    tag: 'Wedding & Marriage',
    keywords: ['wedding', 'marriage', 'bride', 'groom', 'newlyweds', 'love', 'rings'],
    description: 'Romantic wedding rings & bouquet photo backdrop',
    design: {
      occasion: 'wedding',
      backgroundColor: '#fdf2f8',
      backgroundImage: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'wedding',
      elements: [
        { id: 'wd1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'CONGRATULATIONS', fontFamily: 'font-serif', fontSize: 30, color: '#1e293b', align: 'center', bold: true },
        { id: 'wd2', type: 'text', x: 50, y: 70, rotation: 0, zIndex: 2, text: 'Wishing you both a lifetime filled with unconditional love, boundless laughter, and unforgettable adventures together!', fontFamily: 'font-sans', fontSize: 15, color: '#334155', align: 'center' }
      ]
    }
  },

  // GET WELL
  {
    id: 'gw_cheer',
    title: 'Warm Hugs & Speedy Recovery',
    occasion: 'getwell',
    tag: 'Get Well Soon',
    keywords: ['get well', 'recovery', 'health', 'flowers', 'comfort', 'hug', 'care'],
    description: 'Tranquil sunlit coastal sunset photography for comforting get well wishes',
    design: {
      occasion: 'getwell',
      backgroundColor: '#f0fdf4',
      backgroundImage: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'getwell',
      elements: [
        { id: 'gw1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'GET WELL SOON', fontFamily: 'font-serif', fontSize: 32, color: '#14532d', align: 'center', bold: true },
        { id: 'gw2', type: 'text', x: 50, y: 70, rotation: 0, zIndex: 2, text: 'Sending you sunshine, warm thoughts, and restful wishes. Take good care of yourself and feel better soon!', fontFamily: 'font-sans', fontSize: 15, color: '#166534', align: 'center' }
      ]
    }
  },

  // BIRTHDAY BOY / KID
  {
    id: 'bday_boy',
    title: 'Awesome Birthday Boy',
    occasion: 'birthday',
    tag: 'Boy & Son Birthday',
    keywords: ['boy', 'son', 'kid', 'young man', 'little guy', 'superhero', 'birthday boy', 'birthday', 'child', 'nephew', 'grandson'],
    description: 'Vibrant party balloons and festive celebration backdrop for a special boy',
    design: {
      occasion: 'birthday',
      backgroundColor: '#eff6ff',
      backgroundImage: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'birthday',
      elements: [
        { id: 'bb1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'HAPPY BIRTHDAY BOY!', fontFamily: 'font-pacifico', fontSize: 32, color: '#1e3a8a', align: 'center' },
        { id: 'bb2', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 2, text: 'Hope your special day is packed with superhero fun, delicious cake, and awesome games!', fontFamily: 'font-sans', fontSize: 15, color: '#172554', align: 'center' }
      ]
    }
  },

  // BIRTHDAY GIRL / PRINCESS
  {
    id: 'bday_girl',
    title: 'Shining Birthday Girl',
    occasion: 'birthday',
    tag: 'Girl & Daughter Birthday',
    keywords: ['girl', 'daughter', 'kid', 'young lady', 'princess', 'birthday girl', 'birthday', 'child', 'niece', 'granddaughter'],
    description: 'Sweet pastel sparkles and floral frame for a darling girl',
    design: {
      occasion: 'birthday',
      backgroundColor: '#fdf2f8',
      backgroundImage: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'birthday',
      elements: [
        { id: 'bg1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'HAPPY BIRTHDAY PRINCESS!', fontFamily: 'font-vibes', fontSize: 38, color: '#831843', align: 'center' },
        { id: 'bg2', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 2, text: 'Wishing you a magical day filled with sweet surprises, laughter, and magical dreams coming true!', fontFamily: 'font-sans', fontSize: 15, color: '#500724', align: 'center' }
      ]
    }
  },

  // SON
  {
    id: 'bday_son',
    title: 'To Our Beloved Son',
    occasion: 'birthday',
    tag: 'Son & Young Man',
    keywords: ['son', 'boy', 'our boy', 'dear son', 'my son', 'family', 'birthday', 'young man'],
    description: 'Inspiring mountain peak adventure photography for a wonderful son',
    design: {
      occasion: 'birthday',
      backgroundColor: '#f0f9ff',
      backgroundImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'birthday',
      elements: [
        { id: 'bs1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'HAPPY BIRTHDAY, SON', fontFamily: 'font-cinzel', fontSize: 30, color: '#ffffff', align: 'center', bold: true },
        { id: 'bs2', type: 'text', x: 50, y: 70, rotation: 0, zIndex: 2, text: 'We are so immensely proud of the thoughtful, strong, and kind person you are. Keep reaching for the stars!', fontFamily: 'font-sans', fontSize: 15, color: '#f0f9ff', align: 'center' }
      ]
    }
  },

  // DAUGHTER
  {
    id: 'bday_daughter',
    title: 'To Our Sweet Daughter',
    occasion: 'birthday',
    tag: 'Daughter & Young Lady',
    keywords: ['daughter', 'girl', 'our girl', 'sweet daughter', 'my daughter', 'family', 'birthday', 'blessing'],
    description: 'Golden meadow sunflower backdrop for a precious daughter',
    design: {
      occasion: 'birthday',
      backgroundColor: '#fefce8',
      backgroundImage: 'https://images.unsplash.com/photo-1528722828814-77b9b83aafb2?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'birthday',
      elements: [
        { id: 'bdg1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'HAPPY BIRTHDAY, DAUGHTER', fontFamily: 'font-serif', fontSize: 30, color: '#14532d', align: 'center', bold: true },
        { id: 'bdg2', type: 'text', x: 50, y: 70, rotation: 0, zIndex: 2, text: 'You bring endless warmth, grace, and light into our lives. May your year ahead be as bright and beautiful as you!', fontFamily: 'font-sans', fontSize: 15, color: '#166534', align: 'center' }
      ]
    }
  },

  // BRIDE
  {
    id: 'wed_bride',
    title: 'To the Radiant Bride',
    occasion: 'wedding',
    tag: 'Bride & Bridal Shower',
    keywords: ['bride', 'bride to be', 'bridal', 'wedding', 'marriage', 'she said yes', 'white gown', 'bridal shower', 'bride-to-be'],
    description: 'Elegant white bouquet and soft light photography for the bride',
    design: {
      occasion: 'wedding',
      backgroundColor: '#ffffff',
      backgroundImage: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'wedding',
      elements: [
        { id: 'wbr1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'TO THE BEAUTIFUL BRIDE', fontFamily: 'font-cinzel', fontSize: 28, color: '#1e293b', align: 'center', bold: true },
        { id: 'wbr2', type: 'text', x: 50, y: 70, rotation: 0, zIndex: 2, text: 'Wishing you a magical wedding day filled with joyful tears, endless laughter, and a love that lasts forever!', fontFamily: 'font-sans', fontSize: 15, color: '#334155', align: 'center' }
      ]
    }
  },

  // GROOM
  {
    id: 'wed_groom',
    title: 'Cheers to the Handsome Groom',
    occasion: 'wedding',
    tag: 'Groom & Marriage',
    keywords: ['groom', 'groom to be', 'wedding', 'marriage', 'gentleman', 'suit', 'handsome', 'bachelor', 'husband'],
    description: 'Sophisticated tuxedo and champagne celebration aesthetic for the groom',
    design: {
      occasion: 'wedding',
      backgroundColor: '#0f172a',
      backgroundImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'wedding',
      elements: [
        { id: 'wgr1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'CHEERS TO THE GROOM', fontFamily: 'font-cinzel', fontSize: 30, color: '#ffffff', align: 'center', bold: true },
        { id: 'wgr2', type: 'text', x: 50, y: 70, rotation: 0, zIndex: 2, text: 'Congratulations on finding your forever partner! Wishing you strength, happiness, and infinite blessings as a husband.', fontFamily: 'font-sans', fontSize: 15, color: '#fef08a', align: 'center' }
      ]
    }
  },

  // GRADUATE / GRADUATION (SHINE ON, GRADUATE)
  {
    id: 'grad_success',
    title: 'Shine On, Graduate!',
    occasion: 'congratulations',
    tag: 'Graduation & Diploma',
    keywords: ['shine on, graduate', 'shine on', 'graduate', 'graduation', 'grad', 'degree', 'diploma', 'school', 'college', 'university', 'class of', 'congratulations', 'success', 'future'],
    description: 'Celebratory graduation caps thrown into a golden sunset sky with diploma blessing',
    design: {
      occasion: 'congratulations',
      backgroundColor: '#1e1b4b',
      backgroundImage: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'congratulations',
      elements: [
        { id: 'gr1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'SHINE ON, GRADUATE!', fontFamily: 'font-serif', fontSize: 34, color: '#ffffff', align: 'center', bold: true, textShadowColor: '#312e81', textShadowBlur: 10 },
        { id: 'gr2', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 2, text: 'Your dedication, brilliance, and hard work have paid off! Wishing you endless success on your incredible next chapter.', fontFamily: 'font-sans', fontSize: 15, color: '#fef08a', align: 'center', bold: true }
      ]
    }
  },

  // STUDIO GHIBLI ANIME ART TEMPLATE
  {
    id: 'art_ghibli_sunset',
    title: 'Studio Ghibli Sunset Meadow',
    occasion: 'birthday',
    tag: 'Anime & Ghibli Art',
    keywords: ['ghibli', 'studio ghibli', 'anime', 'anime art', 'whimsical', 'sunset', 'meadow', 'clouds', 'dreamy', 'watercolor art'],
    description: 'Whimsical anime sunset meadow background with dreamy pastel clouds',
    design: {
      occasion: 'birthday',
      backgroundColor: '#0f172a',
      backgroundImage: 'https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'birthday',
      elements: [
        { id: 'gh1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'WISHING YOU A MAGICAL DAY', fontFamily: 'font-pacifico', fontSize: 32, color: '#ffffff', align: 'center', textShadowColor: '#431407', textShadowBlur: 10 },
        { id: 'gh2', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 2, text: 'May your life be filled with whimsical adventures, quiet peace, and golden dreams!', fontFamily: 'font-sans', fontSize: 15, color: '#fef08a', align: 'center', bold: true }
      ]
    }
  },

  // 3D ANIMATED CLIPART PARTY TEMPLATE
  {
    id: 'art_3d_party',
    title: '3D Animated Party Cake',
    occasion: 'birthday',
    tag: '3D Clipart & Animation',
    keywords: ['3d', '3d clipart', '3d animated', '3d render', 'pixar style', 'party', 'birthday cake', 'candles', 'clipart'],
    description: 'Vibrant 3D animated birthday cake and sparkles in Pixar animation style',
    design: {
      occasion: 'birthday',
      backgroundColor: '#3b82f6',
      backgroundImage: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'birthday',
      elements: [
        { id: 'td1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'TIME TO CELEBRATE!', fontFamily: 'font-josefin', fontSize: 34, color: '#ffffff', align: 'center', bold: true, textShadowColor: '#1e3a8a', textShadowBlur: 10 },
        { id: 'td2', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 2, text: 'Blow out the candles, make a big wish, and enjoy the sweetest birthday ever!', fontFamily: 'font-sans', fontSize: 15, color: '#fef08a', align: 'center', bold: true }
      ]
    }
  },

  // PENCIL SKETCH ART TEMPLATE
  {
    id: 'art_pencil_rose',
    title: 'Hand Drawn Pencil Rose Sketch',
    occasion: 'thankyou',
    tag: 'Pencil Art & Sketches',
    keywords: ['pencil art', 'pencil sketch', 'pencil', 'sketch', 'hand drawn', 'rose', 'floral art', 'monochrome', 'drawing'],
    description: 'Monochrome hand-drawn pencil rose sketch framing minimalist elegance',
    design: {
      occasion: 'thankyou',
      backgroundColor: '#f8fafc',
      backgroundImage: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'thankyou',
      elements: [
        { id: 'ps1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'WITH SINCERE GRATITUDE', fontFamily: 'font-serif', fontSize: 32, color: '#0f172a', align: 'center', bold: true },
        { id: 'ps2', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 2, text: 'Like a timeless drawing, your kindness leaves a lasting impression that will never fade.', fontFamily: 'font-sans', fontSize: 15, color: '#334155', align: 'center' }
      ]
    }
  },

  // SISTER
  {
    id: 'bday_sister',
    title: 'To My Amazing Sister',
    occasion: 'birthday',
    tag: 'Sister & Family',
    keywords: ['sister', 'sis', 'best sister', 'sibling', 'family', 'birthday', 'sisterhood'],
    description: 'Pastel spring blossom backdrop celebrating sisterly bonds',
    design: {
      occasion: 'birthday',
      backgroundColor: '#fdf2f8',
      backgroundImage: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'birthday',
      elements: [
        { id: 'sis1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'HAPPY BIRTHDAY, SIS!', fontFamily: 'font-vibes', fontSize: 38, color: '#be123c', align: 'center' },
        { id: 'sis2', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 2, text: 'To my built-in best friend, secret keeper, and sister. Thank you for making life sweeter and brighter every single day!', fontFamily: 'font-sans', fontSize: 15, color: '#881337', align: 'center' }
      ]
    }
  },

  // BROTHER
  {
    id: 'bday_brother',
    title: 'Cheers to My Brother',
    occasion: 'birthday',
    tag: 'Brother & Sibling',
    keywords: ['brother', 'bro', 'best brother', 'sibling', 'family', 'birthday', 'buddy'],
    description: 'Vibrant urban festival lights backdrop for an awesome brother',
    design: {
      occasion: 'birthday',
      backgroundColor: '#18181b',
      backgroundImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'birthday',
      elements: [
        { id: 'bro1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'HAPPY BIRTHDAY, BRO!', fontFamily: 'font-josefin', fontSize: 30, color: '#ffffff', align: 'center', bold: true },
        { id: 'bro2', type: 'text', x: 50, y: 70, rotation: 0, zIndex: 2, text: 'Wishing the best brother ever a year packed with epic adventures, great laughs, and unforgettable wins!', fontFamily: 'font-sans', fontSize: 15, color: '#fef08a', align: 'center' }
      ]
    }
  },

  // BABY / NEWBORN
  {
    id: 'baby_welcome',
    title: 'Welcome, Little One',
    occasion: 'congratulations',
    tag: 'Newborn & Baby Shower',
    keywords: ['baby', 'newborn', 'infant', 'welcome baby', 'little one', 'baby shower', 'blessing', 'parents'],
    description: 'Dreamy soft cloud pastel backdrop welcoming a new baby into the world',
    design: {
      occasion: 'congratulations',
      backgroundColor: '#f0f9ff',
      backgroundImage: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'congratulations',
      elements: [
        { id: 'bbg1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'WELCOME LITTLE ONE!', fontFamily: 'font-serif', fontSize: 30, color: '#0369a1', align: 'center', bold: true },
        { id: 'bbg2', type: 'text', x: 50, y: 70, rotation: 0, zIndex: 2, text: 'Congratulations on your precious new arrival! May your home be filled with sweet cuddles, soft laughter, and boundless joy.', fontFamily: 'font-sans', fontSize: 15, color: '#0c4a6e', align: 'center' }
      ]
    }
  },

  // BOSS / CO-WORKER
  {
    id: 'ty_coworker',
    title: 'To an Inspiring Colleague & Boss',
    occasion: 'thankyou',
    tag: 'Co-worker & Boss',
    keywords: ['boss', 'coworker', 'co-worker', 'colleague', 'manager', 'team', 'work', 'office', 'thank you', 'appreciation'],
    description: 'Sleek architectural marble and golden light aesthetic for work colleagues and bosses',
    design: {
      occasion: 'thankyou',
      backgroundColor: '#fafafa',
      backgroundImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'thankyou',
      elements: [
        { id: 'cw1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'WITH SINCERE APPRECIATION', fontFamily: 'font-cinzel', fontSize: 26, color: '#18181b', align: 'center', bold: true },
        { id: 'cw2', type: 'text', x: 50, y: 70, rotation: 0, zIndex: 2, text: 'Thank you for your outstanding leadership, teamwork, and support. It is a true privilege working alongside you!', fontFamily: 'font-sans', fontSize: 15, color: '#27272a', align: 'center' }
      ]
    }
  },

  // RETIREMENT / MILESTONE
  {
    id: 'retire_milestone',
    title: 'Happy Retirement Milestone',
    occasion: 'congratulations',
    tag: 'Retirement & Golden Years',
    keywords: ['retirement', 'retiree', 'milestone', 'golden years', 'career', 'congratulations', 'peace', 'freedom'],
    description: 'Serene sunset ocean view commemorating a lifetime of dedication and golden years',
    design: {
      occasion: 'congratulations',
      backgroundColor: '#0f172a',
      backgroundImage: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'congratulations',
      elements: [
        { id: 'rt1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'HAPPY RETIREMENT!', fontFamily: 'font-serif', fontSize: 32, color: '#ffffff', align: 'center', bold: true },
        { id: 'rt2', type: 'text', x: 50, y: 70, rotation: 0, zIndex: 2, text: 'Congratulations on a stellar career! Wishing you endless relaxing days, joyous hobbies, and well-deserved adventures.', fontFamily: 'font-sans', fontSize: 15, color: '#fef08a', align: 'center' }
      ]
    }
  },
  {
    id: 'mothers-day-blooms',
    title: "Happy Mother's Day",
    occasion: 'mothersday',
    tag: "Mother's Day",
    description: "Floral watercolor design with loving wishes for Mom.",
    keywords: ['mothers day', 'mom', 'mother', 'flower', 'free e wish', 'free e card generator'],
    design: {
      occasion: 'mothersday',
      backgroundColor: '#fff5f5',
      backgroundImage: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'acoustic',
      elements: [
        { id: 'md1', type: 'text', x: 50, y: 30, rotation: 0, zIndex: 1, text: "Happy Mother's Day!", fontFamily: 'font-vibes', fontSize: 42, color: '#881337', align: 'center', bold: true },
        { id: 'md2', type: 'text', x: 50, y: 68, rotation: 0, zIndex: 2, text: "Thank you for your endless love, patience, and warmth. You mean the world to me!", fontFamily: 'font-serif', fontSize: 16, color: '#4c0519', align: 'center' }
      ]
    }
  },

  // NATURAL LOOKING TEMPLATE 1: SUNFLOWERS & NATURE JOY (GET WELL / THINKING OF YOU / FRIENDSHIP)
  {
    id: 'nat_sunflower_field',
    title: 'Sunlit Meadow & Golden Sunflowers',
    occasion: 'getwell',
    tag: 'Nature & Sunshine',
    keywords: ['sunflower', 'field', 'nature', 'meadow', 'sunshine', 'golden hour', 'natural', 'warm', 'get well', 'thinking of you', 'friendship', 'cheer', 'bright'],
    description: 'Natural sunlit sunflower meadow photography framed with gentle encouraging wishes',
    design: {
      occasion: 'getwell',
      backgroundColor: '#fefce8',
      backgroundImage: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'acoustic',
      elements: [
        { id: 'nsf1', type: 'text', x: 50, y: 28, rotation: 0, zIndex: 1, text: 'SENDING YOU SUNSHINE', fontFamily: 'font-serif', fontSize: 32, color: '#78350f', align: 'center', bold: true },
        { id: 'nsf2', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 2, text: 'May your day be as bright, warm, and uplifting as a meadow in full bloom.', fontFamily: 'font-sans', fontSize: 15, color: '#451a03', align: 'center' }
      ]
    }
  },

  // NATURAL LOOKING TEMPLATE 2: CHERRY BLOSSOMS & SPRINGTIME (BIRTHDAY / MOTHERS DAY)
  {
    id: 'nat_cherry_blossom',
    title: 'Springtime Cherry Blossom',
    occasion: 'birthday',
    tag: 'Spring Floral Nature',
    keywords: ['cherry blossom', 'sakura', 'spring', 'flowers', 'pink', 'soft', 'nature', 'floral', 'natural', 'peaceful', 'japan', 'calm'],
    description: 'Soft pink sakura blossom branches basking in natural morning light',
    design: {
      occasion: 'birthday',
      backgroundColor: '#fff1f2',
      backgroundImage: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'peaceful',
      elements: [
        { id: 'ncb1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'Wishing You Joy & Renewal', fontFamily: 'font-vibes', fontSize: 38, color: '#881337', align: 'center' },
        { id: 'ncb2', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 2, text: 'May this new season of your life bring gentle blooms, laughter, and serene happiness.', fontFamily: 'font-sans', fontSize: 15, color: '#4c0519', align: 'center' }
      ]
    }
  },

  // NATURAL LOOKING TEMPLATE 3: MOUNTAIN ALPS & ADVENTURE (CONGRATULATIONS / MILESTONE)
  {
    id: 'nat_mountain_adventure',
    title: 'Serene Alpine Horizon',
    occasion: 'congratulations',
    tag: 'Mountain & Adventure',
    keywords: ['mountain', 'alpine', 'peak', 'hiking', 'adventure', 'nature', 'landscape', 'horizon', 'sky', 'freedom', 'achievement', 'success', 'outdoors'],
    description: 'Majestic sunlit mountain peaks above misty valleys for heroic milestones',
    design: {
      occasion: 'congratulations',
      backgroundColor: '#f0f9ff',
      backgroundImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'congratulations',
      elements: [
        { id: 'nma1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'NO MOUNTAIN TOO HIGH', fontFamily: 'font-cinzel', fontSize: 30, color: '#ffffff', align: 'center', bold: true },
        { id: 'nma2', type: 'text', x: 50, y: 70, rotation: 0, zIndex: 2, text: 'So proud of your incredible dedication and perseverance. Keep climbing higher and inspiring us all!', fontFamily: 'font-sans', fontSize: 15, color: '#f0f9ff', align: 'center' }
      ]
    }
  },

  // NATURAL LOOKING TEMPLATE 4: COZY COFFEE & BOOK (THANK YOU / FRIENDS / APPRECIATION)
  {
    id: 'nat_cozy_coffee',
    title: 'Cozy Coffee & Gratitude',
    occasion: 'thankyou',
    tag: 'Cozy Life & Coffee',
    keywords: ['coffee', 'latte', 'cozy', 'warmth', 'autumn', 'rustic', 'book', 'wood', 'natural', 'home', 'friends', 'thanks', 'gratitude'],
    description: 'Warm steaming coffee mug on rustic wooden table with soft morning lighting',
    design: {
      occasion: 'thankyou',
      backgroundColor: '#fef3c7',
      backgroundImage: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'thankyou',
      elements: [
        { id: 'ncc1', type: 'text', x: 50, y: 26, rotation: 0, zIndex: 1, text: 'WARM THANKS TO YOU', fontFamily: 'font-serif', fontSize: 32, color: '#451a03', align: 'center', bold: true },
        { id: 'ncc2', type: 'text', x: 50, y: 70, rotation: 0, zIndex: 2, text: 'For your comforting presence, warm heart, and quiet support. Truly grateful for you!', fontFamily: 'font-sans', fontSize: 15, color: '#78350f', align: 'center' }
      ]
    }
  },

  // NATURAL LOOKING TEMPLATE 5: OCEAN WAVE & TROPICAL SUNSET (ANNIVERSARY / BIRTHDAY / ROMANCE)
  {
    id: 'nat_ocean_sunset',
    title: 'Ocean Sunset Horizon',
    occasion: 'anniversary',
    tag: 'Coastal & Ocean Nature',
    keywords: ['ocean', 'sea', 'beach', 'sunset', 'waves', 'water', 'coastal', 'nature', 'peaceful', 'calm', 'romantic', 'golden hour'],
    description: 'Breathtaking golden ocean horizon with gentle incoming surf waves',
    design: {
      occasion: 'anniversary',
      backgroundColor: '#0f172a',
      backgroundImage: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'anniversary',
      elements: [
        { id: 'nos1', type: 'text', x: 50, y: 28, rotation: 0, zIndex: 1, text: 'Forever & Always', fontFamily: 'font-vibes', fontSize: 44, color: '#ffffff', align: 'center' },
        { id: 'nos2', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 2, text: 'Like the constant ocean tide, my love for you grows deeper with every passing day.', fontFamily: 'font-sans', fontSize: 15, color: '#f8fafc', align: 'center' }
      ]
    }
  },

  // NATURAL LOOKING TEMPLATE 6: PINE FOREST & MIST (GET WELL / PEACE / THINKING OF YOU)
  {
    id: 'nat_pine_forest',
    title: 'Misty Pine Forest Serenity',
    occasion: 'getwell',
    tag: 'Forest & Woodland',
    keywords: ['forest', 'pine trees', 'mist', 'woods', 'evergreen', 'nature', 'green', 'peaceful', 'quiet', 'calm', 'rest', 'healing', 'wilderness'],
    description: 'Tranquil misty evergreen forest path filled with fresh mountain air',
    design: {
      occasion: 'getwell',
      backgroundColor: '#f0fdf4',
      backgroundImage: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'landscape',
      musicTrack: 'peaceful',
      elements: [
        { id: 'npf1', type: 'text', x: 50, y: 28, rotation: 0, zIndex: 1, text: 'PEACE & RESTFUL HEALING', fontFamily: 'font-serif', fontSize: 30, color: '#064e3b', align: 'center', bold: true },
        { id: 'npf2', type: 'text', x: 50, y: 72, rotation: 0, zIndex: 2, text: 'Take all the quiet time you need to rest, recharge, and heal. Thinking of you fondly.', fontFamily: 'font-sans', fontSize: 15, color: '#047857', align: 'center' }
      ]
    }
  },

  // DEEPAWALI / DIWALI SPECIAL TEMPLATE
  {
    id: 'deepawali_golden_diya_blessings',
    title: 'Sacred Diwali Diya & Rangoli Blessings',
    occasion: 'custom',
    tag: 'Diwali Special',
    keywords: ['diwali', 'deepawali', 'diwali wishes', 'diya', 'rangoli', 'festival of lights', 'hindu festival', 'deepavali', 'happy diwali', 'light', 'prosperity'],
    description: 'Radiant golden clay diyas, auspicious rangoli patterns, and warm festive blessings for Shubh Deepawali',
    design: {
      occasion: 'custom',
      backgroundColor: '#1a0500',
      backgroundImage: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'portrait',
      musicTrack: 'meditation',
      elements: [
        { id: 'dw1', type: 'text', x: 50, y: 18, rotation: 0, zIndex: 1, text: 'SHUBH DEEPAWALI', fontFamily: 'font-cinzel', fontSize: 32, color: '#f59e0b', align: 'center', bold: true, textGlowColor: '#d97706', textGlowRadius: 15 },
        { id: 'dw2', type: 'text', x: 50, y: 46, rotation: 0, zIndex: 2, text: 'Festival of Lights & Prosperity', fontFamily: 'font-dancing', fontSize: 26, color: '#fef08a', align: 'center', bold: true },
        { id: 'dw3', type: 'text', x: 50, y: 76, rotation: 0, zIndex: 3, text: 'May the divine light of Deepawali illuminate your path with joy, wisdom, good health, and abundant prosperity!', fontFamily: 'font-sans', fontSize: 14, color: '#ffedd5', align: 'center' }
      ]
    }
  },
  {
    id: 'deepawali_sacred_lotus_rangoli',
    title: 'Sacred Rangoli & Terracotta Diyas',
    occasion: 'custom',
    tag: 'Diwali Festival of Lights',
    keywords: ['diwali', 'deepawali', 'rangoli', 'diya', 'festival of lights', 'hindu celebration', 'auspicious', 'blessings'],
    description: 'Intricate floral rangoli mandala bordered by flickering terracotta oil lamps with sitar harmonic chimes',
    design: {
      occasion: 'custom',
      backgroundColor: '#260800',
      backgroundImage: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'portrait',
      musicTrack: 'meditation',
      elements: [
        { id: 'slr1', type: 'text', x: 50, y: 16, rotation: 0, zIndex: 1, text: 'JOYOUS DEEPAWALI', fontFamily: 'font-cinzel', fontSize: 30, color: '#fbbf24', align: 'center', bold: true, textGlowColor: '#b45309', textGlowRadius: 12 },
        { id: 'slr2', type: 'text', x: 50, y: 42, rotation: 0, zIndex: 2, text: 'Light, Harmony & Abundance', fontFamily: 'font-dancing', fontSize: 24, color: '#fef08a', align: 'center', bold: true },
        { id: 'slr3', type: 'text', x: 50, y: 78, rotation: 0, zIndex: 3, text: 'May the sacred lamps burn bright in your doorway, welcoming serenity, health, and endless blessings into your family.', fontFamily: 'font-sans', fontSize: 13, color: '#ffedd5', align: 'center' }
      ]
    }
  },
  {
    id: 'deepawali_golden_sparklers',
    title: 'Royal Diya & Festive Sparklers',
    occasion: 'custom',
    tag: 'Diwali Celebration',
    keywords: ['diwali', 'deepawali', 'sparklers', 'fireworks', 'golden celebration', 'party', 'festival of lights'],
    description: 'Golden ambient sparkler trails and warm evening glow celebrating the joyous triumphs of Diwali',
    design: {
      occasion: 'custom',
      backgroundColor: '#170c02',
      backgroundImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'portrait',
      musicTrack: 'meditation',
      elements: [
        { id: 'dgs1', type: 'text', x: 50, y: 20, rotation: 0, zIndex: 1, text: 'SHINE BRIGHT THIS DIWALI', fontFamily: 'font-serif', fontSize: 28, color: '#fef3c7', align: 'center', bold: true },
        { id: 'dgs2', type: 'text', x: 50, y: 48, rotation: 0, zIndex: 2, text: 'Laughter, Sweets & Golden Memories', fontFamily: 'font-caveat', fontSize: 26, color: '#f59e0b', align: 'center', bold: true },
        { id: 'dgs3', type: 'text', x: 50, y: 76, rotation: 0, zIndex: 3, text: 'Wishing you a magnificent festival surrounded by cherished loved ones, delightful sweets, and boundless cheer!', fontFamily: 'font-sans', fontSize: 14, color: '#fef9c3', align: 'center' }
      ]
    }
  },
  {
    id: 'xmas_vintage_pine_wreath',
    title: 'Vintage Pine & Cinnamon Noel',
    occasion: 'christmas',
    tag: 'Cozy Christmas Hearth',
    keywords: ['christmas', 'vintage', 'wreath', 'pine', 'cinnamon', 'holiday', 'noel', 'cozy', 'winter'],
    description: 'Rustic dried orange slices, fresh evergreen boughs, and cinnamon sticks with traditional holiday cheer',
    design: {
      occasion: 'christmas',
      backgroundColor: '#142017',
      backgroundImage: 'https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'portrait',
      musicTrack: 'peaceful',
      elements: [
        { id: 'vpn1', type: 'text', x: 50, y: 18, rotation: 0, zIndex: 1, text: 'MERRY CHRISTMAS', fontFamily: 'font-cinzel', fontSize: 32, color: '#fef3c7', align: 'center', bold: true },
        { id: 'vpn2', type: 'text', x: 50, y: 46, rotation: 0, zIndex: 2, text: 'Peace & Good Will to All', fontFamily: 'font-dancing', fontSize: 24, color: '#86efac', align: 'center', bold: true },
        { id: 'vpn3', type: 'text', x: 50, y: 76, rotation: 0, zIndex: 3, text: 'May the quiet beauty of this holy season warm your heart and fill your home with laughter, gratitude, and peace.', fontFamily: 'font-sans', fontSize: 13, color: '#f0fdf4', align: 'center' }
      ]
    }
  },
  {
    id: 'bday_amber_noir_toast',
    title: 'Modern Noir & Golden Amber Toast',
    occasion: 'birthday',
    tag: 'Minimalist Elegance',
    keywords: ['birthday', 'noir', 'amber', 'toast', 'chic', 'minimalist', 'modern', 'cocktail', 'celebration'],
    description: 'Sophisticated amber glassware, candlelit ambiance, and contemporary serif typography for stylish birthdays',
    design: {
      occasion: 'birthday',
      backgroundColor: '#0c0a09',
      backgroundImage: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'portrait',
      musicTrack: 'acoustic',
      elements: [
        { id: 'ant1', type: 'text', x: 50, y: 22, rotation: 0, zIndex: 1, text: 'CHEERS TO ANOTHER YEAR', fontFamily: 'font-serif', fontSize: 28, color: '#fbbf24', align: 'center', bold: true },
        { id: 'ant2', type: 'text', x: 50, y: 50, rotation: 0, zIndex: 2, text: 'Happy Birthday to Someone Extraordinary', fontFamily: 'font-dancing', fontSize: 22, color: '#fef3c7', align: 'center' },
        { id: 'ant3', type: 'text', x: 50, y: 78, rotation: 0, zIndex: 3, text: 'Raising a glass to your brilliance, your laughter, and the remarkable year unfolding ahead. Have a fantastic celebration!', fontFamily: 'font-sans', fontSize: 13, color: '#e7e5e4', align: 'center' }
      ]
    }
  },
  {
    id: 'anniv_emerald_botanical',
    title: 'Emerald Botanical & Golden Vows',
    occasion: 'anniversary',
    tag: 'Timeless Romance',
    keywords: ['anniversary', 'emerald', 'botanical', 'gold', 'romance', 'wedding anniversary', 'couple', 'love'],
    description: 'Deep forest green botanicals and delicate golden script celebrating enduring devotion and love',
    design: {
      occasion: 'anniversary',
      backgroundColor: '#052e16',
      backgroundImage: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1200&q=80',
      aspectRatio: 'portrait',
      musicTrack: 'romantic',
      elements: [
        { id: 'aeb1', type: 'text', x: 50, y: 18, rotation: 0, zIndex: 1, text: 'CELEBRATING OUR LOVE', fontFamily: 'font-cinzel', fontSize: 28, color: '#fef08a', align: 'center', bold: true },
        { id: 'aeb2', type: 'text', x: 50, y: 44, rotation: 0, zIndex: 2, text: 'Every Day With You Is a Gift', fontFamily: 'font-dancing', fontSize: 26, color: '#bbf7d0', align: 'center', bold: true },
        { id: 'aeb3', type: 'text', x: 50, y: 76, rotation: 0, zIndex: 3, text: 'Thank you for every shared laugh, quiet conversation, and hand held through the years. Happy Anniversary, my love.', fontFamily: 'font-sans', fontSize: 13, color: '#f0fdf4', align: 'center' }
      ]
    }
  }
,
  {
    "id": "goodluck_zen_enso_horizons",
    "title": "Serene Horizon & Golden Fortune",
    "occasion": "goodluck",
    "tag": "Zen Horizon",
    "keywords": [
      "good luck",
      "fortune",
      "zen",
      "new beginnings",
      "golden",
      "courage",
      "mountain",
      "journey",
      "destiny",
      "adventure"
    ],
    "description": "Misty dawn mountain peaks with minimalist golden Roman typography celebrating quiet courage and grand new beginnings",
    "design": {
      "occasion": "goodluck",
      "backgroundColor": "#0a1128",
      "backgroundImage": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      "backgroundImageOpacity": 75,
      "borderStyle": "solid",
      "borderColor": "#fef08a",
      "borderWidth": 1,
      "borderRadius": 12,
      "aspectRatio": "portrait",
      "musicTrack": "goodluck",
      "elements": [
        {
          "id": "gzh1",
          "type": "text",
          "x": 50,
          "y": 18,
          "rotation": 0,
          "zIndex": 1,
          "text": "NEW HORIZONS AWAIT",
          "fontFamily": "font-cinzel",
          "fontSize": 24,
          "color": "#fef08a",
          "align": "center",
          "bold": true
        },
        {
          "id": "gzh2",
          "type": "text",
          "x": 50,
          "y": 44,
          "rotation": 0,
          "zIndex": 2,
          "text": "May Courage Guide Every Step",
          "fontFamily": "font-dancing",
          "fontSize": 32,
          "color": "#ffffff",
          "align": "center",
          "bold": true
        },
        {
          "id": "gzh3",
          "type": "text",
          "x": 50,
          "y": 76,
          "rotation": 0,
          "zIndex": 3,
          "text": "Every grand journey begins with quiet courage. Walk boldly into this new chapter knowing that remarkable things lie ahead.",
          "fontFamily": "font-sans",
          "fontSize": 13,
          "color": "#e2e8f0",
          "align": "center"
        }
      ]
    }
  },
  {
    "id": "goodluck_summit_golden_ascent",
    "title": "Summit of Triumph & Ambition",
    "occasion": "goodluck",
    "tag": "Alpine Ascent",
    "keywords": [
      "good luck",
      "success",
      "summit",
      "ambition",
      "achievement",
      "new venture",
      "opportunity",
      "interview",
      "exam",
      "courage"
    ],
    "description": "Golden sunburst over alpine peaks with bold typography inspiring summit-bound ambitions and career breakthroughs",
    "design": {
      "occasion": "goodluck",
      "backgroundColor": "#1c1917",
      "backgroundImage": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
      "backgroundImageOpacity": 85,
      "borderStyle": "solid",
      "borderColor": "#fbbf24",
      "borderWidth": 2,
      "borderRadius": 8,
      "aspectRatio": "landscape",
      "musicTrack": "congratulations",
      "elements": [
        {
          "id": "sga1",
          "type": "text",
          "x": 50,
          "y": 18,
          "rotation": 0,
          "zIndex": 1,
          "text": "CHASING GREATNESS",
          "fontFamily": "font-josefin",
          "fontSize": 24,
          "color": "#fbbf24",
          "align": "center",
          "bold": true
        },
        {
          "id": "sga2",
          "type": "text",
          "x": 50,
          "y": 42,
          "rotation": 0,
          "zIndex": 2,
          "text": "You Were Built for the Climb",
          "fontFamily": "font-vibes",
          "fontSize": 36,
          "color": "#ffffff",
          "align": "center"
        },
        {
          "id": "sga3",
          "type": "text",
          "x": 50,
          "y": 74,
          "rotation": 0,
          "zIndex": 3,
          "text": "Trust your preparation, embrace the challenge, and reach the peaks you have worked so hard for. Best of luck on this incredible new venture!",
          "fontFamily": "font-sans",
          "fontSize": 14,
          "color": "#f5f5f4",
          "align": "center"
        }
      ]
    }
  },
  {
    "id": "graduation_crimson_ivy_distinction",
    "title": "Crimson Honor & Ivy Distinction",
    "occasion": "graduation",
    "tag": "Academic Distinction",
    "keywords": [
      "graduation",
      "graduate",
      "degree",
      "honor",
      "academic",
      "distinction",
      "achievement",
      "commencement",
      "university",
      "college"
    ],
    "description": "Stately library architecture and warm amber lighting honoring academic perseverance and high scholarly honors",
    "design": {
      "occasion": "graduation",
      "backgroundColor": "#1e1b4b",
      "backgroundImage": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80",
      "backgroundImageOpacity": 80,
      "borderStyle": "double",
      "borderColor": "#fcd34d",
      "borderWidth": 3,
      "borderRadius": 16,
      "aspectRatio": "portrait",
      "musicTrack": "graduation",
      "elements": [
        {
          "id": "cid1",
          "type": "text",
          "x": 50,
          "y": 18,
          "rotation": 0,
          "zIndex": 1,
          "text": "CLASS OF DISTINCTION",
          "fontFamily": "font-cinzel",
          "fontSize": 24,
          "color": "#fde68a",
          "align": "center",
          "bold": true
        },
        {
          "id": "cid2",
          "type": "text",
          "x": 50,
          "y": 42,
          "rotation": 0,
          "zIndex": 2,
          "text": "Honoring Your Dedication & Brilliance",
          "fontFamily": "font-vibes",
          "fontSize": 32,
          "color": "#ffffff",
          "align": "center"
        },
        {
          "id": "cid3",
          "type": "text",
          "x": 50,
          "y": 74,
          "rotation": 0,
          "zIndex": 3,
          "text": "Years of late nights, relentless focus, and passion have culminated in this magnificent milestone. The future belongs to those who dare to learn.",
          "fontFamily": "font-serif",
          "fontSize": 14,
          "color": "#e0e7ff",
          "align": "center"
        }
      ]
    }
  },
  {
    "id": "graduation_starlight_pioneer",
    "title": "Infinite Constellations & The Bold Future",
    "occasion": "graduation",
    "tag": "Future Pioneer",
    "keywords": [
      "graduation",
      "future",
      "diploma",
      "pioneer",
      "cap and gown",
      "celebrate",
      "master",
      "phd",
      "graduate",
      "success"
    ],
    "description": "Modern twilight horizon backdrop with sleek geometric typography celebrating tomorrow's visionary leaders",
    "design": {
      "occasion": "graduation",
      "backgroundColor": "#0f172a",
      "backgroundImage": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80",
      "backgroundImageOpacity": 85,
      "borderStyle": "solid",
      "borderColor": "#38bdf8",
      "borderWidth": 1,
      "borderRadius": 14,
      "aspectRatio": "square",
      "musicTrack": "graduation",
      "elements": [
        {
          "id": "gsp1",
          "type": "text",
          "x": 50,
          "y": 16,
          "rotation": 0,
          "zIndex": 1,
          "text": "COMMENCEMENT",
          "fontFamily": "font-josefin",
          "fontSize": 16,
          "color": "#38bdf8",
          "align": "center",
          "bold": true
        },
        {
          "id": "gsp2",
          "type": "text",
          "x": 50,
          "y": 42,
          "rotation": 0,
          "zIndex": 2,
          "text": "Today a Graduate, Tomorrow a Leader",
          "fontFamily": "font-dancing",
          "fontSize": 30,
          "color": "#ffffff",
          "align": "center",
          "bold": true
        },
        {
          "id": "gsp3",
          "type": "text",
          "x": 50,
          "y": 76,
          "rotation": 0,
          "zIndex": 3,
          "text": "Take pride in how far you have come, have faith in how far you can go, and enjoy every single moment of this proud achievement.",
          "fontFamily": "font-sans",
          "fontSize": 13,
          "color": "#cbd5e1",
          "align": "center"
        }
      ]
    }
  },
  {
    "id": "sympathy_ocean_solace_remembrance",
    "title": "Tides of Solace & Timeless Memory",
    "occasion": "sympathy",
    "tag": "Quiet Solace",
    "keywords": [
      "sympathy",
      "condolences",
      "solace",
      "remembrance",
      "peace",
      "comfort",
      "thinking of you",
      "memory",
      "loss",
      "grief"
    ],
    "description": "Gentle dawn tide and soft pastel sky offering tranquil comfort, deep empathy, and loving remembrance",
    "design": {
      "occasion": "sympathy",
      "backgroundColor": "#0c1a2e",
      "backgroundImage": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
      "backgroundImageOpacity": 75,
      "borderStyle": "solid",
      "borderColor": "#94a3b8",
      "borderWidth": 1,
      "borderRadius": 12,
      "aspectRatio": "portrait",
      "musicTrack": "piano",
      "elements": [
        {
          "id": "sos1",
          "type": "text",
          "x": 50,
          "y": 18,
          "rotation": 0,
          "zIndex": 1,
          "text": "WITH HEARTFELT SYMPATHY",
          "fontFamily": "font-serif",
          "fontSize": 22,
          "color": "#cbd5e1",
          "align": "center",
          "bold": true
        },
        {
          "id": "sos2",
          "type": "text",
          "x": 50,
          "y": 42,
          "rotation": 0,
          "zIndex": 2,
          "text": "Held Forever in Gentle Memory",
          "fontFamily": "font-vibes",
          "fontSize": 30,
          "color": "#ffffff",
          "align": "center"
        },
        {
          "id": "sos3",
          "type": "text",
          "x": 50,
          "y": 74,
          "rotation": 0,
          "zIndex": 3,
          "text": "May you find comfort in the love that surrounds you and peace in the treasured memories that will forever remain in your heart.",
          "fontFamily": "font-serif",
          "fontSize": 14,
          "color": "#f1f5f9",
          "align": "center",
          "italic": true
        }
      ]
    }
  },
  {
    "id": "sympathy_candlelit_serenity",
    "title": "Luminous Remembrance & Gentle Warmth",
    "occasion": "sympathy",
    "tag": "Sacred Peace",
    "keywords": [
      "sympathy",
      "condolence",
      "peace",
      "warmth",
      "bereavement",
      "candle",
      "loving memory",
      "thinking of you",
      "comfort"
    ],
    "description": "Warm glowing candlelight and serene twilight hues wrapping grieving hearts in soft solace and everlasting honor",
    "design": {
      "occasion": "sympathy",
      "backgroundColor": "#18181b",
      "backgroundImage": "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1200&q=80",
      "backgroundImageOpacity": 80,
      "borderStyle": "solid",
      "borderColor": "#d4d4d8",
      "borderWidth": 1,
      "borderRadius": 10,
      "aspectRatio": "square",
      "musicTrack": "piano",
      "elements": [
        {
          "id": "scs1",
          "type": "text",
          "x": 50,
          "y": 16,
          "rotation": 0,
          "zIndex": 1,
          "text": "IN LOVING REMEMBRANCE",
          "fontFamily": "font-cinzel",
          "fontSize": 18,
          "color": "#d4d4d8",
          "align": "center",
          "bold": true
        },
        {
          "id": "scs2",
          "type": "text",
          "x": 50,
          "y": 42,
          "rotation": 0,
          "zIndex": 2,
          "text": "Those We Hold in Our Hearts Live Forever",
          "fontFamily": "font-vibes",
          "fontSize": 26,
          "color": "#fef08a",
          "align": "center"
        },
        {
          "id": "scs3",
          "type": "text",
          "x": 50,
          "y": 74,
          "rotation": 0,
          "zIndex": 3,
          "text": "Sending you unwavering strength, gentle warmth, and deepest condolences during this tender time of reflection.",
          "fontFamily": "font-sans",
          "fontSize": 13,
          "color": "#e4e4e7",
          "align": "center"
        }
      ]
    }
  },
  {
    "id": "anniversary_midnight_velvet_romance",
    "title": "Midnight Velvet & Starlit Devotion",
    "occasion": "anniversary",
    "tag": "Velvet Romance",
    "keywords": [
      "anniversary",
      "romance",
      "valentine",
      "valentines",
      "love",
      "couple",
      "forever",
      "midnight",
      "roses",
      "devotion",
      "sweetheart"
    ],
    "description": "Lush dark crimson petals and starlit ambiance expressing eternal devotion and passionate romance",
    "design": {
      "occasion": "anniversary",
      "backgroundColor": "#2e0814",
      "backgroundImage": "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1200&q=80",
      "backgroundImageOpacity": 80,
      "borderStyle": "solid",
      "borderColor": "#fda4af",
      "borderWidth": 1,
      "borderRadius": 16,
      "aspectRatio": "portrait",
      "musicTrack": "anniversary",
      "elements": [
        {
          "id": "mvr1",
          "type": "text",
          "x": 50,
          "y": 18,
          "rotation": 0,
          "zIndex": 1,
          "text": "ETERNAL LOVE & DEVOTION",
          "fontFamily": "font-cinzel",
          "fontSize": 22,
          "color": "#fda4af",
          "align": "center",
          "bold": true
        },
        {
          "id": "mvr2",
          "type": "text",
          "x": 50,
          "y": 44,
          "rotation": 0,
          "zIndex": 2,
          "text": "You Are My Heart's True Home",
          "fontFamily": "font-vibes",
          "fontSize": 34,
          "color": "#fff1f2",
          "align": "center"
        },
        {
          "id": "mvr3",
          "type": "text",
          "x": 50,
          "y": 76,
          "rotation": 0,
          "zIndex": 3,
          "text": "Every sunrise is sweeter and every quiet moment richer because I get to walk through this life by your side. Happy Anniversary, my whole world.",
          "fontFamily": "font-serif",
          "fontSize": 14,
          "color": "#ffe4e6",
          "align": "center"
        }
      ]
    }
  },
  {
    "id": "anniversary_parisian_bistro_love",
    "title": "Golden Hour Rendezvous & Sweet Romance",
    "occasion": "anniversary",
    "tag": "Parisian Romance",
    "keywords": [
      "anniversary",
      "valentine",
      "valentines",
      "date night",
      "romance",
      "love story",
      "couples",
      "champagne",
      "celebration"
    ],
    "description": "Golden hour European terrace cafe setting celebrating hand-in-hand adventures and true romantic companionship",
    "design": {
      "occasion": "anniversary",
      "backgroundColor": "#1c1917",
      "backgroundImage": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80",
      "backgroundImageOpacity": 85,
      "borderStyle": "double",
      "borderColor": "#fde047",
      "borderWidth": 2,
      "borderRadius": 12,
      "aspectRatio": "landscape",
      "musicTrack": "anniversary",
      "elements": [
        {
          "id": "pbl1",
          "type": "text",
          "x": 50,
          "y": 18,
          "rotation": 0,
          "zIndex": 1,
          "text": "CELEBRATING OUR BEAUTIFUL STORY",
          "fontFamily": "font-josefin",
          "fontSize": 20,
          "color": "#fde047",
          "align": "center",
          "bold": true
        },
        {
          "id": "pbl2",
          "type": "text",
          "x": 50,
          "y": 42,
          "rotation": 0,
          "zIndex": 2,
          "text": "To a Lifetime of Hand-in-Hand Adventures",
          "fontFamily": "font-vibes",
          "fontSize": 36,
          "color": "#ffffff",
          "align": "center"
        },
        {
          "id": "pbl3",
          "type": "text",
          "x": 50,
          "y": 74,
          "rotation": 0,
          "zIndex": 3,
          "text": "From our first whispered hello to all the cherished chapters we have written together — I love you more with every passing day.",
          "fontFamily": "font-sans",
          "fontSize": 13,
          "color": "#fef08a",
          "align": "center"
        }
      ]
    }
  },
  {
    "id": "wedding_tuscany_olive_grove_vows",
    "title": "Tuscan Olive Grove & Golden Vows",
    "occasion": "wedding",
    "tag": "Tuscan Nuptials",
    "keywords": [
      "wedding",
      "nuptials",
      "marriage",
      "bride",
      "groom",
      "olive grove",
      "tuscany",
      "vows",
      "ceremony",
      "everlasting",
      "love"
    ],
    "description": "Sun-dappled rustic olive grove and golden calligraphy celebrating a sacred lifelong covenant of devotion",
    "design": {
      "occasion": "wedding",
      "backgroundColor": "#14231b",
      "backgroundImage": "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
      "backgroundImageOpacity": 85,
      "borderStyle": "solid",
      "borderColor": "#86efac",
      "borderWidth": 1,
      "borderRadius": 12,
      "aspectRatio": "landscape",
      "musicTrack": "wedding",
      "elements": [
        {
          "id": "tog1",
          "type": "text",
          "x": 50,
          "y": 18,
          "rotation": 0,
          "zIndex": 1,
          "text": "TWO HEARTS, ONE PROMISE",
          "fontFamily": "font-cinzel",
          "fontSize": 22,
          "color": "#bbf7d0",
          "align": "center",
          "bold": true
        },
        {
          "id": "tog2",
          "type": "text",
          "x": 50,
          "y": 42,
          "rotation": 0,
          "zIndex": 2,
          "text": "A Lifetime of Wonder Begins Today",
          "fontFamily": "font-vibes",
          "fontSize": 38,
          "color": "#ffffff",
          "align": "center"
        },
        {
          "id": "tog3",
          "type": "text",
          "x": 50,
          "y": 74,
          "rotation": 0,
          "zIndex": 3,
          "text": "May your wedding day be filled with pure joy, and may the years ahead bring deepening companionship, endless laughter, and boundless love.",
          "fontFamily": "font-serif",
          "fontSize": 14,
          "color": "#dcfce7",
          "align": "center"
        }
      ]
    }
  },
  {
    "id": "wedding_pearl_botanical_elegance",
    "title": "Ivory Lace & Wild Eucalyptus",
    "occasion": "wedding",
    "tag": "Ivory Botanical",
    "keywords": [
      "wedding",
      "marriage",
      "blessings",
      "newlyweds",
      "ivory",
      "lace",
      "eucalyptus",
      "vows",
      "ceremony"
    ],
    "description": "Soft ivory silk and fresh eucalyptus foliage framing heartfelt blessings for newly joined hearts",
    "design": {
      "occasion": "wedding",
      "backgroundColor": "#1c1917",
      "backgroundImage": "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80",
      "backgroundImageOpacity": 80,
      "borderStyle": "solid",
      "borderColor": "#e2e8f0",
      "borderWidth": 2,
      "borderRadius": 16,
      "aspectRatio": "portrait",
      "musicTrack": "wedding",
      "elements": [
        {
          "id": "pbe1",
          "type": "text",
          "x": 50,
          "y": 18,
          "rotation": 0,
          "zIndex": 1,
          "text": "CELEBRATING YOUR SACRED UNION",
          "fontFamily": "font-cinzel",
          "fontSize": 22,
          "color": "#f8fafc",
          "align": "center",
          "bold": true
        },
        {
          "id": "pbe2",
          "type": "text",
          "x": 50,
          "y": 44,
          "rotation": 0,
          "zIndex": 2,
          "text": "Warmest Blessings to the Newlyweds",
          "fontFamily": "font-vibes",
          "fontSize": 32,
          "color": "#fde047",
          "align": "center"
        },
        {
          "id": "pbe3",
          "type": "text",
          "x": 50,
          "y": 76,
          "rotation": 0,
          "zIndex": 3,
          "text": "As you step into this gorgeous new chapter together, may each day bring you new reasons to smile, cherish, and adore each other.",
          "fontFamily": "font-sans",
          "fontSize": 13,
          "color": "#f1f5f9",
          "align": "center"
        }
      ]
    }
  },
  {
    "id": "mothersday_peony_maternal_grace",
    "title": "Blush Peony & Gentle Maternal Grace",
    "occasion": "mothersday",
    "tag": "Maternal Grace",
    "keywords": [
      "mothers day",
      "mother",
      "mom",
      "mama",
      "peony",
      "blush",
      "gratitude",
      "unconditional love",
      "family",
      "parents"
    ],
    "description": "Delicate pink peony blossoms kissed by morning sunlight conveying boundless appreciation for a mother's tender heart",
    "design": {
      "occasion": "mothersday",
      "backgroundColor": "#3b0718",
      "backgroundImage": "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=80",
      "backgroundImageOpacity": 80,
      "borderStyle": "solid",
      "borderColor": "#fbcfe8",
      "borderWidth": 1,
      "borderRadius": 18,
      "aspectRatio": "portrait",
      "musicTrack": "gentle",
      "elements": [
        {
          "id": "pmg1",
          "type": "text",
          "x": 50,
          "y": 18,
          "rotation": 0,
          "zIndex": 1,
          "text": "HONORING AN EXTRAORDINARY MOTHER",
          "fontFamily": "font-cinzel",
          "fontSize": 20,
          "color": "#fbcfe8",
          "align": "center",
          "bold": true
        },
        {
          "id": "pmg2",
          "type": "text",
          "x": 50,
          "y": 44,
          "rotation": 0,
          "zIndex": 2,
          "text": "Your Love Shapes Our Whole World",
          "fontFamily": "font-vibes",
          "fontSize": 34,
          "color": "#fff1f2",
          "align": "center"
        },
        {
          "id": "pmg3",
          "type": "text",
          "x": 50,
          "y": 76,
          "rotation": 0,
          "zIndex": 3,
          "text": "Thank you for the countless selfless sacrifices, warm hugs, comforting words, and endless wisdom. Wishing you a day as wonderfully beautiful as you are.",
          "fontFamily": "font-serif",
          "fontSize": 14,
          "color": "#ffe4e6",
          "align": "center"
        }
      ]
    }
  },
  {
    "id": "mothersday_sunlit_wildflower_haven",
    "title": "Sunlit Wildflowers & Golden Haven",
    "occasion": "mothersday",
    "tag": "Wildflower Haven",
    "keywords": [
      "mothers day",
      "mother",
      "mom",
      "wildflowers",
      "spring",
      "haven",
      "warmth",
      "sunlight",
      "mama",
      "love"
    ],
    "description": "Golden sunlit wildflower meadow celebrating the light, laughter, and nurturing haven a mother brings to home",
    "design": {
      "occasion": "mothersday",
      "backgroundColor": "#1c1917",
      "backgroundImage": "https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?auto=format&fit=crop&w=1200&q=80",
      "backgroundImageOpacity": 80,
      "borderStyle": "solid",
      "borderColor": "#fef08a",
      "borderWidth": 2,
      "borderRadius": 12,
      "aspectRatio": "landscape",
      "musicTrack": "gentle",
      "elements": [
        {
          "id": "mwh1",
          "type": "text",
          "x": 50,
          "y": 18,
          "rotation": 0,
          "zIndex": 1,
          "text": "WITH ENDLESS LOVE & GRATITUDE",
          "fontFamily": "font-josefin",
          "fontSize": 20,
          "color": "#fef08a",
          "align": "center",
          "bold": true
        },
        {
          "id": "mwh2",
          "type": "text",
          "x": 50,
          "y": 42,
          "rotation": 0,
          "zIndex": 2,
          "text": "To the Heart and Soul of Our Family",
          "fontFamily": "font-dancing",
          "fontSize": 34,
          "color": "#ffffff",
          "align": "center",
          "bold": true
        },
        {
          "id": "mwh3",
          "type": "text",
          "x": 50,
          "y": 74,
          "rotation": 0,
          "zIndex": 3,
          "text": "Your gentle guidance, unwavering support, and endless kindness make everything brighter. Happy Mother's Day with all our love!",
          "fontFamily": "font-sans",
          "fontSize": 13,
          "color": "#fef9c3",
          "align": "center"
        }
      ]
    }
  },
  {
    "id": "congratulations_starlight_nursery_miracle",
    "title": "Starlight Nursery & Welcome Little Miracle",
    "occasion": "congratulations",
    "tag": "New Arrival",
    "keywords": [
      "congratulations",
      "baby",
      "new baby",
      "newborn",
      "miracle",
      "nursery",
      "starlight",
      "parents",
      "welcome little one"
    ],
    "description": "Dreamy starlit clouds and tender pastel script celebrating the arrival of a precious new bundle of joy",
    "design": {
      "occasion": "congratulations",
      "backgroundColor": "#0f172a",
      "backgroundImage": "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1200&q=80",
      "backgroundImageOpacity": 80,
      "borderStyle": "solid",
      "borderColor": "#fed7aa",
      "borderWidth": 1,
      "borderRadius": 14,
      "aspectRatio": "portrait",
      "musicTrack": "congratulations",
      "elements": [
        {
          "id": "snm1",
          "type": "text",
          "x": 50,
          "y": 18,
          "rotation": 0,
          "zIndex": 1,
          "text": "WELCOME TO THE WORLD",
          "fontFamily": "font-josefin",
          "fontSize": 22,
          "color": "#fde68a",
          "align": "center",
          "bold": true
        },
        {
          "id": "snm2",
          "type": "text",
          "x": 50,
          "y": 44,
          "rotation": 0,
          "zIndex": 2,
          "text": "A Little Star Has Arrived",
          "fontFamily": "font-dancing",
          "fontSize": 32,
          "color": "#ffffff",
          "align": "center",
          "bold": true
        },
        {
          "id": "snm3",
          "type": "text",
          "x": 50,
          "y": 76,
          "rotation": 0,
          "zIndex": 3,
          "text": "Congratulations on the arrival of your sweet baby! May your home be filled with tiny toes, sweet giggles, and boundless love.",
          "fontFamily": "font-sans",
          "fontSize": 13,
          "color": "#e2e8f0",
          "align": "center"
        }
      ]
    }
  },
  {
    "id": "congratulations_highland_whiskey_honor",
    "title": "Highland Oak & Distinguished Wisdom",
    "occasion": "congratulations",
    "tag": "Distinguished Honor",
    "keywords": [
      "congratulations",
      "father",
      "fathers day",
      "dad",
      "mentor",
      "wisdom",
      "oak",
      "distinguished",
      "milestone",
      "honor",
      "leadership"
    ],
    "description": "Rich amber oak tones and timeless Roman typography honoring enduring wisdom, strength, and milestone achievements",
    "design": {
      "occasion": "congratulations",
      "backgroundColor": "#1c120c",
      "backgroundImage": "https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&w=1200&q=80",
      "backgroundImageOpacity": 85,
      "borderStyle": "solid",
      "borderColor": "#f59e0b",
      "borderWidth": 2,
      "borderRadius": 10,
      "aspectRatio": "portrait",
      "musicTrack": "congratulations",
      "elements": [
        {
          "id": "hwh1",
          "type": "text",
          "x": 50,
          "y": 18,
          "rotation": 0,
          "zIndex": 1,
          "text": "CELEBRATING A TRUE CORNERSTONE",
          "fontFamily": "font-cinzel",
          "fontSize": 22,
          "color": "#fde68a",
          "align": "center",
          "bold": true
        },
        {
          "id": "hwh2",
          "type": "text",
          "x": 50,
          "y": 44,
          "rotation": 0,
          "zIndex": 2,
          "text": "Strength, Honor & Enduring Wisdom",
          "fontFamily": "font-serif",
          "fontSize": 28,
          "color": "#ffffff",
          "align": "center",
          "bold": true
        },
        {
          "id": "hwh3",
          "type": "text",
          "x": 50,
          "y": 76,
          "rotation": 0,
          "zIndex": 3,
          "text": "For every steady hand, patient lesson, and unwavering source of guidance through life's triumphs and trials. Here's to you and all that you stand for!",
          "fontFamily": "font-sans",
          "fontSize": 13,
          "color": "#fef3c7",
          "align": "center"
        }
      ]
    }
  },
  {
    "id": "birthday_kyoto_lantern_festival",
    "title": "Kyoto Lantern Festival & Golden Twilight",
    "occasion": "birthday",
    "tag": "Kyoto Glow",
    "keywords": [
      "birthday",
      "kyoto",
      "lanterns",
      "golden",
      "twilight",
      "celebration",
      "festive",
      "lights",
      "japan",
      "wishes"
    ],
    "description": "Warm glowing traditional lanterns lining historic twilight streets celebrating another luminous year of life",
    "design": {
      "occasion": "birthday",
      "backgroundColor": "#1e130c",
      "backgroundImage": "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
      "backgroundImageOpacity": 80,
      "borderStyle": "solid",
      "borderColor": "#f97316",
      "borderWidth": 2,
      "borderRadius": 14,
      "aspectRatio": "portrait",
      "musicTrack": "birthday",
      "elements": [
        {
          "id": "klf1",
          "type": "text",
          "x": 50,
          "y": 18,
          "rotation": 0,
          "zIndex": 1,
          "text": "SHINE BRIGHT THIS YEAR",
          "fontFamily": "font-cinzel",
          "fontSize": 22,
          "color": "#fed7aa",
          "align": "center",
          "bold": true
        },
        {
          "id": "klf2",
          "type": "text",
          "x": 50,
          "y": 44,
          "rotation": 0,
          "zIndex": 2,
          "text": "Happy Birthday Wishes",
          "fontFamily": "font-vibes",
          "fontSize": 38,
          "color": "#ffffff",
          "align": "center"
        },
        {
          "id": "klf3",
          "type": "text",
          "x": 50,
          "y": 76,
          "rotation": 0,
          "zIndex": 3,
          "text": "May this coming year illuminate your path with joy, exciting new adventures, and peace in every step. Wishing you the happiest of birthdays!",
          "fontFamily": "font-sans",
          "fontSize": 13,
          "color": "#ffedd5",
          "align": "center"
        }
      ]
    }
  }
,
  {
    "id": "valentine_midnight_velvet_roses",
    "title": "Midnight Velvet & Eternal Valentine",
    "occasion": "anniversary",
    "tag": "Valentine Romance",
    "keywords": [
      "valentine",
      "valentines",
      "valentine day",
      "valentines day",
      "love",
      "romance",
      "couple",
      "forever",
      "heartfelt",
      "sweetheart",
      "roses",
      "devotion",
      "candlelight",
      "passion"
    ],
    "description": "Deep velvety red roses illuminated by soft romantic candlelight with golden script honoring true passion and devotion",
    "design": {
      "occasion": "anniversary",
      "backgroundColor": "#1f050b",
      "backgroundImage": "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1200&q=85",
      "backgroundImageOpacity": 80,
      "borderStyle": "solid",
      "borderColor": "#fda4af",
      "borderWidth": 1.5,
      "borderRadius": 16,
      "aspectRatio": "portrait",
      "musicTrack": "romantic",
      "elements": [
        {
          "id": "vlr_stk1",
          "type": "sticker",
          "name": "Twin Floating Romantic Hearts",
          "src": "/assets/graphics/love/love_icon_05.png",
          "x": 50,
          "y": 20,
          "width": 52,
          "height": 52,
          "rotation": 0,
          "zIndex": 2
        },
        {
          "id": "vlr_txt1",
          "type": "text",
          "x": 50,
          "y": 36,
          "rotation": 0,
          "zIndex": 3,
          "text": "HAPPY VALENTINE'S DAY",
          "fontFamily": "font-cinzel",
          "fontSize": 22,
          "color": "#fecdd3",
          "align": "center",
          "bold": true
        },
        {
          "id": "vlr_txt2",
          "type": "text",
          "x": 50,
          "y": 52,
          "rotation": 0,
          "zIndex": 4,
          "text": "You Have My Whole Heart, Forever",
          "fontFamily": "font-vibes",
          "fontSize": 34,
          "color": "#ffffff",
          "align": "center"
        },
        {
          "id": "vlr_txt3",
          "type": "text",
          "x": 50,
          "y": 78,
          "rotation": 0,
          "zIndex": 5,
          "text": "From the quietest whispered moments to life's grandest adventures, loving you is the sweetest blessing of my days. Happy Valentine's Day, my whole world.",
          "fontFamily": "font-serif",
          "fontSize": 14,
          "color": "#ffe4e6",
          "align": "center"
        }
      ]
    }
  },
  {
    "id": "girlfriend_starlit_peonies_magic",
    "title": "Starlit Whispers & My Beautiful Girlfriend",
    "occasion": "anniversary",
    "tag": "Dearest Girlfriend",
    "keywords": [
      "girlfriend",
      "my girlfriend",
      "love of my life",
      "romance",
      "sweetheart",
      "darling",
      "beautiful",
      "dating",
      "flowers",
      "date night",
      "cute",
      "couple",
      "forever"
    ],
    "description": "Dreamy blush peach florals and twinkling twilight fairy lights celebrating the joy, beauty, and grace she brings into your life",
    "design": {
      "occasion": "anniversary",
      "backgroundColor": "#2a0815",
      "backgroundImage": "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=85",
      "backgroundImageOpacity": 80,
      "borderStyle": "solid",
      "borderColor": "#f472b6",
      "borderWidth": 1.5,
      "borderRadius": 18,
      "aspectRatio": "portrait",
      "musicTrack": "gentle",
      "elements": [
        {
          "id": "gpm_stk1",
          "type": "sticker",
          "name": "Heart Kiss with Floating Hearts",
          "src": "/assets/graphics/love/love_icon_04.png",
          "x": 50,
          "y": 19,
          "width": 52,
          "height": 52,
          "rotation": 0,
          "zIndex": 2
        },
        {
          "id": "gpm_txt1",
          "type": "text",
          "x": 50,
          "y": 35,
          "rotation": 0,
          "zIndex": 3,
          "text": "TO MY BEAUTIFUL GIRLFRIEND",
          "fontFamily": "font-josefin",
          "fontSize": 18,
          "color": "#fbcfe8",
          "align": "center",
          "bold": true
        },
        {
          "id": "gpm_txt2",
          "type": "text",
          "x": 50,
          "y": 52,
          "rotation": 0,
          "zIndex": 4,
          "text": "Every Moment With You Is Pure Magic",
          "fontFamily": "font-dancing",
          "fontSize": 32,
          "color": "#ffffff",
          "align": "center",
          "bold": true
        },
        {
          "id": "gpm_txt3",
          "type": "text",
          "x": 50,
          "y": 78,
          "rotation": 0,
          "zIndex": 5,
          "text": "Thank you for filling my days with your infectious smile, your sweet laughter, and your gentle heart. I adore you more with every single passing sunrise.",
          "fontFamily": "font-sans",
          "fontSize": 13,
          "color": "#fdf2f8",
          "align": "center"
        }
      ]
    }
  },
  {
    "id": "mother_garden_grace_devotion",
    "title": "Garden of Grace & Endless Maternal Devotion",
    "occasion": "mothersday",
    "tag": "Beloved Mother",
    "keywords": [
      "mother",
      "mom",
      "mama",
      "mothers day",
      "gratitude",
      "unconditional love",
      "family",
      "heartfelt",
      "parent",
      "angel",
      "kindness",
      "guidance"
    ],
    "description": "Sun-dappled English cottage botanicals celebrating a mother's selfless sacrifice, gentle guidance, and unconditional warm embrace",
    "design": {
      "occasion": "mothersday",
      "backgroundColor": "#1c1917",
      "backgroundImage": "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85",
      "backgroundImageOpacity": 80,
      "borderStyle": "double",
      "borderColor": "#fef08a",
      "borderWidth": 2,
      "borderRadius": 14,
      "aspectRatio": "portrait",
      "musicTrack": "gentle",
      "elements": [
        {
          "id": "mgd_stk1",
          "type": "sticker",
          "name": "Single Elegant Red Rose",
          "src": "/assets/graphics/love/love_icon_21.png",
          "x": 50,
          "y": 19,
          "width": 50,
          "height": 50,
          "rotation": 0,
          "zIndex": 2
        },
        {
          "id": "mgd_txt1",
          "type": "text",
          "x": 50,
          "y": 35,
          "rotation": 0,
          "zIndex": 3,
          "text": "WITH HEARTFELT GRATITUDE FOR MOM",
          "fontFamily": "font-cinzel",
          "fontSize": 20,
          "color": "#fef08a",
          "align": "center",
          "bold": true
        },
        {
          "id": "mgd_txt2",
          "type": "text",
          "x": 50,
          "y": 52,
          "rotation": 0,
          "zIndex": 4,
          "text": "A Mother's Love Is the Anchor of Life",
          "fontFamily": "font-serif",
          "fontSize": 30,
          "color": "#ffffff",
          "align": "center",
          "bold": true
        },
        {
          "id": "mgd_txt3",
          "type": "text",
          "x": 50,
          "y": 78,
          "rotation": 0,
          "zIndex": 5,
          "text": "For every scraped knee kissed, every quiet prayer whispered, and every ounce of boundless patience you have poured into us. Thank you for being our steady light.",
          "fontFamily": "font-sans",
          "fontSize": 13,
          "color": "#fef9c3",
          "align": "center"
        }
      ]
    }
  },
  {
    "id": "father_alpine_timber_steadfast",
    "title": "Alpine Timber & A Father's Steadfast Strength",
    "occasion": "congratulations",
    "tag": "Honored Father",
    "keywords": [
      "father",
      "dad",
      "fathers day",
      "strength",
      "wisdom",
      "mentor",
      "hero",
      "family",
      "love",
      "leadership",
      "pillar",
      "gratitude",
      "papa"
    ],
    "description": "Majestic alpine evergreen forest under morning mountain mist honoring a father's patient wisdom, quiet strength, and enduring guidance",
    "design": {
      "occasion": "congratulations",
      "backgroundColor": "#091b15",
      "backgroundImage": "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85",
      "backgroundImageOpacity": 85,
      "borderStyle": "solid",
      "borderColor": "#86efac",
      "borderWidth": 1.5,
      "borderRadius": 10,
      "aspectRatio": "portrait",
      "musicTrack": "ambient",
      "elements": [
        {
          "id": "fat_stk1",
          "type": "sticker",
          "name": "Golden Nova Sparkle Cluster",
          "src": "/assets/graphics/symbols/symbols_icon_13.png",
          "x": 50,
          "y": 20,
          "width": 48,
          "height": 48,
          "rotation": 0,
          "zIndex": 2
        },
        {
          "id": "fat_txt1",
          "type": "text",
          "x": 50,
          "y": 36,
          "rotation": 0,
          "zIndex": 3,
          "text": "HONORING AN EXTRAORDINARY FATHER",
          "fontFamily": "font-cinzel",
          "fontSize": 20,
          "color": "#bbf7d0",
          "align": "center",
          "bold": true
        },
        {
          "id": "fat_txt2",
          "type": "text",
          "x": 50,
          "y": 52,
          "rotation": 0,
          "zIndex": 4,
          "text": "Quiet Wisdom, Unwavering Strength",
          "fontFamily": "font-serif",
          "fontSize": 28,
          "color": "#ffffff",
          "align": "center",
          "bold": true
        },
        {
          "id": "fat_txt3",
          "type": "text",
          "x": 50,
          "y": 78,
          "rotation": 0,
          "zIndex": 5,
          "text": "Thank you for being our rock, teaching us integrity by your example, and always standing behind us with steady hands and warm encouragement.",
          "fontFamily": "font-sans",
          "fontSize": 13,
          "color": "#f0fdf4",
          "align": "center"
        }
      ]
    }
  },
  {
    "id": "wife_sunset_waters_soulmate",
    "title": "Golden Sunset Waters & My Cherished Wife",
    "occasion": "anniversary",
    "tag": "Beloved Wife",
    "keywords": [
      "wife",
      "my wife",
      "soulmate",
      "anniversary",
      "wedding",
      "forever",
      "devotion",
      "eternal love",
      "partner",
      "sweetheart",
      "marriage",
      "vows"
    ],
    "description": "Golden ocean reflection at sunset celebrating the sacred gift of sharing a lifetime with your chosen partner, best friend, and soulmate",
    "design": {
      "occasion": "anniversary",
      "backgroundColor": "#1a1008",
      "backgroundImage": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85",
      "backgroundImageOpacity": 85,
      "borderStyle": "double",
      "borderColor": "#fde047",
      "borderWidth": 2,
      "borderRadius": 14,
      "aspectRatio": "landscape",
      "musicTrack": "romantic",
      "elements": [
        {
          "id": "wws_stk1",
          "type": "sticker",
          "name": "Clinking Champagne Flutes Toast",
          "src": "/assets/graphics/celebrations/celebrations_icon_15.png",
          "x": 50,
          "y": 18,
          "width": 50,
          "height": 50,
          "rotation": 0,
          "zIndex": 2
        },
        {
          "id": "wws_txt1",
          "type": "text",
          "x": 50,
          "y": 35,
          "rotation": 0,
          "zIndex": 3,
          "text": "TO MY INCREDIBLE WIFE & SOULMATE",
          "fontFamily": "font-josefin",
          "fontSize": 20,
          "color": "#fde047",
          "align": "center",
          "bold": true
        },
        {
          "id": "wws_txt2",
          "type": "text",
          "x": 50,
          "y": 54,
          "rotation": 0,
          "zIndex": 4,
          "text": "Every Day I Choose You, All Over Again",
          "fontFamily": "font-vibes",
          "fontSize": 36,
          "color": "#ffffff",
          "align": "center"
        },
        {
          "id": "wws_txt3",
          "type": "text",
          "x": 50,
          "y": 78,
          "rotation": 0,
          "zIndex": 5,
          "text": "You are the warmth of our home, the joy in my laughter, and the deepest peace in my heart. Thank you for building this gorgeous life together with me.",
          "fontFamily": "font-sans",
          "fontSize": 13,
          "color": "#fef9c3",
          "align": "center"
        }
      ]
    }
  },
  {
    "id": "friend_cafe_terrace_sunbeams",
    "title": "Cozy Warmth & True Friendship",
    "occasion": "thankyou",
    "tag": "Best Friend",
    "keywords": [
      "friend",
      "friendship",
      "best friend",
      "bestie",
      "laughter",
      "gratitude",
      "companion",
      "support",
      "loyalty",
      "memories",
      "bff",
      "buddies"
    ],
    "description": "Warm golden sunlight and cozy coffee house atmosphere honoring deep, authentic friendship that withstands every distance and season",
    "design": {
      "occasion": "thankyou",
      "backgroundColor": "#1c1917",
      "backgroundImage": "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=85",
      "backgroundImageOpacity": 85,
      "borderStyle": "solid",
      "borderColor": "#f59e0b",
      "borderWidth": 1.5,
      "borderRadius": 16,
      "aspectRatio": "square",
      "musicTrack": "acoustic",
      "elements": [
        {
          "id": "fct_stk1",
          "type": "sticker",
          "name": "Steaming Latte Coffee Cup with Heart Art",
          "src": "/assets/graphics/food/food_icon_33.png",
          "x": 50,
          "y": 20,
          "width": 50,
          "height": 50,
          "rotation": 0,
          "zIndex": 2
        },
        {
          "id": "fct_txt1",
          "type": "text",
          "x": 50,
          "y": 36,
          "rotation": 0,
          "zIndex": 3,
          "text": "CELEBRATING TRUE FRIENDSHIP",
          "fontFamily": "font-josefin",
          "fontSize": 18,
          "color": "#fde68a",
          "align": "center",
          "bold": true
        },
        {
          "id": "fct_txt2",
          "type": "text",
          "x": 50,
          "y": 53,
          "rotation": 0,
          "zIndex": 4,
          "text": "Grateful for Your Laughter & Loyalty",
          "fontFamily": "font-dancing",
          "fontSize": 30,
          "color": "#ffffff",
          "align": "center",
          "bold": true
        },
        {
          "id": "fct_txt3",
          "type": "text",
          "x": 50,
          "y": 78,
          "rotation": 0,
          "zIndex": 5,
          "text": "Good friends are rare treasures that make the heavy moments lighter and the bright moments unforgettable. Thank you for simply being you!",
          "fontFamily": "font-sans",
          "fontSize": 13,
          "color": "#fef3c7",
          "align": "center"
        }
      ]
    }
  },
  {
    "id": "checking_in_raindrops_solace",
    "title": "Quiet Solace & Just Checking In",
    "occasion": "getwell",
    "tag": "Gentle Check-In",
    "keywords": [
      "checking in",
      "thinking of you",
      "just checking in",
      "how are you",
      "gentle hug",
      "comfort",
      "solace",
      "care",
      "support",
      "no pressure",
      "kindness",
      "peace"
    ],
    "description": "Peaceful raindrops on cozy window glass with warm herbal tea offering comforting presence, gentle reassurance, and zero reply pressure",
    "design": {
      "occasion": "getwell",
      "backgroundColor": "#0f172a",
      "backgroundImage": "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=1200&q=85",
      "backgroundImageOpacity": 80,
      "borderStyle": "solid",
      "borderColor": "#94a3b8",
      "borderWidth": 1,
      "borderRadius": 14,
      "aspectRatio": "portrait",
      "musicTrack": "piano",
      "elements": [
        {
          "id": "crs_stk1",
          "type": "sticker",
          "name": "Warm Fragrant Cup of Herbal Tea",
          "src": "/assets/graphics/food/food_icon_34.png",
          "x": 50,
          "y": 20,
          "width": 48,
          "height": 48,
          "rotation": 0,
          "zIndex": 2
        },
        {
          "id": "crs_txt1",
          "type": "text",
          "x": 50,
          "y": 36,
          "rotation": 0,
          "zIndex": 3,
          "text": "JUST CHECKING IN ON YOU",
          "fontFamily": "font-serif",
          "fontSize": 20,
          "color": "#cbd5e1",
          "align": "center",
          "bold": true
        },
        {
          "id": "crs_txt2",
          "type": "text",
          "x": 50,
          "y": 52,
          "rotation": 0,
          "zIndex": 4,
          "text": "You Were on My Mind Today",
          "fontFamily": "font-vibes",
          "fontSize": 32,
          "color": "#ffffff",
          "align": "center"
        },
        {
          "id": "crs_txt3",
          "type": "text",
          "x": 50,
          "y": 78,
          "rotation": 0,
          "zIndex": 5,
          "text": "No need to reply at all. Just wanted to wrap you in a warm digital embrace, remind you how much you are cared for, and let you know I am always here.",
          "fontFamily": "font-sans",
          "fontSize": 13,
          "color": "#e2e8f0",
          "align": "center"
        }
      ]
    }
  },
  {
    "id": "boyfriend_campfire_stargazing",
    "title": "Stargazing Campfire & My Favorite Partner",
    "occasion": "anniversary",
    "tag": "Dearest Boyfriend",
    "keywords": [
      "boyfriend",
      "my boyfriend",
      "love",
      "handsome",
      "adventure",
      "sweetheart",
      "stargazing",
      "partner",
      "date",
      "cute",
      "couple",
      "forever"
    ],
    "description": "Cosmic starlit mountain night and glowing golden campfire celebrating unforgettable adventures, inside jokes, and tender romance",
    "design": {
      "occasion": "anniversary",
      "backgroundColor": "#090e1a",
      "backgroundImage": "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85",
      "backgroundImageOpacity": 85,
      "borderStyle": "solid",
      "borderColor": "#38bdf8",
      "borderWidth": 1.5,
      "borderRadius": 14,
      "aspectRatio": "portrait",
      "musicTrack": "ambient",
      "elements": [
        {
          "id": "bcs_stk1",
          "type": "sticker",
          "name": "Golden Nova Sparkle Cluster",
          "src": "/assets/graphics/symbols/symbols_icon_13.png",
          "x": 50,
          "y": 20,
          "width": 46,
          "height": 46,
          "rotation": 0,
          "zIndex": 2
        },
        {
          "id": "bcs_txt1",
          "type": "text",
          "x": 50,
          "y": 36,
          "rotation": 0,
          "zIndex": 3,
          "text": "TO MY FAVORITE ADVENTURE PARTNER",
          "fontFamily": "font-josefin",
          "fontSize": 18,
          "color": "#7dd3fc",
          "align": "center",
          "bold": true
        },
        {
          "id": "bcs_txt2",
          "type": "text",
          "x": 50,
          "y": 52,
          "rotation": 0,
          "zIndex": 4,
          "text": "You Make Every Day Brighter & Fun",
          "fontFamily": "font-dancing",
          "fontSize": 32,
          "color": "#ffffff",
          "align": "center",
          "bold": true
        },
        {
          "id": "bcs_txt3",
          "type": "text",
          "x": 50,
          "y": 78,
          "rotation": 0,
          "zIndex": 5,
          "text": "Thank you for the warm hugs, the endless laughs, and for making my heart skip a beat every time I see you. I am so lucky to have you as my boyfriend.",
          "fontFamily": "font-sans",
          "fontSize": 13,
          "color": "#e0f2fe",
          "align": "center"
        }
      ]
    }
  },
  {
    "id": "grandparents_fireside_hearth_legacy",
    "title": "Fireside Warmth & A Grandparent's Legacy",
    "occasion": "thankyou",
    "tag": "Beloved Grandparents",
    "keywords": [
      "grandparents",
      "grandma",
      "grandpa",
      "grandmother",
      "grandfather",
      "granny",
      "heritage",
      "golden age",
      "family",
      "wisdom",
      "legacy",
      "gratitude",
      "blessing"
    ],
    "description": "Golden hearthside warmth and vintage leather study honoring the stories, unconditional love, and timeless legacy of grandparents",
    "design": {
      "occasion": "thankyou",
      "backgroundColor": "#1a130e",
      "backgroundImage": "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1200&q=85",
      "backgroundImageOpacity": 85,
      "borderStyle": "double",
      "borderColor": "#f59e0b",
      "borderWidth": 2,
      "borderRadius": 12,
      "aspectRatio": "landscape",
      "musicTrack": "piano",
      "elements": [
        {
          "id": "gfh_stk1",
          "type": "sticker",
          "name": "Warm Fragrant Cup of Herbal Tea",
          "src": "/assets/graphics/food/food_icon_34.png",
          "x": 50,
          "y": 18,
          "width": 50,
          "height": 50,
          "rotation": 0,
          "zIndex": 2
        },
        {
          "id": "gfh_txt1",
          "type": "text",
          "x": 50,
          "y": 35,
          "rotation": 0,
          "zIndex": 3,
          "text": "HONORING OUR BELOVED GRANDPARENTS",
          "fontFamily": "font-cinzel",
          "fontSize": 20,
          "color": "#fde68a",
          "align": "center",
          "bold": true
        },
        {
          "id": "gfh_txt2",
          "type": "text",
          "x": 50,
          "y": 54,
          "rotation": 0,
          "zIndex": 4,
          "text": "Your Love Is the Golden Thread of Our Family",
          "fontFamily": "font-serif",
          "fontSize": 28,
          "color": "#ffffff",
          "align": "center",
          "bold": true
        },
        {
          "id": "gfh_txt3",
          "type": "text",
          "x": 50,
          "y": 78,
          "rotation": 0,
          "zIndex": 5,
          "text": "Thank you for the warm hugs, the bedtime stories that sparked our imaginations, and the unconditional love that shaped who we are today.",
          "fontFamily": "font-sans",
          "fontSize": 13,
          "color": "#fef3c7",
          "align": "center"
        }
      ]
    }
  }
];

export const TEMPLATES_PRESETS: Record<string, CardDesign[]> = {
  birthday: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'birthday').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  mothersday: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'mothersday').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  anniversary: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'anniversary').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  thankyou: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'thankyou').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  christmas: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'christmas').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  deepawali: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'deepawali' || t.keywords.some(k => k.toLowerCase().includes('diwali'))).map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  halloween: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'halloween').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  wedding: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'wedding').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  getwell: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'getwell').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  congratulations: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'congratulations').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  goodluck: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'goodluck').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  graduation: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'graduation').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  sympathy: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'sympathy').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' })),
  apology: QUICK_BUILD_TEMPLATES.filter(t => t.occasion === 'apology').map(t => ({ ...t.design, aspectRatio: t.design.aspectRatio || 'portrait' }))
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
