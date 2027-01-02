import { CATEGORY_CONTENT } from '../data/categoryContent';
import { BLOG_POSTS } from '../data/blogPosts';
import { FAQ_ITEMS } from '../data/faqItems';
import { parseHumanDateToIso } from './articleUtils';

export interface RouteMetadata {
  title: string;
  description: string;
  exactTitle?: string;
  exactDescription?: string;
  siteName?: string;
  keywords?: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  ogImageType?: string;
  ogImageAlt?: string;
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

  // Return full clean title without mid-phrase slicing so blog and page titles remain complete
  return `${clean}${SUFFIX}`;
}

/**
 * Format any meta description cleanly at word boundaries (<= 160 chars) with zero mid-word cuts.
 */
export function formatSeoDescription(rawDesc: string): string {
  const MIN_LEN = 130;
  const MAX_LEN = 160;

  const desc = (rawDesc || '').trim().replace(/\s+/g, ' ');
  if (!desc) {
    return 'Create personalized birthday cards, congratulations wishes, and 3D folding greeting cards with music and private share links.';
  }

  // If already within clean target bounds, return complete sentence as-is
  if (desc.length >= MIN_LEN && desc.length <= MAX_LEN) {
    return desc;
  }

  // If too long, trim cleanly at a complete sentence or word boundary (never mid-word)
  if (desc.length > MAX_LEN) {
    const slice = desc.slice(0, MAX_LEN - 1);
    const lastPeriod = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf('! '), slice.lastIndexOf('? '));
    if (lastPeriod >= 100) {
      return slice.slice(0, lastPeriod + 1).trim();
    }
    const lastSpace = slice.lastIndexOf(' ');
    const trimmed = (lastSpace >= 80 ? slice.slice(0, lastSpace) : slice)
      .replace(/[,;:\-–—|/&]+$/, '')
      .trim();
    return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
  }

  // If slightly short, only append a short CTA when it fits cleanly inside 160 chars
  const shortCtas = [
    'Start customizing now.',
    'Share yours today.',
    'Try it free today.'
  ];
  for (const cta of shortCtas) {
    const candidate = /[.!?]$/.test(desc) ? `${desc} ${cta}` : `${desc}. ${cta}`;
    if (candidate.length >= MIN_LEN && candidate.length <= MAX_LEN) {
      return candidate;
    }
  }

  return desc;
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
  '/weddings': {
    title: 'Digital Wedding Invitations Sri Lanka',
    description: 'Digital wedding invitations for Kandyan, Traditional, Western and Military weddings in Sri Lanka. Private table RSVP and map. LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp.',
    exactTitle: 'Digital Wedding Invitations Sri Lanka | PreciousWeddings',
    exactDescription: 'Digital wedding invitations for Kandyan, Traditional, Western and Military weddings in Sri Lanka. Private table RSVP and map. LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp.',
    siteName: 'PreciousWeddings',
    keywords: 'Sri Lankan wedding invitations, custom digital wedding invitation, Kandyan wedding website, Poruwa Nekath digital invitation, Sri Lanka wedding RSVP site, wedding invitation with photo gallery, military sabre arch wedding invitation, Gedara Yaama homecoming invite',
    canonicalPath: '/weddings',
    ogImage: `${BASE_APEX_URL}/og-weddings.jpg`,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageType: 'image/jpeg',
    ogImageAlt: 'Custom Sri Lankan Digital Wedding Invitations with Photo Gallery & RSVP | PreciousWeddings',
    noindex: false
  },
  '/weddings/login': {
    title: 'Weddings Atelier Studio Sign In',
    description: 'Private host and planner sign-in portal for managing digital wedding invitations, table seating charts, and guest RSVP lists.',
    canonicalPath: '/weddings/login',
    noindex: true
  },
  '/quick': {
    title: 'Send a Quick Wish Online Free',
    description: 'Send a quick wish with a celebratory vibe, short note, and instant 3D gift-box link on WhatsApp or SMS. Standard cards & Quick Wish are free with no sign-up; Doodles unlock after one short sponsor clip; PreciousWeddings is paid.'
  },
  '/quick-wish': {
    title: 'Send a Quick Wish Online Free',
    description: 'Send a quick wish with a celebratory vibe, short note, and instant 3D gift-box link on WhatsApp or SMS. Standard cards & Quick Wish are free with no sign-up; Doodles unlock after one short sponsor clip; PreciousWeddings is paid.',
    canonicalPath: '/quick',
    noindex: true
  },
  '/send-wish': {
    title: 'Send a Quick Wish Online Free',
    description: 'Send a quick wish with a celebratory vibe, short note, and instant 3D gift-box link on WhatsApp or SMS. Standard cards & Quick Wish are free with no sign-up; Doodles unlock after one short sponsor clip; PreciousWeddings is paid.',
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
  '/birthday-wishes': {
    title: 'Birthday Wishes & 3D E-Cards Maker',
    description: 'Browse heartfelt birthday wishes and message ideas for friends, family, and partners, then turn any wish into a free 3D greeting card with music today.',
    keywords: 'birthday wishes, birthday wishes messages, happy birthday quotes, free 3d birthday e-cards, digital birthday wishes maker, birthday wishes for whatsapp',
    canonicalPath: '/birthday-wishes',
    noindex: false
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
    description: 'Send warm digital greeting cards to wish friends happiness, good health, and success with confetti. Create and share a personalized friend wish today!'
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
  '/wedding-invitations': {
    title: '3D Digital Wedding Invitations Online',
    description: 'Create 3D animated wedding invitations online with PreciousWeddings. Share digital WhatsApp wedding invitations with live guest RSVP and table seating.',
    keywords: '3D animated wedding invitation online, WhatsApp wedding invitation with RSVP, digital wedding invitation, PreciousWeddings, wedding e-card maker'
  },
  '/anniversary-wishes': {
    title: 'Free 3D Anniversary Cards & Wishes Maker',
    description: 'Design free 3D anniversary cards online with our interactive anniversary wishes maker. Add romantic chimes, wax seals, and share via short links today.',
    keywords: 'free 3D anniversary cards online, interactive anniversary wishes maker, digital anniversary card, romantic wedding anniversary wishes'
  },
  '/holiday-cards': {
    title: 'Free Seasonal and New Year 2027 E-Cards',
    description: 'Send New Year 2027 and seasonal greeting cards with animated wax-seal envelopes, calm melodies and instant WhatsApp short links.',
    keywords: 'free seasonal e-cards, New Year 2027 greeting cards, digital holiday cards, seasonal wishes online'
  },
  '/doodles': {
    title: 'Send Cheerful Doodles to Loved Ones',
    description: 'Draw cheerful doodles, cute sketches, and sweet notes for someone you love. Add an optional MP3 song and send a private reveal link on WhatsApp.',
    keywords: 'send doodles online, cute doodle maker, draw a note for girlfriend, cheerful doodle card, love doodle link, drawing card with music, private doodle share, preciouswishes',
    canonicalPath: '/doodles',
    ogImage: `${BASE_APEX_URL}/og-doodles.png`,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageType: 'image/png',
    ogImageAlt: 'Draw and send cheerful doodles with music on PreciousWishes'
  },
  '/christmas-cards': {
    title: 'Holiday and Seasonal Cards',
    description: 'Send New Year 2027 and seasonal greeting cards with animated envelopes, calm chimes and instant WhatsApp short links.',
    canonicalPath: '/templates/holidays',
    noindex: true
  },
  '/birthday-cards': {
    title: '3D Birthday Card Templates: Free Online E-Cards',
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
    title: '3D Birthday Card Templates',
    description: 'Browse 3D birthday card templates with envelope unboxing, cheerful chimes, and cake stamps. Customize any design and share free online.'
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
    title: 'Greeting Card Wishes and Messages',
    description: 'Browse 44 English greeting card messages for birthdays, thank you notes, congratulations, get well wishes, anniversaries and New Year. Copy or send as a free card.'
  },
  '/wishes/sinhala': {
    title: 'Sinhala Wishes for Avurudu, Vesak and Birthdays',
    description: 'Browse 42 Sinhala wishes in Sinhala script for Avurudu, Vesak, birthdays, weddings and thank you notes, with English meanings and instant card links.',
    keywords: 'Sinhala wishes, Avurudu wishes Sinhala, Vesak wishes Sinhala, Sinhala birthday wishes, Sinhala wedding wishes, Sinhala thank you messages'
  },
  '/wishes/tamil': {
    title: 'Tamil Wishes for Pongal, New Year and Birthdays',
    description: 'Browse 40 Tamil wishes in Tamil script for Thai Pongal, Tamil New Year, birthdays and weddings, with English meanings and instant card links.',
    keywords: 'Tamil wishes, Thai Pongal wishes Tamil, Tamil New Year wishes, Tamil birthday wishes, Tamil wedding wishes'
  },
  '/pricing': {
    title: 'Pricing: Free Cards & PreciousWeddings',
    description: 'Standard 3D greeting cards and Quick Wish are free with no ads. Doodles use one short sponsor clip. PreciousWeddings invites are LKR 2,500 for up to 100 guests.',
    noindex: true
  },
  '/about': {
    title: 'About Our Free Digital Card Studio',
    description: 'Learn about PreciousWishes and our mission to craft privacy-first 3D digital cards with music for everyone. Explore our story and make a card today!'
  },
  '/contact': {
    title: 'Contact Customer Support & Help',
    description: 'Have questions, feedback, or need assistance with digital cards? Contact the PreciousWishes support team today. Send us a message and we will reply soon!'
  },
  '/faq': {
    title: 'Frequently Asked Questions & FAQs',
    description: 'Find answers about designing custom e-cards, adding background audio, sharing short links, and privacy. Explore our FAQs and create your card today!'
  },
  '/privacy': {
    title: 'Privacy Policy & Data Protection',
    description: 'Review how PreciousWishes handles privacy: no accounts, private unlisted share links, and third-party cookies only on optional Doodles. Read our policy.',
    canonicalPath: '/privacy-policy',
    noindex: true
  },
  '/privacy-policy': {
    title: 'Privacy Policy & Data Protection',
    description: 'Review how PreciousWishes handles privacy: no accounts, private unlisted share links, and third-party cookies only on optional Doodles. Read our policy.'
  },
  '/terms': {
    title: 'Terms of Service & Usage Policy',
    description: 'Read our terms and conditions for creating, sharing, and personalizing free digital greeting cards on PreciousWishes. Review our terms of service today!',
    canonicalPath: '/terms-of-service',
    noindex: true
  },
  '/terms-of-service': {
    title: 'Terms of Service & Usage Policy',
    description: 'Read our terms and conditions for creating, sharing, and personalizing free digital greeting cards on PreciousWishes. Review our terms of service today!'
  },
  '/curation': {
    title: 'Content Curation & Maintenance Log',
    description: 'Inspect our ongoing curation updates, template additions, and maintenance standards across PreciousWishes digital stationery and greeting guides.',
    canonicalPath: '/editorial-policy',
    noindex: true
  },
  '/curation-log': {
    title: 'Editorial Policy & Content Standards',
    description: 'Discover our editorial guidelines, fact-checking principles, and content curation standards for digital stationery. Read our editorial policies today!',
    canonicalPath: '/editorial-policy',
    noindex: true
  },
  '/editorial-policy': {
    title: 'Editorial Policy & Content Standards',
    description: 'Discover our editorial guidelines, fact-checking principles, and content curation standards for digital stationery. Read our editorial policies today!'
  },
  '/blog': {
    title: 'PreciousWishes Blog: Wishes & Stories',
    description: 'Read stories, seasonal writing inspiration, birthday messages, and digital card etiquette on the PreciousWishes blog. Explore our latest guides today!'
  },
  '/sitemap': {
    title: 'HTML Site Directory & Page Index',
    description: 'Navigate all pages, greeting card categories, template galleries, and blog articles across PreciousWishes. Explore our comprehensive site directory now!',
    noindex: true
  },
  '/404': {
    title: 'Page Not Found (404)',
    description: 'The requested page could not be found on PreciousWishes. Browse free digital greeting cards, holiday templates, and quick wishes from our homepage!',
    noindex: true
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
    'sympathy-cards': 'sympathy'
  };

  return aliasMap[directKey] || null;
}

/**
 * Resolves complete, guaranteed-compliant metadata for ANY route in the site.
 */
export function getMetadataForPath(rawPath: string): ResolvedMetadata {
  const rawClean = (rawPath || '/').split('?')[0].replace(/\/+$/, '') || '/';
  const cleanPath = rawClean.startsWith('/') ? rawClean : `/${rawClean}`;
  const defaultCanonicalUrl = `${BASE_APEX_URL}${cleanPath === '/' ? '/' : cleanPath}`;

  // 1. Direct hit in master directory
  if (ROUTE_METADATA[cleanPath]) {
    const entry = ROUTE_METADATA[cleanPath];
    const resolvedCanonical = entry.canonicalPath
      ? `${BASE_APEX_URL}${entry.canonicalPath}`
      : defaultCanonicalUrl;
    return {
      title: entry.exactTitle || formatSeoTitle(entry.title),
      description: entry.exactDescription || formatSeoDescription(entry.description),
      keywords: entry.keywords || DEFAULT_KEYWORDS,
      canonicalUrl: resolvedCanonical,
      ogType: entry.ogType || 'website',
      ogImage: entry.ogImage || DEFAULT_OG_IMAGE,
      ogImageWidth: entry.ogImageWidth || 1200,
      ogImageHeight: entry.ogImageHeight || 630,
      ogImageType: entry.ogImageType || 'image/png',
      ogImageAlt: entry.ogImageAlt || `${entry.title} | PreciousWishes`,
      siteName: entry.siteName || SEO_BRAND_NAME,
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
      christmas: 'holidays',
      'holidays-christmas': 'holidays',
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
      ogImageAlt: `${cat.title} | PreciousWishes`,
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
        title: formatSeoTitle(getBlogSeoTitle(slug, post.title)),
        description:
          slug === 'why-handwritten-new-year-wishes-matter'
            ? post.description
            : formatSeoDescription(post.description),
        keywords: post.keywords || DEFAULT_KEYWORDS,
        canonicalUrl,
        ogType: 'article',
        ogImage: DEFAULT_OG_IMAGE,
        ogImageWidth: 1200,
        ogImageHeight: 630,
        ogImageType: 'image/png',
        ogImageAlt: `${post.title} - PreciousWishes`,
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
      ogImageAlt: 'Admin Control Center | PreciousWishes',
      siteName: SEO_BRAND_NAME,
      twitterCard: 'summary_large_image',
      noindex: true
    };
  }

  // 5. Shared wish/card receiving routes (/w/:id, /c/:id, /v/:id, /card, /view, /open, etc. and query param cards)
  const isSharedCardRoute = /^\/(w|c|v|card|view|open)(\/|$)/.test(cleanPath) ||
    (/^\/christmas\/[^/]+$/.test(cleanPath) && cleanPath !== '/christmas/handwritten') ||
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

  // 6. Universal fallback (unmatched 404 paths or private dynamic couple slugs stay strictly unindexed)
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
    ogImageAlt: 'PreciousWishes: Free E-Card Generator and Wish Maker',
    siteName: SEO_BRAND_NAME,
    twitterCard: 'summary_large_image',
    noindex: true
  };
}

