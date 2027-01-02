export interface EnglishWishItem {
  id: string;
  occasion: 'birthday' | 'thankyou' | 'congratulations' | 'getwell' | 'anniversary' | 'new-year';
  occasionLabel: string;
  tone: 'heartfelt' | 'humorous' | 'short' | 'formal';
  title: string;
  message: string;
  source?: string;
  sourceType?: 'classic_literature' | 'public_domain' | 'folk_wisdom';
}

export const ENGLISH_WISH_GROUPS = [
  { id: 'birthday', label: 'Birthday' },
  { id: 'thankyou', label: 'Thank You' },
  { id: 'congratulations', label: 'Congratulations' },
  { id: 'getwell', label: 'Get Well Soon' },
  { id: 'anniversary', label: 'Anniversary' },
  { id: 'new-year', label: 'New Year' },
] as const;

export const ENGLISH_WISHES_DATABASE: EnglishWishItem[] = [
  // BIRTHDAY (9)
  {
    id: 'bday_1',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    tone: 'heartfelt',
    title: 'Warm Wishes for the Year Ahead',
    message: 'Happy birthday to someone who makes ordinary days feel lighter. Thank you for your steady warmth, your patience and the quiet joy you bring to everyone around you. May this new year bring rest, good health and reasons to smile.'
  },
  {
    id: 'bday_2',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    tone: 'humorous',
    title: 'Another Year Better',
    message: 'Happy birthday. Do not think of it as getting older. Think of it as collecting better stories, stronger boundaries and nicer cake.'
  },
  {
    id: 'bday_3',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    tone: 'short',
    title: 'Short and Bright',
    message: 'Wishing you a slow, sunny birthday filled with good food, loud laughter and the people you love most.'
  },
  {
    id: 'bday_4',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    tone: 'formal',
    title: 'Colleague Birthday Note',
    message: 'Warmest birthday wishes to a thoughtful colleague and steady leader. May the year ahead bring continued success, good health and time well spent with family.'
  },
  {
    id: 'bday_5',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    tone: 'heartfelt',
    title: 'For a Best Friend',
    message: 'Happy birthday to my favourite person to talk with about everything and nothing. Life is kinder and far funnier with you in my corner. Grateful for every year of friendship.'
  },
  {
    id: 'bday_6',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    tone: 'short',
    title: 'Right Back to You',
    message: 'May your birthday return even a fraction of the kindness you put into the world every single day.'
  },
  {
    id: 'bday_7',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    tone: 'heartfelt',
    title: 'For Mum or Dad',
    message: 'Everything steady and good in my life began with your care. Wishing you a peaceful birthday, good health and a day where someone else does the cooking.'
  },
  {
    id: 'bday_8',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    tone: 'humorous',
    title: 'Cake Counts Differently Today',
    message: 'Happy birthday. Wishing you a thick slice of cake, zero awkward phone calls and an inbox that stays quiet until tomorrow.'
  },
  {
    id: 'bday_9',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    tone: 'heartfelt',
    title: 'Traditional Irish Blessing',
    message: 'May the road rise up to meet you. May the wind be always at your back. May the sun shine warm upon your face, and the rains fall soft upon your fields.',
    source: 'Traditional Irish Blessing',
    sourceType: 'folk_wisdom'
  },

  // THANK YOU (7)
  {
    id: 'ty_1',
    occasion: 'thankyou',
    occasionLabel: 'Thank You',
    tone: 'heartfelt',
    title: 'Showing Up When It Mattered',
    message: 'Words barely cover how much your help meant this week. Thank you for showing up without being asked and making a heavy day feel manageable.'
  },
  {
    id: 'ty_2',
    occasion: 'thankyou',
    occasionLabel: 'Thank You',
    tone: 'formal',
    title: 'Professional Appreciation',
    message: 'Thank you for your time, clear guidance and steady collaboration. Your support made a real difference to our work, and I appreciate every detail you caught.'
  },
  {
    id: 'ty_3',
    occasion: 'thankyou',
    occasionLabel: 'Thank You',
    tone: 'short',
    title: 'Simple Gratitude',
    message: 'Thank you so much for your thoughtfulness and generosity. I am genuinely grateful to have you in my life.'
  },
  {
    id: 'ty_4',
    occasion: 'thankyou',
    occasionLabel: 'Thank You',
    tone: 'heartfelt',
    title: 'For a Teacher or Mentor',
    message: 'Thank you for the patience you gave freely and the questions you encouraged me to ask. The lessons you taught stayed long after the class ended.'
  },
  {
    id: 'ty_5',
    occasion: 'thankyou',
    occasionLabel: 'Thank You',
    tone: 'heartfelt',
    title: 'For Hospitality',
    message: 'Thank you for opening your home, setting a warm table and making us feel completely at ease. We are still smiling about the evening.'
  },
  {
    id: 'ty_6',
    occasion: 'thankyou',
    occasionLabel: 'Thank You',
    tone: 'short',
    title: 'Grateful for the Gift',
    message: 'Thank you for the lovely gift. You always notice the small things, and it means more than you know.'
  },
  {
    id: 'ty_7',
    occasion: 'thankyou',
    occasionLabel: 'Thank You',
    tone: 'heartfelt',
    title: 'How You Made Them Feel',
    message: 'People will forget what you said, and they will forget what you did, but they will never forget how you made them feel. Thank you for your kindness.',
    source: 'Maya Angelou',
    sourceType: 'classic_literature'
  },

  // CONGRATULATIONS (7)
  {
    id: 'cong_1',
    occasion: 'congratulations',
    occasionLabel: 'Congratulations',
    tone: 'heartfelt',
    title: 'Hard Work Paid Off',
    message: 'Congratulations on this milestone. Watching your patience, late nights and quiet focus come together has been wonderful to see. You earned every bit of this moment.'
  },
  {
    id: 'cong_2',
    occasion: 'congratulations',
    occasionLabel: 'Congratulations',
    tone: 'formal',
    title: 'Promotion or New Role',
    message: 'Heartiest congratulations on your new role. Your calm judgement and integrity made you the clear choice. Wishing you every success in this next chapter.'
  },
  {
    id: 'cong_3',
    occasion: 'congratulations',
    occasionLabel: 'Congratulations',
    tone: 'short',
    title: 'Well Earned Win',
    message: 'Big congratulations. You worked quietly, stayed consistent and made it happen. So proud of you.'
  },
  {
    id: 'cong_4',
    occasion: 'congratulations',
    occasionLabel: 'Congratulations',
    tone: 'heartfelt',
    title: 'Graduation Day',
    message: 'Congratulations on graduating. Every early morning and difficult exam led to this page turning. Step forward proud of what you built.'
  },
  {
    id: 'cong_5',
    occasion: 'congratulations',
    occasionLabel: 'Congratulations',
    tone: 'humorous',
    title: 'You Pulled It Off',
    message: 'Look at you being accomplished and calm about it. We always knew you would get there, and now we expect cake.'
  },
  {
    id: 'cong_6',
    occasion: 'congratulations',
    occasionLabel: 'Congratulations',
    tone: 'heartfelt',
    title: 'New Home Blessing',
    message: 'Congratulations on your new home. May its rooms hold warm meals, honest conversations and many quiet, happy years.'
  },
  {
    id: 'cong_7',
    occasion: 'congratulations',
    occasionLabel: 'Congratulations',
    tone: 'formal',
    title: 'The Future Ahead',
    message: 'The future belongs to those who believe in the beauty of their dreams. Congratulations on reaching this milestone and starting what comes next.',
    source: 'Eleanor Roosevelt',
    sourceType: 'public_domain'
  },

  // GET WELL SOON (7)
  {
    id: 'gw_1',
    occasion: 'getwell',
    occasionLabel: 'Get Well Soon',
    tone: 'heartfelt',
    title: 'Gentle Strength for Recovery',
    message: 'Sending calm thoughts and steady strength as you recover. Take all the rest you need without rushing a single day. We are keeping you close.'
  },
  {
    id: 'gw_2',
    occasion: 'getwell',
    occasionLabel: 'Get Well Soon',
    tone: 'short',
    title: 'Rest and Heal',
    message: 'Thinking of you and wishing you a smooth, restful recovery. Take good care and do not rush back too soon.'
  },
  {
    id: 'gw_3',
    occasion: 'getwell',
    occasionLabel: 'Get Well Soon',
    tone: 'heartfelt',
    title: 'No Need to Reply',
    message: 'Just wanted to remind you that you are on my mind today. No need to text back. Save your energy for resting and getting stronger.'
  },
  {
    id: 'gw_4',
    occasion: 'getwell',
    occasionLabel: 'Get Well Soon',
    tone: 'humorous',
    title: 'Doctor Orders',
    message: 'Wishing you a speedy recovery filled with good tea, bad television and people bringing you snacks before you ask.'
  },
  {
    id: 'gw_5',
    occasion: 'getwell',
    occasionLabel: 'Get Well Soon',
    tone: 'formal',
    title: 'From Colleagues',
    message: 'Warm wishes from all of us for a comfortable and steady recovery. Please focus fully on your health; we have everything covered here.'
  },
  {
    id: 'gw_6',
    occasion: 'getwell',
    occasionLabel: 'Get Well Soon',
    tone: 'short',
    title: 'One Day at a Time',
    message: 'Take every day gently. Hoping each morning brings a little more comfort and ease.'
  },
  {
    id: 'gw_7',
    occasion: 'getwell',
    occasionLabel: 'Get Well Soon',
    tone: 'heartfelt',
    title: 'Hope in Quiet Days',
    message: 'Hope is the thing with feathers that perches in the soul, and sings the tune without the words, and never stops at all. Wishing you steady comfort.',
    source: 'Emily Dickinson',
    sourceType: 'public_domain'
  },

  // ANNIVERSARY (7)
  {
    id: 'ann_1',
    occasion: 'anniversary',
    occasionLabel: 'Anniversary',
    tone: 'heartfelt',
    title: 'Years of Steady Grace',
    message: 'Happy anniversary. Watching the patience, humour and quiet care you share has been a gift to everyone who knows you. Wishing you many more calm years together.'
  },
  {
    id: 'ann_2',
    occasion: 'anniversary',
    occasionLabel: 'Anniversary',
    tone: 'short',
    title: 'Still My Favourite',
    message: 'Another year together and you are still my favourite place to come home to. Happy anniversary.'
  },
  {
    id: 'ann_3',
    occasion: 'anniversary',
    occasionLabel: 'Anniversary',
    tone: 'formal',
    title: 'For Parents or Couples',
    message: 'Warmest congratulations on your anniversary. May your home continue to be filled with good health, mutual respect and shared joy.'
  },
  {
    id: 'ann_4',
    occasion: 'anniversary',
    occasionLabel: 'Anniversary',
    tone: 'humorous',
    title: 'Still Sharing Blankets',
    message: 'Happy anniversary to the person I still want beside me through long dinners, bad weather and every disagreement over the thermostat.'
  },
  {
    id: 'ann_5',
    occasion: 'anniversary',
    occasionLabel: 'Anniversary',
    tone: 'heartfelt',
    title: 'Growing Together',
    message: 'Thank you for every small kindness that does not make it into photographs. Here is to the life we built gently, one ordinary week at a time.'
  },
  {
    id: 'ann_6',
    occasion: 'anniversary',
    occasionLabel: 'Anniversary',
    tone: 'short',
    title: 'First Year or Fiftieth',
    message: 'May your days stay warm, your laughter stay easy and your love grow deeper every year.'
  },
  {
    id: 'ann_7',
    occasion: 'anniversary',
    occasionLabel: 'Anniversary',
    tone: 'heartfelt',
    title: 'No Remedy for Love',
    message: 'There is no remedy for love but to love more. Happy anniversary to two people who keep choosing kindness.',
    source: 'Henry David Thoreau',
    sourceType: 'public_domain'
  },

  // NEW YEAR (7)
  {
    id: 'ny_1',
    occasion: 'new-year',
    occasionLabel: 'New Year',
    tone: 'heartfelt',
    title: 'Quiet Hope for 2027',
    message: 'Here is to the quiet moments, the brave beginnings and the people who make every year worth celebrating. Wishing you a gentle, joyful 2027.'
  },
  {
    id: 'ny_2',
    occasion: 'new-year',
    occasionLabel: 'New Year',
    tone: 'short',
    title: 'Bright Days Ahead',
    message: 'Happy New Year 2027. Wishing you fresh mornings, steady health and good company all year long.'
  },
  {
    id: 'ny_3',
    occasion: 'new-year',
    occasionLabel: 'New Year',
    tone: 'formal',
    title: 'New Year Note to Clients',
    message: 'Thank you for your trust and partnership this past year. Wishing you and your team a peaceful, prosperous 2027.'
  },
  {
    id: 'ny_4',
    occasion: 'new-year',
    occasionLabel: 'New Year',
    tone: 'heartfelt',
    title: 'For Family Abroad',
    message: 'Even across time zones, you are always part of our table. Sending love and wishing our family a healthy, close 2027.'
  },
  {
    id: 'ny_5',
    occasion: 'new-year',
    occasionLabel: 'New Year',
    tone: 'humorous',
    title: 'Fresh Calendar',
    message: 'Happy New Year. May your calendar stay manageable, your coffee stay hot and your resolutions survive past January.'
  },
  {
    id: 'ny_6',
    occasion: 'new-year',
    occasionLabel: 'New Year',
    tone: 'short',
    title: 'Grateful for You',
    message: 'Thank you for making last year lighter. Wishing you every good thing in 2027.'
  },
  {
    id: 'ny_7',
    occasion: 'new-year',
    occasionLabel: 'New Year',
    tone: 'heartfelt',
    title: 'Starting Gently',
    message: 'You do not have to solve the whole year in a single week. Wishing you calm steps, clear mornings and small joys throughout 2027.'
  },
];
