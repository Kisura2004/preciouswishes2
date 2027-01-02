import fs from 'fs';
import path from 'path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import type { StoredCardRecord } from '../../types';

export interface OgThemeStyle {
  id: string;
  label: string;
  outerBg: string;
  cardBg: string;
  cardBorder: string;
  accentColor: string;
  sealColor: string;
  sealTextColor: string;
  headlineColor: string;
  subtextColor: string;
  pillBg: string;
  pillText: string;
  isDark: boolean;
}

const THEME_PALETTES: Record<string, OgThemeStyle> = {
  'vintage-letterpress': {
    id: 'vintage-letterpress',
    label: 'Letterpress Keepsake',
    outerBg: '#F1E9DA',
    cardBg: '#FCF8F0',
    cardBorder: '#D8C7AD',
    accentColor: '#9B1C2E',
    sealColor: '#8B1A2B',
    sealTextColor: '#FCF8F0',
    headlineColor: '#241813',
    subtextColor: '#6B5548',
    pillBg: '#EFE3D1',
    pillText: '#7D202C',
    isDark: false,
  },
  'midnight-gold': {
    id: 'midnight-gold',
    label: 'Midnight Gold Edition',
    outerBg: '#0C0D12',
    cardBg: '#161821',
    cardBorder: '#B7933E',
    accentColor: '#E3BE62',
    sealColor: '#C9A243',
    sealTextColor: '#121318',
    headlineColor: '#FAF5E8',
    subtextColor: '#C5BCAA',
    pillBg: '#24221B',
    pillText: '#E9CA79',
    isDark: true,
  },
  'botanical-linen': {
    id: 'botanical-linen',
    label: 'Botanical Linen',
    outerBg: '#E6ECE4',
    cardBg: '#FAFBF8',
    cardBorder: '#BFD0BA',
    accentColor: '#3E6449',
    sealColor: '#486F54',
    sealTextColor: '#FAFBF8',
    headlineColor: '#1E2D23',
    subtextColor: '#566B5C',
    pillBg: '#E8F0E5',
    pillText: '#33573E',
    isDark: false,
  },
  'playful-pop': {
    id: 'playful-pop',
    label: 'Editorial Pop',
    outerBg: '#FFF0E5',
    cardBg: '#FFFFFF',
    cardBorder: '#1C1917',
    accentColor: '#E11D48',
    sealColor: '#F59E0B',
    sealTextColor: '#1C1917',
    headlineColor: '#18181B',
    subtextColor: '#52525B',
    pillBg: '#FFE4E8',
    pillText: '#BE123C',
    isDark: false,
  },
  'terracotta-atelier': {
    id: 'terracotta-atelier',
    label: 'Terracotta Atelier',
    outerBg: '#EEDCCF',
    cardBg: '#FBF2EA',
    cardBorder: '#CC7E62',
    accentColor: '#B54B2E',
    sealColor: '#D4A359',
    sealTextColor: '#2B1B15',
    headlineColor: '#2B1B15',
    subtextColor: '#69463A',
    pillBg: '#F3E1D3',
    pillText: '#9A3B22',
    isDark: false,
  },
};

const OCCASION_LABELS: Record<string, string> = {
  birthday: 'Birthday Card',
  wedding: 'Wedding Keepsake',
  anniversary: 'Anniversary Note',
  'thank-you': 'Thank You Card',
  thankyou: 'Thank You Card',
  congratulations: 'Congratulations',
  graduation: 'Graduation Keepsake',
  christmas: 'Holiday Greeting',
  'holidays-christmas': 'Holiday Greeting',
  holidays: 'Seasonal Greeting',
  'new-year': 'New Year 2027',
  newyear: 'New Year 2027',
  'get-well': 'Thinking of You',
  getwell: 'Thinking of You',
  'good-luck': 'Good Luck Wish',
  goodluck: 'Good Luck Wish',
  sympathy: 'With Warm Sympathy',
  'family-days': 'Family Keepsake',
};

