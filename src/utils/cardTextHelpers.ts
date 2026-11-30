import React from 'react';
import { CardElement } from '../types';

/**
 * Converts standard unicode emojis into Twemoji vector SVG URLs hosted on jsDelivr CDN,
 * stripping the U+FE0F variation selector to guarantee image resolution.
 */
export function getEmojiSvgUrl(emojiStr: string): string {
  if (!emojiStr) return '';

  const codePointsList: string[] = [];

  for (let i = 0; i < emojiStr.length; i++) {
    const cp = emojiStr.codePointAt(i);
    if (cp === undefined) continue;

    if (cp > 0xffff) {
      i++;
    }

    if (cp === 0xfe0f) {
      continue;
    }

    codePointsList.push(cp.toString(16).toLowerCase());
  }

  const codepointHex = codePointsList.join('-');
  return `https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/${codepointHex}.svg`;
}

/**
 * Builds CSS style properties for a text element including font size, color, alignment,
 * gradient text, drop shadow, border outline, and glow effects.
 */
export function buildTextStyle(el: CardElement): React.CSSProperties {
  const isGradient = !!el.textGradient && el.textGradient !== 'none';
  const colorStr = (el.color || '#ffffff').toLowerCase().trim();

  const isDarkColor =
    colorStr.startsWith('#1') ||
    colorStr.startsWith('#2') ||
    colorStr.startsWith('#3') ||
    colorStr.startsWith('#4') ||
    colorStr.startsWith('#5') ||
    colorStr.startsWith('#78') ||
    colorStr.startsWith('#92') ||
    colorStr.startsWith('#b4') ||
    colorStr.startsWith('#06') ||
    colorStr.startsWith('#0f') ||
    colorStr === '#000000' ||
    colorStr === 'black';

  const shadowParts: string[] = [];

  if (el.textShadowColor && (el.textShadowBlur || el.textShadowOffsetX || el.textShadowOffsetY)) {
    shadowParts.push(
      `${el.textShadowOffsetX ?? 2}px ${el.textShadowOffsetY ?? 2}px ${el.textShadowBlur ?? 8}px ${el.textShadowColor}`
    );
    shadowParts.push(
      '0 0 ' + Math.max(12, (el.textShadowBlur || 8) * 1.5) + 'px ' + el.textShadowColor
    );
  } else if (
    !isDarkColor &&
    (colorStr === '#ffffff' ||
      colorStr === '#fff' ||
      colorStr === 'white' ||
      colorStr === '#fafafa' ||
      colorStr === '#f8fafc')
  ) {
    shadowParts.push('0 1px 3px rgba(0, 0, 0, 0.6)');
  }

  if (el.textGlowColor && el.textGlowRadius) {
    shadowParts.push('0 0 ' + el.textGlowRadius + 'px ' + el.textGlowColor);
    shadowParts.push('0 0 ' + Math.round(el.textGlowRadius * 1.5) + 'px ' + el.textGlowColor);
  }

  const textShadowCss = shadowParts.length > 0 ? shadowParts.join(', ') : undefined;

  const webkitTextStroke =
    el.textBorderWidth && el.textBorderWidth > 0 && el.textBorderColor
      ? el.textBorderWidth + 'px ' + el.textBorderColor
      : undefined;

  return {
    fontSize: (el.fontSize || 16) + 'px',
    color: isGradient ? 'transparent' : el.color || '#1c1917',
    textAlign: el.align || 'center',
    background: isGradient ? el.textGradient : undefined,
    WebkitBackgroundClip: isGradient ? 'text' : undefined,
    WebkitTextFillColor: isGradient ? 'transparent' : undefined,
    textShadow: textShadowCss,
    WebkitTextStroke: webkitTextStroke,
  };
}

/**
 * Resolves layout-aware width and maxWidth for text elements so short badges
 * hug their content and longer messages wrap evenly across aspect ratios.
 */
export function getTextElementWidths(
  el: CardElement,
  aspectRatio: 'portrait' | 'landscape' | 'square' = 'portrait',
  isSimulation = false
): { width: string; maxWidth: string } {
  if (el.width && el.width > 0) {
    return {
      width: `${el.width}px`,
      maxWidth: '94%',
    };
  }

  const isShort = (el.text || '').length <= 32;
  const isSplit = el.x !== undefined && (el.x > 62 || el.x < 38);

  if (isShort) {
    return {
      width: 'max-content',
      maxWidth: isSplit ? (isSimulation ? '45%' : '48%') : '92%',
    };
  }

  if (isSplit) {
    return {
      width: 'auto',
      maxWidth: isSimulation ? '160px' : '220px',
    };
  }

  if (aspectRatio === 'landscape') {
    return {
      width: 'auto',
      maxWidth: isSimulation ? '320px' : '520px',
    };
  }

  if (aspectRatio === 'square') {
    return {
      width: 'auto',
      maxWidth: isSimulation ? '260px' : '440px',
    };
  }

  return {
    width: 'auto',
    maxWidth: isSimulation ? '220px' : '360px',
  };
}
