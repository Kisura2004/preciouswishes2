import { CATEGORY_CONTENT } from "../data/categoryContent";
import { BLOG_POSTS } from "../data/blogPosts";
import { FAQ_ITEMS } from "../data/faqItems";
import { ENGLISH_WISHES_DATABASE, ENGLISH_WISH_GROUPS } from "../data/wishesLibraryData";
import { SINHALA_WISHES, SINHALA_WISH_GROUPS, TAMIL_WISHES, TAMIL_WISH_GROUPS } from "../data/regionalWishes";
import { getMetadataForPath, ROUTE_METADATA, getStructuredDataForPath } from "./seoMetadata";
import { extractAndAnchorHeadings, getMatchingOccasionLink, isChristmasArticle } from "./articleUtils";

export interface SiteConfigFeatures {
  interactiveWishCardEnabled?: boolean;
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

// Route SEO Metadata Map (derived from unified seoMetadata system)
export const ROUTE_SEO: Record<string, { title: string; description: string }> = ROUTE_METADATA as any;

export function normalizeCategoryPath(pathStr: string): string | null {
  const clean = pathStr.replace(/^\//, '').replace(/\/+$/, '').toLowerCase();
  const catFromTemplates = clean.startsWith('templates/') ? clean.replace('templates/', '') : clean;
  const directKey = catFromTemplates.replace(/-cards$/, '');

  if (CATEGORY_CONTENT[directKey]) return directKey;

  const aliasMap: Record<string, string> = {
    'birthdays': 'birthday',
    'birthday-cards': 'birthday',
    'birthday-card': 'birthday',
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
    subtitle: "Create and send customized digital greeting cards for any occasion. Choose aesthetic templates, add music and wax seals, and share via private unlisted links in seconds.",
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
      { q: "Is this greeting card generator free?", a: "Standard 3D greeting cards, Quick Wish and Doodles are free with zero sign-up and no ads on shared card pages. PreciousWeddings offers bespoke digital wedding invitations at LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp." },
      { q: "How do shareable links work for sending greeting cards?", a: "When you finalize your card, we encode your design parameters into an ultra-short link. Anyone who taps the link sees an interactive 3D unboxing envelope animation directly in their browser without installing an app." },
      { q: "Do you store our personal messages or card data?", a: "Shared card data is stored solely to serve your private unlisted share link (marked noindex), is never sold, and is never publicly indexed. Legacy URL-encoded links also continue working directly in the browser." },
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
  "quick": {
    badge: "Instant Quick Wish Sender • Zero Sign-Up",
    h1: "Send a Quick Wish Online Free",
    subtitle: "Want to send a quick wish in 10 seconds? Pick a celebratory vibe, add a short note, and get an instant 3D gift-box link for WhatsApp, iMessage, or SMS. Standard cards, Quick Wish and Doodles are free with no sign-up.",
    lead: "PreciousWishes Quick Wish is built for spontaneous kindness. Celebrate birthdays with party horns, send good-luck confetti, or brighten a friend's afternoon with a 3D unwrapping gift box they can open right in their mobile browser.",
    wishes: [
      "Sending you a quick wish full of positive energy, sunshine, and smiles today!",
      "Quick reminder that you are doing amazingly well and someone is cheering you on today!",
      "Wishing you the happiest day ahead. Unwrap this little burst of confetti just for you!",
      "Good luck today! Sending bright energy, confidence, and victory confetti your way."
    ],
    etiquette: [
      { title: "One-Screen Instant Flow", desc: "Names are completely optional. Pick a vibe, personalize your wish, and copy a clean link immediately without logging in." },
      { title: "Built for Messaging Apps", desc: "Links open smoothly on iOS, Android, and desktop directly from WhatsApp, iMessage, SMS, Telegram, or Slack." }
    ],
    faqs: [
      { q: "How do I send a quick wish online on PreciousWishes?", a: "Go to PreciousWishes.com/quick, pick a vibe (Birthday, Cheer Up, Good Luck, Daily Sunshine, or Super Proud), customize your message, and copy your instant 3D wish link." },
      { q: "Is PreciousWishes Quick Wish free and without sign-up?", a: "Yes. Standard cards, Quick Wish and Doodles are free with no sign-up, and PreciousWeddings is LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp." }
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
      "You are doing so much better than you think you are. Be gentle with yourself today. Brighter moments and big belly laughs are right around the corner.",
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
    lead: "Big milestones, such as board exams, career interviews, auditions, or athletic tournaments, call for bold encouragement. Boost their confidence with celebratory brass fanfare and energetic good-luck blessings.",
    wishes: [
      "Sending you total confidence, razor-sharp focus, and unstoppable good luck! You have worked so hard, so go crush it!",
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
  },
  "wedding-invitations": {
    badge: "PreciousWeddings • 3D Digital Invites",
    h1: "3D Animated Wedding Invitations Online",
    subtitle: "Create an interactive 3D animated wedding invitation online and send your WhatsApp wedding invitation with RSVP, table seating, and venue directions via PreciousWeddings.",
    lead: "Modern couples deserve digital wedding invitations that feel just as ceremonial as engraved cotton stationery. With PreciousWeddings, guests tap your short WhatsApp link to break an animated wax seal, experience cultural or Western artwork, read ceremony timings, locate venues on Google Maps, and confirm their RSVP with seat tracking in seconds.",
    wishes: [
      "Together with our families, we joyfully invite you to share in our celebration of love, vows, and new beginnings.",
      "Your presence is the greatest blessing on our wedding day. Tap to open your invitation and confirm your seat.",
      "Save the date and join us for an unforgettable evening of music, warmth, and cherished memories.",
      "With hearts full of gratitude, we welcome you to witness the start of our forever together."
    ],
    etiquette: [
      { title: "Share Early via WhatsApp & Short Links", desc: "Send your digital wedding invitation 6 to 8 weeks ahead so guests can confirm attendance effortlessly from their phones." },
      { title: "Match Theme to Your Ceremony", desc: "Choose Kandyan, Traditional, Western, or Military aesthetics inside PreciousWeddings, or customize free 3D wedding cards in our Studio." }
    ],
    faqs: [
      { q: "How does the WhatsApp wedding invitation with RSVP work?", a: "PreciousWeddings generates a clean short link you can paste into WhatsApp. Guests open your 3D animated invitation in any browser and submit their RSVP instantly. PreciousWeddings is priced at LKR 2,500 for up to 100 guests on /weddings. More than 100 guests? Message us on WhatsApp." },
      { q: "Can I also design free 3D wedding greeting cards?", a: "Yes! Wedding greeting cards and congratulations cards in the PreciousWishes Studio are free with zero sign-up, while the full PreciousWeddings invitation, table seating, and RSVP management service on /weddings is LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp." }
    ]
  },
  "anniversary-wishes": {
    badge: "Interactive Anniversary Wishes Maker",
    h1: "Free 3D Anniversary Cards & Wishes Maker",
    subtitle: "Design free 3D anniversary cards online with our interactive anniversary wishes maker. Pair romantic stationery, wax-sealed envelopes, and acoustic melodies with zero sign-up.",
    lead: "Every shared year deserves more than a fleeting text message. Our interactive anniversary wishes maker lets you pair timeless serif typography, romantic evening watercolors, and gentle acoustic chimes inside a tactile 3D folding card that opens smoothly on any phone.",
    wishes: [
      "Every year beside you feels richer, kinder, and brighter than the one before. Happy Anniversary to my favorite person.",
      "Through quiet mornings and grand adventures, choosing you remains the easiest promise of my life.",
      "Wishing you both a milestone anniversary filled with laughter, gratitude, and many joyful decades ahead.",
      "Here is to another year of shared inside jokes, patient love, and building a life we adore."
    ],
    etiquette: [
      { title: "Recall One Specific Shared Moment", desc: "Mention a real memory from the past year, such as a favorite trip, quiet evening, or small kindness, to make your card feel deeply personal." },
      { title: "Pair Romance with Gentle Acoustics", desc: "Match twilight indigo or botanical ivory stationery with warm string or chime melodies for an unforgettable envelope reveal." }
    ],
    faqs: [
      { q: "Are all 3D anniversary cards completely free online?", a: "Yes! Every 3D anniversary card template, envelope animation, and romantic melody on PreciousWishes is 100% free with zero paywalls." },
      { q: "Can I customize anniversary cards with personal photos?", a: "Yes, launch any anniversary template in the Studio to add your own photos, stickers, and custom messages." }
    ]
  },
  "holiday-cards": {
    badge: "New Year 2027 and Seasonal Cards",
    h1: "Free Seasonal and New Year E-Cards",
    subtitle: "Send New Year 2027 and seasonal e-cards with animated wax-seal envelopes, calm melodies and instant WhatsApp short links. Standard 3D cards, Quick Wish and Doodles are free with zero sign-up, and PreciousWeddings invites are LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp.",
    lead: "Bridge distances across cities and time zones with New Year 2027 and seasonal greeting cards. Choose midnight navy letterpress or warm cotton ivory cardstock paired with calm chimes.",
    wishes: [
      "Happy New Year 2027. Wishing you fresh beginnings, good health and joyful days worth remembering.",
      "Here is to the quiet moments, the brave beginnings and the people who make every year worth celebrating.",
      "Sending warm wishes across the miles for a peaceful, bright season ahead.",
      "Thank you for making this past year so memorable. Wishing you every good thing in 2027."
    ],
    etiquette: [
      { title: "Send Across Time Zones Without Delays", desc: "Digital seasonal greeting cards arrive immediately on WhatsApp, iMessage or email with zero postage delays." },
      { title: "Explore the New Year 2027 Collection", desc: "Customize the Midnight Letterpress 2027 card and seasonal designs with calm chimes and animated wax seals." }
    ],
    faqs: [
      { q: "Are New Year and seasonal e-cards free?", a: "Yes. Design and share unlimited seasonal and New Year greeting cards for free with zero sign-up." },
      { q: "Do seasonal cards include animation and music?", a: "Yes, every card opens with an animated wax seal envelope and calm chimes." }
    ]
  }
};

export function getPreRenderedBodyHtml(cleanPath: string, _features?: SiteConfigFeatures): string {
  const p = cleanPath.toLowerCase();

  const headerNavLinks = [
    `<a href="/templates" style="color: #44403c; text-decoration: none;">Templates</a>`,
    `<a href="/weddings" style="color: #44403c; text-decoration: none;">Weddings</a>`,
    `<a href="/doodles" style="color: #be123c; font-weight: bold; text-decoration: none;">Doodles</a>`,
    `<a href="/quick" style="color: #92400e; font-weight: bold; text-decoration: none;">Quick Wish</a>`,
    `<a href="/templates/birthday" style="color: #44403c; text-decoration: none;">Birthday</a>`,
    `<a href="/templates/wedding" style="color: #44403c; text-decoration: none;">Wedding</a>`,
    `<a href="/wishes" style="color: #44403c; text-decoration: none;">Wishes</a>`,
    `<a href="/faq" style="color: #44403c; text-decoration: none;">FAQ</a>`,
    `<a href="/about" style="color: #44403c; text-decoration: none;">About</a>`,
    `<a href="/contact" style="color: #44403c; text-decoration: none;">Contact</a>`
  ].join("\n        ");

  // Helper header and footer for pre-rendered pages matching Navbar height
  const headerHtml = `
    <header style="height: 64px; border-bottom: 1px solid #e7e5e4; padding: 0 24px; background: #fafaf9; display: flex; justify-content: space-between; align-items: center; font-family: sans-serif;">
      <a href="/" style="font-size: 20px; font-weight: bold; color: #1c1917; text-decoration: none;">PreciousWishes</a>
      <nav style="display: flex; gap: 16px; font-size: 13px; flex-wrap: wrap;">
        ${headerNavLinks}
      </nav>
    </header>
  `;

  const footerQuickLinks = [
    `<li><a href="/doodles" style="color: #be123c; font-weight: bold;">Doodles Studio</a></li>`,
    `<li><a href="/quick" style="color: #92400e; font-weight: bold;">Send a Quick Wish</a></li>`,
    `<li><a href="/templates/birthday" style="color: #57534e;">Birthday Wishes E-Cards</a></li>`,
    `<li><a href="/templates/wedding" style="color: #57534e;">Wedding & Anniversary Cards</a></li>`,
    `<li><a href="/templates/thank-you" style="color: #57534e;">Thank You & Gratitude Cards</a></li>`,
    `<li><a href="/templates/get-well" style="color: #57534e;">Get Well Soon Cards</a></li>`
  ].join("\n            ");

  const footerHtml = `
    <footer style="border-top: 1px solid #e7e5e4; padding: 32px 24px; background: #f5f5f4; font-family: sans-serif; margin-top: 48px; color: #57534e; font-size: 13px;">
      <div style="max-width: 1000px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 24px;">
        <div>
          <h3 style="color: #1c1917; font-size: 16px; font-weight: bold; margin-bottom: 8px;">PreciousWishes</h3>
          <p style="max-width: 320px; font-size: 12px; line-height: 1.6;">Handcrafted 3D digital greeting cards, Quick Wish and Doodles are free with zero sign-up and no ads on shared card pages. PreciousWeddings offers bespoke digital wedding invitations.</p>
        </div>
        <div>
          <h4 style="color: #1c1917; font-size: 13px; font-weight: bold; margin-bottom: 8px;">Quick Links</h4>
          <ul style="list-style: none; padding: 0; margin: 0; line-height: 1.8;">
            ${footerQuickLinks}
            <li><a href="/templates/holidays" style="color: #57534e;">Seasonal Card Templates</a></li>
          </ul>
        </div>
        <div>
          <h4 style="color: #1c1917; font-size: 13px; font-weight: bold; margin-bottom: 8px;">Company & Legal</h4>
          <ul style="list-style: none; padding: 0; margin: 0; line-height: 1.8;">
            <li><a href="/about" style="color: #57534e;">About Us</a></li>
            <li><a href="/blog" style="color: #57534e;">Editorial Blog</a></li>
            <li><a href="/editorial-policy" style="color: #57534e;">Editorial Policy</a></li>
            <li><a href="/faq" style="color: #57534e;">Support FAQ</a></li>
            <li><a href="/contact" style="color: #57534e;">Contact Support</a></li>
            <li><a href="/privacy-policy" style="color: #57534e;">Privacy Policy</a></li>
            <li><a href="/terms-of-service" style="color: #57534e;">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      <div style="max-width: 1000px; margin: 24px auto 0; padding-top: 16px; border-top: 1px solid #e7e5e4; text-align: center; font-size: 11px; color: #a8a29e;">
        © 2026 PreciousWishes.com. All rights reserved. Free 3D greeting cards, Doodles, and PreciousWeddings.
      </div>
    </footer>
  `;

  // 1. HOME PAGE
  if (p === "" || p === "/") {
    return `
      ${headerHtml}
      <main style="max-width: 1400px; margin: 0 auto; padding: 40px 24px; font-family: sans-serif; color: #1c1917; line-height: 1.8;">
        <h1 style="font-size: 42px; font-weight: 300; letter-spacing: -0.5px; text-align: center; margin-bottom: 16px; font-family: serif;">
          Handcrafted Digital Greeting Cards
        </h1>
        <p style="font-size: 17px; color: #57534e; text-align: center; max-width: 800px; margin: 0 auto 36px; font-weight: 300;">
          PreciousWishes is a greeting card generator and online wish maker. Design personalized 3D folding cards, birthday wishes, congratulations cards and seasonal greetings with gentle ambient music and instant short links. Standard cards, Quick Wish and Doodles are free with zero sign-up, and PreciousWeddings invites are LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp.
        </p>

        <!-- TOP KEYWORD LANDING SHORTCUTS -->
        <section style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; margin-bottom: 40px;">
          <a href="/quick" style="display: block; padding: 20px; background: #fff; border: 1px solid #f59e0b; border-radius: 16px; text-decoration: none; color: inherit;">
            <h2 style="font-size: 17px; font-weight: bold; color: #b45309; margin-bottom: 6px;">🎁 Send a Quick Wish (10 Seconds)</h2>
            <p style="font-size: 13px; color: #78716c;">Send an instant 3D gift-box wish with party confetti, horns, and music. No sign-up needed.</p>
          </a>
          <a href="/wishes" style="display: block; padding: 20px; background: #fff; border: 1px solid #e7e5e4; border-radius: 16px; text-decoration: none; color: inherit;">
            <h2 style="font-size: 17px; font-weight: bold; color: #b45309; margin-bottom: 6px;">English Wishes Hub</h2>
            <p style="font-size: 13px; color: #78716c;">Browse 44 ready-to-use English messages for birthdays, thank you notes, anniversaries and New Year.</p>
          </a>
          <a href="/wishes/sinhala" style="display: block; padding: 20px; background: #fff; border: 1px solid #e7e5e4; border-radius: 16px; text-decoration: none; color: inherit;">
            <h2 style="font-size: 17px; font-weight: bold; color: #1c1917; margin-bottom: 6px;">Sinhala Wishes Hub</h2>
            <p style="font-size: 13px; color: #78716c;">Avurudu, Vesak, birthday, wedding and thank you wishes in Sinhala script with English meanings.</p>
          </a>
          <a href="/wishes/tamil" style="display: block; padding: 20px; background: #fff; border: 1px solid #e7e5e4; border-radius: 16px; text-decoration: none; color: inherit;">
            <h2 style="font-size: 17px; font-weight: bold; color: #1c1917; margin-bottom: 6px;">Tamil Wishes Hub</h2>
            <p style="font-size: 13px; color: #78716c;">Thai Pongal, Tamil New Year, birthday and wedding wishes in Tamil script with English meanings.</p>
          </a>
          <a href="/templates/birthday" style="display: block; padding: 20px; background: #fff; border: 1px solid #e7e5e4; border-radius: 16px; text-decoration: none; color: inherit;">
            <h2 style="font-size: 17px; font-weight: bold; color: #be123c; margin-bottom: 6px;">Birthday Card Templates</h2>
            <p style="font-size: 13px; color: #78716c;">Customize portrait birthday cards with gentle chimes and private share links.</p>
          </a>
          <a href="/templates/good-luck" style="display: block; padding: 20px; background: #fff; border: 1px solid #e7e5e4; border-radius: 16px; text-decoration: none; color: inherit;">
            <h2 style="font-size: 17px; font-weight: bold; color: #047857; margin-bottom: 6px;">Good Luck Cards</h2>
            <p style="font-size: 13px; color: #78716c;">Send encouragement for exams, interviews and new chapters.</p>
          </a>
          <a href="/templates/holidays" style="display: block; padding: 20px; background: #fff; border: 1px solid #e7e5e4; border-radius: 16px; text-decoration: none; color: inherit;">
            <h2 style="font-size: 17px; font-weight: bold; color: #1c1917; margin-bottom: 6px;">Seasonal and New Year Cards</h2>
            <p style="font-size: 13px; color: #78716c;">Explore the Midnight Letterpress 2027 card and seasonal designs.</p>
          </a>
          <a href="/weddings" style="display: block; padding: 20px; background: #fff; border: 1px solid #e7e5e4; border-radius: 16px; text-decoration: none; color: inherit;">
            <h2 style="font-size: 17px; font-weight: bold; color: #855522; margin-bottom: 6px;">PreciousWeddings</h2>
            <p style="font-size: 13px; color: #78716c;">Digital Sri Lankan wedding invitations with RSVP and venue maps, LKR 2,500 for up to 100 guests.</p>
          </a>
        </section>

        <section style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 16px; padding: 24px; margin-bottom: 40px;">
          <h2 style="font-size: 20px; font-weight: bold; margin-bottom: 12px; font-family: serif;">Popular Greeting Card Categories</h2>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 16px;">
            <div style="background: #fff; padding: 16px; border-radius: 12px; border: 1px solid #f5f5f4;">
              <h3 style="font-size: 16px; color: #e11d48; margin-bottom: 6px;">💖 Anniversary &amp; Love Cards</h3>
              <p style="font-size: 13px; color: #78716c;">Celebrate anniversaries and romantic milestones with floral watercolor art, rose-gold seals, and timeless love notes.</p>
              <a href="/templates/anniversary" style="font-size: 12px; color: #e11d48; font-weight: bold; text-decoration: none;">Browse Anniversary Cards →</a>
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
              <h3 style="font-size: 16px; color: #1c1917; margin-bottom: 6px;">New Year 2027 &amp; Seasonal Cards</h3>
              <p style="font-size: 13px; color: #78716c;">Send Midnight Letterpress 2027 and seasonal greeting cards with calm chimes and instant short links.</p>
              <a href="/templates/holidays" style="font-size: 12px; color: #b45309; font-weight: bold; text-decoration: none;">Browse Seasonal Cards →</a>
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

        <section style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 16px; padding: 28px; margin-bottom: 40px;">
          <h2 style="font-size: 22px; font-weight: bold; color: #1c1917; margin-bottom: 16px; font-family: serif;">Frequently Asked Questions</h2>
          <div style="display: flex; flex-direction: column; gap: 14px; font-size: 14px; color: #44403c;">
            <div>
              <h3 style="font-size: 16px; font-weight: bold; color: #1c1917; margin: 0 0 4px 0;">Is PreciousWishes free to use?</h3>
              <p style="margin: 0;">Standard 3D greeting cards, Quick Wish and Doodles are free with zero sign-up and no ads on shared card pages. PreciousWeddings (/weddings) offers bespoke digital wedding invitations at LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp.</p>
            </div>
            <div>
              <h3 style="font-size: 16px; font-weight: bold; color: #1c1917; margin: 0 0 4px 0;">Do recipients need an app or account?</h3>
              <p style="margin: 0;">No. Recipients simply tap your short link on WhatsApp, iMessage, SMS, or email to open the interactive 3D card directly in their browser.</p>
            </div>
            <div>
              <h3 style="font-size: 16px; font-weight: bold; color: #1c1917; margin: 0 0 4px 0;">How is card privacy handled?</h3>
              <p style="margin: 0;">Personal shared card links require no accounts, store card data solely to render your private unlisted link (marked noindex), and are never sold or publicly indexed.</p>
            </div>
          </div>
        </section>
      </main>
      ${footerHtml}
    `;
  }

  // 1c. KEYWORD LANDING PAGES (ALL HIGH-INTENT SEARCH ENGINES)
  const rawKwKey = p.replace(/^\//, "");
  const kwKey = rawKwKey === "wish" ? "wish-generator"
    : (rawKwKey === "quick-wish" || rawKwKey === "send-wish") ? "quick"
      : rawKwKey;
  if (KEYWORD_CONFIGS_SERVER[kwKey]) {
    const kw = KEYWORD_CONFIGS_SERVER[kwKey];

    return `
      ${headerHtml}
      
      
      
      <main style="min-height: 75vh; max-width: 1400px; margin: 0 auto; padding: 40px 24px; font-family: sans-serif; color: #1c1917; line-height: 1.8;">
        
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
          <span style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 4px 14px; border-radius: 99px;">${kwKey === 'wedding-invitations' ? '✓ LKR 2,500 for up to 100 guests' : '✓ Free Standard Cards'}</span>
          <span style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 4px 14px; border-radius: 99px;">✓ Instant Shareable Links</span>
          <span style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 4px 14px; border-radius: 99px;">✓ Private Unlisted Links</span>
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
            <span style="font-size: 10px; font-family: monospace; font-weight: bold; text-transform: uppercase; letter-spacing: 0.1em; color: #92400e; background: #fef3c7; padding: 4px 12px; border-radius: 99px;">Simple 3-Step Flow</span>
            <h2 style="font-size: 24px; font-weight: bold; font-family: serif; color: #1c1917; margin-top: 8px; margin-bottom: 6px;">How to Create &amp; Share in 3 Simple Steps</h2>
            <p style="font-size: 14px; color: #78716c; margin: 0;">${kwKey === 'wedding-invitations' ? 'Simple one-time pricing (LKR 2,500 for up to 100 guests), no guest app or login required.' : 'Zero friction, zero paywalls, and zero forced account registration.'}</p>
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
                <td style="padding: 12px 16px; color: #16a34a; font-weight: bold;">${kwKey === 'wedding-invitations' ? 'LKR 2,500 / 100 guests' : 'Free Standard Cards'}</td>
                <td style="padding: 12px 16px; color: #78716c;">$4.99/mo subscription</td>
                <td style="padding: 12px 16px; color: #78716c;">$5.00 to $8.50 per card</td>
              </tr>
              <tr style="border-bottom: 1px solid #f5f5f4;">
                <td style="padding: 12px 16px; font-weight: bold;">Delivery Speed</td>
                <td style="padding: 12px 16px; color: #16a34a; font-weight: bold;">Instant (&lt; 1s via Link)</td>
                <td style="padding: 12px 16px; color: #78716c;">Requires app install</td>
                <td style="padding: 12px 16px; color: #78716c;">3 to 7 days mail transit</td>
              </tr>
              <tr style="border-bottom: 1px solid #f5f5f4;">
                <td style="padding: 12px 16px; font-weight: bold;">Privacy</td>
                <td style="padding: 12px 16px; color: #16a34a; font-weight: bold;">Private Unlisted Links</td>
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

        <div style="text-align: center; margin-bottom: 40px; display: flex; flex-wrap: wrap; justify-content: center; gap: 12px;">
          ${kwKey === 'wedding-invitations'
        ? `<a href="/weddings" style="display: inline-block; background: #1c1917; color: #fff; padding: 16px 36px; border-radius: 99px; text-decoration: none; font-weight: bold; font-size: 16px;">Explore PreciousWeddings (LKR 2,500) →</a>
               <a href="https://wa.me/94783790678?text=Hi%20PreciousWeddings!%20I%20would%20like%20to%20enquire%20about%20a%20digital%20wedding%20invitation%20package%20(LKR%202%2C500%20for%20up%20to%20100%20guests)." target="_blank" rel="noopener noreferrer" style="display: inline-block; background: #25D366; color: #fff; padding: 16px 32px; border-radius: 99px; text-decoration: none; font-weight: bold; font-size: 16px;">Enquire on WhatsApp</a>`
        : `<a href="/${kwKey}" style="display: inline-block; background: #1c1917; color: #fff; padding: 16px 36px; border-radius: 99px; text-decoration: none; font-weight: bold; font-size: 16px;">Launch Free ${kw.h1} Tool Now →</a>`}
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
        <p style="font-size: 16px; color: #57534e; text-align: center; margin-bottom: 32px;">Restoring warmth, tactile craft and simple private sharing to online greeting cards.</p>

        <section style="margin-bottom: 32px;">
          <h2 style="font-size: 22px; font-weight: bold; font-family: serif; margin-bottom: 12px;">Our Story &amp; Philosophy</h2>
          <p>The physical greeting card is a cherished way to mark birthdays, anniversaries, gratitude and hard days. Online cards often lost that feeling behind popups, accounts and crowded pages. PreciousWishes combines 3D envelope physics, gentle browser-generated audio and clean private links so sending a note online feels deliberate and personal.</p>
        </section>

        <section style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 16px; padding: 24px; margin-bottom: 32px;">
          <h2 style="font-size: 20px; font-weight: bold; font-family: serif; margin-bottom: 16px;">Core Pillars</h2>
          <ul style="padding-left: 20px; line-height: 2;">
            <li><strong>Zero-Signup Privacy:</strong> No user accounts required. Shared card links stay unlisted and marked noindex, nofollow.</li>
            <li><strong>Three.js 3D Envelope Physics:</strong> Folding card and wax seal opening rendered in the browser with no app download.</li>
            <li><strong>Procedural Web Audio:</strong> Gentle chimes and melodies generated directly in the browser with no audio trackers.</li>
            <li><strong>Simple Access:</strong> Standard cards, Quick Wish and Doodles are free. PreciousWeddings invitations on /weddings are LKR 2,500 for up to 100 guests.</li>
          </ul>
        </section>

        <section id="creator" style="background: #ffffff; border: 1px solid #e7e5e4; border-radius: 16px; padding: 28px; margin-bottom: 32px;">
          <h2 style="font-size: 24px; font-weight: bold; font-family: serif; margin-bottom: 8px;">About the Creator</h2>
          <p style="font-size: 13px; color: #57534e; margin-top: 0;"><strong>Kisura N. Wijeweera</strong> · Independent Software Developer &amp; Designer · [KISURA: add your city], Sri Lanka</p>

          <h3 style="font-size: 18px; font-weight: bold; font-family: serif; margin-top: 20px; margin-bottom: 8px;">Who runs PreciousWishes</h3>
          <p>My name is <strong>Kisura N. Wijeweera</strong>, and I am an independent software developer and designer living in [KISURA: add your city], Sri Lanka. PreciousWishes is a solo project. There is no large agency, investor board or separate editorial department behind it. I design the card layouts, write the code, publish the articles, test the mobile experience and answer reader messages myself.</p>
          <p>[KISURA: add 2 or 3 sentences about your background, what you study or work on, and what led you to build web tools.]</p>

          <h3 style="font-size: 18px; font-weight: bold; font-family: serif; margin-top: 20px; margin-bottom: 8px;">Why I built it</h3>
          <p>Sending a greeting card online often felt frustrating. Many card sites asked people to register an account, hand over contact lists or click through noisy popups just to say happy birthday or thank you. PreciousWishes started as a simpler alternative where anyone can open the page, write a genuine note, pick a thoughtful design and share a private link on WhatsApp, iMessage or SMS within a minute.</p>
          <p>[KISURA: add your story here about the first card, person or moment that inspired PreciousWishes.]</p>

          <h3 style="font-size: 18px; font-weight: bold; font-family: serif; margin-top: 20px; margin-bottom: 8px;">How templates and articles are made</h3>
          <p>Every card template is built directly in code using React, TypeScript, Tailwind CSS and custom SVG and CSS styling. The envelope opening motion uses real-time 3D rendering with Three.js, and the chimes and background melodies are generated in the browser with the Web Audio API rather than heavy external audio trackers. Before a new card goes live, I check how the typography, margins, contrast and buttons look on narrow phones and wider desktop screens.</p>
          <p>The articles and wording guides in the blog are written from scratch by me. That includes English wishes alongside Sri Lankan occasion pages in Sinhala and Tamil, such as Avurudu, Vesak and Thai Pongal notes. I aim for plain, warm language that reads like something a real person would actually send to family or a friend. [KISURA: add anything about how you draft or double-check Sinhala, Tamil or English wording.]</p>

          <h3 style="font-size: 18px; font-weight: bold; font-family: serif; margin-top: 20px; margin-bottom: 8px;">How sharing and privacy work</h3>
          <p>You do not need an account, password or email address to make or open a standard card. When you finish a card, PreciousWishes creates a short, unlisted <code>/c/</code> link. Shared card pages carry <code>noindex, nofollow</code> instructions in both HTML meta tags and HTTP headers so search engines keep personal notes out of public results. Legacy URL-encoded links also continue working directly in the browser.</p>
          <p>Shared card data is stored solely to render your private link and is never sold. There are no ads on shared card pages, and PreciousWeddings invitations on <code>/weddings</code> remain ad-free. Public browsing pages may show Google AdSense ads to help cover hosting and keep the card studio free for everyone. Read the full details on our <a href="/privacy-policy" style="color: #92400e; font-weight: bold;">Privacy Policy</a> page.</p>

          <h3 style="font-size: 18px; font-weight: bold; font-family: serif; margin-top: 20px; margin-bottom: 8px;">How to get in touch</h3>
          <p>If you spot a bug, want to suggest a template or language, need help with a PreciousWeddings invitation or have a privacy question, email me directly at <a href="mailto:hello@preciouswishes.com" style="color: #92400e; font-weight: bold;">hello@preciouswishes.com</a>, message me on WhatsApp at <a href="https://wa.me/94783790678" target="_blank" rel="noopener noreferrer" style="color: #92400e; font-weight: bold;">+94 78 379 0678</a>, or find my public work on <a href="https://github.com/Kisura2004" target="_blank" rel="noopener noreferrer" style="color: #92400e; font-weight: bold;">GitHub</a>. You can also visit the <a href="/contact" style="color: #92400e; font-weight: bold;">Contact page</a> for more details.</p>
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

      if (currentPost) {
        const { htmlWithAnchors, headings } = extractAndAnchorHeadings(currentPost.content);
        const isHolidayGuide = isChristmasArticle(currentPost);
        const relatedPosts = BLOG_POSTS.filter((p) => currentPost.relatedSlugs.includes(p.slug)).slice(0, 4);
        const matchingPage = getMatchingOccasionLink(currentPost);
        return `
          ${headerHtml}

          <style>
            .ssr-article h2 { font-family: Georgia, serif; font-size: 24px; color: #1c1917; margin: 32px 0 12px; border-bottom: 1px solid #e7e5e4; padding-bottom: 8px; }
            .ssr-article h3 { font-family: Georgia, serif; font-size: 19px; color: #292524; margin: 22px 0 8px; }
            .ssr-article p { margin: 0 0 16px; color: #44403c; line-height: 1.8; }
            .ssr-article p.lead { font-size: 17px; color: #292524; }
            .ssr-article ul, .ssr-article ol { padding-left: 22px; margin: 12px 0 18px; }
            .ssr-article li { margin-bottom: 8px; line-height: 1.75; }
            .ssr-article a { color: #9a3412; font-weight: 600; text-decoration: underline; }
            .ssr-article blockquote { border-left: 4px solid #d97706; background: #fffbeb; padding: 14px 18px; margin: 18px 0; border-radius: 0 12px 12px 0; font-style: italic; }
            .ssr-article .editorial-callout, .ssr-article .editorial-callout-warm { background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 16px; padding: 18px 20px; margin: 20px 0; }
            .ssr-article .editorial-callout-warm { background: #fffbeb; border-color: #fde68a; }
            .ssr-article .editorial-callout-title { font-size: 11px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.08em; color: #9a3412; margin-bottom: 8px; }
            .ssr-article .wish-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; margin: 18px 0; }
            .ssr-article .wish-card { background: #fff; border: 1px solid #e7e5e4; border-radius: 12px; padding: 14px 16px; }
            .ssr-article .wish-card-label { font-size: 11px; font-weight: bold; text-transform: uppercase; color: #b45309; margin-bottom: 6px; }
            .ssr-article table { width: 100%; border-collapse: collapse; margin: 18px 0; font-size: 14px; }
            .ssr-article th, .ssr-article td { border: 1px solid #e7e5e4; padding: 10px 12px; text-align: left; }
            .ssr-article th { background: #f5f5f4; font-weight: 600; }
          </style>

          <main style="max-width: 820px; margin: 0 auto; padding: 40px 20px; font-family: sans-serif; color: #1c1917; line-height: 1.8;">
            <div style="font-size: 11px; font-weight: bold; color: ${isHolidayGuide ? '#b91c1c' : '#b45309'}; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 8px;">
              ${currentPost.category}
            </div>
            <h1 style="font-size: 36px; font-weight: 300; font-family: serif; margin-bottom: 12px; line-height: 1.25;">
              ${currentPost.title}
            </h1>
            <p style="font-size: 15px; color: #57534e; margin-bottom: 14px;">${currentPost.description}</p>
            <div style="font-size: 13px; color: #78716c; margin-bottom: 24px; border-bottom: 1px solid #e7e5e4; padding-bottom: 16px;">
              By <a href="/editorial-policy#author-bio" style="color: #92400e; font-weight: bold; text-decoration: underline;">${currentPost.author}</a> • ${currentPost.date} • ${currentPost.readTime}
            </div>

            ${headings.length >= 2 ? `
              <nav aria-label="In this guide" style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 14px; padding: 18px 20px; margin-bottom: 28px;">
                <div style="font-size: 11px; font-weight: bold; text-transform: uppercase; letter-spacing: 0.08em; color: #78716c; margin-bottom: 8px;">In This Guide</div>
                <ol style="margin: 0; padding-left: 18px; font-size: 13px; line-height: 1.7;">
                  ${headings.map(h => `<li><a href="#${h.id}" style="color: #44403c; text-decoration: none; font-weight: 600;">${h.text}</a></li>`).join('')}
                </ol>
              </nav>
            ` : ''}

            <article class="ssr-article" style="font-size: 15px; color: #374151; line-height: 1.8;">
              ${htmlWithAnchors}
            </article>

            <!-- AUTHOR BIO BOX -->
            <div style="margin-top: 40px; padding: 24px; background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 16px;">
              <h3 style="font-size: 15px; font-weight: bold; color: #1c1917; margin: 0 0 6px 0;">Written by <a href="/editorial-policy#author-bio" style="color: #92400e; text-decoration: underline;">${currentPost.author}</a></h3>
              <p style="font-size: 13px; color: #6b7280; margin: 0; line-height: 1.6;">Independent software developer and designer in Sri Lanka who builds PreciousWishes, designs its card templates and writes its guides. <a href="/editorial-policy#author-bio" style="color: #92400e; font-weight: 600; text-decoration: underline;">Read full bio and editorial policy.</a></p>
            </div>

            ${relatedPosts.length > 0 ? `
              <section style="margin-top: 36px; border-top: 1px solid #e7e5e4; padding-top: 28px;">
                <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 16px;">
                  <h2 style="font-size: 18px; font-weight: bold; font-family: serif; color: #1c1917; margin: 0;">Related articles</h2>
                  <a href="${matchingPage.href}" style="font-size: 13px; color: #92400e; font-weight: bold; text-decoration: underline;">${matchingPage.label} &rarr;</a>
                </div>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px;">
                  ${relatedPosts.map(rel => `
                    <a href="/blog/${rel.slug}" style="display: block; padding: 16px; background: #fff; border: 1px solid #e7e5e4; border-radius: 14px; text-decoration: none; color: inherit;">
                      <div style="font-size: 10px; font-family: monospace; font-weight: bold; text-transform: uppercase; color: #78716c; margin-bottom: 4px;">${rel.category}</div>
                      <div style="font-size: 14px; font-weight: bold; color: #1c1917; line-height: 1.4;">${rel.title}</div>
                    </a>
                  `).join('')}
                </div>
              </section>
            ` : ''}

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
              <a href="${isHolidayGuide ? '/templates/holidays' : '/create'}" style="display: inline-block; background: #1c1917; color: #fff; padding: 14px 32px; border-radius: 99px; text-decoration: none; font-weight: bold; font-size: 15px;">${isHolidayGuide ? 'Browse Seasonal Cards →' : 'Create a Free 3D E-Card Now →'}</a>
            </div>
          </main>
          ${footerHtml}
        `;
      }
    }

    // BLOG DIRECTORY
    const activePosts = BLOG_POSTS;

    return `
      ${headerHtml}
      <main style="max-width: 1000px; margin: 0 auto; padding: 40px 20px; font-family: sans-serif; color: #1c1917; line-height: 1.7;">
        <div style="text-align: center; margin-bottom: 32px;">
          <span style="font-size: 11px; font-family: monospace; font-weight: bold; text-transform: uppercase; color: #ea580c; background: #fff7ed; padding: 4px 14px; border-radius: 99px; border: 1px solid #ffedd5;">Editorial Publications</span>
          <h1 style="font-size: 38px; font-weight: 300; font-family: serif; margin-top: 10px; margin-bottom: 10px;">The PreciousWishes Blog</h1>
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
    const resolvedH1 =
      p === '/birthday-wishes'
        ? 'Birthday Wishes &amp; 3D E-Card Maker'
        : p === '/templates/birthday'
          ? 'Birthday Greeting Card Templates'
          : catData.title;

    return `
      ${headerHtml}

      <main style="min-height: 75vh; max-width: 1400px; margin: 0 auto; padding: 40px 24px; font-family: sans-serif; color: #1c1917; line-height: 1.8;">
        
        <div style="text-align: center; margin-bottom: 20px;">
          <span style="display: inline-block; background: #fff7ed; color: #ea580c; border: 1px solid #ffedd5; font-size: 11px; font-weight: bold; padding: 6px 18px; border-radius: 99px; text-transform: uppercase; letter-spacing: 0.08em;">Handcrafted Digital Stationery</span>
        </div>

        <h1 style="font-size: 40px; font-weight: 300; font-family: serif; text-align: center; margin-bottom: 12px; color: #1c1917; line-height: 1.2;">
          ${resolvedH1}
        </h1>

        <p style="font-size: 17px; color: #57534e; text-align: center; max-width: 800px; margin: 0 auto 32px;">
          ${catData.tagline}
        </p>

        <!-- TRUST MARKERS -->
        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-bottom: 40px; font-size: 12px; font-weight: bold; color: #15803d;">
          <span style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 4px 14px; border-radius: 99px;">✓ Free Standard Cards</span>
          <span style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 4px 14px; border-radius: 99px;">✓ 3D Unboxing Envelopes</span>
          <span style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 4px 14px; border-radius: 99px;">✓ Procedural Acoustic Music</span>
          <span style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 4px 14px; border-radius: 99px;">✓ Zero Sign-Up Required</span>
        </div>

        <!-- EDITORIAL ESSAY SECTION -->
        <section style="background: #fff; border: 1px solid #e7e5e4; border-radius: 24px; padding: 36px; margin-bottom: 40px;">
          <h2 style="font-size: 24px; font-weight: bold; font-family: serif; color: #1c1917; margin-bottom: 16px;">The Cultural &amp; Emotional Meaning of ${catData.title}</h2>
          <div style="font-size: 15px; color: #44403c; line-height: 1.8; display: flex; flex-direction: column; gap: 16px;">
            <p style="margin: 0;">Explore free interactive 3D ${catData.id} card templates crafted for effortless customization in the PreciousWishes Studio. Personalize typography, cotton-paper textures, curated stickers, and acoustic melodies, then share your animated wax-seal envelope via an instant short link with zero sign-up or fees.</p>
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
            <h2 style="font-size: 24px; font-weight: bold; font-family: serif; color: #1c1917; margin-top: 8px; margin-bottom: 6px;">${catData.wishes.length} Curated Wishes &amp; Quotes for ${catData.title}</h2>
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

        ${catData.extendedGuide ? `
        <!-- OCCASION-SPECIFIC GUIDANCE (700 TO 900 WORD EDITORIAL SECTION WITH PLACEHOLDERS) -->
        <section style="background: #fff; border: 1px solid #e7e5e4; border-radius: 24px; padding: 36px; margin-bottom: 40px;">
          <h2 style="font-size: 24px; font-weight: bold; font-family: serif; color: #1c1917; margin-bottom: 8px;">${catData.extendedGuide.heading}</h2>
          <p style="font-size: 14px; color: #57534e; margin: 0 0 20px 0; line-height: 1.7;">${catData.extendedGuide.intro}</p>
          <div style="display: flex; flex-direction: column; gap: 16px;">
            ${catData.extendedGuide.sections.map(sec => `
              <div style="background: #fffbeb; border: 1px solid #fde68a; border-radius: 16px; padding: 20px;">
                <h3 style="font-size: 16px; font-weight: bold; font-family: serif; color: #1c1917; margin: 0 0 6px 0;">${sec.title}</h3>
                <p style="font-size: 14px; color: #44403c; margin: 0; line-height: 1.7;">${sec.body}</p>
              </div>
            `).join('')}
          </div>
        </section>
        ` : ''}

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
          <a href="/create" style="display: inline-block; background: #1c1917; color: #fff; padding: 16px 36px; border-radius: 99px; text-decoration: none; font-weight: bold; font-size: 16px;">Customize ${catData.title} in 3D Studio →</a>
        </div>
      </main>
      ${footerHtml}
    `;
  }

  // TEMPLATES MASTER DIRECTORY
  if (p === "/templates") {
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
    const seenSlugs = new Set<string>();
    const canonicalCats = Object.values(CATEGORY_CONTENT).filter((cat) => {
      const slug = canonicalCatMap[cat.id] || cat.id;
      if (seenSlugs.has(slug)) return false;
      seenSlugs.add(slug);
      return true;
    });
    return `
      ${headerHtml}
      <main style="min-height: 75vh; max-width: 1400px; margin: 0 auto; padding: 40px 24px; font-family: sans-serif; color: #1c1917; line-height: 1.8;">
        <div style="text-align: center; margin-bottom: 36px;">
          <span style="font-size: 11px; font-family: monospace; font-weight: bold; text-transform: uppercase; color: #ea580c; background: #fff7ed; padding: 4px 14px; border-radius: 99px; border: 1px solid #ffedd5;">Complete Collection</span>
          <h1 style="font-size: 40px; font-weight: 300; font-family: serif; margin-top: 10px; margin-bottom: 12px;">Greeting Card Templates</h1>
          <p style="font-size: 16px; color: #57534e; max-width: 760px; margin: 0 auto;">Browse handcrafted 3D folding digital greeting card templates across all 12 curated categories. Free with ambient music, wax seals, and instant short links.</p>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px;">
          ${canonicalCats.map(cat => {
      const slug = canonicalCatMap[cat.id] || cat.id;
      return `
            <div style="border: 1px solid #e7e5e4; border-radius: 20px; padding: 24px; background: #fff; display: flex; flex-direction: column; justify-content: space-between;">
              <div>
                <span style="font-size: 10px; font-weight: bold; color: #ea580c; text-transform: uppercase; background: #fff7ed; padding: 3px 8px; border-radius: 6px;">${slug}</span>
                <h2 style="font-size: 19px; font-weight: bold; font-family: serif; margin: 12px 0 8px 0; color: #1c1917;">${cat.title}</h2>
                <p style="font-size: 13px; color: #6b7280; line-height: 1.6; margin-bottom: 16px;">${cat.tagline}</p>
              </div>
              <div style="display: flex; gap: 8px;">
                <a href="/templates/${slug}" style="display: inline-block; padding: 8px 16px; background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 10px; color: #1c1917; text-decoration: none; font-size: 12px; font-weight: bold;">Explore Wishes →</a>
                <a href="/create" style="display: inline-block; padding: 8px 16px; background: #1c1917; border-radius: 10px; color: #fff; text-decoration: none; font-size: 12px; font-weight: bold;">Customize →</a>
              </div>
            </div>
          `;
    }).join('')}
        </div>
        <div style="margin-top: 24px; text-align: center; font-size: 13px; color: #57534e; display: flex; flex-wrap: wrap; justify-content: center; gap: 16px;">
          <a href="/wishes" style="color: #44403c;">English Wishes Hub</a>
          <a href="/wishes/sinhala" style="color: #44403c;">Sinhala Wishes</a>
          <a href="/wishes/tamil" style="color: #44403c;">Tamil Wishes</a>
          <a href="/templates/birthday" style="color: #44403c;">Birthday Cards</a>
          <a href="/templates/good-luck" style="color: #44403c;">Good Luck Cards</a>
          <a href="/templates/holidays" style="color: #44403c;">Seasonal Cards</a>
          <a href="/quick" style="color: #44403c;">Quick Wish</a>
        </div>
      </main>
      ${footerHtml}
    `;
  }

  // 4. FAQ PAGE (synced to exact 13 visible FAQ items via shared FAQ_ITEMS)
  if (p === "/faq") {
    return `
      ${headerHtml}

      <main style="max-width: 800px; margin: 0 auto; padding: 40px 20px; font-family: sans-serif; color: #1c1917; line-height: 1.8;">
        <h1 style="font-size: 36px; font-weight: 300; text-align: center; font-family: serif; margin-bottom: 16px;">Support Help Center</h1>
        <p style="font-size: 16px; color: #57534e; text-align: center; margin-bottom: 32px;">Find answers to common questions about digital e-cards, 3D envelope physics, custom music, and instant sharing.</p>

        <section style="display: flex; flex-direction: column; gap: 16px;">
          ${FAQ_ITEMS.map(item => `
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
        <h1 style="font-size: 36px; font-weight: 300; text-align: center; font-family: serif; margin-bottom: 16px;">Get in Touch</h1>
        <p style="font-size: 16px; color: #57534e; text-align: center; margin-bottom: 32px;">PreciousWishes is run directly by Kisura N. Wijeweera in Sri Lanka. Whether you have a question about a card link, want to report a technical problem or need a PreciousWeddings invitation, you can email or message on WhatsApp.</p>

        <section style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 16px; padding: 24px; margin-bottom: 24px;">
          <h2 style="font-size: 20px; font-weight: bold; font-family: serif; margin-bottom: 12px;">Contact Details</h2>
          <p><strong>Email:</strong> <a href="mailto:hello@preciouswishes.com" style="color: #92400e; font-weight: bold;">hello@preciouswishes.com</a></p>
          <p><strong>WhatsApp &amp; Phone:</strong> <a href="https://wa.me/94783790678" target="_blank" rel="noopener noreferrer" style="color: #92400e; font-weight: bold;">+94 78 379 0678</a></p>
          <p><strong>Location:</strong> [KISURA: add your city], Sri Lanka (Sri Lanka Standard Time, UTC+5:30)</p>
          <p><strong>Usual Response Time:</strong> [KISURA: confirm your usual reply time, for example 1 to 2 business days]</p>
        </section>

        <section style="background: #ffffff; border: 1px solid #e7e5e4; border-radius: 16px; padding: 24px; margin-bottom: 24px;">
          <h2 style="font-size: 20px; font-weight: bold; font-family: serif; margin-bottom: 12px;">How I Can Help</h2>
          <p>Every message goes directly to the person who builds and maintains the site. There is no automated ticket wall or outsourced call centre. I am happy to hear from readers, senders and couples planning a celebration.</p>
          <ul style="padding-left: 20px; line-height: 1.9;">
            <li>Questions about creating, saving or opening a shared <code>/c/</code> card link</li>
            <li>Bug reports, audio issues or layout glitches on phones and desktops</li>
            <li>Suggestions for new templates, stickers, music tracks or Sinhala and Tamil wishes</li>
            <li>PreciousWeddings digital wedding invitation enquiries (LKR 2,500 for up to 100 guests, or custom guest counts on WhatsApp)</li>
            <li>Corrections to articles or wishes, privacy questions and link removal requests</li>
            <li>Direct advertising or partnership enquiries</li>
          </ul>
          <p>When writing about a technical problem or a card link, please mention your device, browser and the approximate time it happened so I can reproduce and fix it faster. If you want to delete a specific shared card, include the exact <code>/c/</code> link in your message.</p>
          <p>For PreciousWeddings enquiries, share your wedding date, preferred invitation style (Kandyan, Traditional, Western or Military) and approximate guest count. You can also browse our <a href="/weddings" style="color: #92400e; font-weight: bold;">PreciousWeddings page</a> first to see how invitations and private RSVP work. For general policy details, visit our <a href="/privacy-policy" style="color: #92400e; font-weight: bold;">Privacy Policy</a> or <a href="/editorial-policy" style="color: #92400e; font-weight: bold;">Editorial Policy</a>.</p>
          <p>For quick answers about free cards, audio uploads and wedding pricing, visit the <a href="/faq" style="color: #92400e; font-weight: bold;">FAQ page</a>.</p>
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
        <h1 style="font-size: 36px; font-weight: 300; text-align: center; font-family: serif; margin-bottom: 16px;">Transparent Pricing. Free Cards &amp; Bespoke Weddings.</h1>
        <p style="font-size: 16px; color: #57534e; text-align: center; margin-bottom: 32px;">Standard 3D greeting cards, Quick Wish and Doodles are free with zero sign-up and no ads on shared card pages. PreciousWeddings bespoke digital wedding invitations are LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp.</p>

        <section style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 16px; padding: 24px;">
          <h2 style="font-size: 20px; font-weight: bold; font-family: serif; margin-bottom: 12px;">Pricing Summary</h2>
          <ul style="padding-left: 20px; line-height: 2;">
            <li>Standard 3D Greeting Cards &amp; Quick Wish: Free ($0), zero sign-up, no ads on shared card pages</li>
            <li>Doodles (/doodles): Free to draw and share with zero sign-up</li>
            <li>PreciousWeddings Digital Wedding Invitations (/weddings): LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp.</li>
            <li>Shared card data is stored solely to render private unlisted share links (noindex) and never sold</li>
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
        <p style="font-size: 12px; color: #78716c; margin-bottom: 24px;">Last Updated: January 2, 2027 • Applies to: preciouswishes.com</p>

        <div style="background: #fef3c7; border: 1px solid #fde68a; border-radius: 12px; padding: 16px; margin-bottom: 24px;">
          <strong style="color: #92400e; font-size: 13px;">Our Core Privacy Commitment:</strong>
          <p style="font-size: 12px; color: #78350f; margin: 4px 0 0 0; line-height: 1.5;">PreciousWishes requires no accounts and never sells personal information. Shared card data is stored solely to render your private unlisted share link (noindex) and is never publicly indexed. There are no ads on shared card pages, and PreciousWeddings invitations are ad-free.</p>
        </div>

        <h2 style="font-size: 18px; font-weight: bold; margin-top: 24px; color: #1c1917;">1. Zero Registration &amp; Private Share Links</h2>
        <p>PreciousWishes does not require registration, passwords, or personal profiles. When you generate a short share link, card data is stored solely to render that private, unlisted link (marked noindex so search engines exclude it), is never sold, and is never publicly indexed. Anonymous, non-personal confirmation tokens and timestamps are temporarily stored in Supabase solely to verify Doodles share requests.</p>

        <h2 style="font-size: 18px; font-weight: bold; margin-top: 24px; color: #1c1917;">2. Google AdSense and advertising cookies</h2>
        <p>There are no ads on shared card pages, and PreciousWeddings invitations on /weddings are ad-free. On public pages where advertising is enabled, the following applies:</p>
        <ul style="padding-left: 20px; line-height: 1.8;">
          <li>Third party vendors, including Google, use cookies to serve ads based on a user's prior visits to this website or other websites.</li>
          <li>Google's use of advertising cookies enables it and its partners to serve ads based on visits to this site and other sites.</li>
          <li>Users can opt out of personalised advertising at <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" style="color: #b45309; font-weight: bold;">https://adssettings.google.com</a> or <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer" style="color: #b45309; font-weight: bold;">www.aboutads.info</a>.</li>
        </ul>

        <h2 style="font-size: 18px; font-weight: bold; margin-top: 24px; color: #1c1917;">3. European GDPR &amp; California CCPA Rights</h2>
        <p>Users in the European Economic Area (EEA), UK, and California are entitled to clear data rights under the GDPR and CCPA. Because PreciousWishes does not store personal card records, usernames, or contact directories, no personal profile databases exist to be sold, tracked, or monetized.</p>

        <h2 style="font-size: 18px; font-weight: bold; margin-top: 24px; color: #1c1917;">4. Safe Browsing &amp; Contact</h2>
        <p>PreciousWishes adheres strictly to Google Safe Browsing quality guidelines. We never prompt executable downloads (.exe, .apk) or run intrusive trackers. For inquiries, contact <strong>hello@preciouswishes.com</strong>.</p>
      </main>
      ${footerHtml}
    `;
  }

  // 8. TERMS OF SERVICE
  if (p === "/terms-of-service" || p === "/terms") {
    return `
      ${headerHtml}
      <main style="min-height: 75vh; max-width: 800px; margin: 0 auto; padding: 40px 20px; font-family: sans-serif; color: #1c1917; line-height: 1.8; font-size: 14px;">
        <h1 style="font-size: 32px; font-weight: 300; font-family: serif; margin-bottom: 16px;">Terms of Service &amp; User Agreement</h1>
        <p style="font-size: 12px; color: #78716c; margin-bottom: 24px;">Last Updated: January 2, 2027</p>

        <h2 style="font-size: 18px; font-weight: bold; margin-top: 20px;">1. Agreement to Terms</h2>
        <p>By accessing and using PreciousWishes.com, you agree to comply with these Terms of Service and applicable laws. PreciousWishes provides digital e-card creation tools for personal, non-commercial, non-profit, and celebratory communications.</p>

        <h2 style="font-size: 18px; font-weight: bold; margin-top: 20px;">2. Pricing &amp; Advertising Support Model</h2>
        <p>Standard card templates, audio chimes, Doodles and viewing shared cards on PreciousWishes are free of charge with no ads on shared card pages. PreciousWeddings digital wedding invitations are LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp.</p>

        <h2 style="font-size: 18px; font-weight: bold; margin-top: 20px;">3. Intellectual Property Rights &amp; Limited License</h2>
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
        <p style="font-size: 12px; color: #78716c; margin-bottom: 24px;">Last Reviewed: January 2027 • Editorial Version 2.9</p>

        <section id="author-bio" style="background: #ffffff; border: 1px solid #e7e5e4; border-radius: 16px; padding: 24px; margin-bottom: 28px;">
          <h2 style="font-size: 20px; font-weight: bold; font-family: serif; margin: 0 0 6px 0;">Author Bio: Kisura N. Wijeweera</h2>
          <p style="font-size: 12px; color: #78716c; margin: 0 0 10px 0;">Founder, Developer &amp; Writer · [KISURA: add your city], Sri Lanka</p>
          <p>Kisura N. Wijeweera is an independent software developer and designer in Sri Lanka who builds PreciousWishes, designs its card templates and writes the blog guides and wishes libraries. [KISURA: add 2 or 3 personal details about your background, studies or interests.]</p>
          <p style="font-size: 13px; margin-bottom: 0;"><a href="/about#creator" style="color: #92400e; font-weight: bold;">Read more on About</a> · <a href="https://github.com/Kisura2004" target="_blank" rel="noopener noreferrer" style="color: #44403c;">GitHub</a> · <a href="mailto:hello@preciouswishes.com" style="color: #44403c;">hello@preciouswishes.com</a></p>
        </section>

        <h2 style="font-size: 18px; font-weight: bold; margin-top: 20px;">1. Who Writes and Maintains PreciousWishes</h2>
        <p>PreciousWishes is written, designed and maintained by one person: Kisura N. Wijeweera. There is no anonymous content farm or invented editorial staff. Every article, template, wish library and wording guide on the site is published directly by Kisura, with a focus on clear, warm, practical writing that sounds like something you would genuinely send to someone you care about.</p>
        <p>For cultural and multilingual pages, such as the English, Sinhala and Tamil wishes libraries, clarity and natural phrasing matter more than word count. [KISURA: add a line on who helps double-check Sinhala or Tamil wording, if anyone, or say if you review it yourself.]</p>

        <h2 style="font-size: 18px; font-weight: bold; margin-top: 20px;">2. How Content Is Checked Before Publishing</h2>
        <p>Before a new article, wish page or card template goes live, it goes through a straightforward manual checklist:</p>
        <ul style="padding-left: 20px; line-height: 1.9;">
          <li><strong>Originality and plain wording:</strong> Articles and example messages are written from scratch without copying copyrighted poems or recycled text.</li>
          <li><strong>Accuracy of dates, links and facts:</strong> Occasion dates, pricing notes (such as PreciousWeddings at LKR 2,500 for up to 100 guests), and internal links are checked before release. No fake statistics, studies or invented testimonials are added.</li>
          <li><strong>Respect for sensitive occasions:</strong> Messages for sympathy, illness, gratitude and family milestones are reviewed for tone so they stay considerate, grounded and appropriate across cultures.</li>
          <li><strong>Device and link testing:</strong> Templates and shared <code>/c/</code> pages are tested on phone and desktop widths so text stays readable and audio and envelope animations work properly.</li>
        </ul>

        <h2 style="font-size: 18px; font-weight: bold; margin-top: 20px;">3. How Often Content Is Updated</h2>
        <p>PreciousWishes is updated regularly rather than left static. Seasonal designs and guides are refreshed ahead of major occasions including New Year, Sinhala and Tamil New Year, Vesak, Thai Pongal, birthdays and wedding seasons. Outdated references, broken links and pricing changes are fixed when spotted or reported by readers.</p>
        <p>[KISURA: confirm your real update schedule, for example how often you audit articles or publish new templates.]</p>

        <h2 style="font-size: 18px; font-weight: bold; margin-top: 20px;">4. Advertising Independence</h2>
        <p>There are no ads on shared card pages, and PreciousWeddings invitations on <code>/weddings</code> remain ad-free. Public pages may display Google AdSense ads to support the free tools. Advertisers have no influence over card designs, wishes or editorial guidance.</p>

        <h2 style="font-size: 18px; font-weight: bold; margin-top: 20px;">5. Corrections and Reader Feedback</h2>
        <p>If you find a spelling error, an awkward translation, a broken link or outdated information, email <a href="mailto:hello@preciouswishes.com?subject=Editorial%20Correction" style="color: #92400e; font-weight: bold;">hello@preciouswishes.com</a>. Valid corrections are reviewed and updated on the page directly.</p>

        <h2 style="font-size: 18px; font-weight: bold; margin-top: 24px;">6. Public Curation &amp; Maintenance Log</h2>
        <ul style="padding-left: 20px; line-height: 1.9;">
          <li><strong>December 2026 (v2.8.0):</strong> Published Batch 8 (Pinterest Editorial Atelier Collection featuring Pressed Herbarium, Vinyl &amp; Espresso, Amalfi Majolica, Art Deco Emerald, Celestial Midnight Foil, Scandi Hygge, Kintsugi Solace, and Parisian Linen cards), simplified the Studio Canvas to a 6-tab layout with click-to-type inline text editing, added homepage SSR pre-rendering, and completed route crawl hygiene audits.</li>
          <li><strong>November 2026 (v2.7.0):</strong> Deep precision canvas zoom, realistic acoustic multi-instrument synthesis with procedural convolution reverb, standardized short /w/:id links, and comprehensive category content expansion across occasions.</li>
          <li><strong>October 2026 (v2.4.0):</strong> Standards compliance &amp; SEO quality release with universal routing aliases and expanded wishes library.</li>
        </ul>
      </main>
      ${footerHtml}
    `;
  }

  // DOODLES STUDIO FOR CHEERFUL SKETCHES, LOVE NOTES & FRIENDS
  if (p === "/doodles") {
    return `
      ${headerHtml}
      <main style="min-height: 75vh; max-width: 960px; margin: 0 auto; padding: 40px 20px; font-family: sans-serif; color: #1c1917; line-height: 1.8;">
        <h1 style="font-size: 36px; font-weight: bold; font-family: serif; margin-bottom: 14px;">Draw a Cheerful Doodle</h1>
        <p style="font-size: 16px; color: #57534e; margin-bottom: 24px;">Sketch cute smiley faces, hearts, inside jokes, or sweet notes for someone you love. Add an optional MP3 song and send a private link that reveals slowly from top to bottom inside any browser.</p>

        <section style="background: #fff; border: 1px solid #e7e5e4; border-radius: 16px; padding: 24px; margin-bottom: 24px;">
          <h2 style="font-size: 20px; font-weight: bold; font-family: serif; margin-bottom: 10px;">How Doodles Works</h2>
          <p style="font-size: 14px; color: #57534e; margin-bottom: 14px;">Doodles is a free browser sketchbook for quick, personal drawings that feel warmer than a plain text message. Every shared link plays back as a slow top-to-bottom reveal so the recipient watches your sketch unfold.</p>
          <ol style="padding-left: 20px; font-size: 14px; color: #44403c; line-height: 1.8;">
            <li><strong>Draw on the canvas:</strong> Use a finger, stylus or mouse to sketch on the paper board. Pick pen colours, adjust brush size, undo mistakes or switch to the eraser whenever you want to refine a line.</li>
            <li><strong>Add an optional song:</strong> Attach a favourite MP3 file from your device or paste a direct MP3 link. Your track plays automatically when the recipient taps to watch the drawing reveal.</li>
            <li><strong>Confirm and share the link:</strong> Tap Create Share Link and confirm once. PreciousWishes generates a private /doodles?c= link ready to paste into WhatsApp, iMessage or SMS with no sign-up required.</li>
          </ol>
        </section>

        <section style="background: #fffbeb; border: 1px solid #fde68a; border-radius: 16px; padding: 24px; margin-bottom: 24px;">
          <h2 style="font-size: 20px; font-weight: bold; font-family: serif; margin-bottom: 12px;">Fun Ways to Use Doodles</h2>
          <ul style="padding-left: 20px; font-size: 14px; color: #57534e;">
            <li><strong>Sweet morning smiles:</strong> Sketch a tiny sun, coffee cup or goofy heart so your favorite person wakes up smiling.</li>
            <li><strong>Soft little apologies:</strong> Say sorry with a cute drawing and a song that means something to both of you.</li>
            <li><strong>Inside jokes and giggles:</strong> Turn a silly memory or stick figure moment into a shareable surprise on WhatsApp.</li>
            <li><strong>Long distance hugs:</strong> Send a warm doodle across the miles whenever a plain text feels too small.</li>
          </ul>
        </section>

        <section style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 16px; padding: 24px; margin-bottom: 24px;">
          <h2 style="font-size: 20px; font-weight: bold; font-family: serif; margin-bottom: 12px;">Simple Drawing Tips &amp; Example Notes</h2>
          <ul style="padding-left: 20px; font-size: 14px; color: #44403c; margin-bottom: 14px;">
            <li>Keep strokes bold and clear so small faces, hearts and handwriting stay easy to read on narrow phone screens.</li>
            <li>Use strong colour contrast, such as dark navy, forest green or deep rose ink against the cream paper background.</li>
            <li>Leave a little margin around the edges so your drawing frames neatly inside the slow top-to-bottom reveal.</li>
            <li>Pair a short written word like &ldquo;Miss you&rdquo; or &ldquo;Thank you&rdquo; with a tiny sketch if you are unsure what to draw.</li>
          </ul>
          <p style="font-size: 14px; color: #44403c; margin-bottom: 6px;"><strong>Morning check-in:</strong> A small smiling sun with the note &ldquo;Hope today treats you gently. Good luck with the meeting!&rdquo;</p>
          <p style="font-size: 14px; color: #44403c; margin-bottom: 6px;"><strong>Simple thank you:</strong> Two mugs of tea or coffee beside &ldquo;Thanks for listening last night. You made a hard week lighter.&rdquo;</p>
          <p style="font-size: 14px; color: #44403c; margin-bottom: 0;"><strong>Small apology:</strong> A tiny folded paper boat or umbrella with &ldquo;I am sorry for being rushed earlier. Let us catch up properly soon.&rdquo;</p>
        </section>

        <section style="background: #fff; border: 1px solid #e7e5e4; border-radius: 16px; padding: 24px; margin-bottom: 24px;">
          <h2 style="font-size: 20px; font-weight: bold; font-family: serif; margin-bottom: 12px;">Quick Questions</h2>
          <h3 style="font-size: 15px; font-weight: bold; margin-bottom: 4px;">What can I draw and send with Doodles?</h3>
          <p style="font-size: 14px; color: #57534e; margin-bottom: 12px;">Sketch smiley faces, hearts, flowers, inside jokes, quick apologies or sweet notes and send them as a private link.</p>
          <h3 style="font-size: 15px; font-weight: bold; margin-bottom: 4px;">Can I attach a song to my doodle?</h3>
          <p style="font-size: 14px; color: #57534e; margin-bottom: 12px;">Yes. Upload an MP3 file or paste a direct MP3 link. Your song plays as the doodle slowly reveals from top to bottom.</p>
          <h3 style="font-size: 15px; font-weight: bold; margin-bottom: 4px;">Does it work on phones and computers?</h3>
          <p style="font-size: 14px; color: #57534e; margin-bottom: 12px;">Yes. Draw with a finger, stylus or mouse, and recipients open your doodle directly in any browser with no app or account needed.</p>
          <h3 style="font-size: 15px; font-weight: bold; margin-bottom: 4px;">Is Doodles free to share?</h3>
          <p style="font-size: 14px; color: #57534e; margin-bottom: 12px;">Yes. Drawing and sharing a doodle are free with no sign-up required and no ads on shared doodle pages.</p>
          <h3 style="font-size: 15px; font-weight: bold; margin-bottom: 4px;">Are shared doodle links private?</h3>
          <p style="font-size: 14px; color: #57534e; margin-bottom: 0;">Yes. Shared doodle links carry noindex tags so search engines exclude your personal drawings from public search results.</p>
          <p style="margin-top: 16px; display: flex; flex-wrap: wrap; gap: 16px;">
            <a href="/templates" style="color: #be123c; font-weight: bold;">Browse Card Templates</a>
            <a href="/quick" style="color: #44403c; font-weight: bold;">Send a 10s Quick Wish</a>
          </p>
        </section>
      </main>
      ${footerHtml}
    `;
  }

  // WISHES LIBRARY ROUTE (Full 42 English wishes SSR)
  if (p === "/wishes") {
    const sectionsHtml = ENGLISH_WISH_GROUPS.map((group) => {
      const items = ENGLISH_WISHES_DATABASE.filter((w) => w.occasion === group.id);
      const cards = items.map((w) => {
        const occParam = w.occasion === 'thankyou' ? 'thank-you' : w.occasion === 'getwell' ? 'get-well' : w.occasion;
        const msgHref = `/create?msg=${encodeURIComponent(w.message)}&title=${encodeURIComponent(w.title)}&occ=${encodeURIComponent(occParam)}`;
        return `<article style="background: #fff; border: 1px solid #e7e5e4; border-radius: 16px; padding: 20px;">
          <h3 style="font-size: 16px; font-weight: bold; font-family: serif; margin-bottom: 6px; color: #1c1917;">${w.title}</h3>
          <p style="font-size: 14px; color: #44403c; margin-bottom: 10px;">&ldquo;${w.message}&rdquo;${w.source ? ` <span>(${w.source})</span>` : ''}</p>
          <a href="${msgHref}" style="font-size: 12px; color: #b45309; font-weight: bold; text-decoration: none;">Create Card with This</a>
        </article>`;
      }).join('\n');
      return `<section id="${group.id}" style="margin-bottom: 36px;">
        <h2 style="font-size: 24px; font-weight: 500; font-family: serif; border-bottom: 1px solid #e7e5e4; padding-bottom: 8px; margin-bottom: 16px;">${group.label}</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;">${cards}</div>
      </section>`;
    }).join('\n');
    return `
      ${headerHtml}
      <main style="max-width: 1040px; margin: 0 auto; padding: 40px 20px; font-family: sans-serif; color: #1c1917; line-height: 1.75;">
        <h1 style="font-size: 36px; font-weight: 300; font-family: serif; margin-bottom: 12px;">Greeting Card Wishes and Messages</h1>
        <p style="font-size: 16px; color: #57534e; margin-bottom: 20px;">Browse ${ENGLISH_WISHES_DATABASE.length} English greeting card messages for birthdays, thank you notes, congratulations, get well wishes, anniversaries and New Year. Copy any message or open it directly in our free card studio.</p>
        <nav style="display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 32px;">
          <a href="/wishes/sinhala" style="padding: 8px 16px; border: 1px solid #d6d3d1; border-radius: 99px; font-size: 13px; color: #1c1917; text-decoration: none; font-weight: 600;">Sinhala Wishes Hub</a>
          <a href="/wishes/tamil" style="padding: 8px 16px; border: 1px solid #d6d3d1; border-radius: 99px; font-size: 13px; color: #1c1917; text-decoration: none; font-weight: 600;">Tamil Wishes Hub</a>
        </nav>
        ${sectionsHtml}
      </main>
      ${footerHtml}
    `;
  }

  // SINHALA WISHES HUB (Full 42 Sinhala wishes SSR)
  if (p === "/wishes/sinhala") {
    const sectionsHtml = SINHALA_WISH_GROUPS.map((group) => {
      const items = SINHALA_WISHES.filter((w) => w.occasion === group.id);
      const cards = items.map((w) => {
        const msgHref = `/create?msg=${encodeURIComponent(w.text)}&occ=${encodeURIComponent(w.createOccasion)}&lang=si`;
        return `<article style="background: #fff; border: 1px solid #e7e5e4; border-radius: 16px; padding: 20px;">
          <p lang="si" style="font-size: 17px; color: #1c1917; margin-bottom: 8px; line-height: 1.75;">${w.text}</p>
          <p lang="en" style="font-size: 13px; color: #57534e; margin-bottom: 10px;">${w.english}</p>
          <a href="${msgHref}" style="font-size: 12px; color: #1c1917; font-weight: 600; text-decoration: underline;">Send this as a card</a>
        </article>`;
      }).join('\n');
      return `<section id="${group.id}" style="margin-bottom: 36px;">
        <h2 style="font-size: 24px; font-weight: 500; font-family: serif; border-bottom: 1px solid #e7e5e4; padding-bottom: 8px; margin-bottom: 16px;">${group.englishLabel} <span lang="si" style="font-size: 18px; color: #57534e;">${group.label}</span></h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;">${cards}</div>
      </section>`;
    }).join('\n');
    return `
      ${headerHtml}
      <main lang="si" style="max-width: 1040px; margin: 0 auto; padding: 40px 20px; font-family: 'Noto Sans Sinhala', 'Iskoola Pota', 'Nirmala UI', sans-serif; color: #1c1917; line-height: 1.75;">
        <h1 style="font-size: 36px; font-weight: 500; font-family: serif; margin-bottom: 12px;">Sinhala Wishes for Avurudu, Vesak and Birthdays</h1>
        <p lang="en" style="font-size: 16px; color: #57534e; margin-bottom: 20px;">Natural Sinhala greetings written in Sinhala script for Avurudu, Vesak, birthdays, weddings and thank you notes, each with a short English meaning underneath.</p>
        <nav lang="en" style="display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 32px;">
          <a href="/wishes" style="color: #44403c; font-size: 13px;">English Wishes Hub</a>
          <a href="/wishes/tamil" style="color: #44403c; font-size: 13px;">Tamil Wishes Hub</a>
        </nav>
        ${sectionsHtml}
        <section lang="en" style="background: #fffbeb; border: 1px solid #fde68a; border-radius: 20px; padding: 28px; margin-top: 32px;">
          <h2 style="font-size: 22px; font-weight: bold; font-family: serif; margin: 0 0 8px 0;">Notes on Avurudu, Vesak and Addressing Elders in Sinhala</h2>
          <p style="font-size: 14px; color: #57534e; margin: 0 0 18px 0;">Choosing the right tone in Sinhala matters, especially when writing to parents, grandparents, teachers or neighbours. Use the sections below as a guide while you pick or adapt a message.</p>
          <h3 style="font-size: 16px; font-weight: bold; font-family: serif; margin: 14px 0 4px 0;">Avurudu (Sinhala and Tamil New Year)</h3>
          <p style="font-size: 14px; color: #44403c; margin: 0 0 12px 0;">[KISURA: write 100 to 150 words on Avurudu greeting traditions in Sinhala, such as timing around the Nekath, offering betel leaves (bulath) to elders, and which wishes fit family versus friends.]</p>
          <h3 style="font-size: 16px; font-weight: bold; font-family: serif; margin: 14px 0 4px 0;">Vesak</h3>
          <p style="font-size: 14px; color: #44403c; margin: 0 0 12px 0;">[KISURA: write 100 to 150 words on respectful Vesak wishes in Sinhala, keeping the tone calm and thoughtful, and what phrases feel natural for family, temples and colleagues.]</p>
          <h3 style="font-size: 16px; font-weight: bold; font-family: serif; margin: 14px 0 4px 0;">Thai Pongal and shared Sri Lankan festivals</h3>
          <p style="font-size: 14px; color: #44403c; margin: 0 0 12px 0;">[KISURA: write 60 to 100 words on sending warm Thai Pongal wishes to Tamil friends and neighbours in Sri Lanka with sincerity and respect.]</p>
          <h3 style="font-size: 16px; font-weight: bold; font-family: serif; margin: 14px 0 4px 0;">How to address elders politely</h3>
          <p style="font-size: 14px; color: #44403c; margin: 0;">[KISURA: write 100 to 150 words on respectful Sinhala forms of address for parents, grandparents, aunts, uncles and teachers, and how younger friends greet each other differently.]</p>
        </section>
      </main>
      ${footerHtml}
    `;
  }

  // TAMIL WISHES HUB (Full 40 Tamil wishes SSR)
  if (p === "/wishes/tamil") {
    const sectionsHtml = TAMIL_WISH_GROUPS.map((group) => {
      const items = TAMIL_WISHES.filter((w) => w.occasion === group.id);
      const cards = items.map((w) => {
        const msgHref = `/create?msg=${encodeURIComponent(w.text)}&occ=${encodeURIComponent(w.createOccasion)}&lang=ta`;
        return `<article style="background: #fff; border: 1px solid #e7e5e4; border-radius: 16px; padding: 20px;">
          <p lang="ta" style="font-size: 17px; color: #1c1917; margin-bottom: 8px; line-height: 1.75;">${w.text}</p>
          <p lang="en" style="font-size: 13px; color: #57534e; margin-bottom: 10px;">${w.english}</p>
          <a href="${msgHref}" style="font-size: 12px; color: #1c1917; font-weight: 600; text-decoration: underline;">Send this as a card</a>
        </article>`;
      }).join('\n');
      return `<section id="${group.id}" style="margin-bottom: 36px;">
        <h2 style="font-size: 24px; font-weight: 500; font-family: serif; border-bottom: 1px solid #e7e5e4; padding-bottom: 8px; margin-bottom: 16px;">${group.englishLabel} <span lang="ta" style="font-size: 18px; color: #57534e;">${group.label}</span></h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;">${cards}</div>
      </section>`;
    }).join('\n');
    return `
      ${headerHtml}
      <main lang="ta" style="max-width: 1040px; margin: 0 auto; padding: 40px 20px; font-family: 'Noto Sans Tamil', 'Latha', 'Nirmala UI', sans-serif; color: #1c1917; line-height: 1.75;">
        <h1 style="font-size: 36px; font-weight: 500; font-family: serif; margin-bottom: 12px;">Tamil Wishes for Pongal, New Year and Birthdays</h1>
        <p lang="en" style="font-size: 16px; color: #57534e; margin-bottom: 20px;">Natural Tamil greetings written in Tamil script for Thai Pongal, Tamil New Year, birthdays and weddings, each with a short English meaning underneath.</p>
        <nav lang="en" style="display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 32px;">
          <a href="/wishes" style="color: #44403c; font-size: 13px;">English Wishes Hub</a>
          <a href="/wishes/sinhala" style="color: #44403c; font-size: 13px;">Sinhala Wishes Hub</a>
        </nav>
        ${sectionsHtml}
        <section lang="en" style="background: #fffbeb; border: 1px solid #fde68a; border-radius: 20px; padding: 28px; margin-top: 32px;">
          <h2 style="font-size: 22px; font-weight: bold; font-family: serif; margin: 0 0 8px 0;">Notes on Pongal, Tamil New Year and Addressing Elders in Tamil</h2>
          <p style="font-size: 14px; color: #57534e; margin: 0 0 18px 0;">Tone and respect matter deeply in Tamil greetings, particularly when writing to elders, parents, teachers or family abroad. Use these notes to choose wording that fits the occasion and relationship.</p>
          <h3 style="font-size: 16px; font-weight: bold; font-family: serif; margin: 14px 0 4px 0;">Thai Pongal</h3>
          <p style="font-size: 14px; color: #44403c; margin: 0 0 12px 0;">[KISURA: write 100 to 150 words on Thai Pongal traditions and natural Tamil wishes for harvest, gratitude and family peace, and how to adapt them for friends and colleagues.]</p>
          <h3 style="font-size: 16px; font-weight: bold; font-family: serif; margin: 14px 0 4px 0;">Tamil New Year (Puthandu) and Avurudu</h3>
          <p style="font-size: 14px; color: #44403c; margin: 0 0 12px 0;">[KISURA: write 100 to 150 words on Tamil New Year wishes, greeting relatives in Sri Lanka or abroad, and respectful phrases for shared April celebrations.]</p>
          <h3 style="font-size: 16px; font-weight: bold; font-family: serif; margin: 14px 0 4px 0;">Vesak greetings to Buddhist friends and neighbours</h3>
          <p style="font-size: 14px; color: #44403c; margin: 0 0 12px 0;">[KISURA: write 60 to 100 words on sharing thoughtful, peaceful Vesak wishes across communities in Sri Lanka.]</p>
          <h3 style="font-size: 16px; font-weight: bold; font-family: serif; margin: 14px 0 4px 0;">How to address elders politely</h3>
          <p style="font-size: 14px; color: #44403c; margin: 0;">[KISURA: write 100 to 150 words on respectful Tamil forms of address such as adding proper honorifics and plural pronouns for parents, grandparents, aunts, uncles and teachers.]</p>
        </section>
      </main>
      ${footerHtml}
    `;
  }

  // CUSTOM 3D CARD DESIGN STUDIO ROUTE
  if (p === "/create") {
    return `
      ${headerHtml}
      <main style="max-width: 960px; margin: 0 auto; padding: 40px 20px; font-family: sans-serif; color: #1c1917; line-height: 1.8;">
        <h1 style="font-size: 36px; font-weight: 300; font-family: serif; margin-bottom: 14px;">Interactive 3D Greeting Card Design Studio</h1>
        <p style="font-size: 16px; color: #57534e; margin-bottom: 24px;">Design bespoke 5:7 portrait stationery free with zero sign-up. Personalize recipient names, curated typography pairings, photos, stickers, wax-sealed 3D envelope physics, and background melodies, then generate a short shareable link.</p>
        <section style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 16px; padding: 24px; margin-bottom: 28px;">
          <h2 style="font-size: 20px; font-weight: bold; font-family: serif; margin-bottom: 10px;">Everything Included in the Free Studio</h2>
          <ul style="padding-left: 20px; line-height: 1.9; font-size: 14px; color: #57534e;">
            <li>Ready-made curated templates across birthdays, holidays, weddings, graduations, and thank-you notes.</li>
            <li>Direct text editing with Google font pairings, gradient text presets, outline strokes, shadows, and glows.</li>
            <li>Custom photo uploads with interactive cropping plus handpicked photography backgrounds and stickers.</li>
            <li>Interactive 3D wax-seal unboxing preview and Web Audio ambient melodies delivered via short /c/ links.</li>
          </ul>
          <p style="margin-top: 14px; display: flex; flex-wrap: wrap; gap: 16px;">
            <a href="/templates" style="color: #b45309; font-weight: bold;">Browse Card Templates →</a>
            <a href="/quick" style="color: #44403c; font-weight: bold;">Need a 10-Second Card? Open Quick Wish →</a>
          </p>
        </section>
      </main>
      ${footerHtml}
    `;
  }

  // STANDALONE WEDDINGS DIGITAL STATIONERY SITE (100% independent UI & SEO — zero e-card or admin links)
  if (p === "/weddings") {
    return `
      <header style="height: 64px; border-bottom: 1px solid #DDD5C7; padding: 0 12px; background: #F7F3EC; display: flex; justify-content: space-between; align-items: center; gap: 8px; font-family: sans-serif; box-sizing: border-box;">
        <a href="/weddings#top" aria-label="PreciousWeddings Home" style="display: inline-flex; align-items: center; gap: 8px; font-size: 17px; font-weight: 600; text-decoration: none; font-family: Georgia, 'Times New Roman', serif; letter-spacing: -0.028em; line-height: 1; white-space: nowrap; flex-shrink: 0;"><span style="width: 28px; height: 28px; border-radius: 2px; overflow: hidden; display: inline-flex; align-items: center; justify-content: center; background: #1F1B18; border: 1px solid #DDD5C7; flex-shrink: 0;"><img src="/favicon.png" alt="PreciousWeddings logo" width="28" height="28" style="width: 100%; height: 100%; object-fit: cover; transform: scale(1.37);" /></span><span style="display: inline-flex; align-items: baseline;"><span style="color: #1D1B18;">Precious</span><span style="color: #855522; margin-left: -0.045em;">Weddings</span></span></a>
        <nav aria-label="Weddings Navigation" style="display: flex; gap: 10px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; align-items: center; flex-shrink: 0;">
          <a href="/weddings#editions" style="color: #5C564E; text-decoration: none; white-space: nowrap;">Editions</a>
          <a href="https://wa.me/94783790678?text=Hi%20PreciousWeddings!%20I%20would%20like%20to%20enquire%20about%20a%20digital%20wedding%20invitation%20package%20(LKR%202%2C500%20for%20up%20to%20100%20guests)." target="_blank" rel="noopener noreferrer" style="color: #fff; background: #25D366; padding: 8px 10px; border-radius: 2px; font-weight: 600; text-decoration: none; white-space: nowrap; flex-shrink: 0;">Book Now</a>
        </nav>
      </header>
      <main id="top" style="max-width: 1152px; margin: 0 auto; padding: 48px 20px; font-family: sans-serif; color: #1F1B18; line-height: 1.65; background: #F7F3EC; box-sizing: border-box;">
        <section>
          <p style="font-size: 11px; letter-spacing: 0.24em; text-transform: uppercase; color: #5C564E; font-weight: 600;">Sri Lankan Wedding Invitations</p>
          <h1 style="font-size: 38px; font-weight: 400; font-family: Georgia, 'Times New Roman', serif; margin: 16px 0 24px; line-height: 1.05; letter-spacing: -0.01em;">Digital Wedding Invitations for Sri Lankan Ceremonies</h1>
          <p style="font-size: 17px; color: #5C564E; margin-bottom: 24px;">One private link with your chosen edition opening, Nekath schedule, Google Map directions, and name-only guest table RSVP.</p>
          <p style="margin-bottom: 20px; display: flex; flex-wrap: wrap; gap: 16px; align-items: center;">
            <a href="https://wa.me/94783790678?text=Hi%20PreciousWeddings!%20I%20would%20like%20to%20enquire%20about%20a%20digital%20wedding%20invitation%20package%20(LKR%202%2C500%20for%20up%20to%20100%20guests)." target="_blank" rel="noopener noreferrer" style="display: inline-block; background: #25D366; color: #fff; padding: 12px 18px; border-radius: 2px; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.12em; text-decoration: none;">WhatsApp Enquiry</a>
            <a href="/weddings#preview" style="color: #1F1B18; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.12em; text-decoration: underline;">Try Live Opening</a>
          </p>
          <p style="margin-bottom: 28px; display: flex; flex-wrap: wrap; gap: 12px; align-items: center; font-size: 12px; color: #5C564E;">
            <a href="/weddings#pricing" style="color: #1F1B18; text-transform: uppercase; letter-spacing: 0.12em; text-decoration: underline; font-weight: 500;">LKR 2,500 &middot; Up to 100 Guests</a>
            <span style="color: #9A7B45;">&middot;</span>
            <span>Venue Maps &amp; Nekath</span>
            <span style="color: #9A7B45;">&middot;</span>
            <span>Private &amp; Ad-Free</span>
          </p>
          <div style="border: 1px solid #DDD5C7; background: #F7F3EC; padding: 12px; max-width: 540px;">
            <img src="/assets/weddings/weddings-hero-kandyan-suite.webp" srcset="/assets/weddings/weddings-hero-kandyan-suite-480w.webp 480w, /assets/weddings/weddings-hero-kandyan-suite-800w.webp 800w, /assets/weddings/weddings-hero-kandyan-suite.webp 1200w" sizes="(max-width: 640px) 92vw, (max-width: 1024px) 80vw, 540px" alt="PreciousWeddings Kandyan invitation suite with envelope, wax seal and digital invite on a phone" width="1200" height="1200" style="width: 100%; height: auto; display: block;" />
          </div>
        </section>

        <section id="editions" style="margin-top: 72px;">
          <p style="font-size: 11px; letter-spacing: 0.24em; text-transform: uppercase; color: #5C564E; font-weight: 600;">Editions</p>
          <h2 style="font-size: 32px; font-weight: 400; font-family: Georgia, 'Times New Roman', serif; margin: 12px 0 24px;">Four Ceremony Editions</h2>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px;">
            <div style="border: 1px solid #DDD5C7; background: #F7F3EC;">
              <img src="/assets/weddings/edition-kandyan-stationery-480w.webp" srcset="/assets/weddings/edition-kandyan-stationery-480w.webp 480w, /assets/weddings/edition-kandyan-stationery.webp 800w" sizes="(max-width: 640px) 92vw, 260px" alt="Kandyan Heritage wedding stationery suite with deep crimson and antique gold trim" width="800" height="600" loading="lazy" style="width: 100%; height: auto; display: block;" />
              <div style="padding: 16px;"><strong>Kandyan Heritage</strong><br /><span style="font-size: 14px; color: #5C564E;">Poruwa Nekath &amp; Crimson Gold</span><br /><a href="/weddings#preview" style="display: inline-block; margin-top: 8px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.14em; color: #1F1B18; text-decoration: underline;">View live sample</a></div>
            </div>
            <div style="border: 1px solid #DDD5C7; background: #F7F3EC;">
              <img src="/assets/weddings/edition-traditional-stationery-480w.webp" srcset="/assets/weddings/edition-traditional-stationery-480w.webp 480w, /assets/weddings/edition-traditional-stationery.webp 800w" sizes="(max-width: 640px) 92vw, 260px" alt="Traditional Classic wedding stationery suite on warm ivory parchment with oil lamp motif" width="800" height="600" loading="lazy" style="width: 100%; height: auto; display: block;" />
              <div style="padding: 16px;"><strong>Traditional Classic</strong><br /><span style="font-size: 14px; color: #5C564E;">Karthu Pahana &amp; Homecoming</span><br /><a href="/weddings#preview" style="display: inline-block; margin-top: 8px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.14em; color: #1F1B18; text-decoration: underline;">View live sample</a></div>
            </div>
            <div style="border: 1px solid #DDD5C7; background: #F7F3EC;">
              <img src="/assets/weddings/edition-western-stationery-480w.webp" srcset="/assets/weddings/edition-western-stationery-480w.webp 480w, /assets/weddings/edition-western-stationery.webp 800w" sizes="(max-width: 640px) 92vw, 260px" alt="Western Elegance wedding stationery suite with white botanical vellum and olive crest" width="800" height="600" loading="lazy" style="width: 100%; height: auto; display: block;" />
              <div style="padding: 16px;"><strong>Western Elegance</strong><br /><span style="font-size: 14px; color: #5C564E;">Botanical Ivory &amp; Garden Vows</span><br /><a href="/weddings#preview" style="display: inline-block; margin-top: 8px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.14em; color: #1F1B18; text-decoration: underline;">View live sample</a></div>
            </div>
            <div style="border: 1px solid #DDD5C7; background: #F7F3EC;">
              <img src="/assets/weddings/edition-military-stationery-480w.webp" srcset="/assets/weddings/edition-military-stationery-480w.webp 480w, /assets/weddings/edition-military-stationery.webp 800w" sizes="(max-width: 640px) 92vw, 260px" alt="Military Honour wedding stationery suite in midnight navy with gold regimental trim" width="800" height="600" loading="lazy" style="width: 100%; height: auto; display: block;" />
              <div style="padding: 16px;"><strong>Military Honour</strong><br /><span style="font-size: 14px; color: #5C564E;">Guard of Honour &amp; Sabre Arch</span><br /><a href="/weddings#preview" style="display: inline-block; margin-top: 8px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.14em; color: #1F1B18; text-decoration: underline;">View live sample</a></div>
            </div>
          </div>
        </section>

        <section id="preview" style="margin-top: 72px; background: #EFE9DF; border: 1px solid #DDD5C7; padding: 32px 24px;">
          <p style="font-size: 11px; letter-spacing: 0.24em; text-transform: uppercase; color: #5C564E; font-weight: 600;">Interactive Preview</p>
          <h2 style="font-size: 32px; font-weight: 400; font-family: Georgia, 'Times New Roman', serif; margin: 12px 0 12px;">Kandyan Heritage</h2>
          <p style="font-size: 16px; color: #5C564E; margin-bottom: 20px;">Choose Sri Lankan Pattern or Custom Portrait cover styling and preview the opening directly inside your browser.</p>
          <div style="border: 1px solid #DDD5C7; background: #FFFDF8; padding: 28px; text-align: center; max-width: 480px;">
            <p style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.2em; color: #5A1221;">Kasun &amp; Dilhani &middot; Kandyan</p>
            <h3 style="font-size: 26px; font-weight: 400; font-family: Georgia, 'Times New Roman', serif; margin: 8px 0;">Kasun &amp; Dilhani</h3>
            <p style="font-size: 12px; color: #5C564E;">Subha Nekath &bull; 9:18 AM &middot; The Grand Ballroom, Kandy</p>
            <p style="font-size: 14px; color: #4A453E; margin-top: 10px;">Together with our families, we joyfully invite you to celebrate our Poruwa ceremony and evening banquet.</p>
          </div>
        </section>

        <section id="pricing" style="margin-top: 72px;">
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); border-top: 1px solid #DDD5C7; border-bottom: 1px solid #DDD5C7; gap: 24px; padding: 28px 0; margin-bottom: 40px;">
            <div>
              <div style="font-family: Georgia, 'Times New Roman', serif; font-style: italic; font-size: 28px; color: #5A1221;">01</div>
              <h3 style="font-family: Georgia, 'Times New Roman', serif; font-size: 20px; margin: 6px 0;">Enquire on WhatsApp</h3>
              <p style="font-size: 14px; color: #5C564E; margin: 0;">Share your wedding date, chosen edition, and ceremony details directly on WhatsApp.</p>
            </div>
            <div>
              <div style="font-family: Georgia, 'Times New Roman', serif; font-style: italic; font-size: 28px; color: #5A1221;">02</div>
              <h3 style="font-family: Georgia, 'Times New Roman', serif; font-size: 20px; margin: 6px 0;">Approve your preview</h3>
              <p style="font-size: 14px; color: #5C564E; margin: 0;">Review your live opening, Nekath schedule, map pin, and guest table setup before sharing.</p>
            </div>
            <div>
              <div style="font-family: Georgia, 'Times New Roman', serif; font-style: italic; font-size: 28px; color: #5A1221;">03</div>
              <h3 style="font-family: Georgia, 'Times New Roman', serif; font-size: 20px; margin: 6px 0;">Share your private invite link</h3>
              <p style="font-size: 14px; color: #5C564E; margin: 0;">Send one unlisted, ad-free link so guests can confirm RSVP and find their table privately.</p>
            </div>
          </div>

          <div style="background: #F7F3EC; border: 1px solid #DDD5C7; padding: 32px; text-align: center;">
            <h2 style="font-size: 44px; font-weight: 400; font-family: Georgia, 'Times New Roman', serif; margin-bottom: 4px;">LKR 2,500</h2>
            <p style="font-size: 15px; color: #5C564E; margin-top: 0;">up to 100 guests</p>
            <ul style="list-style: none; padding: 0; margin: 20px auto; max-width: 440px; text-align: left; font-size: 15px; color: #1F1B18; line-height: 2;">
              <li>Custom unlisted link (preciouswishes.com/yourname)</li>
              <li>Up to 100 guest entries from your Excel list</li>
              <li>Nekath schedule, Google Map and calendar export</li>
              <li>Private name-only Table Finder and RSVP sheet</li>
            </ul>
            <p style="margin-top: 16px;">
              <a href="https://wa.me/94783790678?text=Hi%20PreciousWeddings!%20I%20would%20like%20to%20enquire%20about%20a%20digital%20wedding%20invitation%20package%20(LKR%202%2C500%20for%20up%20to%20100%20guests)." target="_blank" rel="noopener noreferrer" style="display: inline-block; background: #25D366; color: #fff; padding: 12px 24px; border-radius: 2px; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.12em; text-decoration: none;">Message Us on WhatsApp</a>
            </p>
            <p style="font-size: 14px; color: #5C564E; margin-bottom: 0;">More than 100 guests? Message us.</p>
          </div>
        </section>

        <section id="faq" style="margin-top: 72px;">
          <h2 style="font-size: 36px; font-weight: 400; font-family: Georgia, 'Times New Roman', serif; margin-bottom: 16px;">Quick Questions</h2>
          <h3>How does the LKR 2,500 pricing work?</h3>
          <p>LKR 2,500 covers up to 100 guests, including your unlisted couple URL, 3D opening, ceremony schedule, and Google Map. More than 100 guests? Message us on WhatsApp.</p>
          <h3>Can we use our own couple photo instead of the pattern cover?</h3>
          <p>Yes. Every URL defaults to a fast Sri Lankan cultural pattern opening, and you can switch anytime to a WebP-optimized couple portrait.</p>
          <h3>Can one link cover both Poruwa and Homecoming?</h3>
          <p>Yes. Include Nekath timings, Poruwa, Sabre Arch, and Gedara Yaama Homecoming details cleanly in one private schedule.</p>
          <h3>How is our guest list kept private?</h3>
          <p>Your invitation URL is unlisted and ad-free. Guests enter only their name to view their own assigned table, seat count, and RSVP form.</p>
        </section>
      </main>
      <footer style="border-top: 1px solid #dfd7c8; padding: 24px; background: #fbf9f4; text-align: center; font-size: 12px; color: #57534e; font-family: sans-serif;">
        <span style="display: inline-flex; align-items: center; gap: 8px; vertical-align: middle;"><span style="width: 24px; height: 24px; border-radius: 6px; overflow: hidden; display: inline-flex; align-items: center; justify-content: center; background: #131214; border: 1px solid #dfd7c8; flex-shrink: 0;"><img src="/favicon.png" alt="PreciousWeddings logo" width="24" height="24" style="width: 100%; height: 100%; object-fit: cover; transform: scale(1.37);" /></span><span style="font-family: Georgia, 'Times New Roman', serif; font-weight: 600; letter-spacing: -0.028em;"><span style="color: #1D1B18;">Precious</span><span style="color: #855522; margin-left: -0.045em;">Weddings</span></span></span> &bull; <a href="mailto:hello@preciouswishes.com" style="color: #5A1221;">hello@preciouswishes.com</a>
      </footer>
    `;
  }

  // ISOLATED WEDDINGS & UNIFIED ADMIN PORTAL SHELLS (Zero e-card chrome)
  if (p.startsWith("/weddings/") || p === "/admin" || p.startsWith("/admin/")) {
    return `
      <main style="max-width: 720px; margin: 0 auto; padding: 64px 20px; font-family: sans-serif; color: #1c1917; text-align: center;">
        <h1 style="font-size: 28px; font-family: serif; margin-bottom: 10px;">PreciousWishes Studio Portal</h1>
        <p style="font-size: 14px; color: #57534e;">Sign in with your administrator credentials to open your dashboard.</p>
      </main>
    `;
  }

  // INSTANT 10-SECOND QUICK WISH MAKER (/quick)
  if (p === "/quick") {
    return `
      ${headerHtml}
      <main style="max-width: 960px; margin: 0 auto; padding: 40px 24px; font-family: sans-serif; color: #1c1917; line-height: 1.8;">
        <div style="text-align: center; margin-bottom: 28px;">
          <span style="font-size: 11px; font-family: monospace; font-weight: bold; text-transform: uppercase; color: #b45309; background: #fffbeb; padding: 4px 14px; border-radius: 99px; border: 1px solid #fde68a;">Instant 3D Gift-Box Sender</span>
          <h1 style="font-size: 38px; font-weight: 300; font-family: serif; margin: 12px 0;">Send a Quick Wish Online</h1>
          <p style="font-size: 16px; color: #57534e; max-width: 720px; margin: 0 auto;">Need a warm note fast? Choose an occasion mood (Birthday Confetti, Cheer Up Sunshine, Good Luck Victory, Heartfelt Gratitude, or Daily Encouragement), write a short personal note, and copy an interactive 3D gift-box link ready for WhatsApp or SMS.</p>
        </div>
        <section style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 16px; padding: 24px; margin-bottom: 28px;">
          <h2 style="font-size: 20px; font-weight: bold; font-family: serif; margin-bottom: 10px;">Zero Sign-Up &amp; Instant Browser Unboxing</h2>
          <p style="font-size: 14px; color: #57534e; margin: 0 0 12px 0;">Unlike app-locked greeting platforms, Quick Wish links open immediately in Safari, Chrome, or WhatsApp in-app browsers with celebratory confetti physics and chimes.</p>
          <p style="margin: 0;"><a href="/templates" style="color: #b45309; font-weight: bold;">Or explore full multi-layer card templates →</a></p>
        </section>
      </main>
      ${footerHtml}
    `;
  }

  // 404 NOT FOUND PAGE (prerendered into dist/404.html)
  if (p === "/404") {
    return `
      ${headerHtml}
      <main style="max-width: 800px; margin: 0 auto; padding: 64px 20px; font-family: sans-serif; color: #1c1917; text-align: center; line-height: 1.8;">
        <h1 style="font-size: 36px; font-weight: 300; font-family: serif; margin-bottom: 12px;">Looks Like This Card Has Flown Away</h1>
        <p style="font-size: 15px; color: #57534e; max-width: 520px; margin: 0 auto 28px;">We could not find the page you requested. It may have moved or no longer exists.</p>
        <p style="display: flex; flex-wrap: wrap; justify-content: center; gap: 12px;">
          <a href="/" style="display: inline-block; background: #1c1917; color: #fff; padding: 12px 24px; border-radius: 99px; text-decoration: none; font-weight: bold; font-size: 13px;">Return to Homepage</a>
          <a href="/templates" style="display: inline-block; background: #f5f5f4; color: #1c1917; padding: 12px 24px; border-radius: 99px; text-decoration: none; font-weight: bold; font-size: 13px; border: 1px solid #e7e5e4;">Explore Templates</a>
        </p>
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

  // Resolve dynamic, complete, unified metadata
  const meta = getMetadataForPath(cleanPath || "/");

  // Title tag (strictly 50–60 characters with primary keyword near front and " | Precious Wishes")
  if (html.includes("<title>")) {
    html = html.replace(/<title>.*?<\/title>/s, `<title>${meta.title}</title>`);
  } else {
    html = html.replace("</head>", `\n    <title>${meta.title}</title>\n  </head>`);
  }

  // Meta Description (strictly 140–160 characters with clear call to action)
  if (html.includes('name="description"')) {
    html = html.replace(/<meta name="description" content=".*?" \/>/s, `<meta name="description" content="${meta.description}" />`);
  } else {
    html = html.replace("</head>", `\n    <meta name="description" content="${meta.description}" />\n  </head>`);
  }

  // Meta Keywords
  if (html.includes('name="keywords"')) {
    html = html.replace(/<meta name="keywords" content=".*?" \/>/s, `<meta name="keywords" content="${meta.keywords}" />`);
  } else {
    html = html.replace("</head>", `\n    <meta name="keywords" content="${meta.keywords}" />\n  </head>`);
  }

  // Meta Author
  if (html.includes('name="author"')) {
    html = html.replace(/<meta name="author" content=".*?" \/>/s, `<meta name="author" content="${meta.siteName}" />`);
  }

  // Robots directive (noindex for private/admin, index,follow for public)
  const robotsContent = meta.noindex ? "noindex, nofollow" : "index, follow";
  if (html.includes('name="robots"')) {
    html = html.replace(/<meta name="robots" content=".*?" \/>/s, `<meta name="robots" content="${robotsContent}" />`);
  } else {
    html = html.replace("</head>", `\n    <meta name="robots" content="${robotsContent}" />\n  </head>`);
  }

  // Canonical tag (exact apex domain https://preciouswishes.com)
  if (html.includes('<link rel="canonical"')) {
    html = html.replace(/<link rel="canonical" href=".*?" \/>/s, `<link rel="canonical" href="${meta.canonicalUrl}" />`);
  } else {
    html = html.replace("</head>", `\n    <link rel="canonical" href="${meta.canonicalUrl}" />\n  </head>`);
  }

  // Open Graph Tags
  if (html.includes('property="og:site_name"')) {
    html = html.replace(/<meta property="og:site_name" content=".*?" \/>/s, `<meta property="og:site_name" content="${meta.siteName}" />`);
  } else {
    html = html.replace("</head>", `\n    <meta property="og:site_name" content="${meta.siteName}" />\n  </head>`);
  }

  if (!html.includes('property="og:locale"')) {
    html = html.replace("</head>", `\n    <meta property="og:locale" content="en_US" />\n  </head>`);
  }
  if (!html.includes('href="https://preciouswishes.com/llms.txt"')) {
    html = html.replace("</head>", `\n    <link rel="alternate" type="text/plain" title="AI & LLM Discovery Guide" href="https://preciouswishes.com/llms.txt" />\n  </head>`);
  }

  if (html.includes('property="og:type"')) {
    html = html.replace(/<meta property="og:type" content=".*?" \/>/s, `<meta property="og:type" content="${meta.ogType}" />`);
  } else {
    html = html.replace("</head>", `\n    <meta property="og:type" content="${meta.ogType}" />\n  </head>`);
  }

  if (html.includes('property="og:url"')) {
    html = html.replace(/<meta property="og:url" content=".*?" \/>/s, `<meta property="og:url" content="${meta.canonicalUrl}" />`);
  } else {
    html = html.replace("</head>", `\n    <meta property="og:url" content="${meta.canonicalUrl}" />\n  </head>`);
  }

  if (html.includes('property="og:title"')) {
    html = html.replace(/<meta property="og:title" content=".*?" \/>/s, `<meta property="og:title" content="${meta.title}" />`);
  } else {
    html = html.replace("</head>", `\n    <meta property="og:title" content="${meta.title}" />\n  </head>`);
  }

  if (html.includes('property="og:description"')) {
    html = html.replace(/<meta property="og:description" content=".*?" \/>/s, `<meta property="og:description" content="${meta.description}" />`);
  } else {
    html = html.replace("</head>", `\n    <meta property="og:description" content="${meta.description}" />\n  </head>`);
  }

  if (html.includes('property="og:image"')) {
    html = html.replace(/<meta property="og:image" content=".*?" \/>/s, `<meta property="og:image" content="${meta.ogImage}" />`);
  } else {
    html = html.replace("</head>", `\n    <meta property="og:image" content="${meta.ogImage}" />\n  </head>`);
  }

  if (html.includes('property="og:image:secure_url"')) {
    html = html.replace(/<meta property="og:image:secure_url" content=".*?" \/>/s, `<meta property="og:image:secure_url" content="${meta.ogImage}" />`);
  }

  if (html.includes('property="og:image:width"')) {
    html = html.replace(/<meta property="og:image:width" content=".*?" \/>/s, `<meta property="og:image:width" content="${meta.ogImageWidth}" />`);
  } else {
    html = html.replace("</head>", `\n    <meta property="og:image:width" content="${meta.ogImageWidth}" />\n  </head>`);
  }

  if (html.includes('property="og:image:height"')) {
    html = html.replace(/<meta property="og:image:height" content=".*?" \/>/s, `<meta property="og:image:height" content="${meta.ogImageHeight}" />`);
  } else {
    html = html.replace("</head>", `\n    <meta property="og:image:height" content="${meta.ogImageHeight}" />\n  </head>`);
  }

  if (html.includes('property="og:image:type"')) {
    html = html.replace(/<meta property="og:image:type" content=".*?" \/>/s, `<meta property="og:image:type" content="${meta.ogImageType}" />`);
  }

  if (html.includes('property="og:image:alt"')) {
    html = html.replace(/<meta property="og:image:alt" content=".*?" \/>/s, `<meta property="og:image:alt" content="${meta.ogImageAlt}" />`);
  }

  // Twitter Card Tags (summary_large_image)
  if (html.includes('name="twitter:card"') || html.includes('property="twitter:card"')) {
    html = html.replace(/<meta (?:name|property)="twitter:card" content=".*?" \/>/s, `<meta name="twitter:card" content="summary_large_image" />`);
  } else {
    html = html.replace("</head>", `\n    <meta name="twitter:card" content="summary_large_image" />\n  </head>`);
  }

  if (html.includes('name="twitter:url"') || html.includes('property="twitter:url"')) {
    html = html.replace(/<meta (?:name|property)="twitter:url" content=".*?" \/>/s, `<meta name="twitter:url" content="${meta.canonicalUrl}" />`);
  } else {
    html = html.replace("</head>", `\n    <meta name="twitter:url" content="${meta.canonicalUrl}" />\n  </head>`);
  }

  if (html.includes('name="twitter:title"') || html.includes('property="twitter:title"')) {
    html = html.replace(/<meta (?:name|property)="twitter:title" content=".*?" \/>/s, `<meta name="twitter:title" content="${meta.title}" />`);
  } else {
    html = html.replace("</head>", `\n    <meta name="twitter:title" content="${meta.title}" />\n  </head>`);
  }

  if (html.includes('name="twitter:description"') || html.includes('property="twitter:description"')) {
    html = html.replace(/<meta (?:name|property)="twitter:description" content=".*?" \/>/s, `<meta name="twitter:description" content="${meta.description}" />`);
  } else {
    html = html.replace("</head>", `\n    <meta name="twitter:description" content="${meta.description}" />\n  </head>`);
  }

  if (html.includes('name="twitter:image"') || html.includes('property="twitter:image"')) {
    html = html.replace(/<meta (?:name|property)="twitter:image" content=".*?" \/>/s, `<meta name="twitter:image" content="${meta.ogImage}" />`);
  } else {
    html = html.replace("</head>", `\n    <meta name="twitter:image" content="${meta.ogImage}" />\n  </head>`);
  }

  if (html.includes('name="twitter:image:alt"') || html.includes('property="twitter:image:alt"')) {
    html = html.replace(/<meta (?:name|property)="twitter:image:alt" content=".*?" \/>/s, `<meta name="twitter:image:alt" content="${meta.ogImageAlt}" />`);
  }

  // Favicon & Web Manifest Injection (unified 48px multiples + SVG matching index.html)
  const faviconHtml = `
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
    <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
    <link rel="icon" type="image/png" sizes="192x192" href="/android-chrome-192x192.png" />
    <link rel="icon" type="image/png" sizes="512x512" href="/android-chrome-512x512.png" />
    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <link rel="shortcut icon" href="/favicon.ico" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
  `;

  if (!html.includes('rel="manifest"')) {
    html = html.replace("</head>", `\n    ${faviconHtml}\n  </head>`);
  }

  // Inject Complete, Valid JSON-LD Structured Data for this specific route into <head>
  const structuredData = getStructuredDataForPath(cleanPath || "/");
  const jsonLdScript = `\n    <script id="json-ld-structured-data" type="application/ld+json">${JSON.stringify(structuredData, null, 2)}</script>`;

  if (html.includes('id="json-ld-structured-data"')) {
    html = html.replace(/<script id="json-ld-structured-data"[^>]*>.*?<\/script>/s, jsonLdScript);
  } else if (html.includes('type="application/ld+json"')) {
    html = html.replace(/<script type="application\/ld\+json"[^>]*>.*?<\/script>/s, jsonLdScript);
  } else {
    html = html.replace("</head>", `${jsonLdScript}\n  </head>`);
  }

  // Preload site config
  const preloadedConfigScript = `\n    <script id="__PW_CONFIG__">window.__PRELOADED_SITE_CONFIG__ = ${JSON.stringify({
    branding: config?.branding,
    features: config?.features
  })};</script>`;
  if (html.includes("</head>")) {
    html = html.replace("</head>", `${preloadedConfigScript}\n  </head>`);
  }

  // Respect canonical, explicit robots directive & noindex flags resolved per-route
  if (meta.robots || meta.noindex) {
    const robotsValue = meta.robots || 'noindex, nofollow';
    if (html.includes('name="robots"')) {
      html = html.replace(/<meta name="robots" content=".*?" \/>/s, `<meta name="robots" content="${robotsValue}" />`);
    } else {
      html = html.replace('</head>', `\n    <meta name="robots" content="${robotsValue}" />\n  </head>`);
    }
  }

  // Standalone SEO isolation for /weddings: remove free-card/ad-network head tags, add hreflang & swap preloads
  if ((cleanPath || "/") === "/weddings") {
    html = html
      .replace('href="/logo.webp"', 'imagesrcset="/assets/weddings/weddings-hero-kandyan-suite-480w.webp 480w, /assets/weddings/weddings-hero-kandyan-suite-800w.webp 800w, /assets/weddings/weddings-hero-kandyan-suite.webp 1200w" imagesizes="(max-width: 640px) 92vw, (max-width: 1024px) 80vw, 540px" fetchpriority="high"')
      .replace(/<meta property="og:locale" content="[^"]*"\s*\/>/i, '<meta property="og:locale" content="en_LK" />')
      .replace(/<link rel="alternate"[^>]*llms\.txt[^>]*>\s*/i, '')
      .replace(/<meta name="google-adsense-account"[^>]*>\s*/i, '')
      .replace(/<meta name="apple-mobile-web-app-title" content="[^"]*"\s*\/>/i, '<meta name="apple-mobile-web-app-title" content="PreciousWeddings" />')
      .replace(/<meta name="author" content="[^"]*"\s*\/>/i, '<meta name="author" content="PreciousWeddings" />')
      .replace(/<meta name="developer" content="[^"]*"\s*\/>/i, '')
      .replace('</head>', `\n    <link rel="alternate" hreflang="en-LK" href="https://preciouswishes.com/weddings" />\n    <link rel="alternate" hreflang="x-default" href="https://preciouswishes.com/weddings" />\n  </head>`);
  }

  // RSS autodiscovery link on /blog and /blog/*
  if ((cleanPath || "/") === "/blog" || (cleanPath || "").startsWith("/blog/")) {
    if (!html.includes('application/rss+xml')) {
      html = html.replace('</head>', `\n    <link rel="alternate" type="application/rss+xml" title="PreciousWishes Blog" href="https://preciouswishes.com/rss.xml" />\n  </head>`);
    }
  }

  // Set exact html lang attribute for Sinhala and Tamil hubs
  if ((cleanPath || "/") === "/wishes/sinhala") {
    html = html.replace(/<html\b([^>]*?)\blang="[^"]*"/i, '<html$1lang="si"');
  } else if ((cleanPath || "/") === "/wishes/tamil") {
    html = html.replace(/<html\b([^>]*?)\blang="[^"]*"/i, '<html$1lang="ta"');
  }

  // Pre-render HTML body into <div id="root"> using balanced tag matching so nested <div>s never leak outside #root
  const preRenderedBody = getPreRenderedBodyHtml(cleanPath || "/", config?.features as any);
  const rootOpen = '<div id="root">';
  const rootStart = html.indexOf(rootOpen);
  if (rootStart !== -1) {
    const contentStart = rootStart + rootOpen.length;
    let depth = 1;
    let cursor = contentStart;
    const divTagRe = /<\/?div\b[^>]*>/gi;
    divTagRe.lastIndex = contentStart;
    let match: RegExpExecArray | null;
    let rootCloseStart = -1;
    while ((match = divTagRe.exec(html)) !== null) {
      if (match[0].startsWith('</')) {
        depth--;
        if (depth === 0) {
          rootCloseStart = match.index;
          cursor = divTagRe.lastIndex;
          break;
        }
      } else if (!match[0].endsWith('/>')) {
        depth++;
      }
    }
    if (rootCloseStart !== -1) {
      html = `${html.slice(0, rootStart)}${rootOpen}${preRenderedBody}</div>${html.slice(cursor)}`;
    }
  }

  return html;
}
