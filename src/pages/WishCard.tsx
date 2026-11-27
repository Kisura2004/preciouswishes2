import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useParams, Link } from 'react-router-dom';
import { 
  Send, 
  Copy, 
  Check, 
  Volume2, 
  VolumeX, 
  Heart, 
  ArrowRight, 
  MessageCircle, 
  RotateCcw,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Sparkles,
  Bell,
  Zap
} from 'lucide-react';
import { db, doc, getDoc } from '../lib/firebase';
import { createShortCard, fetchCardBySlug } from '../lib/cardApi';
import type { StoredCardRecord } from '../types';
import { PopularWishesDirectory } from '../components/PopularWishesDirectory';
import { CatHeartLogo } from '../components/CatHeartLogo';
import { globalSynth } from '../utils/audioSynth';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { useSiteConfig, getResolvedFestivalYear } from '../context/SiteConfigContext';
import { 
  FlyingBatSvg, 
  JackOLanternSvg, 
  FloatingGhostSvg, 
  WitchHatSvg, 
  SpiderWebSvg, 
  FullMoonSilhouetteSvg,
  AnimatedBatSvg,
  IntricateCornerCobweb,
  FlickeringJackOLanternSvg,
  ArticulatedSkeletonSvg,
  BatSwarmLayer
} from '../components/HalloweenAssets';
import {
  HighQualityChristmasTreeSvg,
  SnowfallAnimationLayer,
  GoldenBellClusterSvg,
  ChristmasHollySvg
} from '../components/ChristmasAssets';
import HalloweenWishCreator, { HALLOWEEN_THEMES } from '../components/HalloweenWishCreator';
import RecipientReturnCard from '../components/RecipientReturnCard';

export type HalloweenStyle = 'haunted_midnight' | 'witch_magic' | 'ghostly_fog' | 'pumpkin_patch';

export interface WishCardProps {
  defaultTheme?: 'christmas' | 'newyear' | 'holiday' | 'halloween';
  initialCard?: StoredCardRecord;
}

export interface WishCardData {
  id: string;
  senderName: string;
  recipientName?: string;
  mode?: 'sender' | 'recipient';
  theme: 'christmas' | 'newyear' | 'holiday' | 'halloween';
  halloweenStyle?: HalloweenStyle;
  halloweenThemeId?: string;
  customMessage?: string;
  createdAt?: string;
  views?: number;
}

const HALLOWEEN_STYLES_CONFIG: Record<HalloweenStyle, {
  label: string;
  badge: string;
  desc: string;
  accentText: string;
  borderColor: string;
  cardBg: string;
  glowGradient: string;
  defaultMessage: string;
  palette: string[];
  lore: string;
}> = {
  haunted_midnight: {
    label: 'Haunted Midnight',
    badge: 'Moonlit Shadows & Bats',
    desc: 'Deep obsidian skies, glowing jack-o\'-lanterns, and flying bats.',
    accentText: 'text-orange-400',
    borderColor: 'border-orange-500/60',
    cardBg: 'from-[#190a21] via-[#110617] to-[#07020a]',
    glowGradient: 'from-orange-600 via-amber-500 to-purple-800',
    defaultMessage: 'Wishing you an enchanting night filled with thrilling chills, glowing pumpkins, and sweet autumn wonders!',
    palette: ['#190a21', '#ea580c', '#fbbf24', '#7c3aed'],
    lore: 'Inspired by harvest full moons illuminating gothic church towers and fluttered bat wings across starry midnight skies.'
  },
  witch_magic: {
    label: 'Witch\'s Potion',
    badge: 'Mystic Spells & Cauldrons',
    desc: 'Gothic violet, witch hats, spiderwebs, and bubbling magic.',
    accentText: 'text-purple-300',
    borderColor: 'border-purple-500/60',
    cardBg: 'from-[#2a073d] via-[#1a0426] to-[#0a0112]',
    glowGradient: 'from-purple-600 via-fuchsia-500 to-indigo-900',
    defaultMessage: 'You\'ve cast an eternal spell on my heart! May your cauldron overflow with sweet treats, laughter, and autumn enchantment!',
    palette: ['#2a073d', '#9333ea', '#c084fc', '#f43f5e'],
    lore: 'Evokes bubbling cauldrons, ancient spell books, starry night-blooming jasmine, and velvet violet apothecary jars.'
  },
  ghostly_fog: {
    label: 'Phantom Fog',
    badge: 'Ethereal Apparitions',
    desc: 'Moonlit cemetery fog and friendly glowing phantoms.',
    accentText: 'text-cyan-300',
    borderColor: 'border-cyan-500/50',
    cardBg: 'from-[#0d1627] via-[#080d17] to-[#03060d]',
    glowGradient: 'from-cyan-600 via-indigo-600 to-slate-900',
    defaultMessage: 'Have a fang-tastic, bootiful, and spooktacular Halloween! May friendly phantoms guide unlimited sweet candy to your door!',
    palette: ['#0d1627', '#0284c7', '#38bdf8', '#e0f2fe'],
    lore: 'Captures the serene mystery of damp autumn morning mist swirling across willow branches with playful glowing spirits.'
  },
  pumpkin_patch: {
    label: 'Pumpkin Harvest',
    badge: 'Warm Autumn Ember',
    desc: 'Cozy rustic harvest amber with glowing carved pumpkins.',
    accentText: 'text-amber-400',
    borderColor: 'border-amber-500/60',
    cardBg: 'from-[#2e1305] via-[#1c0a02] to-[#0c0401]',
    glowGradient: 'from-amber-600 via-orange-500 to-yellow-600',
    defaultMessage: 'Wishing you a cozy, harvest-filled autumn evening with glowing jack-o\'-lanterns, sweet treats, and pumpkin smiles!',
    palette: ['#2e1305', '#d97706', '#f59e0b', '#fef3c7'],
    lore: 'Celebrates cider mills, crisp fallen leaves, woodsmoke on cold breezes, and warmly flickering front-porch lanterns.'
  }
};

interface MessageCategory {
  id: string;
  title: string;
  desc: string;
  messages: string[];
}

const EDITORIAL_MESSAGE_CATEGORIES: MessageCategory[] = [
  {
    id: 'spooky',
    title: 'Spooky & Gothic Lore',
    desc: 'Mysterious, atmospheric blessings evocative of midnight full moons and autumn fog.',
    messages: [
      'When witches go riding and black cats are seen, the moon laughs and whispers, \'tis near Halloween! Wishing you a magical night!',
      'May the ancient autumn spirits bring thrilling wonders, cozy candlelight, and delightful surprises to your doorstep tonight.',
      'Wishing you a haunted midnight illuminated by warm pumpkins, starlight, and the mysterious rustle of fallen autumn leaves.',
      'Step softly into the shadows tonight, for wonder and sweetness linger behind every corner. Happy All Hallows\' Eve!'
    ]
  },
  {
    id: 'funny',
    title: 'Witty, Funny & Puns',
    desc: 'Lighthearted humor, sweet candy banter, and playful monster puns for friends and coworkers.',
    messages: [
      'Creep it real, stay spooky, and remember: calories from Halloween candy don\'t count after sunset!',
      'Fangs for being such an incredible friend! Wishing you a fang-tastic Halloween loaded with treats and zero tricks!',
      'I\'m just here for the boos... and the unlimited chocolate! Wishing you a spooktacular and sweet All Hallows\' Eve!',
      'If you\'ve got it, haunt it! May your costume be legendary and your treat bucket completely overflowing tonight.'
    ]
  },
  {
    id: 'romantic',
    title: 'Cute & Romantic Soulmates',
    desc: 'Affectionate lines celebrating your favorite ghoul, partner, or spooky soulmate.',
    messages: [
      'You\'ve cast an eternal spell on my heart! Happy Halloween to my favorite ghoul, my soulmate, and my forever adventure partner.',
      'No tricks, just the sweetest treat: having you in my life. Wishing my favorite human the coziest, happiest Halloween!',
      'You make my heart flutter faster than a vampire bat in the harvest midnight sky. Happy Halloween, my love!',
      'I\'d walk through every haunted house in the world as long as you\'re holding my hand. Happy Halloween, gorgeous!'
    ]
  },
  {
    id: 'family',
    title: 'Kids & Family Traditions',
    desc: 'Joyful, sweet, and safe wishes perfect for neighborhood trick-or-treaters and relatives.',
    messages: [
      'Wishing your whole family a safe, spooktacular night filled with costume fun, laughter, and endless candy wrappers!',
      'May your jack-o\'-lantern burn bright and guide bags of delicious candy straight to your doorstep tonight!',
      'Hope your Halloween is filled with more treats than tricks and boundless laughter with the people you love most!',
      'Sending warm autumn hugs and sweetest wishes for a festive, safe, and happy trick-or-treat evening!'
    ]
  }
];

