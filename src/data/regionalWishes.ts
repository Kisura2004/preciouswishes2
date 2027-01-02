export interface RegionalWishItem {
  id: string;
  occasion: string;
  occasionLabel: string;
  createOccasion: string;
  text: string;
  english: string;
}

export interface RegionalWishGroup {
  id: string;
  label: string;
  englishLabel: string;
}

export const SINHALA_WISH_GROUPS: RegionalWishGroup[] = [
  { id: 'avurudu', label: 'අලුත් අවුරුදු', englishLabel: 'Avurudu' },
  { id: 'vesak', label: 'වෙසක්', englishLabel: 'Vesak' },
  { id: 'birthday', label: 'උපන්දින', englishLabel: 'Birthday' },
  { id: 'wedding', label: 'විවාහ', englishLabel: 'Wedding' },
  { id: 'thankyou', label: 'ස්තුති', englishLabel: 'Thank You' },
];

export const SINHALA_WISHES: RegionalWishItem[] = [
  // AVURUDU (9)
  {
    id: 'si_av_1',
    occasion: 'avurudu',
    occasionLabel: 'Avurudu',
    createOccasion: 'new-year',
    text: 'සාමය, සතුට සහ සෞභාග්‍යය පිරි සුබ අලුත් අවුරුද්දක් වේවා!',
    english: 'Wishing you a peaceful, happy and prosperous New Year.'
  },
  {
    id: 'si_av_2',
    occasion: 'avurudu',
    occasionLabel: 'Avurudu',
    createOccasion: 'new-year',
    text: 'ඔබටත් ඔබේ පවුලේ සැමටත් නිරෝගී සුවය පිරි සුබ අලුත් අවුරුද්දක් වේවා.',
    english: 'Wishing you and your whole family a healthy and happy New Year.'
  },
  {
    id: 'si_av_3',
    occasion: 'avurudu',
    occasionLabel: 'Avurudu',
    createOccasion: 'new-year',
    text: 'ලැබුවා වූ අලුත් අවුරුද්ද ඔබේ සියලු යහපත් ප්‍රාර්ථනා ඉටු වන වසරක් වේවා.',
    english: 'May this New Year fulfill all your good hopes and wishes.'
  },
  {
    id: 'si_av_4',
    occasion: 'avurudu',
    occasionLabel: 'Avurudu',
    createOccasion: 'new-year',
    text: 'කිරි ඉතිරෙන, සිනහව පිරුණු, වාසනාවන්ත අලුත් අවුරුද්දක් වේවා.',
    english: 'May your home overflow with good fortune, milk and laughter this Avurudu.'
  },
  {
    id: 'si_av_5',
    occasion: 'avurudu',
    occasionLabel: 'Avurudu',
    createOccasion: 'new-year',
    text: 'දුර සිටියත් හදවතින් සමීපයි. සුබ සිංහල සහ දෙමළ අලුත් අවුරුද්දක් වේවා!',
    english: 'Even from afar, you are close in heart. Happy Sinhala and Tamil New Year.'
  },
  {
    id: 'si_av_6',
    occasion: 'avurudu',
    occasionLabel: 'Avurudu',
    createOccasion: 'new-year',
    text: 'අලුත් අවුරුද්දේ සෑම උදෑසනක්ම සැනසුම සහ සතුට ගෙන දේවා.',
    english: 'May every morning of the New Year bring calm and joy.'
  },
  {
    id: 'si_av_7',
    occasion: 'avurudu',
    occasionLabel: 'Avurudu',
    createOccasion: 'new-year',
    text: 'මේ අවුරුදු සමයේ ඔබේ නිවස ආදරයෙන් සහ සමගියෙන් පිරී යේවා.',
    english: 'May your home be filled with love and unity this Avurudu season.'
  },
  {
    id: 'si_av_8',
    occasion: 'avurudu',
    occasionLabel: 'Avurudu',
    createOccasion: 'new-year',
    text: 'වැඩිහිටියන්ගේ ආශිර්වාදය සහ නෑදෑයන්ගේ ආදරය මැද සුබ අලුත් අවුරුද්දක් වේවා.',
    english: 'Wishing you a blessed Avurudu surrounded by elders and family love.'
  },
  {
    id: 'si_av_9',
    occasion: 'avurudu',
    occasionLabel: 'Avurudu',
    createOccasion: 'new-year',
    text: 'නව වසරේ ඔබ ආරම්භ කරන සෑම කටයුත්තක්ම සාර්ථක වේවා.',
    english: 'May every new step you begin this year meet with success.'
  },

  // VESAK (8)
  {
    id: 'si_ve_1',
    occasion: 'vesak',
    occasionLabel: 'Vesak',
    createOccasion: 'holidays',
    text: 'සියලු සත්වයෝ නිදුක් වෙත්වා, නීරෝගී වෙත්වා, සුවපත් වෙත්වා. සුබ වෙසක් මංගල්‍යයක් වේවා!',
    english: 'May all beings be peaceful, healthy and well. Happy Vesak.'
  },
  {
    id: 'si_ve_2',
    occasion: 'vesak',
    occasionLabel: 'Vesak',
    createOccasion: 'holidays',
    text: 'මෛත්‍රිය සහ කරුණාව පිරි සුබ වෙසක් දිනයක් වේවා.',
    english: 'Wishing you a Vesak day filled with loving kindness and compassion.'
  },
  {
    id: 'si_ve_3',
    occasion: 'vesak',
    occasionLabel: 'Vesak',
    createOccasion: 'holidays',
    text: 'දහම් ආලෝකයෙන් ඔබේ දිවිය සැනසුමෙන් සහ ප්‍රඥාවෙන් බැබළේවා.',
    english: 'May the light of Dhamma illuminate your life with peace and wisdom.'
  },
  {
    id: 'si_ve_4',
    occasion: 'vesak',
    occasionLabel: 'Vesak',
    createOccasion: 'holidays',
    text: 'සිතට සැනසීමත්, ගතට සුවයත් ලැබෙන පින්බර වෙසක් පොහොයක් වේවා.',
    english: 'Wishing you a meritorious Vesak Poya of calm mind and good health.'
  },
  {
    id: 'si_ve_5',
    occasion: 'vesak',
    occasionLabel: 'Vesak',
    createOccasion: 'holidays',
    text: 'ඔබටත් ඔබේ පවුලේ සැමටත් තෙරුවන් සරණින් සුබ වෙසක් මංගල්‍යයක් වේවා.',
    english: 'May the Triple Gem bless you and your family this Vesak.'
  },
  {
    id: 'si_ve_6',
    occasion: 'vesak',
    occasionLabel: 'Vesak',
    createOccasion: 'holidays',
    text: 'පහන් ආලෝකය මෙන් ඔබේ හදවතේ සාමය සදාකල් දැල්වේවා.',
    english: 'Like a steady Vesak lamp, may peace always glow in your heart.'
  },
  {
    id: 'si_ve_7',
    occasion: 'vesak',
    occasionLabel: 'Vesak',
    createOccasion: 'holidays',
    text: 'කුසල් සිතුවිලි වඩවන සැනසිලිදායක වෙසක් සමයක් වේවා.',
    english: 'Wishing you a restful Vesak season that nurtures gentle thoughts.'
  },
  {
    id: 'si_ve_8',
    occasion: 'vesak',
    occasionLabel: 'Vesak',
    createOccasion: 'holidays',
    text: 'නිවැරදි මග යමින් සැබෑ සතුට සොයා ගැනීමට ශක්තිය ලැබේවා. සුබ වෙසක්!',
    english: 'May you find strength and true happiness on a kind path. Happy Vesak.'
  },

  // BIRTHDAY (9)
  {
    id: 'si_bd_1',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    createOccasion: 'birthday',
    text: 'ඔබට දීර්ඝායුෂ, නීරෝගී සුවය සහ සතුට පිරි සුබ උපන්දිනයක් වේවා!',
    english: 'Wishing you a long life, good health and a very happy birthday.'
  },
  {
    id: 'si_bd_2',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    createOccasion: 'birthday',
    text: 'ඔබේ සියලු යහපත් සිහින ඉටු වන වාසනාවන්ත උපන්දිනයක් වේවා.',
    english: 'May all your good dreams come true on this birthday.'
  },
  {
    id: 'si_bd_3',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    createOccasion: 'birthday',
    text: 'සිනහව අඩු නොවන, ආදරය පිරි ලස්සන අවුරුද්දක් වේවා. සුබ උපන්දිනයක්!',
    english: 'Wishing you a beautiful year filled with laughter and love. Happy birthday.'
  },
  {
    id: 'si_bd_4',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    createOccasion: 'birthday',
    text: 'ආදරණීය අම්මාට හෝ තාත්තාට දීර්ඝායුෂ සහ සැනසුම පිරි සුබ උපන්දිනයක් වේවා.',
    english: 'Wishing dear Mum or Dad long life and peace on their birthday.'
  },
  {
    id: 'si_bd_5',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    createOccasion: 'birthday',
    text: 'මගේ ජීවිතය ලස්සන කළ ආදරණීය මිතුරාට සුබම සුබ උපන්දිනයක් වේවා.',
    english: 'Happy birthday to a dear friend who makes life brighter.'
  },
  {
    id: 'si_bd_6',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    createOccasion: 'birthday',
    text: 'අද දවස ඔබට සතුටුදායක මතකයන්ගෙන් පිරී යේවා. සුබ උපන්දිනයක්!',
    english: 'May today be filled with memories worth keeping. Happy birthday.'
  },
  {
    id: 'si_bd_7',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    createOccasion: 'birthday',
    text: 'තවත් වසරක් සතුටින්, ශක්තියෙන් සහ සාර්ථකත්වයෙන් ගත කරන්නට ලැබේවා.',
    english: 'May the year ahead bring happiness, strength and steady success.'
  },
  {
    id: 'si_bd_8',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    createOccasion: 'birthday',
    text: 'කේක් සහ සිනහව පිරි සුබ උපන්දිනයක් වේවා! හැමදාම සතුටින් ඉන්න.',
    english: 'Wishing you cake, laughter and happy days ahead. Happy birthday.'
  },
  {
    id: 'si_bd_9',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    createOccasion: 'birthday',
    text: 'ඔබ යන සෑම තැනකම සැනසුම සහ ආශිර්වාදය ඔබ සමඟ වේවා. සුබ උපන්දිනයක්.',
    english: 'May calm and good blessings follow you everywhere. Happy birthday.'
  },

  // WEDDING (8)
  {
    id: 'si_wd_1',
    occasion: 'wedding',
    occasionLabel: 'Wedding',
    createOccasion: 'wedding',
    text: 'ඔබ දෙපළගේ නව යුග දිවියට ආදරය, සමගිය සහ සදාකාලික සතුට ප්‍රාර්ථනා කරමි.',
    english: 'Wishing you both love, unity and lasting joy in your married life.'
  },
  {
    id: 'si_wd_2',
    occasion: 'wedding',
    occasionLabel: 'Wedding',
    createOccasion: 'wedding',
    text: 'එක්ව යන මේ ජීවිත ගමන සුබදායක සහ ආශිර්වාදමත් වේවා!',
    english: 'May this shared journey of life be blessed and bright.'
  },
  {
    id: 'si_wd_3',
    occasion: 'wedding',
    occasionLabel: 'Wedding',
    createOccasion: 'wedding',
    text: 'අවබෝධය, ඉවසීම සහ ගෞරවය මත ගොඩනැගුණු සුන්දර පවුල් ජීවිතයක් වේවා.',
    english: 'Wishing you a home built on understanding, patience and respect.'
  },
  {
    id: 'si_wd_4',
    occasion: 'wedding',
    occasionLabel: 'Wedding',
    createOccasion: 'wedding',
    text: 'සුබ මංගල්‍යයක් වේවා! ඔබේ සිනහව හැමදාම මේ ලෙසම රැඳේවා.',
    english: 'Congratulations on your wedding. May your smiles always remain bright.'
  },
  {
    id: 'si_wd_5',
    occasion: 'wedding',
    occasionLabel: 'Wedding',
    createOccasion: 'wedding',
    text: 'දෙවියන්ගේ සහ තෙරුවන්ගේ ආශිර්වාදයෙන් සුබ අනාගතයක් වේවා.',
    english: 'Wishing you a blessed future together filled with peace.'
  },
  {
    id: 'si_wd_6',
    occasion: 'wedding',
    occasionLabel: 'Wedding',
    createOccasion: 'wedding',
    text: 'ඔබ දෙදෙනාගේ ආදරය කාලයත් සමඟ තව තවත් ශක්තිමත් වේවා.',
    english: 'May your love grow stronger with every passing year.'
  },
  {
    id: 'si_wd_7',
    occasion: 'wedding',
    occasionLabel: 'Wedding',
    createOccasion: 'wedding',
    text: 'සතුටුදායක නිවසක් සහ නිරෝගී ජීවිතයක් ඔබ දෙපළට උරුම වේවා.',
    english: 'May you share a warm home and healthy life together.'
  },
  {
    id: 'si_wd_8',
    occasion: 'wedding',
    occasionLabel: 'Wedding',
    createOccasion: 'wedding',
    text: 'මේ සුන්දර දිනය සදාකාලික මතකයක් වේවා. හදවතින්ම සුබ පතමි.',
    english: 'May today become a cherished memory forever. Warmest wishes to both of you.'
  },

  // THANK YOU (8)
  {
    id: 'si_ty_1',
    occasion: 'thankyou',
    occasionLabel: 'Thank You',
    createOccasion: 'thank-you',
    text: 'ඔබේ උදව්වට සහ කරුණාවන්ත හදවතට බොහොම ස්තුතියි.',
    english: 'Thank you very much for your help and kind heart.'
  },
  {
    id: 'si_ty_2',
    occasion: 'thankyou',
    occasionLabel: 'Thank You',
    createOccasion: 'thank-you',
    text: 'අවශ්‍යම වෙලාවේ ඔබ මා වෙනුවෙන් සිටි එකට හදවතින්ම ස්තුතියි.',
    english: 'Thank you from my heart for being there when it mattered most.'
  },
  {
    id: 'si_ty_3',
    occasion: 'thankyou',
    occasionLabel: 'Thank You',
    createOccasion: 'thank-you',
    text: 'ඔබේ සුන්දර තෑග්ගට සහ සිහිපත් කිරීමට ගොඩක් ස්තුතියි.',
    english: 'Thank you so much for your lovely gift and thoughtful note.'
  },
  {
    id: 'si_ty_4',
    occasion: 'thankyou',
    occasionLabel: 'Thank You',
    createOccasion: 'thank-you',
    text: 'ඔබ දුන් මග පෙන්වීම සහ ඉවසීම මට කවදාවත් අමතක නොවේ. ස්තුතියි!',
    english: 'I will never forget your guidance and patience. Thank you.'
  },
  {
    id: 'si_ty_5',
    occasion: 'thankyou',
    occasionLabel: 'Thank You',
    createOccasion: 'thank-you',
    text: 'අප වෙනුවෙන් වෙන් කළ කාලයට සහ ආදරණීය ආගන්තුක සත්කාරයට ස්තුතියි.',
    english: 'Thank you for your time and warm hospitality.'
  },
  {
    id: 'si_ty_6',
    occasion: 'thankyou',
    occasionLabel: 'Thank You',
    createOccasion: 'thank-you',
    text: 'ඔබේ සුබ පැතුම මගේ දවස ලස්සන කළා. බොහොම ස්තුතියි.',
    english: 'Your message truly brightened my day. Thank you so much.'
  },
  {
    id: 'si_ty_7',
    occasion: 'thankyou',
    occasionLabel: 'Thank You',
    createOccasion: 'thank-you',
    text: 'සෑම දෙයකටම ඔබට බොහොම පින්. හැමදාම සතුටින් ඉන්න.',
    english: 'Thank you deeply for everything. Wishing you happiness always.'
  },
  {
    id: 'si_ty_8',
    occasion: 'thankyou',
    occasionLabel: 'Thank You',
    createOccasion: 'thank-you',
    text: 'ඔබ වැනි හොඳ මිතුරෙකු සිටීම ලොකු වාසනාවක්. ස්තුතියි.',
    english: 'Having a friend like you is a real blessing. Thank you.'
  },
];

