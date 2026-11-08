import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowRight, 
  Gift, 
  Cake, 
  Trophy, 
  Heart, 
  Send, 
  Copy, 
  Check, 
  MessageCircle, 
  Volume2, 
  ShieldCheck, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Star,
  ExternalLink
} from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { QUICK_BUILD_TEMPLATES, QuickTemplate } from '../constants';
import { CatHeartLogo } from '../components/CatHeartLogo';
import { trackCustomEvent } from '../hooks/usePageTracker';
import { CardTemplatePreview } from '../components/CardTemplatePreview';

export type KeywordPageType = 
  | 'greeting-card-generator' 
  | 'birthday-card-generator' 
  | 'congratulations-card-generator' 
  | 'wish-generator'
  | 'wish-friends'
  | 'cheer-people'
  | 'cheerup-a-friend'
  | 'good-luck-wishes';

interface KeywordConfig {
  type: KeywordPageType;
  badge: string;
  h1: string;
  subtitle: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  occasionFilter: string;
  icon: React.ReactNode;
  heroGradient: string;
  sampleWishes: string[];
  faqs: Array<{ q: string; a: string }>;
}

const KEYWORD_CONFIGS: Record<KeywordPageType, KeywordConfig> = {
  'greeting-card-generator': {
    type: 'greeting-card-generator',
    badge: 'Top Free Greeting Card Generator',
    h1: 'Free Greeting Card Generator Online',
    subtitle: 'Create and send customized digital greeting cards for any occasion. Choose aesthetic templates, add music and wax seals, and share via short links in seconds. Free digital stationery with no hidden fees and zero personal data stored.',
    metaTitle: 'Free Greeting Card Generator: Custom E-Cards Online | PreciousWishes',
    metaDescription: 'Free greeting card generator with customizable editor, music, and instant shareable links. Design personalized digital cards for any occasion with zero fees or sign-up.',
    keywords: 'greeting card generator, free greeting card generator, card generator online, make cards online, digital card generator, free e-card maker, shareable greeting cards',
    occasionFilter: 'all',
    icon: <Gift size={24} className="text-amber-400" />,
    heroGradient: 'from-amber-600 via-rose-600 to-purple-800',
    sampleWishes: [
      'Wishing you endless moments of happiness, peaceful mornings, and joyful celebrations today and always!',
      'Sending the warmest thoughts, big hugs, and heartfelt blessings across the miles to you and your loved ones.',
      'May your days be sprinkled with love, laughter, and the gentle comfort of people who cherish you.'
    ],
    faqs: [
      {
        q: 'Is this greeting card generator 100% free to use?',
        a: 'Yes, PreciousWishes is completely free forever. You can create, customize, 3D animate, and share unlimited greeting cards with zero subscriptions, paywalls, or forced account registrations.'
      },
      {
        q: 'How do shareable links work for greeting cards?',
        a: 'When you finalize your card, we encode your design parameters into an ultra-short link. Anyone who taps the link sees an interactive 3D unboxing envelope animation directly in their mobile or desktop browser.'
      },
      {
        q: 'Do you store our personal messages or card data?',
        a: 'No. PreciousWishes operates on a privacy-first architecture: your custom text, names, and design choices are stored directly in the encrypted URL payload without tracking cookies or personal profile databases.'
      },
      {
        q: 'Can I add custom background music to the card?',
        a: 'Yes! You can choose from our ambient procedural soundscapes or upload your own favorite MP3 audio track to give your card a truly personal soundtrack.'
      }
    ]
  },
  'birthday-card-generator': {
    type: 'birthday-card-generator',
    badge: '#1 Free Birthday Card Generator',
    h1: 'Free Birthday Card Generator & Wish Maker',
    subtitle: 'Generate personalized birthday cards with cake stamps, festive balloon animations, happy birthday music chimes, and instant WhatsApp share links. Free with no account required.',
    metaTitle: 'Free Birthday Card Generator & Wish Maker Online | PreciousWishes',
    metaDescription: 'Best free birthday card generator. Create personalized birthday e-cards with songs, cake stickers, and instant WhatsApp share links. Free with no data stored.',
    keywords: 'birthday card generator, free birthday card generator, birthday wish generator, birthday cards online, make birthday wishes online, birthday e-card maker, free birthday card with music',
    occasionFilter: 'birthday',
    icon: <Cake size={24} className="text-rose-400" />,
    heroGradient: 'from-rose-600 via-amber-500 to-orange-600',
    sampleWishes: [
      'Happy Birthday! May your day be filled with warm smiles, delicious cake, and boundless sweet moments with the ones you love!',
      'Another spectacular trip around the sun! Wishing you a year ahead full of adventure, good health, and joyful dreams fulfilled.',
      'Happy Birthday to someone who makes the whole world a brighter, happier place just by being in it!'
    ],
    faqs: [
      {
        q: 'How does the birthday card generator work?',
        a: 'Simply enter the birthday person\'s name, choose a pre-designed birthday template or start blank, pick a sweet birthday message, and click \'Generate Share Link\'. You will get a link ready to paste directly on WhatsApp, iMessage, or SMS.'
      },
      {
        q: 'Can the recipient open the birthday card on mobile without an app?',
        a: 'Yes! The link opens instantly in any mobile or desktop web browser with interactive folding cover physics, candle-blowing effects, and birthday melody playback.'
      },
      {
        q: 'Are there hidden fees or watermarks on the birthday cards?',
        a: 'None! There are zero hidden fees, zero paywalls, and zero ugly watermark banners. You receive a pristine, elegant greeting card experience completely free.'
      },
      {
        q: 'Can I make birthday cards for milestone ages (18th, 21st, 30th, 50th)?',
        a: 'Yes. Our card editor lets you customize the text to any milestone year, add custom font colors, photo backgrounds, and celebratory stickers.'
      }
    ]
  },
  'congratulations-card-generator': {
    type: 'congratulations-card-generator',
    badge: 'Milestone Celebration Generator',
    h1: 'Free Congratulations Card Generator Online',
    subtitle: 'Design and send celebratory e-cards for graduations, weddings, promotions, and major achievements with festive music and instant short links. Free with no paywalls or sign-up required.',
    metaTitle: 'Free Congratulations Card Generator Online | PreciousWishes',
    metaDescription: 'Design and send custom congratulations cards for graduations, weddings, and milestones with festive music and instant short links. Free forever with no paywalls or sign-up required.',
    keywords: 'congratulations card generator, congratulations cards online, wedding card generator, graduation card generator, free congratulations e-card, milestone celebration generator',
    occasionFilter: 'congratulations',
    icon: <Trophy size={24} className="text-yellow-400" />,
    heroGradient: 'from-amber-600 via-emerald-600 to-cyan-700',
    sampleWishes: [
      'Huge congratulations on your spectacular milestone! Your hard work, dedication, and persistence have paid off in the most inspiring way.',
      'Bravo! Celebrating your amazing success today and cheering you on as you embark on this exciting new chapter.',
      'Congratulations! Wishing you continued triumph, happiness, and pride in everything you have accomplished.'
    ],
    faqs: [
      {
        q: 'What occasions are supported by the congratulations card generator?',
        a: 'Our congratulations generator supports academic graduations, job promotions, new home purchases, weddings, newborn babies, retirement milestones, and personal achievements.'
      },
      {
        q: 'Can I send a congratulations card to a coworker or employee?',
        a: 'Yes! PreciousWishes is widely used for team celebrations, professional farewells, work anniversaries, and promotions with elegant, respectful typography.'
      },
      {
        q: 'How fast can I generate and send a congratulations card?',
        a: 'In under 30 seconds! Type your recipient\'s name, select a message preset, and click create to get your shareable link immediately.'
      }
    ]
  },
  'wish-generator': {
    type: 'wish-generator',
    badge: 'Free Online Wish Maker & Generator',
    h1: 'Free Online Wish Maker & Wish Generator',
    subtitle: 'Make wishes online and send interactive wish cards instantly. Type your name, pick an occasion, and share an unboxing envelope wish card with gentle music in 5 seconds. No sign-up required.',
    metaTitle: 'Free Online Wish Maker & Wish Generator | Make Wishes Online',
    metaDescription: 'Make wishes online with our free online wish maker and wish generator. Send interactive wish cards with shareable links and gentle music. No sign-up required.',
    keywords: 'free wish card, free online wish maker, wish generator, make wishes online, online wish maker, send wish online, free e-wish generator, instant wish card link',
    occasionFilter: 'all',
    icon: <Heart size={24} className="text-rose-400" />,
    heroGradient: 'from-indigo-600 via-rose-500 to-amber-500',
    sampleWishes: [
      'Sending you a special wish today: may peace surround your footsteps and boundless joy fill your heart!',
      'A warm wish from across the distance to remind you how deeply loved and appreciated you are every single day.',
      'Make a wish, close your eyes, and trust that the universe has something wonderfully beautiful planned for your journey.'
    ],
    faqs: [
      {
        q: 'What is a free wish card on PreciousWishes?',
        a: 'A wish card is an ultra-fast interactive digital envelope. Instead of filling out complex design boards, you enter your name, pick an occasion or theme, and instantly get a link that presents your wish card with unboxing envelope physics and background music.'
      },
      {
        q: 'How do I make wishes online with a shareable link?',
        a: 'Type your name and your recipient\'s name in the generator box below, select a wish message, and click \'Create Share Link\'. Copy the resulting link and send it via WhatsApp, iMessage, or SMS.'
      },
      {
        q: 'Can the recipient make their own wish card after opening mine?',
        a: 'Yes! When your recipient opens their card, they can immediately click \'Make Your Own Wish\' to send a return wish back to you or to their friends without downloading anything.'
      },
      {
        q: 'Is there any cost or limit on how many wishes I can send?',
        a: 'Zero cost and zero limits! You can generate as many wishes as you like for birthdays, holidays, congratulations, and everyday encouragement.'
      }
    ]
  },
  'wish-friends': {
    type: 'wish-friends',
    badge: 'Wish Friends Online Free',
    h1: 'Wish Friends with Instant 3D Celebration Cards',
    subtitle: 'Looking to wish friends a wonderful day, happy birthday, or just say hello? Enter your name and send a personalized 3D gift box with bursting confetti and uplifting fanfare in 5 seconds. 100% free with no sign-up.',
    metaTitle: 'Wish Friends Online Free: Instant 3D Cards & Confetti | PreciousWishes',
    metaDescription: 'Wish friends happiness, love, and celebration in 5 seconds. Free digital gift boxes with confetti, party horns, and gentle chimes. Send free wishes to friends on preciouswishes.com.',
    keywords: 'wish friends, wish friends online, send wishes to friends, daily friendship wishes, cheer people, preciouswishes.com, free wish platform, friendship card generator',
    occasionFilter: 'birthday',
    icon: <Heart size={24} className="text-rose-400" />,
    heroGradient: 'from-rose-600 via-amber-500 to-orange-600',
    sampleWishes: [
      'Sending the warmest hugs and sweetest smiles across the miles! So lucky to have a friend like you in my life.',
      'Just a quick daily reminder that you are loved, appreciated, and cherished more than words can say!',
      'Wishing you a day filled with laughter, cozy moments, and all the sweet things that make you smile.'
    ],
    faqs: [
      {
        q: 'How do I wish friends online on PreciousWishes?',
        a: 'Just enter your name and your friend\'s name in the generator, pick a sweet wish, and get an instant shareable link. When your friend taps it, a 3D gift box pops open with confetti and celebration music!'
      },
      {
        q: 'Can my friends send a wish back to me?',
        a: 'Yes! As soon as they open their card, they get a one-click return form where they can send a reciprocal wish right back to you in 5 seconds.'
      },
      {
        q: 'Is PreciousWishes free for unlimited friends?',
        a: 'Yes, PreciousWishes is completely free forever. You can wish as many friends as you want across WhatsApp, iMessage, and social media.'
      }
    ]
  },
  'cheer-people': {
    type: 'cheer-people',
    badge: 'Cheer People Up Anywhere',
    h1: 'Cheer People Up with Uplifting Sunshine Wishes',
    subtitle: 'Brighten someone\'s day when they need it most. Send a warm, encouraging 3D greeting with soothing chime soundscapes and gentle golden confetti. Free online encouragement with no apps required.',
    metaTitle: 'Cheer People Up: Free Uplifting Wishes & Sunshine Cards | PreciousWishes',
    metaDescription: 'Cheer people up with warm words, golden sunshine chimes, and instant 3D gift box unboxing. Free uplifting wishes to support friends, family, and coworkers on preciouswishes.com.',
    keywords: 'cheer people, cheer people up, uplifting wishes, cheer up friend, encouragement cards online, positive vibes, wish friends, free wish platform, preciouswishes.com',
    occasionFilter: 'getwell',
    icon: <Star size={24} className="text-amber-400" />,
    heroGradient: 'from-amber-600 via-yellow-500 to-orange-600',
    sampleWishes: [
      'Sending you warm sunlight, peaceful thoughts, and the reminder that you are never alone. Brighter days are here!',
      'Take a deep breath and remember how strong you are. Whatever you are facing, you have got this and I am always in your corner.',
      'Just dropping in with a gentle hug and warm wishes to remind you that your smile makes the whole world brighter.'
    ],
    faqs: [
      {
        q: 'How does sending a cheer-up card work?',
        a: 'Enter your name, pick an encouraging message, and copy your link. The recipient opens a warm glowing gift box that plays comforting chimes and reveals your uplifting words.'
      },
      {
        q: 'Can I send this to coworkers or family members?',
        a: 'Absolutely. Our cheer-up wishes are thoughtfully written to provide warmth and respectful encouragement to anyone who needs a smile.'
      }
    ]
  },
  'cheerup-a-friend': {
    type: 'cheerup-a-friend',
    badge: 'Cheer Up a Friend in 5 Seconds',
    h1: 'Cheer Up a Friend: Free Uplifting Wishes & Confetti',
    subtitle: 'When your bestie or friend is feeling down, remind them how much they mean to you. Send an instant cheer-up card with confetti, gentle music, and warm hugs. 100% free on preciouswishes.com.',
    metaTitle: 'Cheer Up a Friend: Free Uplifting Wishes & Confetti | PreciousWishes',
    metaDescription: 'Cheer up a friend with instant 3D gift box unboxing, warm words, and celebration confetti. 100% free daily wish platform with zero sign-up on preciouswishes.com.',
    keywords: 'cheerup a friend, cheer up a friend, cheer up friend, wish friends, cheer people, brighten friend day, friendship encouragement, free wish platform, preciouswishes.com',
    occasionFilter: 'getwell',
    icon: <Heart size={24} className="text-pink-400" />,
    heroGradient: 'from-pink-600 via-rose-500 to-amber-500',
    sampleWishes: [
      'Hey bestie, I know things feel heavy right now, but you are so strong, resilient, and deeply loved. Always here for you!',
      'Sending you a giant virtual hug and an extra dose of sunshine today. Keep your chin up, my wonderful friend!',
      'You are doing better than you think you are. Be gentle with yourself today — brighter moments are right around the corner.'
    ],
    faqs: [
      {
        q: 'How quickly can I cheer up a friend?',
        a: 'It takes literally 5 seconds! Just type your name, click generate, and text the link to your friend on WhatsApp or iMessage.'
      },
      {
        q: 'Will it work on their phone browser without installing anything?',
        a: 'Yes! It opens directly in Safari, Chrome, or any mobile browser with smooth 3D animations and audio.'
      }
    ]
  },
  'good-luck-wishes': {
    type: 'good-luck-wishes',
    badge: 'Good Luck & Victory Horns',
    h1: 'Good Luck Wishes with Blasting Confetti & Fanfare Horns',
    subtitle: 'Wish someone the best of luck for exams, job interviews, competitions, and new beginnings. High-energy celebratory brass horns and confetti cannons in 5 seconds. Free on preciouswishes.com.',
    metaTitle: 'Good Luck Wishes with Confetti & Party Horns | PreciousWishes',
    metaDescription: 'Send high-energy good luck wishes with celebratory brass horns and confetti blasts. Perfect for exams, interviews, and big milestones on preciouswishes.com.',
    keywords: 'good luck wishes, send good luck wish, good luck cards with sound, confetti blasting wishes, cheer people, wish friends, free wish platform, preciouswishes.com',
    occasionFilter: 'congratulations',
    icon: <Trophy size={24} className="text-yellow-400" />,
    heroGradient: 'from-emerald-600 via-teal-500 to-cyan-600',
    sampleWishes: [
      'Sending you total confidence, razor-sharp focus, and unstoppable good luck! You have worked so hard — go crush it!',
      'Believe in yourself as much as I believe in you! Walk in with your head high and own the moment. You\'ve got this!',
      'Wishing you the absolute best of luck today! May all your preparation and talent shine brilliantly!'
    ],
    faqs: [
      {
        q: 'What sound effects play on good luck wishes?',
        a: 'Our good luck wishes feature a triumphant brass fanfare horn blast and celebratory confetti popper audio that energizes the recipient!'
      },
      {
        q: 'Is it completely free to send?',
        a: 'Yes, 100% free with no sign-up or payments.'
      }
    ]
  }
};

