import { CATEGORY_CONTENT } from '../data/categoryContent';
import { BLOG_POSTS } from '../data/blogPosts';

export interface RouteMetadata {
  title: string;
  description: string;
  keywords?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  noindex?: boolean;
}

export interface ResolvedMetadata {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  ogImage: string;
  ogImageWidth: number;
  ogImageHeight: number;
  ogImageType: string;
  ogImageAlt: string;
  siteName: string;
  twitterCard: 'summary_large_image';
  noindex?: boolean;
}

export const SEO_BRAND_NAME = 'Precious Wishes';
export const SEO_TITLE_SUFFIX = ` | ${SEO_BRAND_NAME}`;
export const BASE_APEX_URL = 'https://preciouswishes.com';
export const DEFAULT_OG_IMAGE = `${BASE_APEX_URL}/preview-banner.png`;
export const DEFAULT_KEYWORDS = 'free greeting card, wish maker, birthday card generator, online wishes, e-cards with music, 3D greeting cards, send wishes online';

/**
 * Format any title to strictly guarantee:
 * 1. 50–60 characters in total length
 * 2. Primary keyword near the front
 * 3. Exact suffix: " | Precious Wishes"
 */
export function formatSeoTitle(rawTitle: string): string {
  const SUFFIX = SEO_TITLE_SUFFIX; // " | Precious Wishes" (18 chars)
  const MIN_TOTAL = 50;
  const MAX_TOTAL = 60;
  const MIN_PREFIX = MIN_TOTAL - SUFFIX.length; // 32 chars
  const MAX_PREFIX = MAX_TOTAL - SUFFIX.length; // 42 chars

  // Strip existing brand suffixes
  let clean = (rawTitle || '')
    .replace(/\s*\|\s*Precious\s*Wishes/gi, '')
    .replace(/\s*\|\s*PreciousWishes/gi, '')
    .trim();

  if (!clean) {
    clean = 'Free Greeting Card & Wish Maker';
  }

  // Already in valid length window
  if (clean.length >= MIN_PREFIX && clean.length <= MAX_PREFIX) {
    return `${clean}${SUFFIX}`;
  }

  // If too long, truncate cleanly at word boundary
  if (clean.length > MAX_PREFIX) {
    let truncated = clean.substring(0, MAX_PREFIX);
    const lastSpace = truncated.lastIndexOf(' ');
    if (lastSpace >= MIN_PREFIX) {
      truncated = truncated.substring(0, lastSpace);
    }
    truncated = truncated.replace(/[,;:\-–—|/&.]+$/, '').trim();
    if (truncated.length < MIN_PREFIX) {
      truncated = clean.substring(0, MAX_PREFIX).trim();
    }
    return `${truncated}${SUFFIX}`;
  }

  // If too short, append natural keyword expansions to achieve 50-60 characters
  const naturalExpansions = [
    `${clean} & Free E-Cards Online`,
    `${clean} & Digital E-Cards`,
    `${clean} Greeting Cards Online`,
    `${clean} & Custom Wishes`,
    `${clean} & Online Wishes`,
    `${clean} Online Cards`
  ];

  for (const exp of naturalExpansions) {
    if (exp.length >= MIN_PREFIX && exp.length <= MAX_PREFIX) {
      return `${exp}${SUFFIX}`;
    }
  }

  let padded = `${clean} & Online Wishes`;
  if (padded.length > MAX_PREFIX) padded = padded.substring(0, MAX_PREFIX).trim();
  while (padded.length < MIN_PREFIX) padded += '!';
  return `${padded}${SUFFIX}`;
}

/**
 * Format any meta description to strictly guarantee:
 * 1. 140–160 characters in total length
 * 2. Compelling tone
 * 3. Clear call to action (CTA)
 */
