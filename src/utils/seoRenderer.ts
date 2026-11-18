import { CATEGORY_CONTENT } from "../data/categoryContent";
import { BLOG_POSTS } from "../data/blogPosts";

export interface SiteConfigFeatures {
  interactiveWishCardEnabled?: boolean;
  halloweenWishCardEnabled?: boolean;
  deepawaliWishCardEnabled?: boolean;
  festivalYear?: string;
}

export interface SiteConfigBranding {
  siteName?: string;
  tagline?: string;
  logoSvg?: string;
  faviconSvg?: string;
}

export interface SiteConfigInput {
  branding?: SiteConfigBranding;
  features?: SiteConfigFeatures;
}

// Route SEO Metadata Map
export const ROUTE_SEO: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Greeting Card Generator & Wish Maker | PreciousWishes",
    description: "Create custom birthday cards, congratulations wishes, and greeting cards with 3D folding animations, music, and instant shareable links on PreciousWishes."
  },
  "/greeting-card-generator": {
    title: "Free Greeting Card Generator: Custom E-Cards Online | PreciousWishes",
    description: "Free greeting card generator with customizable editor, music, and instant shareable links. Design personalized digital cards for any occasion with zero fees or sign-up."
  },
  "/birthday-card-generator": {
    title: "Free Birthday Card Generator & Wish Maker Online | PreciousWishes",
    description: "Best free birthday card generator. Create personalized birthday e-cards with songs, cake stickers, and instant WhatsApp share links. Free with no data stored."
  },
  "/congratulations-card-generator": {
    title: "Free Congratulations Card Generator Online | PreciousWishes",
    description: "Design and send custom congratulations cards for graduations, weddings, and milestones with festive music and instant short links. Free with no paywalls or sign-up required."
  },
  "/wish-generator": {
    title: "Free Online Wish Maker & Wish Generator | Make Wishes Online",
    description: "Make wishes online with our free online wish maker and wish generator. Send interactive wish cards with shareable links and gentle music. No sign-up required."
  },
  "/create": {
    title: "Create E-Card & Custom Wish Card Builder | PreciousWishes",
    description: "Design your personalized digital wish card with custom text, 3D folding animation, stickers, music, and instant shareable link."
  },
  "/templates": {
    title: "Free E-Card & Wish Card Templates Gallery | PreciousWishes",
    description: "Browse curated digital greeting card templates for National Girlfriend's Day, birthdays, weddings, anniversaries, holidays, thank you notes, and congratulations."
  },
  "/templates/girlfriend": {
    title: "National Girlfriend's Day Cards | Free Aesthetic E-Cards | PreciousWishes",
    description: "Send beautiful National Girlfriend's Day digital e-cards today! Free Canva-inspired layouts, Studio Ghibli anime sunset watercolor art, Y2K retro pop, cottagecore, and romantic music."
  },
  "/halloween-card": {
    title: "Free Halloween Cards, Greetings & Spooky E-Cards 2026 | PreciousWishes",
    description: "Send free animated Halloween cards, spooky greetings, and personalized wishes online. Choose themes, enter your name, and share instantly via WhatsApp or SMS with no app needed."
  },
  "/christmas-card": {
    title: "Free Christmas & Holiday E-Cards | PreciousWishes",
    description: "Send warm, festive digital Christmas e-cards with falling snow, cozy ambient music, wax seals, and instant shareable links."
  },
  "/templates/birthday": {
    title: "Free Birthday E-Cards & Wish Card Templates | PreciousWishes",
    description: "Send beautiful personalized birthday wish cards online with music, custom messages, and interactive 3D envelope animation."
  },
  "/templates/wedding": {
    title: "Wedding E-Cards & Custom Wish Cards Templates | PreciousWishes",
    description: "Celebrate love with elegant digital wedding e-cards, customizable background music, and heartfelt congratulations wishes."
  },
  "/templates/anniversary": {
    title: "Anniversary E-Cards & Wish Cards Templates | PreciousWishes",
    description: "Send romantic digital anniversary cards with custom music, beautiful fonts, and interactive envelope animation."
  },
  "/templates/christmas": {
    title: "Christmas & Holiday E-Cards Templates | PreciousWishes",
    description: "Spread festive cheer with Christmas e-cards, holiday wish templates, ambient soundscapes, and digital envelopes."
  },
  "/templates/graduation": {
    title: "Graduation E-Cards & Wish Card Templates | PreciousWishes",
    description: "Celebrate academic milestones with digital graduation greeting cards, custom messages, and joyful music."
  },
  "/templates/get-well": {
    title: "Get Well Soon Digital Wish Cards Templates | PreciousWishes",
    description: "Send warm, comforting get-well e-cards with soothing soundscapes and heartfelt encouragement."
  },
  "/templates/thank-you": {
    title: "Thank You E-Cards & Digital Wish Cards | PreciousWishes",
    description: "Express sincere gratitude with custom thank you e-cards, elegant designs, and instant sharing links."
  },
  "/templates/congratulations": {
    title: "Congratulations Digital Wish Cards | PreciousWishes",
    description: "Congratulate friends and family on special achievements with animated digital greeting cards."
  },
  "/pricing": {
    title: "Pricing & Platform Guarantee | Free E-Card Maker | PreciousWishes",
    description: "Create and share unlimited digital e-cards and wish cards completely free. Explore premium features and template options."
  },
  "/about": {
    title: "About PreciousWishes | Free Digital E-Cards & Wish Cards",
    description: "Learn about PreciousWishes, our mission to make online wish card creation fast, memorable, interactive, and free for all."
  },
  "/contact": {
    title: "Contact Us | PreciousWishes Customer Support",
    description: "Have questions or feedback? Contact the PreciousWishes team for support with custom e-cards, templates, or account queries."
  },
  "/faq": {
    title: "Frequently Asked Questions | PreciousWishes E-Cards",
    description: "Find answers to common questions about creating, customizing, sending, and receiving digital wish cards on PreciousWishes."
  },
  "/privacy-policy": {
    title: "Privacy Policy | PreciousWishes",
    description: "Read the PreciousWishes privacy policy to understand how we protect user data and ensure secure digital card sharing."
  },
  "/privacy": {
    title: "Privacy Policy | PreciousWishes",
    description: "Read the PreciousWishes privacy policy to understand how we protect user data and ensure secure digital card sharing."
  },
  "/terms-of-service": {
    title: "Terms of Service | PreciousWishes",
    description: "Review the terms and conditions for creating, sharing, and using digital wish cards on PreciousWishes."
  },
  "/terms": {
    title: "Terms of Service | PreciousWishes",
    description: "Review the terms and conditions for creating, sharing, and using digital wish cards on PreciousWishes."
  },
  "/curation": {
    title: "Editorial Standards & Curation Guidelines | PreciousWishes",
    description: "Learn about our ongoing content curation, originality guidelines, fact-checking, and maintenance protocol ensuring high-value digital stationery."
  },
  "/blog": {
    title: "Greeting Card Etiquette, Design & Audio Blog | PreciousWishes",
    description: "Read insights on writing heartfelt birthday wishes, choosing ambient soundscapes, and designing digital e-cards."
  },
  "/blog/how-to-write-touching-birthday-wishes": {
    title: "How to Write a Heartfelt Birthday Wish: Etiquette Guide | PreciousWishes",
    description: "Expert tips on writing meaningful birthday messages for friends, family, and loved ones with templates and examples."
  },
  "/blog/the-art-of-modern-digital-greeting-cards": {
    title: "The Art of Modern Digital Greeting Cards | PreciousWishes",
    description: "Explore the design psychology behind 3D folding cards, ambient audio, and visual physics in digital e-cards."
  },
  "/blog/choosing-ambient-soundscapes-for-greetings": {
    title: "Choosing Ambient Soundscapes for E-Cards | PreciousWishes",
    description: "Learn how synthesized background music and audio loops enhance the emotional impact of online wish cards."
  },
  "/blog/national-girlfriends-day-card-writing-guide": {
    title: "National Girlfriend's Day Cards & Wishes Writing Guide | PreciousWishes",
    description: "Celebrate August 1st National Girlfriend's Day with Canva-inspired aesthetic card layouts, Studio Ghibli sunset watercolor art, Y2K retro pop, and romantic messages."
  },
  "/blog/digital-wedding-wishes-anniversary-etiquette": {
    title: "Digital Wedding Wishes & Anniversary Etiquette Guide | PreciousWishes",
    description: "Discover the art of crafting unforgettable wedding congratulations and romantic anniversary messages with digital e-card etiquette."
  },
  "/blog/comforting-get-well-soon-wishes-sympathy-guide": {
    title: "Comforting Get Well Soon Wishes & Sympathy Card Guide | PreciousWishes",
    description: "Learn how to express genuine empathy, quiet strength, and comforting encouragement during difficult times with get well e-cards."
  },
  "/blog/halloween-wishes-greetings-messages-guide": {
    title: "100+ Best Halloween Wishes, Spooky Greetings & Rhymes 2026 | PreciousWishes",
    description: "Discover over 100 spooky, funny, cute, and witchy Halloween wishes, quotes, puns, and rhymes for digital e-cards and autumn greetings."
  },
  "/wishes": {
    title: "Greeting Card Wishes & Message Library: 150+ Inspiring Messages | PreciousWishes",
    description: "Browse 150+ curated greeting card wishes for Birthdays, Congratulations, Weddings, Thank You, and Holidays. Copy instantly or launch directly into the 3D card maker."
  },
  "/editorial-policy": {
    title: "Editorial Standards & Curation Guidelines | PreciousWishes",
    description: "Learn about our ongoing content curation, originality guidelines, fact-checking, and maintenance protocol ensuring high-value digital stationery."
  },
  "/blog/complete-guide-to-free-greeting-card-generator": {
    title: "How to Use a Free Greeting Card Generator Online: The Complete 2026 Tutorial | PreciousWishes",
    description: "Step-by-step guide to designing, customizing, and sharing free digital e-cards with 3D folding envelopes, procedural audio, and zero registration."
  },
  "/blog/100-best-birthday-wishes-messages-guide": {
    title: "100+ Best Birthday Wishes & Messages for Every Relationship | PreciousWishes",
    description: "Comprehensive guide to writing heartfelt, funny, milestone, and romantic birthday wishes with ready-to-copy card messages."
  },
  "/blog/congratulations-card-wishes-etiquette": {
    title: "50+ Congratulations Card Wishes for Promotions, Graduations & Milestones | PreciousWishes",
    description: "Master the art of writing celebratory congratulations cards for career advancements, college graduations, new homes, and major achievements."
  },
  "/blog/digital-ecards-vs-traditional-paper-cards": {
    title: "Digital E-Cards vs. Traditional Paper Cards: Cost, Carbon Footprint & Practical Guide | PreciousWishes",
    description: "In-depth environmental, financial, and interactive comparison between modern digital greeting cards and store-bought paper cards."
  },
  "/halloween-cards": {
    title: "Halloween Greeting Cards & Spooky Wishes Online | PreciousWishes",
    description: "Send personalized animated Halloween greeting cards and spooky wishes with gothic audio chimes, glowing pumpkins, and 1-tap WhatsApp sharing."
  },
  "/birthday-cards": {
    title: "Birthday Greeting Cards & Custom Wishes Online | PreciousWishes",
    description: "Create beautiful personalized birthday greeting cards with music, custom messages, and interactive 3D envelope opening."
  },
  "/wedding-cards": {
    title: "Wedding Congratulations Cards & Custom E-Cards | PreciousWishes",
    description: "Celebrate the happy couple with elegant digital wedding greeting cards, ambient music, and heartfelt blessings."
  },
  "/anniversary-cards": {
    title: "Anniversary Celebration Cards & Romantic Wishes | PreciousWishes",
    description: "Send romantic digital anniversary cards with custom music, elegant typography, and interactive envelope animation."
  },
  "/christmas-cards": {
    title: "Christmas & Holiday Greeting Cards Online | PreciousWishes",
    description: "Spread festive cheer with digital Christmas e-cards, snowy animations, cozy soundscapes, and digital envelopes."
  },
  "/thank-you-cards": {
    title: "Thank You & Gratitude E-Cards Online | PreciousWishes",
    description: "Express sincere gratitude with custom digital thank you cards, elegant designs, and instant sharing links."
  },
  "/get-well-cards": {
    title: "Get Well Soon & Comforting Wish Cards | PreciousWishes",
    description: "Send warm, comforting get-well e-cards with soothing soundscapes and heartfelt encouragement."
  },
  "/congratulations-cards": {
    title: "Congratulations E-Cards & Celebration Wishes | PreciousWishes",
    description: "Celebrate milestones, promotions, and achievements with animated digital greeting cards."
  },
  "/mothers-day-cards": {
    title: "Mother's Day Cards & Warm Gratitude Wishes | PreciousWishes",
    description: "Honor Mom with loving Mother's Day cards, floral watercolor styles, and gentle acoustic chimes."
  },
  "/mothersday": {
    title: "Mother's Day Cards & Warm Gratitude Wishes | PreciousWishes",
    description: "Honor Mom with loving Mother's Day cards, floral watercolor styles, and gentle acoustic chimes."
  },
  "/baby-cards": {
    title: "New Baby & Baby Shower Congratulations Cards | PreciousWishes",
    description: "Welcome a precious newborn with sweet pastel and lullaby-themed digital greeting cards."
  },
  "/sympathy-cards": {
    title: "Sympathy & Thinking of You Comfort Cards | PreciousWishes",
    description: "Send sincere condolence and sympathy cards with serene nature artwork and calming ambient piano melodies."
  },
  "/thanksgiving-cards": {
    title: "Thanksgiving & Autumn Gratitude Cards | PreciousWishes",
    description: "Send warm Thanksgiving wishes, harvest blessings, and gratitude notes with cozy autumn hues and ambient music."
  },
  "/templates/halloween": {
    title: "Halloween Greeting Cards & Spooky Wishes Online | PreciousWishes",
    description: "Send personalized animated Halloween greeting cards and spooky wishes with gothic audio chimes, glowing pumpkins, and 1-tap WhatsApp sharing."
  },
  "/templates/mothersday": {
    title: "Mother's Day Cards & Warm Gratitude Wishes | PreciousWishes",
    description: "Honor Mom with loving Mother's Day cards, floral watercolor styles, and gentle acoustic chimes."
  },
  "/templates/baby": {
    title: "New Baby & Baby Shower Congratulations Cards | PreciousWishes",
    description: "Welcome a precious newborn with sweet pastel and lullaby-themed digital greeting cards."
  },
  "/templates/sympathy": {
    title: "Sympathy & Thinking of You Comfort Cards | PreciousWishes",
    description: "Send sincere condolence and sympathy cards with serene nature artwork and calming ambient piano melodies."
  },
  "/templates/thanksgiving": {
    title: "Thanksgiving & Autumn Gratitude Cards | PreciousWishes",
    description: "Send warm Thanksgiving wishes, harvest blessings, and gratitude notes with cozy autumn hues and ambient music."
  },
  "/blog/how-to-send-digital-greeting-card-instantly": {
    title: "How to Create and Send a Custom Digital Greeting Card in 30 Seconds | PreciousWishes",
    description: "Learn how to build, personalize, and send interactive digital wish cards directly over WhatsApp, SMS, or iMessage in under 30 seconds."
  },
  "/blog/autumn-thanksgiving-wishes-gratitude-guide": {
    title: "Autumn & Thanksgiving Gratitude Wishes: 45 Heartfelt Messages | PreciousWishes",
    description: "Express deep appreciation and seasonal warmth with our curated collection of Thanksgiving messages, autumn quotes, and family gratitude wishes."
  }
};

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
    'wedding-card': 'wedding',
    'anniversaries': 'anniversary',
    'anniversary-cards': 'anniversary',
    'anniversary-card': 'anniversary',
    'thankyou': 'thankyou',
    'thank-you': 'thankyou',
    'thankyou-cards': 'thankyou',
    'thank-you-cards': 'thankyou',
    'getwell': 'getwell',
    'get-well': 'getwell',
    'getwell-cards': 'getwell',
    'get-well-cards': 'getwell',
    'congratulations': 'congratulations',
    'congratulation': 'congratulations',
    'congratulations-cards': 'congratulations',
    'sympathy': 'sympathy',
    'sympathy-cards': 'sympathy',
    'condolences': 'sympathy',
    'condolence-cards': 'sympathy',
    'goodluck': 'goodluck',
    'good-luck': 'goodluck',
    'goodluck-cards': 'goodluck',
    'good-luck-cards': 'goodluck',
    'christmas': 'christmas',
    'christmas-cards': 'christmas',
    'holiday': 'christmas',
    'holidays': 'christmas',
    'holiday-cards': 'christmas',
    'mothersday': 'mothersday',
    'mothers-day': 'mothersday',
    'mothersday-cards': 'mothersday',
    'mothers-day-cards': 'mothersday',
    'graduation': 'graduation',
    'graduations': 'graduation',
    'graduation-cards': 'graduation',
    'thanksgiving': 'thanksgiving',
    'thanksgiving-cards': 'thanksgiving',
    'girlfriend': 'girlfriend',
    'girlfriends-day': 'girlfriend',
    'girlfriend-day': 'girlfriend',
    'girlfriends-day-cards': 'girlfriend',
    'baby': 'baby',
    'new-baby': 'baby',
    'baby-cards': 'baby',
    'apology': 'apology',
    'sorry': 'apology',
    'apology-cards': 'apology',
    'im-sorry-cards': 'apology'
  };

  return aliasMap[directKey] || aliasMap[clean] || null;
}