export function resolveOgTheme(
  themeId?: string,
  occasion?: string,
  cardType?: string
): OgThemeStyle {
  const key = (themeId || '').toLowerCase();
  const occ = (occasion || '').toLowerCase();
  const type = (cardType || '').toLowerCase();

  if (
    occ === 'new-year' ||
    occ === 'newyear' ||
    key.includes('newyear') ||
    key.includes('2027')
  ) {
    return {
      ...THEME_PALETTES['midnight-gold'],
      outerBg: '#14182B',
      cardBg: '#14182B',
      cardBorder: '#B8975A',
      accentColor: '#B8975A',
      sealColor: '#B8975A',
      sealTextColor: '#14182B',
      headlineColor: '#F2E8D5',
      subtextColor: '#DFD6C3',
      pillBg: '#1E243D',
      pillText: '#E2CB99',
      isDark: true,
    };
  }

  if (type === 'christmas' || occ === 'christmas' || occ === 'holidays-christmas') {
    return {
      ...THEME_PALETTES['vintage-letterpress'],
      outerBg: '#0E241C',
      cardBg: '#163529',
      cardBorder: '#D4AF37',
      accentColor: '#F6DF98',
      sealColor: '#B91C1C',
      sealTextColor: '#FEF2F2',
      headlineColor: '#FAF7EF',
      subtextColor: '#D6D3C9',
      pillBg: '#1F4939',
      pillText: '#FDE68A',
      isDark: true,
    };
  }
  if (key.includes('midnight') || key.includes('gold') || key.includes('foil') || key === 'luxury-foil' || key === 'monogram-foil') {
    return THEME_PALETTES['midnight-gold'];
  }
  if (key.includes('botanical') || key.includes('fern') || key.includes('olive') || key.includes('clover') || key.includes('chamomile') || key.includes('matcha') || key.includes('pistachio')) {
    return THEME_PALETTES['botanical-linen'];
  }
  if (key.includes('pop') || key.includes('ticket') || key.includes('swiss') || key.includes('cobalt') || key === 'birthday_energetic' || key === 'good_luck') {
    return THEME_PALETTES['playful-pop'];
  }
  if (key.includes('terracotta') || key.includes('sienna') || key.includes('clay')) {
    return THEME_PALETTES['terracotta-atelier'];
  }
  if (key.includes('vintage') || key.includes('letterpress') || key.includes('postcard') || key.includes('polaroid') || key.includes('heirloom')) {
    return THEME_PALETTES['vintage-letterpress'];
  }
  if (occ === 'wedding' || occ === 'anniversary' || occ === 'sympathy' || occ === 'thank-you' || occ === 'thankyou') {
    return THEME_PALETTES['vintage-letterpress'];
  }
  if (occ === 'get-well' || occ === 'getwell' || occ === 'family-days') {
    return THEME_PALETTES['botanical-linen'];
  }
  if (occ === 'birthday' || occ === 'congratulations' || occ === 'good-luck' || occ === 'goodluck') {
    return THEME_PALETTES['playful-pop'];
  }

  return THEME_PALETTES['vintage-letterpress'];
}

type FontBufferCache = {
  serifBold: Buffer;
  serifItalic: Buffer;
  sansRegular: Buffer;
  sansBold: Buffer;
};

let cachedFonts: FontBufferCache | null = null;

function resolveAssetPath(relCandidates: string[]): string {
  const cwd = process.cwd();
  for (const rel of relCandidates) {
    const full = path.join(cwd, rel);
    if (fs.existsSync(full)) return full;
  }
  throw new Error(`OG font asset missing. Checked: ${relCandidates.join(', ')}`);
}

function loadFonts(): FontBufferCache {
  if (cachedFonts) return cachedFonts;

  const serifBold = fs.readFileSync(
    resolveAssetPath([
      'api/_fonts/cormorant-700.woff',
      'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-700-normal.woff',
    ])
  );
  const serifItalic = fs.readFileSync(
    resolveAssetPath([
      'api/_fonts/cormorant-400-italic.woff',
      'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-italic.woff',
    ])
  );
  const sansRegular = fs.readFileSync(
    resolveAssetPath([
      'api/_fonts/jakarta-400.woff',
      'node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-400-normal.woff',
    ])
  );
  const sansBold = fs.readFileSync(
    resolveAssetPath([
      'api/_fonts/jakarta-700.woff',
      'node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff',
    ])
  );

  cachedFonts = { serifBold, serifItalic, sansRegular, sansBold };
  return cachedFonts;
}