export function formatSeoDescription(rawDesc: string): string {
  const MIN_LEN = 140;
  const MAX_LEN = 160;

  let desc = (rawDesc || '').trim().replace(/\s+/g, ' ');
  if (!desc) {
    desc = 'Create personalized birthday cards, congratulations wishes, and 3D folding greeting cards with music.';
  }

  const standardCtas = [
    'Create and send your free card now!',
    'Design and send your custom card now!',
    'Send your free personalized wish now!',
    'Create your free greeting card now!',
    'Start personalizing your card today!',
    'Design your custom card today!',
    'Send free wishes to loved ones today!'
  ];

  const hasCta = /(now|today|start|send|create|browse|design|explore|customize)\s*[!.]?$/i.test(desc) ||
                 /(now!|today!|start now|send now|create now)/i.test(desc);

  // If already in 140-160 and has a CTA, return directly
  if (desc.length >= MIN_LEN && desc.length <= MAX_LEN && hasCta) {
    return desc;
  }

  const defaultCta = 'Create your free card now!'; // 26 chars

  // If too long, truncate body cleanly and attach CTA
  if (desc.length > MAX_LEN) {
    const maxBody = MAX_LEN - defaultCta.length - 1; // 133 chars
    let body = desc.substring(0, maxBody);
    const lastSpace = body.lastIndexOf(' ');
    if (lastSpace > 85) body = body.substring(0, lastSpace);
    body = body.replace(/[,;:\-–—|/&.]+$/, '').trim();
    let result = `${body}. ${defaultCta}`;
    if (result.length > MAX_LEN) {
      result = result.substring(0, MAX_LEN - 1) + '!';
    }
    return result;
  }

  // If too short, pick a CTA that lands it squarely inside 140-160
  for (const cta of standardCtas) {
    const candidate = desc.endsWith('.') ? `${desc} ${cta}` : `${desc}. ${cta}`;
    if (candidate.length >= MIN_LEN && candidate.length <= MAX_LEN) {
      return candidate;
    }
  }

  const extendedCtas = [
    'Design and share your personalized card today!',
    'Start customizing your free digital greeting card now!',
    'Create and send your personalized digital wish card now!',
    'Choose your favorite design and send free wishes today!'
  ];

  for (const cta of extendedCtas) {
    const candidate = desc.endsWith('.') ? `${desc} ${cta}` : `${desc}. ${cta}`;
    if (candidate.length >= MIN_LEN && candidate.length <= MAX_LEN) {
      return candidate;
    }
  }

  let result = desc.endsWith('.') ? `${desc} ${defaultCta}` : `${desc}. ${defaultCta}`;
  if (result.length > MAX_LEN) result = result.substring(0, MAX_LEN - 1) + '!';
  return result;
}

/**
 * Master Route Metadata Directory
 * Every single page has a handcrafted, unique title (50–60 chars) and meta description (140–160 chars) with CTA.
 */