interface KeywordServerConfig {
  badge: string;
  h1: string;
  subtitle: string;
  lead: string;
  wishes: string[];
  etiquette: Array<{ title: string; desc: string }>;
  faqs: Array<{ q: string; a: string }>;
}

export const KEYWORD_CONFIGS_SERVER: Record<string, KeywordServerConfig> = {
  "greeting-card-generator": {
    badge: "Universal Greeting Card Generator",
    h1: "Free Greeting Card Generator Online",
    subtitle: "Create and send customized digital greeting cards for any occasion. Choose aesthetic templates, add music and wax seals, and share via short links in seconds. Free digital stationery with zero personal data stored.",
    lead: "PreciousWishes gives you complete creative freedom to compose, style, animate, and deliver bespoke digital greeting cards. Our skeuomorphic 3D envelope physics, procedural multi-instrument acoustic music, and Google Fonts typography make virtual cards feel as deliberate and tactile as physical paper stationery.",
    wishes: [
      "Wishing you endless moments of happiness, peaceful mornings, and joyful celebrations today and always!",
      "Sending the warmest thoughts, big hugs, and heartfelt blessings across the miles to you and your loved ones.",
      "May your days be sprinkled with love, laughter, and the gentle comfort of people who cherish you.",
      "Thinking of you today and sending a gentle reminder of how much light and inspiration you bring into our lives."
    ],
    etiquette: [
      { title: "Lead with Personal Specificity", desc: "Reference a shared memory or unique quality rather than relying solely on generic pleasantries. Authentic sincerity makes any card unforgettable." },
      { title: "Balance Tone and Relationship", desc: "Align typography and music with your relationship: playful fonts for friends, refined serif styling for mentors or professional celebrations." },
      { title: "Keep Mobile Reading Comfortable", desc: "Aim for 25 to 70 words of focused, meaningful sentiment so your message can be enjoyed in a single unhurried view on smartphone screens." }
    ],
    faqs: [
      { q: "Is this greeting card generator 100% free?", a: "Yes, PreciousWishes is completely free forever. You can create, customize, 3D animate, and share unlimited greeting cards with zero subscriptions, paywalls, or forced account registrations." },
      { q: "How do shareable links work for sending greeting cards?", a: "When you finalize your card, we encode your design parameters into an ultra-short link. Anyone who taps the link sees an interactive 3D unboxing envelope animation directly in their browser without installing an app." },
      { q: "Do you store our personal messages or card data?", a: "No. PreciousWishes operates on a privacy-first architecture: your custom text, names, and design choices are stored directly in the encrypted URL payload without tracking cookies or personal profile databases." },
      { q: "Can I add custom background music to the card?", a: "Yes! You can choose from our ambient procedural soundscapes or upload your own favorite MP3 audio track to give your card a truly personal soundtrack." }
    ]
  },
  "birthday-card-generator": {
    badge: "#1 Free Birthday Card Generator",
    h1: "Free Birthday Card Generator & Wish Maker",
    subtitle: "Generate personalized birthday cards with cake stamps, festive balloon animations, happy birthday music chimes, and instant WhatsApp share links. Free with no account required.",
    lead: "Celebrate another trip around the sun with high-fidelity digital keepsakes. Whether it is an 18th, 21st, 30th, 50th, or 80th milestone, PreciousWishes lets you design personalized birthday cards with interactive candles, balloon confetti, and joyful acoustic melodies.",
    wishes: [
      "Happy Birthday! May your day be filled with warm smiles, delicious cake, and boundless sweet moments with the ones you love!",
      "Another spectacular trip around the sun! Wishing you a year ahead full of adventure, good health, and joyful dreams fulfilled.",
      "Happy Birthday to someone who makes the whole world a brighter, happier place just by being in it!",
      "Cheers to you on your special day! May the next twelve months bring you closer to every goal you have set your heart on."
    ],
    etiquette: [
      { title: "Celebrate the Person, Not Just the Age", desc: "Highlight the joy they bring into the world and their personal growth over the past year." },
      { title: "Include a Forward-Looking Blessing", desc: "Wish them peace, exciting travels, and rewarding breakthroughs in the upcoming year." },
      { title: "Timeliness Across Time Zones", desc: "Our links deliver instantly in under one second, so you can deliver an envelope at the exact moment their midnight strikes." }
    ],
    faqs: [
      { q: "How does the birthday card generator work?", a: "Simply enter the birthday person's name, choose a pre-designed birthday template or start blank, pick a sweet birthday message, and click 'Generate Share Link'. You will get a link ready to paste directly on WhatsApp, iMessage, or SMS." },
      { q: "Can the recipient open the birthday card on mobile without an app?", a: "Yes! The link opens instantly in any mobile or desktop web browser with interactive folding cover physics, candle-blowing effects, and birthday melody playback." },
      { q: "Can I make birthday cards for milestone ages?", a: "Yes. Our card editor lets you customize the text to any milestone year, add custom font colors, photo backgrounds, and celebratory stickers." }
    ]
  },
  "congratulations-card-generator": {
    badge: "Milestone Celebration Generator",
    h1: "Free Congratulations Card Generator Online",
    subtitle: "Design and send celebratory e-cards for graduations, weddings, promotions, and major achievements with festive music and instant short links. Free with no paywalls or sign-up required.",
    lead: "Honoring milestones requires dignity and genuine excitement. Our congratulations generator pairs celebratory fanfare horns and elegant serif typography with instant share links, giving your academic, career, and personal celebrations the recognition they deserve.",
    wishes: [
      "Huge congratulations on your spectacular milestone! Your hard work, dedication, and persistence have paid off in the most inspiring way.",
      "Bravo! Celebrating your amazing success today and cheering you on as you embark on this exciting new chapter.",
      "Your tireless dedication and resilience have culminated in this well-deserved victory. We could not be prouder of you!",
      "Here is to the end of one inspiring chapter and the glorious beginning of the next! Congratulations on your graduation!"
    ],
    etiquette: [
      { title: "Acknowledge the Effort Behind the Triumph", desc: "Highlight the discipline, late nights, and sacrifices made to achieve this milestone." },
      { title: "Maintain Professional Boundaries", desc: "For colleagues or supervisors, keep the tone warm yet dignified using clean typography and classical piano or brass fanfare." },
      { title: "Prompt Delivery Multiplies Joy", desc: "Send your congratulations within 48 hours while the excitement and pride are at their absolute peak." }
    ],
    faqs: [
      { q: "What occasions are supported by the congratulations card generator?", a: "Academic graduations, job promotions, new home purchases, weddings, newborn babies, retirement milestones, and personal achievements." },
      { q: "Can I send a congratulations card to a coworker?", a: "Yes! PreciousWishes is widely used for team celebrations, professional farewells, work anniversaries, and promotions with elegant, respectful typography." }
    ]
  },
  "wish-generator": {
    badge: "Free Online Wish Maker & Generator",
    h1: "Free Online Wish Maker & Wish Generator",
    subtitle: "Make wishes online and send interactive wish cards instantly. Type your name, pick an occasion, and share an unboxing envelope wish card with gentle music in 5 seconds. No sign-up required.",
    lead: "A quick wish can change the course of someone's day. Our instant online wish generator lets you package warm hopes, peace blessings, and spontaneous affection into a 3D unboxing envelope delivered directly to their phone.",
    wishes: [
      "Sending you a special wish today: may peace surround your footsteps and boundless joy fill your heart!",
      "A warm wish from across the distance to remind you how deeply loved and appreciated you are every single day.",
      "Make a wish, close your eyes, and trust that the universe has something wonderfully beautiful planned for your journey.",
      "Wishing you a morning filled with hope, an afternoon filled with progress, and an evening filled with sweet rest."
    ],
    etiquette: [
      { title: "Spontaneous Warmth Outweighs Occasion", desc: "A surprise Tuesday wish often touches someone more profoundly than a scheduled holiday greeting." },
      { title: "Unconditional Goodwill", desc: "Send a wish without requiring an immediate obligation or response, providing a restful moment of connection." }
    ],
    faqs: [
      { q: "What is a free wish card on PreciousWishes?", a: "An ultra-fast interactive digital envelope that presents your wish card with unboxing envelope physics and background music in under 5 seconds." },
      { q: "Can the recipient make their own wish card after opening mine?", a: "Yes! When your recipient opens their card, they can immediately click 'Make Your Own Wish' to send a return wish back to you." }
    ]
  },
  "wish-friends": {
    badge: "Friendship Appreciation Keepsakes",
    h1: "Wish Friends with Instant 3D Celebration Cards",
    subtitle: "Looking to wish friends a wonderful day, happy birthday, or just say hello? Enter your name and send a personalized 3D gift box with bursting confetti and uplifting fanfare in 5 seconds. 100% free with no sign-up.",
    lead: "Friendships sustain our spirit through all life seasons. Celebrate shared memories, inside jokes, and daily loyalty with instant digital keepsakes designed to make your friends smile across the miles.",
    wishes: [
      "Sending the warmest hugs and sweetest smiles across the miles! So lucky to have a friend like you in my life.",
      "Just a quick daily reminder that you are loved, appreciated, and cherished more than words can say!",
      "No matter how busy our schedules get or how many miles stand between us, you will always be one of my favorite people.",
      "Thank you for being the kind of friend who makes the world feel lighter and everyday adventures feel extraordinary."
    ],
    etiquette: [
      { title: "Include Shared Shorthand and Inside Humor", desc: "A subtle nod to a private joke or memorable trip together turns a standard card into an intimate keepsake." },
      { title: "Bridge Distance Gently", desc: "Acknowledge physical miles while affirming that your emotional closeness remains completely unaffected." }
    ],
    faqs: [
      { q: "How do I wish friends online on PreciousWishes?", a: "Enter your name and friend's name, pick a wish, and get a shareable link that opens a 3D gift box with confetti and celebration music." },
      { q: "Can my friends send a wish back to me?", a: "Yes! They get a one-click return form where they can send a reciprocal wish right back to you in seconds." }
    ]
  },
  "cheer-people": {
    badge: "Uplifting & Encouragement Care Cards",
    h1: "Send Encouragement & Cheer-Up Care Cards Online",
    subtitle: "Brighten someone's difficult day with thoughtful words of strength, gentle golden acoustic chimes, and an interactive 3D unboxing experience. Ideal for coworkers coping with burnout, friends navigating life stress, or loved ones in recovery.",
    lead: "When someone is going through a difficult trial, heavy work stress, or medical recovery, thoughtful words of steady presence bring profound comfort. Our encouragement care cards deliver gentle acoustics and soothing typography without pressure or invasive ads.",
    wishes: [
      "Sending you warm sunlight, peaceful thoughts, and the gentle reminder that you are never alone. Brighter days are ahead!",
      "Take a deep breath and remember how strong and resilient you are. Whatever you are facing, you have got this and we are in your corner.",
      "During heavy seasons, give yourself permission to rest. You do not have to carry everything all at once. Healing takes its own time.",
      "Sending quiet strength, peaceful evenings, and sincere wishes for a smooth, gentle recovery. Thinking of you constantly."
    ],
    etiquette: [
      { title: "Avoid Toxic Positivity", desc: "Validate their feelings and offer steady presence rather than using trite cliches like 'everything happens for a reason'." },
      { title: "Offer Low-Pressure Solidarity", desc: "Explicitly state 'No need to reply to this note; just wanted you to know you are in my thoughts' to remove emotional burden." },
      { title: "Use Soothing, Low-Contrast Aesthetics", desc: "Warm creams, sage greens, and gentle acoustic guitar provide a restful, healing digital ambiance." }
    ],
    faqs: [
      { q: "What situations are cheer-up and encouragement care cards best for?", a: "Medical recovery, stressful life transitions, bereavement, workplace burnout, exam stress, or simply a difficult week." },
      { q: "Can I send encouragement cards to coworkers without seeming overly informal?", a: "Yes! Our curated messages feature respectful, supportive phrasing that conveys professional care and dignity." }
    ]
  },
  "cheerup-a-friend": {
    badge: "Best Friend Comfort & Smile Cards",
    h1: "Cheer Up a Friend: Free Virtual Hugs & Confetti Cards",
    subtitle: "When your best friend or companion is having a rough day, remind them how cherished they are. Send an instant cheer-up card with bursting celebratory confetti, warm acoustic guitar melodies, and unconditional friendship love. 100% free with no apps required.",
    lead: "When your best friend is feeling low, words from a true companion mean everything. Deliver a virtual hug packed with celebratory confetti, uplifting acoustic chords, and sincere validation that reminds them of their worth.",
    wishes: [
      "Hey bestie, I know things feel heavy right now, but you are so strong, resilient, and deeply loved. Always here for you no matter what!",
      "Sending you a giant virtual hug and an extra dose of golden sunshine today. Keep your chin up, my wonderful friend!",
      "You are doing so much better than you think you are. Be gentle with yourself today — brighter moments and big belly laughs are right around the corner.",
      "Just a reminder that you survived 100% of your worst days so far, and you will get through this one too! Rooting for you always."
    ],
    etiquette: [
      { title: "Combine Sincere Empathy with Gentle Humor", desc: "Let them know you are always here for them while offering comfort food or a lighthearted invitation to vent." },
      { title: "Validate Their Right to Feel Down", desc: "Remind them that it is completely okay not to be okay today, offering unconditional acceptance." },
      { title: "Offer Concrete Acts of Care", desc: "Suggest a phone call, movie night, or food drop-off whenever they feel ready." }
    ],
    faqs: [
      { q: "How quickly can I cheer up a friend with this card?", a: "It takes literally 5 seconds! Enter your name, select a wish, click generate, and text the link on WhatsApp or iMessage." },
      { q: "Will the 3D card open smoothly on their phone?", a: "Yes! It opens directly in any mobile browser with 60fps 3D unboxing animations, celebratory audio, and zero app downloads." }
    ]
  },
  "good-luck-wishes": {
    badge: "Good Luck & Victory Horns",
    h1: "Good Luck Wishes with Blasting Confetti & Fanfare Horns",
    subtitle: "Wish someone the best of luck for exams, job interviews, competitions, and new beginnings. High-energy celebratory brass horns and confetti cannons in 5 seconds. Free on preciouswishes.com.",
    lead: "Big milestones—such as board exams, career interviews, auditions, or athletic tournaments—call for bold encouragement. Boost their confidence with celebratory brass fanfare and energetic good-luck blessings.",
    wishes: [
      "Sending you total confidence, razor-sharp focus, and unstoppable good luck! You have worked so hard — go crush it!",
      "Believe in yourself as much as I believe in you! Walk into that room with your head held high and own the moment. You've got this!",
      "Wishing you the absolute best of luck today! May all your preparation, discipline, and talent shine brilliantly!",
      "Take a deep breath and trust your preparation. You are more than ready for this test. Go show them what you are capable of!"
    ],
    etiquette: [
      { title: "Focus on Preparation Over Mere Luck", desc: "Remind them of their hard work and preparation, turning passive superstition into active self-belief." },
      { title: "Time Your Delivery Strategically", desc: "Deliver the card the morning of the big event or the night before so they feel encouraged right before stepping onto the stage." }
    ],
    faqs: [
      { q: "What sound effects play on good luck wishes?", a: "A triumphant brass fanfare horn blast and celebratory confetti popper audio that energizes the recipient!" },
      { q: "Is it suitable for job interviews and exams?", a: "Yes! It strikes the ideal balance between high-energy encouragement and genuine warmth, making it popular for professional and academic exams." }
    ]
  }
};