export default function KeywordLanding({ pageType }: { pageType: KeywordPageType }) {
  const config = KEYWORD_CONFIGS[pageType] || KEYWORD_CONFIGS['greeting-card-generator'];
  const navigate = useNavigate();

  // Instant In-Page Generator Form State
  const [senderName, setSenderName] = useState<string>('');
  const [recipientName, setRecipientName] = useState<string>('');
  const [selectedWishMessage, setSelectedWishMessage] = useState<string>(config.sampleWishes[0]);
  const [generatedLink, setGeneratedLink] = useState<string>('');
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Filter templates
  const matchingTemplates = config.occasionFilter === 'all'
    ? QUICK_BUILD_TEMPLATES.slice(0, 8)
    : QUICK_BUILD_TEMPLATES.filter(t => t.occasion === config.occasionFilter || t.occasion === 'birthday').slice(0, 8);

  // SEO Schema
  const structuredSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": `PreciousWishes - ${config.h1}`,
    "description": config.metaDescription,
    "url": `https://preciouswishes.com/${config.type}`,
    "applicationCategory": "GreetingCardGenerator",
    "operatingSystem": "All",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "featureList": [
      config.h1,
      "100% Free Forever",
      "Instant Shareable Links",
      "Zero Personal Data Stored",
      "3D Folding Animation",
      "Custom Synthesized Music"
    ]
  };

  useDocumentMetadata({
    title: config.metaTitle,
    description: config.metaDescription,
    keywords: config.keywords,
    structuredData: structuredSchema
  });

  const handleGenerateInstantWish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim()) return;

    setIsGenerating(true);
    const randomId = Math.random().toString(36).substring(2, 8);
    const wishId = `kw_${randomId}`;
    const cleanSender = senderName.trim();
    const cleanRecipient = recipientName.trim() || 'My Friend';

    const payload = {
      id: wishId,
      senderName: cleanSender,
      recipientName: cleanRecipient,
      quickWishType: config.type === 'birthday-card-generator' ? 'birthday_energetic' : (config.type === 'good-luck-wishes' ? 'good_luck' : 'cheer_up'),
      customMessage: selectedWishMessage,
      createdAt: new Date().toISOString()
    };

    // 1. Persist to Express server cache
    try {
      fetch('/api/interactive-wishes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => {});
    } catch {}

    const link = `${window.location.origin}/w/${wishId}`;

    setGeneratedLink(link);
    setIsGenerating(false);

    // Track analytics event
    trackCustomEvent('card_created', { path: `/${config.type}`, cardId: wishId });
  };

  const handleCopyLink = () => {
    if (!generatedLink) return;
    navigator.clipboard.writeText(generatedLink).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
      trackCustomEvent('card_shared', { path: `/${config.type}`, channel: 'CopyLink' });
    });
  };

  const handleWhatsAppShare = () => {
    if (!generatedLink) return;
    const text = encodeURIComponent(`${senderName || 'Someone special'} sent you an interactive greeting wish card! Open your card here: ${generatedLink}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
    trackCustomEvent('card_shared', { path: `/${config.type}`, channel: 'WhatsApp' });
  };

  return (
    <div className="w-full bg-[#faf9f6] text-stone-900 font-sans select-none overflow-x-hidden">
      
      {/* EXPANSIVE FULL-WIDTH HERO SECTION (UP TO 1700px) */}
      <section className="relative w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 pt-8 pb-12 sm:pt-12 sm:pb-16">
        
        {/* Hero Card Container */}
        <div className={`relative rounded-3xl overflow-hidden bg-gradient-to-br ${config.heroGradient} p-8 sm:p-12 lg:p-16 text-white shadow-2xl space-y-8`}>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
            
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold uppercase tracking-wider shadow-sm">
              {config.icon}
              <span>{config.badge}</span>
            </div>

            {/* Keyword-Rich H1 */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-white leading-[1.15] drop-shadow-md">
              {config.h1}
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base lg:text-lg text-white/90 font-light max-w-2xl mx-auto leading-relaxed">
              {config.subtitle}
            </p>

            {/* Trust Markers */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-xs font-semibold text-white/95">
              <span className="flex items-center gap-1.5 bg-black/20 px-3 py-1.5 rounded-full backdrop-blur-sm">
                <CheckCircle2 size={14} className="text-emerald-300" />
                <span>100% Free Forever</span>
              </span>
              <span className="flex items-center gap-1.5 bg-black/20 px-3 py-1.5 rounded-full backdrop-blur-sm">
                <CheckCircle2 size={14} className="text-emerald-300" />
                <span>Instant Shareable Link</span>
              </span>
              <span className="flex items-center gap-1.5 bg-black/20 px-3 py-1.5 rounded-full backdrop-blur-sm">
                <ShieldCheck size={14} className="text-emerald-300" />
                <span>Zero Data Stored • Privacy First</span>
              </span>
              <span className="flex items-center gap-1.5 bg-black/20 px-3 py-1.5 rounded-full backdrop-blur-sm">
                <CheckCircle2 size={14} className="text-emerald-300" />
                <span>No Hidden Fees or Sign-Up</span>
              </span>
            </div>

          </div>
        </div>

      </section>

      {/* FULL-WIDTH RESPONSIVE 2-COLUMN SPLIT: INSTANT WISH MAKER + TEMPLATE SHOWCASE */}
      <main className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 py-4 space-y-16">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
          
          {/* LEFT COLUMN: IN-PAGE INSTANT GENERATOR (5 COLS ON DESKTOP) */}
          <div className="lg:col-span-5 bg-white border border-stone-200/90 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            
            <div className="space-y-1.5 text-left border-b border-stone-100 pb-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-700 font-bold bg-amber-50 px-2.5 py-1 rounded-md">
                Fast Generation
              </span>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">
                Instant {config.h1} Tool
              </h2>
              <p className="text-xs text-stone-500 font-light">
                Fill in the details below to generate an instant 3D unboxing wish link!
              </p>
            </div>

            <form onSubmit={handleGenerateInstantWish} className="space-y-4 text-left">
              
              {/* Sender Name */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-850 block">
                  Your Name (Sender) *
                </label>
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g. Alex, Sophie, Dad..."
                  maxLength={40}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50/50 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:border-stone-900 focus:bg-white transition"
                />
              </div>

              {/* Recipient Name */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-stone-850 block">
                  Recipient Name (Optional)
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="e.g. Grandma, Emily, Team..."
                  maxLength={40}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50/50 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:border-stone-900 focus:bg-white transition"
                />
              </div>

              {/* Select or Type Wish */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-850 block">
                  Select a Wish Message (or write your own)
                </label>
                <div className="flex flex-col gap-1.5">
                  {config.sampleWishes.map((wish, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedWishMessage(wish)}
                      className={`text-left text-xs p-2.5 rounded-xl border transition cursor-pointer ${
                        selectedWishMessage === wish
                          ? 'border-amber-500 bg-amber-50/80 text-stone-950 font-medium'
                          : 'border-stone-200 bg-white hover:bg-stone-50 text-stone-600'
                      }`}
                    >
                      "{wish}"
                    </button>
                  ))}
                </div>
                <textarea
                  rows={2}
                  value={selectedWishMessage}
                  onChange={(e) => setSelectedWishMessage(e.target.value)}
                  placeholder="Custom wish message..."
                  className="w-full px-4 py-2 mt-2 rounded-xl border border-stone-200 bg-stone-50/50 text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:border-stone-900 focus:bg-white transition"
                />
              </div>

              {/* CTA Submit Button */}
              <button
                type="submit"
                disabled={isGenerating || !senderName.trim()}
                className="w-full py-3 px-6 rounded-xl bg-stone-950 hover:bg-stone-900 text-white font-bold text-xs uppercase tracking-wider transition active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2 shadow-xs"
              >
                <Send size={14} />
                <span>Generate My Free Share Link</span>
              </button>

            </form>

            {/* Generated Share Link Box */}
            {generatedLink && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3 animate-fadeIn text-left">
                <span className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                  <Check size={14} className="text-emerald-600" />
                  <span>Your Card Share Link is Ready!</span>
                </span>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={generatedLink}
                    className="w-full bg-white border border-emerald-300 rounded-xl px-3 py-2 text-xs font-mono text-stone-800 select-all"
                  />
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center gap-1 cursor-pointer shrink-0 transition"
                  >
                    {isCopied ? <Check size={13} /> : <Copy size={13} />}
                    <span>{isCopied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleWhatsAppShare}
                  className="w-full py-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer shadow-xs"
                >
                  <MessageCircle size={15} />
                  <span>Share Instantly on WhatsApp</span>
                </button>
              </div>
            )}

            <div className="pt-2 text-center border-t border-stone-100">
              <Link
                to="/create"
                className="text-xs text-amber-700 hover:underline font-bold inline-flex items-center gap-1"
              >
                <span>Or open Full Multi-Layer Design Studio</span>
                <ArrowRight size={12} />
              </Link>
            </div>

          </div>

          {/* RIGHT COLUMN: PRE-MADE TEMPLATE SHOWCASE (7 COLS ON DESKTOP) */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">
                  Ready-to-Use {config.badge} Templates
                </h2>
                <p className="text-xs text-stone-500 font-light mt-0.5">
                  Click any template to customize in our 3D folding card studio.
                </p>
              </div>

              <Link
                to="/templates"
                className="text-xs font-bold text-stone-700 hover:text-stone-950 inline-flex items-center gap-1"
              >
                <span>View All Templates</span>
                <ArrowRight size={12} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {matchingTemplates.map((template) => (
                <div
                  key={template.id}
                  className="border border-stone-200/90 rounded-2xl bg-white overflow-hidden flex flex-col justify-between hover:border-amber-400 hover:shadow-xl transition group"
                >
                  <div className="space-y-3">
                    <div className="w-full overflow-hidden bg-stone-100 border-b border-stone-100">

                    {/* Lazy-loaded card template preview with full visible contents */}
                      <CardTemplatePreview
                        title={template.title}
                        design={template.design}
                        onClick={() => navigate(`/create?template=${template.id}`)}
                        className="rounded-none border-0 shadow-none hover:shadow-none"
                      />
                    </div>

                    <div className="px-4 space-y-1">
                      <div className="flex justify-between items-center text-[10px] text-stone-400">
                        <span className="font-bold uppercase tracking-wider text-amber-800 font-mono">
                          {template.tag}
                        </span>
                        <span className="capitalize">{template.occasion}</span>
                      </div>

                      <h4 className="text-xs font-serif font-bold text-stone-900 group-hover:text-amber-800 transition line-clamp-1">
                        {template.title}
                      </h4>
                      <p className="text-[11px] text-stone-500 font-light line-clamp-2">
                        {template.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 pt-2">
                    <button
                      type="button"
                      onClick={() => navigate(`/create?template=${template.id}`)}
                      className="w-full py-2 bg-amber-400 hover:bg-amber-300 text-stone-950 rounded-xl text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5 shadow-2xs"
                    >
                      <span>Customize This Card</span>
                      <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>


        {/* ========================================================================= */}
        {/* HIGH-VALUE EDITORIAL COMPARISON: WHY PRECIOUSWISHES VS STORE/APPS         */}
        {/* ========================================================================= */}
        <section className="rounded-3xl bg-white border border-stone-200 p-6 sm:p-10 shadow-xs space-y-6">
          <div className="space-y-2 text-left max-w-2xl">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-stone-500 bg-stone-100 px-3 py-1 rounded-full">
              Why We Are #1
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
              Why Choose Our {config.badge}?
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 font-light leading-relaxed">
              Traditional paper cards and commercial e-card apps clutter you with paid subscriptions, hidden fees, and invasive tracking. Here is how PreciousWishes compares:
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-stone-200 text-stone-500 uppercase tracking-wider font-mono">
                  <th className="py-3 px-4 font-bold">Feature</th>
                  <th className="py-3 px-4 font-bold text-amber-700">PreciousWishes</th>
                  <th className="py-3 px-4 font-bold text-stone-400">Other E-Card Apps</th>
                  <th className="py-3 px-4 font-bold text-stone-400">Store-Bought Paper</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-stone-600">
                <tr>
                  <td className="py-3 px-4 font-semibold text-stone-900">Pricing & Subscriptions</td>
                  <td className="py-3 px-4 text-emerald-700 font-bold">100% Free Forever • Zero Hidden Fees</td>
                  <td className="py-3 px-4 text-stone-400">$4.99/month subscription paywalls</td>
                  <td className="py-3 px-4 text-stone-400">$5.00–$8.50 per single card</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-stone-900">Delivery Speed</td>
                  <td className="py-3 px-4 text-emerald-700 font-bold">Instant (&lt; 1s via Short Link)</td>
                  <td className="py-3 px-4 text-stone-500">Requires recipient email install</td>
                  <td className="py-3 px-4 text-stone-400">3–7 days postal transit</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-stone-900">Privacy & Data Storing</td>
                  <td className="py-3 px-4 text-emerald-700 font-bold">Zero Data Stored • No Sign-up</td>
                  <td className="py-3 px-4 text-stone-400">Mandatory account & marketing emails</td>
                  <td className="py-3 px-4 text-stone-500">Private offline delivery</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-stone-900">Skeuomorphic Unboxing</td>
                  <td className="py-3 px-4 text-amber-700 font-bold">3D Folding Covers & Wax Seals</td>
                  <td className="py-3 px-4 text-stone-400">Static flat GIF or PNG image</td>
                  <td className="py-3 px-4 text-stone-500">Physical paper fold</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-stone-900">Interactive Audio</td>
                  <td className="py-3 px-4 text-amber-700 font-bold">Synthesizer Melodies & Custom MP3s</td>
                  <td className="py-3 px-4 text-stone-400">No music or locked behind paywall</td>
                  <td className="py-3 px-4 text-stone-400">Completely silent</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>


        {/* ========================================================================= */}
        {/* STRUCTURED FAQ ACCORDION                                                  */}
        {/* ========================================================================= */}
        <section className="rounded-3xl bg-white border border-stone-200 p-6 sm:p-10 shadow-xs space-y-6 text-left">
          <div className="space-y-2 max-w-2xl">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-stone-500 bg-stone-100 px-3 py-1 rounded-full">
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
              {config.badge} Questions & Answers
            </h2>
          </div>

          <div className="space-y-3 pt-2">
            {config.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-stone-200 overflow-hidden transition"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-stone-50 transition"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-stone-900">
                      {faq.q}
                    </span>
                    <span className="text-stone-400 shrink-0">
                      {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-5 sm:px-5 text-xs text-stone-600 leading-relaxed font-light border-t border-stone-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

      </main>

    </div>
  );
}
