import React, { useState } from 'react';
import { Send, Copy, Check, MessageCircle, ChevronDown, ChevronUp, Volume2, VolumeX, Sparkles, Zap, Bell } from 'lucide-react';
import { 
  JackOLanternSvg, 
  FloatingGhostSvg, 
  WitchHatSvg, 
  SpiderWebSvg, 
  CuteBlackCatSvg,
  SmilingSkeletonSvg,
  GothicHauntedManorSvg,
  FlyingBatSvg,
  AnimatedBatSvg,
  IntricateCornerCobweb,
  FlickeringJackOLanternSvg,
  ArticulatedSkeletonSvg,
  WitchCauldronSvg,
  BatSwarmLayer,
  FullMoonSilhouetteSvg,
  DetailedBlackHauntedHouseSvg
} from './HalloweenAssets';
import { Spooky3DBackground } from './Spooky3DBackground';
import { ScreenBatFlyby } from './ScreenBatFlyby';
import { HauntedHouseBackgroundSurround } from './HauntedHouseBackgroundSurround';
import { db, doc, setDoc } from '../lib/firebase';
import { globalSynth } from '../utils/audioSynth';

export type WishMode = 'sender' | 'recipient';

export interface HalloweenThemeOption {
  id: string;
  name: string;
  subtitle: string;
  bgGradient: string;
  cardBg: string;
  borderColor: string;
  glowColor: string;
  glowGradient: string;
  textColor: string;
  accentText: string;
  defaultMessage: string;
  renderIllustration: () => React.ReactNode;
  renderLargeArtwork?: () => React.ReactNode;
}