export interface OgRenderInput {
  recipientName?: string;
  senderName?: string;
  occasion?: string;
  themeId?: string;
  cardType?: string;
  message?: string;
  brand?: string;
}

export function ogInputFromCard(card?: StoredCardRecord | null): OgRenderInput {
  if (!card) return {};
  return {
    recipientName: card.recipientName,
    senderName: card.senderName,
    occasion: card.occasion,
    themeId: card.themeId,
    cardType: card.cardType,
    message: card.message,
  };
}

type OgPhotoCache = {
  ivory?: string;
  charcoal?: string;
  bellevue?: string;
};

let cachedPhotos: OgPhotoCache = {};

function loadPhotoDataUrl(kind: 'ivory' | 'charcoal' | 'bellevue'): string | null {
  if (cachedPhotos[kind]) return cachedPhotos[kind]!;
  const file =
    kind === 'bellevue'
      ? 'bellevue-og.jpg'
      : kind === 'charcoal'
        ? 'og-flatlay-charcoal.jpg'
        : 'og-flatlay-ivory.jpg';
  const candidates = [
    path.join(process.cwd(), 'api/_assets', file),
    path.join(process.cwd(), 'public/assets/envelope', file),
  ];
  for (const full of candidates) {
    if (fs.existsSync(full)) {
      const buf = fs.readFileSync(full);
      const url = `data:image/jpeg;base64,${buf.toString('base64')}`;
      cachedPhotos[kind] = url;
      return url;
    }
  }
  return null;
}

