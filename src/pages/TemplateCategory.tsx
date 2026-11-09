import React from 'react';
import { useParams, Link, useNavigate, Navigate } from 'react-router-dom';
import { Star, Calendar, Heart, FileText, ArrowLeft, Copy, Check } from 'lucide-react';
import { OCCASIONS_LIST, TEMPLATES_PRESETS, QUICK_BUILD_TEMPLATES } from '../constants';
import { OccasionIcon } from '../components/OccasionIcon';
import { HalloweenWishCreator } from '../components/HalloweenWishCreator';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { CardTemplatePreview } from '../components/CardTemplatePreview';
import { useSiteConfig } from '../context/SiteConfigContext';

interface CategoryDetails {
  title: string;
  tagline: string;
  description: string;
  intro: string;
  writingTips: string[];
  wishesTemplates: string[];
}

const CATEGORY_MAP: Record<string, CategoryDetails> = {
  birthday: {
    title: "Birthday Greeting Cards",
    tagline: "Celebrate another beautiful trip around the sun",
    description: "Design and send a personalized digital birthday card with interactive folding cover physics, customized chimes, and delightful stamps.",
    intro: "A birthday is the perfect time to celebrate the beautiful presence of your loved ones. Elevate your standard text messages into a beautiful sensory greeting.",
    writingTips: [
      "Recall a warm personal memory from the past year.",
      "Compliment their strength, laughter, or kindness.",
      "Share a hopeful wish or dream for their upcoming year."
    ],
    wishesTemplates: [
      "Happy Birthday to someone who makes my world brighter and warmer just by being in it! Have a spectacular day.",
      "Another beautiful trip around the sun! I'm so incredibly grateful to walk through life's adventures by your side.",
      "May this upcoming year shower you with endless laughter, quiet moments of peace, and the courage to chase every single dream."
    ]
  },
  wedding: {
    title: "Wedding Congratulations Cards",
    tagline: "Honoring a lifetime of love and companionship",
    description: "Celebrate the happy couple with custom wedding cards. Personalize wedding notes, elegant backgrounds, and romantic music paths.",
    intro: "Two lives, joining into one harmonious path. A custom digital greeting is the perfect way to send love directly to their reception.",
    writingTips: [
      "Celebrate the beauty of their unique partnership.",
      "Wish them patience, deep friendship, and endless joy.",
      "Welcome them to the exciting journey of marriage."
    ],
    wishesTemplates: [
      "Wishing you a lifetime of quiet mornings, shared dreams, and a love that grows deeper and stronger with every passing season. Congratulations!",
      "May your marriage be filled with all the ingredients of a beautiful life: friendship, trust, laughter, and lots of cozy cuddles.",
      "So thrilled to watch you celebrate your beautiful love today. Cheers to a spectacular forever!"
    ]
  },
  anniversary: {
    title: "Anniversary Celebration Cards",
    tagline: "Marking milestones of timeless connection",
    description: "Honor precious relationship milestones with elegant digital anniversary cards. Custom layouts with romantic audio backgrounds.",
    intro: "Whether it is your first anniversary or your fiftieth, celebrating persistent devotion is a sacred act. Customize your sentiments perfectly.",
    writingTips: [
      "Acknowledge the growth and resilience of your relationship.",
      "Say thank you for their constant comfort and care.",
      "Reiterate your deep excitement for the future."
    ],
    wishesTemplates: [
      "Happy Anniversary to the one who holds my hand through every storm and celebrates every single quiet joy. I love you more each day.",
      "Another year of beautiful memories, deep laughter, and unwavering partnership. Thank you for being my constant anchor.",
      "Cheers to another spectacular year of loving, learning, growing, and building our dream world together."
    ]
  },
  christmas: {
    title: "Christmas & Holiday Greeting Cards",
    tagline: "Spreading festive warmth, peace, and cheer",
    description: "Send merry wishes with digital holiday cards. Complete with snowy patterns, pine tree stamps, and heartwarming chimes.",
    intro: "The holiday season is a beautiful canvas for reminding distant friends and family that they are held close in your heart and thoughts.",
    writingTips: [
      "Send wishes for warmth, comfort, and deep rest.",
      "Express gratitude for their presence in your life.",
      "Keep the message cozy, festive, and hopeful."
    ],
    wishesTemplates: [
      "May your holiday season be wrapped in warmth, filled with quiet moments of comfort, and sprinkled with festive joy. Merry Christmas!",
      "Sending you all my love, cozy thoughts, and warmest wishes for a peaceful holiday and a spectacular New Year.",
      "Grateful for your warm presence in my life. May your home be filled with deep laughter and peace this Christmas."
    ]
  },
  graduation: {
    title: "Graduation Congratulations Cards",
    tagline: "Celebrating hard work and bright horizons",
    description: "Send inspirational congratulations to new graduates. Add customized visual elements and proud celebratory stamps.",
    intro: "Years of persistent effort culminated in this proud moment. Send an interactive ecard that matches the scale of their exciting achievement.",
    writingTips: [
      "Acknowledge their dedication and countless hours of work.",
      "Express immense pride in their final achievement.",
      "Encourage them to embrace the unknown future with courage."
    ],
    wishesTemplates: [
      "Congratulations on your spectacular achievement! Your hard work has opened a world of beautiful possibilities. So incredibly proud of you!",
      "The future belongs to those who believe in the beauty of their dreams. Go out and make the world a warmer place, Grad!",
      "Bravo! Celebrating your dedication, your persistence, and your exciting launch into a bright new chapter today."
    ]
  },
  getwell: {
    title: "Get Well & Healing Cards",
    tagline: "Sending comforting thoughts and hopes for rest",
    description: "Comfort loved ones with a soft, warm get well card. Add calming green patterns, cozy stickers, and ambient audio tracks.",
    intro: "When a friend or family member is unwell, a gentle, quiet card represents a digital hug, offering comfort without demanding an immediate reply.",
    writingTips: [
      "Focus on wishes for deep, unhurried rest and recovery.",
      "Offer specific, practical help if possible.",
      "Reassure them that they are constantly in your thoughts."
    ],
    wishesTemplates: [
      "Sending you endless warm, gentle thoughts for a peaceful recovery. Please take all the time you need to rest, heal, and recover.",
      "Just a gentle reminder that you are deeply loved, constantly thought of, and supported every single step of your recovery.",
      "May you feel your strength returning quietly day by day. Take good care of yourself, and let rest do its healing magic."
    ]
  },
  thankyou: {
    title: "Thank You & Gratitude Cards",
    tagline: "Expressing heartfelt appreciation for kindness",
    description: "Design custom appreciation cards. Choose delicate background tones, thank-you stamps, and gentle ambient synth loops.",
    intro: "A grateful heart is a beautiful thing. Say 'Thank You' in an elegant, deliberate way that honors the kindness you received.",
    writingTips: [
      "Name the specific act of kindness or support.",
      "Explain how their generosity made a positive difference.",
      "Conclude with another warm note of appreciation."
    ],
    wishesTemplates: [
      "My heart is full of gratitude. Thank you so much for your spectacular kindness and constant support during this time.",
      "Your generosity was a warm ray of sunshine when I needed it most. I cannot thank you enough for being such an amazing friend.",
      "For everything you do, and for the beautiful way you do it — thank you from the bottom of my heart."
    ]
  },
  congratulations: {
    title: "Congratulations eCards",
    tagline: "Celebrating life's big wins, jobs, and promotions",
    description: "Send elegant congratulatory cards online. Complete with celebration stamps, major-key synth, and responsive layouts.",
    intro: "Big promotions, buying a first home, or starting a new venture — milestones deserve a beautiful, celebratory tribute.",
    writingTips: [
      "Express immediate, high-energy excitement.",
      "Highlight their specific talents or effort.",
      "Celebrate the bright chapters ahead of them."
    ],
    wishesTemplates: [
      "Screaming a huge congratulations to you! Nobody deserves this exciting promotion and success more than you do.",
      "What a spectacular milestone! Wishing you endless success and happiness as you embark on this brilliant new chapter.",
      "Hats off to your talent and tireless effort! May this exciting win be the first of many beautiful milestones."
    ]
  },
  apology: {
    title: "Sincere Apology & Support Cards",
    tagline: "Mending bonds with care and humble words",
    description: "Deliver a heartfelt, delicate apology ecard. Designed with quiet solid backdrops and peaceful background music.",
    intro: "Saying sorry can be difficult, but a quiet, clean, ad-free card provides a safe space for sincere words to settle gracefully.",
    writingTips: [
      "Acknowledge the mistake clearly and humbly.",
      "Validate their feelings with genuine empathy.",
      "Express your sincere desire to make things right."
    ],
    wishesTemplates: [
      "I am deeply sorry for letting you down. Your trust is incredibly precious to me, and I want to work on making things right.",
      "Please accept my sincere apologies for my thoughtless words. I deeply value our relationship and hope we can talk soon.",
      "I made a mistake, and I am truly sorry for any hurt I caused. Sending you all my warmth, hope, and respect."
    ]
  },
  goodluck: {
    title: "Good Luck & Best Wishes Cards",
    tagline: "Sending positive vibes for new adventures",
    description: "Wish them success in interviews, exams, or relocations. Elegant designs with supportive, soothing melodies.",
    intro: "An exciting new beginning brings both anticipation and nerves. Calm their mind with a beautiful note of encouragement.",
    writingTips: [
      "Remind them of their natural talent and resilience.",
      "Offer positive, reassuring thoughts.",
      "Wish them success in their upcoming venture."
    ],
    wishesTemplates: [
      "Wishing you the absolute best of luck! You have worked so hard, and I have zero doubt that you are going to shine beautifully.",
      "Sending you positive energy, quiet confidence, and warmest hopes for your interview today. You've got this!",
      "An exciting new adventure awaits! May this leap of faith bring you everything you've been dreaming of. Best of luck!"
    ]
  },
  girlfriend: {
    title: "National Girlfriend's Day E-Cards",
    tagline: "Celebrate National Girlfriend's Day on August 1st with Aesthetic Canva Styles",
    description: "Create and send free National Girlfriend's Day digital e-cards today. Aesthetic Canva-inspired layouts, Studio Ghibli anime sunset art, Y2K retro pop, cottagecore wildflowers, and romantic music.",
    intro: "August 1st is National Girlfriend's Day! Express your gratitude and endless love to your favorite person with custom 3D opening e-cards.",
    writingTips: [
      "Mention a specific moment or favorite memory you cherish together.",
      "Tell her how much warmth, laughter, and joy she brings into your life every day.",
      "Express your excitement for all the beautiful adventures ahead in your journey."
    ],
    wishesTemplates: [
      "Happy National Girlfriend's Day to my absolute favorite human! Living life by your side feels like stepping straight into a magical fairytale. I love you endlessly!",
      "Out of 8 billion people on this planet, my heart will always choose you. Thank you for making every ordinary moment feel extraordinary. Happy Girlfriend's Day!",
      "To the girl who holds my heart and brightens my world — Happy Girlfriend's Day, gorgeous! So grateful for your smile, your warmth, and your love.",
      "Happy Girlfriend's Day to my best friend, soulmate, and constant favorite plot twist. Love you to the moon and back!"
    ]
  },
  "girlfriends-day": {
    title: "National Girlfriend's Day E-Cards",
    tagline: "Celebrate National Girlfriend's Day on August 1st with Aesthetic Canva Styles",
    description: "Create and send free National Girlfriend's Day digital e-cards today. Aesthetic Canva-inspired layouts, Studio Ghibli anime sunset art, Y2K retro pop, cottagecore wildflowers, and romantic music.",
    intro: "August 1st is National Girlfriend's Day! Express your gratitude and endless love to your favorite person with custom 3D opening e-cards.",
    writingTips: [
      "Mention a specific moment or favorite memory you cherish together.",
      "Tell her how much warmth, laughter, and joy she brings into your life every day.",
      "Express your excitement for all the beautiful adventures ahead in your journey."
    ],
    wishesTemplates: [
      "Happy National Girlfriend's Day to my absolute favorite human! Living life by your side feels like stepping straight into a magical fairytale. I love you endlessly!",
      "Out of 8 billion people on this planet, my heart will always choose you. Thank you for making every ordinary moment feel extraordinary. Happy Girlfriend's Day!",
      "To the girl who holds my heart and brightens my world — Happy Girlfriend's Day, gorgeous! So grateful for your smile, your warmth, and your love.",
      "Happy Girlfriend's Day to my best friend, soulmate, and constant favorite plot twist. Love you to the moon and back!"
    ]
  },
  "girlfriend-day": {
    title: "National Girlfriend's Day E-Cards",
    tagline: "Celebrate National Girlfriend's Day on August 1st with Aesthetic Canva Styles",
    description: "Create and send free National Girlfriend's Day digital e-cards today. Aesthetic Canva-inspired layouts, Studio Ghibli anime sunset art, Y2K retro pop, cottagecore wildflowers, and romantic music.",
    intro: "August 1st is National Girlfriend's Day! Express your gratitude and endless love to your favorite person with custom 3D opening e-cards.",
    writingTips: [
      "Mention a specific moment or favorite memory you cherish together.",
      "Tell her how much warmth, laughter, and joy she brings into your life every day.",
      "Express your excitement for all the beautiful adventures ahead in your journey."
    ],
    wishesTemplates: [
      "Happy National Girlfriend's Day to my absolute favorite human! Living life by your side feels like stepping straight into a magical fairytale. I love you endlessly!",
      "Out of 8 billion people on this planet, my heart will always choose you. Thank you for making every ordinary moment feel extraordinary. Happy Girlfriend's Day!",
      "To the girl who holds my heart and brightens my world — Happy Girlfriend's Day, gorgeous! So grateful for your smile, your warmth, and your love.",
      "Happy Girlfriend's Day to my best friend, soulmate, and constant favorite plot twist. Love you to the moon and back!"
    ]
  },
  halloween: {
    title: "Halloween Greeting Cards & Spooky Wishes",
    tagline: "Celebrate autumn, glowing jack-o'-lanterns, and thrilling spooky nights",
    description: "Design and send personalized animated Halloween e-cards with gothic ambient audio, glowing pumpkins, and instant WhatsApp sharing.",
    intro: "Step into the magical realm of All Hallows' Eve! Send spooky greetings, festive trick-or-treat wishes, and harvest blessings to friends, kids, and coworkers.",
    writingTips: [
      "Combine lighthearted spooky humor with affectionate autumn warmth.",
      "Wish them endless sweet candy treats and zero tricks.",
      "Celebrate cozy evenings, glowing pumpkins, and starry harvest nights."
    ],
    wishesTemplates: [
      "Wishing you a fang-tastic, bootiful, and spooktacular Halloween! May friendly phantoms guide unlimited sweet treats to your door tonight!",
      "You've cast an eternal spell on my heart! Happy Halloween to my favorite soulmate and favorite spooky companion!",
      "Creep it real, stay spooky, and eat all the chocolate you can find! Happy All Hallows' Eve!",
      "May your jack-o'-lantern burn bright and the harvest autumn winds bring wonder, laughter, and cozy magic to your home!"
    ]
  },
  mothersday: {
    title: "Mother's Day Cards & Warm Gratitude Wishes",
    tagline: "Honoring the endless love, strength, and tenderness of moms",
    description: "Celebrate Mom with heartfelt digital Mother's Day cards, pastel watercolor blossoms, and gentle acoustic chimes.",
    intro: "A mother's love is a quiet sanctuary. Send an interactive card that honors her sacrifices, her warm laughter, and her unconditional devotion.",
    writingTips: [
      "Thank her for specific ways she supported and guided you.",
      "Remind her to take time for herself to relax and receive care.",
      "Express deep gratitude for the comfort of her home and heart."
    ],
    wishesTemplates: [
      "Happy Mother's Day to the most selfless, loving, and inspiring woman I know! Thank you for being my constant anchor and warmest sanctuary.",
      "Out of all the moms in the world, I hit the absolute jackpot with you. Thank you for your endless hugs, patience, and love!",
      "Wishing the happiest Mother's Day to the heart and soul of our family. May your day be filled with pampering, peace, and deep joy!"
    ]
  },
  baby: {
    title: "New Baby & Baby Shower Congratulations Cards",
    tagline: "Welcoming a precious new life with boundless love and wonder",
    description: "Send warm congratulations to new parents with cute pastel teddy bear and lullaby-themed digital e-cards.",
    intro: "Ten little fingers, ten little toes, and a love that immediately overflows. Celebrate new parents and precious arrivals.",
    writingTips: [
      "Congratulate the parents on their incredible journey into parenthood.",
      "Wish the newborn health, peaceful sleep, and sweet dreams.",
      "Offer quiet support and gentle encouragement for the newborn phase."
    ],
    wishesTemplates: [
      "Welcome to the world, precious little one! Wishing your whole family boundless health, sweet cuddles, and endless joy.",
      "Congratulations on the arrival of your beautiful baby! May this new chapter bring quiet mornings, sweet smiles, and tender love.",
      "So overjoyed for your growing family! Sending warm blessings and gentle love to baby and the wonderful new parents!"
    ]
  },
  sympathy: {
    title: "Sympathy & Thinking of You Comfort Cards",
    tagline: "Holding space with quiet respect, gentle thoughts, and gentle support",
    description: "Send sincere condolence and sympathy cards with serene nature artwork and calming ambient piano melodies.",
    intro: "In times of grief, words cannot erase sorrow, but a respectful, quiet presence reminds loved ones they do not walk through loss alone.",
    writingTips: [
      "Acknowledge the weight of their loss without minimizing it.",
      "Offer quiet presence without demanding any reply or energy.",
      "Share an affectionate quality or memory of their loved one if known."
    ],
    wishesTemplates: [
      "Holding you gently in my heart and thoughts during this difficult time. Wishing you peace, quiet comfort, and gentle healing.",
      "There are no words to ease such deep sorrow, but please know you are surrounded by love and steadfast support.",
      "May gentle memories of your beloved bring warmth to your heart during the quiet days ahead. With deepest sympathy."
    ]
  },
  thanksgiving: {
    title: "Thanksgiving & Autumn Gratitude Cards",
    tagline: "Counting blessings and celebrating the warmth of shared tables",
    description: "Send warm Thanksgiving wishes, harvest blessings, and gratitude notes with cozy autumn hues and ambient music.",
    intro: "As autumn winds rustle golden leaves, Thanksgiving invites us to gather our thoughts around the people who make life rich and meaningful.",
    writingTips: [
      "Name specific moments from the past year that you are grateful for.",
      "Wish them warmth around their dinner table and good health.",
      "Celebrate the gift of family, friendship, and shared memories."
    ],
    wishesTemplates: [
      "Wishing you a harvest of boundless joy, healthy days, and a table surrounded by the laughter of those you hold dearest. Happy Thanksgiving!",
      "Grateful for your warm friendship and the light you bring to my life. Wishing you and your family a peaceful, blessed Thanksgiving!",
      "May your Thanksgiving dinner be delicious, your home be cozy, and your heart be overflowing with gratitude and comfort."
    ]
  }
};