const HALLOWEEN_FAQS = [
  {
    q: 'How does this free Halloween greeting card generator work?',
    a: 'You simply enter your name, pick one of our four seasonal themes (Haunted Midnight, Witch\'s Potion, Phantom Fog, or Pumpkin Harvest), select or write a message, and click \'Create & Get My Share Link\'. We generate a lightweight, private link you can immediately share via WhatsApp, iMessage, SMS, or social media.'
  },
  {
    q: 'Is this Halloween card 100% free to send and receive?',
    a: 'Yes, completely free forever. There are zero subscriptions, paywalls, or forced email signups. You can generate unlimited cards for all your friends, family, and coworkers.'
  },
  {
    q: 'Do recipients need to download an application or sign up?',
    a: 'No app download is required. When recipients tap your link, the card opens instantly inside their default mobile or desktop browser with interactive envelope unfolding and gentle ambient gothic chimes.'
  },
  {
    q: 'Can recipients create their own Halloween cards after opening mine?',
    a: 'Yes! Directly underneath the card presentation, recipients can enter their name, select a theme, and create their own cards in seconds without ever having to navigate away or open a complicated graphics editor.'
  },
  {
    q: 'How does the background music audio work?',
    a: 'Our audio engine uses Web Audio synthesis to play gentle, procedural gothic chime melodies in a soothing minor key. It respects mobile autoplay policies: users simply tap the wax seal or audio toggle to activate the soundscape.'
  },
  {
    q: 'How long do generated Halloween card links stay active?',
    a: 'Our links are permanently accessible. The card styling and message parameters are cleanly preserved so your friends can revisit and treasure their Halloween wish today, tomorrow, or years into the future.'
  },
  {
    q: 'Can I send this Halloween card on WhatsApp and iMessage?',
    a: 'Yes! We provide dedicated 1-tap WhatsApp sharing and 1-tap link copying formatted with OpenGraph preview cards so the recipient sees a rich, beautiful card invitation before even opening the link.'
  },
  {
    q: 'Are our personal names and greetings kept private?',
    a: 'Yes. We do not sell your personal data or index private personal recipient names in search engines. The sharing parameters are encoded directly for the recipient without intrusive ad trackers.'
  }
];

