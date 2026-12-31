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
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Star
} from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { QUICK_BUILD_TEMPLATES } from '../constants';
import { trackCustomEvent } from '../hooks/usePageTracker';
import { CardTemplatePreview } from '../components/CardTemplatePreview';
import { TemplatePreviewModal } from '../components/TemplatePreviewModal';
import { PopularWishesDirectory } from '../components/PopularWishesDirectory';
import { createShortCard } from '../lib/cardApi';

export type KeywordPageType =
  | 'greeting-card-generator'
  | 'birthday-card-generator'
  | 'congratulations-card-generator'
  | 'wish-generator'
  | 'wish-friends'
  | 'cheer-people'
  | 'cheerup-a-friend'
  | 'good-luck-wishes'
  | 'wedding-invitations'
  | 'anniversary-wishes'
  | 'holiday-cards';

interface EtiquetteTip {
  title: string;
  advice: string;
}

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
  etiquetteTips: EtiquetteTip[];
  faqs: Array<{ q: string; a: string }>;
}

const KEYWORD_CONFIGS: Record<KeywordPageType, KeywordConfig> = {
  'greeting-card-generator': {
    type: 'greeting-card-generator',
    badge: 'Universal Greeting Card Generator',
    h1: 'Free Greeting Card Generator Online',
    subtitle: 'Create and send customized digital greeting cards for any life milestone. Choose artisanal templates, personalize typography and acoustics, and share via private short links in seconds.',
    metaTitle: 'Free Greeting Card Generator: Custom E-Cards Online',
    metaDescription: 'Free greeting card generator with customizable editor, multi-instrument music, and instant shareable links. Design personalized digital cards for any occasion with zero fees or sign-up.',
    keywords: 'greeting card generator, free greeting card generator, card generator online, make cards online, digital card generator, free e-card maker, shareable greeting cards',
    occasionFilter: 'all',
    icon: <Gift size={24} className="text-amber-400" />,
    heroGradient: 'from-amber-600 via-rose-600 to-purple-800',
    sampleWishes: [
      'Wishing you endless moments of happiness, peaceful mornings, and joyful celebrations today and always!',
      'Sending the warmest thoughts, big hugs, and heartfelt blessings across the miles to you and your loved ones.',
      'May your days be sprinkled with love, laughter, and the gentle comfort of people who cherish you.',
      'Thinking of you today and sending a gentle reminder of how much light and inspiration you bring into our lives.',
      'May the season ahead bring peaceful moments of rest, rewarding victories, and good health for you and yours.',
      'Just a little note to say hello, send warm thoughts across the distance, and wish you a truly beautiful week.',
      'May your home always be filled with warmth, your mind with tranquility, and your heart with quiet contentment.',
      'Sending you positive energy, steady strength, and joyful blessings for every step of your ongoing journey.'
    ],
    etiquetteTips: [
      {
        title: 'Lead with Personal Specificity',
        advice: 'Mention a shared memory or unique character trait rather than relying solely on generic pleasantries. Authentic sincerity resonates far more deeply than formal polish.'
      },
      {
        title: 'Balance Tone and Relationship',
        advice: 'Align your typography and audio with the relationship: warm playful fonts for close friends, elegant serif lettering for mentors, coworkers, or formal celebrations.'
      },
      {
        title: 'Keep Digital Reading Comfortable',
        advice: 'Digital card recipients usually view messages on mobile displays. Aim for 25 to 70 words of focused, impactful sentiment so the note can be absorbed in a single unhurried breath.'
      },
      {
        title: 'Pair Music with Intention',
        advice: 'Choose an acoustic backdrop that matches the emotional climate: quiet acoustic guitar for sincere reflection, cheerful bells for festivities, or gentle piano for comforting well-wishes.'
      }
    ],
    faqs: [
      {
        q: 'Is this greeting card generator free to use?',
        a: 'Standard 3D greeting cards and Quick Wish are free with zero sign-up. Doodles use a short sponsor clip, and PreciousWeddings (/weddings) offers bespoke wedding invitations at LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp.'
      },
      {
        q: 'How do shareable links work for greeting cards?',
        a: 'When you finalize your card, we encode your design parameters into an ultra-short link. Anyone who taps the link sees an interactive 3D unboxing envelope animation directly in their mobile or desktop browser without installing an app.'
      },
      {
        q: 'Do you store our personal messages or card data?',
        a: 'No. PreciousWishes operates on a privacy-first architecture: your custom text, names, and design choices are stored directly in the encrypted URL payload without tracking cookies or personal profile databases.'
      },
      {
        q: 'Can I add custom background music to the card?',
        a: 'Yes! You can choose from our ambient procedural soundscapes or upload your own favorite MP3 audio track to give your card a truly personal soundtrack.'
      },
      {
        q: 'Can recipients open cards across both iPhone and Android?',
        a: 'Yes. Our card unboxing engine is engineered with responsive WebGL and CSS 3D transforms that run natively at 60fps across Safari, Chrome, Edge, and Firefox.'
      }
    ]
  },
  'birthday-card-generator': {
    type: 'birthday-card-generator',
    badge: 'Birthday Greeting Card Generator',
    h1: 'Free Birthday Card Generator & Wish Maker',
    subtitle: 'Generate personalized birthday cards with cake stamps, festive balloon animations, happy birthday music chimes, and instant WhatsApp share links. Free with no account required.',
    metaTitle: 'Free Birthday Card Generator & Wish Maker Online',
    metaDescription: 'Best free birthday card generator. Create personalized birthday e-cards with songs, cake stickers, and instant WhatsApp share links. Free with no data stored.',
    keywords: 'birthday card generator, free birthday card generator, birthday wish generator, birthday cards online, make birthday wishes online, birthday e-card maker, free birthday card with music',
    occasionFilter: 'birthday',
    icon: <Cake size={24} className="text-rose-400" />,
    heroGradient: 'from-rose-600 via-amber-500 to-orange-600',
    sampleWishes: [
      'Happy Birthday! May your day be filled with warm smiles, delicious cake, and boundless sweet moments with the ones you love!',
      'Another spectacular trip around the sun! Wishing you a year ahead full of adventure, good health, and joyful dreams fulfilled.',
      'Happy Birthday to someone who makes the whole world a brighter, happier place just by being in it!',
      'Cheers to you on your special day! May the next twelve months bring you closer to every goal you have set your heart on.',
      'Wishing you a birthday as unforgettable, vibrant, and genuinely delightful as you are to everyone around you!',
      'May this year bring new passions, peaceful mornings, thrilling adventures, and love that surrounds you every single day.',
      'Happy Birthday! Take time today to celebrate all your accomplishments, big and small. You deserve the world today!',
      'Sending huge birthday hugs across the miles! Raising a virtual glass to your continued health, success, and joy.'
    ],
    etiquetteTips: [
      {
        title: 'Celebrate the Person, Not Just the Age',
        advice: 'Focus on who they have become and the joy they spread. While milestone jokes can be humorous, anchor your note in genuine appreciation for their character.'
      },
      {
        title: 'Address Future Hopes and Aspirations',
        advice: 'Include a forward-looking blessing: wish them peace in their studies, fulfillment in their career, or excitement in upcoming personal travels.'
      },
      {
        title: 'Timeliness Matters Across Time Zones',
        advice: 'Because our links deliver in under one second, you can send an interactive birthday envelope the exact moment their local midnight strikes!'
      },
      {
        title: 'Milestone Birthdays Deserve Nostalgia',
        advice: 'For 18th, 21st, 30th, 50th, or 60th birthdays, reference an enduring quality that has remained steadfast over the years.'
      }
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
    metaTitle: 'Free Congratulations Card Generator Online',
    metaDescription: 'Design and send custom congratulations cards for graduations, weddings, and milestones with festive music and instant short links. Free forever with no paywalls or sign-up required.',
    keywords: 'congratulations card generator, congratulations cards online, wedding card generator, graduation card generator, free congratulations e-card, milestone celebration generator',
    occasionFilter: 'congratulations',
    icon: <Trophy size={24} className="text-yellow-400" />,
    heroGradient: 'from-amber-600 via-emerald-600 to-cyan-700',
    sampleWishes: [
      'Huge congratulations on your spectacular milestone! Your hard work, dedication, and persistence have paid off in the most inspiring way.',
      'Bravo! Celebrating your amazing success today and cheering you on as you embark on this exciting new chapter.',
      'Congratulations! Wishing you continued triumph, happiness, and pride in everything you have accomplished.',
      'Your tireless dedication and resilience have culminated in this well-deserved victory. We could not be prouder of you!',
      'Here is to the end of one inspiring chapter and the glorious beginning of the next! Congratulations on your graduation!',
      'A massive promotion for a truly exceptional leader. Celebrating your brilliance today and excited for what lies ahead.',
      'Congratulations on taking the leap and reaching your goal! Your courage and vision continue to inspire everyone around you.',
      'Sending joyful congratulations and warmest wishes for continued breakthroughs, flourishing success, and enduring pride!'
    ],
    etiquetteTips: [
      {
        title: 'Acknowledge the Effort Behind the Triumph',
        advice: 'Triumphs rarely happen overnight. Highlighting the late nights, discipline, and sacrifices made makes your congratulations feel deeply validating.'
      },
      {
        title: 'Maintain Appropriate Professional Boundaries',
        advice: 'For colleagues or supervisors, keep the tone warm yet dignified. Use clean serif typography and celebratory brass or classical piano audio.'
      },
      {
        title: 'Look Ahead with Optimism',
        advice: 'Complement the praise with enthusiasm for their upcoming responsibilities, studies, or entrepreneurial adventures.'
      },
      {
        title: 'Prompt Delivery Multiplies Joy',
        advice: 'Send your card on the day the announcement is made or within 48 hours while the excitement and pride are at their absolute peak.'
      }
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
    metaTitle: 'Free Online Wish Maker & Wish Generator',
    metaDescription: 'Make wishes online with our free online wish maker and wish generator. Send interactive wish cards with shareable links and gentle music. No sign-up required.',
    keywords: 'free wish card, free online wish maker, wish generator, make wishes online, online wish maker, send wish online, free e-wish generator, instant wish card link',
    occasionFilter: 'all',
    icon: <Heart size={24} className="text-rose-400" />,
    heroGradient: 'from-indigo-600 via-rose-500 to-amber-500',
    sampleWishes: [
      'Sending you a special wish today: may peace surround your footsteps and boundless joy fill your heart!',
      'A warm wish from across the distance to remind you how deeply loved and appreciated you are every single day.',
      'Make a wish, close your eyes, and trust that the universe has something wonderfully beautiful planned for your journey.',
      'Wishing you a morning filled with hope, an afternoon filled with progress, and an evening filled with sweet rest.',
      'May all your quiet hopes and private dreams find their wings and gently come to life this season.',
      'Sending a pocketful of sunshine and positive energy your way to brighten your path and lift your spirit.',
      'May every closed door lead you to a grander doorway of opportunity, joy, and profound fulfillment.',
      'Here is a sincere wish for calm waters, courageous leaps, and steady joy throughout everything you do today.'
    ],
    etiquetteTips: [
      {
        title: 'Spontaneous Warmth Outweighs Occasion',
        advice: 'You do not need a calendar holiday to send a wish. A surprise Tuesday note often touches someone more profoundly than a scheduled greeting.'
      },
      {
        title: 'Keep the Sentiment Uplifting and Unconditional',
        advice: 'Send a wish without requiring an immediate obligation or response. Pure, no-strings-attached goodwill creates an atmosphere of gentle comfort.'
      },
      {
        title: 'Focus on Universal Human Desires',
        advice: 'Peace of mind, resilience, restful sleep, and loving companionship are universal blessings that resonate with every person.'
      },
      {
        title: 'Encourage Reciprocal Interaction',
        advice: 'Our wish generator allows recipients to immediately tap \'Make Your Own Wish\' to forward kindness onward to others in their life.'
      }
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
    badge: 'Friendship Appreciation Keepsakes',
    h1: 'Wish Friends with Instant 3D Celebration Cards',
    subtitle: 'Looking to wish friends a wonderful day, happy birthday, or just say hello? Enter your name and send a personalized 3D gift box with bursting confetti and uplifting fanfare in 5 seconds. 100% free with no sign-up.',
    metaTitle: 'Wish Friends Online Free: Instant 3D Cards & Confetti',
    metaDescription: 'Wish friends happiness, love, and celebration in 5 seconds. Free digital gift boxes with confetti, party horns, and gentle chimes. Send free wishes to friends on preciouswishes.com.',
    keywords: 'wish friends, wish friends online, send wishes to friends, daily friendship wishes, cheer people, preciouswishes.com, free wish platform, friendship card generator',
    occasionFilter: 'birthday',
    icon: <Heart size={24} className="text-rose-400" />,
    heroGradient: 'from-rose-600 via-amber-500 to-orange-600',
    sampleWishes: [
      'Sending the warmest hugs and sweetest smiles across the miles! So lucky to have a friend like you in my life.',
      'Just a quick daily reminder that you are loved, appreciated, and cherished more than words can say!',
      'Wishing you a day filled with laughter, cozy moments, and all the sweet things that make you smile.',
      'No matter how busy our schedules get or how many miles stand between us, you will always be one of my favorite people.',
      'Thank you for being the kind of friend who makes the world feel lighter and everyday adventures feel extraordinary.',
      'Sending you a virtual coffee date and a giant high-five! So grateful for your humor, loyalty, and boundless empathy.',
      'To my partner in crime and keeper of secrets: wishing you the absolute happiest, brightest day imaginable!',
      'Life is simply richer and far more fun with you as a friend. Cheers to many more shared memories ahead!'
    ],
    etiquetteTips: [
      {
        title: 'Include Inside Humor and Shared Shorthand',
        advice: 'Friendships thrive on shared history. A subtle nod to a private running joke or a memorable trip together turns a standard card into an intimate keepsake.'
      },
      {
        title: 'Bridge Long-Distance Gaps Gently',
        advice: 'When friends live across oceans, acknowledge the physical distance while emphasizing that your emotional bond remains unchanged by geography.'
      },
      {
        title: 'Celebrate Without Needing an Excuse',
        advice: 'Friendship check-ins sent "just because" demonstrate proactive loyalty and reinforce that they are on your mind on ordinary weekdays.'
      },
      {
        title: 'Match the Acoustic Energy',
        advice: 'For lively childhood buddies, pick festive brass fanfare; for intimate confidants, choose peaceful acoustic fingerpicking.'
      }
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
    badge: 'Uplifting & Encouragement Care Cards',
    h1: 'Send Encouragement & Cheer-Up Care Cards Online',
    subtitle: 'Brighten someone\'s difficult day with thoughtful words of strength, gentle golden acoustic chimes, and an interactive 3D unboxing experience. Ideal for coworkers coping with burnout, friends navigating life stress, or loved ones in recovery.',
    metaTitle: 'Encouragement & Cheer-Up Care Cards Online Free',
    metaDescription: 'Send thoughtful encouragement cards and uplifting wishes to support coworkers, family, and loved ones through tough times. Free 3D unboxing cards with soothing chimes on preciouswishes.com.',
    keywords: 'encouragement cards, cheer people up, uplifting wishes, comfort cards online, support cards, mental health care card, send positive thoughts, get well encouragement',
    occasionFilter: 'getwell',
    icon: <Star size={24} className="text-amber-400" />,
    heroGradient: 'from-amber-600 via-yellow-500 to-orange-600',
    sampleWishes: [
      'Sending you warm sunlight, peaceful thoughts, and the gentle reminder that you are never alone. Brighter days are ahead!',
      'Take a deep breath and remember how strong and resilient you are. Whatever you are facing, you have got this and we are in your corner.',
      'Just dropping in with a gentle hug and warm wishes to remind you that your kindness makes the whole world a brighter place.',
      'During heavy seasons, give yourself permission to rest. You do not have to carry everything all at once. Healing takes its own time.',
      'Sending quiet strength, peaceful evenings, and sincere wishes for a smooth, gentle recovery. Thinking of you constantly.',
      'May today bring you small pockets of unexpected peace, kind words, and the comforting knowledge that you are deeply cared for.',
      'Hard chapters do not define the whole story. Believing in your perseverance and wishing you courage for the days ahead.',
      'Sending restful energy and warm blessings across the miles. Take all the time you need to recharge and heal.'
    ],
    etiquetteTips: [
      {
        title: 'Avoid Toxic Positivity or Trite Cliches',
        advice: 'Phrases like "everything happens for a reason" can unintentionally minimize authentic distress. Instead, validate their feelings and offer steady presence.'
      },
      {
        title: 'Offer Low-Pressure Solidarity',
        advice: 'Explicitly state "No need to reply to this note; just wanted you to know you are in my thoughts." This removes emotional labor from someone already exhausted.'
      },
      {
        title: 'Respect Workplace and Professional Boundaries',
        advice: 'When cheering up a colleague or direct report, focus on their well-being and rest, reassuring them that their health comes before office deliverables.'
      },
      {
        title: 'Use Soothing, Low-Contrast Visuals',
        advice: 'For care and encouragement cards, soft sage greens, warm creams, and gentle acoustic guitar or piano melodies provide a calm, healing ambiance.'
      }
    ],
    faqs: [
      {
        q: 'What situations are cheer-up and encouragement care cards best for?',
        a: 'They are ideal for anyone experiencing stressful life transitions: medical procedures or hospital recovery, bereavement, exam burnout, workplace layoffs, divorce, or simply a difficult week.'
      },
      {
        q: 'How does sending a cheer-up care card work on PreciousWishes?',
        a: 'Enter your name, pick an encouraging message, and copy your link. The recipient opens a warm glowing gift box that plays comforting chimes and reveals your uplifting words without downloading any apps.'
      },
      {
        q: 'Can I send encouragement cards to coworkers without seeming overly informal?',
        a: 'Absolutely. Our curated messages feature respectful, supportive phrasing that conveys professional care and dignity while respecting personal boundaries.'
      },
      {
        q: 'Is there any pressure on the recipient to create an account to view it?',
        a: 'None whatsoever. The recipient clicks the link and views the soothing 3D envelope opening immediately in their mobile browser with complete privacy.'
      }
    ]
  },
  'cheerup-a-friend': {
    type: 'cheerup-a-friend',
    badge: 'Best Friend Comfort & Smile Cards',
    h1: 'Cheer Up a Friend: Free Virtual Hugs & Confetti Cards',
    subtitle: 'When your best friend or companion is having a rough day, remind them how cherished they are. Send an instant cheer-up card with bursting celebratory confetti, warm acoustic guitar melodies, and unconditional friendship love. 100% free with no apps required.',
    metaTitle: 'Cheer Up a Friend: Free Virtual Hugs & Confetti Cards',
    metaDescription: 'Cheer up your best friend with instant 3D gift box unboxing, warm words of encouragement, and celebration confetti. 100% free with zero sign-up on preciouswishes.com.',
    keywords: 'cheer up a friend, cheer up friend card, virtual hugs for best friend, friendship cheer up, brighten friend day, friend encouragement card, friendship ecard free',
    occasionFilter: 'getwell',
    icon: <Heart size={24} className="text-pink-400" />,
    heroGradient: 'from-pink-600 via-rose-500 to-amber-500',
    sampleWishes: [
      'Hey bestie, I know things feel heavy right now, but you are so strong, resilient, and deeply loved. Always here for you no matter what!',
      'Sending you a giant virtual hug and an extra dose of golden sunshine today. Keep your chin up, my wonderful friend!',
      'You are doing so much better than you think you are. Be gentle with yourself today. Brighter moments and big belly laughs are right around the corner.',
      'Just a reminder that you survived 100% of your worst days so far, and you will get through this one too! Rooting for you always.',
      'Order your favorite takeout, curl up in your softest blanket, and let me know when you want to vent or just sit in peaceful silence together.',
      'The world needs your smile, but it is okay to not be okay today. I am in your corner through the storms just as much as the sunshine.',
      'Sending you a burst of virtual confetti, your favorite playlist vibes, and a reminder that you are irreplaceable in my life!',
      'To my favorite human: sending love, good food energy, and endless patience your way today. You are going to conquer this obstacle!'
    ],
    etiquetteTips: [
      {
        title: 'Combine Sincere Empathy with Gentle Humor',
        advice: 'Close friendships have license for lighthearted affection. A balance of "I am always here for you" paired with an invitation to vent or order comfort food is comforting and authentic.'
      },
      {
        title: 'Validate Their Right to Feel Down',
        advice: 'Rather than forcing an immediate smile, let them know it is completely okay to feel sad, frustrated, or tired. Unconditional validation brings real relief.'
      },
      {
        title: 'Offer Specific, Tangible Acts of Care',
        advice: 'Offer concrete comfort: "I am ready for a 2-hour phone call tonight", "Let me drop off soup", or "Let\'s watch a movie together on Discord whenever you feel ready."'
      },
      {
        title: 'Use Vibrant, Uplifting Visual Animations',
        advice: 'Pink and rose gold palettes paired with bursting confetti poppers and acoustic guitar riffs deliver an instant sensory pick-me-up on their phone screen.'
      }
    ],
    faqs: [
      {
        q: 'How quickly can I cheer up a friend with this card?',
        a: 'It takes literally 5 seconds! Just enter your name, select a warm encouragement wish, click generate, and text the link to your friend on WhatsApp, iMessage, or Instagram.'
      },
      {
        q: 'Will the 3D card open smoothly on my friend\'s smartphone?',
        a: 'Yes! It opens directly in Safari, Chrome, Samsung Internet, or any mobile browser with smooth 60fps 3D unboxing animations, celebratory audio, and zero app downloads.'
      },
      {
        q: 'Can my friend reply back with a return card?',
        a: 'Yes! Underneath the unboxing card, there is an instant one-click form where your friend can easily reply back with their own thoughts or a thank-you note.'
      },
      {
        q: 'Is it completely free with no hidden charges or subscriptions?',
        a: 'Standard 3D greeting cards and Quick Wish are free with zero sign-up. Doodles use a short sponsor clip per draft, and PreciousWeddings (/weddings) invites are LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp.'
      }
    ]
  },
  'good-luck-wishes': {
    type: 'good-luck-wishes',
    badge: 'Good Luck & Victory Horns',
    h1: 'Good Luck Wishes with Blasting Confetti & Fanfare Horns',
    subtitle: 'Wish someone the best of luck for exams, job interviews, competitions, and new beginnings. High-energy celebratory brass horns and confetti cannons in 5 seconds. Free on preciouswishes.com.',
    metaTitle: 'Good Luck Wishes with Confetti & Party Horns',
    metaDescription: 'Send high-energy good luck wishes with celebratory brass horns and confetti blasts. Perfect for exams, interviews, and big milestones on preciouswishes.com.',
    keywords: 'good luck wishes, send good luck wish, good luck cards with sound, confetti blasting wishes, cheer people, wish friends, free wish platform, preciouswishes.com',
    occasionFilter: 'congratulations',
    icon: <Trophy size={24} className="text-yellow-400" />,
    heroGradient: 'from-emerald-600 via-teal-500 to-cyan-600',
    sampleWishes: [
      'Sending you total confidence, razor-sharp focus, and unstoppable good luck! You have worked so hard, so go crush it!',
      'Believe in yourself as much as I believe in you! Walk into that room with your head held high and own the moment. You\'ve got this!',
      'Wishing you the absolute best of luck today! May all your preparation, discipline, and talent shine brilliantly!',
      'Take a deep breath and trust your preparation. You are more than ready for this test. Go show them what you are capable of!',
      'Here is to knocking it out of the park! Sending positive vibes, good fortune, and enthusiastic cheers for your big presentation!',
      'Best of luck on your new job interview! Remember to speak with confidence and let your authentic brilliance shine through.',
      'May fortune smile on you today, every question fall into your wheelhouse, and every opportunity open its door wide!',
      'Cheering you on at the top of our lungs! You have trained for this moment. Trust your instincts and enjoy the triumph!'
    ],
    etiquetteTips: [
      {
        title: 'Focus on Preparation Rather Than Mere Chance',
        advice: 'The best good-luck wishes remind the recipient of their diligent preparation and intrinsic talent, turning passive superstition into active self-confidence.'
      },
      {
        title: 'Time Your Delivery Strategically',
        advice: 'Send your card the morning of the exam or interview, or the evening prior, so they read your encouraging words right before stepping onto the stage.'
      },
      {
        title: 'Calm Performance Anxiety',
        advice: 'Keep the message concise and energetic. Overly long explanations can overwhelm someone who is already focused on mental rehearsal.'
      },
      {
        title: 'Energize with High-Impact Acoustics',
        advice: 'Choose triumphant brass horns and confetti sound effects to trigger a psychological burst of adrenaline and optimism.'
      }
    ],
    faqs: [
      {
        q: 'What sound effects play on good luck wishes?',
        a: 'Our good luck wishes feature a triumphant brass fanfare horn blast and celebratory confetti popper audio that energizes the recipient!'
      },
      {
        q: 'Is it suitable for professional exams and job interviews?',
        a: 'Yes! It strikes the ideal balance between high-energy encouragement and genuine warmth, making it popular for bar exams, medical boards, and corporate interviews.'
      },
      {
        q: 'Is it completely free to send?',
        a: 'Yes, 100% free with no sign-up or payments.'
      }
    ]
  },
  'wedding-invitations': {
    type: 'wedding-invitations',
    badge: 'PreciousWeddings • 3D Digital Invites',
    h1: '3D Animated Wedding Invitations Online',
    subtitle: 'Create an interactive 3D animated wedding invitation online and send your WhatsApp wedding invitation with RSVP, guest table seating, and venue directions via PreciousWeddings.',
    metaTitle: '3D Digital Wedding Invitations Online | PreciousWishes',
    metaDescription: 'Create 3D animated wedding invitations online with PreciousWeddings. Share digital WhatsApp wedding invitations with live guest RSVP and table seating.',
    keywords: '3D animated wedding invitation online, WhatsApp wedding invitation with RSVP, digital wedding invitation, PreciousWeddings, wedding card maker',
    occasionFilter: 'wedding',
    icon: <Heart size={24} className="text-amber-300" />,
    heroGradient: 'from-stone-900 via-amber-900 to-stone-800',
    sampleWishes: [
      'Together with our families, we joyfully invite you to share in our celebration of love, vows, and new beginnings.',
      'Your presence is the greatest blessing on our wedding day. Tap to open your invitation and confirm your seat.',
      'Save the date and join us for an unforgettable evening of music, warmth, and cherished memories.',
      'With hearts full of gratitude, we welcome you to witness the start of our forever together.'
    ],
    etiquetteTips: [
      {
        title: 'Share Early via WhatsApp & Short Links',
        advice: 'Send your digital wedding invitation 6 to 8 weeks ahead so guests can tap once to view ceremony timings, dress notes, and venue maps.'
      },
      {
        title: 'Simplify Guest RSVP & Table Planning',
        advice: 'Using PreciousWeddings lets guests confirm attendance directly from their phones while you track meal preferences and seating smoothly.'
      },
      {
        title: 'Match Theme to Ceremony Heritage',
        advice: 'Choose Kandyan, Traditional, Western, or Military stationery styling so the envelope opening sets the tone before guests arrive.'
      },
      {
        title: 'Pair with Gentle Instrumental Audio',
        advice: 'Subtle acoustic chimes or string melodies elevate the 3D card reveal into a keepsake worth revisiting.'
      }
    ],
    faqs: [
      {
        q: 'How does the WhatsApp wedding invitation with RSVP work?',
        a: 'PreciousWeddings generates a clean short URL you can paste directly into WhatsApp. Guests tap the link to open your animated 3D invitation and submit their RSVP in seconds.'
      },
      {
        q: 'Can I customize 3D wedding greeting cards for free too?',
        a: 'Yes! Standard 3D wedding wishes and congratulations greeting cards in the PreciousWishes Studio are free with zero sign-up. The full PreciousWeddings digital invitation suite, with private RSVP, table seating and venue maps, is priced at LKR 2,500 for up to 100 guests on /weddings. More than 100 guests? Message us on WhatsApp.'
      },
      {
        q: 'Do guests need an app to view the digital wedding invitation?',
        a: 'No app or login is required. Every invitation opens smoothly in mobile and desktop browsers.'
      }
    ]
  },
  'anniversary-wishes': {
    type: 'anniversary-wishes',
    badge: 'Interactive Anniversary Wishes Maker',
    h1: 'Free 3D Anniversary Cards & Wishes Maker',
    subtitle: 'Design free 3D anniversary cards online with our interactive anniversary wishes maker. Pair romantic stationery, wax-sealed envelopes, and acoustic melodies with zero sign-up.',
    metaTitle: 'Free 3D Anniversary Cards & Wishes Maker | PreciousWishes',
    metaDescription: 'Design free 3D anniversary cards online with our interactive anniversary wishes maker. Add romantic chimes, wax seals, and share via short links today.',
    keywords: 'free 3D anniversary cards online, interactive anniversary wishes maker, digital anniversary card, romantic wedding anniversary wishes',
    occasionFilter: 'anniversary',
    icon: <Heart size={24} className="text-rose-300" />,
    heroGradient: 'from-rose-900 via-amber-900 to-stone-900',
    sampleWishes: [
      'Every year beside you feels richer, kinder, and brighter than the one before. Happy Anniversary to my favorite person.',
      'Through quiet mornings and grand adventures, choosing you remains the easiest promise of my life.',
      'Wishing you both a milestone anniversary filled with laughter, gratitude, and many joyful decades ahead.',
      'Here is to another year of shared inside jokes, patient love, and building a life we adore.'
    ],
    etiquetteTips: [
      {
        title: 'Recall One Specific Shared Moment',
        advice: 'Anchor your anniversary note in a real memory from the past year, such as a quiet trip, milestone, or small kindness, rather than broad clichés.'
      },
      {
        title: 'Use Warm Typography & Evening Hues',
        advice: 'Deep midnight gold, botanical linen, and serif italics lend timeless romance to milestone 1st, 10th, or 25th anniversaries.'
      },
      {
        title: 'Add Romantic Acoustic Audio',
        advice: 'Pair your 3D wax-seal reveal with soft chime or string melodies so opening the card feels unhurried and personal.'
      },
      {
        title: 'Share Privately Across Any Distance',
        advice: 'Send your encrypted short link via WhatsApp, iMessage, or email so it opens smoothly without accounts or downloads.'
      }
    ],
    faqs: [
      {
        q: 'Are all 3D anniversary cards completely free online?',
        a: 'Yes! Every 3D anniversary card template, envelope reveal, and romantic melody on PreciousWishes is 100% free with zero paywalls.'
      },
      {
        q: 'Can I customize the card with our names and photos?',
        a: 'Yes. Open any anniversary template in the Studio to add custom text, personal photos, stickers, and your preferred font pairing.'
      },
      {
        q: 'How fast can I send an anniversary wish?',
        a: 'Pick a message here to generate an instant 3D wish link in seconds, or open the Studio for full multi-layer customization.'
      }
    ]
  },
  'holiday-cards': {
    type: 'holiday-cards',
    badge: 'Seasonal, Christmas & New Year 3D E-Cards',
    h1: 'Free 3D Holiday E-Cards & Seasonal Cards',
    subtitle: 'Send 3D holiday and New Year e-cards featuring falling snow, festive artwork, acoustic carols and instant WhatsApp short links. Standard 3D cards and Quick Wish are free with zero sign-up, Doodles use a short sponsor clip, and PreciousWeddings invites are LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp.',
    metaTitle: 'Free 3D Holiday E-Cards & Seasonal Cards | PreciousWishes',
    metaDescription: 'Send 3D holiday and New Year e-cards with falling snow, festive acoustic carols, and instant WhatsApp short links.',
    keywords: 'free 3D holiday e-cards, digital seasonal greeting cards, animated Christmas e-cards, winter holiday wishes, free online seasonal cards',
    occasionFilter: 'holidays-christmas',
    icon: <Star size={24} className="text-amber-300" />,
    heroGradient: 'from-emerald-950 via-red-950 to-stone-900',
    sampleWishes: [
      'Happy New Year 2027! Wishing you fresh beginnings, good health, and joyful days worth remembering.',
      'Wishing your home warmth, peaceful winter evenings, and joyful moments with everyone you hold dear this holiday season.',
      'May your holidays sparkle with laughter, heartfelt gratitude, and bright hopes for the New Year ahead.',
      'Warmest holiday wishes to you and your family! Thank you for making this past year so memorable.'
    ],
    etiquetteTips: [
      {
        title: 'Send Seasonal Cards Across Time Zones Effortlessly',
        advice: 'Digital holiday e-cards arrive instantly without postal delays, making them ideal for distant relatives, overseas friends, and remote teams.'
      },
      {
        title: 'Pair Winter Visuals with Festive Carols',
        advice: 'Combine pine candlelight, velvet ribbon stationery, or snowfall scenes with gentle chime carols for an immersive 3D reveal.'
      },
      {
        title: 'Keep Messages Inclusive & Sincere',
        advice: 'For colleagues and diverse friend groups, focus on warmth, rest, gratitude, and bright wishes for the New Year.'
      },
      {
        title: 'Try the Dedicated Christmas & New Year Studio',
        advice: 'Visit our festive Christmas & New Year 3D Card Studio for New Year 2027 champagne keepsakes, pine tree, and golden bell cards.'
      }
    ],
    faqs: [
      {
        q: 'Are your 3D holiday and Christmas e-cards free?',
        a: 'Yes! You can design and share unlimited 3D holiday e-cards and seasonal greeting cards for free with zero sign-up.'
      },
      {
        q: 'Do seasonal cards include snow animations and music?',
        a: 'Yes. Select holiday templates feature falling snow particles, wax-seal envelope physics, and warm seasonal chimes.'
      },
      {
        q: 'Can I share one holiday card link with family groups?',
        a: 'Yes, copy your short link and share it directly in family WhatsApp chats, iMessage, or email newsletters.'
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
  const [previewTemplate, setPreviewTemplate] = useState<(typeof QUICK_BUILD_TEMPLATES)[0] | null>(null);

  // Filter templates (put New Year 2027 first on /holiday-cards)
  const matchingTemplates = config.occasionFilter === 'all'
    ? QUICK_BUILD_TEMPLATES.slice(0, 8)
    : (() => {
        const list = QUICK_BUILD_TEMPLATES.filter(
          (t) =>
            t.occasion === config.occasionFilter ||
            t.category === config.occasionFilter ||
            t.occasion === 'birthday'
        );
        if (config.type === 'holiday-cards') {
          const priorityIds = ['newyear-2027-letterpress', 'newyear-2027-coupe'];
          const picked = list
            .filter((t) => priorityIds.includes(t.id))
            .sort((a, b) => priorityIds.indexOf(a.id) - priorityIds.indexOf(b.id));
          const rest = list.filter((t) => !priorityIds.includes(t.id));
          return [...picked, ...rest].slice(0, 8);
        }
        return list.slice(0, 8);
      })();

  const canonicalUrl = `https://preciouswishes.com/${config.type}`;

  // SEO Schema with WebApplication, BreadcrumbList, and FAQPage
  const structuredSchema = config.type === 'wedding-invitations'
    ? [
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://preciouswishes.com/" },
            { "@type": "ListItem", "position": 2, "name": "Wedding Invitations", "item": canonicalUrl }
          ]
        },
        {
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "PreciousWeddings: Digital Wedding Invitations",
          "url": "https://preciouswishes.com/weddings",
          "serviceType": "Digital Wedding Stationery & Guest Table RSVP Portal",
          "provider": {
            "@type": "ProfessionalService",
            "name": "PreciousWeddings",
            "url": "https://preciouswishes.com/weddings",
            "email": "hello@preciouswishes.com",
            "areaServed": { "@type": "Country", "name": "Sri Lanka" }
          },
          "description": "Custom 3D digital wedding invitations with WhatsApp sharing, ceremony schedules, Google Map directions, and private guest table RSVP.",
          "offers": {
            "@type": "Offer",
            "price": "2500",
            "priceCurrency": "LKR",
            "availability": "https://schema.org/InStock",
            "url": "https://preciouswishes.com/weddings",
            "description": "One-time commission covering up to 100 invited guest entries per wedding website"
          }
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": config.faqs.map(faq => ({
            "@type": "Question",
            "name": faq.q,
            "acceptedAnswer": { "@type": "Answer", "text": faq.a }
          }))
        }
      ]
    : [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": `PreciousWishes - ${config.h1}`,
      "description": config.metaDescription,
      "url": canonicalUrl,
      "applicationCategory": "DesignApplication",
      "operatingSystem": "All",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": [
        config.h1,
        "Free Standard Greeting Cards",
        "Instant Shareable Links",
        "Private Unlisted Share Links",
        "3D Folding Animation",
        "Custom Synthesized Music"
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://preciouswishes.com/" },
        { "@type": "ListItem", "position": 2, "name": config.badge, "item": canonicalUrl }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": config.faqs.map(faq => ({
        "@type": "Question",
        "name": faq.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.a
        }
      }))
    }
  ];

  useDocumentMetadata({
    title: config.metaTitle,
    description: config.metaDescription,
    keywords: config.keywords,
    canonicalUrl,
    structuredData: structuredSchema
  });

  const handleGenerateInstantWish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim()) return;

    setIsGenerating(true);
    const cleanSender = senderName.trim();
    const cleanRecipient = recipientName.trim() || 'My Friend';

    let result;
    if (config.type === 'holiday-cards') {
      const nyTemplate = QUICK_BUILD_TEMPLATES.find((t) => t.id === 'newyear-2027-coupe');
      const baseDesign = nyTemplate?.design;
      const elements = (baseDesign?.elements || []).map((el) => {
        if (el.id === 'newyear-coupe-headline') {
          return { ...el, text: '2027' };
        }
        if (el.id === 'newyear-coupe-message') {
          return { ...el, text: selectedWishMessage };
        }
        return { ...el };
      });
      const nyDesign = baseDesign
        ? {
            ...baseDesign,
            occasion: 'new-year',
            themeId: 'newyear-2027-coupe',
            musicTrack: 'festive',
            coverTitle: '2027',
            coverSubtitle: 'Happy New Year',
            recipientName: cleanRecipient,
            senderName: cleanSender,
            elements,
          }
        : null;

      result = await createShortCard({
        cardType: 'studio',
        recipientName: cleanRecipient,
        senderName: cleanSender,
        title: 'Happy New Year 2027',
        message: selectedWishMessage,
        occasion: 'new-year',
        themeId: 'newyear-2027-coupe',
        design: nyDesign,
      });
    } else {
      const wishType = config.type === 'birthday-card-generator' ? 'birthday_energetic' : (config.type === 'good-luck-wishes' ? 'good_luck' : 'cheer_up');

      const payload = {
        id: 'pending',
        senderName: cleanSender,
        recipientName: cleanRecipient,
        quickWishType: wishType,
        customMessage: selectedWishMessage,
        createdAt: new Date().toISOString()
      };

      result = await createShortCard({
        cardType: 'quick_wish',
        recipientName: cleanRecipient,
        senderName: cleanSender,
        title: config.badge,
        message: selectedWishMessage,
        occasion: config.occasionFilter === 'all' ? 'birthday' : config.occasionFilter,
        themeId: wishType,
        payload,
      });
    }

    const link = result.url;
    setGeneratedLink(link);
    setIsGenerating(false);

    // Track analytics event
    trackCustomEvent('card_created', { path: `/${config.type}`, cardId: result.slug });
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
                <span>
                  {config.type === 'wedding-invitations'
                    ? 'Free Cards • Paid Invites LKR 2,500 / 100 Guests'
                    : 'Free Standard Greeting Cards'}
                </span>
              </span>
              <span className="flex items-center gap-1.5 bg-black/20 px-3 py-1.5 rounded-full backdrop-blur-sm">
                <CheckCircle2 size={14} className="text-emerald-300" />
                <span>Instant Shareable Link</span>
              </span>
              <span className="flex items-center gap-1.5 bg-black/20 px-3 py-1.5 rounded-full backdrop-blur-sm">
                <ShieldCheck size={14} className="text-emerald-300" />
                <span>Private Unlisted Links • Privacy First</span>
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
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-stone-850 block">
                    Select a Message Inspiration
                  </label>
                  <span className="text-[10px] text-stone-400 font-mono">
                    {config.sampleWishes.length} curated options
                  </span>
                </div>
                <div className="flex flex-col gap-1.5 max-h-56 overflow-y-auto pr-1">
                  {config.sampleWishes.map((wish, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedWishMessage(wish)}
                      className={`text-left text-xs p-2.5 rounded-xl border transition cursor-pointer ${selectedWishMessage === wish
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
                  placeholder="Or customize wish message text..."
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

            <div className="pt-2 text-center border-t border-stone-100 flex flex-wrap items-center justify-center gap-4">
              {config.type === 'wedding-invitations' && (
                <Link
                  to="/weddings"
                  className="text-xs text-stone-900 hover:text-amber-700 font-bold inline-flex items-center gap-1 underline"
                >
                  <span>Explore PreciousWeddings (RSVP &amp; Seating)</span>
                  <ArrowRight size={12} />
                </Link>
              )}
              {config.type === 'holiday-cards' && (
                <Link
                  to="/templates/holidays-christmas"
                  className="text-xs text-red-800 hover:underline font-bold inline-flex items-center gap-1"
                >
                  <span>Open Christmas &amp; New Year 3D Studio</span>
                  <ArrowRight size={12} />
                </Link>
              )}
              <Link
                to={config.occasionFilter !== 'all' ? `/create?occasion=${config.occasionFilter}` : '/create'}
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
                      <CardTemplatePreview
                        title={template.title}
                        templateId={template.id}
                        headline={template.headline}
                        message={template.defaultMessage}
                        image={template.image}
                        design={template.design}
                        fullPreview={true}
                        onClick={() => setPreviewTemplate(template)}
                        className="rounded-none border-0 shadow-none hover:shadow-none"
                      />
                    </div>

                    <div className="px-4 py-2 space-y-1">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="font-mono font-bold text-amber-900">
                          No. {String(matchingTemplates.indexOf(template) + 1).padStart(2, '0')}
                        </span>
                        <span className="text-stone-400 capitalize">
                          {template.id === 'newyear-2027-letterpress' ||
                          template.id === 'newyear-2027-coupe' ||
                          template.occasion === 'new-year'
                            ? 'Happy New Year 2027'
                            : template.occasion}
                        </span>
                      </div>

                      <h4 className="text-xs font-serif font-bold text-stone-900 group-hover:text-amber-800 transition line-clamp-1">
                        {template.title}
                      </h4>
                    </div>
                  </div>

                  <div className="p-4 pt-2">
                    <button
                      type="button"
                      onClick={() => navigate(`/create?template=${template.id}`)}
                      className="w-full py-2 bg-amber-400 hover:bg-amber-300 text-stone-950 rounded-xl text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5 shadow-2xs"
                    >
                      <span>
                        {template.id === 'newyear-2027-letterpress' ||
                        template.id === 'newyear-2027-coupe'
                          ? 'Use Template'
                          : 'Customize This Card'}
                      </span>
                      <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

        {/* ========================================================================= */}
        {/* EDITORIAL ETIQUETTE & WRITING MASTERCLASS                                 */}
        {/* ========================================================================= */}
        <section className="rounded-3xl bg-white border border-stone-200 p-6 sm:p-10 shadow-xs space-y-6 text-left">
          <div className="space-y-2 max-w-2xl">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-stone-500 bg-stone-100 px-3 py-1 rounded-full">
              Writing Masterclass
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
              Expert Etiquette &amp; Sentiment Writing Tips
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 font-light leading-relaxed">
              Crafting a memorable greeting card is an art of intentionality. Here are thoughtful etiquette and sentiment guidelines tailored for your greeting message:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            {config.etiquetteTips.map((tip, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-stone-200/80 bg-stone-50/50 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-400 text-stone-950 font-bold text-xs flex items-center justify-center font-mono">
                    {idx + 1}
                  </span>
                  <h3 className="text-sm font-serif font-bold text-stone-900">
                    {tip.title}
                  </h3>
                </div>
                <p className="text-xs text-stone-600 font-light leading-relaxed pl-8">
                  {tip.advice}
                </p>
              </div>
            ))}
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

        {/* RELATED CATEGORIES & INTERNAL LINKING DIRECTORY */}
        <PopularWishesDirectory
          currentCategory={pageType}
          title="Explore Related Occasions"
          subtitle="Browse additional celebratory occasions and instant wish generators with 3D envelopes."
          limit={4}
        />

      </main>

      {/* FULL TEMPLATE PREVIEW MODAL */}
      <TemplatePreviewModal
        template={previewTemplate}
        onClose={() => setPreviewTemplate(null)}
        onCustomize={(tpl) => {
          setPreviewTemplate(null);
          navigate(`/create?template=${tpl.id}`);
        }}
      />

    </div>
  );
}