function buildOrganicWaxSealSvg(
  waxMain: string,
  waxDark: string,
  rimColor: string,
  highlightColor: string,
  size: number
): string {
  // Hand-poured matte/satin wax silhouette with warm tonal highlight (no cool grey sRGB mud)
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="${size}" height="${size}">
      <defs>
        <radialGradient id="wg" cx="38%" cy="30%" r="70%">
          <stop offset="0%" stop-color="${highlightColor}" stop-opacity="0.95" />
          <stop offset="46%" stop-color="${waxMain}" stop-opacity="1" />
          <stop offset="100%" stop-color="${waxDark}" stop-opacity="1" />
        </radialGradient>
        <radialGradient id="wi" cx="50%" cy="56%" r="52%">
          <stop offset="0%" stop-color="${waxMain}" stop-opacity="0.18" />
          <stop offset="78%" stop-color="${waxDark}" stop-opacity="0.42" />
          <stop offset="100%" stop-color="${waxDark}" stop-opacity="0.58" />
        </radialGradient>
        <filter id="ws" x="-28%" y="-28%" width="160%" height="160%">
          <feDropShadow dx="5" dy="8" stdDeviation="6.5" flood-color="#1a110a" flood-opacity="0.38" />
        </filter>
      </defs>
      <path
        filter="url(#ws)"
        d="M59 8 C75 7 90 12 100 24 C110 36 114 52 111 67 C108 82 100 96 86 105 C72 114 54 114 39 109 C24 104 13 92 9 76 C5 60 8 42 18 28 C28 14 43 9 59 8 Z"
        fill="url(#wg)"
      />
      <circle cx="60" cy="60" r="39" fill="url(#wi)" stroke="${waxDark}" stroke-width="2" opacity="0.72" />
      <circle cx="60" cy="60" r="35.5" fill="none" stroke="${rimColor}" stroke-width="1.1" opacity="0.52" />
    </svg>
  `.trim();
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

export async function renderOgImagePng(input: OgRenderInput): Promise<Buffer> {
  const fonts = loadFonts();
  const theme = resolveOgTheme(input.themeId, input.occasion, input.cardType);

  const recipientRaw = (input.recipientName || '').trim();
  const senderRaw = (input.senderName || '').trim();
  const nonLatinScriptRe = /[\u0D80-\u0DFF\u0B80-\u0BFF]/;
  const recipient = nonLatinScriptRe.test(recipientRaw) ? '' : recipientRaw;
  const sender = nonLatinScriptRe.test(senderRaw) ? '' : senderRaw;
  const occasionKey = (input.occasion || 'birthday').toLowerCase();
  const occasionLabel = OCCASION_LABELS[occasionKey] || theme.label;
  const sealInitial = (sender[0] || recipient[0] || 'PW').toUpperCase();

  const mainTitle = recipient
    ? `For ${recipient}`
    : nonLatinScriptRe.test(recipientRaw) || nonLatinScriptRe.test(senderRaw)
      ? occasionLabel
      : 'A note just for you';

  const subLine = sender
    ? `With warm wishes from ${sender}`
    : 'Tap to break the wax seal';

  const isBellevue =
    (input.brand || '').toLowerCase() === 'bellevue' ||
    (input.themeId || '').toLowerCase().startsWith('bellevue_') ||
    (input.occasion || '').toLowerCase().startsWith('bellevue-');

  if (isBellevue) {
    const blvPhoto = loadPhotoDataUrl('bellevue');
    const blvOcc = (input.occasion || '').replace(/^bellevue-/i, '').toLowerCase();
    const blvLabelMap: Record<string, string> = {
      birthday: 'Birthday Wishes',
      honeymoon: 'Honeymoon Retreat',
      anniversary: 'Anniversary Wishes',
      welcome: 'Welcome to Ambewela',
      'thank-you': 'Warm Gratitude',
      family: 'Special Celebration',
    };
    const blvOccLabel = blvLabelMap[blvOcc] || 'A Private Note';
    const blvTree: any = {
      type: 'div',
      props: {
        style: {
          position: 'relative',
          width: '1200px',
          height: '630px',
          display: 'flex',
          backgroundColor: '#0F1412',
          fontFamily: 'Plus Jakarta Sans',
          overflow: 'hidden',
        },
        children: [
          ...(blvPhoto
            ? [
                {
                  type: 'img',
                  props: {
                    src: blvPhoto,
                    width: 1200,
                    height: 630,
                    style: {
                      position: 'absolute',
                      top: '0px',
                      left: '0px',
                      width: '1200px',
                      height: '630px',
                      objectFit: 'cover',
                    },
                  },
                },
              ]
            : []),
          {
            type: 'div',
            props: {
              style: {
                position: 'absolute',
                inset: '0px',
                background: 'linear-gradient(180deg, rgba(10,15,13,0.68) 0%, rgba(10,15,13,0.48) 50%, rgba(10,15,13,0.82) 100%)',
                display: 'flex',
              },
            },
          },
          {
            type: 'div',
            props: {
              style: {
                position: 'absolute',
                top: '28px',
                left: '28px',
                right: '28px',
                bottom: '28px',
                border: '1px solid rgba(200,155,60,0.55)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '48px',
              },
              children: [
                {
                  type: 'div',
                  props: {
                    style: {
                      fontSize: '15px',
                      letterSpacing: '5px',
                      textTransform: 'uppercase',
                      color: '#DFBA62',
                      marginBottom: '12px',
                    },
                    children: 'BELLEVUE CHALETS BY PUSHELLA',
                  },
                },
                {
                  type: 'div',
                  props: {
                    style: {
                      width: '90px',
                      height: '1px',
                      backgroundColor: '#C89B3C',
                      marginBottom: '28px',
                    },
                  },
                },
                {
                  type: 'div',
                  props: {
                    style: {
                      fontFamily: 'Cormorant Garamond',
                      fontStyle: 'italic',
                      fontSize: '28px',
                      color: '#EFE5CE',
                      marginBottom: '10px',
                    },
                    children: blvOccLabel,
                  },
                },
                {
                  type: 'div',
                  props: {
                    style: {
                      fontFamily: 'Cormorant Garamond',
                      fontWeight: 700,
                      fontSize: mainTitle.length > 26 ? '54px' : '68px',
                      color: '#FFFFFF',
                      textAlign: 'center',
                      lineHeight: 1.08,
                      textShadow: '0 2px 18px rgba(0,0,0,0.55)',
                    },
                    children: recipient ? `For ${recipient}` : 'A Private Note for You',
                  },
                },
                {
                  type: 'div',
                  props: {
                    style: {
                      fontSize: '16px',
                      letterSpacing: '2px',
                      color: '#D5CBB8',
                      marginTop: '24px',
                      textTransform: 'uppercase',
                    },
                    children: 'Ambewela · Sri Lanka',
                  },
                },
              ],
            },
          },
        ],
      },
    };
    const satoriFnBlv: typeof satori =
      typeof satori === 'function'
        ? satori
        : typeof (satori as any)?.default === 'function'
          ? (satori as any).default
          : (satori as any)?.default?.default;
    const svgBlv = await satoriFnBlv(blvTree, {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Cormorant Garamond', data: fonts.serifBold, weight: 700, style: 'normal' },
        { name: 'Cormorant Garamond', data: fonts.serifItalic, weight: 400, style: 'italic' },
        { name: 'Plus Jakarta Sans', data: fonts.sansRegular, weight: 400, style: 'normal' },
        { name: 'Plus Jakarta Sans', data: fonts.sansBold, weight: 700, style: 'normal' },
      ],
    });
    const resvgBlv = new Resvg(svgBlv, { fitTo: { mode: 'width', value: 1200 } });
    return sharp(resvgBlv.render().asPng()).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  }

  const isDarkPhoto = theme.isDark;
  const photoUrl = loadPhotoDataUrl(isDarkPhoto ? 'charcoal' : 'ivory');

  // Measured exact envelope geometry on 1200x630 photos
  const tree: any = isDarkPhoto
    ? (() => {
      const titleFontSize =
        mainTitle.length > 34 ? 44 : mainTitle.length > 26 ? 52 : mainTitle.length > 18 ? 60 : 68;
      const sealSize = 96;
      const sealSvgUrl = buildOrganicWaxSealSvg(
        theme.sealColor,
        '#5C4415',
        '#F6DF98',
        '#DEC06D',
        sealSize
      );
      return {
        type: 'div',
        props: {
          style: {
            position: 'relative',
            width: '1200px',
            height: '630px',
            display: 'flex',
            backgroundColor: '#191817',
            fontFamily: 'Plus Jakarta Sans',
            overflow: 'hidden',
          },
          children: [
            ...(photoUrl
              ? [
                {
                  type: 'img',
                  props: {
                    src: photoUrl,
                    width: 1200,
                    height: 630,
                    style: {
                      position: 'absolute',
                      top: '0px',
                      left: '0px',
                      width: '1200px',
                      height: '630px',
                      objectFit: 'cover',
                    },
                  },
                },
              ]
              : []),
            // Subtle dark vignette for effortless champagne ink legibility
            {
              type: 'div',
              props: {
                style: {
                  position: 'absolute',
                  top: '0px',
                  left: '0px',
                  width: '1200px',
                  height: '630px',
                  background:
                    'radial-gradient(ellipse at 50% 45%, rgba(16,14,12,0.18) 0%, rgba(12,11,10,0.48) 100%)',
                  display: 'flex',
                },
              },
            },
            // Upper occasion whisper centered on charcoal flap
            {
              type: 'div',
              props: {
                style: {
                  position: 'absolute',
                  top: '76px',
                  left: '0px',
                  width: '1200px',
                  display: 'flex',
                  justifyContent: 'center',
                  fontFamily: 'Cormorant Garamond',
                  fontStyle: 'italic',
                  fontSize: '26px',
                  letterSpacing: '2.5px',
                  color: '#DFC78B',
                },
                children: occasionLabel,
              },
            },
            // Main recipient calligraphy centered cleanly above the charcoal deckle edge
            {
              type: 'div',
              props: {
                style: {
                  position: 'absolute',
                  top: '132px',
                  left: '120px',
                  width: '960px',
                  display: 'flex',
                  justifyContent: 'center',
                  textAlign: 'center',
                  fontFamily: 'Cormorant Garamond',
                  fontWeight: 700,
                  fontSize: `${titleFontSize}px`,
                  lineHeight: 1.08,
                  color: '#FAF4E8',
                  textShadow: '0 2px 18px rgba(0,0,0,0.45)',
                },
                children: mainTitle,
              },
            },
            // Organic hand-poured gold wax seal directly on the photographed flap apex (x=600, y=354)
            {
              type: 'div',
              props: {
                style: {
                  position: 'absolute',
                  top: `${354 - sealSize / 2}px`,
                  left: `${600 - sealSize / 2}px`,
                  width: `${sealSize}px`,
                  height: `${sealSize}px`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                },
                children: [
                  {
                    type: 'img',
                    props: {
                      src: sealSvgUrl,
                      width: sealSize,
                      height: sealSize,
                      style: {
                        position: 'absolute',
                        top: '0px',
                        left: '0px',
                        width: `${sealSize}px`,
                        height: `${sealSize}px`,
                      },
                    },
                  },
                  {
                    type: 'div',
                    props: {
                      style: {
                        position: 'relative',
                        display: 'flex',
                        fontFamily: 'Cormorant Garamond',
                        fontWeight: 700,
                        fontSize: sealInitial.length > 1 ? '30px' : '40px',
                        color: theme.sealTextColor,
                      },
                      children: sealInitial,
                    },
                  },
                ],
              },
            },
            // Sender whisper centered gracefully beneath the seal
            {
              type: 'div',
              props: {
                style: {
                  position: 'absolute',
                  top: '434px',
                  left: '140px',
                  width: '920px',
                  display: 'flex',
                  justifyContent: 'center',
                  textAlign: 'center',
                  fontFamily: 'Cormorant Garamond',
                  fontStyle: 'italic',
                  fontSize: '28px',
                  color: '#E6DCC8',
                  textShadow: '0 1px 12px rgba(0,0,0,0.5)',
                },
                children: subLine,
              },
            },
            // Quiet domain mark
            {
              type: 'div',
              props: {
                style: {
                  position: 'absolute',
                  top: '554px',
                  left: '0px',
                  width: '1200px',
                  display: 'flex',
                  justifyContent: 'center',
                  fontSize: '13px',
                  letterSpacing: '3.5px',
                  textTransform: 'uppercase',
                  color: '#C7B898',
                },
                children: 'preciouswishes.com',
              },
            },
          ],
        },
      };
    })()
    : (() => {
      // Real overhead Kinfolk/Pinterest flat-lay on raw linen tablecloth (envelope body x=321..882, center x=600)
      const titleFontSize =
        mainTitle.length > 34 ? 32 : mainTitle.length > 26 ? 38 : mainTitle.length > 18 ? 44 : 50;
      const waxMain =
        theme.id === 'botanical-linen'
          ? '#4A6E54'
          : theme.id === 'terracotta-atelier'
            ? '#B65235'
            : '#8E1B2B';
      const waxDark =
        theme.id === 'botanical-linen'
          ? '#2E4735'
          : theme.id === 'terracotta-atelier'
            ? '#7C321D'
            : '#5C0E18';
      const waxRim =
        theme.id === 'botanical-linen'
          ? '#D2DFCC'
          : theme.id === 'terracotta-atelier'
            ? '#F3D2AE'
            : '#DFBE7E';
      const waxHighlight =
        theme.id === 'botanical-linen'
          ? '#64896D'
          : theme.id === 'terracotta-atelier'
            ? '#CF6F51'
            : '#A83242';
      const sealSize = 72;
      const sealSvgUrl = buildOrganicWaxSealSvg(waxMain, waxDark, waxRim, waxHighlight, sealSize);

      return {
        type: 'div',
        props: {
          style: {
            position: 'relative',
            width: '1200px',
            height: '630px',
            display: 'flex',
            backgroundColor: '#E5DDD0',
            fontFamily: 'Plus Jakarta Sans',
            overflow: 'hidden',
          },
          children: [
            ...(photoUrl
              ? [
                {
                  type: 'img',
                  props: {
                    src: photoUrl,
                    width: 1200,
                    height: 630,
                    style: {
                      position: 'absolute',
                      top: '0px',
                      left: '0px',
                      width: '1200px',
                      height: '630px',
                      objectFit: 'cover',
                    },
                  },
                },
              ]
              : []),
            // Subtle italic occasion mark printed inside the bright upper cotton flap
            {
              type: 'div',
              props: {
                style: {
                  position: 'absolute',
                  top: '188px',
                  left: '360px',
                  width: '480px',
                  display: 'flex',
                  justifyContent: 'center',
                  fontFamily: 'Cormorant Garamond',
                  fontStyle: 'italic',
                  fontSize: '21px',
                  letterSpacing: '1.8px',
                  color: '#6B584A',
                },
                children: occasionLabel,
              },
            },
            // Hand-poured organic wax seal placed right on the tip of the photographed deckle flap (x=598, y=296)
            {
              type: 'div',
              props: {
                style: {
                  position: 'absolute',
                  top: `${296 - sealSize / 2}px`,
                  left: `${598 - sealSize / 2}px`,
                  width: `${sealSize}px`,
                  height: `${sealSize}px`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                },
                children: [
                  {
                    type: 'img',
                    props: {
                      src: sealSvgUrl,
                      width: sealSize,
                      height: sealSize,
                      style: {
                        position: 'absolute',
                        top: '0px',
                        left: '0px',
                        width: `${sealSize}px`,
                        height: `${sealSize}px`,
                      },
                    },
                  },
                  {
                    type: 'div',
                    props: {
                      style: {
                        position: 'relative',
                        display: 'flex',
                        fontFamily: 'Cormorant Garamond',
                        fontWeight: 700,
                        fontSize: sealInitial.length > 1 ? '22px' : '29px',
                        color: '#FCF7EE',
                      },
                      children: sealInitial,
                    },
                  },
                ],
              },
            },
            // Letterpress recipient calligraphy centered cleanly on the lower cotton envelope body
            {
              type: 'div',
              props: {
                style: {
                  position: 'absolute',
                  top: '356px',
                  left: '340px',
                  width: '520px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                },
                children: [
                  {
                    type: 'div',
                    props: {
                      style: {
                        fontFamily: 'Cormorant Garamond',
                        fontWeight: 700,
                        fontSize: `${titleFontSize}px`,
                        lineHeight: 1.06,
                        color: '#251B14',
                        display: 'flex',
                        textAlign: 'center',
                      },
                      children: mainTitle,
                    },
                  },
                  {
                    type: 'div',
                    props: {
                      style: {
                        fontFamily: 'Cormorant Garamond',
                        fontStyle: 'italic',
                        fontSize: '21px',
                        color: '#5C4A3C',
                        display: 'flex',
                        textAlign: 'center',
                      },
                      children: subLine,
                    },
                  },
                ],
              },
            },
            // Ultra-quiet domain signature resting on the raw linen table right below the envelope
            {
              type: 'div',
              props: {
                style: {
                  position: 'absolute',
                  top: '544px',
                  left: '320px',
                  width: '560px',
                  display: 'flex',
                  justifyContent: 'center',
                  fontSize: '13px',
                  letterSpacing: '3.2px',
                  textTransform: 'uppercase',
                  color: '#4F4236',
                },
                children: 'preciouswishes.com',
              },
            },
          ],
        },
      };
    })();

  const satoriFn: typeof satori =
    typeof satori === 'function'
      ? satori
      : typeof (satori as any)?.default === 'function'
        ? (satori as any).default
        : (satori as any)?.default?.default;

  const svg = await satoriFn(tree, {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Cormorant Garamond', data: fonts.serifBold, weight: 700, style: 'normal' },
      { name: 'Cormorant Garamond', data: fonts.serifItalic, weight: 400, style: 'italic' },
      { name: 'Plus Jakarta Sans', data: fonts.sansRegular, weight: 400, style: 'normal' },
      { name: 'Plus Jakarta Sans', data: fonts.sansBold, weight: 700, style: 'normal' },
    ],
  });

  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: 1200 },
  });
  const pngBuffer = resvg.render().asPng();
  return sharp(pngBuffer)
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
}
