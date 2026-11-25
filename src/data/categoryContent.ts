export interface WishItem {
  id: string;
  text: string;
  tone: 'heartfelt' | 'playful' | 'short' | 'poetic' | 'professional';
  authorOrAttribution?: string;
}

export interface CategoryFaq {
  question: string;
  answer: string;
}

export interface CategoryContent {
  id: string;
  title: string;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  editorialIntro: string[];
  etiquetteTips: {
    title: string;
    description: string;
  }[];
  wishes: WishItem[];
  faqs: CategoryFaq[];
}

export const CATEGORY_CONTENT: Record<string, CategoryContent> = {
  birthday: {
    id: "birthday",
    title: "Birthday Greeting Cards & Heartfelt Wishes",
    tagline: "Celebrate life's precious milestones with bespoke digital stationery and melodic chimes",
    metaTitle: "Free Birthday Cards Online: 3D E-Cards & Wishes Maker",
    metaDescription: "Design custom birthday cards with 3D envelope unboxing, cake stamps, and ambient chimes. Explore 30+ curated birthday wishes for friends, family, and coworkers.",
    keywords: "free birthday cards, birthday card maker, online birthday wishes, birthday ecard with music, happy birthday card generator, milestone birthday wishes",
    editorialIntro: [
      "A birthday is fundamentally a celebration of presence—an annual pause in our hurried lives to say to another human being: 'I am so glad you exist in this world.' While human beings have celebrated anniversaries since ancient times, the modern tradition of exchanging birthday greetings gained momentum in nineteenth-century Britain and Germany, transforming from royal court declarations into intimate, democratic tokens of affection.",
      "In our digital era, where standard messaging apps often reduce celebrations to a fleeting emoji or a hurried two-word text, an interactive birthday keepsake restores reverence to the day. The simple act of opening an envelope, hearing harmonic music chimes, and reading thoughtful typography creates an emotional sanctuary that a text message can never replicate.",
      "Whether you are celebrating a child's milestone, a friend's thirtieth chapter, or a grandparent's golden jubilee, the following curated collection of birthday wishes, etiquette guidelines, and aesthetic templates will help you craft an unforgettable token of love."
    ],
    etiquetteTips: [
      {
        title: "Calibrate Tone to Your Relationship",
        description: "A birthday message to a childhood best friend should feel vastly different from one written for a professional mentor. While humorous teasing works wonderfully for siblings and close friends, lean into gratitude, respect, and encouragement for elders and colleagues."
      },
      {
        title: "Include a Specific Living Memory",
        description: "The secret to an unforgettable birthday card is specificity. Mention a moment from the past year that made you smile, a challenge they overcame with grace, or a quiet conversation that anchored your bond."
      },
      {
        title: "Look Forward with Hope",
        description: "Conclude your message with a blessing or wish for their upcoming trip around the sun. Wish them not just generic 'success,' but peaceful mornings, creative breakthroughs, resilient health, and joyful adventures."
      },
      {
        title: "Send It with Timely Intent",
        description: "Timing signals care. With PreciousWishes, you can generate your card link in advance and send it precisely on the morning of their celebration across WhatsApp, iMessage, or email so it greets them as they wake up."
      }
    ],
    wishes: [
      // Heartfelt
      {
        id: "b_hf_1",
        tone: "heartfelt",
        text: "Happy Birthday to someone who makes the whole world softer, kinder, and infinitely brighter just by being in it. Thank you for another year of your steady warmth and boundless heart."
      },
      {
        id: "b_hf_2",
        tone: "heartfelt",
        text: "Looking back on all our shared memories, I am constantly reminded that the very best parts of my journey have had you in them. Wishing you a year filled with the same gentle joy you give everyone else."
      },
      {
        id: "b_hf_3",
        tone: "heartfelt",
        text: "Another beautiful trip around the sun! May your heart feel completely celebrated today, and may this upcoming year bring you closer to every dream you've quietly held."
      },
      {
        id: "b_hf_4",
        tone: "heartfelt",
        text: "To the person who knows me best and loves me anyway: Happy Birthday! Having you in my corner is one of life's greatest gifts. Here's to celebrating you today and always."
      },
      {
        id: "b_hf_5",
        tone: "heartfelt",
        text: "May your day be filled with warm smiles, sweet conversations, and the deep, peaceful knowledge of how profoundly cherished you are by everyone around you."
      },
      // Playful & Humorous
      {
        id: "b_pl_1",
        tone: "playful",
        text: "Happy Birthday! Science has officially proven that people who have the most birthdays live the longest. Here's to living forever together!"
      },
      {
        id: "b_pl_2",
        tone: "playful",
        text: "Happy Birthday to the one person I would happily rescue from a zombie apocalypse first! Hope your day is filled with good food and zero responsibilities."
      },
      {
        id: "b_pl_3",
        tone: "playful",
        text: "You aren't getting older—you're just leveling up, increasing your wisdom stats, and becoming a certified vintage classic. Have a blast today!"
      },
      {
        id: "b_pl_4",
        tone: "playful",
        text: "Happy Birthday! I was going to bake you a cake, but I figured neither of us wanted the fire department showing up on your special day. Enjoy every second!"
      },
      {
        id: "b_pl_5",
        tone: "playful",
        text: "May your birthday be filled with lots of cake, zero calories that count, and only the good kind of drama. Happy Birthday, my wonderful friend!"
      },
      // Short & Sweet
      {
        id: "b_sh_1",
        tone: "short",
        text: "Wishing you the happiest of birthdays and a magnificent year ahead! Cheers to you!"
      },
      {
        id: "b_sh_2",
        tone: "short",
        text: "Happy Birthday! May your day be as sparkling, radiant, and wonderful as your spirit."
      },
      {
        id: "b_sh_3",
        tone: "short",
        text: "Sending big hugs, warm smiles, and endless birthday blessings your way today!"
      },
      {
        id: "b_sh_4",
        tone: "short",
        text: "Happy Birthday! Eat the extra slice of cake, laugh until it hurts, and celebrate big!"
      },
      {
        id: "b_sh_5",
        tone: "short",
        text: "To another year of laughter, growth, and wonderful adventures. Happy Birthday!"
      },
      // Poetic & Inspiring
      {
        id: "b_po_1",
        tone: "poetic",
        text: "May the year ahead unfold like a quiet dawn—soft with promise, rich with golden light, and opening into endless, beautiful horizons. Happy Birthday."
      },
      {
        id: "b_po_2",
        tone: "poetic",
        text: "You carry a quiet grace that lights up every room you enter. On your birthday, may that light reflect right back to you in abundance, peace, and love."
      },
      {
        id: "b_po_3",
        tone: "poetic",
        text: "Like vintage wine and antique parchment, time only deepens your beauty, your wisdom, and your profound capacity for kindness. Celebrating your remarkable life today."
      },
      // Professional & Respectful
      {
        id: "b_pr_1",
        tone: "professional",
        text: "Wishing you a very Happy Birthday! Thank you for the steady leadership, creative insight, and positive energy you bring to our team every day."
      },
      {
        id: "b_pr_2",
        tone: "professional",
        text: "Happy Birthday! May your special day bring you relaxing moments with loved ones and a year of tremendous professional and personal accomplishments."
      },
      {
        id: "b_pr_3",
        tone: "professional",
        text: "It is a pleasure working alongside you. Wishing you a wonderful birthday celebration and continued success in all your endeavors."
      }
    ],
    faqs: [
      {
        question: "How do I create and send a birthday card on PreciousWishes?",
        answer: "Select any birthday template above or click 'Launch Birthday Canvas'. Customize your message, pick your favorite Google font, add celebratory stickers or cake stamps, and select a birthday soundtrack. Click 'Share Card' to generate an instant link to send via WhatsApp, SMS, or email."
      },
      {
        question: "Is there any cost to create or send a digital birthday card?",
        answer: "No, PreciousWishes is 100% free forever. You can create unlimited cards with full 3D envelope physics, procedural audio, and custom photo uploads with no subscription, paywalls, or hidden fees."
      },
      {
        question: "Can I customize the birthday music that plays when the card opens?",
        answer: "Yes! You can choose from our ambient multi-instrument synthesizer tracks—including Happy Birthday music box chimes, Grand Piano chords, acoustic guitar melodies, and orchestral fanfares."
      },
      {
        question: "Can the recipient save or download their birthday card?",
        answer: "Yes! Recipients can keep their permanent card URL bookmarked to re-open anytime, or click the download button to save a high-resolution PNG image directly to their phone or desktop gallery."
      }
    ]
  },

  wedding: {
    id: "wedding",
    title: "Wedding Congratulations Cards & Marriage Wishes",
    tagline: "Honor two souls joining in lifelong devotion with romantic stationery and golden harmonies",
    metaTitle: "Free Wedding Cards Online: 3D Congratulations E-Cards",
    metaDescription: "Celebrate the newlyweds with elegant digital wedding cards. 3D unboxing envelopes, romantic soundscapes, and 30+ touching wedding wishes and blessings.",
    keywords: "wedding cards, free wedding ecard, wedding congratulations card, marriage wishes, wedding blessing card, romantic card maker, free wedding card generator",
    editorialIntro: [
      "A wedding represents the sacred intertwining of two distinct life stories into a single shared voyage. Unlike any other celebration, a wedding honors not merely a single day of flowers, vows, and banquet toasts, but the lifelong daily commitment to patience, mutual forgiveness, and quiet companionship through sunshine and storm.",
      "Historically, wedding correspondence called for pristine parchment, wax seals, and formal calligraphy to match the gravity of the sacrament. In our modern era of destination weddings and far-flung families, digital wedding stationery bridges thousands of miles with timeless elegance—allowing well-wishers to deliver bespoke sentiment directly to the couple's reception table or morning suite.",
      "Writing for a wedding requires holding space for both joy and reverence. Below, explore our comprehensive wedding etiquette guide and curated blessings across romantic, playful, and traditional tones."
    ],
    etiquetteTips: [
      {
        title: "Acknowledge Both Partners by Name",
        description: "Always address both partners equally in your congratulations, even if you are primarily acquainted with one. A wedding is the birth of a partnership, and your card should honor their unified union."
      },
      {
        title: "Bless Their Everyday Rhythm",
        description: "The grand ceremony lasts a single evening, but marriage is lived in morning coffees, shared chores, quiet conversations, and holding hands through life's unexpected turns. Wish them joy in the small, daily moments."
      },
      {
        title: "Keep Humor Gentle and Respectful",
        description: "Avoid cynical tropes about losing freedom or wedding cliches. If using humor, celebrate their shared quirks, their undeniable chemistry, or the joy of finding their true equal."
      },
      {
        title: "Send Promptly Around the Ceremony",
        description: "Wedding etiquette allows sending wishes from the arrival of the invitation up to three months after the wedding. Sending a digital card on the wedding morning is a breathtaking way to greet them as they dress for the aisle."
      }
    ],
    wishes: [
      {
        id: "w_hf_1",
        tone: "heartfelt",
        text: "Wishing you a lifetime of quiet mornings, shared laughter, and a love that grows deeper and more resilient with every passing season. Congratulations on your beautiful marriage!"
      },
      {
        id: "w_hf_2",
        tone: "heartfelt",
        text: "May your home be an anchor of peace, a sanctuary of laughter, and a place where you always feel completely safe and cherished in each other's arms. Have a magnificent wedding day!"
      },
      {
        id: "w_hf_3",
        tone: "heartfelt",
        text: "Two beautiful souls, perfectly matched. Watching you celebrate your love today is a pure joy. May your journey together be blessed with unbreakable trust, health, and joy."
      },
      {
        id: "w_hf_4",
        tone: "heartfelt",
        text: "May the promises you speak today be the steady foundation of a lifetime filled with deep companionship, shared adventures, and unconditional support. Congratulations, newlyweds!"
      },
      {
        id: "w_pl_1",
        tone: "playful",
        text: "Congratulations on successfully tricking each other into lifelong companionship! May your love be stronger than your debates over what to eat for dinner."
      },
      {
        id: "w_pl_2",
        tone: "playful",
        text: "Cheers to love, laughter, and an open bar! So thrilled to celebrate the two of you tying the knot. Now go make some unforgettable memories!"
      },
      {
        id: "w_sh_1",
        tone: "short",
        text: "Congratulations to the gorgeous couple! Wishing you a lifetime of love and happiness together!"
      },
      {
        id: "w_sh_2",
        tone: "short",
        text: "Cheers to forever! Wishing you both endless joy, peace, and blessings on your wedding day."
      },
      {
        id: "w_po_1",
        tone: "poetic",
        text: "May your love be like a deep river—calm at the surface, steady in the current, and endlessly carving a path of beauty through the years. Congratulations on your union."
      },
      {
        id: "w_po_2",
        tone: "poetic",
        text: "May every morning bring you new reasons to choose one another, and may every evening find you resting in the quiet sanctuary of each other's grace. Happy Wedding Day."
      },
      {
        id: "w_pr_1",
        tone: "professional",
        text: "Wishing you both a wonderful wedding celebration and a lifetime of shared happiness, health, and mutual success. Congratulations from all of us!"
      }
    ],
    faqs: [
      {
        question: "Can I send a digital wedding card if I cannot attend the ceremony in person?",
        answer: "Absolutely. A bespoke digital card on PreciousWishes with romantic music and personalized blessings is considered a warm, tasteful, and timely way to honor the couple across distances."
      },
      {
        question: "Can we include a monetary gift link or registry in the card?",
        answer: "Yes! You can add text elements with your wedding registry link, honeymoon fund URL, or Venmo/Zelle details directly onto the digital card canvas."
      }
    ]
  },

  anniversary: {
    id: "anniversary",
    title: "Anniversary Celebration Cards & Devotion Wishes",
    tagline: "Commemorate the enduring triumph of shared years, patient devotion, and deep partnership",
    metaTitle: "Free Anniversary Cards Online: Romantic E-Cards & Wishes",
    metaDescription: "Create romantic anniversary cards with 3D folding envelopes and soft acoustic soundscapes. Explore touching anniversary messages for partners and parents.",
    keywords: "anniversary cards, free anniversary ecard, wedding anniversary wishes, romantic anniversary card, anniversary card maker, happy anniversary message",
    editorialIntro: [
      "If a wedding is the initial spark, an anniversary is the sustained hearth fire that keeps two lives warm through every passing season. An anniversary honors the quiet heroism of daily devotion: holding hands through medical emergencies, celebrating promotions, sharing late-night tea, and choosing each other repeatedly over thousands of ordinary days.",
      "Whether celebrating a paper first anniversary or a diamond diamond jubilee, marking the passage of shared time is one of the most sacred gestures in human relationships. A bespoke digital anniversary card allows partners to reminisce over milestones, or friends and children to honor the lasting love of parents.",
      "Below, discover our comprehensive guide to writing meaningful anniversary wishes that move beyond Hallmark cliches into genuine emotional resonance."
    ],
    etiquetteTips: [
      {
        title: "Honor the Specific Milestone",
        description: "Traditional milestones—paper for 1st, tin for 10th, silver for 25th, gold for 50th—symbolize how relationships become more durable over time. Weave these metaphors into your blessings."
      },
      {
        title: "Validate Both Laughter and Resilience",
        description: "True partnership is forged in both joyful triumphs and shared storms. Celebrate not just their fun times, but their steady teamwork through life's unpredictable seasons."
      },
      {
        title: "For Your Partner: Recommit Your Heart",
        description: "When writing to your spouse, an anniversary is the time to reiterate that given the choice, you would choose them all over again without hesitation."
      }
    ],
    wishes: [
      {
        id: "a_hf_1",
        tone: "heartfelt",
        text: "Happy Anniversary, my love. With every year that passes, I fall more deeply in love with the kind, patient, and extraordinary person you are. Thank you for being my constant anchor."
      },
      {
        id: "a_hf_2",
        tone: "heartfelt",
        text: "To the one who holds my hand through every storm and celebrates every quiet triumph: Happy Anniversary. Life with you is my greatest adventure."
      },
      {
        id: "a_hf_3",
        tone: "heartfelt",
        text: "Happy Anniversary to a couple whose enduring partnership, deep respect, and contagious laughter inspire everyone who knows you. Wishing you many more golden years together!"
      },
      {
        id: "a_pl_1",
        tone: "playful",
        text: "Happy Anniversary! Another year of successfully surviving my quirks and pretending to listen to my stories. You deserve an Olympic medal and lots of cake!"
      },
      {
        id: "a_sh_1",
        tone: "short",
        text: "Happy Anniversary! Celebrating your beautiful love, resilience, and happiness today!"
      },
      {
        id: "a_po_1",
        tone: "poetic",
        text: "Years turn to decades, seasons fade and bloom anew, but the quiet garden of your devotion only grows richer in fragrance and shade. Happy Anniversary."
      }
    ],
    faqs: [
      {
        question: "Can I add photos of our wedding or travels to the anniversary card?",
        answer: "Yes! In the PreciousWishes card editor, navigate to the 'Photos' tab to upload your favorite couple memories, resize them, and position them anywhere on your card canvas."
      }
    ]
  },

  thankyou: {
    id: "thankyou",
    title: "Thank You & Gratitude Greeting Cards",
    tagline: "Express profound appreciation for kindness, hospitality, mentorship, and generous gifts",
    metaTitle: "Free Thank You Cards Online: Custom Gratitude E-Cards",
    metaDescription: "Send heartfelt thank you cards online. Choose botanical deckle edges, soothing ambient audio, and 20+ authentic gratitude messages for kindness and support.",
    keywords: "thank you cards, free thank you ecard, gratitude card maker, appreciation cards online, thank you note generator, send thank you card",
    editorialIntro: [
      "Psychological research has consistently confirmed that expressing gratitude is one of the most powerful catalysts for human happiness, strengthening neural pathways associated with empathy and contentment. Yet in the flurry of daily notifications, a sincere 'Thank you' is too frequently reduced to a hasty email sign-off.",
      "A dedicated gratitude card represents a deliberate pause. It communicates to the recipient that their generosity, advice, or presence did not go unnoticed—that their effort reverberated in your life and left a lasting imprint of warmth.",
      "Whether you are thanking a host for warm hospitality, expressing gratitude to a mentor for career guidance, or thanking friends for standing by you during a difficult season, our curated templates and messages will help you communicate authentic appreciation."
    ],
    etiquetteTips: [
      {
        title: "Name the Specific Act of Kindness",
        description: "Avoid generic statements like 'Thanks for everything.' Clearly mention the specific gift, the dinner they hosted, the introduction they made, or the hours they spent listening to you."
      },
      {
        title: "Explain the Impact",
        description: "Tell the recipient how their action made you feel or how it helped your journey. Knowing their effort genuinely eased your burden or brightened your day brings profound fulfillment to the giver."
      }
    ],
    wishes: [
      {
        id: "ty_hf_1",
        tone: "heartfelt",
        text: "Thank you from the bottom of my heart. Your generosity, gentle kindness, and steady presence arrived at the exact moment I needed it most. I am so deeply grateful for you."
      },
      {
        id: "ty_hf_2",
        tone: "heartfelt",
        text: "Words can scarcely express how much your support meant to me. Thank you for stepping in with such grace, warmth, and care. You are a true blessing in my life."
      },
      {
        id: "ty_sh_1",
        tone: "short",
        text: "Thank you so much! Your kindness and generosity warmed my heart. Gratefully yours!"
      },
      {
        id: "ty_pr_1",
        tone: "professional",
        text: "Thank you for your valuable guidance, mentorship, and collaborative spirit. Working with you has been an absolute privilege, and I appreciate your dedication."
      }
    ],
    faqs: [
      {
        question: "How soon after receiving a gift or favor should I send a thank you card?",
        answer: "Etiquette recommends sending thank-you correspondence within 48 to 72 hours for everyday favors and hospitality, and within two weeks for major wedding gifts or corporate mentorship."
      }
    ]
  },

  getwell: {
    id: "getwell",
    title: "Get Well Soon & Restorative Healing Cards",
    tagline: "Wrap sick or recovering loved ones in soft comfort, gentle thoughts, and healing patience",
    metaTitle: "Free Get Well Soon Cards Online: Healing E-Cards & Wishes",
    metaDescription: "Comfort loved ones with gentle get well cards. Calming natural landscapes, soothing chime audio, and compassionate recovery messages with zero reply pressure.",
    keywords: "get well soon cards, free get well ecard, healing wishes, recovery greeting cards, comforting card maker, get well message ideas",
    editorialIntro: [
      "Illness, surgical recovery, and chronic pain are uniquely vulnerable experiences. When someone we care for is bedridden or navigating treatment, standard text messages can paradoxically feel overwhelming—demanding mental energy to reply or create conversational banter.",
      "A get well e-card is a digital embrace that arrives without conversational pressure. It tells the recipient: 'I am holding space for you. You do not need to reply, explain your prognosis, or entertain me. Simply rest and know you are cherished.'",
      "Our get well stationery pairs soothing forest pine and meadow watercolors with gentle 432 Hz procedural chimes designed to calm overstimulated senses and foster restful recovery."
    ],
    etiquetteTips: [
      {
        title: "Remove All Pressure to Reply",
        description: "Always explicitly state: 'No need to reply to this—just wanted you to know I am thinking of you.' This relieves the sick person of the mental burden of correspondence."
      },
      {
        title: "Offer Specific, Practical Help",
        description: "Instead of 'Let me know if you need anything,' say: 'I am dropping off homemade soup on Tuesday,' or 'I would love to walk your dog or pick up groceries whenever it helps.'"
      },
      {
        title: "Avoid Unsolicited Medical Advice",
        description: "Never suggest alternative diets, miracle cures, or recount scary anecdotes about someone else's similar illness. Keep the focus entirely on comfort, warmth, and rest."
      }
    ],
    wishes: [
      {
        id: "gw_hf_1",
        tone: "heartfelt",
        text: "Sending you gentle thoughts, warm hugs, and all my love for a peaceful recovery. Please take all the unhurried time you need to rest and heal. Thinking of you constantly."
      },
      {
        id: "gw_hf_2",
        tone: "heartfelt",
        text: "May you feel your strength returning quietly day by day. You are one of the strongest people I know, but remember it is okay to rest and let others take care of you right now."
      },
      {
        id: "gw_sh_1",
        tone: "short",
        text: "Wishing you a speedy and complete recovery! Sending you strength, comfort, and lots of love!"
      },
      {
        id: "gw_pl_1",
        tone: "playful",
        text: "Get well soon! The office/friend group is alarmingly boring without your jokes. Heal up quickly, but enjoy milk and cookies in bed first!"
      }
    ],
    faqs: [
      {
        question: "Is it okay to send humor in a get well card?",
        answer: "Humor is great for minor ailments (broken bones, mild flu, routine sprains) among close friends. For serious diagnoses, surgery, or chronic conditions, lead with gentle empathy, practical offers of help, and quiet comfort."
      }
    ]
  },

  congratulations: {
    id: "congratulations",
    title: "Congratulations & Triumphant Celebration Cards",
    tagline: "Celebrate new jobs, hard-earned promotions, graduations, and monumental victories",
    metaTitle: "Free Congratulations Cards Online: Celebration E-Cards",
    metaDescription: "Honor achievements with celebratory fanfare music, golden confetti, and custom congratulations cards. Perfect for promotions, new homes, and victories.",
    keywords: "congratulations cards, free congratulations ecard, achievement card maker, congrats ecard with sound, celebrate victory online",
    editorialIntro: [
      "Accomplishing a major goal—landing a dream job, completing a grueling degree, purchasing a first home, or launching a creative enterprise—requires months or years of quiet, invisible discipline. When victory finally arrives, celebrating that triumph with friends and family validates the sacrifices made along the way.",
      "A congratulations card captures the electrifying thrill of achievement. With triumphant brass fanfare soundscapes, sparkling golden borders, and proud typography, PreciousWishes lets you send a digital standing ovation directly to their smartphone.",
      "Explore inspiring congratulations wishes below to applaud the hard work, courage, and grit of the achievers in your life."
    ],
    etiquetteTips: [
      {
        title: "Validate the Effort, Not Just the Luck",
        description: "While saying 'You are so lucky' sounds cheerful, it minimizes the grit and discipline they invested. Emphasize: 'Your relentless hard work, talent, and persistence made this happen.'"
      },
      {
        title: "Share in Their Joy Unconditionally",
        description: "Keep your message pure celebration. Avoid backhanded compliments, comparing their timeline to others, or immediately asking 'What is next?' Let them savor this mountaintop."
      }
    ],
    wishes: [
      {
        id: "cg_hf_1",
        tone: "heartfelt",
        text: "Huge congratulations! Watching your relentless dedication, resilience, and vision culminate in this well-deserved triumph has been an absolute inspiration. So incredibly proud of you!"
      },
      {
        id: "cg_pl_1",
        tone: "playful",
        text: "You did it! Never doubted you for a second (okay, maybe during finals week, but still)! Pop the champagne and celebrate like a champion tonight!"
      },
      {
        id: "cg_sh_1",
        tone: "short",
        text: "Bravo! Huge congratulations on this spectacular milestone! Onward and upward!"
      },
      {
        id: "cg_pr_1",
        tone: "professional",
        text: "Warmest congratulations on your well-deserved promotion/milestone. Your leadership, strategic focus, and teamwork set a high standard for us all. Wishing you continued success!"
      }
    ],
    faqs: [
      {
        question: "Can I add custom stickers and celebratory badges to the card?",
        answer: "Yes! Choose from champions trophies, golden laurel wreaths, party balloons, and champagne flutes directly inside our stickers library."
      }
    ]
  },

  sympathy: {
    id: "sympathy",
    title: "Sympathy, Condolence & Bereavement Cards",
    tagline: "Offer tender, quiet solace to those walking through the valley of grief and heartbreak",
    metaTitle: "Free Sympathy Cards Online: Condolence E-Cards & Solace",
    metaDescription: "Send gentle digital sympathy cards. Soothing natural watercolors, soft acoustic cello melodies, and respectful condolence words with zero conversational pressure.",
    keywords: "sympathy cards, free sympathy ecard, condolence cards online, bereavement wishes, words of comfort for loss, digital sympathy card maker",
    editorialIntro: [
      "Grief is not a problem to be solved; it is the natural, aching shadow cast by deep love. When someone loses a parent, spouse, child, sibling, or beloved companion, the world around them becomes disorienting and heavy.",
      "Many people hesitate to reach out because they fear saying the wrong thing. Yet grief counselors universally affirm that silence is far more painful than imperfect, sincere words. A gentle condolence card communicates: 'I see your pain. I am not looking away. You are not alone in the dark.'",
      "Our sympathy stationery uses muted, natural palettes—misty lakes, white peace doves, and subtle linen textures—accompanied by slow, breathy cello and wooden flute tones that offer quiet dignity without dramatic fanfare."
    ],
    etiquetteTips: [
      {
        title: "Do Not Rationalize the Loss",
        description: "Never say: 'Everything happens for a reason,' 'They had a good long life,' or 'At least they aren't suffering.' These phrases invalidate deep sorrow. Instead, honor their grief: 'There are no words for this heartbreak, but I am holding you close.'"
      },
      {
        title: "Share an Enduring Memory",
        description: "If you knew the departed, recount a gentle story about their laughter, their kindness, or an act of generosity they performed. Bereaved families treasure hearing that their loved one's light touched others."
      },
      {
        title: "Offer Tangible, Low-Friction Support",
        description: "Offer concrete help: 'I would love to drop off groceries this weekend,' or 'I am always available for a quiet walk whenever you feel up to it.'"
      }
    ],
    wishes: [
      {
        id: "sy_hf_1",
        tone: "heartfelt",
        text: "I am holding you and your family in my heart during this heartbreaking time. Wishing you quiet moments of comfort, gentle peace, and the steady warmth of memories that will never fade."
      },
      {
        id: "sy_hf_2",
        tone: "heartfelt",
        text: "There are no words profound enough to soften such an immense loss. Please know that you are deeply loved, and I am standing beside you in thought and spirit."
      },
      {
        id: "sy_po_1",
        tone: "poetic",
        text: "Those we cherish never truly leave us; they become the quiet strength in our footsteps, the sudden warmth in a morning breeze, and the star that guides us through the night. Rest in peace."
      },
      {
        id: "sy_pr_1",
        tone: "professional",
        text: "Please accept our deepest condolences during this sorrowful time. Our entire team is keeping you and your family in our thoughts and prayers."
      }
    ],
    faqs: [
      {
        question: "Is it appropriate to send an e-card for a funeral or loss?",
        answer: "Yes, particularly when distance or timing prevents physical attendance. A quiet, tasteful digital sympathy card ensures the family feels your immediate support as they navigate the difficult first days of bereavement."
      }
    ]
  },

  goodluck: {
    id: "goodluck",
    title: "Good Luck & New Beginnings Cards",
    tagline: "Inspire courage, focus, and radiant fortune for bold new chapters and adventures",
    metaTitle: "Free Good Luck Cards Online: Best Wishes & Courage E-Cards",
    metaDescription: "Send inspirational good luck cards for exams, job interviews, competitions, and new adventures. Ambient starry horizons and energizing music soundscapes.",
    keywords: "good luck cards, free good luck ecard, best wishes card, good luck for exams, interview good luck message, digital good luck card maker",
    editorialIntro: [
      "Every new beginning—stepping into an interview room, sitting down for a life-defining board exam, relocating to a new city, or taking the stage—carries a mixture of thrilling anticipation and quiet butterflies.",
      "Sending a good luck card at that pivotal moment acts as a psychological talisman. It reminds the recipient that they have done the work, that their talent is real, and that people who love them are cheering for them from the sidelines.",
      "Choose from celestial starlight backdrops, four-leaf clover emblems, and energizing fanfare melodies to send a burst of confidence right when they need it most."
    ],
    etiquetteTips: [
      {
        title: "Anchor Them in Their Past Preparation",
        description: "Remind them of the late nights, early mornings, and steady dedication they put in: 'You have worked so hard for this moment. Trust your preparation and let your talent shine.'"
      },
      {
        title: "Alleviate Pressure",
        description: "Remind them that their worth is not defined by a single exam or interview outcome, but by their brave willingness to step into the arena."
      }
    ],
    wishes: [
      {
        id: "gl_hf_1",
        tone: "heartfelt",
        text: "Wishing you the absolute best of luck! Walk in with your chin held high, take a deep breath, and remember how capable, brilliant, and prepared you are. You've got this!"
      },
      {
        id: "gl_pl_1",
        tone: "playful",
        text: "Sending you unstoppable good luck today! Go in there, show them how it's done, and blow them away! We're already chilling the celebratory drinks!"
      },
      {
        id: "gl_sh_1",
        tone: "short",
        text: "Best of luck! Believe in yourself as much as we believe in you! Crush it!"
      }
    ],
    faqs: [
      {
        question: "When should I send a good luck card for an exam or interview?",
        answer: "Send your card the evening before or early on the morning of their event so they read your encouraging words right before stepping out the door."
      }
    ]
  },

  christmas: {
    id: "christmas",
    title: "Christmas & Holiday Greeting Cards",
    tagline: "Fill homes with festive warmth, winter wonderland landscapes, and joyous chimes",
    metaTitle: "Free Christmas Cards Online: Holiday E-Cards & Wishes",
    metaDescription: "Design magical Christmas cards with 3D envelope physics, snowflake patterns, pine tree stamps, and cozy holiday carols. Free instant WhatsApp share links.",
    keywords: "christmas cards, free christmas ecard, holiday card maker, merry christmas wishes online, holiday greeting cards, 3d christmas cards",
    editorialIntro: [
      "The winter holiday season arrives with the scent of pine boughs, the glow of candlelight on snow-dusted windows, and the ancient human impulse to draw together against the winter dark. Since Sir Henry Cole printed the first commercial Christmas greeting in Victorian London in 1843, holiday cards have been the beloved bridge connecting separated friends and far-flung relatives.",
      "In an era where travel schedules and airfare can make physical gatherings challenging, a digital holiday card delivers festive warmth instantly. With snowy animated patterns, golden ornaments, and soothing procedural chimes playing classic carols, you can send personalized goodwill across every continent.",
      "Explore heartwarming Christmas messages, secular holiday wishes, and family blessings below to make spirits bright."
    ],
    etiquetteTips: [
      {
        title: "Consider Cultural & Religious Nuances",
        description: "If you know the recipient celebrates Christmas, traditional blessings are wonderful. For colleagues or friends from diverse backgrounds, warm seasonal wishes ('Happy Holidays,' 'Wishing you peace and joyful light') are inclusive and universally appreciated."
      },
      {
        title: "Focus on Peace, Rest, and Reconnection",
        description: "The holidays can be hectic. Blessings that wish for deep rest, cozy comfort, and unhurried quality time with family resonate deeply with everyone."
      }
    ],
    wishes: [
      {
        id: "ch_hf_1",
        tone: "heartfelt",
        text: "May your holiday season be wrapped in warmth, filled with the laughter of those you hold dearest, and sprinkled with quiet moments of wonder. Merry Christmas and a joyful New Year!"
      },
      {
        id: "ch_hf_2",
        tone: "heartfelt",
        text: "Sending you all my love across the miles this Christmas. So grateful for your friendship and the bright light you bring into my life every single day."
      },
      {
        id: "ch_pl_1",
        tone: "playful",
        text: "Merry Christmas! May your cookies be sweet, your holiday playlists be cozy, and your family dinner involve zero awkward conversations. Have a blast!"
      },
      {
        id: "ch_sh_1",
        tone: "short",
        text: "Wishing you a peaceful, joyful, and Merry Christmas and a spectacular New Year!"
      }
    ],
    faqs: [
      {
        question: "Can I send Christmas cards to multiple family members simultaneously?",
        answer: "Yes! Once you design your card, you can copy the shareable link and text it to family group chats or email it to multiple recipients. Each person gets their own private 3D unboxing experience."
      }
    ]
  },

  mothersday: {
    id: "mothersday",
    title: "Mother's Day Cards & Heartfelt Mom Wishes",
    tagline: "Honor maternal grace, selfless sacrifice, and unconditional love with floral stationery",
    metaTitle: "Free Mother's Day Cards Online: E-Cards for Mom",
    metaDescription: "Design touching Mother's Day cards with blush floral botanicals, gentle harp melodies, and 20+ heartfelt messages honoring moms, grandmothers, and mentors.",
    keywords: "mothers day cards, free mothers day ecard, mom cards online, mothers day wishes, send mothers day card, card maker for mom",
    editorialIntro: [
      "Mothers shape the foundational architecture of our hearts. From the earliest scraped knees and midnight fevers to adult advice and unwavering cheerleading, maternal love is the quiet harbor we return to throughout life's storms.",
      "Mother's Day is an annual opportunity to make that gratitude visible. A beautiful floral card with soft harp chimes and personalized words celebrates the women—mothers, grandmothers, stepmothers, aunts, and maternal mentors—who poured life, warmth, and strength into our journeys.",
      "Explore curated messages from deeply emotional tributes to lighthearted smiles below."
    ],
    etiquetteTips: [
      {
        title: "Acknowledge Her Specific Sacrifices",
        description: "Recall a specific lesson she taught you, a recipe she made when you were feeling down, or the steady guidance she offered during a difficult crossroad."
      }
    ],
    wishes: [
      {
        id: "md_hf_1",
        tone: "heartfelt",
        text: "Happy Mother's Day, Mom! The older I get, the more deeply I realize how much patience, love, and sacrifice you poured into our lives. Thank you for building a home where I always felt safe to dream. I love you endlessly."
      },
      {
        id: "md_hf_2",
        tone: "heartfelt",
        text: "To the woman whose kindness is my constant compass and whose laughter is my favorite sound: Happy Mother's Day! Thank you for being my anchor and my best friend."
      },
      {
        id: "md_pl_1",
        tone: "playful",
        text: "Happy Mother's Day to the woman who survived raising me! You deserve an all-inclusive spa vacation and an Olympic gold medal for patience. Love you, Mom!"
      },
      {
        id: "md_sh_1",
        tone: "short",
        text: "Happy Mother's Day! Thank you for your endless love, hugs, and wisdom! Have a wonderful day!"
      }
    ],
    faqs: [
      {
        question: "Can I customize a card for grandmothers or mother figures?",
        answer: "Yes! In the editor canvas, you can customize all text fields to say 'Happy Mother's Day, Grandma,' 'To my wonderful Stepmom,' or 'To my second Mom.'"
      }
    ]
  },

  graduation: {
    id: "graduation",
    title: "Graduation Congratulations Cards & Bright Horizons",
    tagline: "Applaud academic triumph, relentless perseverance, and the exciting dawn of adulthood",
    metaTitle: "Free Graduation Cards Online: 3D Congratulations E-Cards",
    metaDescription: "Honor new graduates with customized congratulations cards. Graduation cap stamps, triumphant fanfare music, and inspiring messages for high school and college grads.",
    keywords: "graduation cards, free graduation ecard, college graduation wishes, high school grad cards, congrats graduate card generator",
    editorialIntro: [
      "A graduation represents the triumphant culmination of thousands of hours of study, late-night exams, creative exploration, and personal maturation. As graduates move their tassels and step into the professional or academic arena, receiving heartfelt validation from loved ones affirms that their hard work was seen, valued, and celebrated.",
      "With bespoke collegiate templates, diploma and mortarboard vector badges, and uplifting orchestral fanfares, PreciousWishes lets you send an inspiring keepsake directly to their graduation dinner.",
      "Find the perfect balance of pride, encouragement, and advice with our curated graduation wishes."
    ],
    etiquetteTips: [
      {
        title: "Focus on Character, Not Just Grades",
        description: "Praise their resilience, curiosity, and adaptability—qualities that will serve them for decades beyond any single test score."
      }
    ],
    wishes: [
      {
        id: "gr_hf_1",
        tone: "heartfelt",
        text: "Congratulations on your graduation! Watching your dedication, intellect, and perseverance culminate in this proud milestone has been an absolute joy. The future is brighter with you in it!"
      },
      {
        id: "gr_po_1",
        tone: "poetic",
        text: "The future belongs to those who believe in the beauty of their dreams. Spread your wings boldly, trust your brilliant mind, and go make the world a warmer place. Happy Graduation!"
      },
      {
        id: "gr_sh_1",
        tone: "short",
        text: "You did it, Grad! Huge congratulations on your graduation! So proud of you!"
      }
    ],
    faqs: [
      {
        question: "Can I include career advice in a graduation card?",
        answer: "Keep advice brief, inspiring, and focused on courage, curiosity, and being kind to themselves as they navigate their early career chapters."
      }
    ]
  },

  thanksgiving: {
    id: "thanksgiving",
    title: "Thanksgiving Greeting Cards & Autumn Gratitude Wishes",
    tagline: "Share cozy autumn warmth, table blessings, and heartfelt gratitude across every mile",
    metaTitle: "Free Thanksgiving Cards Online: Cozy Autumn E-Cards & Wishes",
    metaDescription: "Send cozy Pinterest-aesthetic Thanksgiving greeting cards with 3D wax-seal envelopes and autumn acoustic music. Share warm gratitude wishes online free!",
    keywords: "thanksgiving cards, free thanksgiving ecards, thanksgiving greeting cards online, cozy thanksgiving wishes, autumn gratitude card maker",
    editorialIntro: [
      "Thanksgiving is the one holiday on the calendar devoted purely to slowing down, gathering around warm candlelight, and naming the people who carried us through the year. Long before crowded schedules or digital noise, the autumn harvest table was built on simple hospitality: breaking bread and saying thank you out loud.",
      "When loved ones live across states, time zones, or oceans, a heartfelt digital Thanksgiving card bridges the empty chair at the table. Paired with grainy 35mm autumn photography, warm oatmeal linen textures, and gentle fingerstyle folk guitar, an intentional note arrives with warmth rather than clutter.",
      "Whether you are thanking your dinner host, honoring parents, or reminding an old friend how grateful you are for their presence this year, browse our curated Thanksgiving wishes and cozy stationery templates below."
    ],
    etiquetteTips: [
      {
        title: "Name Something Specific From This Year",
        description: "Instead of a generic 'Happy Thanksgiving!', mention one concrete moment this past year when they showed up for you—a phone call, a shared dinner, or steady encouragement."
      },
      {
        title: "Keep the Tone Warm & Unhurried",
        description: "Thanksgiving pairs best with cozy, grounded language—warm cider, soft candlelight, good company, and slow mornings."
      },
      {
        title: "Thank Your Host Within 48 Hours",
        description: "If someone cooked or opened their home for Thanksgiving dinner, send a personalized gratitude note that evening or the next morning while memories of the table are fresh."
      }
    ],
    wishes: [
      {
        id: "tg_hf_1",
        tone: "heartfelt",
        text: "Wishing you slow hours, warm candlelight around the table, and a Thanksgiving filled with deep peace and quiet gratitude. So thankful to have you in my life."
      },
      {
        id: "tg_hf_2",
        tone: "heartfelt",
        text: "Even when miles keep us apart this November, you are right at the top of my gratitude list. Thank you for being a steady, kind anchor through every season."
      },
      {
        id: "tg_po_1",
        tone: "poetic",
        text: "Autumn arrives to remind us that letting go and gathering close belong together. Wishing your home warm embers, soft company, and abundant peace this Thanksgiving."
      },
      {
        id: "tg_pl_1",
        tone: "playful",
        text: "Happy Thanksgiving! May your turkey stay juicy, your mashed potatoes never run out, and your family dinner stay wonderfully cozy and peaceful!"
      },
      {
        id: "tg_sh_1",
        tone: "short",
        text: "So deeply thankful for you today and always. Wishing you the coziest, warmest Thanksgiving!"
      },
      {
        id: "tg_pr_1",
        tone: "professional",
        text: "Wishing you and your loved ones a restful, restorative Thanksgiving holiday. Deeply grateful for your collaboration and support throughout this year."
      }
    ],
    faqs: [
      {
        question: "How do I send a free Thanksgiving card on PreciousWishes?",
        answer: "Pick any Thanksgiving template above or open our Special Thanksgiving Card Atelier, enter your recipient's name and message, and copy the instant shareable link for WhatsApp, iMessage, or email."
      },
      {
        question: "Are Thanksgiving cards completely free to customize and share?",
        answer: "Yes! All cozy autumn templates, 3D wax-seal envelopes, and warm acoustic music tracks are 100% free with zero sign-up required."
      }
    ]
  },

  girlfriend: {
    id: "girlfriend",
    title: "National Girlfriend's Day & Romantic Appreciation Cards",
    tagline: "Celebrate your girlfriend with aesthetic watercolor palettes, romantic piano, and sweet love notes",
    metaTitle: "National Girlfriend's Day Cards Online: Romantic E-Cards",
    metaDescription: "Celebrate National Girlfriend's Day and romance with aesthetic digital cards. Studio Ghibli watercolors, gentle piano, and 25+ touching romantic messages.",
    keywords: "girlfriends day cards, romantic girlfriend cards, national girlfriends day ecard, cute cards for girlfriend, romantic love messages",
    editorialIntro: [
      "Every relationship is a living garden that blooms through small, intentional acts of appreciation. Celebrated annually on August 1st, National Girlfriend's Day is dedicated to honoring your partner, best friend, and companion.",
      "A bespoke romantic card with soft sunset watercolors, delicate heart wax seals, and ambient piano chords offers a private space to tell her how much her laughter, support, and presence mean to you.",
      "Explore sweet, poetic, and playful romantic messages below."
    ],
    etiquetteTips: [
      {
        title: "Speak from the Heart",
        description: "Avoid generic poetry that doesn't sound like you. Speak directly about how she makes your everyday life brighter."
      }
    ],
    wishes: [
      {
        id: "gf_hf_1",
        tone: "heartfelt",
        text: "To the girl who turns ordinary days into magical memories: Happy Girlfriend's Day! Thank you for your sweet laugh, your big heart, and for being my favorite person in the whole universe."
      },
      {
        id: "gf_po_1",
        tone: "poetic",
        text: "In a world of constant noise, your smile is my quiet peace. Loving you is the easiest, sweetest thing I have ever done. Happy Girlfriend's Day, my love."
      },
      {
        id: "gf_sh_1",
        tone: "short",
        text: "Happy Girlfriend's Day to my favorite human! So lucky to have you by my side. Love you endlessly!"
      }
    ],
    faqs: [
      {
        question: "When is National Girlfriend's Day celebrated?",
        answer: "National Girlfriend's Day is celebrated annually on August 1st as a day of romance and appreciation."
      }
    ]
  },

  baby: {
    id: "baby",
    title: "New Baby & Newborn Welcome Cards",
    tagline: "Welcome precious new life with pastel stationery, lullaby chimes, and loving blessings",
    metaTitle: "Free New Baby Cards Online: Newborn Congratulations E-Cards",
    metaDescription: "Welcome a sweet newborn into the world with custom baby congratulations cards. Soft lullaby music box chimes, pastel balloons, and heartfelt blessings for parents.",
    keywords: "new baby cards, free newborn ecard, baby shower cards, welcome baby wishes, baby congratulations generator",
    editorialIntro: [
      "The arrival of a newborn baby is one of life's most miraculous and transformative milestones. Welcoming a little one brings immense wonder, sleepless nights, and unconditional love.",
      "A pastel digital welcome card with gentle music box lullabies is a sweet, tender way to congratulate new parents without waking the sleeping baby with a delivery knock on the door.",
      "Explore heartwarming blessings for babies and parents below."
    ],
    etiquetteTips: [
      {
        title: "Congratulate and Encourage the Parents",
        description: "New parents are often overwhelmed and exhausted. Remind them what incredible parents they already are."
      }
    ],
    wishes: [
      {
        id: "bb_hf_1",
        tone: "heartfelt",
        text: "Welcome to the world, little angel! Congratulations to the proud new parents on this miraculous blessing. May your home be filled with sweet giggles, peaceful naps, and boundless joy."
      },
      {
        id: "bb_sh_1",
        tone: "short",
        text: "Congratulations on your precious new arrival! So thrilled for your growing family!"
      }
    ],
    faqs: [
      {
        question: "Can I customize the card for baby boys, baby girls, or twins?",
        answer: "Yes! Choose from soft pastel pinks, baby blues, warm mint greens, and buttercup yellow palettes inside the editor canvas."
      }
    ]
  },

  apology: {
    id: "apology",
    title: "Sincere Apology & I'm Sorry Cards",
    tagline: "Extend humble amends, heartfelt reconciliation, and tender reassurance across distances",
    metaTitle: "Free I'm Sorry & Apology Cards Online: Solace E-Cards",
    metaDescription: "Send thoughtful apology cards with humble watercolor tones, quiet cello soundscapes, and sincere words of reconciliation with no pressure.",
    keywords: "apology cards, im sorry ecard, sincere apology message, reconciliation card maker, forgive me card",
    editorialIntro: [
      "Misunderstandings, sharp words spoken in haste, and neglected communications are painful realities of human relationships. Yet apologizing with humility and genuine accountability can turn a fracture into an even deeper, more resilient bond.",
      "An apology card provides the space to communicate without defensive interruptions, allowing the recipient to read your sincere words at their own pace in a quiet moment.",
      "Explore sincere apology notes below that prioritize accountability and reconciliation."
    ],
    etiquetteTips: [
      {
        title: "Take Full Accountability Without 'Buts'",
        description: "Never say: 'I'm sorry, but you made me angry.' A genuine apology owns the impact of your actions without shifting blame."
      }
    ],
    wishes: [
      {
        id: "ap_hf_1",
        tone: "heartfelt",
        text: "I am truly sorry for my thoughtless words. Your feelings and our friendship mean the world to me, and I deeply regret causing you hurt. I hope you can forgive me."
      },
      {
        id: "ap_sh_1",
        tone: "short",
        text: "I am so deeply sorry. I value you more than words can say and hope we can talk soon."
      }
    ],
    faqs: [
      {
        question: "How does sending an apology card help reconciliation?",
        answer: "It allows the injured party to read your words in privacy without feeling pressured to provide an immediate verbal response, fostering calmer, more empathetic healing."
      }
    ]
  },
  festivals: {
    id: "festivals",
    title: "Diwali, Eid & Festive Season Greeting Cards",
    tagline: "Celebrate light, unity, and sacred seasonal blessings with 3D festive stationery",
    metaTitle: "Free Festive Greeting Cards: Diwali, Eid & Holiday Wishes",
    metaDescription: "Create free 3D festival greeting cards for Diwali, Eid, and cultural celebrations. Express blessings of light, abundance, peace, and togetherness.",
    keywords: "diwali greeting cards, eid wishes card, festival greetings maker, free cultural ecards, deepawali wish generator",
    editorialIntro: [
      "Festivals of faith, light, and cultural renewal bring families and communities together across the globe. From the luminous oil lamps of Diwali to the joyful dawn prayers and feasts of Eid, sacred traditions remind us of hope overcoming darkness and compassion uniting humanity.",
      "A digital festival card with glowing lanterns, sacred calligraphy, and harmonic chimes bridges geographical distances, delivering heartfelt blessings directly to your loved ones on WhatsApp, iMessage, or email.",
      "Explore curated wishes for peace, prosperity, and joyous family celebrations below."
    ],
    etiquetteTips: [
      {
        title: "Honor the Sacred Meaning",
        description: "Tailor your blessings to the specific celebration—wishing light, wealth, and joy for Diwali, or peace, spiritual fulfillment, and joyous fellowship for Eid."
      },
      {
        title: "Include Family Blessings",
        description: "Festivals are inherently communal; extend your warm greetings to the recipient's entire household and elders."
      }
    ],
    wishes: [
      {
        id: "fest_1",
        tone: "heartfelt",
        text: "May the divine light illuminate your path with joy, good health, and abundant peace. Wishing you and your loved ones a blessed celebration."
      },
      {
        id: "fest_2",
        tone: "short",
        text: "Wishing you a season filled with light, laughter, and cherished moments with family. Warm festival greetings!"
      },
      {
        id: "fest_3",
        tone: "poetic",
        text: "May every lamp lit today dispel doubt, ignite hope, and fill your home with radiant serenity and sweet fellowship."
      }
    ],
    faqs: [
      {
        question: "Can I customize the greeting for specific festivals like Diwali or Eid?",
        answer: "Yes! Every template allows full customization of titles, messages, music tracks, and festive icons to match your specific celebration."
      }
    ]
  }
};

// Aliases for clean hyphenated category slugs
CATEGORY_CONTENT['thank-you'] = CATEGORY_CONTENT.thankyou;
CATEGORY_CONTENT['get-well'] = CATEGORY_CONTENT.getwell;
CATEGORY_CONTENT['good-luck'] = CATEGORY_CONTENT.goodluck;
CATEGORY_CONTENT['holidays-christmas'] = CATEGORY_CONTENT.christmas;
CATEGORY_CONTENT['family-days'] = CATEGORY_CONTENT.mothersday;
CATEGORY_CONTENT['diwali'] = CATEGORY_CONTENT.festivals;
CATEGORY_CONTENT['deepawali'] = CATEGORY_CONTENT.festivals;