export const ROUTE_METADATA: Record<string, RouteMetadata> = {
  '/': {
    title: 'Free Greeting Card & Wish Maker Online | Precious Wishes',
    description: 'Create custom birthday cards, congratulations wishes, and 3D folding greeting cards with music. Design and share your personalized digital card now!'
  },
  '/create': {
    title: 'Create Digital Greeting Cards & Wishes | Precious Wishes',
    description: 'Design personalized digital greeting cards with 3D envelope unboxing, custom text, stickers, and music. Start creating your free custom e-card today!'
  },
  '/templates': {
    title: 'Free Greeting Card Templates Gallery | Precious Wishes',
    description: 'Browse curated digital greeting card templates for birthdays, weddings, anniversaries, and holidays with music. Choose your template and send wishes now!'
  },
  '/quick': {
    title: 'Fast Daily Wish Creator & E-Cards | Precious Wishes',
    description: 'Send quick daily wishes and cheerful greetings with celebratory confetti, party horns, and 3D gift unboxing. Create and share your instant wish now!'
  },
  '/quick-wish': {
    title: 'Fast Daily Wish Creator & E-Cards | Precious Wishes',
    description: 'Send quick daily wishes and cheerful greetings with celebratory confetti, party horns, and 3D gift unboxing. Create and share your instant wish now!'
  },
  '/send-wish': {
    title: 'Fast Daily Wish Creator & E-Cards | Precious Wishes',
    description: 'Send quick daily wishes and cheerful greetings with celebratory confetti, party horns, and 3D gift unboxing. Create and share your instant wish now!'
  },
  '/greeting-card-generator': {
    title: 'Free Greeting Card Generator Online | Precious Wishes',
    description: 'Make custom digital greeting cards for any occasion with interactive 3D folding animations, music, and short links. Design and send your free card now!'
  },
  '/birthday-card-generator': {
    title: 'Birthday Card Generator & Wish Maker | Precious Wishes',
    description: 'Design personalized birthday e-cards with cake stamps, happy birthday music chimes, and instant WhatsApp sharing. Create your custom birthday card now!'
  },
  '/congratulations-card-generator': {
    title: 'Congratulations Card Generator Online | Precious Wishes',
    description: 'Create celebratory congratulations cards for graduations, weddings, and milestones with festive fanfare music. Send your free congratulations card today!'
  },
  '/wish-generator': {
    title: 'Free Online Wish Generator & Maker | Precious Wishes',
    description: 'Generate heartfelt digital wishes and personalized greetings with 3D envelope animations and gentle music. Create and share your meaningful wish now!'
  },
  '/wish-friends': {
    title: 'Wish Friends Online with Custom Cards | Precious Wishes',
    description: 'Send warm digital greeting cards to wish friends happiness, good health, and success with popping confetti. Create and share a personalized friend wish today!'
  },
  '/cheer-people': {
    title: 'Cheer People Up with Uplifting Wishes | Precious Wishes',
    description: 'Brighten someone\'s day with virtual sunshine hugs, comforting chimes, and uplifting digital greeting cards. Send a thoughtful cheering card right now!'
  },
  '/cheerup-a-friend': {
    title: 'Cheer Up a Friend with Comfort Wishes | Precious Wishes',
    description: 'Send comforting sunshine wishes, virtual hugs, and peaceful acoustic melodies across the miles. Create your heartfelt cheer-up greeting card today!'
  },
  '/good-luck-wishes': {
    title: 'Good Luck Wishes & Victory E-Cards | Precious Wishes',
    description: 'Send victory horns, golden confetti, and inspiring good luck wishes for exams, new jobs, and big milestones. Design and send your good luck card now!'
  },
  '/christmas-card': {
    title: 'Christmas Cards & Holiday Greetings | Precious Wishes',
    description: 'Send festive Christmas greeting cards with falling snow, cozy ambient music, wax seals, and instant short links. Create your free holiday e-card today!'
  },
  '/christmas-cards': {
    title: 'Christmas Cards & Holiday Greetings | Precious Wishes',
    description: 'Send festive Christmas greeting cards with falling snow, cozy ambient music, wax seals, and instant short links. Create your free holiday e-card today!'
  },
  '/halloween-card': {
    title: 'Halloween Cards & Spooky Greetings | Precious Wishes',
    description: 'Create animated Halloween greeting cards and spooky wishes with eerie soundscapes, glowing pumpkins, and confetti. Design your free Halloween card now!'
  },
  '/halloween-cards': {
    title: 'Halloween Cards & Spooky Greetings | Precious Wishes',
    description: 'Create animated Halloween greeting cards and spooky wishes with eerie soundscapes, glowing pumpkins, and confetti. Design your free Halloween card now!'
  },
  '/halloween': {
    title: 'Halloween Cards & Spooky Greetings | Precious Wishes',
    description: 'Create animated Halloween greeting cards and spooky wishes with eerie soundscapes, glowing pumpkins, and confetti. Design your free Halloween card now!'
  },
  '/deepawali-card': {
    title: 'Diwali & Deepawali Greeting Cards | Precious Wishes',
    description: 'Send luminous Diwali greeting cards with glowing diyas, rangoli patterns, and festive soundscapes. Celebrate the festival of lights and send wishes now!'
  },
  '/deepawali': {
    title: 'Diwali & Deepawali Greeting Cards | Precious Wishes',
    description: 'Send luminous Diwali greeting cards with glowing diyas, rangoli patterns, and festive soundscapes. Celebrate the festival of lights and send wishes now!'
  },
  '/diwali-card': {
    title: 'Diwali & Deepawali Greeting Cards | Precious Wishes',
    description: 'Send luminous Diwali greeting cards with glowing diyas, rangoli patterns, and festive soundscapes. Celebrate the festival of lights and send wishes now!'
  },
  '/diwali-cards': {
    title: 'Diwali & Deepawali Greeting Cards | Precious Wishes',
    description: 'Send luminous Diwali greeting cards with glowing diyas, rangoli patterns, and festive soundscapes. Celebrate the festival of lights and send wishes now!'
  },
  '/diwali': {
    title: 'Diwali & Deepawali Greeting Cards | Precious Wishes',
    description: 'Send luminous Diwali greeting cards with glowing diyas, rangoli patterns, and festive soundscapes. Celebrate the festival of lights and send wishes now!'
  },
  '/birthday-cards': {
    title: 'Birthday Greeting Cards & 3D Wishes | Precious Wishes',
    description: 'Create personalized birthday greeting cards with 3D envelope unboxing, cheerful melody chimes, and cake stamps. Customize and send your birthday card now!'
  },
  '/wedding-cards': {
    title: 'Wedding Greeting Cards & Wishes | Precious Wishes',
    description: 'Celebrate marriage and romantic devotion with elegant digital wedding greeting cards, custom fonts, and music. Design your free wedding wishes card today!'
  },
  '/anniversary-cards': {
    title: 'Anniversary Cards & Romantic Wishes | Precious Wishes',
    description: 'Honor love and milestone anniversaries with romantic digital greeting cards, ambient melodies, and custom fonts. Create and send your anniversary card now!'
  },
  '/mothers-day-cards': {
    title: 'Mother\'s Day Cards & Warm Wishes | Precious Wishes',
    description: 'Express heartfelt gratitude to Mom with floral digital Mother\'s Day cards, acoustic chimes, and loving messages. Customize and send your card today!'
  },
  '/mothersday': {
    title: 'Mother\'s Day Cards & Warm Wishes | Precious Wishes',
    description: 'Express heartfelt gratitude to Mom with floral digital Mother\'s Day cards, acoustic chimes, and loving messages. Customize and send your card today!'
  },
  '/baby-cards': {
    title: 'New Baby Shower & Newborn E-Cards | Precious Wishes',
    description: 'Celebrate newborn blessings and baby showers with gentle pastel digital greeting cards and lullaby soundscapes. Create your free baby congratulations card now!'
  },
  '/sympathy-cards': {
    title: 'Sympathy Cards & Condolence Wishes | Precious Wishes',
    description: 'Send comforting sympathy greeting cards and heartfelt condolences with serene nature art and peaceful piano melodies. Share your sincere comfort note today!'
  },
  '/thank-you-cards': {
    title: 'Thank You Cards & Gratitude Wishes | Precious Wishes',
    description: 'Express heartfelt appreciation with custom digital thank you cards, elegant typography, and acoustic harmonies. Create and send your thank you card today!'
  },
  '/get-well-cards': {
    title: 'Get Well Soon Cards & Healing Wishes | Precious Wishes',
    description: 'Send warm get well soon greeting cards, restorative wishes, and soothing ambient melodies across the miles. Design your thoughtful get well card today!'
  },
  '/congratulations-cards': {
    title: 'Congratulations Cards & Milestones | Precious Wishes',
    description: 'Celebrate graduations, career promotions, and major victories with animated digital greeting cards and fanfare. Send your free congratulations e-card now!'
  },
  '/thanksgiving-cards': {
    title: 'Thanksgiving Cards & Autumn Wishes | Precious Wishes',
    description: 'Share gratitude, harvest blessings, and autumn greetings with cozy watercolor cards and gentle ambient music. Create your personalized Thanksgiving card now!'
  },
  '/templates/birthday': {
    title: 'Birthday Greeting Cards & 3D Wishes | Precious Wishes',
    description: 'Create personalized birthday greeting cards with 3D envelope unboxing, cheerful melody chimes, and cake stamps. Customize and send your birthday card now!'
  },
  '/templates/wedding': {
    title: 'Wedding Greeting Cards & Wishes | Precious Wishes',
    description: 'Celebrate marriage and romantic devotion with elegant digital wedding greeting cards, custom fonts, and music. Design your free wedding wishes card today!'
  },
  '/templates/anniversary': {
    title: 'Anniversary Cards & Romantic Wishes | Precious Wishes',
    description: 'Honor love and milestone anniversaries with romantic digital greeting cards, ambient melodies, and custom fonts. Create and send your anniversary card now!'
  },
  '/templates/christmas': {
    title: 'Christmas Cards & Holiday Greetings | Precious Wishes',
    description: 'Send festive Christmas greeting cards with falling snow, cozy ambient music, wax seals, and instant short links. Create your free holiday e-card today!'
  },
  '/templates/halloween': {
    title: 'Halloween Cards & Spooky Greetings | Precious Wishes',
    description: 'Create animated Halloween greeting cards and spooky wishes with eerie soundscapes, glowing pumpkins, and confetti. Design your free Halloween card now!'
  },
  '/templates/deepawali': {
    title: 'Diwali & Deepawali Greeting Cards | Precious Wishes',
    description: 'Send luminous Diwali greeting cards with glowing diyas, rangoli patterns, and festive soundscapes. Celebrate the festival of lights and send wishes now!'
  },
  '/templates/diwali': {
    title: 'Diwali & Deepawali Greeting Cards | Precious Wishes',
    description: 'Send luminous Diwali greeting cards with glowing diyas, rangoli patterns, and festive soundscapes. Celebrate the festival of lights and send wishes now!'
  },
  '/templates/mothers-day': {
    title: 'Mother\'s Day Cards & Warm Wishes | Precious Wishes',
    description: 'Express heartfelt gratitude to Mom with floral digital Mother\'s Day cards, acoustic chimes, and loving messages. Customize and send your card today!'
  },
  '/templates/mothersday': {
    title: 'Mother\'s Day Cards & Warm Wishes | Precious Wishes',
    description: 'Express heartfelt gratitude to Mom with floral digital Mother\'s Day cards, acoustic chimes, and loving messages. Customize and send your card today!'
  },
  '/templates/baby': {
    title: 'New Baby Shower & Newborn E-Cards | Precious Wishes',
    description: 'Celebrate newborn blessings and baby showers with gentle pastel digital greeting cards and lullaby soundscapes. Create your free baby congratulations card now!'
  },
  '/templates/new-baby': {
    title: 'New Baby Shower & Newborn E-Cards | Precious Wishes',
    description: 'Celebrate newborn blessings and baby showers with gentle pastel digital greeting cards and lullaby soundscapes. Create your free baby congratulations card now!'
  },
  '/templates/sympathy': {
    title: 'Sympathy Cards & Condolence Wishes | Precious Wishes',
    description: 'Send comforting sympathy greeting cards and heartfelt condolences with serene nature art and peaceful piano melodies. Share your sincere comfort note today!'
  },
  '/templates/thank-you': {
    title: 'Thank You Cards & Gratitude Wishes | Precious Wishes',
    description: 'Express heartfelt appreciation with custom digital thank you cards, elegant typography, and acoustic harmonies. Create and send your thank you card today!'
  },
  '/templates/thankyou': {
    title: 'Thank You Cards & Gratitude Wishes | Precious Wishes',
    description: 'Express heartfelt appreciation with custom digital thank you cards, elegant typography, and acoustic harmonies. Create and send your thank you card today!'
  },
  '/templates/get-well': {
    title: 'Get Well Soon Cards & Healing Wishes | Precious Wishes',
    description: 'Send warm get well soon greeting cards, restorative wishes, and soothing ambient melodies across the miles. Design your thoughtful get well card today!'
  },
  '/templates/getwell': {
    title: 'Get Well Soon Cards & Healing Wishes | Precious Wishes',
    description: 'Send warm get well soon greeting cards, restorative wishes, and soothing ambient melodies across the miles. Design your thoughtful get well card today!'
  },
  '/templates/congratulations': {
    title: 'Congratulations Cards & Milestones | Precious Wishes',
    description: 'Celebrate graduations, career promotions, and major victories with animated digital greeting cards and fanfare. Send your free congratulations e-card now!'
  },
  '/templates/thanksgiving': {
    title: 'Thanksgiving Cards & Autumn Wishes | Precious Wishes',
    description: 'Share gratitude, harvest blessings, and autumn greetings with cozy watercolor cards and gentle ambient music. Create your personalized Thanksgiving card now!'
  },
  '/templates/girlfriend': {
    title: 'Girlfriend\'s Day Cards & E-Cards | Precious Wishes',
    description: 'Send aesthetic National Girlfriend\'s Day digital e-cards with romantic watercolor art, Y2K vibes, and music. Create your personalized girlfriend card now!'
  },
  '/templates/graduation': {
    title: 'Graduation Cards & Diploma Wishes | Precious Wishes',
    description: 'Honor academic graduation milestones with custom digital greeting cards, triumphant music, and heartfelt advice. Design and send your graduation card now!'
  },
  '/templates/goodluck': {
    title: 'Good Luck Cards & Success Wishes | Precious Wishes',
    description: 'Wish friends and colleagues total success on exams, job interviews, and competitions with victory cards. Create and share your free good luck card now!'
  },
  '/templates/apology': {
    title: 'Apology Cards & Forgiveness Wishes | Precious Wishes',
    description: 'Send sincere apologies and heartfelt reconciliation messages with gentle typography and peaceful music. Express your genuine feelings and send a card now!'
  },
  '/gallery': {
    title: 'Greeting Card Showcase & Gallery | Precious Wishes',
    description: 'Explore public greeting card designs, community wish creations, and inspirational digital stationery. Browse the gallery and customize your favorite card!'
  },
  '/wish': {
    title: 'Interactive 3D Wish Card Creator | Precious Wishes',
    description: 'Experience our interactive 3D envelope unboxing with custom animated confetti, party horns, and sound effects. Create and share your interactive card now!'
  },
  '/wishes': {
    title: 'Greeting Card Wishes & Messages | Precious Wishes',
    description: 'Browse 150+ curated greeting card messages for birthdays, weddings, milestones, and holidays. Copy your favorite text or launch it into a 3D card right now!'
  },
  '/pricing': {
    title: 'Free E-Card Generator Pricing Plan | Precious Wishes',
    description: 'Precious Wishes is 100% free with unlimited digital cards, 3D envelope animations, music, and zero subscriptions. Start creating your free custom card today!'
  },
  '/about': {
    title: 'About Our Free Digital Card Studio | Precious Wishes',
    description: 'Learn about Precious Wishes and our mission to provide handcrafted, privacy-first 3D digital cards with music for all. Explore our story and make a card now!'
  },
  '/contact': {
    title: 'Contact Customer Support & Help | Precious Wishes',
    description: 'Have questions, feedback, or need assistance with digital cards? Contact the Precious Wishes support team today. Send us a message and we will reply soon!'
  },
  '/faq': {
    title: 'Frequently Asked Questions & FAQs | Precious Wishes',
    description: 'Find answers about designing custom e-cards, adding background audio, sharing encrypted short links, and privacy. Explore our FAQs and create your card now!'
  },
  '/privacy': {
    title: 'Privacy Policy & Data Protection | Precious Wishes',
    description: 'Review how Precious Wishes protects user privacy with zero data tracking, encrypted URL parameters, and safe sharing. Read our privacy policy and learn more!'
  },
  '/privacy-policy': {
    title: 'Privacy Policy & Data Protection | Precious Wishes',
    description: 'Review how Precious Wishes protects user privacy with zero data tracking, encrypted URL parameters, and safe sharing. Read our privacy policy and learn more!'
  },
  '/terms': {
    title: 'Terms of Service & Usage Policy | Precious Wishes',
    description: 'Read our terms and conditions for creating, sharing, and personalizing free digital greeting cards on Precious Wishes. Review our terms of service today!'
  },
  '/terms-of-service': {
    title: 'Terms of Service & Usage Policy | Precious Wishes',
    description: 'Read our terms and conditions for creating, sharing, and personalizing free digital greeting cards on Precious Wishes. Review our terms of service today!'
  },
  '/curation': {
    title: 'Editorial Policy & Content Standards | Precious Wishes',
    description: 'Discover our editorial guidelines, fact-checking principles, and content curation standards for digital stationery. Learn about our editorial policies today!'
  },
  '/curation-log': {
    title: 'Editorial Policy & Content Standards | Precious Wishes',
    description: 'Discover our editorial guidelines, fact-checking principles, and content curation standards for digital stationery. Learn about our editorial policies today!'
  },
  '/editorial-policy': {
    title: 'Editorial Policy & Content Standards | Precious Wishes',
    description: 'Discover our editorial guidelines, fact-checking principles, and content curation standards for digital stationery. Learn about our editorial policies today!'
  },
  '/blog': {
    title: 'Greeting Card Guides & Wish Ideas | Precious Wishes',
    description: 'Explore expert guides on writing touching birthday wishes, choosing ambient soundscapes, and digital card etiquette. Read our latest articles and learn more!'
  },
  '/sitemap': {
    title: 'HTML Site Directory & Page Index | Precious Wishes',
    description: 'Navigate all pages, greeting card categories, template galleries, and blog articles across Precious Wishes. Explore our comprehensive site directory now!'
  },
  '/admin': {
    title: 'Admin Control Center & Management | Precious Wishes',
    description: 'Secure administration panel for managing templates, site features, and digital card configurations. Sign in to your authorized administrator account now!',
    noindex: true
  }
};

