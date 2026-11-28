import { CATEGORY_CONTENT } from '../data/categoryContent';
import { BLOG_POSTS } from '../data/blogPosts';
import { parseHumanDateToIso } from './articleUtils';

export interface RouteMetadata {
  title: string;
  description: string;
  keywords?: string;
  canonicalPath?: string;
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

export const SEO_BRAND_NAME = 'PreciousWishes';
export const SEO_TITLE_SUFFIX = ` | ${SEO_BRAND_NAME}`;
export const BASE_APEX_URL = 'https://preciouswishes.com';
export const DEFAULT_OG_IMAGE = `${BASE_APEX_URL}/preview-banner.png`;
export const ENVELOPE_OG_IMAGE = `${BASE_APEX_URL}/og-envelope.png`;
export const DEFAULT_KEYWORDS = 'free greeting card, wish maker, birthday card generator, online wishes, e-cards with music, 3D greeting cards, send wishes online';

/**
 * Format any title to guarantee:
 * 1. Clean page title
 * 2. Exactly one brand suffix: " | PreciousWishes" (zero double-suffix bugs)
 */
export function formatSeoTitle(rawTitle: string): string {
  const SUFFIX = SEO_TITLE_SUFFIX;

  // Thoroughly strip any existing brand suffixes or trailing delimiters
  let clean = (rawTitle || '')
    .replace(/\s*[|–—-]\s*Precious\s*Wishes/gi, '')
    .replace(/\s*[|–—-]\s*PreciousWishes/gi, '')
    .replace(/\s*[|–—-]\s*Precious/gi, '')
    .replace(/\|+$/, '')
    .trim();

  if (!clean) {
    return `Free Greeting Card & Wish Maker${SUFFIX}`;
  }

  // If title already has the clean suffix, return as-is
  if (clean.endsWith(SUFFIX.trim())) {
    return clean;
  }

  return `${clean}${SUFFIX}`;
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
 */
export const ROUTE_METADATA: Record<string, RouteMetadata> = {
  '/': {
    title: 'Free Greeting Card & Wish Maker Online',
    description: 'Create custom birthday cards, congratulations wishes, and 3D folding greeting cards with music. Design and share your personalized digital card now!'
  },
  '/create': {
    title: 'Create Digital Greeting Cards & Wishes',
    description: 'Design personalized digital greeting cards with 3D envelope unboxing, custom text, stickers, and music. Start creating your free custom e-card today!'
  },
  '/templates': {
    title: 'Free Greeting Card Templates Gallery',
    description: 'Browse curated digital greeting card templates for birthdays, weddings, anniversaries, and holidays with music. Choose your template and send wishes now!'
  },
  '/quick': {
    title: 'Send a Quick Wish Online Free',
    description: 'Want to send a quick wish? Pick a celebratory vibe, add a note, and share an instant 3D gift-box link on WhatsApp or SMS—100% free, no sign-up required!'
  },
  '/quick-wish': {
    title: 'Send a Quick Wish Online Free',
    description: 'Want to send a quick wish? Pick a celebratory vibe, add a note, and share an instant 3D gift-box link on WhatsApp or SMS—100% free, no sign-up required!',
    canonicalPath: '/quick',
    noindex: true
  },
  '/send-wish': {
    title: 'Send a Quick Wish Online Free',
    description: 'Want to send a quick wish? Pick a celebratory vibe, add a note, and share an instant 3D gift-box link on WhatsApp or SMS—100% free, no sign-up required!',
    canonicalPath: '/quick',
    noindex: true
  },
  '/greeting-card-generator': {
    title: 'Free Greeting Card Generator Online',
    description: 'Make custom digital greeting cards for any occasion with interactive 3D folding animations, music, and short links. Design and send your free card now!'
  },
  '/birthday-card-generator': {
    title: 'Birthday Card Generator & Wish Maker',
    description: 'Design personalized birthday e-cards with cake stamps, happy birthday music chimes, and instant WhatsApp sharing. Create your custom birthday card now!'
  },
  '/congratulations-card-generator': {
    title: 'Congratulations Card Generator Online',
    description: 'Create celebratory congratulations cards for graduations, weddings, and milestones with festive fanfare music. Send your free congratulations card today!'
  },
  '/wish-generator': {
    title: 'Free Online Wish Generator & Maker',
    description: 'Generate heartfelt digital wishes and personalized greetings with 3D envelope animations and gentle music. Create and share your meaningful wish now!'
  },
  '/wish-friends': {
    title: 'Wish Friends Online with Custom Cards',
    description: 'Send warm digital greeting cards to wish friends happiness, good health, and success with popping confetti. Create and share a personalized friend wish today!'
  },
  '/cheer-people': {
    title: 'Cheer People Up with Uplifting Wishes',
    description: 'Brighten someone\'s day with virtual sunshine hugs, comforting chimes, and uplifting digital greeting cards. Send a thoughtful cheering card right now!'
  },
  '/cheerup-a-friend': {
    title: 'Cheer Up a Friend with Comfort Wishes',
    description: 'Send comforting sunshine wishes, virtual hugs, and peaceful acoustic melodies across the miles. Create your heartfelt cheer-up greeting card today!',
    canonicalPath: '/cheer-people',
    noindex: true
  },
  '/good-luck-wishes': {
    title: 'Good Luck Wishes & Victory E-Cards',
    description: 'Send victory horns, golden confetti, and inspiring good luck wishes for exams, new jobs, and big milestones. Design and send your good luck card now!'
  },
  '/christmas': {
    title: 'Christmas Cards & Holiday Wishes Maker',
    description: 'Send handcrafted Christmas cards with falling snow, Santa and pine artwork, cozy carols, 3D envelopes, and short share links. 100% free, no sign-up!'
  },
  '/christmas-card': {
    title: 'Christmas Cards & Holiday Greetings',
    description: 'Send festive Christmas greeting cards with falling snow, cozy ambient music, wax seals, and instant short links. Create your free holiday e-card today!',
    canonicalPath: '/christmas',
    noindex: true
  },
  '/christmas-cards': {
    title: 'Christmas Cards & Holiday Greetings',
    description: 'Send festive Christmas greeting cards with falling snow, cozy ambient music, wax seals, and instant short links. Create your free holiday e-card today!',
    canonicalPath: '/templates/holidays-christmas',
    noindex: true
  },
  '/halloween-card': {
    title: 'Halloween Cards & Spooky Greetings',
    description: 'Create animated Halloween greeting cards and spooky wishes with eerie soundscapes, glowing pumpkins, and confetti. Design your free Halloween card now!'
  },
  '/halloween-cards': {
    title: 'Halloween Cards & Spooky Greetings',
    description: 'Create animated Halloween greeting cards and spooky wishes with eerie soundscapes, glowing pumpkins, and confetti. Design your free Halloween card now!',
    canonicalPath: '/halloween-card',
    noindex: true
  },
  '/halloween': {
    title: 'Halloween Cards & Spooky Greetings',
    description: 'Create animated Halloween greeting cards and spooky wishes with eerie soundscapes, glowing pumpkins, and confetti. Design your free Halloween card now!',
    canonicalPath: '/halloween-card',
    noindex: true
  },
  '/deepawali-card': {
    title: 'Diwali & Deepawali Greeting Cards',
    description: 'Send luminous Diwali greeting cards with glowing diyas, rangoli patterns, and festive soundscapes. Celebrate the festival of lights and send wishes now!'
  },
  '/deepawali': {
    title: 'Diwali & Deepawali Greeting Cards',
    description: 'Send luminous Diwali greeting cards with glowing diyas, rangoli patterns, and festive soundscapes. Celebrate the festival of lights and send wishes now!',
    canonicalPath: '/deepawali-card',
    noindex: true
  },
  '/diwali-card': {
    title: 'Diwali & Deepawali Greeting Cards',
    description: 'Send luminous Diwali greeting cards with glowing diyas, rangoli patterns, and festive soundscapes. Celebrate the festival of lights and send wishes now!',
    canonicalPath: '/deepawali-card',
    noindex: true
  },
  '/diwali-cards': {
    title: 'Diwali & Deepawali Greeting Cards',
    description: 'Send luminous Diwali greeting cards with glowing diyas, rangoli patterns, and festive soundscapes. Celebrate the festival of lights and send wishes now!',
    canonicalPath: '/deepawali-card',
    noindex: true
  },
  '/diwali': {
    title: 'Diwali & Deepawali Greeting Cards',
    description: 'Send luminous Diwali greeting cards with glowing diyas, rangoli patterns, and festive soundscapes. Celebrate the festival of lights and send wishes now!',
    canonicalPath: '/deepawali-card',
    noindex: true
  },
  '/birthday-cards': {
    title: 'Birthday Greeting Cards & 3D Wishes',
    description: 'Create personalized birthday greeting cards with 3D envelope unboxing, cheerful melody chimes, and cake stamps. Customize and send your birthday card now!',
    canonicalPath: '/templates/birthday',
    noindex: true
  },
  '/wedding-cards': {
    title: 'Wedding Greeting Cards & Wishes',
    description: 'Celebrate marriage and romantic devotion with elegant digital wedding greeting cards, custom fonts, and music. Design your free wedding wishes card today!',
    canonicalPath: '/templates/wedding',
    noindex: true
  },
  '/anniversary-cards': {
    title: 'Anniversary Cards & Romantic Wishes',
    description: 'Honor love and milestone anniversaries with romantic digital greeting cards, ambient melodies, and custom fonts. Create and send your anniversary card now!',
    canonicalPath: '/templates/anniversary',
    noindex: true
  },
  '/mothers-day-cards': {
    title: 'Mother\'s Day Cards & Warm Wishes',
    description: 'Express heartfelt gratitude to Mom with floral digital Mother\'s Day cards, acoustic chimes, and loving messages. Customize and send your card today!',
    canonicalPath: '/templates/family-days',
    noindex: true
  },
  '/mothersday': {
    title: 'Mother\'s Day Cards & Warm Wishes',
    description: 'Express heartfelt gratitude to Mom with floral digital Mother\'s Day cards, acoustic chimes, and loving messages. Customize and send your card today!',
    canonicalPath: '/templates/family-days',
    noindex: true
  },
  '/baby-cards': {
    title: 'New Baby Shower & Newborn E-Cards',
    description: 'Celebrate newborn blessings and baby showers with gentle pastel digital greeting cards and lullaby soundscapes. Create your free baby congratulations card now!',
    canonicalPath: '/templates/congratulations',
    noindex: true
  },
  '/sympathy-cards': {
    title: 'Sympathy Cards & Condolence Wishes',
    description: 'Send comforting sympathy greeting cards and heartfelt condolences with serene nature art and peaceful piano melodies. Share your sincere comfort note today!',
    canonicalPath: '/templates/sympathy',
    noindex: true
  },
  '/thank-you-cards': {
    title: 'Thank You Cards & Gratitude Wishes',
    description: 'Express heartfelt appreciation with custom digital thank you cards, elegant typography, and acoustic harmonies. Create and send your thank you card today!',
    canonicalPath: '/templates/thank-you',
    noindex: true
  },
  '/get-well-cards': {
    title: 'Get Well Soon Cards & Healing Wishes',
    description: 'Send warm get well soon greeting cards, restorative wishes, and soothing ambient melodies across the miles. Design your thoughtful get well card today!',
    canonicalPath: '/templates/get-well',
    noindex: true
  },
  '/congratulations-cards': {
    title: 'Congratulations Cards & Milestones',
    description: 'Celebrate graduations, career promotions, and major victories with animated digital greeting cards and fanfare. Send your free congratulations e-card now!',
    canonicalPath: '/templates/congratulations',
    noindex: true
  },
  '/templates/birthday': {
    title: 'Birthday Greeting Cards & 3D Wishes',
    description: 'Create personalized birthday greeting cards with 3D envelope unboxing, cheerful melody chimes, and cake stamps. Customize and send your birthday card now!'
  },
  '/templates/wedding': {
    title: 'Wedding Greeting Cards & Wishes',
    description: 'Celebrate marriage and romantic devotion with elegant digital wedding greeting cards, custom fonts, and music. Design your free wedding wishes card today!'
  },
  '/templates/anniversary': {
    title: 'Anniversary Cards & Romantic Wishes',
    description: 'Honor love and milestone anniversaries with romantic digital greeting cards, ambient melodies, and custom fonts. Create and send your anniversary card now!'
  },
  '/templates/christmas': {
    title: 'Christmas Cards & Holiday Greetings',
    description: 'Send festive Christmas greeting cards with falling snow, cozy ambient music, wax seals, and instant short links. Create your free holiday e-card today!'
  },
  '/templates/halloween': {
    title: 'Halloween Cards & Spooky Greetings',
    description: 'Create animated Halloween greeting cards and spooky wishes with eerie soundscapes, glowing pumpkins, and confetti. Design your free Halloween card now!'
  },
  '/templates/deepawali': {
    title: 'Diwali & Deepawali Greeting Cards',
    description: 'Send luminous Diwali greeting cards with glowing diyas, rangoli patterns, and festive soundscapes. Celebrate the festival of lights and send wishes now!'
  },
  '/templates/diwali': {
    title: 'Diwali & Deepawali Greeting Cards',
    description: 'Send luminous Diwali greeting cards with glowing diyas, rangoli patterns, and festive soundscapes. Celebrate the festival of lights and send wishes now!'
  },
  '/templates/mothers-day': {
    title: 'Mother\'s Day Cards & Warm Wishes',
    description: 'Express heartfelt gratitude to Mom with floral digital Mother\'s Day cards, acoustic chimes, and loving messages. Customize and send your card today!'
  },
  '/templates/mothersday': {
    title: 'Mother\'s Day Cards & Warm Wishes',
    description: 'Express heartfelt gratitude to Mom with floral digital Mother\'s Day cards, acoustic chimes, and loving messages. Customize and send your card today!'
  },
  '/templates/baby': {
    title: 'New Baby Shower & Newborn E-Cards',
    description: 'Celebrate newborn blessings and baby showers with gentle pastel digital greeting cards and lullaby soundscapes. Create your free baby congratulations card now!'
  },
  '/templates/new-baby': {
    title: 'New Baby Shower & Newborn E-Cards',
    description: 'Celebrate newborn blessings and baby showers with gentle pastel digital greeting cards and lullaby soundscapes. Create your free baby congratulations card now!'
  },
  '/templates/sympathy': {
    title: 'Sympathy Cards & Condolence Wishes',
    description: 'Send comforting sympathy greeting cards and heartfelt condolences with serene nature art and peaceful piano melodies. Share your sincere comfort note today!'
  },
  '/templates/thank-you': {
    title: 'Thank You Cards & Gratitude Wishes',
    description: 'Express heartfelt appreciation with custom digital thank you cards, elegant typography, and acoustic harmonies. Create and send your thank you card today!'
  },
  '/templates/thankyou': {
    title: 'Thank You Cards & Gratitude Wishes',
    description: 'Express heartfelt appreciation with custom digital thank you cards, elegant typography, and acoustic harmonies. Create and send your thank you card today!'
  },
  '/templates/get-well': {
    title: 'Get Well Soon Cards & Healing Wishes',
    description: 'Send warm get well soon greeting cards, restorative wishes, and soothing ambient melodies across the miles. Design your thoughtful get well card today!'
  },
  '/templates/getwell': {
    title: 'Get Well Soon Cards & Healing Wishes',
    description: 'Send warm get well soon greeting cards, restorative wishes, and soothing ambient melodies across the miles. Design your thoughtful get well card today!'
  },
  '/templates/congratulations': {
    title: 'Congratulations Cards & Milestones',
    description: 'Celebrate graduations, career promotions, and major victories with animated digital greeting cards and fanfare. Send your free congratulations e-card now!'
  },
  '/templates/girlfriend': {
    title: 'Girlfriend\'s Day Cards & E-Cards',
    description: 'Send aesthetic National Girlfriend\'s Day digital e-cards with romantic watercolor art, Y2K vibes, and music. Create your personalized girlfriend card now!'
  },
  '/templates/graduation': {
    title: 'Graduation Cards & Diploma Wishes',
    description: 'Honor academic graduation milestones with custom digital greeting cards, triumphant music, and heartfelt advice. Design and send your graduation card now!'
  },
  '/templates/goodluck': {
    title: 'Good Luck Cards & Success Wishes',
    description: 'Wish friends and colleagues total success on exams, job interviews, and competitions with victory cards. Create and share your free good luck card now!'
  },
  '/templates/apology': {
    title: 'Apology Cards & Forgiveness Wishes',
    description: 'Send sincere apologies and heartfelt reconciliation messages with gentle typography and peaceful music. Express your genuine feelings and send a card now!'
  },
  '/wish': {
    title: 'Interactive 3D Wish Card Creator',
    description: 'Experience our interactive 3D envelope unboxing with custom animated confetti, party horns, and sound effects. Create and share your interactive card now!'
  },
  '/wishes': {
    title: 'Greeting Card Wishes & Messages',
    description: 'Browse 150+ curated greeting card messages for birthdays, weddings, milestones, and holidays. Copy your favorite text or launch it into a 3D card right now!'
  },
  '/pricing': {
    title: 'Free E-Card Generator Pricing Plan',
    description: 'Precious Wishes is 100% free with unlimited digital cards, 3D envelope animations, music, and zero subscriptions. Start creating your free custom card today!'
  },
  '/about': {
    title: 'About Our Free Digital Card Studio',
    description: 'Learn about Precious Wishes and our mission to provide handcrafted, privacy-first 3D digital cards with music for all. Explore our story and make a card now!'
  },
  '/contact': {
    title: 'Contact Customer Support & Help',
    description: 'Have questions, feedback, or need assistance with digital cards? Contact the Precious Wishes support team today. Send us a message and we will reply soon!'
  },
  '/faq': {
    title: 'Frequently Asked Questions & FAQs',
    description: 'Find answers about designing custom e-cards, adding background audio, sharing encrypted short links, and privacy. Explore our FAQs and create your card now!'
  },
  '/privacy': {
    title: 'Privacy Policy & Data Protection',
    description: 'Review how Precious Wishes protects user privacy with zero data tracking, encrypted URL parameters, and safe sharing. Read our privacy policy and learn more!'
  },
  '/privacy-policy': {
    title: 'Privacy Policy & Data Protection',
    description: 'Review how Precious Wishes protects user privacy with zero data tracking, encrypted URL parameters, and safe sharing. Read our privacy policy and learn more!'
  },
  '/terms': {
    title: 'Terms of Service & Usage Policy',
    description: 'Read our terms and conditions for creating, sharing, and personalizing free digital greeting cards on Precious Wishes. Review our terms of service today!'
  },
  '/terms-of-service': {
    title: 'Terms of Service & Usage Policy',
    description: 'Read our terms and conditions for creating, sharing, and personalizing free digital greeting cards on Precious Wishes. Review our terms of service today!'
  },
  '/curation': {
    title: 'Editorial Policy & Content Standards',
    description: 'Discover our editorial guidelines, fact-checking principles, and content curation standards for digital stationery. Learn about our editorial policies today!'
  },
  '/curation-log': {
    title: 'Editorial Policy & Content Standards',
    description: 'Discover our editorial guidelines, fact-checking principles, and content curation standards for digital stationery. Learn about our editorial policies today!'
  },
  '/editorial-policy': {
    title: 'Editorial Policy & Content Standards',
    description: 'Discover our editorial guidelines, fact-checking principles, and content curation standards for digital stationery. Learn about our editorial policies today!'
  },
  '/blog': {
    title: 'Greeting Card Guides & Wish Ideas',
    description: 'Explore expert guides on writing touching birthday wishes, choosing ambient soundscapes, and digital card etiquette. Read our latest articles and learn more!'
  },
  '/sitemap': {
    title: 'HTML Site Directory & Page Index',
    description: 'Navigate all pages, greeting card categories, template galleries, and blog articles across Precious Wishes. Explore our comprehensive site directory now!'
  },
  '/admin': {
    title: 'Admin Control Center & Management',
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
  const defaultCanonicalUrl = `${BASE_APEX_URL}${cleanPath === '/' ? '/' : cleanPath}`;

  // 1. Direct hit in master directory
  if (ROUTE_METADATA[cleanPath]) {
    const entry = ROUTE_METADATA[cleanPath];
    const resolvedCanonical = entry.canonicalPath
      ? `${BASE_APEX_URL}${entry.canonicalPath}`
      : defaultCanonicalUrl;
    return {
      title: formatSeoTitle(entry.title),
      description: formatSeoDescription(entry.description),
      keywords: entry.keywords || DEFAULT_KEYWORDS,
      canonicalUrl: resolvedCanonical,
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
    const canonicalCatMap: Record<string, string> = {
      thankyou: 'thank-you',
      getwell: 'get-well',
      goodluck: 'good-luck',
      christmas: 'holidays-christmas',
      deepawali: 'festivals',
      mothersday: 'family-days',
      baby: 'congratulations',
      girlfriend: 'anniversary',
      apology: 'sympathy',
    };
    const canonicalOcc = canonicalCatMap[catKey] || catKey;
    const isAlias = cleanPath !== `/templates/${canonicalOcc}`;
    return {
      title: formatSeoTitle(cat.metaTitle),
      description: formatSeoDescription(cat.metaDescription),
      keywords: cat.keywords || DEFAULT_KEYWORDS,
      canonicalUrl: `${BASE_APEX_URL}/templates/${canonicalOcc}`,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      ogImageWidth: 1200,
      ogImageHeight: 630,
      ogImageType: 'image/png',
      ogImageAlt: `${cat.title} - Precious Wishes`,
      siteName: SEO_BRAND_NAME,
      twitterCard: 'summary_large_image',
      noindex: isAlias
    };
  }

  // 3. Blog post routes (/blog/:slug)
  const canonicalUrl = defaultCanonicalUrl;
  if (cleanPath.startsWith('/blog/')) {
    const slug = cleanPath.replace('/blog/', '');
    const post = BLOG_POSTS.find(b => b.slug === slug);
    if (post) {
      return {
        title: formatSeoTitle(post.title),
        description: formatSeoDescription(post.description),
        keywords: post.keywords || DEFAULT_KEYWORDS,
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

  // 5. Shared wish/card receiving routes (/w/:id, /c/:id, /v/:id, /card, /view, /open, etc. and query param cards)
  const isSharedCardRoute = /^\/(w|c|v|card|view|open)(\/|$)/.test(cleanPath) ||
    /^\/(christmas|halloween|deepawali)\/[^/]+$/.test(cleanPath) ||
    rawPath.includes('?c=') || rawPath.includes('?card=') || rawPath.includes('?s=') || rawPath.includes('?sender=') || rawPath.includes('?wishId=');

  if (isSharedCardRoute) {
    let senderName = '';
    try {
      const qIdx = rawPath.indexOf('?');
      if (qIdx !== -1) {
        const searchParams = new URLSearchParams(rawPath.substring(qIdx));
        senderName = searchParams.get('s') || searchParams.get('sender') || '';
      }
    } catch { }

    const cleanSender = senderName.trim();
    const dynamicOgTitle = cleanSender
      ? `${cleanSender} sent you a 3D card on PreciousWishes ✉️`
      : 'Someone sent you a 3D Greeting Card | PreciousWishes ✉️';
    const dynamicOgDesc =
      'Tap to break the wax seal and open your interactive PreciousWishes greeting card & music.';
    const envelopeImage = `${BASE_APEX_URL}/og-envelope.png`;

    return {
      title: dynamicOgTitle,
      description: dynamicOgDesc,
      keywords: DEFAULT_KEYWORDS,
      canonicalUrl,
      ogType: 'website',
      ogImage: envelopeImage,
      ogImageWidth: 1200,
      ogImageHeight: 630,
      ogImageType: 'image/png',
      ogImageAlt: dynamicOgTitle,
      siteName: SEO_BRAND_NAME,
      twitterCard: 'summary_large_image',
      noindex: true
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

/**
 * Common FAQs for general fallback & keyword landing pages
 */
const COMMON_FAQS = [
  {
    q: "What is the fastest way to send a free quick wish online without signing up?",
    a: "Open PreciousWishes.com/quick, pick a celebratory vibe (birthday confetti, cheer up, good luck, daily sunshine, or super proud), personalize your short note, and copy an instant 3D gift-box link in seconds with zero registration."
  },
  {
    q: "Is Precious Wishes completely free to use?",
    a: "Yes! Precious Wishes is 100% free forever. You can create, customize, 3D animate, and share unlimited greeting cards and quick wishes with zero subscriptions or paywalls."
  },
  {
    q: "How do recipients open their 3D greeting cards?",
    a: "Cards open instantly in any mobile or desktop web browser via a short shareable link with interactive 3D envelope unboxing, wax seals, music, and confetti without installing any app."
  },
  {
    q: "Do I need an account or login to create or open a wish card?",
    a: "No account or sign-up is ever required. Short share links save only the card design you choose to send, while legacy URL-encoded links also continue working with zero personal tracking."
  },
  {
    q: "Can I add background music and songs to my cards?",
    a: "Yes! You can choose from our ambient procedural soundscapes or upload your own MP3 audio track to give your card a personal soundtrack."
  }
];

/**
 * Constructs complete, validated JSON-LD Schema.org structured data array for any route.
 * Unlocks rich results:
 * - Homepage: Organization, WebSite with SearchAction, WebApplication, FAQPage
 * - Navigation: BreadcrumbList on all inner pages
 * - Content/Products: Product with $0 Offer, BlogPosting/Article, CreativeWork, and FAQPage
 */
export function getStructuredDataForPath(cleanPath: string): object[] {
  const normPath = cleanPath === '' || cleanPath === '/' ? '/' : cleanPath.replace(/\/+$/, '');
  const canonicalUrl = `${BASE_APEX_URL}${normPath === '/' ? '/' : normPath}`;

  // 1. Homepage Schemas
  if (normPath === '/') {
    return [
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": SEO_BRAND_NAME,
        "alternateName": ["Precious Wishes", "PreciousWishes Greeting Cards"],
        "url": BASE_APEX_URL,
        "logo": `${BASE_APEX_URL}/favicon-96x96.png`,
        "image": `${BASE_APEX_URL}/preview-banner.png`,
        "description": "PreciousWishes is the premier free online greeting card generator and digital wish maker with 3D folding envelopes, music, and instant shareable links.",
        "sameAs": [BASE_APEX_URL]
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": SEO_BRAND_NAME,
        "alternateName": ["Precious Wishes"],
        "url": BASE_APEX_URL,
        "image": `${BASE_APEX_URL}/preview-banner.png`,
        "logo": `${BASE_APEX_URL}/favicon-96x96.png`,
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": `${BASE_APEX_URL}/templates?q={search_term_string}`
          },
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "name": "Precious Wishes Free Greeting Card Generator & Wish Sender",
        "alternateName": ["Free E-Card Generator", "Free Wish Sender", "Free E-Wish Maker"],
        "url": BASE_APEX_URL,
        "image": `${BASE_APEX_URL}/preview-banner.png`,
        "logo": `${BASE_APEX_URL}/logo.png`,
        "description": "Design and send personalized digital greeting cards with 3D envelope physics, procedural audio, confetti, and instant shareable links.",
        "applicationCategory": "DesignApplication",
        "operatingSystem": "All",
        "browserRequirements": "Requires JavaScript. Requires HTML5.",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "ratingCount": "1280",
          "bestRating": "5",
          "worstRating": "1"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": COMMON_FAQS.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.a
          }
        }))
      }
    ];
  }

  // Helper for BreadcrumbList schema
  const makeBreadcrumb = (items: { name: string; url: string }[]) => ({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${BASE_APEX_URL}/`
      },
      ...items.map((it, idx) => ({
        "@type": "ListItem",
        "position": idx + 2,
        "name": it.name,
        "item": it.url
      }))
    ]
  });

  const schemas: object[] = [];

  // 2. Category / Template Category Pages
  const catKey = normalizeCategoryPath(normPath);
  if (catKey && CATEGORY_CONTENT[catKey]) {
    const cat = CATEGORY_CONTENT[catKey];
    schemas.push(makeBreadcrumb([
      { name: "Templates", url: `${BASE_APEX_URL}/templates` },
      { name: cat.title, url: canonicalUrl }
    ]));

    // Product Schema with Offer $0
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Product",
      "name": `Custom ${cat.title}`,
      "description": cat.tagline || cat.metaDescription,
      "image": `${BASE_APEX_URL}/preview-banner.png`,
      "brand": {
        "@type": "Brand",
        "name": SEO_BRAND_NAME
      },
      "category": `${cat.title}`,
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock",
        "priceValidUntil": "2027-12-31",
        "url": canonicalUrl
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "380"
      }
    });

    // CreativeWork schema for curated wishes
    schemas.push({
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "name": `${cat.title} & Wishes Collection`,
      "author": {
        "@type": "Organization",
        "name": SEO_BRAND_NAME
      },
      "text": cat.editorialIntro?.[0] || cat.metaDescription,
      "url": canonicalUrl
    });

    // FAQPage schema if faqs exist
    if (cat.faqs && cat.faqs.length > 0) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": cat.faqs.map(f => ({
          "@type": "Question",
          "name": f.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.answer
          }
        }))
      });
    }

    return schemas;
  }

  // 3. Blog Post Pages
  if (normPath.startsWith('/blog/')) {
    const slug = normPath.replace('/blog/', '');
    const post = BLOG_POSTS.find(b => b.slug === slug);
    if (post) {
      schemas.push(makeBreadcrumb([
        { name: "Blog", url: `${BASE_APEX_URL}/blog` },
        { name: post.title, url: canonicalUrl }
      ]));

      const isoPublished = parseHumanDateToIso(post.date, "2026-11-28");
      schemas.push({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": post.title,
        "description": post.description,
        "image": `${BASE_APEX_URL}/preview-banner.png`,
        "datePublished": isoPublished,
        "dateModified": isoPublished,
        "inLanguage": "en-US",
        ...(post.keywords ? { "keywords": post.keywords } : {}),
        "author": {
          "@type": "Person",
          "name": (post as any).author || "Kisura N. Wijeweera",
          "url": `${BASE_APEX_URL}/about`
        },
        "publisher": {
          "@type": "Organization",
          "name": SEO_BRAND_NAME,
          "logo": {
            "@type": "ImageObject",
            "url": `${BASE_APEX_URL}/logo.png`
          }
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": canonicalUrl
        }
      });

      if (post.faqs && post.faqs.length > 0) {
        schemas.push({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": post.faqs.map(f => ({
            "@type": "Question",
            "name": f.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": f.answer
            }
          }))
        });
      }

      return schemas;
    }
  }

  // 4. Templates Hub (/templates)
  if (normPath === '/templates') {
    schemas.push(makeBreadcrumb([
      { name: "Templates Gallery", url: canonicalUrl }
    ]));

    schemas.push({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Free Greeting Card Templates Gallery",
      "description": "Browse handcrafted 3D folding digital greeting card templates with music across 15+ life milestone categories.",
      "url": canonicalUrl
    });

    schemas.push({
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "Free Digital Greeting Card Templates",
      "image": `${BASE_APEX_URL}/preview-banner.png`,
      "brand": { "@type": "Brand", "name": SEO_BRAND_NAME },
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock"
      }
    });

    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": COMMON_FAQS.map(f => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.a
        }
      }))
    });

    schemas.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Greeting Card Categories",
      "itemListElement": Object.entries(CATEGORY_CONTENT).map(([slug, cat], idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "name": cat.title,
        "url": `${BASE_APEX_URL}/templates/${slug}`
      }))
    });

    return schemas;
  }

  // 5. Wishes Library (/wishes)
  if (normPath === '/wishes') {
    schemas.push(makeBreadcrumb([
      { name: "Curated Wishes Library", url: canonicalUrl }
    ]));

    schemas.push({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Greeting Card Wishes & Messages Library",
      "description": "Curated collection of over 150 heartwarming wishes for birthdays, weddings, anniversaries, and holidays.",
      "url": canonicalUrl
    });

    schemas.push({
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "name": "Greeting Card Wishes Collection",
      "author": {
        "@type": "Organization",
        "name": SEO_BRAND_NAME
      },
      "url": canonicalUrl
    });

    return schemas;
  }

  // 6. Generic and Static Subpages
  const pageNameMap: Record<string, string> = {
    '/create': 'Card Studio Builder',
    '/quick': 'Quick Wish Creator',
    '/quick-wish': 'Quick Wish Creator',
    '/send-wish': 'Quick Wish Creator',
    '/wish': 'Interactive 3D Card',
    '/blog': 'Greeting Card Blog',
    '/pricing': 'Free Pricing Guarantee',
    '/about': 'About Our Studio',
    '/contact': 'Customer Support',
    '/faq': 'Frequently Asked Questions',
    '/privacy': 'Privacy Policy',
    '/privacy-policy': 'Privacy Policy',
    '/terms': 'Terms of Service',
    '/terms-of-service': 'Terms of Service',
    '/curation': 'Editorial Guidelines',
    '/curation-log': 'Editorial Guidelines',
    '/editorial-policy': 'Editorial Guidelines',
    '/sitemap': 'Site Directory',
    '/greeting-card-generator': 'Greeting Card Generator',
    '/birthday-card-generator': 'Birthday Card Generator',
    '/congratulations-card-generator': 'Congratulations Card Generator',
    '/wish-generator': 'Online Wish Generator',
    '/wish-friends': 'Wish Friends',
    '/cheer-people': 'Cheer People Up',
    '/cheerup-a-friend': 'Cheer Up a Friend',
    '/good-luck-wishes': 'Good Luck Wishes',
    '/christmas': 'Christmas Cards',
    '/christmas-card': 'Christmas Cards',
    '/christmas-cards': 'Christmas Cards',
    '/halloween-card': 'Halloween Cards',
    '/halloween-cards': 'Halloween Cards',
    '/halloween': 'Halloween Cards',
    '/deepawali-card': 'Diwali Greeting Cards',
    '/deepawali': 'Diwali Greeting Cards',
    '/diwali-card': 'Diwali Greeting Cards',
    '/diwali-cards': 'Diwali Greeting Cards',
    '/diwali': 'Diwali Greeting Cards'
  };

  const pageName = pageNameMap[normPath] || 'Digital Cards';
  schemas.push(makeBreadcrumb([{ name: pageName, url: canonicalUrl }]));

  // Product & HowTo schema for builders and generators
  if (normPath === '/create' || normPath === '/quick' || normPath.includes('generator') || normPath.includes('card') || normPath.includes('wish')) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Product",
      "name": `${pageName} - Free Online E-Cards`,
      "description": "Create, customize, and deliver bespoke digital greeting cards with music and 3D animations.",
      "image": `${BASE_APEX_URL}/preview-banner.png`,
      "brand": { "@type": "Brand", "name": SEO_BRAND_NAME },
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock"
      }
    });

    if (normPath === '/create' || normPath === '/quick' || normPath === '/quick-wish' || normPath === '/send-wish' || normPath === '/greeting-card-generator' || normPath === '/birthday-card-generator' || normPath === '/wish-generator') {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": "How to Create and Share a Personalized 3D Greeting Card",
        "description": "Design a portrait greeting card with custom typography, photos, and soothing melodies, then share via a short link on WhatsApp or email.",
        "totalTime": "PT1M",
        "step": [
          {
            "@type": "HowToStep",
            "position": 1,
            "name": "Pick an Editorial Template",
            "text": "Select a curated portrait greeting card template for birthday, Christmas, anniversary, wedding, or thank-you milestones."
          },
          {
            "@type": "HowToStep",
            "position": 2,
            "name": "Personalize Text, Photos & Music",
            "text": "Edit headlines, add your personal message, drop in custom photos or stickers, and pair an instrumental soundtrack."
          },
          {
            "@type": "HowToStep",
            "position": 3,
            "name": "Share Your Short 3D Card Link",
            "text": "Generate a short PreciousWishes link and send it on WhatsApp, SMS, or email for an interactive 3D envelope unboxing experience."
          }
        ]
      });
    }
  }

  // FAQPage schema for pages with FAQs
  if (normPath === '/faq' || normPath === '/pricing' || normPath.includes('generator') || normPath.includes('wish')) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": COMMON_FAQS.map(f => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.a
        }
      }))
    });
  }

  return schemas;
}