export const HALLOWEEN_THEMES: HalloweenThemeOption[] = [
  {
    id: 'theme_cat_pumpkin',
    name: 'Midnight Pumpkin & Cat',
    subtitle: 'Warm Candle & Black Cat',
    bgGradient: 'from-[#2e1305] via-[#1a0a02] to-[#0d0401]',
    cardBg: 'from-[#2e1305] via-[#1a0a02] to-[#0d0401]',
    borderColor: 'border-orange-500/70',
    glowColor: '#f97316',
    glowGradient: 'from-orange-600 via-amber-500 to-yellow-600',
    textColor: '#ffedd5',
    accentText: '#fdba74',
    defaultMessage: 'Wishing you an enchanting night filled with thrilling chills, glowing pumpkins, and sweet autumn wonders! Happy Halloween!',
    renderIllustration: () => (
      <div className="relative flex items-center justify-center py-2 gap-1.5">
        <FlickeringJackOLanternSvg size={52} carvingStyle="classic_grin" glow={true} className="transform -translate-x-1" />
        <CuteBlackCatSvg size={44} className="transform translate-x-1 translate-y-1" />
        <div className="absolute -top-1 right-2">
          <AnimatedBatSvg size={18} color="#ea580c" />
        </div>
      </div>
    ),
    renderLargeArtwork: () => (
      <div className="relative flex flex-col items-center justify-center py-4">
        {/* Black Haunted House with Glowing Windows in background */}
        <div className="relative flex items-center justify-center mb-1">
          <DetailedBlackHauntedHouseSvg size={84} className="opacity-90" />
          <div className="absolute -top-3 -right-4">
            <AnimatedBatSvg size={30} color="#f97316" />
          </div>
          <div className="absolute -top-1 -left-4">
            <AnimatedBatSvg size={22} color="#fbbf24" />
          </div>
        </div>
        {/* Foreground Carved Pumpkin & Black Cat */}
        <div className="flex items-end justify-center gap-2 -mt-6 z-10">
          <FlickeringJackOLanternSvg size={84} carvingStyle="classic_grin" glow={true} />
          <CuteBlackCatSvg size={70} className="transform translate-y-1" />
        </div>
        {/* Waving Articulated Skeleton at Pumpkin Base */}
        <div className="flex items-center gap-3 mt-2 z-10">
          <ArticulatedSkeletonSvg size={36} waving={true} />
          <span className="text-[10px] font-mono tracking-widest uppercase text-amber-300/80">Haunted Manor & Harvest Embers</span>
          <AnimatedBatSvg size={20} color="#f97316" />
        </div>
      </div>
    )
  },
  {
    id: 'theme_friendly_ghost',
    name: 'Friendly Witch Ghost',
    subtitle: 'Playful Spooky Boo',
    bgGradient: 'from-[#2a1329] via-[#1b0a1d] to-[#0c040e]',
    cardBg: 'from-[#2a1329] via-[#1b0a1d] to-[#0c040e]',
    borderColor: 'border-purple-400/70',
    glowColor: '#c084fc',
    glowGradient: 'from-purple-600 via-fuchsia-500 to-indigo-900',
    textColor: '#f3e8ff',
    accentText: '#d8b4fe',
    defaultMessage: 'Have a fang-tastic, bootiful, and spooktacular Halloween! May friendly phantoms guide sweet treats straight to your door!',
    renderIllustration: () => (
      <div className="relative flex items-center justify-center py-2 gap-1">
        <div className="relative">
          <FloatingGhostSvg size={52} className="animate-pulse" />
          <div className="absolute -top-2 -right-1">
            <WitchHatSvg size={24} />
          </div>
        </div>
        <FlickeringJackOLanternSvg size={36} carvingStyle="playful_smile" glow={true} className="transform translate-y-2" />
        <div className="absolute top-0 right-1">
          <AnimatedBatSvg size={18} color="#c084fc" />
        </div>
      </div>
    ),
    renderLargeArtwork: () => (
      <div className="relative flex flex-col items-center justify-center py-4">
        {/* Black Haunted Castle backdrop */}
        <div className="relative flex items-center justify-center gap-3">
          <DetailedBlackHauntedHouseSvg size={78} className="absolute -top-4 -left-8 opacity-80" />
          {/* Main Floating Ghost in Witch Hat */}
          <div className="relative z-10">
            <FloatingGhostSvg size={86} className="animate-pulse" />
            <div className="absolute -top-4 -right-2">
              <WitchHatSvg size={40} />
            </div>
          </div>
          {/* Friendly Waving Skeleton Friend */}
          <ArticulatedSkeletonSvg size={60} waving={true} className="transform translate-y-2 z-10" />
        </div>
        {/* Glowing Jack-O'-Lantern Center & Flying Bats */}
        <div className="flex items-center justify-center gap-3 mt-2 z-10">
          <AnimatedBatSvg size={24} color="#c084fc" />
          <FlickeringJackOLanternSvg size={64} carvingStyle="playful_smile" glow={true} />
          <AnimatedBatSvg size={24} color="#c084fc" />
        </div>
      </div>
    )
  },
  {
    id: 'theme_haunted_manor',
    name: 'Gothic Manor & Moon',
    subtitle: 'Harvest Moon & Bats',
    bgGradient: 'from-[#190924] via-[#110519] to-[#08020d]',
    cardBg: 'from-[#190924] via-[#110519] to-[#08020d]',
    borderColor: 'border-purple-500/70',
    glowColor: '#a855f7',
    glowGradient: 'from-purple-700 via-indigo-600 to-slate-900',
    textColor: '#fae8ff',
    accentText: '#e879f9',
    defaultMessage: 'Wishing you a magical haunted midnight illuminated by warm pumpkins, full moonlight, and ancient autumn wonders!',
    renderIllustration: () => (
      <div className="relative flex items-center justify-center py-2 gap-1.5">
        <GothicHauntedManorSvg size={56} />
        <FlickeringJackOLanternSvg size={34} carvingStyle="classic_grin" glow={true} className="transform translate-y-2 -translate-x-1" />
        <div className="absolute top-1 left-2">
          <AnimatedBatSvg size={18} color="#a855f7" />
        </div>
      </div>
    ),
    renderLargeArtwork: () => (
      <div className="relative flex flex-col items-center justify-center py-4">
        {/* Gothic Manor Centerpiece */}
        <div className="relative">
          <GothicHauntedManorSvg size={96} />
          <div className="absolute -top-3 left-4">
            <AnimatedBatSvg size={26} color="#e879f9" />
          </div>
          <div className="absolute -top-1 right-3">
            <AnimatedBatSvg size={22} color="#a855f7" />
          </div>
        </div>
        {/* Pumpkin Patch Gate with Skeleton Sentry */}
        <div className="flex items-center justify-center gap-3 mt-2">
          <ArticulatedSkeletonSvg size={48} waving={true} />
          <FlickeringJackOLanternSvg size={58} carvingStyle="classic_grin" glow={true} />
          <FlickeringJackOLanternSvg size={44} carvingStyle="vampire_fangs" glow={true} />
        </div>
      </div>
    )
  },
  {
    id: 'theme_witch_cat',
    name: "Witch's Familiar",
    subtitle: 'Spellbound Black Cat',
    bgGradient: 'from-[#200c30] via-[#13071f] to-[#08020e]',
    cardBg: 'from-[#200c30] via-[#13071f] to-[#08020e]',
    borderColor: 'border-pink-500/70',
    glowColor: '#e879f9',
    glowGradient: 'from-fuchsia-600 via-purple-600 to-indigo-900',
    textColor: '#fce7f3',
    accentText: '#f472b6',
    defaultMessage: 'You\'ve cast an eternal spell on my heart! May your cauldron overflow with sweet treats, laughter, and autumn enchantment!',
    renderIllustration: () => (
      <div className="relative flex items-center justify-center py-2 gap-1.5">
        <div className="relative">
          <CuteBlackCatSvg size={48} />
          <div className="absolute -top-3 -right-2">
            <WitchHatSvg size={24} />
          </div>
        </div>
        <WitchCauldronSvg size={40} />
        <FlickeringJackOLanternSvg size={32} carvingStyle="witchy_stars" glow={true} className="transform translate-y-2" />
      </div>
    ),
    renderLargeArtwork: () => (
      <div className="relative flex flex-col items-center justify-center py-4">
        {/* Cat, Witch Hat & Bubbling Potion Cauldron */}
        <div className="flex items-end justify-center gap-3">
          <div className="relative">
            <CuteBlackCatSvg size={76} />
            <div className="absolute -top-4 -right-3">
              <WitchHatSvg size={42} />
            </div>
          </div>
          <WitchCauldronSvg size={68} />
        </div>
        {/* Star-carved Pumpkin & Skeleton Potion Helper */}
        <div className="flex items-center justify-center gap-3 mt-2">
          <FlickeringJackOLanternSvg size={62} carvingStyle="witchy_stars" glow={true} />
          <ArticulatedSkeletonSvg size={44} waving={false} />
          <AnimatedBatSvg size={24} color="#f472b6" />
        </div>
      </div>
    )
  },
  {
    id: 'theme_autumn_skeleton',
    name: 'Autumn Skeleton Woods',
    subtitle: 'Smiling Waving Skeleton',
    bgGradient: 'from-[#281504] via-[#170c02] to-[#0a0501]',
    cardBg: 'from-[#281504] via-[#170c02] to-[#0a0501]',
    borderColor: 'border-amber-500/70',
    glowColor: '#f59e0b',
    glowGradient: 'from-amber-600 via-orange-600 to-yellow-600',
    textColor: '#fef3c7',
    accentText: '#fde68a',
    defaultMessage: 'Creep it real, stay spooky, and eat all the candy you can find tonight! Happy All Hallows\' Eve!',
    renderIllustration: () => (
      <div className="relative flex items-center justify-center py-2 gap-2">
        <ArticulatedSkeletonSvg size={54} waving={true} />
        <FlickeringJackOLanternSvg size={44} carvingStyle="classic_grin" glow={true} className="transform translate-y-1" />
        <div className="absolute top-1 right-2">
          <AnimatedBatSvg size={18} color="#f59e0b" />
        </div>
      </div>
    ),
    renderLargeArtwork: () => (
      <div className="relative flex flex-col items-center justify-center py-4">
        {/* Waving Articulated Skeleton */}
        <div className="relative flex items-center justify-center">
          <ArticulatedSkeletonSvg size={88} waving={true} />
          <div className="absolute -top-2 -left-4">
            <AnimatedBatSvg size={26} color="#f59e0b" />
          </div>
          <div className="absolute -top-1 -right-3">
            <AnimatedBatSvg size={22} color="#fbbf24" />
          </div>
        </div>
        {/* Dual Carved Pumpkins (Classic Grin & Vampire Fangs) */}
        <div className="flex items-center justify-center gap-3 mt-1">
          <FlickeringJackOLanternSvg size={68} carvingStyle="classic_grin" glow={true} />
          <FlickeringJackOLanternSvg size={52} carvingStyle="vampire_fangs" glow={true} />
        </div>
      </div>
    )
  },
  {
    id: 'theme_spiderweb_midnight',
    name: 'Cobweb Midnight Glow',
    subtitle: 'Gothic Web & Skeleton Crypt',
    bgGradient: 'from-[#140b24] via-[#0d0718] to-[#06030c]',
    cardBg: 'from-[#140b24] via-[#0d0718] to-[#06030c]',
    borderColor: 'border-orange-500/70',
    glowColor: '#f97316',
    glowGradient: 'from-orange-600 via-amber-500 to-purple-800',
    textColor: '#fed7aa',
    accentText: '#ea580c',
    defaultMessage: 'May your jack-o\'-lantern burn bright and the harvest autumn winds bring mystery, laughter, and cozy magic tonight!',
    renderIllustration: () => (
      <div className="relative flex items-center justify-center py-2 gap-1.5">
        <IntricateCornerCobweb size={50} position="top-left" color="#94a3b8" />
        <FlickeringJackOLanternSvg size={44} carvingStyle="vampire_fangs" glow={true} />
        <ArticulatedSkeletonSvg size={38} waving={false} />
        <div className="absolute top-1 right-1">
          <AnimatedBatSvg size={18} color="#ea580c" />
        </div>
      </div>
    ),
    renderLargeArtwork: () => (
      <div className="relative flex flex-col items-center justify-center py-4">
        {/* Intricate Corner Cobwebs & Swinging Spider */}
        <div className="relative flex items-center justify-center">
          <IntricateCornerCobweb size={84} position="top-left" color="#cbd5e1" className="absolute -top-4 -left-6" />
          <FlickeringJackOLanternSvg size={78} carvingStyle="vampire_fangs" glow={true} />
          <ArticulatedSkeletonSvg size={66} waving={true} className="transform translate-y-1 ml-2" />
        </div>
        {/* Flying Bats in Moonlit Crypt */}
        <div className="flex items-center justify-center gap-4 mt-2">
          <AnimatedBatSvg size={24} color="#f97316" />
          <span className="text-[10px] font-mono tracking-widest uppercase text-orange-400 font-bold">Midnight Spiderweb & Chills</span>
          <AnimatedBatSvg size={24} color="#f97316" />
        </div>
      </div>
    )
  }
];