// Aliases for URL variations
CATEGORY_MAP['get-well'] = CATEGORY_MAP.getwell;
CATEGORY_MAP['thank-you'] = CATEGORY_MAP.thankyou;
CATEGORY_MAP['mothers-day'] = CATEGORY_MAP.mothersday;
CATEGORY_MAP['good-luck'] = CATEGORY_MAP.goodluck;
CATEGORY_MAP['new-baby'] = CATEGORY_MAP.baby;

export default function TemplateCategory() {
  const { category } = useParams();
  const navigate = useNavigate();
  const { siteConfig } = useSiteConfig();
  const isHalloweenEnabled = siteConfig?.features?.halloweenWishCardEnabled === true;
  const isDeepawaliEnabled = siteConfig?.features?.deepawaliWishCardEnabled === true;
  const [copiedIndex, setCopiedIndex] = React.useState<number | null>(null);

  // Extract from path if loaded on direct SEO route (e.g. /birthday-cards)
  const pathname = typeof window !== 'undefined' ? window.location.pathname.replace(/^\//, '').replace(/-cards$/, '').toLowerCase() : '';
  const resolvedCategory = (category || pathname).toLowerCase();
  
  const occId = 
    resolvedCategory === 'birthday' ? 'birthday' :
    resolvedCategory === 'wedding' ? 'wedding' :
    resolvedCategory === 'anniversary' ? 'anniversary' :
    resolvedCategory === 'christmas' ? 'christmas' :
    resolvedCategory === 'halloween' ? 'halloween' :
    resolvedCategory === 'thank-you' || resolvedCategory === 'thankyou' ? 'thankyou' :
    resolvedCategory === 'get-well' || resolvedCategory === 'getwell' ? 'getwell' :
    resolvedCategory === 'congratulations' ? 'congratulations' :
    resolvedCategory === 'mothers-day' || resolvedCategory === 'mothersday' ? 'mothersday' :
    resolvedCategory === 'baby' || resolvedCategory === 'new-baby' ? 'baby' :
    resolvedCategory === 'sympathy' ? 'sympathy' :
    resolvedCategory === 'thanksgiving' ? 'thanksgiving' :
    resolvedCategory === 'graduation' ? 'graduation' :
    resolvedCategory === 'apology' ? 'apology' :
    resolvedCategory === 'goodluck' || resolvedCategory === 'good-luck' ? 'goodluck' :
    'birthday';

  // Immediately block public access to disabled festivals
  if (resolvedCategory === 'halloween' && !isHalloweenEnabled) {
    return <Navigate to="/templates" replace />;
  }
  if ((resolvedCategory === 'deepawali' || resolvedCategory === 'diwali') && !isDeepawaliEnabled) {
    return <Navigate to="/templates" replace />;
  }

  const details = CATEGORY_MAP[occId] || CATEGORY_MAP.birthday;
  const occasionData = OCCASIONS_LIST.find(o => o.id === occId) || { id: occId, label: details.title, icon: occId, description: details.description };

  useDocumentMetadata({
    title: `${details.title} | PreciousWishes`,
    description: details.description,
    keywords: `${occId} cards, ${occId} ecards, send ${occId} wishes, online ${occId} greetings, custom e-cards`,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": `${details.title} Creator`,
      "description": details.description,
      "url": window.location.href
    }
  });

  const handleCopyText = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 font-sans select-none animate-fadeIn">
      
      {/* BACK NAVIGATION */}
      <div className="flex justify-start">
        <Link 
          to="/templates"
          className="text-xs font-bold text-stone-500 hover:text-stone-900 inline-flex items-center gap-1.5 transition"
        >
          <ArrowLeft size={13} />
          <span>All Categories</span>
        </Link>
      </div>

      {/* HERO SECTION */}
      <section className="space-y-6 text-center sm:text-left flex flex-col sm:flex-row items-center gap-8 border-b border-stone-200/50 pb-12">
        <div className="h-20 w-20 rounded-3xl bg-amber-50 border border-amber-200/60 flex items-center justify-center shrink-0 shadow-sm">
          <OccasionIcon
            id={occId}
            size={36}
            className="text-amber-700 pointer-events-none select-none"
          />
        </div>
        
        <div className="space-y-3 flex-1">
          <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-700">
            {occasionData.label} Curation
          </p>
          <h1 className="text-3xl sm:text-4xl font-extralight tracking-tight text-stone-950 font-sans">
            {details.title}
          </h1>
          <p className="text-xs text-stone-500 font-light leading-relaxed max-w-2xl">
            {details.intro} {details.description}
          </p>
        </div>
      </section>

      {/* BESPOKE HALLOWEEN THEME WISH CREATOR (MATCHING REFERENCE UI) */}
      {occId === 'halloween' && (
        <section className="space-y-4">
          <HalloweenWishCreator />
        </section>
      )}

      {/* WRITING TIPS SECTION */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-stone-50 border border-stone-200/40 rounded-3xl p-8">
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider font-mono">
            Custom Writing Guide
          </h3>
          <p className="text-xs text-stone-500 font-light leading-relaxed">
            Unsure how to frame your message? Our creative editors suggest following this three-part structural flow for maximum emotional warmth:
          </p>
          <ul className="space-y-3 text-xs text-stone-700">
            {details.writingTips.map((tip, idx) => (
              <li key={idx} className="flex gap-2.5 items-start">
                <span className="text-[11px] font-mono font-bold text-amber-700 bg-amber-50 rounded-md px-1.5 py-0.5 border border-amber-100">
                  0{idx + 1}
                </span>
                <span className="font-light pt-0.5 leading-relaxed">{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-center items-center text-center p-6 bg-white border border-stone-200/50 rounded-2xl gap-4">
          <div className="h-10 w-10 rounded-full bg-stone-900 text-white flex items-center justify-center shadow-inner">
            <Heart size={14} className="text-rose-400 animate-pulse" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-stone-950">Ready to start designing?</h4>
            <p className="text-[10px] text-stone-400 font-light mt-1">Loads with pre-configured preset styles immediately.</p>
          </div>
          <Link
            to={`/create?occasion=${occId}`}
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-stone-950 text-white hover:bg-stone-900 py-3 text-xs font-bold transition active:scale-97"
          >
            <span>Open {occasionData.label} Template</span>
          </Link>
        </div>
      </section>

      {/* MATCHING TEMPLATES SHOWCASE WITH LAZY BLUR-UP LOADING */}
      {(() => {
        const matching = QUICK_BUILD_TEMPLATES.filter(
          (t) => t.occasion === occId || t.keywords.some((kw) => kw.toLowerCase().includes(occId))
        );
        if (matching.length === 0) return null;
        return (
          <section className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-stone-950 uppercase tracking-wider font-mono">
                {occasionData.label} Card Templates
              </h3>
              <p className="text-xs text-stone-500 font-light">
                Launch any pre-designed layout directly into our 3D Card Studio with one click.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {matching.slice(0, 6).map((tpl, idx) => (
                <div
                  key={tpl.id}
                  className="bg-white border border-stone-200/90 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-amber-400 hover:shadow-xl transition group"
                >
                  <div className="space-y-3">
                    <div className="w-full overflow-hidden bg-stone-100 border-b border-stone-100">
                      <CardTemplatePreview
                        title={tpl.title}
                        design={tpl.design}
                        priority={idx < 3}
                        onClick={() => navigate(`/create?template=${tpl.id}`)}
                        className="rounded-none border-0 shadow-none hover:shadow-none"
                      />
                    </div>
                    <div className="px-4 py-2.5 space-y-1">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="font-mono font-bold text-amber-900">
                          No. {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-stone-400 capitalize">{tpl.occasion}</span>
                      </div>
                      <h4 className="text-xs font-serif font-bold text-stone-900 group-hover:text-amber-800 transition line-clamp-1">
                        {tpl.title}
                      </h4>
                    </div>
                  </div>
                  <div className="p-4 pt-2">
                    <button
                      type="button"
                      onClick={() => navigate(`/create?template=${tpl.id}`)}
                      className="w-full py-2 bg-amber-400 hover:bg-amber-300 text-stone-950 rounded-xl text-xs font-bold transition cursor-pointer"
                    >
                      Use This Template
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })()}

      {/* COPIABLE MESSAGE SAMPLES */}
      <section className="space-y-6">
        <div className="space-y-1.5">
          <h3 className="text-sm font-bold text-stone-950 uppercase tracking-wider font-mono">
            Copiable Wishes & Quotes
          </h3>
          <p className="text-xs text-stone-500 font-light">
            Feel free to copy any of these curated statements and paste them directly into your card elements in the designer workspace.
          </p>
        </div>

        <div className="space-y-4">
          {details.wishesTemplates.map((wish, idx) => (
            <div 
              key={idx} 
              className="p-5 border border-stone-150 rounded-2xl bg-white hover:border-stone-350 transition flex items-start justify-between gap-4"
            >
              <div className="space-y-2 flex-1">
                <span className="text-[9px] font-mono font-bold text-stone-400 block uppercase">Draft Template #{idx + 1}</span>
                <p className="text-xs text-stone-750 font-light italic leading-relaxed">
                  "{wish}"
                </p>
              </div>
              
              <button
                onClick={() => handleCopyText(wish, idx)}
                className="rounded-lg border border-stone-200 hover:border-stone-300 p-2 text-stone-500 hover:text-stone-900 transition bg-stone-50/50 cursor-pointer"
                title="Copy wish message"
              >
                {copiedIndex === idx ? (
                  <Check size={13} className="text-emerald-600" />
                ) : (
                  <Copy size={13} />
                )}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER CALL TO ACTION */}
      <section className="text-center pt-8 border-t border-stone-200/50 space-y-4">
        <h3 className="text-base font-bold text-stone-950 font-serif">Want to craft a beautiful custom message card?</h3>
        <p className="text-xs text-stone-500 font-light max-w-md mx-auto leading-relaxed">
          Open our visual, ad-free designer and bring comfort, joy, and wonderful musical chimes to your recipient today.
        </p>
        <div className="pt-2">
          <Link
            to={`/create?occasion=${occId}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-stone-950 text-white hover:bg-stone-900 px-8 py-3.5 text-xs font-bold transition shadow-xs cursor-pointer active:scale-97"
          >
            <span>Launch {occasionData.label} Canvas</span>
          </Link>
        </div>
      </section>

    </div>
  );
}