export const BLOG_SEO_TITLES: Record<string, string> = {
  'christmas-card-wishes-what-to-write-by-recipient': '65+ Christmas Card Wishes by Recipient',
  'how-to-make-send-digital-christmas-card-short-link': 'Make & Send a 3D Christmas Card Online',
  'corporate-client-holiday-christmas-card-etiquette': 'Corporate & Client Holiday Card Guide',
  'long-distance-christmas-traditions-virtual-celebrations': 'Celebrating Christmas Across Time Zones',
  'christmas-card-photo-design-color-typography-guide': '2026 Holiday Card Design & Type Guide',
  'the-evolution-of-keepsakes-from-paper-to-digital-ecards': 'Why We Still Keep Old Notes & Cards',
  'how-to-write-touching-birthday-wishes': 'Write Better Birthday Card Messages',
  'the-art-of-modern-digital-greeting-cards': '5-Minute Habit for Stronger Friendships',
  'choosing-ambient-soundscapes-for-greetings': 'Songs, Memory & Greeting Card Music',
  'national-girlfriends-day-card-writing-guide': 'Sweet Notes for Your Girlfriend Guide',
  'digital-wedding-wishes-anniversary-etiquette': 'What to Write in a Wedding Card Guide',
  'comforting-get-well-soon-wishes-sympathy-guide': 'Comforting Words for Get Well & Grief',
  'complete-guide-to-free-greeting-card-generator': 'Make a Thoughtful Card in 5 Minutes',
  '100-best-birthday-wishes-messages-guide': '100+ Real Birthday Wishes & Messages',
  'congratulations-card-wishes-etiquette': 'Celebrate Big Wins With Better Words',
  'digital-ecards-vs-traditional-paper-cards': 'Paper Cards vs Digital E-Cards Guide',
  'how-to-send-digital-greeting-card-instantly': 'Send a Last-Minute Birthday Card Fast',
  'the-ultimate-greeting-card-etiquette-guide': 'Simple Rules of Thoughtful Greeting',
  'milestone-birthday-wishes-encyclopedia': 'Milestone Birthday Wishes: 30, 40, 50+',
  'why-virtual-keepsakes-beat-text-messages': 'Why E-Cards Beat Plain Text Messages',
  'professional-and-workplace-greeting-card-etiquette': 'Workplace & Coworker Card Etiquette',
  'the-environmental-cost-of-paper-cards-vs-zero-waste-ecards': 'Eco-Friendly Holiday Card Ideas',
  'the-evolution-of-christmas-cards-and-holiday-gifting': 'History of Christmas Cards & Gifting',
};