export default function WishCard({ defaultTheme, initialCard }: WishCardProps = {}) {
  const { siteConfig } = useSiteConfig();
  const [searchParams] = useSearchParams();
  const { wishId: paramWishId } = useParams<{ wishId?: string }>();
  const wishIdFromUrl = paramWishId || searchParams.get('id') || searchParams.get('w');
  const nameFromUrl = searchParams.get('from') || searchParams.get('sender') || searchParams.get('name');
  const recipientFromUrl = searchParams.get('to') || searchParams.get('recipient');
  const modeFromUrl = (searchParams.get('mode') as 'sender' | 'recipient') || (nameFromUrl && !recipientFromUrl ? 'sender' : recipientFromUrl ? 'recipient' : 'sender');
  const hthemeFromUrl = searchParams.get('htheme');
  const themeFromUrl = searchParams.get('theme') as any;
  const styleFromUrl = searchParams.get('hstyle') as HalloweenStyle;
  const msgFromUrl = searchParams.get('msg');

  const computedInitialTheme: 'christmas' | 'newyear' | 'holiday' | 'halloween' = 
    defaultTheme || 
    (themeFromUrl && ['christmas', 'newyear', 'holiday', 'halloween'].includes(themeFromUrl) ? themeFromUrl : null) ||
    (typeof window !== 'undefined' && (window.location.pathname.includes('halloween') || window.location.pathname.startsWith('/halloween')) ? 'halloween' : 'christmas');

  // Input state for creating own card
  const [senderName, setSenderName] = useState<string>('');
  const [selectedTheme, setSelectedTheme] = useState<'christmas' | 'newyear' | 'holiday' | 'halloween'>(computedInitialTheme);
  const [selectedHalloweenStyle, setSelectedHalloweenStyle] = useState<HalloweenStyle>(styleFromUrl || 'haunted_midnight');
  const [customWishMessage, setCustomWishMessage] = useState<string>('');
  
  // Card Display State
  const [activeWish, setActiveWish] = useState<WishCardData | null>(null);
  const [, setIsLoading] = useState<boolean>(true);
  
  // Interaction & UI State
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [shareUrl, setShareUrl] = useState<string>('');
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);
  const [isOpened, setIsOpened] = useState<boolean>(false);
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const [justGenerated, setJustGenerated] = useState<boolean>(false);
  
  // High Value Section States
  const [activeMessageTab, setActiveMessageTab] = useState<string>('spooky');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const generatorRef = useRef<HTMLDivElement>(null);

  const isHalloween = (activeWish?.theme || selectedTheme) === 'halloween';
  const festivalYear = getResolvedFestivalYear(siteConfig.features?.festivalYear);
  const hasSpecificReceivedWish = isHalloween && Boolean(wishIdFromUrl || nameFromUrl || recipientFromUrl || (activeWish && activeWish.id !== 'default'));

  const currentHalloweenStyle: HalloweenStyle = activeWish?.halloweenStyle || selectedHalloweenStyle || 'haunted_midnight';
  const currentStyleConfig = HALLOWEEN_STYLES_CONFIG[currentHalloweenStyle] || HALLOWEEN_STYLES_CONFIG.haunted_midnight;

  // Selected Halloween theme from the 6 curated presets
  const activeHalloweenThemeObj = HALLOWEEN_THEMES.find(t => t.id === (activeWish?.halloweenThemeId || hthemeFromUrl)) || HALLOWEEN_THEMES[0];

  // Names & Dynamic Headings
  const currentSender = activeWish?.senderName || (nameFromUrl ? decodeURIComponent(nameFromUrl) : '');
  const currentRecipient = activeWish?.recipientName || (recipientFromUrl ? decodeURIComponent(recipientFromUrl) : '');
  const currentMode = activeWish?.mode || modeFromUrl || 'sender';

  const getHalloweenCardHeading = () => {
    if (currentSender && currentRecipient) {
      return `Hello ${currentRecipient}! ${currentSender} wished you a Happy Halloween!`;
    }
    if (currentMode === 'recipient' && currentRecipient) {
      return `Wishing you a Happy Halloween, ${currentRecipient}!`;
    }
    if (currentSender) {
      return `"${currentSender} wished you a Happy Halloween!"`;
    }
    return `"Wishing you a Happy Halloween!"`;
  };

  const getHalloweenSealText = () => {
    if (currentSender && currentRecipient) {
      return `To: ${currentRecipient} • From: ${currentSender}`;
    }
    if (currentMode === 'recipient' && currentRecipient) {
      return `Special Delivery For: ${currentRecipient}`;
    }
    if (currentSender) {
      return `Special Autumn Delivery From: ${currentSender}`;
    }
    return `Special Autumn Delivery`;
  };

  // Audio helper
  const toggleMusic = () => {
    if (isMusicPlaying) {
      globalSynth.stop();
      setIsMusicPlaying(false);
    } else {
      const melodyKey = isHalloween ? 'halloween' : 'christmas';
      globalSynth.playMelody(melodyKey, 'celeste');
      setIsMusicPlaying(true);
    }
  };

  useEffect(() => {
    return () => {
      globalSynth.stop();
    };
  }, []);

  // Fetch or initialize wish
  useEffect(() => {
    const loadWish = async () => {
      if (initialCard) {
        const p = initialCard.payload || {};
        const wishObj: WishCardData = {
          id: initialCard.slug,
          senderName: initialCard.senderName || p.senderName || 'Someone special',
          recipientName: initialCard.recipientName || p.recipientName,
          mode: p.mode || (initialCard.recipientName ? 'recipient' : 'sender'),
          theme: p.theme || (initialCard.cardType === 'halloween' ? 'halloween' : computedInitialTheme),
          halloweenStyle: p.halloweenStyle || 'haunted_midnight',
          halloweenThemeId: p.halloweenThemeId || initialCard.themeId,
          customMessage: initialCard.message || p.customMessage,
          createdAt: initialCard.createdAt,
        };
        setActiveWish(wishObj);
        setSelectedTheme(wishObj.theme);
        if (wishObj.halloweenStyle) setSelectedHalloweenStyle(wishObj.halloweenStyle);
        if (wishObj.customMessage) setCustomWishMessage(wishObj.customMessage);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);

      // 1. If ID parameter is provided, check unified card API first, then Firestore / server fallback
      if (wishIdFromUrl) {
        try {
          const card = await fetchCardBySlug(wishIdFromUrl);
          if (card) {
            const p = card.payload || {};
            const data: WishCardData = {
              id: card.slug,
              senderName: card.senderName || p.senderName || 'Someone special',
              recipientName: card.recipientName || p.recipientName,
              mode: p.mode || (card.recipientName ? 'recipient' : 'sender'),
              theme: p.theme || (card.cardType === 'halloween' ? 'halloween' : computedInitialTheme),
              halloweenStyle: p.halloweenStyle || 'haunted_midnight',
              halloweenThemeId: p.halloweenThemeId || card.themeId,
              customMessage: card.message || p.customMessage,
              createdAt: card.createdAt,
            };
            setActiveWish(data);
            setSelectedTheme(data.theme || computedInitialTheme);
            if (data.halloweenStyle) setSelectedHalloweenStyle(data.halloweenStyle);
            if (data.customMessage) setCustomWishMessage(data.customMessage);
            setIsLoading(false);
            return;
          }
        } catch {}

        try {
          const docRef = doc(db, 'interactive_wishes', wishIdFromUrl);
          const snap = await getDoc(docRef);
          if (snap.exists()) {
            const data = snap.data() as WishCardData;
            setActiveWish(data);
            setSelectedTheme(data.theme || computedInitialTheme);
            if (data.halloweenStyle) {
              setSelectedHalloweenStyle(data.halloweenStyle);
            }
            if (data.customMessage) {
              setCustomWishMessage(data.customMessage);
            }
            setIsLoading(false);
            return;
          }
        } catch (err) {
          console.warn('Firestore fetch failed, checking server fallback:', err);
        }

        // Try server endpoint fallback
        try {
          const res = await fetch(`/api/interactive-wishes/${wishIdFromUrl}`);
          if (res.ok) {
            const data = await res.json();
            setActiveWish(data);
            setSelectedTheme(data.theme || computedInitialTheme);
            if (data.halloweenStyle) {
              setSelectedHalloweenStyle(data.halloweenStyle);
            }
            if (data.customMessage) {
              setCustomWishMessage(data.customMessage);
            }
            setIsLoading(false);
            return;
          }
        } catch (err) {
          console.warn('Server fetch fallback failed:', err);
        }
      }

      // 2. If query params provided directly (?from=Alex&to=Sarah&htheme=...)
      if (nameFromUrl || recipientFromUrl) {
        const decodedSender = nameFromUrl ? decodeURIComponent(nameFromUrl) : '';
        const decodedRecipient = recipientFromUrl ? decodeURIComponent(recipientFromUrl) : '';
        const decodedMsg = msgFromUrl ? decodeURIComponent(msgFromUrl) : undefined;
        setActiveWish({
          id: 'shared',
          senderName: decodedSender,
          recipientName: decodedRecipient,
          mode: modeFromUrl,
          theme: computedInitialTheme,
          halloweenStyle: styleFromUrl || 'haunted_midnight',
          halloweenThemeId: hthemeFromUrl || undefined,
          customMessage: decodedMsg
        });
        setSelectedTheme(computedInitialTheme);
        if (styleFromUrl) setSelectedHalloweenStyle(styleFromUrl);
        if (decodedMsg) setCustomWishMessage(decodedMsg);
        setIsLoading(false);
        return;
      }

      // 3. Default state
      if (computedInitialTheme === 'halloween') {
        setActiveWish(null);
      } else {
        setActiveWish({
          id: 'default',
          senderName: 'Santa & PreciousWishes',
          theme: 'christmas',
          halloweenStyle: 'haunted_midnight'
        });
      }
      setSelectedTheme(computedInitialTheme);
      setIsLoading(false);
    };

    loadWish();
  }, [wishIdFromUrl, nameFromUrl, recipientFromUrl, modeFromUrl, hthemeFromUrl, themeFromUrl, styleFromUrl, msgFromUrl, computedInitialTheme]);

  // Handle building new wish
  const handleGenerateWish = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = senderName.trim();
    if (!cleanName) return;

    setIsCreating(true);

    const wishPayload: WishCardData = {
      id: 'pending',
      senderName: cleanName,
      theme: selectedTheme,
      halloweenStyle: selectedTheme === 'halloween' ? selectedHalloweenStyle : undefined,
      customMessage: customWishMessage.trim() || undefined,
      createdAt: new Date().toISOString()
    };

    const result = await createShortCard({
      cardType: selectedTheme === 'halloween' ? 'halloween' : 'christmas',
      senderName: cleanName,
      message: customWishMessage.trim() || undefined,
      occasion: selectedTheme,
      themeId: selectedTheme === 'halloween' ? selectedHalloweenStyle : selectedTheme,
      payload: wishPayload as any,
    });

    wishPayload.id = result.slug;
    const shortUrl = result.url;
    setShareUrl(shortUrl);
    setActiveWish(wishPayload);
    setJustGenerated(true);
    setIsOpened(true);
    setIsCreating(false);

    // Auto-start melody
    try {
      const melodyKey = selectedTheme === 'halloween' ? 'halloween' : 'christmas';
      globalSynth.playMelody(melodyKey, 'celeste');
      setIsMusicPlaying(true);
    } catch {
      // Audio autoplay policy fallback
    }

    // Scroll to the card display
    const cardElement = document.getElementById('interactive-card-anchor');
    if (cardElement) {
      cardElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const copyToClipboard = () => {
    const url = shareUrl || window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
    });
  };

  const shareViaWhatsApp = () => {
    const url = shareUrl || window.location.href;
    const name = activeWish?.senderName || 'Someone special';
    const text = isHalloween
      ? encodeURIComponent(`${name} sent you an interactive spooky Halloween greeting card on PreciousWishes! Open your card here: ${url}`)
      : encodeURIComponent(`${name} sent you an interactive greeting card on PreciousWishes! Open your card here: ${url}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const handleApplyMessage = (msg: string) => {
    setCustomWishMessage(msg);
    if (generatorRef.current) {
      generatorRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const currentDisplayName = activeWish?.senderName || 'Someone special';

  // Structured Schema for SEO
  const halloweenSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "PreciousWishes - Free Halloween Greeting Cards & Wishes Maker",
    "description": "Create and share free animated Halloween greeting cards and spooky wishes online with custom themes, gothic audio melodies, and instant WhatsApp links.",
    "url": "https://preciouswishes.com/halloween-card",
    "applicationCategory": "GreetingCardApplication",
    "operatingSystem": "All",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    }
  };

  const isSharedRecipientCard = Boolean(activeWish && activeWish.id !== 'default');

  useDocumentMetadata({
    title: isSharedRecipientCard
      ? (currentRecipient
          ? `A special card for ${currentRecipient}${currentDisplayName && currentDisplayName !== 'Someone special' ? ` from ${currentDisplayName}` : ''}`
          : currentDisplayName && currentDisplayName !== 'A Caring Friend'
            ? `You received a 3D musical card from ${currentDisplayName}`
            : `A special card just for you`)
      : (isHalloween
          ? "Free Halloween Cards, Greetings & Spooky E-Cards 2026"
          : "Free Holiday Cards & Celebration Wishes"),
    description: isSharedRecipientCard
      ? "Tap to break the wax seal and open your animated greeting card."
      : (isHalloween
          ? "Send free animated Halloween greeting cards and spooky wishes instantly online. Choose eerie themes, enter your name, and share via WhatsApp with no app required."
          : "Create and send warm, interactive celebration greeting wish cards. Tap to open the envelope and send your own wish!"),
    keywords: isHalloween
      ? "halloween cards, free halloween ecards, halloween greetings, halloween wishes, send halloween card online, spooky greeting cards, trick or treat cards, animated halloween wishes, halloween card messages, free e-card maker"
      : "christmas wish card, merry christmas wish, interactive christmas card, free wish sender, holiday greeting",
    ogImage: initialCard
      ? `https://preciouswishes.com/api/og?slug=${encodeURIComponent(initialCard.slug)}&r=${encodeURIComponent(currentRecipient || '')}&s=${encodeURIComponent(currentDisplayName || '')}&occ=${isHalloween ? 'halloween' : 'christmas'}`
      : 'https://preciouswishes.com/og-envelope.png',
    noindex: isSharedRecipientCard,
    structuredData: isHalloween ? halloweenSchema : undefined
  });

  // Render Theme Centerpiece Graphic using pristine vector artwork
  const renderCenterpieceIllustration = () => {
    if (!isHalloween) {
      return (
        <div className="relative flex flex-col items-center justify-center py-2 animate-fadeIn">
          {/* High-Quality Christmas Tree Centerpiece with Glowing Baubles and Star */}
          <HighQualityChristmasTreeSvg size={156} twinkle={true} />
          <div className="flex items-center justify-center gap-3 pt-3">
            <ChristmasHollySvg size={24} />
            <span className="text-[11px] font-mono tracking-widest text-amber-300 uppercase font-bold">
              Warm Season's Blessings {festivalYear}
            </span>
            <ChristmasHollySvg size={24} />
          </div>
        </div>
      );
    }

    if (activeHalloweenThemeObj) {
      return (
        <div className="relative flex flex-col items-center justify-center py-2">
          {activeHalloweenThemeObj.renderLargeArtwork 
            ? activeHalloweenThemeObj.renderLargeArtwork() 
            : activeHalloweenThemeObj.renderIllustration()}
        </div>
      );
    }

    switch (currentHalloweenStyle) {
      case 'witch_magic':
        return (
          <div className="relative flex flex-col items-center justify-center py-3">
            <WitchHatSvg size={76} className="transform hover:scale-105 transition duration-300" />
            <div className="flex items-center justify-center gap-4 pt-2">
              <SpiderWebSvg size={32} color="#c084fc" />
              <JackOLanternSvg size={48} glow={true} />
              <SpiderWebSvg size={32} color="#c084fc" />
            </div>
          </div>
        );
      case 'ghostly_fog':
        return (
          <div className="relative flex flex-col items-center justify-center py-3">
            <FloatingGhostSvg size={82} className="transform hover:scale-105 transition duration-300 animate-pulse" />
            <div className="flex items-center justify-center gap-4 pt-2">
              <FlyingBatSvg size={32} color="#38bdf8" />
              <JackOLanternSvg size={46} glow={true} />
              <FlyingBatSvg size={32} color="#38bdf8" />
            </div>
          </div>
        );
      case 'pumpkin_patch':
        return (
          <div className="relative flex flex-col items-center justify-center py-3">
            <div className="flex items-center justify-center gap-3">
              <JackOLanternSvg size={66} glow={true} className="transform -rotate-6" />
              <JackOLanternSvg size={54} glow={true} className="transform rotate-6" />
            </div>
            <div className="flex items-center justify-center gap-4 pt-2">
              <FlyingBatSvg size={28} color="#f59e0b" />
              <span className="text-xs font-serif text-amber-300 tracking-widest uppercase font-bold">Harvest Glow</span>
              <FlyingBatSvg size={28} color="#f59e0b" />
            </div>
          </div>
        );
      case 'haunted_midnight':
      default:
        return (
          <div className="relative flex flex-col items-center justify-center py-3">
            <div className="relative flex items-center justify-center">
              <FullMoonSilhouetteSvg size={90} className="transform hover:scale-105 transition duration-500" />
              <div className="absolute -top-1 -right-2">
                <FlyingBatSvg size={32} color="#f97316" className="transform rotate-12" />
              </div>
            </div>
            <div className="flex items-center justify-center gap-4 pt-2">
              <FlyingBatSvg size={24} color="#f97316" />
              <JackOLanternSvg size={52} glow={true} />
              <FlyingBatSvg size={24} color="#f97316" />
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`min-h-screen ${isHalloween ? 'bg-[#0a050d]' : 'bg-[#0c121c]'} text-stone-100 font-sans selection:bg-orange-500 selection:text-white relative overflow-x-hidden`}>
      
      {/* Dynamic Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className={`absolute top-0 left-1/4 w-[600px] h-[600px] ${isHalloween ? 'bg-orange-950/25' : 'bg-red-950/20'} rounded-full blur-[140px] animate-pulse`} />
        <div className={`absolute bottom-0 right-1/4 w-[700px] h-[700px] ${isHalloween ? 'bg-purple-950/30' : 'bg-emerald-950/20'} rounded-full blur-[160px]`} />
      </div>

      {/* Atmospheric Falling Particle System across Full Screen Width */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className="absolute select-none pointer-events-none"
            style={{
              left: `${(i * 4.2) % 98}%`,
              top: `-8%`,
              animation: `snowFall ${8 + (i % 8) * 1.8}s linear infinite`,
              animationDelay: `${(i * 0.45)}s`,
              opacity: (i % 4 === 0) ? 0.75 : 0.45
            }}
          >
            {isHalloween ? (
              i % 4 === 0 ? (
                <FlyingBatSvg size={18 + (i % 3) * 4} color={i % 2 === 0 ? '#f97316' : '#c084fc'} />
              ) : i % 4 === 1 ? (
                <JackOLanternSvg size={16 + (i % 3) * 4} glow={false} />
              ) : i % 4 === 2 ? (
                <FloatingGhostSvg size={18 + (i % 3) * 4} />
              ) : (
                <SpiderWebSvg size={16 + (i % 3) * 3} color="#a1a1aa" />
              )
            ) : (
              <span
                className="block rounded-full bg-white/70"
                style={{
                  width: `${(i % 3) * 2 + 3}px`,
                  height: `${(i % 3) * 2 + 3}px`,
                  filter: 'blur(0.5px)'
                }}
              />
            )}
          </span>
        ))}
      </div>

      <style>{`
        @keyframes snowFall {
          0% {
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 0.8;
          }
          50% {
            transform: translateY(50vh) translateX(${Math.sin(1) * 22}px) rotate(180deg);
            opacity: 0.6;
          }
          100% {
            transform: translateY(105vh) translateX(${Math.sin(2) * 35}px) rotate(360deg);
            opacity: 0.15;
          }
        }
        @keyframes treeSparkle {
          0%, 100% { filter: drop-shadow(0 0 12px rgba(251, 191, 36, 0.4)); }
          50% { filter: drop-shadow(0 0 25px rgba(239, 68, 68, 0.8)); }
        }
        @keyframes pumpkinPulse {
          0%, 100% { filter: drop-shadow(0 0 14px rgba(249, 115, 22, 0.5)); transform: scale(1); }
          50% { filter: drop-shadow(0 0 28px rgba(234, 88, 12, 0.9)); transform: scale(1.03); }
        }
      `}</style>

      {/* Top Floating Full-Width Sub-Header */}
      <header className="sticky top-0 z-30 bg-stone-950/85 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 lg:px-12 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group cursor-pointer">
          <CatHeartLogo size={32} />
          <span className="font-serif font-bold text-sm sm:text-base tracking-tight text-white group-hover:text-amber-400 transition">
            PreciousWishes
          </span>
          <span className={`ml-1 text-[10px] ${isHalloween ? 'bg-gradient-to-r from-orange-600 to-purple-600 border-orange-400/50' : 'bg-red-600/80 border-red-400/40'} text-white font-extrabold px-2.5 py-0.5 rounded-full border uppercase tracking-widest`}>
            {isHalloween ? 'Halloween Greetings' : 'Holiday Greetings'}
          </span>
        </Link>

        <div className="flex items-center gap-3">
          {/* Music toggle button */}
          <button
            type="button"
            onClick={toggleMusic}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer border ${
              isMusicPlaying
                ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-stone-950 border-amber-300 shadow-md animate-pulse'
                : 'bg-white/10 text-stone-300 border-white/20 hover:bg-white/20'
            }`}
            title={isMusicPlaying ? 'Pause background melody' : 'Play background melody'}
          >
            {isMusicPlaying ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span className="hidden sm:inline">{isMusicPlaying ? (isHalloween ? 'Gothic Chimes Playing' : 'Holiday Chimes Playing') : 'Play Ambient Music'}</span>
          </button>

          {/* Quick link to main card editor */}
          <Link
            to="/create"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium bg-white/10 hover:bg-white/20 text-stone-200 transition border border-white/15"
          >
            <span>Design Studio</span>
          </Link>
        </div>
      </header>

      {/* EXPANSIVE FULL-WIDTH CONTAINER */}
      <main className="relative z-10 w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 py-6 sm:py-10 space-y-16">

        {/* HALLOWEEN CREATOR MODE: DISPLAY ONLY NEW CREATOR WHEN NO CARD PAYLOAD LOADED */}
        {isHalloween && !hasSpecificReceivedWish && (
          <section className="animate-fadeIn max-w-5xl mx-auto">
            <HalloweenWishCreator 
              defaultRecipient=""
              defaultSender=""
              defaultMode="sender"
              onWishCreated={(url, wishId, name) => {
                setActiveWish({
                  id: wishId,
                  senderName: name,
                  theme: 'halloween'
                });
                setIsOpened(true);
              }}
            />
          </section>
        )}

        {/* INTERACTIVE CARD VIEW (SHOWN FOR RECEIVED CARDS OR NON-HALLOWEEN HOLIDAY CARDS) */}
        {(!isHalloween || hasSpecificReceivedWish) && (
          <section id="interactive-card-anchor" className={isHalloween ? 'max-w-3xl mx-auto' : 'grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start'}>
            
            {/* THE INTERACTIVE WISH CARD & ENVELOPE */}
            <div className={isHalloween ? 'w-full flex flex-col items-center text-center space-y-6' : 'lg:col-span-7 flex flex-col items-center text-center space-y-6'}>
              
              {/* Headline Banner */}
              <div className="space-y-2 max-w-2xl mx-auto animate-fadeIn">
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight drop-shadow-md">
                  {isHalloween ? (
                    <span className="bg-gradient-to-r from-orange-400 via-amber-200 to-purple-400 bg-clip-text text-transparent">
                      {getHalloweenCardHeading()}
                    </span>
                  ) : (
                    <>
                      <span className="text-amber-300">{currentDisplayName}</span>
                      <br />
                      <span className="bg-gradient-to-r from-red-400 via-amber-200 to-green-300 bg-clip-text text-transparent">
                        Wished You Merry Christmas!
                      </span>
                    </>
                  )}
                </h1>
                
                <p className="text-xs sm:text-sm text-stone-300 font-light max-w-lg mx-auto">
                  {!isOpened 
                    ? (isHalloween 
                        ? 'A personalized Halloween greeting card is waiting inside this sealed envelope. Tap the wax seal to open your card!'
                        : 'A personalized seasonal greeting is waiting inside this festive card. Tap the envelope to unwrap your wish!') 
                    : (isHalloween
                        ? 'Delivered with autumn wonders, spooky fun, and heartfelt wishes!'
                        : 'Warm blessings, holiday peace, and festive cheer sent specially to you!')}
                </p>
              </div>

              {/* THE INTERACTIVE CARD DISPLAY CONTAINER */}
              <div className="w-full max-w-xl mx-auto">
                {!isOpened ? (
                  /* SEALED ENVELOPE VIEW */
                  <div 
                    onClick={() => {
                      setIsOpened(true);
                      if (isHalloween) {
                        try {
                          globalSynth.playSpookySound('ghost');
                        } catch {}
                      }
                      if (!isMusicPlaying) {
                        try {
                          const melodyKey = isHalloween ? 'halloween' : 'christmas';
                          globalSynth.playMelody(melodyKey, 'celeste');
                          setIsMusicPlaying(true);
                        } catch {}
                      }
                    }}
                    className="relative group cursor-pointer transform hover:-translate-y-1 transition-all duration-300"
                  >
                    {/* Outer Glow */}
                    <div className={`absolute -inset-2 bg-gradient-to-r ${isHalloween ? currentStyleConfig.glowGradient : 'from-red-600 via-amber-500 to-emerald-600'} rounded-3xl opacity-50 blur-xl group-hover:opacity-85 transition duration-500`} />
                    
                    {/* Envelope Body */}
                    <div className={`relative bg-gradient-to-b ${isHalloween ? 'from-[#3b124d] via-[#240a33] to-[#0f0417]' : 'from-[#851818] via-[#630f14] to-[#40080c]'} ${isHalloween ? currentStyleConfig.borderColor : 'border-amber-400/50'} border-2 rounded-3xl p-8 sm:p-12 shadow-2xl overflow-hidden flex flex-col items-center justify-center min-h-[380px] text-center`}>
                      
                      {/* Cobwebs and Atmospheric Corners */}
                      {isHalloween ? (
                        <>
                          <IntricateCornerCobweb position="top-left" size={68} color="rgba(255,255,255,0.4)" className="absolute top-0 left-0" />
                          <IntricateCornerCobweb position="top-right" size={68} color="rgba(255,255,255,0.4)" className="absolute top-0 right-0" />
                          <div className="absolute top-5 left-16 select-none opacity-90 animate-bounce">
                            <AnimatedBatSvg size={24} color="#f97316" />
                          </div>
                          <div className="absolute top-5 right-16 select-none opacity-90">
                            <AnimatedBatSvg size={20} color="#fb923c" />
                          </div>
                          <div className="absolute bottom-4 left-6 select-none opacity-90">
                            <ArticulatedSkeletonSvg size={36} waving={true} />
                          </div>
                          <div className="absolute bottom-4 right-6 select-none opacity-90">
                            <FlickeringJackOLanternSvg size={38} carvingStyle="classic_grin" glow={true} />
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="absolute top-4 left-4 select-none opacity-90"><GoldenBellClusterSvg size={28} /></div>
                          <div className="absolute top-4 right-4 select-none opacity-90"><ChristmasHollySvg size={26} /></div>
                          <div className="absolute bottom-4 left-6 select-none opacity-90"><HighQualityChristmasTreeSvg size={44} twinkle={false} /></div>
                          <div className="absolute bottom-4 right-6 select-none opacity-90"><GoldenBellClusterSvg size={28} /></div>
                        </>
                      )}

                      {/* Ribbon Stripe */}
                      <div className="absolute top-0 bottom-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-amber-500 via-yellow-300 to-amber-600 opacity-20 pointer-events-none" />

                      {/* Envelope Seal Wax Stamp Button */}
                      <div className="relative z-10 space-y-4 flex flex-col items-center">
                        <div className="w-22 h-22 rounded-full bg-gradient-to-tr from-amber-600 via-yellow-400 to-amber-300 p-1 shadow-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition duration-300 border-2 border-amber-100">
                          <div className={`w-full h-full rounded-full ${isHalloween ? 'bg-[#1e072b]' : 'bg-red-900'} border border-amber-300/50 flex flex-col items-center justify-center shadow-inner`}>
                            {isHalloween ? (
                              <FlickeringJackOLanternSvg size={42} carvingStyle="vampire_fangs" glow={true} />
                            ) : (
                              <GoldenBellClusterSvg size={36} className="animate-pulse" />
                            )}
                          </div>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[11px] uppercase tracking-widest text-amber-300 font-bold block">
                            {isHalloween ? getHalloweenSealText() : `Special Holiday Delivery ${festivalYear}`}
                          </span>
                          <h2 className="text-xl sm:text-2xl font-serif text-white font-semibold">
                            {isHalloween ? getHalloweenSealText() : <>From: <span className="underline decoration-amber-400 decoration-2">{currentDisplayName}</span></>}
                          </h2>
                        </div>

                        <div className="pt-2">
                          <span className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 text-stone-950 font-extrabold text-xs uppercase tracking-wider shadow-lg group-hover:shadow-amber-400/50 group-hover:scale-105 transition">
                            <span>Tap Wax Seal to Open</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* OPENED INTERACTIVE CARD VIEW */
                  <div className="relative animate-fadeIn">
                    {/* Glow */}
                    <div className={`absolute -inset-2 bg-gradient-to-r ${isHalloween ? currentStyleConfig.glowGradient : 'from-red-600 via-amber-400 to-emerald-600'} rounded-3xl opacity-60 blur-xl`} />

                    {/* Card Board */}
                    <div className={`relative bg-gradient-to-b ${isHalloween ? currentStyleConfig.cardBg : 'from-[#1c080e] via-[#141d1a] to-[#0c131d]'} ${isHalloween ? currentStyleConfig.borderColor : 'border-amber-400/60'} border-2 rounded-3xl p-6 sm:p-10 shadow-2xl overflow-hidden text-center space-y-6`}>
                      
                      {/* Animated Bat Swarm Layer Swooping Across Card */}
                      {isHalloween && <BatSwarmLayer onBatClick={() => globalSynth.playSpookySound('bats')} />}

                      {/* Gentle Winter Snowfall Layer across Christmas Card */}
                      {!isHalloween && <SnowfallAnimationLayer intensity="medium" />}

                      {/* Delicate Corner Cobwebs */}
                      {isHalloween && (
                        <>
                          <IntricateCornerCobweb position="top-left" size={72} color="rgba(255,255,255,0.4)" className="absolute top-0 left-0" />
                          <IntricateCornerCobweb position="top-right" size={72} color="rgba(255,255,255,0.4)" className="absolute top-0 right-0" />
                        </>
                      )}

                      {/* Decorative Header */}
                      <div className={`relative z-10 flex items-center justify-between border-b ${isHalloween ? 'border-orange-500/30' : 'border-amber-400/20'} pb-4`}>
                        <div 
                          className="flex items-center gap-2 cursor-pointer hover:scale-110 transition"
                          onClick={() => isHalloween && globalSynth.playSpookySound('bats')}
                          title={isHalloween ? 'Tap bat to hear flutter!' : undefined}
                        >
                          {isHalloween ? <AnimatedBatSvg size={24} color="#ea580c" /> : <GoldenBellClusterSvg size={24} />}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className={`text-[11px] font-mono tracking-widest ${isHalloween ? currentStyleConfig.accentText : 'text-amber-300'} uppercase font-bold flex items-center gap-1.5`}>
                            <span>{isHalloween ? (activeHalloweenThemeObj?.name || currentStyleConfig.badge) : `Holiday Blessing ${festivalYear}`}</span>
                          </span>
                        </div>
                        <div 
                          className="flex items-center gap-2 cursor-pointer hover:scale-110 transition"
                          onClick={() => isHalloween && globalSynth.playSpookySound('skeleton')}
                          title={isHalloween ? 'Tap skeleton to hear bone rattle!' : undefined}
                        >
                          {isHalloween ? <ArticulatedSkeletonSvg size={24} waving={false} /> : <ChristmasHollySvg size={22} />}
                        </div>
                      </div>

                      {/* Main Vector Art Illustration */}
                      <div className="relative z-10">
                        {renderCenterpieceIllustration()}
                      </div>

                      {/* WISH MESSAGE */}
                      <div className="relative z-10 space-y-3 px-2 sm:px-6">
                        <p className={`text-xs uppercase font-mono tracking-widest ${isHalloween ? currentStyleConfig.accentText : 'text-amber-300/90'} font-bold`}>
                          A Heartfelt Message
                        </p>
                        
                        <h3 className="text-2xl sm:text-3xl font-serif text-white font-bold leading-snug">
                          {isHalloween
                            ? getHalloweenCardHeading()
                            : `"${currentDisplayName} wished you a warm, joyful & blessed Merry Christmas!"`}
                        </h3>

                        <p className="text-xs sm:text-sm text-stone-200 font-light leading-relaxed max-w-md mx-auto pt-1">
                          {activeWish?.customMessage || (isHalloween
                            ? (activeHalloweenThemeObj?.defaultMessage || currentStyleConfig.defaultMessage)
                            : 'May your holidays sparkle with moments of love, laughter, and goodwill. Wishing you warmth in your home, joy in your heart, and peace throughout the coming New Year.')}
                        </p>
                      </div>

                      {/* Spooky Sound Effects Interactive Toolbar for Recipient */}
                      {isHalloween && (
                        <div className="relative z-10 bg-black/60 border border-white/10 rounded-2xl p-2.5 backdrop-blur-md space-y-1.5 shadow-inner">
                          <div className="flex items-center justify-between px-1">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-orange-400 font-bold flex items-center gap-1.5">
                              <Sparkles size={11} className="text-orange-400 animate-spin" />
                              <span>Spooky Sound Effects</span>
                            </span>
                            <span className="text-[10px] text-stone-400">Tap to play</span>
                          </div>
                          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                            <button
                              type="button"
                              onClick={() => globalSynth.playSpookySound('bats')}
                              className="p-1.5 rounded-xl bg-white/5 hover:bg-orange-500/20 active:scale-95 text-stone-200 hover:text-white border border-white/10 hover:border-orange-500/40 text-[10px] font-semibold flex items-center justify-center gap-1 transition cursor-pointer"
                            >
                              <Volume2 size={11} className="text-orange-400" />
                              <span>Bats</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => globalSynth.playSpookySound('skeleton')}
                              className="p-1.5 rounded-xl bg-white/5 hover:bg-amber-500/20 active:scale-95 text-stone-200 hover:text-white border border-white/10 hover:border-amber-500/40 text-[10px] font-semibold flex items-center justify-center gap-1 transition cursor-pointer"
                            >
                              <Volume2 size={11} className="text-amber-400" />
                              <span>Skeleton</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => globalSynth.playSpookySound('pumpkin')}
                              className="p-1.5 rounded-xl bg-white/5 hover:bg-orange-500/20 active:scale-95 text-stone-200 hover:text-white border border-white/10 hover:border-orange-500/40 text-[10px] font-semibold flex items-center justify-center gap-1 transition cursor-pointer"
                            >
                              <Volume2 size={11} className="text-orange-400" />
                              <span>Pumpkin</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => globalSynth.playSpookySound('ghost')}
                              className="p-1.5 rounded-xl bg-white/5 hover:bg-purple-500/20 active:scale-95 text-stone-200 hover:text-white border border-white/10 hover:border-purple-500/40 text-[10px] font-semibold flex items-center justify-center gap-1 transition cursor-pointer"
                            >
                              <Volume2 size={11} className="text-purple-400" />
                              <span>Ghost</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => globalSynth.playSpookySound('thunder')}
                              className="p-1.5 rounded-xl bg-white/5 hover:bg-cyan-500/20 active:scale-95 text-stone-200 hover:text-white border border-white/10 hover:border-cyan-500/40 text-[10px] font-semibold flex items-center justify-center gap-1 transition cursor-pointer"
                            >
                              <Zap size={11} className="text-cyan-400" />
                              <span>Thunder</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => globalSynth.playSpookySound('bell')}
                              className="p-1.5 rounded-xl bg-white/5 hover:bg-indigo-500/20 active:scale-95 text-stone-200 hover:text-white border border-white/10 hover:border-indigo-500/40 text-[10px] font-semibold flex items-center justify-center gap-1 transition cursor-pointer"
                            >
                              <Bell size={11} className="text-indigo-400" />
                              <span>Bell</span>
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Card Signature & Replay Seal */}
                      <div className={`relative z-10 pt-4 border-t ${isHalloween ? 'border-orange-500/30' : 'border-amber-400/20'} flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-400`}>
                        <div className="flex items-center gap-2">
                          <Heart size={14} className="text-rose-400 fill-rose-400" />
                          <span>
                            {isHalloween && currentSender ? (
                              <span>Sent with affection from <strong className="text-white">{currentSender}</strong></span>
                            ) : (
                              <span>Sent with affection from <strong className="text-white">{currentDisplayName}</strong></span>
                            )}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setIsOpened(false)}
                          className="text-[11px] text-amber-300 hover:text-amber-200 flex items-center gap-1 cursor-pointer transition"
                        >
                          <RotateCcw size={12} />
                          <span>Close Envelope</span>
                        </button>
                      </div>

                      {/* Ready link box when generated */}
                      {justGenerated && (
                        <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-400/40 space-y-3 text-left">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                              <Check size={14} className="text-emerald-400" />
                              <span>Your Halloween Wish Card Link is Ready!</span>
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              readOnly
                              value={shareUrl}
                              className="w-full bg-stone-900/90 border border-amber-400/30 rounded-xl px-3 py-2 text-xs text-stone-200 select-all font-mono"
                            />
                            <button
                              type="button"
                              onClick={copyToClipboard}
                              className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs rounded-xl flex items-center gap-1.5 transition cursor-pointer shrink-0"
                            >
                              {isCopied ? <Check size={13} /> : <Copy size={13} />}
                              <span>{isCopied ? 'Copied!' : 'Copy'}</span>
                            </button>
                          </div>

                          <div className="flex items-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={shareViaWhatsApp}
                              className="w-full py-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer shadow-md"
                            >
                              <MessageCircle size={15} />
                              <span>Send via WhatsApp</span>
                            </button>
                          </div>
                        </div>
                      )}

                    </div>
                  </div>
                )}
              </div>

              {/* Quick Share Buttons */}
              {activeWish && (
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={copyToClipboard}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs text-white font-semibold transition cursor-pointer active:scale-95 shadow-md"
                  >
                    {isCopied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                    <span>{isCopied ? 'Link Copied!' : 'Copy Card Link'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={shareViaWhatsApp}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-stone-950 font-bold text-xs transition cursor-pointer active:scale-95 shadow-md"
                  >
                    <MessageCircle size={15} className="text-stone-950" />
                    <span>Share on WhatsApp</span>
                  </button>
                </div>
              )}

              {/* Halloween Recipient: Instant Send-Back Own Wish Creator */}
              {isHalloween && (
                <div className="w-full max-w-4xl mx-auto pt-8 space-y-4">
                  <div className="text-center space-y-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-300 text-xs font-semibold">
                      <Sparkles size={13} className="text-orange-400" />
                      <span>Send Your Own Halloween Wish</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                      Send a Halloween Wish to Friends!
                    </h2>
                    <p className="text-xs text-stone-300 max-w-md mx-auto">
                      Put your name below, choose your favorite spooky theme, and send your own card back in seconds!
                    </p>
                  </div>

                  <HalloweenWishCreator 
                    defaultSender=""
                    defaultRecipient={currentSender || ''}
                    defaultMode="sender"
                  />
                </div>
              )}

              {/* Non-Halloween Recipient Return Card */}
              {!isHalloween && (
                <div className="w-full max-w-xl mx-auto pt-2">
                  <RecipientReturnCard 
                    senderName={currentDisplayName}
                    defaultOccasion="holiday"
                  />
                </div>
              )}

            </div>

            {/* RIGHT COLUMN: IN-PAGE INSTANT WISH CARD CREATOR (HOLIDAY ONLY - NOT HALLOWEEN) */}
            {!isHalloween && (
              <div ref={generatorRef} className="lg:col-span-5">
                <div className="rounded-3xl bg-gradient-to-br from-[#1b172b] via-[#141221] to-[#0d0a14] border-2 border-orange-500/40 p-6 sm:p-8 shadow-2xl space-y-6">
                  
                  <div className="space-y-1.5 text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-300 text-xs font-semibold">
                      <Heart size={12} className="text-orange-400" />
                      <span>Instant Wish Creator</span>
                    </div>
                    <h2 className="text-2xl font-serif font-bold text-white tracking-tight">
                      Make Your Own Holiday Wish
                    </h2>
                    <p className="text-xs text-stone-300 font-light leading-relaxed">
                      Enter your name, pick a theme, and generate your own link to share with loved ones immediately!
                    </p>
                  </div>

                  {/* Creator Form */}
                  <form onSubmit={handleGenerateWish} className="space-y-5 text-left">
                    
                    {/* Sender Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-stone-200 block">
                        Your Name (Sender)
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          placeholder="e.g. Maya, Lucas, The Smith Family..."
                          maxLength={40}
                          className="w-full px-4 py-3 rounded-2xl bg-stone-900/95 border border-white/20 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/40 transition"
                        />
                        {senderName && (
                          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-orange-400 font-bold flex items-center gap-1">
                            <Check size={13} />
                            <span>Ready</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-stone-300 block">
                        Select Theme
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: 'christmas', label: 'Christmas', desc: 'Merry Christmas' },
                          { id: 'newyear', label: 'New Year', desc: 'Happy 2026' },
                          { id: 'holiday', label: 'Winter Joy', desc: 'Warm Holidays' },
                        ].map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => setSelectedTheme(t.id as any)}
                            className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                              selectedTheme === t.id
                                ? 'border-amber-400 bg-amber-400/20 text-white font-bold'
                                : 'border-white/10 bg-white/5 text-stone-400 hover:bg-white/10'
                            }`}
                          >
                            <div className="text-xs">{t.label}</div>
                            <div className="text-[10px] text-stone-400 font-light truncate">{t.desc}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Submit CTA */}
                    <button
                      type="submit"
                      disabled={isCreating || !senderName.trim()}
                      className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-stone-950 font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-orange-500/30 transition transform active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
                    >
                      {isCreating ? (
                        <span>Generating Your Card...</span>
                      ) : (
                        <>
                          <Send size={15} />
                          <span>Create & Get My Share Link</span>
                        </>
                      )}
                    </button>

                    <p className="text-[11px] text-center text-stone-400">
                      No App Download Required • Permanent Private Link • Optimized for Every Mobile Device
                    </p>
                  </form>

                  {/* Link to Full Studio */}
                  <div className="pt-3 border-t border-white/10 text-center">
                    <p className="text-xs text-stone-400">
                      Want advanced multi-layer canvas editing with custom photos and fonts?{' '}
                      <Link to="/create" className="text-amber-400 hover:underline font-semibold inline-flex items-center gap-1">
                        <span>Open Full Card Studio</span>
                        <ArrowRight size={12} />
                      </Link>
                    </p>
                  </div>

                </div>
              </div>
            )}

          </section>
        )}


        {/* ========================================================================= */}
        {/* HALLOWEEN WISHES LIBRARY (FOR RECEIVED CARDS & ARCHIVE)                   */}
        {/* ========================================================================= */}
        {(!isHalloween || hasSpecificReceivedWish) && (
          <section className="relative rounded-3xl bg-stone-900/70 border border-white/10 p-6 sm:p-10 lg:p-12 shadow-2xl space-y-8">
            <div className="max-w-3xl space-y-2 text-left">
              <span className="text-xs font-mono uppercase tracking-widest text-orange-400 font-bold block">
                Halloween Card Wishes
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight">
                Curated Halloween Wishes & Messages
              </h2>
              <p className="text-sm text-stone-300 font-light leading-relaxed">
                Browse our handcrafted collection of Halloween greetings. Tap <strong>"Use Message"</strong> on any wish below to apply it to your card!
              </p>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-4">
              {EDITORIAL_MESSAGE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveMessageTab(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
                    activeMessageTab === cat.id
                      ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-stone-950 shadow-md'
                      : 'bg-white/5 hover:bg-white/10 text-stone-300 border border-white/10'
                  }`}
                >
                  <span>{cat.title}</span>
                </button>
              ))}
            </div>

            {/* Active Category Cards */}
            {EDITORIAL_MESSAGE_CATEGORIES.filter(c => c.id === activeMessageTab).map((cat) => (
              <div key={cat.id} className="space-y-4">
                <p className="text-xs text-stone-400 italic">
                  {cat.desc}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {cat.messages.map((msg, idx) => (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl bg-stone-950/80 border border-white/10 hover:border-orange-500/40 transition group flex flex-col justify-between space-y-4"
                    >
                      <p className="text-xs sm:text-sm text-stone-200 leading-relaxed font-serif italic">
                        "{msg}"
                      </p>
                      <div className="flex items-center justify-between pt-2 border-t border-white/5">
                        <span className="text-[10px] uppercase font-mono text-stone-400">
                          Greeting #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleApplyMessage(msg)}
                          className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-[#ff7a18] hover:text-stone-950 text-stone-200 text-xs font-semibold transition cursor-pointer"
                        >
                          Use Message
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}


        {/* ========================================================================= */}
        {/* HIGH VALUE SECTION 2: THE 4 HALLOWEEN VISUAL THEMES & SOUNDSCAPES GUIDE    */}
        {/* ========================================================================= */}
        <section className="space-y-6">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs uppercase font-mono tracking-widest text-amber-400 font-bold">
              Aesthetic Direction & Sound Design
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              The 4 Distinct Halloween Visual Themes
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 font-light">
              Each theme features bespoke color harmonies, vector silhouettes, and procedural synthesizer chords engineered for autumn ambiance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {(Object.keys(HALLOWEEN_STYLES_CONFIG) as HalloweenStyle[]).map((key) => {
              const theme = HALLOWEEN_STYLES_CONFIG[key];
              return (
                <div
                  key={key}
                  className={`p-6 rounded-3xl bg-gradient-to-b ${theme.cardBg} border ${theme.borderColor} shadow-xl flex flex-col justify-between space-y-5`}
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/15">
                      {key === 'haunted_midnight' && <FullMoonSilhouetteSvg size={32} />}
                      {key === 'witch_magic' && <WitchHatSvg size={30} />}
                      {key === 'ghostly_fog' && <FloatingGhostSvg size={30} />}
                      {key === 'pumpkin_patch' && <JackOLanternSvg size={30} glow={true} />}
                    </div>
                    <div>
                      <h3 className="text-lg font-serif font-bold text-white">{theme.label}</h3>
                      <span className={`text-[11px] font-mono font-bold ${theme.accentText}`}>{theme.badge}</span>
                    </div>
                    <p className="text-xs text-stone-300 leading-relaxed font-light">
                      {theme.desc}
                    </p>
                    <p className="text-[11px] text-stone-400 leading-relaxed italic border-t border-white/10 pt-2">
                      {theme.lore}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="flex items-center gap-1.5">
                      {theme.palette.map((color, i) => (
                        <div
                          key={i}
                          title={color}
                          className="w-6 h-6 rounded-full border border-white/20 shadow-xs"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                      <span className="text-[10px] text-stone-400 font-mono ml-2">Harmonic Palette</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedHalloweenStyle(key);
                        if (generatorRef.current) {
                          generatorRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }
                      }}
                      className="w-full py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition cursor-pointer text-center"
                    >
                      Apply {theme.label} Theme
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>


        {/* ========================================================================= */}
        {/* HIGH VALUE SECTION 3: DIGITAL E-CARDS VS PAPER COMPARISON MATRIX          */}
        {/* ========================================================================= */}
        <section className="rounded-3xl bg-stone-900/60 border border-white/10 p-6 sm:p-10 shadow-2xl space-y-6">
          <div className="text-left space-y-2 max-w-2xl">
            <span className="text-xs uppercase font-mono tracking-widest text-emerald-400 font-bold">
              Eco-Friendly & Instant Delivery
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Digital Halloween Cards vs. Paper Greeting Cards
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 font-light">
              Why millions of people are transitioning to interactive digital wish cards for autumn celebrations.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/15 text-stone-300 uppercase tracking-wider font-mono">
                  <th className="py-3 px-4 font-bold">Feature / Metric</th>
                  <th className="py-3 px-4 font-bold text-amber-300">PreciousWishes Digital Card</th>
                  <th className="py-3 px-4 font-bold text-stone-400">Traditional Store-Bought Paper</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-stone-300">
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-white">Delivery Speed</td>
                  <td className="py-3.5 px-4 text-emerald-400 font-bold">Instant (Under 1 Second via Link)</td>
                  <td className="py-3.5 px-4 text-stone-400">3 to 7 business days mail transit</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-white">Environmental Footprint</td>
                  <td className="py-3.5 px-4 text-emerald-400 font-bold">Zero paper waste • 100% Carbon-neutral</td>
                  <td className="py-3.5 px-4 text-stone-400">Deforestation • ~140g CO2 per paper envelope</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-white">Acoustic & Audio Experience</td>
                  <td className="py-3.5 px-4 text-amber-300 font-bold">Live synthesized gothic bell chimes</td>
                  <td className="py-3.5 px-4 text-stone-400">Completely silent</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-white">Recipient Interactivity</td>
                  <td className="py-3.5 px-4 text-amber-300 font-bold">Unfolds wax seal & can make own card in 1-click</td>
                  <td className="py-3.5 px-4 text-stone-400">Static paper fold; quickly discarded</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-white">Cost per Card</td>
                  <td className="py-3.5 px-4 text-emerald-400 font-bold">100% Free Forever</td>
                  <td className="py-3.5 px-4 text-stone-400">$5.00 – $8.50 + international postage</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-white">Global Reach</td>
                  <td className="py-3.5 px-4 text-cyan-300 font-bold">Delivered worldwide via WhatsApp / SMS</td>
                  <td className="py-3.5 px-4 text-stone-400">Limited to domestic mail; high risk of lost cards</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>


        {/* ========================================================================= */}
        {/* HIGH VALUE SECTION 4: FOLKLORE & HISTORY EDITORIAL ARTICLE                */}
        {/* ========================================================================= */}
        <section className="rounded-3xl bg-gradient-to-br from-[#120a17] via-[#0d0712] to-[#07030a] border border-orange-500/20 p-6 sm:p-10 lg:p-12 shadow-2xl space-y-6">
          <div className="space-y-2 text-left max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-orange-400 font-bold">
              <BookOpen size={14} />
              <span>Autumn Folklore & Cultural Heritage</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
              The History of Halloween Greetings: From Celtic Samhain to 3D E-Cards
            </h2>
            <div className="text-xs text-stone-400">
              Published by the PreciousWishes Editorial Desk • 8 min read • Updated for 2026
            </div>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-stone-300 leading-relaxed font-light text-left">
            <p>
              Halloween\'s greeting traditions trace their roots back over two millennia to the ancient Celtic festival of <em>Samhain</em> (pronounced <em>sow-in</em>). Marking the end of the harvest and the onset of winter\'s dark half, the Celts believed the veil between the physical realm and the spirit world grew gossamer-thin on the night of October 31st. Communities gathered around roaring bonfires, disguised themselves in animal pelts to evade wandering spirits, and carved menacing faces into hollowed-out rutabagas and turnips—the direct ancestors of today\'s illuminated pumpkin jack-o\'-lanterns.
            </p>
            <p>
              By the late Victorian era (1890–1910), the tradition underwent a charming artistic renaissance. Families began mailing embossed postcard greetings decorated with black cats, mischievous witches flying over silver crescents, and poetic rhymes wishing good fortune for the winter hearth. Sending a Halloween greeting became a cherished act of connection, second only to Christmas in seasonal correspondence.
            </p>
            <p>
              In 2026, the tradition has evolved into the interactive digital realm. Rather than sending flat static images or buying disposable paper, modern digital e-cards bring physical tactile skeuomorphism—virtual wax seals, smooth envelope unboxing, fluttering vector bats, and soothing ambient minor-key synthesized soundscapes—straight to your smartphone or desktop.
            </p>
          </div>
        </section>


        {/* ========================================================================= */}
        {/* HIGH VALUE SECTION 5: INTERACTIVE FAQ ACCORDION                           */}
        {/* ========================================================================= */}
        <section className="rounded-3xl bg-stone-900/60 border border-white/10 p-6 sm:p-10 shadow-2xl space-y-6 text-left">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs uppercase font-mono tracking-widest text-amber-400 font-bold">
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Everything You Need to Know About Halloween E-Cards
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 font-light">
              Clear, transparent answers on sending, sharing, privacy, and audio customization.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {HALLOWEEN_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/10 bg-stone-950/60 overflow-hidden transition"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-white/5 transition"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-white">
                      {faq.q}
                    </span>
                    <span className="text-amber-400 shrink-0">
                      {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-5 sm:px-5 text-xs text-stone-300 leading-relaxed font-light border-t border-white/5 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* RELATED GREETING OCCASIONS & WISHES DIRECTORY */}
        <PopularWishesDirectory
          title="Explore More Greeting Occasions & Digital Keepsakes"
          subtitle="Looking for other celebrations? Browse our free interactive cards for birthdays, weddings, anniversaries, and cheer-ups."
          limit={8}
        />

      </main>

    </div>
  );
}