export interface MessageCategoryItem {
  id: string;
  title: string;
  messages: string[];
}

export const HALLOWEEN_CARD_MESSAGES: MessageCategoryItem[] = [
  {
    id: 'spooky',
    title: 'Spooky & Atmospheric',
    messages: [
      'Wishing you an enchanting night filled with thrilling chills, glowing pumpkins, and sweet autumn wonders! Happy Halloween!',
      'When witches go riding and black cats are seen, the moon laughs and whispers, \'tis near Halloween! Wishing you a magical night!',
      'May the ancient autumn spirits bring thrilling wonders, cozy candlelight, and delightful surprises to your doorstep tonight.',
      'Wishing you a haunted midnight illuminated by warm pumpkins, starry skies, and the gentle rustle of fallen autumn leaves.',
      'Step softly into the shadows tonight, for wonder, mystery, and sweetness linger behind every corner. Happy All Hallows\' Eve!',
      'May your jack-o\'-lantern burn bright and guide you safely through an evening of thrilling frights and festive delights!'
    ]
  },
  {
    id: 'funny',
    title: 'Witty, Funny & Puns',
    messages: [
      'Creep it real, stay spooky, and remember: calories from Halloween candy don\'t count after sunset!',
      'Fangs for being such an incredible friend! Wishing you a fang-tastic Halloween loaded with treats and zero tricks!',
      'I\'m just here for the boos... and the unlimited chocolate! Wishing you a spooktacular and sweet All Hallows\' Eve!',
      'If you\'ve got it, haunt it! May your costume be legendary and your treat bucket completely overflowing tonight.',
      'Ghouls just wanna have fun! Wishing you an unforgettable Halloween full of laughs, treats, and silly screams!',
      'Eat, drink, and be scary! Hope your Halloween is delightfully spooky and sweet!'
    ]
  },
  {
    id: 'cute',
    title: 'Cute & Soulmates',
    messages: [
      'You\'ve cast an eternal spell on my heart! Happy Halloween to my favorite ghoul, my soulmate, and my forever adventure partner.',
      'No tricks, just the sweetest treat: having you in my life. Wishing my favorite human the coziest, happiest Halloween!',
      'You make my heart flutter faster than a vampire bat in the harvest midnight sky. Happy Halloween, my love!',
      'I\'d walk through every haunted house in the world as long as you\'re holding my hand. Happy Halloween!',
      'You are the pumpkin to my spice, the treat to my trick, and the magic in my Halloween. Love you to the tomb and back!'
    ]
  },
  {
    id: 'family',
    title: 'Kids & Family',
    messages: [
      'Wishing your whole family a safe, spooktacular night filled with costume fun, laughter, and endless candy wrappers!',
      'May your jack-o\'-lantern burn bright and guide bags of delicious candy straight to your doorstep tonight!',
      'Hope your Halloween is filled with more treats than tricks and boundless laughter with the people you love most!',
      'Sending warm autumn hugs and sweetest wishes for a festive, safe, and happy trick-or-treat evening!',
      'Wishing little goblins and big ghosts an evening packed with sweet goodies, bright smiles, and harvest fun!'
    ]
  },
  {
    id: 'short',
    title: 'Short & Sweet',
    messages: [
      'Happy Halloween! May your night be full of fun, treats, and sweet autumn magic!',
      'Wishing you a spooktacular Halloween and a warm, beautiful harvest season!',
      'Trick or treat! Wishing you big smiles, cozy nights, and tons of chocolate!',
      'Have a frightfully fantastic Halloween filled with good vibes and sweet surprises!'
    ]
  }
];