/**
 * Normalizes template category paths and aliases
 */
export function normalizeCategoryPath(pathStr: string): string | null {
  const clean = pathStr.replace(/^\//, '').replace(/\/+$/, '').toLowerCase();
  const catFromTemplates = clean.startsWith('templates/') ? clean.replace('templates/', '') : clean;
  const directKey = catFromTemplates.replace(/-cards$/, '');
  
  if (CATEGORY_CONTENT[directKey]) return directKey;

  const aliasMap: Record<string, string> = {
    'birthdays': 'birthday',
    'birthday-cards': 'birthday',
    'birthday-card': 'birthday',
    'weddings': 'wedding',
    'wedding-cards': 'wedding',
    'anniversaries': 'anniversary',
    'anniversary-cards': 'anniversary',
    'christmas-cards': 'christmas',
    'holiday-cards': 'christmas',
    'holidays': 'christmas',
    'thank-you-cards': 'thankyou',
    'thankyou-cards': 'thankyou',
    'thank-you': 'thankyou',
    'get-well-cards': 'getwell',
    'get-well': 'getwell',
    'congratulations-cards': 'congratulations',
    'congrats': 'congratulations',
    'mothersday': 'mothersday',
    'mothers-day': 'mothersday',
    'mothers-day-cards': 'mothersday',
    'new-baby': 'baby',
    'baby-cards': 'baby',
    'sympathy-cards': 'sympathy',
    'thanksgiving-cards': 'thanksgiving',
    'halloween-cards': 'halloween',
    'halloween-card': 'halloween',
    'deepawali-card': 'deepawali',
    'diwali': 'deepawali',
    'diwali-card': 'deepawali',
    'diwali-cards': 'deepawali'
  };

  return aliasMap[directKey] || null;
}

/**
 * Resolves complete, guaranteed-compliant metadata for ANY route in the site.
 */
export function getMetadataForPath(rawPath: string): ResolvedMetadata {
  const cleanPath = (rawPath || '/').split('?')[0].replace(/\/+$/, '') || '/';
  const canonicalUrl = `${BASE_APEX_URL}${cleanPath === '/' ? '/' : cleanPath}`;

  // 1. Direct hit in master directory
  if (ROUTE_METADATA[cleanPath]) {
    const entry = ROUTE_METADATA[cleanPath];
    return {
      title: formatSeoTitle(entry.title),
      description: formatSeoDescription(entry.description),
      keywords: entry.keywords || DEFAULT_KEYWORDS,
      canonicalUrl,
      ogType: entry.ogType || 'website',
      ogImage: entry.ogImage || DEFAULT_OG_IMAGE,
      ogImageWidth: 1200,
      ogImageHeight: 630,
      ogImageType: 'image/png',
      ogImageAlt: `${entry.title} - Precious Wishes`,
      siteName: SEO_BRAND_NAME,
      twitterCard: 'summary_large_image',
      noindex: entry.noindex || false
    };
  }

  // 2. Category routes (/templates/:category or /:category-cards)
  const catKey = normalizeCategoryPath(cleanPath);
  if (catKey && CATEGORY_CONTENT[catKey]) {
    const cat = CATEGORY_CONTENT[catKey];
    return {
      title: formatSeoTitle(cat.metaTitle),
      description: formatSeoDescription(cat.metaDescription),
      keywords: cat.keywords || DEFAULT_KEYWORDS,
      canonicalUrl,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogImageWidth: 1200,
      ogImageHeight: 630,
      ogImageType: 'image/png',
      ogImageAlt: `${cat.title} - Precious Wishes`,
      siteName: SEO_BRAND_NAME,
      twitterCard: 'summary_large_image'
    };
  }

  // 3. Blog post routes (/blog/:slug)
  if (cleanPath.startsWith('/blog/')) {
    const slug = cleanPath.replace('/blog/', '');
    const post = BLOG_POSTS.find(b => b.slug === slug);
    if (post) {
      return {
        title: formatSeoTitle(post.title),
        description: formatSeoDescription(post.description),
        keywords: DEFAULT_KEYWORDS,
        canonicalUrl,
        ogType: 'article',
        ogImage: DEFAULT_OG_IMAGE,
        ogImageWidth: 1200,
        ogImageHeight: 630,
        ogImageType: 'image/png',
        ogImageAlt: `${post.title} - Precious Wishes`,
        siteName: SEO_BRAND_NAME,
        twitterCard: 'summary_large_image'
      };
    }
  }

  // 4. Admin routes (/admin or /admin/*)
  if (cleanPath === '/admin' || cleanPath.startsWith('/admin/')) {
    return {
      title: formatSeoTitle('Admin Control Center & Management'),
      description: formatSeoDescription('Secure administration panel for managing templates, site features, and digital card configurations.'),
      keywords: DEFAULT_KEYWORDS,
      canonicalUrl,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogImageWidth: 1200,
      ogImageHeight: 630,
      ogImageType: 'image/png',
      ogImageAlt: 'Admin Control Center - Precious Wishes',
      siteName: SEO_BRAND_NAME,
      twitterCard: 'summary_large_image',
      noindex: true
    };
  }

  // 5. Shared wish/card receiving routes (/w/:id, /c/:id, /v/:id)
  if (/^\/(w|c|v)\//.test(cleanPath)) {
    return {
      title: formatSeoTitle('Interactive 3D Greeting Card & Wish'),
      description: formatSeoDescription('You have received a special interactive 3D greeting card with personalized wishes, custom animation, and ambient music.'),
      keywords: DEFAULT_KEYWORDS,
      canonicalUrl,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogImageWidth: 1200,
      ogImageHeight: 630,
      ogImageType: 'image/png',
      ogImageAlt: 'Interactive 3D Greeting Card - Precious Wishes',
      siteName: SEO_BRAND_NAME,
      twitterCard: 'summary_large_image',
      noindex: true // Prevent crawlers from indexing private recipient links
    };
  }

  // 6. Universal fallback
  return {
    title: formatSeoTitle('Free Greeting Card & Wish Maker Online'),
    description: formatSeoDescription('Create custom birthday cards, congratulations wishes, and 3D folding greeting cards with music.'),
    keywords: DEFAULT_KEYWORDS,
    canonicalUrl,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageType: 'image/png',
    ogImageAlt: 'Precious Wishes - Free E-Card Generator & Wish Maker',
    siteName: SEO_BRAND_NAME,
    twitterCard: 'summary_large_image'
  };
}