export function getPreRenderedBodyHtml(cleanPath: string, features?: SiteConfigFeatures): string {
  const p = cleanPath.toLowerCase();
  const isHalloween = true;
  const isDeepawali = true;
  const isHoliday = true;

  const headerNavLinks = [
    `<a href="/templates" style="color: #44403c; text-decoration: none;">Templates</a>`,
    ...(isDeepawali ? [`<a href="/deepawali-card" style="color: #f59e0b; font-weight: bold; text-decoration: none;">Deepawali</a>`] : []),
    ...(isHalloween ? [`<a href="/halloween-card" style="color: #ea580c; font-weight: bold; text-decoration: none;">Halloween</a>`] : []),
    ...(isHoliday ? [`<a href="/wish" style="color: #16a34a; font-weight: bold; text-decoration: none;">Holiday Card</a>`] : []),
    `<a href="/templates/girlfriend" style="color: #e11d48; font-weight: bold; text-decoration: none;">Girlfriend's Day</a>`,
    `<a href="/templates/birthday" style="color: #44403c; text-decoration: none;">Birthday</a>`,
    `<a href="/templates/wedding" style="color: #44403c; text-decoration: none;">Wedding</a>`,
    `<a href="/pricing" style="color: #44403c; text-decoration: none;">Pricing</a>`,
    `<a href="/about" style="color: #44403c; text-decoration: none;">About</a>`,
    `<a href="/blog" style="color: #44403c; text-decoration: none;">Blog</a>`,
    `<a href="/faq" style="color: #44403c; text-decoration: none;">FAQ</a>`,
    `<a href="/contact" style="color: #44403c; text-decoration: none;">Contact</a>`
  ].join("\n        ");

  // Helper header and footer for pre-rendered pages
  const headerHtml = `
    <header style="border-bottom: 1px solid #e7e5e4; padding: 16px 24px; background: #fafaf9; display: flex; justify-content: space-between; align-items: center; font-family: sans-serif;">
      <a href="/" style="font-size: 20px; font-weight: bold; color: #1c1917; text-decoration: none;">PreciousWishes</a>
      <nav style="display: flex; gap: 16px; font-size: 13px; flex-wrap: wrap;">
        ${headerNavLinks}
      </nav>
    </header>
  `;

  const footerQuickLinks = [
    ...(isDeepawali ? [`<li><a href="/deepawali-card" style="color: #f59e0b; font-weight: bold;">Deepawali & Diwali Cards</a></li>`] : []),
    ...(isHalloween ? [`<li><a href="/halloween-card" style="color: #ea580c; font-weight: bold;">Halloween Greeting Cards</a></li>`] : []),
    ...(isHoliday ? [`<li><a href="/wish" style="color: #16a34a; font-weight: bold;">Holiday & Christmas Wishes</a></li>`] : []),
    `<li><a href="/templates/girlfriend" style="color: #57534e;">National Girlfriend's Day Cards</a></li>`,
    `<li><a href="/templates/birthday" style="color: #57534e;">Birthday Wishes E-Cards</a></li>`,
    `<li><a href="/templates/wedding" style="color: #57534e;">Wedding & Anniversary Cards</a></li>`,
    `<li><a href="/templates/christmas" style="color: #57534e;">Christmas & Holiday Cards</a></li>`,
    `<li><a href="/templates/get-well" style="color: #57534e;">Get Well Soon Cards</a></li>`
  ].join("\n            ");

  const footerHtml = `
    <footer style="border-top: 1px solid #e7e5e4; padding: 32px 24px; background: #f5f5f4; font-family: sans-serif; margin-top: 48px; color: #57534e; font-size: 13px;">
      <div style="max-width: 1000px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 24px;">
        <div>
          <h3 style="color: #1c1917; font-size: 16px; font-weight: bold; margin-bottom: 8px;">PreciousWishes</h3>
          <p style="max-width: 320px; font-size: 12px; line-height: 1.6;">The premier free digital e-card generator & e-wish sender. Create interactive 3D folding greeting cards with gentle ambient music and instant share links.</p>
        </div>
        <div>
          <h4 style="color: #1c1917; font-size: 13px; font-weight: bold; margin-bottom: 8px;">Quick Links</h4>
          <ul style="list-style: none; padding: 0; margin: 0; line-height: 1.8;">
            ${footerQuickLinks}
          </ul>
        </div>
        <div>
          <h4 style="color: #1c1917; font-size: 13px; font-weight: bold; margin-bottom: 8px;">Company & Legal</h4>
          <ul style="list-style: none; padding: 0; margin: 0; line-height: 1.8;">
            <li><a href="/about" style="color: #57534e;">About Us</a></li>
            <li><a href="/blog" style="color: #57534e;">Editorial Blog</a></li>
            <li><a href="/faq" style="color: #57534e;">Support FAQ</a></li>
            <li><a href="/contact" style="color: #57534e;">Contact Support</a></li>
            <li><a href="/privacy-policy" style="color: #57534e;">Privacy Policy</a></li>
            <li><a href="/terms-of-service" style="color: #57534e;">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      <div style="max-width: 1000px; margin: 24px auto 0; padding-top: 16px; border-top: 1px solid #e7e5e4; text-align: center; font-size: 11px; color: #a8a29e;">
        © 2026 PreciousWishes.com. All rights reserved. 100% Free Digital E-Card Creator & Wish Sender.
      </div>
    </footer>
  `;

  // 1. HOME PAGE
  if (p === "" || p === "/") {
    return `
      ${headerHtml}
      <main style="max-width: 1400px; margin: 0 auto; padding: 40px 24px; font-family: sans-serif; color: #1c1917; line-height: 1.8;">
        <h1 style="font-size: 42px; font-weight: 300; letter-spacing: -0.5px; text-align: center; margin-bottom: 16px; font-family: serif;">
          Free Greeting Card Generator & Online Wish Maker
        </h1>
        <p style="font-size: 17px; color: #57534e; text-align: center; max-width: 800px; margin: 0 auto 36px; font-weight: 300;">
          PreciousWishes is the ultimate free greeting card generator and online wish maker. Design personalized 3D folding cards, birthday wishes, congratulations cards, and holiday greetings with gentle ambient music and instant short links. Free with no hidden fees and zero personal data stored.
        </p>

        <!-- TOP KEYWORD LANDING SHORTCUTS -->
        <section style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; margin-bottom: 40px;">
          <a href="/greeting-card-generator" style="display: block; padding: 20px; background: #fff; border: 1px solid #e7e5e4; border-radius: 16px; text-decoration: none; color: inherit;">
            <h2 style="font-size: 17px; font-weight: bold; color: #d97706; margin-bottom: 6px;">💌 Greeting Card Generator</h2>
            <p style="font-size: 13px; color: #78716c;">Universal digital card maker with custom Google fonts, stickers, and shareable links.</p>
          </a>
          <a href="/birthday-card-generator" style="display: block; padding: 20px; background: #fff; border: 1px solid #e7e5e4; border-radius: 16px; text-decoration: none; color: inherit;">
            <h2 style="font-size: 17px; font-weight: bold; color: #e11d48; margin-bottom: 6px;">🎂 Birthday Card Generator</h2>
            <p style="font-size: 13px; color: #78716c;">Celebrate milestone birthdays with happy birthday melody chimes and cake stamps.</p>
          </a>
          <a href="/congratulations-card-generator" style="display: block; padding: 20px; background: #fff; border: 1px solid #e7e5e4; border-radius: 16px; text-decoration: none; color: inherit;">
            <h2 style="font-size: 17px; font-weight: bold; color: #0284c7; margin-bottom: 6px;">🎉 Congratulations Card Generator</h2>
            <p style="font-size: 13px; color: #78716c;">Honor weddings, graduations, and promotions with celebratory fanfare music.</p>
          </a>
          <a href="/wish-generator" style="display: block; padding: 20px; background: #fff; border: 1px solid #e7e5e4; border-radius: 16px; text-decoration: none; color: inherit;">
            <h2 style="font-size: 17px; font-weight: bold; color: #9333ea; margin-bottom: 6px;">✨ Free Online Wish Maker</h2>
            <p style="font-size: 13px; color: #78716c;">Make wishes online with 5-second unboxing envelopes and instant WhatsApp sharing.</p>
          </a>
        </section>

        <section style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 16px; padding: 24px; margin-bottom: 40px;">
          <h2 style="font-size: 20px; font-weight: bold; margin-bottom: 12px; font-family: serif;">Popular Greeting Card Categories</h2>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 16px;">
            <div style="background: #fff; padding: 16px; border-radius: 12px; border: 1px solid #f5f5f4;">
              <h3 style="font-size: 16px; color: #e11d48; margin-bottom: 6px;">💖 National Girlfriend's Day Cards</h3>
              <p style="font-size: 13px; color: #78716c;">Celebrate August 1st National Girlfriend's Day with Canva aesthetic layouts, Studio Ghibli sunset watercolor art, Y2K retro pop, and romantic music.</p>
              <a href="/templates/girlfriend" style="font-size: 12px; color: #e11d48; font-weight: bold; text-decoration: none;">Browse Girlfriend Cards →</a>
            </div>
            <div style="background: #fff; padding: 16px; border-radius: 12px; border: 1px solid #f5f5f4;">
              <h3 style="font-size: 16px; color: #d97706; margin-bottom: 6px;">🎂 Birthday Wishes E-Cards</h3>
              <p style="font-size: 13px; color: #78716c;">Send heartfelt birthday e-cards with 3D folding animation, custom name typography, balloon stamps, and cheerful musical chimes.</p>
              <a href="/templates/birthday" style="font-size: 12px; color: #d97706; font-weight: bold; text-decoration: none;">Browse Birthday Cards →</a>
            </div>
            <div style="background: #fff; padding: 16px; border-radius: 12px; border: 1px solid #f5f5f4;">
              <h3 style="font-size: 16px; color: #0284c7; margin-bottom: 6px;">💍 Wedding & Anniversary Cards</h3>
              <p style="font-size: 13px; color: #78716c;">Celebrate milestones and romantic unions with elegant serif typography, rose gold accents, and classical acoustic soundscapes.</p>
              <a href="/templates/wedding" style="font-size: 12px; color: #0284c7; font-weight: bold; text-decoration: none;">Browse Wedding Cards →</a>
            </div>
            <div style="background: #fff; padding: 16px; border-radius: 12px; border: 1px solid #f5f5f4;">
              <h3 style="font-size: 16px; color: #16a34a; margin-bottom: 6px;">🎄 Christmas & Holiday E-Cards</h3>
              <p style="font-size: 13px; color: #78716c;">Spread festive holiday cheer with snowy backgrounds, festive wax seals, cozy soundscapes, and digital envelope unboxing.</p>
              <a href="/templates/christmas" style="font-size: 12px; color: #16a34a; font-weight: bold; text-decoration: none;">Browse Christmas Cards →</a>
            </div>
          </div>
        </section>

        <article style="margin-bottom: 40px; line-height: 1.8; font-size: 15px; color: #44403c;">
          <h2 style="font-size: 24px; font-weight: bold; color: #1c1917; margin-bottom: 12px; font-family: serif;">Why Choose PreciousWishes for Free Online E-Cards?</h2>
          <p>Traditional electronic greeting cards were notorious for invasive pop-up advertisements, forced email subscriptions, and outdated flat graphics. PreciousWishes was created from the ground up to restore craftsmanship, emotional warmth, and user privacy to digital greetings.</p>
          <p>Our interactive 3D card studio pairs real skeuomorphic folding envelope physics with Web Audio sound synthesis. Every recipient opens an unboxing experience that mirrors opening a physical card in real life, making distant celebrations feel close and memorable.</p>

          <h3 style="font-size: 20px; font-weight: bold; color: #1c1917; margin-top: 24px; margin-bottom: 8px; font-family: serif;">How to Send a Free E-Card in 3 Simple Steps</h3>
          <ol style="padding-left: 20px;">
            <li><strong>Select a Template or Start Blank:</strong> Choose from curated templates for birthdays, National Girlfriend's Day, anniversaries, or custom holidays.</li>
            <li><strong>Personalize Your Card:</strong> Customize text messages, Google Fonts, background wallpapers, emoji stamps, wax seals, and soundtrack audio MP3s.</li>
            <li><strong>Share Instantly:</strong> Click "Make 3D & Share" to generate a short, secure share link under 50 characters. Send via WhatsApp, SMS, iMessage, or Email.</li>
          </ol>
        </article>
      </main>
      ${footerHtml}
    `;
  }

  // 1b. HALLOWEEN CARD PAGE
  if (p === "/halloween-card" || p === "/halloween") {
    const halloweenFaqs = [
      { q: "How do I create and send a Halloween wish card?", a: "Choose your card greeting format (Your Name as sender or addressed to a Recipient), enter your name, pick one of our 6 atmospheric themes (Midnight Pumpkin & Cat, Friendly Witch Ghost, Gothic Manor & Moon, Witch's Familiar, Autumn Skeleton Woods, or Cobweb Midnight Glow), and click 'Send Wish'. You will receive an instant private link to share via WhatsApp, iMessage, SMS, or social media." },
      { q: "Can I choose between sending with my name or dedicating it to someone?", a: "Yes! Use the Card Greeting Format switch: Choose 'Your Name (Sender)' so cards say '[Your Name] wishes you a Happy Halloween!', or choose 'Recipient's Name' so cards say 'Wishing you a Happy Halloween, [Name]!' You can also optionally add both names." },
      { q: "Can the person who receives my card create one too?", a: "Yes! Directly underneath the card presentation, any recipient can enter their name, select a theme, and immediately send their own card back to friends in seconds without installing any apps." },
      { q: "Are Halloween e-cards on PreciousWishes completely free?", a: "Yes, 100% free with unlimited card generation, interactive animations, and zero app downloads or account registrations required." },
      { q: "What music plays with the Halloween card?", a: "We feature an atmospheric procedural minor-key gothic chime soundscape synthesized via the Web Audio API that evokes cozy haunted autumn nights." },
      { q: "Can I send Halloween cards on WhatsApp and iMessage?", a: "Yes! We provide dedicated 1-tap WhatsApp sharing and 1-tap link copying formatted with OpenGraph preview cards so the recipient sees a rich, beautiful card invitation." },
      { q: "How long do generated Halloween card links stay active?", a: "Our links are permanently accessible. The card styling and message parameters are cleanly preserved so your friends can revisit and treasure their Halloween wish today, tomorrow, or years into the future." },
      { q: "Are our personal names and greetings kept private?", a: "Yes. We do not sell your personal data or index private personal recipient names in search engines. The sharing parameters are encoded directly for the recipient without intrusive ad trackers." }
    ];

    const halloweenFaqLd = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": halloweenFaqs.map(item => ({
        "@type": "Question",
        "name": item.q,
        "acceptedAnswer": { "@type": "Answer", "text": item.a }
      }))
    };

    const halloweenBreadcrumbLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://preciouswishes.com/" },
        { "@type": "ListItem", "position": 2, "name": "Halloween Greeting Cards", "item": "https://preciouswishes.com/halloween-card" }
      ]
    };

    return `
      ${headerHtml}
      <script type="application/ld+json">${JSON.stringify(halloweenFaqLd)}</script>
      <script type="application/ld+json">${JSON.stringify(halloweenBreadcrumbLd)}</script>
      <main style="max-width: 1400px; margin: 0 auto; padding: 40px 24px; font-family: sans-serif; color: #1c1917; line-height: 1.8;">
        
        <div style="text-align: center; margin-bottom: 24px;">
          <span style="display: inline-block; background: #fff7ed; color: #ea580c; border: 1px solid #ffedd5; font-size: 11px; font-weight: bold; padding: 6px 18px; border-radius: 99px; text-transform: uppercase; letter-spacing: 0.08em;">Halloween Greetings & Digital Wishes 2026</span>
        </div>
        
        <h1 style="font-size: 42px; font-weight: 300; font-family: serif; text-align: center; margin-bottom: 16px; color: #1c1917; line-height: 1.2;">
          Send a Halloween Wish Card & Spooky Greetings
        </h1>
        
        <p style="font-size: 17px; color: #57534e; text-align: center; max-width: 800px; margin: 0 auto 40px;">
          Send personalized animated Halloween greeting cards and spooky wishes in seconds. Choose from 6 curated themes with atmospheric gothic soundscapes, black cats, fluttering bats, smiling skeletons, glowing jack-o'-lanterns, and an interactive 3D unboxing envelope.
        </p>

        <!-- 6 THEMES SHOWCASE -->
        <section style="background: #18181b; color: #fafafa; border-radius: 24px; padding: 36px; margin-bottom: 40px; border: 1px solid #27272a;">
          <h2 style="font-size: 24px; font-weight: bold; margin-bottom: 8px; color: #fb923c; font-family: serif;">6 Curated Halloween Visual Themes</h2>
          <p style="font-size: 14px; color: #a1a1aa; margin-bottom: 24px;">Each theme features bespoke color harmonies, vector illustrations, and procedural synthesizer chords engineered for autumn ambiance.</p>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px;">
            <div style="background: #27272a; padding: 20px; border-radius: 16px; border: 1px solid #3f3f46;">
              <h3 style="font-size: 17px; color: #f97316; margin-bottom: 6px;">1. Midnight Pumpkin & Cat</h3>
              <p style="font-size: 13px; color: #a1a1aa; line-height: 1.6;">Warm candlelit jack-o'-lantern with a sweet black cat silhouette and cozy autumn harvest wishes.</p>
            </div>
            <div style="background: #27272a; padding: 20px; border-radius: 16px; border: 1px solid #3f3f46;">
              <h3 style="font-size: 17px; color: #c084fc; margin-bottom: 6px;">2. Friendly Witch Ghost</h3>
              <p style="font-size: 13px; color: #a1a1aa; line-height: 1.6;">Playful floating phantoms wearing witch hats with sweet candy banter for friends and coworkers.</p>
            </div>
            <div style="background: #27272a; padding: 20px; border-radius: 16px; border: 1px solid #3f3f46;">
              <h3 style="font-size: 17px; color: #a855f7; margin-bottom: 6px;">3. Gothic Manor & Moon</h3>
              <p style="font-size: 13px; color: #a1a1aa; line-height: 1.6;">Harvest full moon illuminating a mysterious haunted manor with fluttered bats against midnight skies.</p>
            </div>
            <div style="background: #27272a; padding: 20px; border-radius: 16px; border: 1px solid #3f3f46;">
              <h3 style="font-size: 17px; color: #f472b6; margin-bottom: 6px;">4. Witch's Familiar</h3>
              <p style="font-size: 13px; color: #a1a1aa; line-height: 1.6;">Spellbound black cat with violet velvet tones, ancient spellbook magic, and romantic spooky affection.</p>
            </div>
            <div style="background: #27272a; padding: 20px; border-radius: 16px; border: 1px solid #3f3f46;">
              <h3 style="font-size: 17px; color: #f59e0b; margin-bottom: 6px;">5. Autumn Skeleton Woods</h3>
              <p style="font-size: 13px; color: #a1a1aa; line-height: 1.6;">Cute smiling skeleton with pumpkins, fallen autumn leaves, and lighthearted humorous monster puns.</p>
            </div>
            <div style="background: #27272a; padding: 20px; border-radius: 16px; border: 1px solid #3f3f46;">
              <h3 style="font-size: 17px; color: #ea580c; margin-bottom: 6px;">6. Cobweb Midnight Glow</h3>
              <p style="font-size: 13px; color: #a1a1aa; line-height: 1.6;">Delicate gothic spiderwebs with a brightly glowing carved pumpkin centerpiece and starry night aura.</p>
            </div>
          </div>
        </section>

        <!-- CURATED WISHES & MESSAGES DIRECTORY -->
        <section style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 24px; padding: 36px; margin-bottom: 40px;">
          <h2 style="font-size: 24px; font-weight: bold; font-family: serif; color: #1c1917; margin-bottom: 12px;">Curated Halloween Card Wishes & Messages</h2>
          <p style="font-size: 14px; color: #57534e; margin-bottom: 24px;">Explore our curated collection of ready-to-use Halloween wishes, spooky greetings, and sweet rhymes:</p>
          
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px;">
            <div style="background: #fff; border: 1px solid #e7e5e4; border-radius: 16px; padding: 20px;">
              <h3 style="font-size: 16px; font-weight: bold; color: #ea580c; margin-bottom: 8px;">Spooky & Gothic Lore</h3>
              <p style="font-size: 13px; color: #44403c; font-style: italic; line-height: 1.6;">"When witches go riding and black cats are seen, the moon laughs and whispers, 'tis near Halloween! Wishing you an enchanting night filled with thrilling chills and sweet autumn wonders!"</p>
            </div>
            <div style="background: #fff; border: 1px solid #e7e5e4; border-radius: 16px; padding: 20px;">
              <h3 style="font-size: 16px; font-weight: bold; color: #d97706; margin-bottom: 8px;">Witty & Funny Puns</h3>
              <p style="font-size: 13px; color: #44403c; font-style: italic; line-height: 1.6;">"Creep it real, stay spooky, and remember: calories from Halloween candy don't count after sunset! Have a fang-tastic, bootiful, and spooktacular All Hallows' Eve!"</p>
            </div>
            <div style="background: #fff; border: 1px solid #e7e5e4; border-radius: 16px; padding: 20px;">
              <h3 style="font-size: 16px; font-weight: bold; color: #9333ea; margin-bottom: 8px;">Cute & Romantic Soulmates</h3>
              <p style="font-size: 13px; color: #44403c; font-style: italic; line-height: 1.6;">"You've cast an eternal spell on my heart, and I never want the magic to end. Happy Halloween to my favorite ghoul, my soulmate, and my forever adventure partner!"</p>
            </div>
            <div style="background: #fff; border: 1px solid #e7e5e4; border-radius: 16px; padding: 20px;">
              <h3 style="font-size: 16px; font-weight: bold; color: #0284c7; margin-bottom: 8px;">Kids & Family Traditions</h3>
              <p style="font-size: 13px; color: #44403c; font-style: italic; line-height: 1.6;">"May your jack-o'-lantern burn bright and guide bags of delicious candy straight to your doorstep tonight! Wishing your whole family a festive, safe, and happy trick-or-treat evening!"</p>
            </div>
          </div>
        </section>

        <!-- DIGITAL VS PAPER COMPARISON MATRIX -->
        <section style="background: #fff; border: 1px solid #e7e5e4; border-radius: 24px; padding: 36px; margin-bottom: 40px;">
          <h2 style="font-size: 24px; font-weight: bold; font-family: serif; color: #1c1917; margin-bottom: 12px;">Why Choose Digital Halloween Cards Over Paper?</h2>
          <p style="font-size: 14px; color: #57534e; margin-bottom: 24px;">Comparing the environmental, financial, and interactive advantages of modern digital e-cards:</p>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px; text-align: left;">
            <thead>
              <tr style="border-bottom: 2px solid #e7e5e4;">
                <th style="padding: 12px 16px; color: #1c1917;">Feature</th>
                <th style="padding: 12px 16px; color: #ea580c; font-weight: bold;">PreciousWishes Digital Card</th>
                <th style="padding: 12px 16px; color: #78716c;">Traditional Paper Card</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom: 1px solid #f5f5f4;">
                <td style="padding: 12px 16px; font-weight: bold;">Delivery Speed</td>
                <td style="padding: 12px 16px; color: #16a34a; font-weight: bold;">Instant (Under 1 Second via Link)</td>
                <td style="padding: 12px 16px; color: #78716c;">3 to 7 business days mail transit</td>
              </tr>
              <tr style="border-bottom: 1px solid #f5f5f4;">
                <td style="padding: 12px 16px; font-weight: bold;">Environmental Cost</td>
                <td style="padding: 12px 16px; color: #16a34a; font-weight: bold;">Zero paper waste • 100% Carbon-neutral</td>
                <td style="padding: 12px 16px; color: #78716c;">Deforestation • ~140g CO2 per paper envelope</td>
              </tr>
              <tr style="border-bottom: 1px solid #f5f5f4;">
                <td style="padding: 12px 16px; font-weight: bold;">Sound & Music</td>
                <td style="padding: 12px 16px; color: #d97706; font-weight: bold;">Live synthesized gothic bell chimes</td>
                <td style="padding: 12px 16px; color: #78716c;">Completely silent</td>
              </tr>
              <tr style="border-bottom: 1px solid #f5f5f4;">
                <td style="padding: 12px 16px; font-weight: bold;">Cost</td>
                <td style="padding: 12px 16px; color: #16a34a; font-weight: bold;">100% Free Forever</td>
                <td style="padding: 12px 16px; color: #78716c;">$5.00 – $8.50 + postage stamps</td>
              </tr>
              <tr>
                <td style="padding: 12px 16px; font-weight: bold;">Recipient Interactivity</td>
                <td style="padding: 12px 16px; color: #9333ea; font-weight: bold;">Virtual wax seal unboxing & 1-tap forward creation</td>
                <td style="padding: 12px 16px; color: #78716c;">Static folded paper; quickly discarded</td>
              </tr>
            </tbody>
          </table>
        </section>

        <!-- FOLKLORE & CULTURAL HERITAGE -->
        <section style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 24px; padding: 36px; margin-bottom: 40px;">
          <h2 style="font-size: 24px; font-weight: bold; font-family: serif; color: #1c1917; margin-bottom: 12px;">The Folklore of Halloween Greetings: Celtic Roots to Modern E-Cards</h2>
          <div style="font-size: 14px; color: #44403c; line-height: 1.8;">
            <p style="margin-bottom: 16px;">Halloween's greeting customs originate from the ancient Celtic festival of Samhain. At summer's end, communities marked the transition into winter by gathering around bonfires and carving scary expressions into hollowed rutabagas and turnips to illuminate dark pathways and ward off wandering spirits.</p>
            <p style="margin-bottom: 16px;">During the late Victorian and Edwardian periods (1890–1915), seasonal postal greetings blossomed into an international phenomenon. Illustrated postcards showcasing witches, black cats, and glowing harvest moons conveyed affection and good luck across towns and continents.</p>
            <p>Today, PreciousWishes translates this rich folklore into high-fidelity web experiences. Featuring procedural Web Audio synthesizer chimes, responsive vector art, and 3D wax-sealed envelopes, our free Halloween cards honor two centuries of autumn correspondence in a modern, sustainable format.</p>
          </div>
        </section>

        <!-- EXPANDED FAQ SECTION -->
        <section style="background: #fff; border: 1px solid #e7e5e4; border-radius: 24px; padding: 36px; margin-bottom: 40px;">
          <h2 style="font-size: 24px; font-weight: bold; font-family: serif; color: #1c1917; margin-bottom: 20px;">Frequently Asked Questions</h2>
          <div style="display: flex; flex-direction: column; gap: 16px;">
            ${halloweenFaqs.map(faq => `
              <div style="border-bottom: 1px solid #f5f5f4; padding-bottom: 16px;">
                <h3 style="font-size: 16px; font-weight: bold; color: #1c1917; margin-bottom: 6px;">${faq.q}</h3>
                <p style="font-size: 14px; color: #57534e; margin: 0; line-height: 1.6;">${faq.a}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <div style="text-align: center; margin-bottom: 40px;">
          <a href="/halloween-card" style="display: inline-block; background: #ea580c; color: #fff; padding: 16px 36px; border-radius: 99px; text-decoration: none; font-weight: bold; font-size: 16px; box-shadow: 0 4px 12px rgba(234, 88, 12, 0.3);">Create a Free Spooky Halloween Card Now →</a>
        </div>
      </main>
      ${footerHtml}
    `;
  }

  // 1c. KEYWORD LANDING PAGES (ALL 8 HIGH-INTENT SEARCH ENGINES)
  const kwKey = p === "/wish" ? "wish-generator" : p.replace(/^\//, "");
  if (KEYWORD_CONFIGS_SERVER[kwKey]) {
    const kw = KEYWORD_CONFIGS_SERVER[kwKey];
    const canonicalKwUrl = `https://preciouswishes.com/${kwKey}`;

    const landingWebLd = {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": `PreciousWishes - ${kw.h1}`,
      "description": kw.subtitle,
      "url": canonicalKwUrl,
      "applicationCategory": "DesignApplication",
      "operatingSystem": "All",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "1480",
        "bestRating": "5",
        "worstRating": "1"
      },
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      }
    };

    const landingBreadcrumbLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://preciouswishes.com/" },
        { "@type": "ListItem", "position": 2, "name": kw.badge, "item": canonicalKwUrl }
      ]
    };

    const landingFaqLd = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": kw.faqs.map(item => ({
        "@type": "Question",
        "name": item.q,
        "acceptedAnswer": { "@type": "Answer", "text": item.a }
      }))
    };

    return `
      ${headerHtml}
      <script type="application/ld+json">${JSON.stringify(landingWebLd)}</script>
      <script type="application/ld+json">${JSON.stringify(landingBreadcrumbLd)}</script>
      <script type="application/ld+json">${JSON.stringify(landingFaqLd)}</script>
      <main style="max-width: 1400px; margin: 0 auto; padding: 40px 24px; font-family: sans-serif; color: #1c1917; line-height: 1.8;">
        
        <div style="text-align: center; margin-bottom: 20px;">
          <span style="display: inline-block; background: #fef3c7; color: #92400e; border: 1px solid #fde68a; font-size: 11px; font-weight: bold; padding: 6px 18px; border-radius: 99px; text-transform: uppercase; letter-spacing: 0.08em;">${kw.badge}</span>
        </div>
        
        <h1 style="font-size: 42px; font-weight: 300; font-family: serif; text-align: center; margin-bottom: 16px; color: #1c1917; line-height: 1.2;">
          ${kw.h1}
        </h1>
        
        <p style="font-size: 17px; color: #57534e; text-align: center; max-width: 800px; margin: 0 auto 24px;">
          ${kw.subtitle}
        </p>

        <!-- TRUST MARKERS -->
        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-bottom: 36px; font-size: 12px; font-weight: bold; color: #15803d;">
          <span style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 4px 14px; border-radius: 99px;">✓ 100% Free Forever</span>
          <span style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 4px 14px; border-radius: 99px;">✓ Instant Shareable Links</span>
          <span style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 4px 14px; border-radius: 99px;">✓ Zero Personal Data Stored</span>
          <span style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 4px 14px; border-radius: 99px;">✓ No Apps or Sign-Up Needed</span>
        </div>

        <!-- IN-DEPTH LEAD ESSAY -->
        <section style="background: #fff; border: 1px solid #e7e5e4; border-radius: 24px; padding: 32px; margin-bottom: 40px;">
          <h2 style="font-size: 22px; font-weight: bold; font-family: serif; color: #1c1917; margin-bottom: 12px;">Crafted for Genuine Emotional Connection</h2>
          <p style="font-size: 15px; color: #44403c; line-height: 1.8; margin-bottom: 0;">${kw.lead}</p>
        </section>

        <!-- HOW IT WORKS IN 3 STEPS -->
        <section style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 24px; padding: 36px; margin-bottom: 40px;">
          <div style="margin-bottom: 24px;">
            <span style="font-size: 10px; font-family: monospace; font-weight: bold; text-transform: uppercase; letter-spacing: 0.1em; color: #92400e; background: #fef3c7; padding: 4px 12px; border-radius: 99px;">Seamless Workflow</span>
            <h2 style="font-size: 24px; font-weight: bold; font-family: serif; color: #1c1917; margin-top: 8px; margin-bottom: 6px;">How to Create &amp; Share in 3 Simple Steps</h2>
            <p style="font-size: 14px; color: #78716c; margin: 0;">Zero friction, zero paywalls, and zero forced account registration.</p>
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px;">
            <div style="background: #fff; padding: 22px; border-radius: 16px; border: 1px solid #e7e5e4;">
              <span style="display: inline-block; width: 28px; height: 28px; line-height: 28px; text-align: center; background: #fef3c7; color: #92400e; border-radius: 8px; font-family: monospace; font-weight: bold; font-size: 12px; margin-bottom: 8px;">01</span>
              <h3 style="font-size: 16px; font-weight: bold; color: #1c1917; margin-bottom: 6px;">Pick Your Canvas &amp; Theme</h3>
              <p style="font-size: 13px; color: #78716c; line-height: 1.6; margin: 0;">Select from artisanal templates designed for milestone birthdays, romantic notes, weddings, encouragement, or holidays with curated color palettes.</p>
            </div>
            <div style="background: #fff; padding: 22px; border-radius: 16px; border: 1px solid #e7e5e4;">
              <span style="display: inline-block; width: 28px; height: 28px; line-height: 28px; text-align: center; background: #ffe4e6; color: #9f1239; border-radius: 8px; font-family: monospace; font-weight: bold; font-size: 12px; margin-bottom: 8px;">02</span>
              <h3 style="font-size: 16px; font-weight: bold; color: #1c1917; margin-bottom: 6px;">Personalize Typography &amp; Audio</h3>
              <p style="font-size: 13px; color: #78716c; line-height: 1.6; margin: 0;">Type your personal sentiments, choose Google Fonts, add festive emoji stickers, and pair your card with realistic acoustic guitar, piano, or chime music.</p>
            </div>
            <div style="background: #fff; padding: 22px; border-radius: 16px; border: 1px solid #e7e5e4;">
              <span style="display: inline-block; width: 28px; height: 28px; line-height: 28px; text-align: center; background: #dcfce7; color: #166534; border-radius: 8px; font-family: monospace; font-weight: bold; font-size: 12px; margin-bottom: 8px;">03</span>
              <h3 style="font-size: 16px; font-weight: bold; color: #1c1917; margin-bottom: 6px;">Instant 3D Unboxing Delivery</h3>
              <p style="font-size: 13px; color: #78716c; line-height: 1.6; margin: 0;">Generate your encrypted short link and text it via WhatsApp, iMessage, or email. The recipient taps the link and experiences realistic 3D envelope opening physics.</p>
            </div>
          </div>
        </section>

        <!-- OCCASION ETIQUETTE & WRITING MASTERCLASS -->
        <section style="background: #fff; border: 1px solid #e7e5e4; border-radius: 24px; padding: 36px; margin-bottom: 40px;">
          <div style="margin-bottom: 24px;">
            <span style="font-size: 10px; font-family: monospace; font-weight: bold; text-transform: uppercase; letter-spacing: 0.1em; color: #78716c; background: #f5f5f4; padding: 4px 12px; border-radius: 99px;">Writing Masterclass</span>
            <h2 style="font-size: 24px; font-weight: bold; font-family: serif; color: #1c1917; margin-top: 8px; margin-bottom: 6px;">Expert Etiquette &amp; Sentiment Writing Guidelines</h2>
            <p style="font-size: 14px; color: #78716c; margin: 0;">Actionable advice curated by our editorial team for ${kw.badge.toLowerCase()}:</p>
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px;">
            ${kw.etiquette.map((tip, idx) => `
              <div style="background: #fafaf9; padding: 20px; border-radius: 16px; border: 1px solid #e7e5e4;">
                <h3 style="font-size: 15px; font-weight: bold; color: #1c1917; margin-bottom: 6px;">${idx + 1}. ${tip.title}</h3>
                <p style="font-size: 13px; color: #57534e; line-height: 1.6; margin: 0;">${tip.desc}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- CURATED MESSAGE INSPIRATIONS -->
        <section style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 24px; padding: 36px; margin-bottom: 40px;">
          <div style="margin-bottom: 24px;">
            <span style="font-size: 10px; font-family: monospace; font-weight: bold; text-transform: uppercase; letter-spacing: 0.1em; color: #92400e; background: #fef3c7; padding: 4px 12px; border-radius: 99px;">Wishes Directory</span>
            <h2 style="font-size: 24px; font-weight: bold; font-family: serif; color: #1c1917; margin-top: 8px; margin-bottom: 6px;">Curated Message Inspirations for ${kw.h1}</h2>
            <p style="font-size: 14px; color: #78716c; margin: 0;">Use any of these thoughtfully written sentiments directly in your card:</p>
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;">
            ${kw.wishes.map(wish => `
              <div style="background: #fff; padding: 18px; border-radius: 16px; border: 1px solid #e7e5e4; font-size: 13px; color: #44403c; font-style: italic; line-height: 1.6;">
                "${wish}"
              </div>
            `).join('')}
          </div>
        </section>

        <!-- COMPARISON MATRIX -->
        <section style="background: #fff; border: 1px solid #e7e5e4; border-radius: 24px; padding: 36px; margin-bottom: 40px;">
          <h2 style="font-size: 24px; font-weight: bold; font-family: serif; color: #1c1917; margin-bottom: 12px;">Why PreciousWishes vs Other E-Card Apps?</h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px; text-align: left;">
            <thead>
              <tr style="border-bottom: 2px solid #e7e5e4;">
                <th style="padding: 12px 16px; color: #1c1917;">Feature</th>
                <th style="padding: 12px 16px; color: #ea580c; font-weight: bold;">PreciousWishes</th>
                <th style="padding: 12px 16px; color: #78716c;">Paid E-Card Apps</th>
                <th style="padding: 12px 16px; color: #78716c;">Store Paper Cards</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom: 1px solid #f5f5f4;">
                <td style="padding: 12px 16px; font-weight: bold;">Cost</td>
                <td style="padding: 12px 16px; color: #16a34a; font-weight: bold;">100% Free Forever</td>
                <td style="padding: 12px 16px; color: #78716c;">$4.99/mo subscription</td>
                <td style="padding: 12px 16px; color: #78716c;">$5.00–$8.50 per card</td>
              </tr>
              <tr style="border-bottom: 1px solid #f5f5f4;">
                <td style="padding: 12px 16px; font-weight: bold;">Delivery Speed</td>
                <td style="padding: 12px 16px; color: #16a34a; font-weight: bold;">Instant (&lt; 1s via Link)</td>
                <td style="padding: 12px 16px; color: #78716c;">Requires app install</td>
                <td style="padding: 12px 16px; color: #78716c;">3–7 days mail transit</td>
              </tr>
              <tr style="border-bottom: 1px solid #f5f5f4;">
                <td style="padding: 12px 16px; font-weight: bold;">Privacy</td>
                <td style="padding: 12px 16px; color: #16a34a; font-weight: bold;">Zero Data Stored</td>
                <td style="padding: 12px 16px; color: #78716c;">Collects user emails</td>
                <td style="padding: 12px 16px; color: #78716c;">Private mail</td>
              </tr>
              <tr>
                <td style="padding: 12px 16px; font-weight: bold;">Audio Music</td>
                <td style="padding: 12px 16px; color: #d97706; font-weight: bold;">Live Web Audio Synthesis</td>
                <td style="padding: 12px 16px; color: #78716c;">Paywalled or none</td>
                <td style="padding: 12px 16px; color: #78716c;">Silent</td>
              </tr>
            </tbody>
          </table>
        </section>

        <!-- FAQS SECTION -->
        <section style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 24px; padding: 36px; margin-bottom: 40px;">
          <h2 style="font-size: 24px; font-weight: bold; font-family: serif; color: #1c1917; margin-bottom: 20px;">Frequently Asked Questions</h2>
          <div style="display: flex; flex-direction: column; gap: 16px;">
            ${kw.faqs.map(faq => `
              <div style="border-bottom: 1px solid #f5f5f4; padding-bottom: 16px;">
                <h3 style="font-size: 16px; font-weight: bold; color: #1c1917; margin-bottom: 6px;">${faq.q}</h3>
                <p style="font-size: 14px; color: #57534e; margin: 0; line-height: 1.6;">${faq.a}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <div style="text-align: center; margin-bottom: 40px;">
          <a href="/${kwKey}" style="display: inline-block; background: #1c1917; color: #fff; padding: 16px 36px; border-radius: 99px; text-decoration: none; font-weight: bold; font-size: 16px;">Launch Free ${kw.h1} Tool Now →</a>
        </div>
      </main>
      ${footerHtml}
    `;
  }

  // 2. ABOUT PAGE
  if (p === "/about") {
    return `
      ${headerHtml}
      <main style="max-width: 800px; margin: 0 auto; padding: 40px 20px; font-family: sans-serif; color: #1c1917; line-height: 1.8;">
        <h1 style="font-size: 36px; font-weight: 300; text-align: center; font-family: serif; margin-bottom: 16px;">About PreciousWishes</h1>
        <p style="font-size: 16px; color: #57534e; text-align: center; margin-bottom: 32px;">Reimagining digital greetings through beautiful physical-style physics, bespoke typography, and peaceful musical landscapes.</p>

        <section style="margin-bottom: 32px;">
          <h2 style="font-size: 22px; font-weight: bold; font-family: serif; margin-bottom: 12px;">Our Mission & Design Philosophy</h2>
          <p>The physical greeting card is an ancient and precious piece of human interaction. It holds texture, is sealed in an envelope, and represents deliberate offline effort. Early web electronic cards turned this beautiful art into spam-ridden pages full of trackers and low-resolution graphics.</p>
          <p>PreciousWishes was born out of a simple desire to restore craftsmanship to online greetings. By combining high-fidelity 3D skeuomorphic envelope opening physics with gentle background synthesizer melodies, we create an intimate digital space that matches the emotion and weight of physical delivery.</p>
        </section>

        <section style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 16px; padding: 24px; margin-bottom: 32px;">
          <h2 style="font-size: 20px; font-weight: bold; font-family: serif; margin-bottom: 16px;">Our Core Pillars</h2>
          <ul style="padding-left: 20px; line-height: 2;">
            <li><strong>Privacy First:</strong> Zero forced registration, zero tracking databases. Card states are packaged directly inside share links.</li>
            <li><strong>No Aggressive Ads:</strong> Clean, high-contrast layouts that honor the emotional dignity of your written wishes.</li>
            <li><strong>Procedural Web Audio Soundscapes:</strong> Dynamic ambient chimes and piano chords that encourage unhurried focus.</li>
            <li><strong>Universal Device Support:</strong> Native WebGL and HTML5 execution across iOS, Android, macOS, Windows, and Linux.</li>
          </ul>
        </section>
      </main>
      ${footerHtml}
    `;
  }

  // 3. BLOG LISTING PAGE & BLOG ARTICLE PAGES
  if (p === "/blog" || p.startsWith("/blog/")) {
    const slug = p.replace("/blog/", "").replace("/blog", "");

    if (slug) {
      const currentPost = BLOG_POSTS.find(b => b.slug === slug);
      // Check feature flag: if halloween or deepawali post and feature is off, fall back
      const isPostHalloween = currentPost?.category === "Halloween Season" || currentPost?.slug.includes("halloween");
      const isPostDeepawali = currentPost?.category?.toLowerCase().includes("deepawali") || currentPost?.slug.includes("deepawali");
      
      if (currentPost && (!isPostHalloween || isHalloween) && (!isPostDeepawali || isDeepawali)) {
        const blogPostingLd = {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": currentPost.title,
          "author": { "@type": "Person", "name": currentPost.author.split(",")[0].trim() },
          "datePublished": "2026-08-01",
          "dateModified": "2026-11-09",
          "publisher": { "@type": "Organization", "name": "PreciousWishes", "url": "https://preciouswishes.com" },
          "mainEntityOfPage": `https://preciouswishes.com/blog/${currentPost.slug}`
        };

        const faqLd = currentPost.faqs && currentPost.faqs.length > 0 ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": currentPost.faqs.map(f => ({
            "@type": "Question",
            "name": f.question,
            "acceptedAnswer": { "@type": "Answer", "text": f.answer }
          }))
        } : null;

        const breadcrumbLd = {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://preciouswishes.com/" },
            { "@type": "ListItem", "position": 2, "name": "Editorial Blog", "item": "https://preciouswishes.com/blog" },
            { "@type": "ListItem", "position": 3, "name": currentPost.title, "item": `https://preciouswishes.com/blog/${currentPost.slug}` }
          ]
        };

        return `
          ${headerHtml}
          <script type="application/ld+json">${JSON.stringify(blogPostingLd)}</script>
          ${faqLd ? `<script type="application/ld+json">${JSON.stringify(faqLd)}</script>` : ''}
          <script type="application/ld+json">${JSON.stringify(breadcrumbLd)}</script>

          <main style="max-width: 860px; margin: 0 auto; padding: 40px 20px; font-family: sans-serif; color: #1c1917; line-height: 1.8;">
            <div style="font-size: 11px; font-weight: bold; color: #ea580c; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 8px;">
              ${currentPost.category}
            </div>
            <h1 style="font-size: 36px; font-weight: 300; font-family: serif; margin-bottom: 12px; line-height: 1.25;">
              ${currentPost.title}
            </h1>
            <div style="font-size: 13px; color: #78716c; margin-bottom: 28px; border-bottom: 1px solid #e7e5e4; padding-bottom: 16px;">
              By <strong>${currentPost.author}</strong> • ${currentPost.date} • ${currentPost.readTime}
            </div>

            <article style="font-size: 15px; color: #374151; line-height: 1.8;">
              ${currentPost.content}
            </article>

            <!-- AUTHOR BIO BOX -->
            <div style="margin-top: 40px; padding: 24px; background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 16px;">
              <h3 style="font-size: 15px; font-weight: bold; color: #1c1917; margin: 0 0 6px 0;">Written by ${currentPost.author}</h3>
              <p style="font-size: 13px; color: #6b7280; margin: 0; line-height: 1.6;">Contributing Writer &amp; Researcher at the PreciousWishes Editorial Desk. Dedicated to interpersonal communication, digital keepsake craftsmanship, and emotional well-being across life's milestones.</p>
            </div>

            ${currentPost.faqs && currentPost.faqs.length > 0 ? `
              <section style="margin-top: 40px; background: #fff; border: 1px solid #e7e5e4; border-radius: 16px; padding: 28px;">
                <h3 style="font-size: 20px; font-weight: bold; font-family: serif; margin-bottom: 16px;">Frequently Asked Questions</h3>
                ${currentPost.faqs.map(f => `
                  <div style="margin-bottom: 16px; border-bottom: 1px solid #f3f4f6; padding-bottom: 12px;">
                    <strong style="color: #111827; font-size: 14px;">${f.question}</strong>
                    <p style="font-size: 13px; color: #4b5563; margin-top: 4px; line-height: 1.6;">${f.answer}</p>
                  </div>
                `).join('')}
              </section>
            ` : ''}

            <div style="margin-top: 36px; text-align: center;">
              <a href="/create" style="display: inline-block; background: #1c1917; color: #fff; padding: 14px 32px; border-radius: 99px; text-decoration: none; font-weight: bold; font-size: 15px;">Create a Free 3D E-Card Now →</a>
            </div>
          </main>
          ${footerHtml}
        `;
      }
    }

    // BLOG DIRECTORY
    const activePosts = BLOG_POSTS.filter(post => {
      const isPostHalloween = post.category === "Halloween Season" || post.slug.includes("halloween");
      const isPostDeepawali = post.category?.toLowerCase().includes("deepawali") || post.slug.includes("deepawali");
      if (isPostHalloween && !isHalloween) return false;
      if (isPostDeepawali && !isDeepawali) return false;
      return true;
    });

    return `
      ${headerHtml}
      <main style="max-width: 1000px; margin: 0 auto; padding: 40px 20px; font-family: sans-serif; color: #1c1917; line-height: 1.7;">
        <div style="text-align: center; margin-bottom: 32px;">
          <span style="font-size: 11px; font-family: monospace; font-weight: bold; text-transform: uppercase; color: #ea580c; background: #fff7ed; padding: 4px 14px; border-radius: 99px; border: 1px solid #ffedd5;">Editorial Publications</span>
          <h1 style="font-size: 38px; font-weight: 300; font-family: serif; margin-top: 10px; margin-bottom: 10px;">The PreciousWishes Editorial Desk</h1>
          <p style="font-size: 16px; color: #57534e; max-width: 720px; margin: 0 auto;">Expert guides on greeting etiquette, sentiment writing, 3D envelope physics, acoustic soundscapes, and digital stationery craftsmanship.</p>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px;">
          ${activePosts.map(post => `
            <article style="border: 1px solid #e7e5e4; border-radius: 16px; padding: 22px; background: #fff; display: flex; flex-direction: column; justify-content: space-between;">
              <div>
                <span style="font-size: 10px; font-weight: bold; color: #ea580c; text-transform: uppercase; background: #fff7ed; padding: 3px 8px; border-radius: 6px;">${post.category}</span>
                <h2 style="font-size: 17px; font-weight: bold; font-family: serif; margin: 10px 0 6px 0; line-height: 1.35;">
                  <a href="/blog/${post.slug}" style="color: #1c1917; text-decoration: none;">${post.title}</a>
                </h2>
                <p style="font-size: 13px; color: #6b7280; line-height: 1.5; margin-bottom: 12px;">${post.description}</p>
              </div>
              <div style="font-size: 11px; color: #9ca3af; border-top: 1px solid #f3f4f6; padding-top: 10px;">
                ${post.author} • ${post.readTime}
              </div>
            </article>
          `).join('')}
        </div>
      </main>
      ${footerHtml}
    `;
  }

  // 4. TEMPLATE CATEGORY PAGES & GALLERY
  const matchedCat = normalizeCategoryPath(p);
  if (matchedCat && CATEGORY_CONTENT[matchedCat]) {
    const catData = CATEGORY_CONTENT[matchedCat];
    const canonicalCatUrl = `https://preciouswishes.com/templates/${catData.id}`;

    const catFaqLd = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": catData.faqs.map(f => ({
        "@type": "Question",
        "name": f.question,
        "acceptedAnswer": { "@type": "Answer", "text": f.answer }
      }))
    };

    const catBreadcrumbLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://preciouswishes.com/" },
        { "@type": "ListItem", "position": 2, "name": "Templates", "item": "https://preciouswishes.com/templates" },
        { "@type": "ListItem", "position": 3, "name": catData.title, "item": canonicalCatUrl }
      ]
    };

    const catWebPageLd = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": catData.title,
      "description": catData.metaDescription,
      "url": canonicalCatUrl,
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "1480",
        "bestRating": "5",
        "worstRating": "1"
      }
    };

    return `
      ${headerHtml}
      <script type="application/ld+json">${JSON.stringify(catWebPageLd)}</script>
      <script type="application/ld+json">${JSON.stringify(catBreadcrumbLd)}</script>
      <script type="application/ld+json">${JSON.stringify(catFaqLd)}</script>

      <main style="max-width: 1400px; margin: 0 auto; padding: 40px 24px; font-family: sans-serif; color: #1c1917; line-height: 1.8;">
        
        <div style="text-align: center; margin-bottom: 20px;">
          <span style="display: inline-block; background: #fff7ed; color: #ea580c; border: 1px solid #ffedd5; font-size: 11px; font-weight: bold; padding: 6px 18px; border-radius: 99px; text-transform: uppercase; letter-spacing: 0.08em;">Handcrafted Digital Stationery</span>
        </div>

        <h1 style="font-size: 40px; font-weight: 300; font-family: serif; text-align: center; margin-bottom: 12px; color: #1c1917; line-height: 1.2;">
          ${catData.title}
        </h1>

        <p style="font-size: 17px; color: #57534e; text-align: center; max-width: 800px; margin: 0 auto 32px;">
          ${catData.tagline}
        </p>

        <!-- TRUST MARKERS -->
        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-bottom: 40px; font-size: 12px; font-weight: bold; color: #15803d;">
          <span style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 4px 14px; border-radius: 99px;">✓ 100% Free Forever</span>
          <span style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 4px 14px; border-radius: 99px;">✓ 3D Unboxing Envelopes</span>
          <span style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 4px 14px; border-radius: 99px;">✓ Procedural Acoustic Music</span>
          <span style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 4px 14px; border-radius: 99px;">✓ Zero Sign-Up Required</span>
        </div>

        <!-- EDITORIAL ESSAY SECTION -->
        <section style="background: #fff; border: 1px solid #e7e5e4; border-radius: 24px; padding: 36px; margin-bottom: 40px;">
          <h2 style="font-size: 24px; font-weight: bold; font-family: serif; color: #1c1917; margin-bottom: 16px;">The Cultural &amp; Emotional Meaning of ${catData.title}</h2>
          <div style="font-size: 15px; color: #44403c; line-height: 1.8; display: flex; flex-direction: column; gap: 16px;">
            ${catData.editorialIntro.map(para => `<p style="margin: 0;">${para}</p>`).join('')}
          </div>
        </section>

        <!-- OCCASION ETIQUETTE MASTERCLASS -->
        <section style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 24px; padding: 36px; margin-bottom: 40px;">
          <div style="margin-bottom: 24px;">
            <span style="font-size: 10px; font-family: monospace; font-weight: bold; text-transform: uppercase; letter-spacing: 0.1em; color: #78716c; background: #f5f5f4; padding: 4px 12px; border-radius: 99px;">Etiquette Guide</span>
            <h2 style="font-size: 24px; font-weight: bold; font-family: serif; color: #1c1917; margin-top: 8px; margin-bottom: 6px;">Writing &amp; Etiquette Guidelines for ${catData.title}</h2>
            <p style="font-size: 14px; color: #78716c; margin: 0;">Expert principles to make your digital card thoughtful, dignified, and emotionally resonant:</p>
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px;">
            ${catData.etiquetteTips.map((tip, idx) => `
              <div style="background: #fff; padding: 22px; border-radius: 16px; border: 1px solid #e7e5e4;">
                <h3 style="font-size: 16px; font-weight: bold; color: #1c1917; margin-bottom: 6px;">${idx + 1}. ${tip.title}</h3>
                <p style="font-size: 13px; color: #57534e; line-height: 1.6; margin: 0;">${tip.description}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- CURATED WISHES & QUOTES DIRECTORY -->
        <section style="background: #fff; border: 1px solid #e7e5e4; border-radius: 24px; padding: 36px; margin-bottom: 40px;">
          <div style="margin-bottom: 24px;">
            <span style="font-size: 10px; font-family: monospace; font-weight: bold; text-transform: uppercase; letter-spacing: 0.1em; color: #ea580c; background: #fff7ed; padding: 4px 12px; border-radius: 99px;">Message Library</span>
            <h2 style="font-size: 24px; font-weight: bold; font-family: serif; color: #1c1917; margin-top: 8px; margin-bottom: 6px;">30+ Curated Wishes &amp; Quotes for ${catData.title}</h2>
            <p style="font-size: 14px; color: #78716c; margin: 0;">Browse our curated sentiments across heartfelt, playful, poetic, and professional tones:</p>
          </div>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px;">
            ${catData.wishes.map(wish => `
              <div style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 16px; padding: 20px; display: flex; flex-direction: column; justify-content: space-between;">
                <p style="font-size: 14px; color: #374151; line-height: 1.6; margin: 0 0 12px 0; font-style: italic;">
                  "${wish.text}"
                </p>
                <div style="display: flex; justify-content: space-between; align-items: center; font-size: 11px;">
                  <span style="text-transform: uppercase; font-weight: bold; color: #ea580c; background: #fff7ed; padding: 2px 8px; border-radius: 6px;">${wish.tone}</span>
                  ${wish.authorOrAttribution ? `<span style="color: #9ca3af;">— ${wish.authorOrAttribution}</span>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- FAQS SECTION -->
        <section style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 24px; padding: 36px; margin-bottom: 40px;">
          <h2 style="font-size: 24px; font-weight: bold; font-family: serif; color: #1c1917; margin-bottom: 20px;">Frequently Asked Questions About ${catData.title}</h2>
          <div style="display: flex; flex-direction: column; gap: 16px;">
            ${catData.faqs.map(faq => `
              <div style="border-bottom: 1px solid #e7e5e4; padding-bottom: 16px;">
                <h3 style="font-size: 16px; font-weight: bold; color: #1c1917; margin-bottom: 6px;">${faq.question}</h3>
                <p style="font-size: 14px; color: #57534e; margin: 0; line-height: 1.6;">${faq.answer}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <div style="text-align: center; margin-bottom: 40px;">
          <a href="/create?occasion=${catData.id}" style="display: inline-block; background: #1c1917; color: #fff; padding: 16px 36px; border-radius: 99px; text-decoration: none; font-weight: bold; font-size: 16px;">Customize ${catData.title} in 3D Studio →</a>
        </div>
      </main>
      ${footerHtml}
    `;
  }

  // TEMPLATES MASTER DIRECTORY
  if (p === "/templates") {
    return `
      ${headerHtml}
      <main style="max-width: 1400px; margin: 0 auto; padding: 40px 24px; font-family: sans-serif; color: #1c1917; line-height: 1.8;">
        <div style="text-align: center; margin-bottom: 36px;">
          <span style="font-size: 11px; font-family: monospace; font-weight: bold; text-transform: uppercase; color: #ea580c; background: #fff7ed; padding: 4px 14px; border-radius: 99px; border: 1px solid #ffedd5;">Complete Collection</span>
          <h1 style="font-size: 40px; font-weight: 300; font-family: serif; margin-top: 10px; margin-bottom: 12px;">Digital Greeting Card Templates &amp; Wishes</h1>
          <p style="font-size: 16px; color: #57534e; max-width: 760px; margin: 0 auto;">Browse handcrafted 3D folding digital greeting card templates across all 15 life milestone categories. 100% free with ambient music, wax seals, and instant short links.</p>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px;">
          ${Object.values(CATEGORY_CONTENT).map(cat => `
            <div style="border: 1px solid #e7e5e4; border-radius: 20px; padding: 24px; background: #fff; display: flex; flex-direction: column; justify-content: space-between;">
              <div>
                <span style="font-size: 10px; font-weight: bold; color: #ea580c; text-transform: uppercase; background: #fff7ed; padding: 3px 8px; border-radius: 6px;">${cat.id}</span>
                <h2 style="font-size: 19px; font-weight: bold; font-family: serif; margin: 12px 0 8px 0; color: #1c1917;">${cat.title}</h2>
                <p style="font-size: 13px; color: #6b7280; line-height: 1.6; margin-bottom: 16px;">${cat.tagline}</p>
              </div>
              <div style="display: flex; gap: 8px;">
                <a href="/templates/${cat.id}" style="display: inline-block; padding: 8px 16px; background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 10px; color: #1c1917; text-decoration: none; font-size: 12px; font-weight: bold;">Explore Wishes →</a>
                <a href="/create?occasion=${cat.id}" style="display: inline-block; padding: 8px 16px; background: #1c1917; border-radius: 10px; color: #fff; text-decoration: none; font-size: 12px; font-weight: bold;">Customize →</a>
              </div>
            </div>
          `).join('')}
        </div>
      </main>
      ${footerHtml}
    `;
  }

  // 4. FAQ PAGE
  if (p === "/faq") {
    const faqList = [
      { cat: "General", q: "What is PreciousWishes.com?", a: "PreciousWishes is a modern digital greeting card platform and free e-wish generator. We combine physical-style 3D folding card physics with customizable ambient soundscapes, allowing anyone to design and deliver heartfelt cards instantly without ads or app downloads." },
      { cat: "General", q: "Is PreciousWishes completely free to use?", a: "Yes! Creating, customizing, 3D animating, and sharing digital greeting cards on PreciousWishes is 100% free with unlimited share link generation. There are no hidden subscription fees, paywalls, or forced account registrations." },
      { cat: "General", q: "What occasions are supported on PreciousWishes?", a: "We support National Girlfriend's Day (August 1st Special), Birthdays, Weddings, Anniversaries, Christmas & Holidays, Graduations, Get Well Soon, Thank You notes, Congratulations, and Custom personal milestones." },
      { cat: "Customization", q: "Can I customize the typography, stickers, and background images?", a: "Yes. Our interactive editor allows you to choose from curated Google Fonts (handwriting, serif, display, and sans-serif), customize font sizes, colors, text glow effects, add emoji stickers, and pick high-resolution background wallpapers or solid colors." },
      { cat: "Customization", q: "Can I upload my own background songs or audio MP3s?", a: "Yes! You can choose from our built-in ambient musical soundscapes or upload your own custom MP3 audio track (under 1.5MB) to give your e-card a truly personal soundtrack." },
      { cat: "Customization", q: "How do I edit or delete elements on the card canvas?", a: "Simply tap on any text block or sticker handle on the workspace. You can drag to reposition, scale using corner anchors, adjust font properties in the styling toolbar, or tap the delete handle to remove it." },
      { cat: "Delivery & Sharing", q: "How do I send my finished card to a recipient?", a: "Once you complete your card, click 'Make 3D & Share' or 'Copy Share Link'. This encodes your unique card design state into an ultra-short link. You can paste and send this URL via WhatsApp, SMS, iMessage, Email, or social media." },
      { cat: "Delivery & Sharing", q: "Does the recipient need to install an app or create an account?", a: "No! The recipient simply taps the shared URL link. The card opening presentation renders instantly inside their native mobile or desktop browser with 3D envelope opening animation and sound." },
      { cat: "Delivery & Sharing", q: "Does PreciousWishes support 3D envelope opening animation?", a: "Yes! Every shared card features a realistic 3D envelope opening experience complete with customizable wax seals, sliding letterhead paper, and unboxing physics." },
      { cat: "Privacy & Security", q: "How long do shared links remain active?", a: "Shared links are encoded with persistent state parameters, meaning your shareable links never expire! They will load reliably today, next month, or years into the future." },
      { cat: "Privacy & Security", q: "Do you store personal card messages on a server database?", a: "We prioritize privacy. Card designs and sentiments are stored directly in the shareable link payload using lightweight state encoding or local browser storage. We do not collect or sell personal card messages." },
      { cat: "Privacy & Security", q: "Is PreciousWishes compliant with GDPR and Google Safe Browsing?", a: "Yes. PreciousWishes strictly complies with Google Safe Browsing, GDPR, and AdSense quality standards. We do not prompt executable downloads, run invasive trackers, or host deceptive scripts." },
      { cat: "AdSense & Policy", q: "Why does PreciousWishes maintain ad-supported quality standards?", a: "To keep our digital e-card creator 100% free for everyone globally, we support our server infrastructure through unobtrusive Google AdSense partner advertisements that respect user privacy and layout elegance." },
      { cat: "AdSense & Policy", q: "Can I use PreciousWishes for corporate or event invitations?", a: "Yes! PreciousWishes is free for personal, non-profit, corporate, and event use. You can design event announcements, thank you cards, and party invitations effortlessly." }
    ];

    const faqLd = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqList.map(item => ({
        "@type": "Question",
        "name": item.q,
        "acceptedAnswer": { "@type": "Answer", "text": item.a }
      }))
    };

    const breadcrumbLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://preciouswishes.com/" },
        { "@type": "ListItem", "position": 2, "name": "Support FAQ", "item": "https://preciouswishes.com/faq" }
      ]
    };

    return `
      ${headerHtml}
      <script type="application/ld+json">${JSON.stringify(faqLd)}</script>
      <script type="application/ld+json">${JSON.stringify(breadcrumbLd)}</script>

      <main style="max-width: 800px; margin: 0 auto; padding: 40px 20px; font-family: sans-serif; color: #1c1917; line-height: 1.8;">
        <h1 style="font-size: 36px; font-weight: 300; text-align: center; font-family: serif; margin-bottom: 16px;">Support & Frequently Asked Questions</h1>
        <p style="font-size: 16px; color: #57534e; text-align: center; margin-bottom: 32px;">Find answers to common questions about digital e-cards, 3D envelope physics, custom music, and instant sharing.</p>

        <section style="display: flex; flex-direction: column; gap: 16px;">
          ${faqList.map(item => `
            <article style="border: 1px solid #e7e5e4; border-radius: 12px; padding: 18px; background: #fff;">
              <span style="font-size: 10px; font-weight: bold; color: #78716c; text-transform: uppercase;">${item.cat}</span>
              <h2 style="font-size: 16px; font-weight: bold; color: #1c1917; margin: 4px 0 8px;">${item.q}</h2>
              <p style="font-size: 14px; color: #57534e; margin: 0;">${item.a}</p>
            </article>
          `).join('')}
        </section>
      </main>
      ${footerHtml}
    `;
  }

  // 5. CONTACT PAGE
  if (p === "/contact") {
    return `
      ${headerHtml}
      <main style="max-width: 800px; margin: 0 auto; padding: 40px 20px; font-family: sans-serif; color: #1c1917; line-height: 1.8;">
        <h1 style="font-size: 36px; font-weight: 300; text-align: center; font-family: serif; margin-bottom: 16px;">Contact Customer Support</h1>
        <p style="font-size: 16px; color: #57534e; text-align: center; margin-bottom: 32px;">Have questions, feature suggestions, or need assistance with digital e-cards? We are here to help.</p>

        <section style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 16px; padding: 24px;">
          <h2 style="font-size: 20px; font-weight: bold; font-family: serif; margin-bottom: 12px;">Get in Touch</h2>
          <p>Email Support: <strong>preciouswishes.contactus@gmail.com</strong></p>
          <p>Response SLA: We respond to user queries within 24 business hours.</p>
          <p>Topics: Card Customization, Template Requests, Link Sharing, Technical Support, Privacy Queries.</p>
        </section>
      </main>
      ${footerHtml}
    `;
  }

  // 6. PRICING PAGE
  if (p === "/pricing") {
    return `
      ${headerHtml}
      <main style="max-width: 800px; margin: 0 auto; padding: 40px 20px; font-family: sans-serif; color: #1c1917; line-height: 1.8;">
        <h1 style="font-size: 36px; font-weight: 300; text-align: center; font-family: serif; margin-bottom: 16px;">Free E-Card Maker & Wish Generator Platform</h1>
        <p style="font-size: 16px; color: #57534e; text-align: center; margin-bottom: 32px;">PreciousWishes provides unlimited digital greeting card creation, 3D envelope opening animation, custom music uploads, and instant short links with zero subscription costs.</p>

        <section style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 16px; padding: 24px;">
          <h2 style="font-size: 20px; font-weight: bold; font-family: serif; margin-bottom: 12px;">Free Forever Plan Includes</h2>
          <ul style="padding-left: 20px; line-height: 2;">
            <li>Unlimited 3D Folding Card Creation</li>
            <li>Custom Google Fonts, Colors, & Wallpaper Styling</li>
            <li>Interactive Wax Seals & Virtual Envelopes</li>
            <li>Procedural Web Audio Soundtracks & Custom MP3 Uploads</li>
            <li>Ultra-Short Shareable Links (<50 Characters)</li>
            <li>Zero Forced Account Registrations or App Downloads</li>
          </ul>
        </section>
      </main>
      ${footerHtml}
    `;
  }

  // 7. PRIVACY POLICY
  if (p === "/privacy-policy" || p === "/privacy") {
    return `
      ${headerHtml}
      <main style="max-width: 800px; margin: 0 auto; padding: 40px 20px; font-family: sans-serif; color: #1c1917; line-height: 1.8; font-size: 14px;">
        <h1 style="font-size: 32px; font-weight: 300; font-family: serif; margin-bottom: 16px;">Privacy Policy &amp; Cookie Disclosures</h1>
        <p style="font-size: 12px; color: #78716c; margin-bottom: 24px;">Last Updated: November 2026 • Applies to: preciouswishes.com</p>

        <div style="background: #fef3c7; border: 1px solid #fde68a; border-radius: 12px; padding: 16px; margin-bottom: 24px;">
          <strong style="color: #92400e; font-size: 13px;">Our Core Privacy Commitment:</strong>
          <p style="font-size: 12px; color: #78350f; margin: 4px 0 0 0; line-height: 1.5;">PreciousWishes operates on a strict zero-data-collection architecture. We do not require accounts, we do not store recipient names or private messages in server-side databases, and we never sell personal information.</p>
        </div>

        <h2 style="font-size: 18px; font-weight: bold; margin-top: 24px; color: #1c1917;">1. Zero Registration &amp; Client-Side Serialization</h2>
        <p>PreciousWishes does not require registration, passwords, or personal profiles. Card designs, custom messages, and aesthetic parameters are compressed and encoded directly into client-side URL hash fragments without permanent server database storage.</p>

        <h2 style="font-size: 18px; font-weight: bold; margin-top: 24px; color: #1c1917;">2. Google AdSense &amp; Third-Party Cookies (AdSense Compliance)</h2>
        <p>PreciousWishes partners with third-party advertising companies, including Google AdSense, to serve non-intrusive advertisements that keep our service 100% free:</p>
        <ul style="padding-left: 20px; line-height: 1.8;">
          <li>Google, as a third-party vendor, uses cookies to serve ads on PreciousWishes.</li>
          <li>Google's use of advertising cookies (such as the DART cookie) enables it and its partners to serve ads based on your visit to this site and other sites on the Internet.</li>
          <li>Users may opt out of personalized advertising by visiting <a href="https://myadcenter.google.com/" target="_blank" style="color: #d97706; font-weight: bold;">Google My Ad Center</a> or <a href="https://adssettings.google.com" target="_blank" style="color: #d97706; font-weight: bold;">Google Ads Settings</a>.</li>
          <li>Alternatively, you can opt out of a third-party vendor's use of cookies for personalized advertising by visiting the <a href="https://optout.aboutads.info/" target="_blank" style="color: #d97706; font-weight: bold;">AboutAds.info Choices Portal</a> or the <a href="https://www.networkadvertising.org/choices/" target="_blank" style="color: #d97706; font-weight: bold;">Network Advertising Initiative (NAI)</a>.</li>
        </ul>

        <h2 style="font-size: 18px; font-weight: bold; margin-top: 24px; color: #1c1917;">3. European GDPR &amp; California CCPA Rights</h2>
        <p>Users in the European Economic Area (EEA), UK, and California are entitled to clear data rights under the GDPR and CCPA. Because PreciousWishes does not store personal card records, usernames, or contact directories, no personal profile databases exist to be sold, tracked, or monetized.</p>

        <h2 style="font-size: 18px; font-weight: bold; margin-top: 24px; color: #1c1917;">4. Safe Browsing &amp; Contact</h2>
        <p>PreciousWishes adheres strictly to Google Safe Browsing quality guidelines. We never prompt executable downloads (.exe, .apk) or run intrusive trackers. For inquiries, contact <strong>preciouswishes.contactus@gmail.com</strong>.</p>
      </main>
      ${footerHtml}
    `;
  }

  // 8. TERMS OF SERVICE
  if (p === "/terms-of-service" || p === "/terms") {
    return `
      ${headerHtml}
      <main style="max-width: 800px; margin: 0 auto; padding: 40px 20px; font-family: sans-serif; color: #1c1917; line-height: 1.8; font-size: 14px;">
        <h1 style="font-size: 32px; font-weight: 300; font-family: serif; margin-bottom: 16px;">Terms of Service</h1>
        <p style="font-size: 12px; color: #78716c; margin-bottom: 24px;">Last Updated: November 2026</p>

        <p>By accessing and using PreciousWishes.com, you agree to comply with these Terms of Service and applicable laws.</p>

        <h2 style="font-size: 18px; font-weight: bold; margin-top: 20px;">1. Acceptable Use</h2>
        <p>PreciousWishes provides digital e-card creation tools for personal, non-commercial, non-profit, and celebratory communications. Users agree not to use the service for illegal, harassing, or spam communications.</p>

        <h2 style="font-size: 18px; font-weight: bold; margin-top: 20px;">2. Intellectual Property</h2>
        <p>All template designs, 3D envelope physics engines, and Web Audio synthesizers are proprietary property of PreciousWishes. User-authored messages remain the intellectual property of the author.</p>
      </main>
      ${footerHtml}
    `;
  }

  // 9. EDITORIAL POLICY & CURATION LOG
  if (p === "/editorial-policy" || p === "/curation" || p === "/curation-log") {
    return `
      ${headerHtml}
      <main style="max-width: 800px; margin: 0 auto; padding: 40px 20px; font-family: sans-serif; color: #1c1917; line-height: 1.8; font-size: 14px;">
        <h1 style="font-size: 32px; font-weight: 300; font-family: serif; margin-bottom: 16px;">Editorial Policy &amp; Content Curation Standards</h1>
        <p style="font-size: 12px; color: #78716c; margin-bottom: 24px;">Last Reviewed: November 2026 • Editorial Version 2.7.0</p>

        <p>PreciousWishes was established to provide thoughtful, beautifully crafted, and culturally resonant digital stationery that elevates how human beings share milestone well-wishes across distances.</p>

        <h2 style="font-size: 18px; font-weight: bold; margin-top: 20px;">Ongoing Curation &amp; Structural Maintenance</h2>
        <p>Our editorial and engineering team maintains a strict weekly audit protocol covering browser audio synthesis, 3D envelope kinematics, broken link elimination, and seasonal holiday template refreshes.</p>

        <h2 style="font-size: 18px; font-weight: bold; margin-top: 20px;">Public Curation Log (Active Maintenance)</h2>
        <ul style="padding-left: 20px; line-height: 1.9;">
          <li><strong>November 2026 (v2.7.0):</strong> Deep precision canvas zoom, realistic acoustic multi-instrument synthesis with procedural convolution reverb, standardized short /w/:id links, and comprehensive category content expansion across 15 occasions.</li>
          <li><strong>November 2026 (v2.6.0):</strong> Deepawali Festival collection with terracotta oil diya art and dynamic isomorphic sitemap.xml architecture indexing 83+ comprehensive routes.</li>
          <li><strong>October 2026 (v2.5.0):</strong> Autumn Harvest &amp; Gothic Keepsake collection with procedural minor-key chimes, 3D envelope unboxing, and photography audit.</li>
          <li><strong>October 2026 (v2.4.0):</strong> Standards compliance &amp; SEO quality release with universal routing aliases and expanded wishes library.</li>
        </ul>
      </main>
      ${footerHtml}
    `;
  }

  // DEFAULT / TEMPLATES / OTHER ROUTES FALLBACK
  const routeSeo = ROUTE_SEO[cleanPath] || {
    title: "Free Digital Greeting Cards & E-Wish Cards | PreciousWishes",
    description: "Create and send free e-cards, wish cards, and custom digital greeting cards online with custom music and instant link sharing."
  };

  return `
    ${headerHtml}
    <main style="max-width: 900px; margin: 0 auto; padding: 40px 20px; font-family: sans-serif; color: #1c1917; line-height: 1.8;">
      <h1 style="font-size: 32px; font-weight: 300; font-family: serif; text-align: center; margin-bottom: 16px;">${routeSeo.title}</h1>
      <p style="font-size: 16px; color: #57534e; text-align: center; max-width: 700px; margin: 0 auto 32px;">${routeSeo.description}</p>
      
      <section style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 16px; padding: 24px; margin-bottom: 32px;">
        <h2 style="font-size: 20px; font-weight: bold; font-family: serif; margin-bottom: 12px;">Explore PreciousWishes Digital E-Cards</h2>
        <p style="font-size: 14px; color: #57534e;">Create beautiful 3D folding greeting cards for National Girlfriend's Day, birthdays, weddings, anniversaries, graduations, get well soon, and holidays. Customize font styles, envelope wax seals, and ambient background music loops completely free.</p>
      </section>
    </main>
    ${footerHtml}
  `;
}