const DEFAULT_PRELOADED_MESSAGE = 'Wishing you an enchanting night filled with thrilling chills, glowing pumpkins, and sweet autumn wonders! Happy Halloween!';

interface HalloweenWishCreatorProps {
  onWishCreated?: (url: string, wishId: string, primaryName: string) => void;
  defaultSender?: string;
  defaultRecipient?: string;
  defaultMode?: WishMode;
  className?: string;
}

export function HalloweenWishCreator({
  onWishCreated,
  defaultSender = '',
  defaultRecipient = '',
  defaultMode = 'sender',
  className = ''
}: HalloweenWishCreatorProps) {
  // Mode switch: 'sender' (I am sending to friends with my name) or 'recipient' (I am dedicating to a specific friend)
  const [mode, setMode] = useState<WishMode>(defaultMode);
  
  // Names
  const [senderName, setSenderName] = useState(defaultSender);
  const [recipientName, setRecipientName] = useState(defaultRecipient);
  const [showOptionalName, setShowOptionalName] = useState(false);

  // Selected Theme
  const [selectedThemeId, setSelectedThemeId] = useState<string>('theme_cat_pumpkin');

  // Pre-loaded Message on the card
  const [customMessage, setCustomMessage] = useState<string>(DEFAULT_PRELOADED_MESSAGE);
  const [activeMessageTab, setActiveMessageTab] = useState<string>('spooky');
  
  // Status
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedUrl, setGeneratedUrl] = useState<string>('');
  const [isCopied, setIsCopied] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [activeSoundFx, setActiveSoundFx] = useState<string | null>(null);

  const toggleMusic = () => {
    if (isPlayingMusic) {
      globalSynth.stop();
      setIsPlayingMusic(false);
    } else {
      globalSynth.playMelody('halloween', 'celeste');
      setIsPlayingMusic(true);
    }
  };

  const handlePlaySound = (sound: 'bats' | 'skeleton' | 'ghost' | 'pumpkin' | 'thunder' | 'bell') => {
    globalSynth.playSpookySound(sound);
    setActiveSoundFx(sound);
    setTimeout(() => setActiveSoundFx(null), 1200);
  };

  const selectedTheme = HALLOWEEN_THEMES.find(t => t.id === selectedThemeId) || HALLOWEEN_THEMES[0];

  // Primary active name based on mode
  const activePrimaryName = mode === 'sender' ? senderName.trim() : recipientName.trim();

  // Helper text computation for the card preview badge
  const getCardPreviewBadge = () => {
    if (mode === 'sender') {
      const sName = senderName.trim();
      const rName = recipientName.trim();
      if (sName && rName) return `to ${rName} from ${sName}`;
      if (sName) return `from ${sName}`;
      return 'from {{Your Name}}';
    } else {
      const rName = recipientName.trim();
      const sName = senderName.trim();
      if (rName && sName) return `${rName} (from ${sName})`;
      if (rName) return `{{${rName}}}`;
      return '{{Recipient Name}}';
    }
  };

  // Helper for message headline preview
  const getHeadlinePreview = () => {
    const sName = senderName.trim();
    const rName = recipientName.trim();
    if (mode === 'sender') {
      if (sName && rName) return `Hello ${rName}! ${sName} wishes you a Happy Halloween!`;
      if (sName) return `${sName} wishes you a Happy Halloween!`;
      return `[Your Name] wishes you a Happy Halloween!`;
    } else {
      if (rName && sName) return `Hello ${rName}! ${sName} wishes you a Happy Halloween!`;
      if (rName) return `Wishing you a Happy Halloween, ${rName}!`;
      return `Wishing you a Happy Halloween, [Name]!`;
    }
  };

  const handleSelectMessage = (msg: string) => {
    setCustomMessage(msg);
  };

  const handleSendWish = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsGenerating(true);
    const wishId = 'hwish_' + Math.random().toString(36).substring(2, 9);
    
    const finalSender = senderName.trim() || (mode === 'sender' ? 'A Spooky Friend' : '');
    const finalRecipient = recipientName.trim() || (mode === 'recipient' ? 'Friend' : '');
    const finalMessage = customMessage.trim() || selectedTheme.defaultMessage;

    const payload = {
      id: wishId,
      mode,
      senderName: finalSender,
      recipientName: finalRecipient,
      theme: 'halloween',
      halloweenStyle: selectedThemeId === 'theme_friendly_ghost' ? 'ghostly_fog' :
                      selectedThemeId === 'theme_haunted_manor' ? 'haunted_midnight' :
                      selectedThemeId === 'theme_autumn_skeleton' ? 'pumpkin_patch' :
                      selectedThemeId === 'theme_witch_cat' ? 'witch_magic' : 'haunted_midnight',
      halloweenThemeId: selectedThemeId,
      customMessage: finalMessage,
      createdAt: new Date().toISOString()
    };

    // 1. Try Firebase Firestore
    try {
      await setDoc(doc(db, 'interactive_wishes', wishId), payload);
    } catch (err) {
      console.warn('Firestore wish write fallback:', err);
    }

    // 2. Persist to Express backend
    try {
      await fetch('/api/interactive-wishes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (err) {
      console.warn('Server wish write fallback:', err);
    }

    // Direct URL parameters so recipient instantly sees the exact customized message
    const params = new URLSearchParams();
    params.set('id', wishId);
    params.set('mode', mode);
    params.set('htheme', selectedThemeId);
    if (finalMessage) params.set('msg', finalMessage);
    if (finalSender) params.set('from', finalSender);
    if (finalRecipient) params.set('to', finalRecipient);

    // Generate clean short link similar to normal /c/:id links
    const shareUrl = `${window.location.origin}/w/${wishId}`;
    setGeneratedUrl(shareUrl);
    setIsGenerating(false);

    // Play procedural gothic chimes
    try {
      globalSynth.playMelody('halloween', 'celeste');
    } catch {
      // Audio autoplay policy
    }

    if (onWishCreated) {
      onWishCreated(shareUrl, wishId, activePrimaryName || finalSender || finalRecipient);
    }
  };

  const copyToClipboard = () => {
    if (!generatedUrl) return;
    navigator.clipboard.writeText(generatedUrl).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
    });
  };

  const shareViaWhatsApp = () => {
    if (!generatedUrl) return;
    let msgText = '';
    const sName = senderName.trim();
    const rName = recipientName.trim();

    if (mode === 'sender') {
      if (sName && rName) {
        msgText = `Happy Halloween ${rName}! ${sName} sent you an interactive spooky greeting card with music and glowing animations! Open your card here: ${generatedUrl}`;
      } else if (sName) {
        msgText = `Happy Halloween! ${sName} sent you an interactive spooky Halloween card with music and glowing pumpkins! Open your card here: ${generatedUrl}`;
      } else {
        msgText = `Happy Halloween! I sent you an interactive spooky greeting card! Open your card here: ${generatedUrl}`;
      }
    } else {
      if (rName) {
        msgText = `Happy Halloween ${rName}! Here is a personalized spooky greeting card with glowing animations and music! Open your card here: ${generatedUrl}`;
      } else {
        msgText = `Happy Halloween! Here is a special spooky greeting card for you! Open your card here: ${generatedUrl}`;
      }
    }

    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msgText)}`, '_blank');
  };

  return (
    <div className={`w-full max-w-6xl mx-auto rounded-3xl bg-[#12141a]/95 border border-stone-800/80 shadow-2xl p-6 sm:p-8 backdrop-blur-md text-stone-100 font-sans space-y-10 ${className}`}>
      
      {/* ========================================================================= */}
      {/* TOP SECTION: CARD PREVIEW (LEFT) + THEMES & SENDER CONTROLS (RIGHT)       */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* LEFT COLUMN: LIVE CARD PREVIEW VISIBLE AT THE TOP */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div className="space-y-3">
            
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-widest text-orange-400 font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-orange-400 animate-ping inline-block" />
                <span>Live Card Preview</span>
              </span>
              <span className="text-[11px] text-stone-400">
                Interactive recipient view
              </span>
            </div>

            {/* LIVE CARD PREVIEW CONTAINER */}
            <div className="relative group">
              {/* Outer atmospheric glow */}
              <div className={`absolute -inset-1.5 bg-gradient-to-r ${selectedTheme.glowGradient} rounded-3xl opacity-50 blur-lg transition duration-500`} />

              {/* The Card Board */}
              <div className={`relative bg-gradient-to-b ${selectedTheme.cardBg} ${selectedTheme.borderColor} border-2 rounded-3xl p-5 sm:p-6 shadow-2xl overflow-hidden flex flex-col justify-between min-h-[480px] text-center space-y-4`}>
                
                {/* Animated Bat Swarm Layer Swooping Across Card */}
                <BatSwarmLayer onBatClick={() => handlePlaySound('bats')} />

                {/* Delicate Corner Cobwebs */}
                <IntricateCornerCobweb position="top-left" size={72} color="rgba(255,255,255,0.4)" className="absolute top-0 left-0" />
                <IntricateCornerCobweb position="top-right" size={72} color="rgba(255,255,255,0.4)" className="absolute top-0 right-0" />

                {/* Decorative Card Header */}
                <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
                  <div
                    onClick={() => handlePlaySound('bats')}
                    className="cursor-pointer hover:scale-110 transition p-1"
                    title="Click bat to hear fluttering wings!"
                  >
                    <AnimatedBatSvg size={22} color="#ea580c" glowColor="#f97316" />
                  </div>
                  <span 
                    className="text-[10px] font-mono tracking-widest uppercase font-bold px-2.5 py-0.5 rounded-full bg-black/40 border border-white/10 flex items-center gap-1.5 shadow-sm"
                    style={{ color: selectedTheme.accentText }}
                  >
                    <span>{selectedTheme.name}</span>
                  </span>
                  <div
                    onClick={() => handlePlaySound('skeleton')}
                    className="cursor-pointer hover:scale-110 transition p-1"
                    title="Click skeleton to hear bone rattle!"
                  >
                    <ArticulatedSkeletonSvg size={24} waving={false} />
                  </div>
                </div>

                {/* Centerpiece Vector Illustration */}
                <div className="relative z-10 my-auto py-2 transform group-hover:scale-105 transition duration-300">
                  {selectedTheme.renderLargeArtwork ? selectedTheme.renderLargeArtwork() : selectedTheme.renderIllustration()}
                </div>

                {/* Dynamic Card Headline */}
                <div className="relative z-10 space-y-2">
                  <h3 className="text-xl sm:text-2xl font-serif text-white font-bold leading-snug drop-shadow-md">
                    {getHeadlinePreview()}
                  </h3>

                  {/* Pre-loaded Message Block */}
                  <div className="p-3.5 rounded-2xl bg-black/60 border border-white/15 text-stone-200 text-xs sm:text-sm font-serif italic leading-relaxed backdrop-blur-sm shadow-inner text-left">
                    "{customMessage}"
                  </div>
                </div>

                {/* Card Footer Signature Badge */}
                <div className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-stone-400">
                  <span className="font-medium" style={{ color: selectedTheme.accentText }}>
                    {getCardPreviewBadge()}
                  </span>
                  <span className="text-[10px] uppercase font-mono text-stone-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                    <span>Ambient Chimes & Glow</span>
                  </span>
                </div>

              </div>
            </div>

            {/* INTERACTIVE SPOOKY SOUNDS TOOLBAR */}
            <div className="bg-stone-900/90 border border-stone-800/80 rounded-2xl p-3 backdrop-blur-md space-y-2 shadow-lg">
              <div className="flex items-center justify-between px-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-orange-400 font-bold flex items-center gap-1.5">
                  <Sparkles size={12} className="text-orange-400 animate-spin" />
                  <span>Interactive Spooky Sounds</span>
                </span>
                <button
                  type="button"
                  onClick={toggleMusic}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border transition cursor-pointer ${
                    isPlayingMusic 
                      ? 'bg-orange-500 text-stone-950 border-orange-400 animate-pulse shadow-sm' 
                      : 'bg-white/10 text-stone-300 border-white/15 hover:bg-white/15'
                  }`}
                  title={isPlayingMusic ? 'Pause gothic chimes' : 'Play ambient gothic melody'}
                >
                  {isPlayingMusic ? <Volume2 size={11} /> : <VolumeX size={11} />}
                  <span>{isPlayingMusic ? 'Gothic Chimes ON' : 'Play Music'}</span>
                </button>
              </div>

              {/* Sound Effect Buttons */}
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                <button
                  type="button"
                  onClick={() => handlePlaySound('bats')}
                  className={`p-1.5 rounded-xl border text-[11px] font-semibold flex items-center justify-center gap-1 transition cursor-pointer ${
                    activeSoundFx === 'bats' 
                      ? 'bg-orange-500 text-stone-950 border-orange-400 scale-95 shadow-md shadow-orange-500/40' 
                      : 'bg-white/5 hover:bg-orange-500/20 text-stone-200 border-white/10 hover:border-orange-500/40'
                  }`}
                  title="Flapping Bat Wings (click to hear!)"
                >
                  <Volume2 size={11} className="text-orange-400" />
                  <span>Bats</span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePlaySound('skeleton')}
                  className={`p-1.5 rounded-xl border text-[11px] font-semibold flex items-center justify-center gap-1 transition cursor-pointer ${
                    activeSoundFx === 'skeleton' 
                      ? 'bg-amber-500 text-stone-950 border-amber-400 scale-95 shadow-md shadow-amber-500/40' 
                      : 'bg-white/5 hover:bg-amber-500/20 text-stone-200 border-white/10 hover:border-amber-500/40'
                  }`}
                  title="Skeleton Bone Rattle (click to hear!)"
                >
                  <Volume2 size={11} className="text-amber-400" />
                  <span>Skeleton</span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePlaySound('pumpkin')}
                  className={`p-1.5 rounded-xl border text-[11px] font-semibold flex items-center justify-center gap-1 transition cursor-pointer ${
                    activeSoundFx === 'pumpkin' 
                      ? 'bg-orange-500 text-stone-950 border-orange-400 scale-95 shadow-md shadow-orange-500/40' 
                      : 'bg-white/5 hover:bg-orange-500/20 text-stone-200 border-white/10 hover:border-orange-500/40'
                  }`}
                  title="Pumpkin Candle Ember Chime (click to hear!)"
                >
                  <Volume2 size={11} className="text-orange-400" />
                  <span>Pumpkin</span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePlaySound('ghost')}
                  className={`p-1.5 rounded-xl border text-[11px] font-semibold flex items-center justify-center gap-1 transition cursor-pointer ${
                    activeSoundFx === 'ghost' 
                      ? 'bg-purple-500 text-stone-950 border-purple-400 scale-95 shadow-md shadow-purple-500/40' 
                      : 'bg-white/5 hover:bg-purple-500/20 text-stone-200 border-white/10 hover:border-purple-500/40'
                  }`}
                  title="Ghostly Theremin Wail (click to hear!)"
                >
                  <Volume2 size={11} className="text-purple-400" />
                  <span>Ghost</span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePlaySound('thunder')}
                  className={`p-1.5 rounded-xl border text-[11px] font-semibold flex items-center justify-center gap-1 transition cursor-pointer ${
                    activeSoundFx === 'thunder' 
                      ? 'bg-cyan-500 text-stone-950 border-cyan-400 scale-95 shadow-md shadow-cyan-500/40' 
                      : 'bg-white/5 hover:bg-cyan-500/20 text-stone-200 border-white/10 hover:border-cyan-500/40'
                  }`}
                  title="Deep Storm Thunder (click to hear!)"
                >
                  <Zap size={11} className="text-cyan-400" />
                  <span>Thunder</span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePlaySound('bell')}
                  className={`p-1.5 rounded-xl border text-[11px] font-semibold flex items-center justify-center gap-1 transition cursor-pointer ${
                    activeSoundFx === 'bell' 
                      ? 'bg-indigo-500 text-stone-950 border-indigo-400 scale-95 shadow-md shadow-indigo-500/40' 
                      : 'bg-white/5 hover:bg-indigo-500/20 text-stone-200 border-white/10 hover:border-indigo-500/40'
                  }`}
                  title="Gothic Manor Church Bell (click to hear!)"
                >
                  <Bell size={11} className="text-indigo-400" />
                  <span>Bell</span>
                </button>
              </div>
            </div>

            <p className="text-[11px] text-stone-400 text-center font-light pt-0.5">
              Message pre-loaded • Pick any greeting below to customize instantly
            </p>

          </div>
        </div>

        {/* RIGHT COLUMN: ALL THEMES NEXT TO PREVIEW + SENDER/RECIPIENT INPUTS & SEND BUTTON */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          
          <div className="space-y-5 text-left">
            
            {/* Header */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center shadow-inner shrink-0">
                <JackOLanternSvg size={36} glow={true} />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                  Send a Wish
                </h2>
                <p className="text-xs text-stone-400 font-light">
                  Pick a theme, add a name, and send!
                </p>
              </div>
            </div>

            {/* Greeting Mode Switch */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400 font-bold block">
                Card Greeting Format
              </span>
              <div className="flex items-center p-1 rounded-xl bg-[#1c1f26] border border-stone-700/80 text-xs">
                <button
                  type="button"
                  onClick={() => setMode('sender')}
                  className={`flex-1 py-1.5 px-2.5 rounded-lg font-bold text-xs transition cursor-pointer text-center ${
                    mode === 'sender'
                      ? 'bg-[#ff7a18] text-stone-950 shadow-sm'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  Your Name (Sender)
                </button>
                <button
                  type="button"
                  onClick={() => setMode('recipient')}
                  className={`flex-1 py-1.5 px-2.5 rounded-lg font-bold text-xs transition cursor-pointer text-center ${
                    mode === 'recipient'
                      ? 'bg-[#ff7a18] text-stone-950 shadow-sm'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  Recipient's Name
                </button>
              </div>
            </div>

            {/* Dynamic Name Input */}
            {mode === 'sender' ? (
              <div className="space-y-1">
                <label className="text-xs font-semibold text-stone-200 flex items-center justify-between">
                  <span>Your Name (Sender)</span>
                  <span className="text-[10px] text-orange-400 font-normal">Shown to friends</span>
                </label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g. Alex, Maya, The Millers..."
                  maxLength={36}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#1c1f26] border border-stone-700/80 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-[#ff7a18] focus:ring-1 focus:ring-[#ff7a18] transition"
                />
              </div>
            ) : (
              <div className="space-y-1">
                <label className="text-xs font-semibold text-stone-200 flex items-center justify-between">
                  <span>Recipient's Name</span>
                  <span className="text-[10px] text-orange-400 font-normal">Card Dedicated To</span>
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="e.g. Sarah, Grandma, Bestie..."
                  maxLength={36}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#1c1f26] border border-stone-700/80 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-[#ff7a18] focus:ring-1 focus:ring-[#ff7a18] transition"
                />
              </div>
            )}

            {/* Optional Secondary Name Toggle */}
            <div className="pt-0.5">
              <button
                type="button"
                onClick={() => setShowOptionalName(!showOptionalName)}
                className="text-[11px] text-stone-400 hover:text-orange-300 flex items-center gap-1 cursor-pointer transition font-medium"
              >
                {showOptionalName ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                <span>
                  {mode === 'sender'
                    ? (showOptionalName ? 'Hide recipient name' : '+ Add recipient\'s name too (optional)')
                    : (showOptionalName ? 'Hide sender name' : '+ Add your name as sender (optional)')}
                </span>
              </button>

              {showOptionalName && (
                <div className="mt-2 p-3 rounded-xl bg-[#171a22] border border-stone-800 space-y-1 animate-fadeIn">
                  <label className="text-[11px] font-semibold text-stone-300 block">
                    {mode === 'sender' ? 'Recipient\'s Name (Optional)' : 'Your Name / Sender (Optional)'}
                  </label>
                  <input
                    type="text"
                    value={mode === 'sender' ? recipientName : senderName}
                    onChange={(e) => {
                      if (mode === 'sender') setRecipientName(e.target.value);
                      else setSenderName(e.target.value);
                    }}
                    placeholder={mode === 'sender' ? 'e.g. Sarah' : 'e.g. Alex'}
                    maxLength={36}
                    className="w-full px-3 py-2 rounded-lg bg-[#12141a] border border-stone-700 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-[#ff7a18]"
                  />
                </div>
              )}
            </div>

            {/* ALL THEMES GRID (NEXT TO PREVIEW) */}
            <div className="space-y-2.5 pt-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white tracking-tight">
                  Choose a Theme
                </span>
                <span className="text-[11px] text-stone-400">
                  6 Spooky Themes
                </span>
              </div>

              {/* 3x2 Grid of Themed Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {HALLOWEEN_THEMES.map((theme) => {
                  const isSelected = selectedThemeId === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => setSelectedThemeId(theme.id)}
                      className={`group relative rounded-2xl p-2.5 flex flex-col justify-between items-center text-center transition-all duration-200 cursor-pointer overflow-hidden min-h-[148px] border ${
                        isSelected
                          ? 'border-[#ff7a18] ring-2 ring-[#ff7a18]/50 shadow-lg shadow-orange-500/25 bg-gradient-to-b ' + theme.bgGradient
                          : 'border-stone-800 hover:border-stone-700 bg-gradient-to-b ' + theme.bgGradient
                      }`}
                    >
                      {/* Radio Selection Indicator */}
                      <div className="absolute top-2 right-2 z-10">
                        <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center transition ${
                          isSelected
                            ? 'border-[#ff7a18] bg-[#ff7a18]'
                            : 'border-stone-600 bg-stone-900/60'
                        }`}>
                          {isSelected && (
                            <div className="w-1.5 h-1.5 rounded-full bg-stone-950" />
                          )}
                        </div>
                      </div>

                      {/* Vector Artwork */}
                      <div className="mt-1 transform group-hover:scale-105 transition duration-200">
                        {theme.renderIllustration()}
                      </div>

                      {/* Title & Preview Badge */}
                      <div className="space-y-0.5 z-10 w-full px-1">
                        <div className="text-[11px] font-serif font-bold text-white tracking-tight leading-tight">
                          Happy Halloween
                        </div>
                        <div 
                          className="text-[10px] font-sans font-medium truncate"
                          style={{ color: theme.accentText }}
                        >
                          {getCardPreviewBadge()}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* SEND WISH BUTTON */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleSendWish}
              disabled={isGenerating}
              className="w-full py-3.5 px-6 rounded-xl bg-[#ff7a18] hover:bg-[#ff8c33] active:bg-[#ea580c] text-stone-950 font-black text-sm tracking-wide transition shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-[0.99]"
            >
              {isGenerating ? (
                <span>Creating Your Spooky Wish...</span>
              ) : (
                <>
                  <Send size={16} className="text-stone-950" />
                  <span>Send Wish</span>
                </>
              )}
            </button>
          </div>

        </div>

      </div>

      {/* GENERATED SHARE MODAL */}
      {generatedUrl && (
        <div className="p-5 sm:p-6 rounded-2xl bg-[#181c24] border border-[#ff7a18]/50 shadow-2xl space-y-4 animate-fadeIn text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-800 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Check size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Your Halloween Wish Card is Ready!</h4>
                <p className="text-[11px] text-stone-400">Share this private link via WhatsApp, SMS, or social media.</p>
              </div>
            </div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-orange-400 bg-orange-950/50 px-2.5 py-1 rounded-md border border-orange-500/30 w-fit">
              Permanent Link
            </span>
          </div>

          {/* Card preview for sender */}
          <div className="p-3 rounded-xl bg-[#12141a] border border-stone-800 text-xs text-stone-300">
            <span className="text-stone-400 text-[10px] uppercase font-mono block">Recipients will open and see:</span>
            <strong className="text-white text-sm font-serif mt-0.5 block">
              "{getHeadlinePreview()}"
            </strong>
          </div>

          {/* Link box and share buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-2.5">
            <input
              type="text"
              readOnly
              value={generatedUrl}
              className="w-full px-3.5 py-2.5 bg-[#12141a] border border-stone-700 rounded-xl text-xs text-stone-200 font-mono select-all focus:outline-none"
            />
            <button
              type="button"
              onClick={copyToClipboard}
              className="w-full sm:w-auto px-5 py-2.5 bg-[#ff7a18] hover:bg-[#ff8c33] text-stone-950 font-black text-xs rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer shrink-0"
            >
              {isCopied ? <Check size={14} /> : <Copy size={14} />}
              <span>{isCopied ? 'Copied!' : 'Copy Link'}</span>
            </button>
            <button
              type="button"
              onClick={shareViaWhatsApp}
              className="w-full sm:w-auto px-5 py-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer shrink-0"
            >
              <MessageCircle size={14} />
              <span>WhatsApp</span>
            </button>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* BOTTOM SECTION: MESSAGES BELOW (CLICK TO UPDATE PRE-LOADED MESSAGE)       */}
      {/* ========================================================================= */}
      <div className="pt-6 border-t border-stone-800/80 space-y-6 text-left">
        
        <div className="space-y-1">
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-tight">
            Halloween Card Messages
          </h3>
          <p className="text-xs sm:text-sm text-stone-300 font-light">
            Tap <strong>"Use Message"</strong> on any greeting below to load it directly onto your card preview above.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-stone-800 pb-3">
          {HALLOWEEN_CARD_MESSAGES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveMessageTab(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                activeMessageTab === cat.id
                  ? 'bg-[#ff7a18] text-stone-950 shadow-sm'
                  : 'bg-stone-800/80 hover:bg-stone-800 text-stone-300 border border-stone-700/60'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Message Cards Grid */}
        {HALLOWEEN_CARD_MESSAGES.filter(c => c.id === activeMessageTab).map((cat) => (
          <div key={cat.id} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {cat.messages.map((msg, idx) => {
              const isCurrentlySelected = customMessage === msg;
              return (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border transition flex flex-col justify-between space-y-3.5 ${
                    isCurrentlySelected
                      ? 'bg-orange-950/30 border-[#ff7a18]/60 ring-1 ring-[#ff7a18]/40'
                      : 'bg-stone-900/70 border-stone-800 hover:border-stone-700'
                  }`}
                >
                  <p className="text-xs sm:text-sm text-stone-200 leading-relaxed font-serif italic">
                    "{msg}"
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-white/5">
                    <span className="text-[10px] uppercase font-mono text-stone-400">
                      Greeting #{idx + 1}
                    </span>
                    
                    {/* VERY SIMPLE BUTTON WITH NO HEART ICON */}
                    <button
                      type="button"
                      onClick={() => handleSelectMessage(msg)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1 ${
                        isCurrentlySelected
                          ? 'bg-[#ff7a18] text-stone-950 font-bold'
                          : 'bg-stone-800 hover:bg-[#ff7a18] hover:text-stone-950 text-stone-200 border border-stone-700/70'
                      }`}
                    >
                      {isCurrentlySelected ? (
                        <>
                          <Check size={12} className="shrink-0" />
                          <span>On Card</span>
                        </>
                      ) : (
                        <span>Use Message</span>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ))}

      </div>

    </div>
  );
}

export default HalloweenWishCreator;
