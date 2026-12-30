import React from 'react';

export interface BellevueOccasionConfig {
  id: string;
  label: string;
  shortLabel: string;
  defaultHeadline: string;
  defaultMessage: string;
  defaultMusic: string;
}

export const BELLEVUE_OCCASION_LIST: BellevueOccasionConfig[] = [
  {
    id: 'birthday',
    label: 'Birthday Wishes',
    shortLabel: 'Birthday',
    defaultHeadline: 'Happy Birthday from Ambewela',
    defaultMessage:
      'Wishing you a joyful birthday surrounded by mountain mist, warm hospitality, and moments worth remembering. May the year ahead bring you peace, laughter, and safe journeys.',
    defaultMusic: 'birthday',
  },
  {
    id: 'honeymoon',
    label: 'Honeymoon & Romance',
    shortLabel: 'Honeymoon',
    defaultHeadline: 'Congratulations on Your Wedding',
    defaultMessage:
      'It is our honour to welcome you to Bellevue Chalets for the beginning of your life together. May these quiet highland mornings be the first of many unforgettable chapters.',
    defaultMusic: 'wedding',
  },
  {
    id: 'anniversary',
    label: 'Anniversary Celebration',
    shortLabel: 'Anniversary',
    defaultHeadline: 'Happy Anniversary',
    defaultMessage:
      'Celebrating another wonderful year of your journey together. Thank you for spending this special milestone with us amidst the rolling hills of Ambewela.',
    defaultMusic: 'anniversary',
  },
  {
    id: 'welcome',
    label: 'Welcome to Bellevue Chalets',
    shortLabel: 'Welcome',
    defaultHeadline: 'Welcome to Bellevue Chalets',
    defaultMessage:
      'We are delighted to have you with us in Ambewela. Please settle in, enjoy the crisp mountain air, and let our team know if there is anything we can arrange to make your stay effortless.',
    defaultMusic: 'getwell',
  },
  {
    id: 'thank-you',
    label: 'Thank You / Safe Travels',
    shortLabel: 'Thank You',
    defaultHeadline: 'Thank You for Staying With Us',
    defaultMessage:
      'It was a genuine pleasure hosting you at Bellevue Chalets by Pushella. We wish you safe travels home and look forward to welcoming you back to the misty hills soon.',
    defaultMusic: 'thankyou',
  },
  {
    id: 'family',
    label: 'Family Getaway',
    shortLabel: 'Family',
    defaultHeadline: 'Warm Wishes for Your Stay',
    defaultMessage:
      'May your time together in Ambewela be filled with unhurried mornings, warm cups of tea, and cherished family memories.',
    defaultMusic: 'anniversary',
  },
];

export const BELLEVUE_MUSIC_OPTIONS = [
  { id: 'none', label: 'No Music' },
  { id: 'anniversary', label: 'Warm Highland Chimes' },
  { id: 'wedding', label: 'Serene Canon in D' },
  { id: 'birthday', label: 'Birthday Melody' },
  { id: 'thankyou', label: 'Gentle Acoustic' },
  { id: 'getwell', label: 'Calm Ambient' },
];

export function BellevueWordmark({
  variant = 'gold',
  className = '',
}: {
  variant?: 'gold' | 'light';
  className?: string;
}) {
  const isGold = variant === 'gold';
  const mainText = isGold ? '#C89B3C' : '#1A1A1A';
  const roofFill = isGold ? '#C89B3C' : '#6F4E37';
  const treeFill = isGold ? '#C89B3C' : '#5F8D3E';
  const lineColor = isGold ? '#C89B3C' : '#1A1A1A';

  return (
    <svg
      viewBox="0 0 360 110"
      role="img"
      aria-label="Bellevue Chalets by Pushella"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Left pine tree */}
      <path d="M116 49 L112 49 L116 36 L120 49 Z" fill={treeFill} />
      <path d="M116 42 L113 42 L116 31 L119 42 Z" fill={treeFill} />
      {/* Right pine tree */}
      <path d="M196 49 L192 49 L196 36 L200 49 Z" fill={treeFill} />
      <path d="M196 42 L193 42 L196 31 L199 42 Z" fill={treeFill} />
      {/* A-frame chalet roof mark */}
      <path
        d="M126 54 L147 16 L186 38 L178 44 L147 26 L133 54 Z"
        fill={roofFill}
      />
      <path
        d="M137 54 L152 28 L174 44 L166 54 Z"
        fill={roofFill}
        opacity="0.78"
      />
      <line x1="141" y1="45" x2="167" y2="45" stroke={isGold ? '#0F1412' : '#FFFFFF'} strokeWidth="1.2" />
      <line x1="146" y1="45" x2="146" y2="54" stroke={isGold ? '#0F1412' : '#FFFFFF'} strokeWidth="1.1" />
      <line x1="154" y1="45" x2="154" y2="54" stroke={isGold ? '#0F1412' : '#FFFFFF'} strokeWidth="1.1" />
      <line x1="162" y1="45" x2="162" y2="54" stroke={isGold ? '#0F1412' : '#FFFFFF'} strokeWidth="1.1" />

      {/* BELLEVUE serif/sans caps */}
      <text
        x="18"
        y="71"
        fill={mainText}
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontSize="24"
        fontWeight="600"
        letterSpacing="4.5"
      >
        BELLEVUE
      </text>

      {/* Hairline rule */}
      <line x1="18" y1="78" x2="296" y2="78" stroke={lineColor} strokeWidth="1.6" />

      {/* Script Chalets */}
      <text
        x="184"
        y="74"
        fill={mainText}
        fontFamily="'Great Vibes', 'Cormorant Garamond', Georgia, serif"
        fontSize="44"
        fontStyle="italic"
      >
        Chalets
      </text>

      {/* BY PUSHELLA */}
      <text
        x="196"
        y="94"
        fill={mainText}
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontSize="11.5"
        fontWeight="500"
        letterSpacing="4"
      >
        BY PUSHELLA
      </text>
    </svg>
  );
}

export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.01c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.01-2.42c.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.14.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.66-.14.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

export function IMessageIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 3C6.48 3 2 6.82 2 11.5c0 2.17.97 4.16 2.57 5.66-.14 1.35-.68 2.66-1.45 3.63a.5.5 0 0 0 .45.8c1.91-.19 3.65-.83 4.94-1.69.99.26 2.05.4 3.49.4 5.52 0 10-3.82 10-8.5S17.52 3 12 3z" />
    </svg>
  );
}