export const TAMIL_WISH_GROUPS: RegionalWishGroup[] = [
  { id: 'pongal', label: 'தைப்பொங்கல்', englishLabel: 'Thai Pongal' },
  { id: 'new-year', label: 'தமிழ்ப் புத்தாண்டு', englishLabel: 'Tamil New Year' },
  { id: 'birthday', label: 'பிறந்தநாள்', englishLabel: 'Birthday' },
  { id: 'wedding', label: 'திருமணம்', englishLabel: 'Wedding' },
];

export const TAMIL_WISHES: RegionalWishItem[] = [
  // THAI PONGAL (10)
  {
    id: 'ta_pg_1',
    occasion: 'pongal',
    occasionLabel: 'Thai Pongal',
    createOccasion: 'new-year',
    text: 'இனிய தைப்பொங்கல் நல்வாழ்த்துக்கள்! உங்கள் இல்லத்தில் மகிழ்ச்சியும் வளமும் பொங்கட்டும்.',
    english: 'Happy Thai Pongal. May joy and prosperity overflow in your home.'
  },
  {
    id: 'ta_pg_2',
    occasion: 'pongal',
    occasionLabel: 'Thai Pongal',
    createOccasion: 'new-year',
    text: 'தை பிறந்தால் வழி பிறக்கும். உங்களுக்கும் உங்கள் குடும்பத்தினருக்கும் இனிய பொங்கல் வாழ்த்துக்கள்.',
    english: 'As Thai arrives, new paths open. Happy Pongal to you and your family.'
  },
  {
    id: 'ta_pg_3',
    occasion: 'pongal',
    occasionLabel: 'Thai Pongal',
    createOccasion: 'new-year',
    text: 'அமைதி, ஆரோக்கியம் மற்றும் இனிமை நிறைந்த பொங்கல் திருநாள் வாழ்த்துக்கள்.',
    english: 'Wishing you a Pongal filled with peace, health and sweetness.'
  },
  {
    id: 'ta_pg_4',
    occasion: 'pongal',
    occasionLabel: 'Thai Pongal',
    createOccasion: 'new-year',
    text: 'பொங்கல் பானை போல உங்கள் வாழ்க்கையில் சிரிப்பும் நன்மையும் பொங்கட்டும்.',
    english: 'Like the Pongal pot, may laughter and goodness overflow in your life.'
  },
  {
    id: 'ta_pg_5',
    occasion: 'pongal',
    occasionLabel: 'Thai Pongal',
    createOccasion: 'new-year',
    text: 'இயற்கைக்கு நன்றி கூறி, அன்புடன் கொண்டாடும் இனிய தைப்பொங்கல் வாழ்த்துக்கள்.',
    english: 'Wishing you a warm Thai Pongal of gratitude and family togetherness.'
  },
  {
    id: 'ta_pg_6',
    occasion: 'pongal',
    occasionLabel: 'Thai Pongal',
    createOccasion: 'new-year',
    text: 'புதிய நம்பிக்கைகளுடன் இந்த தைத்திருநாளை வரவேற்கும் உங்களுக்கு என் இனிய வாழ்த்துக்கள்.',
    english: 'Warm wishes as you welcome this harvest festival with fresh hope.'
  },
  {
    id: 'ta_pg_7',
    occasion: 'pongal',
    occasionLabel: 'Thai Pongal',
    createOccasion: 'new-year',
    text: 'உழைக்கும் அனைவருக்கும் நன்றி தெரிவிக்கும் இனிய பொங்கல் நல்வாழ்த்துக்கள்.',
    english: 'Happy Pongal, honoring everyone whose hard work sustains us.'
  },
  {
    id: 'ta_pg_8',
    occasion: 'pongal',
    occasionLabel: 'Thai Pongal',
    createOccasion: 'new-year',
    text: 'உங்கள் இல்லத்தில் ஒற்றுமையும் அன்பும் என்றும் நிலைத்திருக்கட்டும். இனிய பொங்கல்!',
    english: 'May unity and love always stay in your home. Happy Pongal.'
  },
  {
    id: 'ta_pg_9',
    occasion: 'pongal',
    occasionLabel: 'Thai Pongal',
    createOccasion: 'new-year',
    text: 'தூரத்தில் இருந்தாலும் மனதில் நெருக்கமாக உள்ளீர்கள். இனிய தைப்பொங்கல்!',
    english: 'Though we are far apart, you are close in mind. Happy Thai Pongal.'
  },
  {
    id: 'ta_pg_10',
    occasion: 'pongal',
    occasionLabel: 'Thai Pongal',
    createOccasion: 'new-year',
    text: 'இந்த தைத்திருநாள் உங்கள் அனைத்து நல்ல முயற்சிகளுக்கும் வெற்றி தரட்டும்.',
    english: 'May this Pongal bring success to all your good efforts.'
  },

  // TAMIL NEW YEAR (10)
  {
    id: 'ta_ny_1',
    occasion: 'new-year',
    occasionLabel: 'Tamil New Year',
    createOccasion: 'new-year',
    text: 'இனிய தமிழ்ப் புத்தாண்டு நல்வாழ்த்துக்கள்! அமைதியும் வளமும் உங்கள் வாழ்வில் பெருகட்டும்.',
    english: 'Happy Tamil New Year. May peace and abundance grow in your life.'
  },
  {
    id: 'ta_ny_2',
    occasion: 'new-year',
    occasionLabel: 'Tamil New Year',
    createOccasion: 'new-year',
    text: 'புதிய ஆண்டு உங்களுக்கும் உங்கள் குடும்பத்தாருக்கும் நல்ல ஆரோக்கியத்தைக் கொடுக்கட்டும்.',
    english: 'May the New Year bring good health to you and your loved ones.'
  },
  {
    id: 'ta_ny_3',
    occasion: 'new-year',
    occasionLabel: 'Tamil New Year',
    createOccasion: 'new-year',
    text: 'கடந்த ஆண்டின் நல்ல நினைவுகளுடன், புதிய ஆண்டை மகிழ்ச்சியுடன் தொடங்குவோம்.',
    english: 'Carrying good memories forward, may your New Year begin joyfully.'
  },
  {
    id: 'ta_ny_4',
    occasion: 'new-year',
    occasionLabel: 'Tamil New Year',
    createOccasion: 'new-year',
    text: 'உங்கள் கனவுகள் அனைத்தும் நனவாகும் ஆண்டாக இந்தப் புத்தாண்டு அமையட்டும்.',
    english: 'May this New Year be the one where your good dreams take shape.'
  },
  {
    id: 'ta_ny_5',
    occasion: 'new-year',
    occasionLabel: 'Tamil New Year',
    createOccasion: 'new-year',
    text: 'இனிய சித்திரை திருநாள் நல்வாழ்த்துக்கள். என்றும் சிரிப்புடன் இருங்கள்.',
    english: 'Warm Chithirai New Year wishes. Keep smiling every day.'
  },
  {
    id: 'ta_ny_6',
    occasion: 'new-year',
    occasionLabel: 'Tamil New Year',
    createOccasion: 'new-year',
    text: 'உங்கள் வீட்டில் அன்பும் நன்மையும் தினமும் பெருகட்டும். இனிய புத்தாண்டு!',
    english: 'May love and goodness grow in your home every day. Happy New Year.'
  },
  {
    id: 'ta_ny_7',
    occasion: 'new-year',
    occasionLabel: 'Tamil New Year',
    createOccasion: 'new-year',
    text: 'பெரியோர்களின் ஆசியும் நண்பர்களின் அன்பும் நிறைந்த இனிய புத்தாண்டு வாழ்த்துக்கள்.',
    english: 'Wishing you a New Year filled with elders blessings and friends love.'
  },
  {
    id: 'ta_ny_8',
    occasion: 'new-year',
    occasionLabel: 'Tamil New Year',
    createOccasion: 'new-year',
    text: 'இந்தப் புத்தாண்டின் ஒவ்வொரு காலையும் உங்களுக்குப் புதிய உற்சாகத்தைத் தரட்டும்.',
    english: 'May every morning of this New Year bring fresh energy and calm.'
  },
  {
    id: 'ta_ny_9',
    occasion: 'new-year',
    occasionLabel: 'Tamil New Year',
    createOccasion: 'new-year',
    text: 'தொடங்கும் புதிய பாதைகளில் எல்லாம் வெற்றியும் அமைதியும் கிடைக்கட்டும்.',
    english: 'May success and peace greet every new path you take this year.'
  },
  {
    id: 'ta_ny_10',
    occasion: 'new-year',
    occasionLabel: 'Tamil New Year',
    createOccasion: 'new-year',
    text: 'அன்பான உறவுகளுடன் இனிமையான புத்தாண்டைக் கொண்டாடுங்கள். நல்வாழ்த்துக்கள்!',
    english: 'Celebrate a sweet New Year with the people you love. Warm wishes.'
  },

  // BIRTHDAY (10)
  {
    id: 'ta_bd_1',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    createOccasion: 'birthday',
    text: 'இனிய பிறந்தநாள் நல்வாழ்த்துக்கள்! நீண்ட ஆயுளும் நல்ல ஆரோக்கியமும் பெறுவீராக.',
    english: 'Happy birthday. Wishing you a long life and good health.'
  },
  {
    id: 'ta_bd_2',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    createOccasion: 'birthday',
    text: 'உங்கள் மனதிலுள்ள நல்ல ஆசைகள் அனைத்தும் நிறைவேற இனிய பிறந்தநாள் வாழ்த்துக்கள்.',
    english: 'Wishing you a birthday where all your good hopes come true.'
  },
  {
    id: 'ta_bd_3',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    createOccasion: 'birthday',
    text: 'என்றும் புன்னகையுடன், அமைதியுடன் வாழ மனமார்ந்த பிறந்தநாள் வாழ்த்துக்கள்.',
    english: 'Heartfelt birthday wishes for a life of lasting smiles and peace.'
  },
  {
    id: 'ta_bd_4',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    createOccasion: 'birthday',
    text: 'அன்பான நண்பனுக்கு இனிய பிறந்தநாள் வாழ்த்துக்கள்! நமது நட்பு என்றும் தொடரட்டும்.',
    english: 'Happy birthday to a dear friend. May our friendship always last.'
  },
  {
    id: 'ta_bd_5',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    createOccasion: 'birthday',
    text: 'அம்மா, அப்பாவின் அன்பில் நலமுடன் வாழும் இனிய பிறந்தநாள் வாழ்த்துக்கள்.',
    english: 'Wishing you a joyful birthday wrapped in family love.'
  },
  {
    id: 'ta_bd_6',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    createOccasion: 'birthday',
    text: 'இன்று உங்கள் நாள். மகிழ்ச்சியான நினைவுகள் நிறையட்டும். இனிய பிறந்தநாள்!',
    english: 'Today is your day. May it fill with happy memories. Happy birthday.'
  },
  {
    id: 'ta_bd_7',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    createOccasion: 'birthday',
    text: 'வரும் ஆண்டு உங்களுக்கு புதிய வாய்ப்புகளையும் வெற்றியையும் கொண்டு வரட்டும்.',
    english: 'May the year ahead bring fresh opportunities and steady success.'
  },
  {
    id: 'ta_bd_8',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    createOccasion: 'birthday',
    text: 'உங்கள் கருணையும் அன்பும் எப்போதும் எல்லோருக்கும் வெளிச்சமாக இருக்கட்டும். பிறந்தநாள் வாழ்த்துக்கள்.',
    english: 'May your kindness always stay a bright light for others. Happy birthday.'
  },
  {
    id: 'ta_bd_9',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    createOccasion: 'birthday',
    text: 'இனிமையான கேக்கும், நண்பர்களின் சிரிப்பும் நிறைந்த பிறந்தநாள் வாழ்த்துக்கள்.',
    english: 'Wishing you sweet cake and warm laughter with friends today.'
  },
  {
    id: 'ta_bd_10',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    createOccasion: 'birthday',
    text: 'எல்லா நாட்களும் இன்றைய நாளைப் போலவே இனிமையாக இருக்கட்டும். இனிய பிறந்தநாள்!',
    english: 'May every day ahead feel as warm as today. Happy birthday.'
  },

  // WEDDING (10)
  {
    id: 'ta_wd_1',
    occasion: 'wedding',
    occasionLabel: 'Wedding',
    createOccasion: 'wedding',
    text: 'இனிய திருமண நல்வாழ்த்துக்கள்! அன்பும் ஒற்றுமையும் நிறைந்த வாழ்க்கை அமையட்டும்.',
    english: 'Happy wedding wishes. May your life together hold love and unity.'
  },
  {
    id: 'ta_wd_2',
    occasion: 'wedding',
    occasionLabel: 'Wedding',
    createOccasion: 'wedding',
    text: 'பதினாறும் பெற்றுப் பெருவாழ்வு வாழ்க. மனமார்ந்த திருமண வாழ்த்துக்கள்.',
    english: 'May you be blessed with a rich and joyful life together.'
  },
  {
    id: 'ta_wd_3',
    occasion: 'wedding',
    occasionLabel: 'Wedding',
    createOccasion: 'wedding',
    text: 'புரிதலும் பொறுமையும் நிறைந்த அழகான இல்லற வாழ்க்கைக்கு என் வாழ்த்துக்கள்.',
    english: 'Wishing you a married life built on understanding and patience.'
  },
  {
    id: 'ta_wd_4',
    occasion: 'wedding',
    occasionLabel: 'Wedding',
    createOccasion: 'wedding',
    text: 'உங்கள் இருவரின் அன்பும் காலமெல்லாம் மேலும் மேலும் வளரட்டும்.',
    english: 'May the love between you both grow deeper with time.'
  },
  {
    id: 'ta_wd_5',
    occasion: 'wedding',
    occasionLabel: 'Wedding',
    createOccasion: 'wedding',
    text: 'இன்று தொடங்கும் உங்கள் புதிய பயணம் அமைதியும் மகிழ்ச்சியும் நிறைந்ததாக இருக்கட்டும்.',
    english: 'May the new journey you begin today be calm and joyful.'
  },
  {
    id: 'ta_wd_6',
    occasion: 'wedding',
    occasionLabel: 'Wedding',
    createOccasion: 'wedding',
    text: 'மகிழ்ச்சியான இல்லமும் ஆரோக்கியமான வாழ்வும் உங்களுக்கு என்றும் கிடைக்கட்டும்.',
    english: 'Wishing you a warm home and good health together always.'
  },
  {
    id: 'ta_wd_7',
    occasion: 'wedding',
    occasionLabel: 'Wedding',
    createOccasion: 'wedding',
    text: 'நல்ல நண்பர்களாகவும் அன்பான இணையராகவும் நீண்ட காலம் மகிழ்ந்திருங்கள்.',
    english: 'May you stay good friends and loving partners for many years.'
  },
  {
    id: 'ta_wd_8',
    occasion: 'wedding',
    occasionLabel: 'Wedding',
    createOccasion: 'wedding',
    text: 'பெரியோர்களின் ஆசியுடன் இனிமையான திருமண வாழ்க்கை அமைய வாழ்த்துக்கள்.',
    english: 'Wishing you a blessed married life supported by elders love.'
  },
  {
    id: 'ta_wd_9',
    occasion: 'wedding',
    occasionLabel: 'Wedding',
    createOccasion: 'wedding',
    text: 'உங்கள் இல்லத்தில் சிரிப்பும் நல்லெண்ணமும் தினமும் நிறையட்டும்.',
    english: 'May laughter and goodwill fill your home every single day.'
  },
  {
    id: 'ta_wd_10',
    occasion: 'wedding',
    occasionLabel: 'Wedding',
    createOccasion: 'wedding',
    text: 'இந்த இனிய திருமண நாள் உங்களுக்கு என்றும் மறவாத நினைவாக இருக்கட்டும்.',
    english: 'May this wedding day stay a cherished memory forever.'
  },
];
