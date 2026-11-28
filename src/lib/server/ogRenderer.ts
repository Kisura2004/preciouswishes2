import fs from 'fs';
import path from 'path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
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
  halloween: 'Halloween Greeting',
  deepawali: 'Deepawali Blessing',
  christmas: 'Holiday Greeting',
  'holidays-christmas': 'Holiday Greeting',
  'get-well': 'Thinking of You',
  getwell: 'Thinking of You',
  'good-luck': 'Good Luck Wish',
  goodluck: 'Good Luck Wish',
  sympathy: 'With Warm Sympathy',
  festivals: 'Festival Greeting',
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

  if (type === 'halloween' || occ === 'halloween') {
    return {
      ...THEME_PALETTES['midnight-gold'],
      outerBg: '#160B1E',
      cardBg: '#22112D',
      cardBorder: '#EA580C',
      accentColor: '#FB923C',
      sealColor: '#EA580C',
      sealTextColor: '#FFF7ED',
      pillBg: '#361942',
      pillText: '#FDBA74',
    };
  }
  if (type === 'deepawali' || occ === 'deepawali') {
    return {
      ...THEME_PALETTES['midnight-gold'],
      outerBg: '#1A0A04',
      cardBg: '#2A1106',
      cardBorder: '#F59E0B',
      accentColor: '#FBBF24',
      sealColor: '#D97706',
      sealTextColor: '#FFFBEB',
      pillBg: '#3D1908',
      pillText: '#FDE68A',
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

export async function renderOgImagePng(input: OgRenderInput): Promise<Buffer> {
  const fonts = loadFonts();
  const theme = resolveOgTheme(input.themeId, input.occasion, input.cardType);

  const recipient = (input.recipientName || '').trim();
  const sender = (input.senderName || '').trim();
  const occasionKey = (input.occasion || 'birthday').toLowerCase();
  const occasionLabel = OCCASION_LABELS[occasionKey] || theme.label;

  const mainTitle = recipient
    ? `A special card for ${recipient}`
    : 'A special card just for you';

  const titleFontSize =
    mainTitle.length > 44 ? 42 : mainTitle.length > 32 ? 50 : mainTitle.length > 24 ? 56 : 62;

  const subLine = sender
    ? `Sent with love from ${sender}`
    : 'Tap to break the wax seal & read your message';

  const tree: any = {
    type: 'div',
    props: {
      style: {
        width: '1200px',
        height: '630px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.outerBg,
        fontFamily: 'Plus Jakarta Sans',
      },
      children: [
        // Outer Stationery Frame (exact explicit pixel dimensions so nothing clips)
        {
          type: 'div',
          props: {
            style: {
              width: '1116px',
              height: '546px',
              backgroundColor: theme.cardBg,
              border: `3px solid ${theme.cardBorder}`,
              borderRadius: '28px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '40px 52px',
              boxSizing: 'border-box',
              boxShadow: theme.isDark
                ? '0 24px 60px rgba(0, 0, 0, 0.5)'
                : '0 24px 60px rgba(40, 28, 20, 0.12)',
            },
            children: [
              // Top bar: Occasion pill + Decorative Wax Seal
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '1008px',
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          alignItems: 'center',
                          backgroundColor: theme.pillBg,
                          color: theme.pillText,
                          padding: '10px 22px',
                          borderRadius: '999px',
                          fontSize: '18px',
                          fontWeight: 700,
                          letterSpacing: '2px',
                          textTransform: 'uppercase',
                        },
                        children: occasionLabel,
                      },
                    },
                    // Wax Seal Emblem
                    {
                      type: 'div',
                      props: {
                        style: {
                          width: '72px',
                          height: '72px',
                          borderRadius: '999px',
                          backgroundColor: theme.sealColor,
                          border: `3px solid ${theme.accentColor}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: theme.sealTextColor,
                          fontFamily: 'Cormorant Garamond',
                          fontWeight: 700,
                          fontSize: '28px',
                          boxShadow: '0 8px 20px rgba(0,0,0,0.18)',
                        },
                        children: 'PW',
                      },
                    },
                  ],
                },
              },

              // Center Hero Copy
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    gap: '16px',
                    width: '1008px',
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          width: '72px',
                          height: '4px',
                          backgroundColor: theme.accentColor,
                          borderRadius: '4px',
                          display: 'flex',
                        },
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: {
                          fontFamily: 'Cormorant Garamond',
                          fontSize: `${titleFontSize}px`,
                          fontWeight: 700,
                          lineHeight: 1.12,
                          color: theme.headlineColor,
                          display: 'flex',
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
                          fontSize: '30px',
                          fontWeight: 400,
                          color: theme.subtextColor,
                          display: 'flex',
                        },
                        children: subLine,
                      },
                    },
                  ],
                },
              },

              // Bottom Signature Bar
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderTop: `1px solid ${theme.cardBorder}`,
                    paddingTop: '20px',
                    width: '1008px',
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          alignItems: 'center',
                        },
                        children: [
                          {
                            type: 'div',
                            props: {
                              style: {
                                width: '12px',
                                height: '12px',
                                borderRadius: '999px',
                                backgroundColor: theme.accentColor,
                                display: 'flex',
                                marginRight: '14px',
                              },
                            },
                          },
                          {
                            type: 'div',
                            props: {
                              style: {
                                fontFamily: 'Cormorant Garamond',
                                fontWeight: 700,
                                fontSize: '26px',
                                color: theme.headlineColor,
                                display: 'flex',
                              },
                              children: 'PreciousWishes',
                            },
                          },
                          {
                            type: 'div',
                            props: {
                              style: {
                                fontSize: '18px',
                                color: theme.subtextColor,
                                display: 'flex',
                                marginLeft: '14px',
                              },
                              children: '• Interactive 3D Keepsake Card',
                            },
                          },
                        ],
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          alignItems: 'center',
                          backgroundColor: theme.accentColor,
                          color: theme.sealTextColor,
                          padding: '10px 26px',
                          borderRadius: '999px',
                          fontSize: '18px',
                          fontWeight: 700,
                        },
                        children: 'Tap to Open',
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
      ],
    },
  };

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
  return resvg.render().asPng();
}