export function getBlogSeoTitle(slug: string, fallbackTitle: string): string {
  return BLOG_SEO_TITLES[slug] || fallbackTitle;
}

/**
 * Common FAQs for general fallback & keyword landing pages
 */
const COMMON_FAQS = [
  {
    q: "Is PreciousWishes free to use?",
    a: "Standard 3D greeting cards and Quick Wish are free with zero sign-up. Doodles use a short sponsor clip. PreciousWeddings (/weddings) offers bespoke digital wedding invitations at LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp."
  },
  {
    q: "Do recipients need an app or account?",
    a: "No. Recipients simply tap your short link on WhatsApp, iMessage, SMS, or email to open the interactive 3D card directly in their browser."
  },
  {
    q: "How is card privacy handled?",
    a: "Personal shared card links require no accounts, store card data solely to render your private unlisted link (marked noindex), and are never sold or publicly indexed."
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
        "@id": `${BASE_APEX_URL}/#organization`,
        "name": SEO_BRAND_NAME,
        "alternateName": ["PreciousWishes", "PreciousWishes Greeting Cards"],
        "url": BASE_APEX_URL,
        "logo": {
          "@type": "ImageObject",
          "url": `${BASE_APEX_URL}/android-chrome-192x192.png`,
          "width": 192,
          "height": 192
        },
        "image": `${BASE_APEX_URL}/preview-banner.png`,
        "description": "PreciousWishes offers free 3D greeting cards and Quick Wish with zero sign-up, Doodles via a short sponsor clip, and PreciousWeddings digital wedding invitations at LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp.",
        "contactPoint": {
          "@type": "ContactPoint",
          "email": "hello@preciouswishes.com",
          "contactType": "customer support"
        },
        "knowsAbout": [
          "Free Online Greeting Cards",
          "Quick Wish Sender",
          "Birthday Card Generator",
          "Animated Christmas Cards",
          "3D Folding Digital Envelopes",
          "Editorial Stationery & Wax Seals"
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${BASE_APEX_URL}/#website`,
        "name": SEO_BRAND_NAME,
        "alternateName": ["PreciousWishes"],
        "url": BASE_APEX_URL,
        "inLanguage": "en-US",
        "publisher": { "@id": `${BASE_APEX_URL}/#organization` },
        "image": `${BASE_APEX_URL}/preview-banner.png`,
        "speakable": {
          "@type": "SpeakableSpecification",
          "cssSelector": ["h1", "meta[name='description']"]
        },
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
        "@id": `${BASE_APEX_URL}/#webapp`,
        "name": "PreciousWishes Free Greeting Card Generator & Wish Sender",
        "alternateName": ["Free E-Card Generator", "Free Wish Sender", "Free E-Wish Maker"],
        "url": BASE_APEX_URL,
        "provider": { "@id": `${BASE_APEX_URL}/#organization` },
        "image": `${BASE_APEX_URL}/preview-banner.png`,
        "description": "Design and send personalized digital greeting cards with 3D envelope physics, procedural audio, confetti, and instant shareable links.",
        "applicationCategory": "DesignApplication",
        "operatingSystem": "Web Browser",
        "isAccessibleForFree": true,
        "browserRequirements": "Requires JavaScript. Requires HTML5.",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock"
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

  // Standalone Weddings Portal SEO schema (100% independent web property identity — zero e-card references)
  if (normPath === '/weddings') {
    const weddingsUrl = `${BASE_APEX_URL}/weddings`;
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${BASE_APEX_URL}/` },
        { "@type": "ListItem", "position": 2, "name": "PreciousWeddings", "item": weddingsUrl }
      ]
    });
    schemas.push({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${weddingsUrl}#website`,
      "name": "PreciousWeddings",
      "alternateName": ["PreciousWeddings Sri Lanka", "PreciousWishes Weddings"],
      "url": weddingsUrl,
      "inLanguage": "en-LK",
      "description": "Standalone Sri Lankan digital wedding invitation house offering Kandyan, Traditional, Western, and Military ceremony stationery with private table lookup and RSVP.",
      "image": `${BASE_APEX_URL}/og-weddings.jpg`
    });
    schemas.push({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${weddingsUrl}#webpage`,
      "url": weddingsUrl,
      "name": "Digital Wedding Invitations Sri Lanka | PreciousWeddings",
      "isPartOf": { "@id": `${weddingsUrl}#website` },
      "inLanguage": "en-LK",
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": `${BASE_APEX_URL}/og-weddings.jpg`,
        "width": 1200,
        "height": 630
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": ["h1", "meta[name='description']"]
      }
    });
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${weddingsUrl}#service`,
      "name": "PreciousWeddings: Custom Digital Wedding Invitations",
      "url": weddingsUrl,
      "serviceType": "Digital Wedding Stationery & Guest Table RSVP Portal",
      "provider": {
        "@type": "ProfessionalService",
        "name": "PreciousWeddings",
        "url": weddingsUrl,
        "logo": `${BASE_APEX_URL}/android-chrome-192x192.png`,
        "email": "hello@preciouswishes.com",
        "areaServed": {
          "@type": "Country",
          "name": "Sri Lanka"
        }
      },
      "areaServed": {
        "@type": "Country",
        "name": "Sri Lanka"
      },
      "image": `${BASE_APEX_URL}/og-weddings.jpg`,
      "description": "Custom Sri Lankan digital wedding websites across Kandyan Heritage, Traditional Classic, Western Elegance, and Military Honour themes featuring a parting pattern or cover photo opening, ceremony schedule, Google Map directions, calendar saving, and private table RSVP.",
      "offers": {
        "@type": "Offer",
        "price": "2500",
        "priceCurrency": "LKR",
        "availability": "https://schema.org/InStock",
        "url": weddingsUrl,
        "description": "LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp."
      }
    });
    schemas.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": `${weddingsUrl}#editions`,
      "name": "Sri Lankan Wedding Stationery Editions",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Kandyan Heritage",
          "image": `${BASE_APEX_URL}/assets/weddings/edition-kandyan-stationery.webp`,
          "description": "Deep crimson velvet, antique gold hairlines, Liya Wela lotus crest, and Poruwa Nekath timing."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Traditional Classic",
          "image": `${BASE_APEX_URL}/assets/weddings/edition-traditional-stationery.webp`,
          "description": "Sandalwood ivory parchment, Karthu Pahana brass oil lamp motif, and Gedara Yaama Homecoming itinerary."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Western Elegance",
          "image": `${BASE_APEX_URL}/assets/weddings/edition-western-stationery.webp`,
          "description": "Cotton vellum stationery, white rose and olive crest, and cathedral or garden cocktail itinerary."
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "Military Honour",
          "image": `${BASE_APEX_URL}/assets/weddings/edition-military-stationery.webp`,
          "description": "Midnight regimental navy, bullion gold trim, crossed sabres emblem, and Guard of Honour Sabre Arch timing."
        }
      ]
    });
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How does the LKR 2,500 pricing work?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "LKR 2,500 covers up to 100 guests, including your unlisted couple URL, 3D opening, ceremony schedule, and Google Map. More than 100 guests? Message us on WhatsApp."
          }
        },
        {
          "@type": "Question",
          "name": "Can we use our own couple photo instead of the pattern cover?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Every URL defaults to a fast Sri Lankan cultural pattern opening, and you can switch anytime to a WebP-optimized couple portrait."
          }
        },
        {
          "@type": "Question",
          "name": "Can one link cover both Poruwa and Homecoming?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Include Nekath timings, Poruwa, Sabre Arch, and Gedara Yaama Homecoming details cleanly in one private schedule."
          }
        },
        {
          "@type": "Question",
          "name": "How is our guest list kept private?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Your invitation URL is unlisted and ad-free. Guests enter only their name to view their own assigned table, seat count, and RSVP form."
          }
        }
      ]
    });
    return schemas;
  }

  // 2. Category / Template Category Pages
  const catKey = normalizeCategoryPath(normPath);
  if (catKey && CATEGORY_CONTENT[catKey]) {
    const cat = CATEGORY_CONTENT[catKey];
    schemas.push(makeBreadcrumb([
      { name: "Templates", url: `${BASE_APEX_URL}/templates` },
      { name: cat.title, url: canonicalUrl }
    ]));

    // SoftwareApplication Schema with Offer $0 (accurate tool entity for free digital stationery)
    schemas.push({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": `Free ${cat.title} Maker`,
      "description": cat.tagline || cat.metaDescription,
      "image": `${BASE_APEX_URL}/preview-banner.png`,
      "applicationCategory": "DesignApplication",
      "operatingSystem": "Web Browser",
      "isAccessibleForFree": true,
      "provider": {
        "@type": "Organization",
        "name": SEO_BRAND_NAME,
        "url": BASE_APEX_URL
      },
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock",
        "url": canonicalUrl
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
      "@type": "SoftwareApplication",
      "name": "PreciousWishes Free Digital Greeting Card Templates Studio",
      "image": `${BASE_APEX_URL}/preview-banner.png`,
      "applicationCategory": "DesignApplication",
      "operatingSystem": "Web Browser",
      "isAccessibleForFree": true,
      "provider": { "@type": "Organization", "name": SEO_BRAND_NAME, "url": BASE_APEX_URL },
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
      "name": "Greeting Card Wishes and Messages Library",
      "description": "Curated collection of 44 English wishes for birthdays, thank you notes, congratulations, get well wishes, anniversaries and New Year.",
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
    '/doodles': 'Doodles',
    '/christmas/handwritten': 'Hand Written Card',
    '/christmas-card': 'Christmas Cards',
    '/christmas-cards': 'Christmas Cards',
    '/wedding-invitations': 'Wedding Invitations',
    '/holiday-cards': 'Holiday Cards'
  };

  const pageName = pageNameMap[normPath] || 'Digital Cards';
  schemas.push(makeBreadcrumb([{ name: pageName, url: canonicalUrl }]));

  // SoftwareApplication & HowTo schema for builders and generators
  if (normPath === '/create' || normPath === '/quick' || normPath === '/christmas' || normPath.includes('generator') || normPath.includes('card') || normPath.includes('wish')) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": `${pageName}: Free Online E-Cards`,
      "description": "Create, customize, and deliver bespoke digital greeting cards with music, 3D animations, and short shareable links.",
      "image": `${BASE_APEX_URL}/preview-banner.png`,
      "applicationCategory": "DesignApplication",
      "operatingSystem": "Web Browser",
      "isAccessibleForFree": true,
      "provider": { "@type": "Organization", "name": SEO_BRAND_NAME, "url": BASE_APEX_URL },
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock"
      }
    });

    if (normPath === '/create' || normPath === '/quick' || normPath === '/quick-wish' || normPath === '/send-wish' || normPath === '/christmas' || normPath === '/greeting-card-generator' || normPath === '/birthday-card-generator' || normPath === '/wish-generator') {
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

  // WebApplication + FAQPage schema for Doodles sketchbook studio
  if (normPath === '/doodles') {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "@id": `${BASE_APEX_URL}/doodles#webapp`,
      "name": "PreciousWishes Doodles: Cheerful Drawing Card Maker",
      "url": `${BASE_APEX_URL}/doodles`,
      "image": `${BASE_APEX_URL}/og-doodles.png`,
      "description": "Draw cheerful doodles, cute sketches, and sweet notes with an optional MP3 song, then share a private reveal link on WhatsApp after a short sponsor clip unlock.",
      "applicationCategory": "DesignApplication",
      "operatingSystem": "Web Browser",
      "isAccessibleForFree": true,
      "browserRequirements": "Requires JavaScript. Requires HTML5 Canvas.",
      "provider": { "@type": "Organization", "name": SEO_BRAND_NAME, "url": BASE_APEX_URL },
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock",
        "description": "Free to draw; private share link unlocked via a short sponsor clip per doodle draft."
      }
    });
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What can I draw and send with Doodles?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sketch silly smiley faces, little hearts, flowers, inside jokes, quick apologies, or sweet love notes and send them as a cheerful private link."
          }
        },
        {
          "@type": "Question",
          "name": "Can I attach a song to my doodle?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Upload an MP3 file or paste a direct MP3 link. Your song plays as the doodle slowly reveals from top to bottom."
          }
        },
        {
          "@type": "Question",
          "name": "Does it work smoothly on phones and computers?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Draw with a finger, stylus, or mouse, and recipients open your doodle right inside any browser with no app or account needed."
          }
        },
        {
          "@type": "Question",
          "name": "Is Doodles free to share?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Drawing is free. Watch one short sponsor clip per doodle draft to unlock and generate your private share link."
          }
        },
        {
          "@type": "Question",
          "name": "Are shared doodle links private?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Shared doodle links carry noindex tags so search engines exclude your personal drawings."
          }
        }
      ]
    });
  }

  // FAQPage schema for handwritten couple & apology card route
  if (normPath === '/christmas/handwritten') {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How can I use this to say sorry to my girlfriend?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Write a sincere apology in your own handwriting, attach a song that means something to both of you, and send the private link. It reveals slowly so your words arrive softly."
          }
        },
        {
          "@type": "Question",
          "name": "What creative notes do couples write here?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Couples use it for making up after a disagreement, late night love notes, long distance reminders, morning birthday messages, anniversary letters, and quiet thank you notes."
          }
        },
        {
          "@type": "Question",
          "name": "Can I add a personal song to the card?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Upload an MP3 file or paste a direct MP3 link. The music plays automatically as your handwriting fades in from top to bottom."
          }
        },
        {
          "@type": "Question",
          "name": "Does the card reveal work on any phone?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Recipients open your link in any mobile or desktop browser with no app or account needed."
          }
        },
        {
          "@type": "Question",
          "name": "Is the hand written card free to share?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Creating your card is free. Watch one short sponsor clip per card draft to unlock and generate your private share link."
          }
        },
        {
          "@type": "Question",
          "name": "Can I keep the note private between us?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Shared note links are marked noindex so search engines never list your personal message."
          }
        }
      ]
    });
  }

  // Service / Offer schema for /wedding-invitations matching PreciousWeddings pricing (LKR 2,500 for up to 100 guests)
  if (normPath === '/wedding-invitations') {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "PreciousWeddings: Digital Wedding Invitations",
      "url": `${BASE_APEX_URL}/weddings`,
      "serviceType": "Digital Wedding Stationery & Guest Table RSVP Portal",
      "provider": {
        "@type": "ProfessionalService",
        "name": "PreciousWeddings",
        "url": `${BASE_APEX_URL}/weddings`,
        "email": "hello@preciouswishes.com",
        "areaServed": {
          "@type": "Country",
          "name": "Sri Lanka"
        }
      },
      "description": "Custom 3D digital wedding invitations with WhatsApp sharing, ceremony schedules, Google Map directions, and private guest table RSVP.",
      "offers": {
        "@type": "Offer",
        "price": "2500",
        "priceCurrency": "LKR",
        "availability": "https://schema.org/InStock",
        "url": `${BASE_APEX_URL}/weddings`,
        "description": "LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp."
      }
    });
  }

  // Exact FAQPage schema synced to the 13 visible items on /faq
  if (normPath === '/faq') {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": FAQ_ITEMS.map(f => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.a
        }
      }))
    });
  }

  // Exact FAQPage schema synced to pricing page
  if (normPath === '/pricing') {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How much does PreciousWishes cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Standard 3D greeting cards and Quick Wish are free with no ads and zero sign-up. Doodles use one short sponsor clip per draft. PreciousWeddings digital wedding invitations on /weddings are LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp."
          }
        },
        {
          "@type": "Question",
          "name": "Does my recipient have to pay to open a card?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Recipients open your shared 3D greeting card link directly in any mobile or desktop browser with zero fees, ads, or downloads."
          }
        },
        {
          "@type": "Question",
          "name": "Are there limits on how many standard greeting cards I can send?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. You can create and send unlimited standard 3D greeting cards and Quick Wishes for free."
          }
        }
      ]
    });
  }

  // FAQPage schema for pages with FAQs (excluding /faq and /pricing which use dedicated FAQs above)
  if (normPath === '/christmas' || normPath.includes('generator') || normPath.includes('wish')) {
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