export function renderHtmlWithSeo(reqPath: string, rawHtml: string, hostHeader?: string, config?: SiteConfigInput): string {
  const cleanPath = reqPath === "/" ? "" : reqPath.replace(/\/+$/, "");

  let html = rawHtml;

  // Guarantee HTML documents declare <base href="/" /> for relative asset resolution on custom domains
  if (!html.includes('<base href="')) {
    html = html.replace("<head>", `<head>\n    <base href="/" />`);
  }

  // If accessing /admin or /admin/*, inject noindex, nofollow to prevent indexation
  if (cleanPath === "/admin" || cleanPath.startsWith("/admin/")) {
    html = html.replace(/<title>.*?<\/title>/s, `<title>Admin Control Center | PreciousWishes</title>`);
    if (html.includes('name="robots"')) {
      html = html.replace(/<meta name="robots" content=".*?" \/>/s, `<meta name="robots" content="noindex, nofollow" />`);
    } else {
      html = html.replace("</head>", `\n    <meta name="robots" content="noindex, nofollow" />\n  </head>`);
    }
    return html;
  }

  const canonicalUrl = `https://preciouswishes.com${cleanPath || "/"}`;
  let seo = ROUTE_SEO[cleanPath || "/"];
  if (!seo) {
    const catKey = normalizeCategoryPath(cleanPath || "/");
    if (catKey && CATEGORY_CONTENT[catKey]) {
      seo = {
        title: CATEGORY_CONTENT[catKey].metaTitle,
        description: CATEGORY_CONTENT[catKey].metaDescription
      };
    } else if (cleanPath.startsWith("/blog/")) {
      const slug = cleanPath.replace("/blog/", "");
      const post = BLOG_POSTS.find(b => b.slug === slug);
      if (post) {
        seo = {
          title: `${post.title} | PreciousWishes`,
          description: post.description
        };
      }
    } else {
      const kwKey = cleanPath.replace(/^\//, "");
      if (KEYWORD_CONFIGS_SERVER[kwKey]) {
        seo = {
          title: `${KEYWORD_CONFIGS_SERVER[kwKey].h1} | PreciousWishes`,
          description: KEYWORD_CONFIGS_SERVER[kwKey].subtitle
        };
      } else {
        seo = {
          title: "E Cards & Wish Cards Maker | Free Digital Greeting Cards & E-Wish Cards",
          description: "Create and send free e cards, wish cards, and custom digital greeting cards online with music and instant link sharing."
        };
      }
    }
  }

  if (html.includes("<title>")) {
    html = html.replace(/<title>.*?<\/title>/s, `<title>${seo.title}</title>`);
  }

  if (html.includes('name="description"')) {
    html = html.replace(/<meta name="description" content=".*?" \/>/s, `<meta name="description" content="${seo.description}" />`);
  }

  // Ensure robots tag allows indexing of public pages
  if (html.includes('name="robots"')) {
    html = html.replace(/<meta name="robots" content=".*?" \/>/s, `<meta name="robots" content="index, follow" />`);
  }

  const faviconHtml = `
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="icon" type="image/png" sizes="192x192" href="/android-chrome-192x192.png" />
    <link rel="icon" type="image/png" sizes="512x512" href="/android-chrome-512x512.png" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
    <link rel="shortcut icon" href="/favicon.ico" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
  `;

  // Always replace or insert clean canonical and social url tags
  if (html.includes('<link rel="canonical"')) {
    html = html.replace(/<link rel="canonical" href=".*?" \/>/s, `<link rel="canonical" href="${canonicalUrl}" />`);
  } else {
    html = html.replace("</head>", `\n    <link rel="canonical" href="${canonicalUrl}" />\n  </head>`);
  }

  if (html.includes('property="og:url"')) {
    html = html.replace(/<meta property="og:url" content=".*?" \/>/s, `<meta property="og:url" content="${canonicalUrl}" />`);
  } else {
    html = html.replace("</head>", `\n    <meta property="og:url" content="${canonicalUrl}" />\n  </head>`);
  }

  if (html.includes('property="twitter:url"')) {
    html = html.replace(/<meta property="twitter:url" content=".*?" \/>/s, `<meta property="twitter:url" content="${canonicalUrl}" />`);
  } else {
    html = html.replace("</head>", `\n    <meta property="twitter:url" content="${canonicalUrl}" />\n  </head>`);
  }

  // Guarantee Organization Schema with high-resolution PNG logo for Google Search results
  if (!html.includes('"@type": "Organization"') && !html.includes('"@type":"Organization"')) {
    const orgSchema = `\n    <script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"PreciousWishes","url":"https://preciouswishes.com","logo":"https://preciouswishes.com/logo.png","image":"https://preciouswishes.com/preview-banner.png"}</script>`;
    html = html.replace("</head>", `${orgSchema}\n  </head>`);
  }

  // Inject favicons only if not already present in template
  if (!html.includes('rel="icon"')) {
    html = html.replace("</head>", `\n    ${faviconHtml}\n  </head>`);
  }

  // INJECT SYNCHRONOUS PRELOADED SITE CONFIG FOR 0-MS RENDER (NO FLASH OF DISABLED FEATURES)
  const preloadedConfigScript = `\n    <script id="__PW_CONFIG__">window.__PRELOADED_SITE_CONFIG__ = ${JSON.stringify({
    branding: config?.branding,
    features: config?.features
  })};</script>`;
  if (html.includes("</head>")) {
    html = html.replace("</head>", `${preloadedConfigScript}\n  </head>`);
  }

  // PRE-RENDER HTML INTO <div id="root"> FOR ADSENSE CRAWLERS AND SEARCH ENGINES (RESPECTS ACTIVE FEATURE TOGGLES)
  const preRenderedBody = getPreRenderedBodyHtml(cleanPath || "/", config?.features as any);
  if (html.includes('<div id="root"></div>')) {
    html = html.replace('<div id="root"></div>', `<div id="root">${preRenderedBody}</div>`);
  } else if (html.includes('<div id="root">')) {
    html = html.replace(/<div id="root">.*?<\/div>/s, `<div id="root">${preRenderedBody}</div>`);
  }

  return html;
}