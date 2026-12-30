import React, { useEffect, useRef, useState } from 'react';
import { WeddingCoverMode, WeddingDesignTheme } from '../../lib/weddingTypes';

export type StationeryOrnamentKind =
  | 'kandyan'
  | 'traditional'
  | 'western'
  | 'military'
  | 'letterpress';

export interface WeddingStationeryThemeSpec {
  id: WeddingDesignTheme;
  label: string;
  editionRoman: string;
  ornament: StationeryOrnamentKind;
  isDark: boolean;
  // Opening Gate Palette
  gateBg: string;
  gateBgHex: string;
  gatePatternStroke: string;
  gatePatternFill: string;
  gateSeamColor: string;
  gateCardBg: string;
  gateCardBorder: string;
  gateCardInnerBorder: string;
  gateText: string;
  gateMutedText: string;
  gateAccentText: string;
  gateButton: string;
  // Invitation Sheet Palette
  pageBg: string;
  paperBg: string;
  paperBorder: string;
  paperInnerRule: string;
  headingText: string;
  bodyText: string;
  mutedText: string;
  accentText: string;
  accentBgSoft: string;
  primaryBtn: string;
  secondaryBtn: string;
  pillClass: string;
  inputClass: string;
  timelineDot: string;
  timelineLine: string;
  crestBg: string;
  crestBorder: string;
  crestText: string;
  stripeAccent?: string;
}

const PATTERN_SVG_BUILDERS: Record<StationeryOrnamentKind, (stroke: string, fill: string) => string> = {
  // Kandyan Rata: Liyawela Scrolls, Palapethi Lotus Borders & Sandakada Pahana Lattice
  kandyan: (stroke, fill) => {
    const s = encodeURIComponent(stroke);
    const f = encodeURIComponent(fill);
    return `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='${s}' stroke-width='0.85'%3E%3Ccircle cx='60' cy='60' r='44' stroke-opacity='0.48' stroke-dasharray='2.5 3.5'/%3E%3Ccircle cx='60' cy='60' r='34' stroke-opacity='0.6'/%3E%3Ccircle cx='60' cy='60' r='20' stroke-opacity='0.45'/%3E%3C!-- 8-Petal Palapethi & Nelum Rata --%3E%3Cpath d='M60 18C65 30 65 38 60 46C55 38 55 30 60 18Z' fill='${f}'/%3E%3Cpath d='M60 102C65 90 65 82 60 74C55 82 55 90 60 102Z' fill='${f}'/%3E%3Cpath d='M18 60C30 55 38 55 46 60C38 65 30 65 18 60Z' fill='${f}'/%3E%3Cpath d='M102 60C90 55 82 55 74 60C82 65 90 65 102 60Z' fill='${f}'/%3E%3Cpath d='M30 30C40 34 46 40 50 50C40 46 34 40 30 30Z' fill='${f}'/%3E%3Cpath d='M90 30C80 34 74 40 70 50C80 46 86 40 90 30Z' fill='${f}'/%3E%3Cpath d='M30 90C40 86 46 80 50 70C40 74 34 80 30 90Z' fill='${f}'/%3E%3Cpath d='M90 90C80 86 74 80 70 70C80 74 86 80 90 90Z' fill='${f}'/%3E%3C!-- Corner Liyawela & Moonstone Quarters --%3E%3Cpath d='M0 24A24 24 0 0 0 24 0M96 0A24 24 0 0 0 120 24M0 96A24 24 0 0 1 24 120M120 96A24 24 0 0 0 96 120' stroke-opacity='0.62'/%3E%3Cpath d='M0 14A14 14 0 0 0 14 0M106 0A14 14 0 0 0 120 14M0 106A14 14 0 0 1 14 120M120 106A14 14 0 0 0 106 120' stroke-opacity='0.38'/%3E%3Ccircle cx='60' cy='60' r='3.5' fill='${s}' fill-opacity='0.55'/%3E%3C/g%3E%3C/svg%3E")`;
  },
  // Traditional Sri Lankan Brass Pahana, Kolam Mandala & Liyawela Rata Trellis
  traditional: (stroke, fill) => {
    const s = encodeURIComponent(stroke);
    const f = encodeURIComponent(fill);
    return `url("data:image/svg+xml,%3Csvg width='116' height='116' viewBox='0 0 116 116' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='${s}' stroke-width='0.85'%3E%3Ccircle cx='58' cy='58' r='40' stroke-opacity='0.58'/%3E%3Ccircle cx='58' cy='58' r='32' stroke-opacity='0.38' stroke-dasharray='2 3'/%3E%3Ccircle cx='58' cy='58' r='22' stroke-opacity='0.45'/%3E%3C!-- Brass Oil Lamp & Flame Core --%3E%3Cpath d='M58 29C60.5 34 60.5 38 58 41C55.5 38 55.5 34 58 29Z' fill='${f}'/%3E%3Cpath d='M48 46C52 48.5 64 48.5 68 46L58 42Z' fill='${f}'/%3E%3Cpath d='M58 47V66M51 66H65M53 70H63'/%3E%3C!-- Interlocking Liyawela Side Scrolls --%3E%3Cpath d='M20 58C28 50 36 50 42 58C36 66 28 66 20 58Z' fill='${f}'/%3E%3Cpath d='M96 58C88 50 80 50 74 58C80 66 88 66 96 58Z' fill='${f}'/%3E%3Cpath d='M0 20C10 20 18 12 20 0M116 20C106 20 98 12 96 0M0 96C10 96 18 104 20 116M116 96C106 96 98 104 96 116' stroke-opacity='0.55'/%3E%3Ccircle cx='58' cy='14' r='2' fill='${s}' fill-opacity='0.5'/%3E%3Ccircle cx='58' cy='102' r='2' fill='${s}' fill-opacity='0.5'/%3E%3C/g%3E%3C/svg%3E")`;
  },
  // Western Chamfered Botanical & French Linen Lattice
  western: (stroke, fill) => {
    const s = encodeURIComponent(stroke);
    const f = encodeURIComponent(fill);
    return `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='${s}' stroke-width='0.8'%3E%3Cpath d='M40 0L80 40L40 80L0 40Z' stroke-opacity='0.55'/%3E%3Cpath d='M40 18C44 26 54 36 62 40C54 44 44 54 40 62C36 54 26 44 18 40C26 36 36 26 40 18Z' fill='${f}' stroke-opacity='0.45'/%3E%3Ccircle cx='40' cy='40' r='2' fill='${s}' fill-opacity='0.45'/%3E%3C/g%3E%3C/svg%3E")`;
  },
  // Military Regimental Chevron & Bullion Guilloche
  military: (stroke, fill) => {
    const s = encodeURIComponent(stroke);
    const f = encodeURIComponent(fill);
    return `url("data:image/svg+xml,%3Csvg width='72' height='72' viewBox='0 0 72 72' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='${s}' stroke-width='0.85'%3E%3Cpath d='M0 36L36 0L72 36L36 72Z' stroke-opacity='0.55'/%3E%3Cpath d='M12 36L36 12L60 36L36 60Z' fill='${f}' stroke-opacity='0.4'/%3E%3Cpath d='M0 18L18 0M54 0L72 18M0 54L18 72M54 72L72 54' stroke-opacity='0.5'/%3E%3Ccircle cx='36' cy='36' r='3.2'/%3E%3C/g%3E%3C/svg%3E")`;
  },
  // Legacy / Editorial Fine Letterpress Guilloche
  letterpress: (stroke, fill) => {
    const s = encodeURIComponent(stroke);
    const f = encodeURIComponent(fill);
    return `url("data:image/svg+xml,%3Csvg width='76' height='76' viewBox='0 0 76 76' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='${s}' stroke-width='0.8'%3E%3Crect x='14' y='14' width='48' height='48' transform='rotate(45 38 38)' stroke-opacity='0.5'/%3E%3Ccircle cx='38' cy='38' r='10' fill='${f}' stroke-opacity='0.45'/%3E%3Cpath d='M38 0V14M38 62V76M0 38H14M62 38H76' stroke-opacity='0.35'/%3E%3C/g%3E%3C/svg%3E")`;
  },
};

export const WEDDING_STATIONERY_THEMES: Record<WeddingDesignTheme, WeddingStationeryThemeSpec> = {
  kandyan: {
    id: 'kandyan',
    label: 'Kandyan Heritage',
    editionRoman: 'Edition I',
    ornament: 'kandyan',
    isDark: false,
    gateBg: 'bg-[#3C0B15]',
    gateBgHex: '#3C0B15',
    gatePatternStroke: 'rgba(218,178,104,0.34)',
    gatePatternFill: 'rgba(218,178,104,0.08)',
    gateSeamColor: 'border-[#D4AF6A]/65',
    gateCardBg: 'bg-[#FFFDF8]',
    gateCardBorder: 'border-[#B6893B]/75',
    gateCardInnerBorder: 'border-[#5A1221]/20',
    gateText: 'text-[#2D1015]',
    gateMutedText: 'text-[#6A4A4F]',
    gateAccentText: 'text-[#6D1829]',
    gateButton: 'bg-[#5A1221] hover:bg-[#420C17] text-[#F5E3B3]',
    pageBg: 'bg-[#F3ECE0]',
    paperBg: 'bg-[#FFFDF8]',
    paperBorder: 'border-[#B6893B]/65',
    paperInnerRule: 'border-[#5A1221]/20',
    headingText: 'text-[#2C0E13]',
    bodyText: 'text-[#3C2428]',
    mutedText: 'text-[#6C5256]',
    accentText: 'text-[#6A1627]',
    accentBgSoft: 'bg-[#F8EFE2]',
    primaryBtn: 'bg-[#5A1221] hover:bg-[#410B17] text-[#F5E3B3]',
    secondaryBtn: 'bg-[#FBF5EA] hover:bg-[#F3E6D1] text-[#45111B] border border-[#B6893B]/50',
    pillClass: 'bg-[#F6E9D2] text-[#5A1221] border border-[#B6893B]/45',
    inputClass: 'bg-[#FAF5EB] border-[#D4BF9B] text-[#2C0E13] placeholder-[#8C7074]',
    timelineDot: 'bg-[#6A1627]',
    timelineLine: 'border-[#B6893B]/45',
    crestBg: 'bg-[#5A1221]',
    crestBorder: 'border-[#D4AF6A]',
    crestText: 'text-[#F6E4B7]',
    stripeAccent: 'bg-[#6A1627]',
  },
  traditional: {
    id: 'traditional',
    label: 'Traditional Classic',
    editionRoman: 'Edition II',
    ornament: 'traditional',
    isDark: false,
    gateBg: 'bg-[#F2E6CF]',
    gateBgHex: '#F2E6CF',
    gatePatternStroke: 'rgba(138,91,18,0.28)',
    gatePatternFill: 'rgba(184,134,53,0.09)',
    gateSeamColor: 'border-[#9B6B1E]/55',
    gateCardBg: 'bg-[#FFFDF7]',
    gateCardBorder: 'border-[#A77626]/65',
    gateCardInnerBorder: 'border-[#A77626]/25',
    gateText: 'text-[#281E12]',
    gateMutedText: 'text-[#6D5A45]',
    gateAccentText: 'text-[#895610]',
    gateButton: 'bg-[#7A4D0E] hover:bg-[#5E3A09] text-[#FFFDF8]',
    pageBg: 'bg-[#EFE7D6]',
    paperBg: 'bg-[#FFFDF8]',
    paperBorder: 'border-[#A77626]/60',
    paperInnerRule: 'border-[#A77626]/25',
    headingText: 'text-[#271E12]',
    bodyText: 'text-[#3F3224]',
    mutedText: 'text-[#6E5C48]',
    accentText: 'text-[#8A5610]',
    accentBgSoft: 'bg-[#F7EEDB]',
    primaryBtn: 'bg-[#7A4D0E] hover:bg-[#5F3B09] text-[#FFFDF7]',
    secondaryBtn: 'bg-[#F6EDE0] hover:bg-[#EDE0C9] text-[#352614] border border-[#B07E2C]/45',
    pillClass: 'bg-[#F5E8CE] text-[#7A4D0E] border border-[#B07E2C]/40',
    inputClass: 'bg-[#FAF6ED] border-[#D7C5A5] text-[#271E12] placeholder-[#8E7C64]',
    timelineDot: 'bg-[#8A5610]',
    timelineLine: 'border-[#B07E2C]/40',
    crestBg: 'bg-[#8A5610]',
    crestBorder: 'border-[#E6C886]',
    crestText: 'text-[#FFFBF0]',
    stripeAccent: 'bg-[#8A5610]',
  },
  western: {
    id: 'western',
    label: 'Western Elegance',
    editionRoman: 'Edition III',
    ornament: 'western',
    isDark: false,
    gateBg: 'bg-[#ECEEE7]',
    gateBgHex: '#ECEEE7',
    gatePatternStroke: 'rgba(72,89,71,0.26)',
    gatePatternFill: 'rgba(72,89,71,0.06)',
    gateSeamColor: 'border-[#9AA495]/60',
    gateCardBg: 'bg-white',
    gateCardBorder: 'border-[#C6C2B8]',
    gateCardInnerBorder: 'border-[#485947]/20',
    gateText: 'text-[#1D1F1B]',
    gateMutedText: 'text-[#62665E]',
    gateAccentText: 'text-[#485947]',
    gateButton: 'bg-[#21251E] hover:bg-[#11130F] text-[#FAFAF7]',
    pageBg: 'bg-[#F2F2ED]',
    paperBg: 'bg-white',
    paperBorder: 'border-[#CBC7BD]',
    paperInnerRule: 'border-[#485947]/20',
    headingText: 'text-[#1B1D19]',
    bodyText: 'text-[#393D36]',
    mutedText: 'text-[#676B62]',
    accentText: 'text-[#485947]',
    accentBgSoft: 'bg-[#F4F6F1]',
    primaryBtn: 'bg-[#21251E] hover:bg-[#11130F] text-white',
    secondaryBtn: 'bg-white hover:bg-[#F5F6F2] text-[#1D1F1B] border border-[#C6C2B8]',
    pillClass: 'bg-[#F1F3ED] text-[#3F4E3E] border border-[#C5CCC0]',
    inputClass: 'bg-white border-[#CDCCC5] text-[#1B1D19] placeholder-[#8E928A]',
    timelineDot: 'bg-[#485947]',
    timelineLine: 'border-[#C9CFC5]',
    crestBg: 'bg-[#21251E]',
    crestBorder: 'border-[#D3CEC2]',
    crestText: 'text-[#FAFAF7]',
    stripeAccent: 'bg-[#485947]',
  },
  military: {
    id: 'military',
    label: 'Military Honour',
    editionRoman: 'Edition IV',
    ornament: 'military',
    isDark: true,
    gateBg: 'bg-[#07101E]',
    gateBgHex: '#07101E',
    gatePatternStroke: 'rgba(212,176,98,0.3)',
    gatePatternFill: 'rgba(212,176,98,0.06)',
    gateSeamColor: 'border-[#D4B062]/60',
    gateCardBg: 'bg-[#0D1A2E]',
    gateCardBorder: 'border-[#D4B062]/65',
    gateCardInnerBorder: 'border-[#D4B062]/25',
    gateText: 'text-[#F5F0E4]',
    gateMutedText: 'text-[#B2C0D4]',
    gateAccentText: 'text-[#E3C279]',
    gateButton: 'bg-[#D4B062] hover:bg-[#E2C27A] text-[#07101E]',
    pageBg: 'bg-[#070F1B]',
    paperBg: 'bg-[#0E1C31]',
    paperBorder: 'border-[#D4B062]/55',
    paperInnerRule: 'border-[#D4B062]/25',
    headingText: 'text-[#F7F3EA]',
    bodyText: 'text-[#DCE3EE]',
    mutedText: 'text-[#A6B6CC]',
    accentText: 'text-[#E5C67E]',
    accentBgSoft: 'bg-[#132541]',
    primaryBtn: 'bg-[#D4B062] hover:bg-[#E2C27A] text-[#07101E]',
    secondaryBtn: 'bg-[#132541] hover:bg-[#193053] text-[#F5F1E8] border border-[#D4B062]/45',
    pillClass: 'bg-[#142744] text-[#E5C67E] border border-[#D4B062]/45',
    inputClass: 'bg-[#091322] border-[#29436B] text-[#F5F1E8] placeholder-[#7B92B2]',
    timelineDot: 'bg-[#E5C67E]',
    timelineLine: 'border-[#D4B062]/35',
    crestBg: 'bg-[#D4B062]',
    crestBorder: 'border-[#F7F3EA]',
    crestText: 'text-[#07101E]',
    stripeAccent: 'bg-[#8D2330]',
  },
  // Legacy themes preserved seamlessly for existing couple slugs (e.g. nisuraandpraweena)
  'ivory-letterpress': {
    id: 'ivory-letterpress',
    label: 'Ivory Letterpress',
    editionRoman: 'Classic',
    ornament: 'letterpress',
    isDark: false,
    gateBg: 'bg-[#F3ECE0]',
    gateBgHex: '#F3ECE0',
    gatePatternStroke: 'rgba(139,107,46,0.26)',
    gatePatternFill: 'rgba(197,164,103,0.08)',
    gateSeamColor: 'border-[#B69454]/55',
    gateCardBg: 'bg-[#FFFDF9]',
    gateCardBorder: 'border-[#C5A467]/65',
    gateCardInnerBorder: 'border-[#C5A467]/25',
    gateText: 'text-[#2C241E]',
    gateMutedText: 'text-[#6E5F52]',
    gateAccentText: 'text-[#8B6B2E]',
    gateButton: 'bg-[#8B6B2E] hover:bg-[#725621] text-[#FFFDF9]',
    pageBg: 'bg-[#F6F1E7]',
    paperBg: 'bg-[#FFFDF9]',
    paperBorder: 'border-[#C5A467]/55',
    paperInnerRule: 'border-[#C5A467]/25',
    headingText: 'text-[#2C241E]',
    bodyText: 'text-[#43372E]',
    mutedText: 'text-[#6E5F52]',
    accentText: 'text-[#8B6B2E]',
    accentBgSoft: 'bg-[#FAF5EB]',
    primaryBtn: 'bg-[#8B6B2E] hover:bg-[#755823] text-[#FFFDF9]',
    secondaryBtn: 'bg-[#FAF6EE] hover:bg-[#F3EBD9] text-[#2C241E] border border-[#C5A467]/50',
    pillClass: 'bg-[#F5EEDB] text-[#7A5C24] border border-[#C5A467]/40',
    inputClass: 'bg-[#FAF8F4] border-[#D8CBB8] text-[#2C241E] placeholder-[#9B8B7B]',
    timelineDot: 'bg-[#8B6B2E]',
    timelineLine: 'border-[#C5A467]/40',
    crestBg: 'bg-[#8B6B2E]',
    crestBorder: 'border-[#E7D3A3]',
    crestText: 'text-[#FFFDF9]',
    stripeAccent: 'bg-[#8B6B2E]',
  },
  'emerald-foil': {
    id: 'emerald-foil',
    label: 'Emerald Foil',
    editionRoman: 'Classic',
    ornament: 'letterpress',
    isDark: true,
    gateBg: 'bg-[#071611]',
    gateBgHex: '#071611',
    gatePatternStroke: 'rgba(212,175,106,0.28)',
    gatePatternFill: 'rgba(212,175,106,0.06)',
    gateSeamColor: 'border-[#D4AF6A]/60',
    gateCardBg: 'bg-[#0F261F]',
    gateCardBorder: 'border-[#D4AF6A]/65',
    gateCardInnerBorder: 'border-[#D4AF6A]/25',
    gateText: 'text-[#F5EFE2]',
    gateMutedText: 'text-[#B5C6BE]',
    gateAccentText: 'text-[#E3C587]',
    gateButton: 'bg-[#D4AF6A] hover:bg-[#E2C282] text-[#081712]',
    pageBg: 'bg-[#081712]',
    paperBg: 'bg-[#0F261F]',
    paperBorder: 'border-[#D4AF6A]/60',
    paperInnerRule: 'border-[#D4AF6A]/25',
    headingText: 'text-[#F5EFE2]',
    bodyText: 'text-[#D6E1DB]',
    mutedText: 'text-[#B5C6BE]',
    accentText: 'text-[#E3C587]',
    accentBgSoft: 'bg-[#14332A]',
    primaryBtn: 'bg-[#D4AF6A] hover:bg-[#E2C282] text-[#081712]',
    secondaryBtn: 'bg-[#14332A] hover:bg-[#1B4236] text-[#F5EFE2] border border-[#D4AF6A]/45',
    pillClass: 'bg-[#15352B] text-[#E3C587] border border-[#D4AF6A]/40',
    inputClass: 'bg-[#0A1C16] border-[#2A5447] text-[#F5EFE2] placeholder-[#7FA095]',
    timelineDot: 'bg-[#E3C587]',
    timelineLine: 'border-[#D4AF6A]/35',
    crestBg: 'bg-[#D4AF6A]',
    crestBorder: 'border-[#F5EFE2]',
    crestText: 'text-[#081712]',
    stripeAccent: 'bg-[#D4AF6A]',
  },
  'botanical-linen': {
    id: 'botanical-linen',
    label: 'Botanical Linen',
    editionRoman: 'Classic',
    ornament: 'western',
    isDark: false,
    gateBg: 'bg-[#EAECE4]',
    gateBgHex: '#EAECE4',
    gatePatternStroke: 'rgba(79,91,66,0.28)',
    gatePatternFill: 'rgba(79,91,66,0.06)',
    gateSeamColor: 'border-[#737C67]/50',
    gateCardBg: 'bg-[#FAF9F6]',
    gateCardBorder: 'border-[#737C67]/55',
    gateCardInnerBorder: 'border-[#737C67]/25',
    gateText: 'text-[#252B21]',
    gateMutedText: 'text-[#5C6454]',
    gateAccentText: 'text-[#4F5B42]',
    gateButton: 'bg-[#4F5B42] hover:bg-[#3F4A34] text-[#FAF9F6]',
    pageBg: 'bg-[#F2F1EB]',
    paperBg: 'bg-[#FAF9F6]',
    paperBorder: 'border-[#737C67]/45',
    paperInnerRule: 'border-[#737C67]/25',
    headingText: 'text-[#252B21]',
    bodyText: 'text-[#394133]',
    mutedText: 'text-[#5C6454]',
    accentText: 'text-[#4F5B42]',
    accentBgSoft: 'bg-[#ECEEE6]',
    primaryBtn: 'bg-[#4F5B42] hover:bg-[#3F4A34] text-[#FAF9F6]',
    secondaryBtn: 'bg-[#ECEEE7] hover:bg-[#E2E5DB] text-[#252B21] border border-[#737C67]/40',
    pillClass: 'bg-[#E9ECE3] text-[#434F37] border border-[#737C67]/35',
    inputClass: 'bg-white border-[#CBD0C3] text-[#252B21] placeholder-[#8A9182]',
    timelineDot: 'bg-[#4F5B42]',
    timelineLine: 'border-[#737C67]/35',
    crestBg: 'bg-[#4F5B42]',
    crestBorder: 'border-[#DFE3D6]',
    crestText: 'text-[#FAF9F6]',
    stripeAccent: 'bg-[#4F5B42]',
  },
  'editorial-minimal': {
    id: 'editorial-minimal',
    label: 'Editorial Minimal',
    editionRoman: 'Classic',
    ornament: 'letterpress',
    isDark: false,
    gateBg: 'bg-[#EFEFEB]',
    gateBgHex: '#EFEFEB',
    gatePatternStroke: 'rgba(24,24,27,0.16)',
    gatePatternFill: 'rgba(24,24,27,0.03)',
    gateSeamColor: 'border-stone-900/40',
    gateCardBg: 'bg-white',
    gateCardBorder: 'border-stone-900',
    gateCardInnerBorder: 'border-stone-200',
    gateText: 'text-stone-950',
    gateMutedText: 'text-stone-500',
    gateAccentText: 'text-stone-800',
    gateButton: 'bg-stone-950 hover:bg-stone-800 text-white',
    pageBg: 'bg-[#F5F5F3]',
    paperBg: 'bg-white',
    paperBorder: 'border-stone-900',
    paperInnerRule: 'border-stone-200',
    headingText: 'text-stone-950',
    bodyText: 'text-stone-700',
    mutedText: 'text-stone-500',
    accentText: 'text-stone-800',
    accentBgSoft: 'bg-stone-100',
    primaryBtn: 'bg-stone-950 hover:bg-stone-800 text-white',
    secondaryBtn: 'bg-white hover:bg-stone-50 text-stone-950 border border-stone-900',
    pillClass: 'bg-stone-100 text-stone-800 border border-stone-300',
    inputClass: 'bg-white border-stone-300 text-stone-950 placeholder-stone-400',
    timelineDot: 'bg-stone-950',
    timelineLine: 'border-stone-300',
    crestBg: 'bg-stone-950',
    crestBorder: 'border-stone-300',
    crestText: 'text-white',
    stripeAccent: 'bg-stone-950',
  },
};

export function getStationerySpec(theme?: string): WeddingStationeryThemeSpec {
  const key = (theme || 'kandyan') as WeddingDesignTheme;
  return WEDDING_STATIONERY_THEMES[key] || WEDDING_STATIONERY_THEMES.kandyan;
}

export function getPatternCssStyle(spec: WeddingStationeryThemeSpec): React.CSSProperties {
  const builder = PATTERN_SVG_BUILDERS[spec.ornament] || PATTERN_SVG_BUILDERS.kandyan;
  return {
    backgroundColor: spec.gateBgHex,
    backgroundImage: builder(spec.gatePatternStroke, spec.gatePatternFill),
    backgroundRepeat: 'repeat',
    backgroundPosition: 'center center',
  };
}

export function StationeryCrestOrnament({
  kind,
  className = '',
}: {
  kind: StationeryOrnamentKind;
  className?: string;
}) {
  if (kind === 'kandyan') {
    // Kandyan Sandakada Pahana (Moonstone), Lit Pahana Lamp & Liya Wela Scrolls
    return (
      <svg
        width="124"
        height="44"
        viewBox="0 0 124 44"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={className}
      >
        <path d="M26 36A36 30 0 0 1 98 36" strokeOpacity="0.45" />
        <path d="M35 36A27 22 0 0 1 89 36" strokeOpacity="0.7" />
        <path d="M62 4C64.5 8 64.5 11.5 62 14C59.5 11.5 59.5 8 62 4Z" fill="currentColor" fillOpacity="0.22" />
        <path d="M51 19C56 22 68 22 73 19L62 15Z" />
        <path d="M62 21V33M53 33H71M56 37H68" />
        <path d="M46 31C34 31 24 22 13 26C7 28 8 35 15 34C21 33 23 28 19 26" />
        <path d="M78 31C90 31 100 22 111 26C117 28 116 35 109 34C103 33 101 28 105 26" />
        <circle cx="62" cy="40.5" r="1.4" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (kind === 'traditional') {
    // Ceremonial Sri Lankan Brass Oil Lamp (Pahana) & Scalloped Moonstone Base
    return (
      <svg
        width="118"
        height="44"
        viewBox="0 0 118 44"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={className}
      >
        <path d="M29 37A30 26 0 0 1 89 37" strokeOpacity="0.45" />
        <path d="M38 37A21 18 0 0 1 80 37" strokeOpacity="0.72" />
        <path d="M59 4C61.5 8 61.5 11.5 59 14C56.5 11.5 56.5 8 59 4Z" fill="currentColor" fillOpacity="0.24" />
        <circle cx="59" cy="9" r="5.5" strokeOpacity="0.25" />
        <path d="M47 19C52 22 66 22 71 19L59 15Z" />
        <path d="M49 27C54 29 64 29 69 27" strokeOpacity="0.8" />
        <path d="M59 21V34M50 34H68M53 38H65" />
        <path d="M12 31H31M87 31H106" strokeOpacity="0.55" />
        <circle cx="34" cy="31" r="1.3" fill="currentColor" stroke="none" />
        <circle cx="84" cy="31" r="1.3" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (kind === 'western') {
    // Botanical Olive & Rose Crest
    return (
      <svg
        width="96"
        height="32"
        viewBox="0 0 96 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={className}
      >
        <path d="M12 22C26 20 38 14 48 8C58 14 70 20 84 22" />
        <path d="M28 19C27 13 31 9 35 8C35 13 32 17 28 19Z" />
        <path d="M39 14C37 9 39 5 43 4C44 8 42 12 39 14Z" />
        <path d="M68 19C69 13 65 9 61 8C61 13 64 17 68 19Z" />
        <path d="M57 14C59 9 57 5 53 4C52 8 54 12 57 14Z" />
        <circle cx="48" cy="21" r="2.2" />
      </svg>
    );
  }

  if (kind === 'military') {
    // Ceremonial Crossed Officer Sabres & Brass Laurel Crest
    return (
      <svg
        width="96"
        height="36"
        viewBox="0 0 96 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={className}
      >
        <path d="M31 28L63 7" />
        <path d="M65 28L33 7" />
        <path d="M29 24L35 30" />
        <path d="M67 24L61 30" />
        <path d="M48 4L49.4 7.2L52.8 7.5L50.2 9.7L51 13L48 11.2L45 13L45.8 9.7L43.2 7.5L46.6 7.2Z" />
        <path d="M10 18H24M72 18H86" strokeOpacity="0.55" />
      </svg>
    );
  }

  // Fine Letterpress Looped Rule
  return (
    <svg
      width="84"
      height="24"
      viewBox="0 0 84 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M8 12H33" />
      <path d="M51 12H76" />
      <path d="M42 5L49 12L42 19L35 12Z" />
      <circle cx="42" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function StationeryCornerFlourishes({
  spec,
}: {
  spec: WeddingStationeryThemeSpec;
}) {
  const colorClass = spec.accentText;
  if (spec.ornament === 'military') {
    return (
      <>
        <span aria-hidden="true" className={`pointer-events-none absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 ${spec.paperBorder}`} />
        <span aria-hidden="true" className={`pointer-events-none absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 ${spec.paperBorder}`} />
        <span aria-hidden="true" className={`pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 ${spec.paperBorder}`} />
        <span aria-hidden="true" className={`pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 ${spec.paperBorder}`} />
      </>
    );
  }

  return (
    <>
      {[
        'top-3.5 left-3.5',
        'top-3.5 right-3.5 -scale-x-100',
        'bottom-3.5 left-3.5 -scale-y-100',
        'bottom-3.5 right-3.5 -scale-x-100 -scale-y-100',
      ].map((pos, i) => (
        <svg
          key={i}
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          aria-hidden="true"
          className={`pointer-events-none absolute ${pos} ${colorClass} opacity-55`}
        >
          <path d="M1 14V1H14" />
          <path d="M5 10V5H10" />
        </svg>
      ))}
    </>
  );
}

const HONORIFIC_OR_RANK_TOKEN =
  /^(?:1st|2nd|3rd|lieutenant|lt\.?|captain|capt\.?|cpt\.?|major|maj\.?|colonel|col\.?|lt-col\.?|brigadier|brig\.?|general|gen\.?|maj-gen\.?|lt-gen\.?|commander|cmdr\.?|cdr\.?|commodore|cdre\.?|admiral|adm\.?|squadron|sqn\.?|leader|ldr\.?|sqn-ldr\.?|flight|flt\.?|flt-lt\.?|flight-lieutenant|flying|fg\.?|pilot|plt\.?|officer|off\.?|wing|wg\.?|wg-cdr\.?|group|gp\.?|gp-capt\.?|air|marshal|ensign|ens\.?|sergeant|sgt\.?|corporal|cpl\.?|sub|sub-lt\.?|sub-lieutenant|second|rear|vice|field|cadet|cdt\.?|o\/cdt|wo|asp|sp|ssp|dig|sdig|igp|inspector|si|ci|ip|dr\.?|prof\.?|professor|eng\.?|archt\.?|atty\.?|hon\.?|rev\.?|reverend|ven\.?|venerable|fr\.?|mr\.?|mrs\.?|ms\.?|miss|mx\.?|sir|lady|lord)$/i;

function extractPartnerInitial(rawName: string): string {
  const normalized = rawName.trim().replace(/\.(?=[A-Za-z])/g, '. ');
  const words = normalized.split(/\s+/).filter(Boolean);
  if (words.length === 0) return '';

  // Skip leading rank/honorific prefixes (e.g. "Capt.", "Lt. Col.") while preserving single-word names.
  let idx = 0;
  while (idx < words.length - 1 && HONORIFIC_OR_RANK_TOKEN.test(words[idx])) {
    idx += 1;
  }

  const target = words[idx];
  const letterMatch = target.match(/[A-Za-zÀ-ÖØ-öø-ÿ]/);
  return (letterMatch ? letterMatch[0] : target.charAt(0)).toUpperCase();
}

export function buildCoupleMonogram(coupleNames: string): string {
  const parts = (coupleNames || '')
    .split(/\s*(?:&|\+|\band\b)\s*/i)
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length >= 2) {
    const first = extractPartnerInitial(parts[0]);
    const second = extractPartnerInitial(parts[1]);
    if (first && second) {
      return `${first} & ${second}`;
    }
  }
  const single = extractPartnerInitial(coupleNames || '');
  return (single || (coupleNames || 'W').trim().slice(0, 2)).toUpperCase();
}

export function PreciousWeddingsWordmark({
  variant = 'light',
  className = '',
}: {
  variant?: 'light' | 'dark';
  className?: string;
}) {
  const primaryColor = variant === 'dark' ? 'text-white' : 'text-[#1D1B18]';
  const weddingBronze = variant === 'dark' ? 'text-[#C48F56]' : 'text-[#A87239]';
  return (
    <span
      className={`inline-flex items-baseline font-serif font-semibold tracking-[-0.028em] leading-none select-none ${className}`}
    >
      <span className={primaryColor}>Precious</span>
      <span className={`${weddingBronze} -ml-[0.045em]`}>Weddings</span>
    </span>
  );
}

export function StationeryMonogramSeal({
  spec,
  monogram,
  size = 'md',
}: {
  spec: WeddingStationeryThemeSpec;
  monogram: string;
  size?: 'sm' | 'md';
}) {
  const dimensions = size === 'sm' ? 'w-12 h-12 text-xs' : 'w-16 h-16 text-lg';
  const innerInset = size === 'sm' ? 'inset-[3px]' : 'inset-[4px]';
  return (
    <div
      className={`relative ${dimensions} rounded-full ${spec.crestBg} ${spec.crestText} border ${spec.crestBorder} flex items-center justify-center shadow-[0_10px_24px_-8px_rgba(16,12,8,0.42)]`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute ${innerInset} rounded-full border border-current opacity-30`}
      />
      <span className="relative font-serif font-bold tracking-wider">{monogram}</span>
    </div>
  );
}

export interface WeddingOpeningCurtainProps {
  theme: WeddingDesignTheme;
  coupleNames: string;
  eventDate?: string;
  venueName?: string;
  coverMode?: WeddingCoverMode;
  coverImageUrl?: string;
  resetSignal?: number | string;
  onOpeningStart?: () => void;
  onOpened?: () => void;
  embeddedPreview?: boolean;
  ctaLabel?: string;
}

/**
 * Full-stage (or preview-stage) tactile wedding cover:
 * - Default ('pattern'): Renders a 0ms zero-payload SVG ornamental pattern specific to the chosen edition
 *   that cleanly parts left & right across a center seal when clicked.
 * - Custom Image ('image'): Keeps the lightweight pattern underneath at 0ms while streaming the
 *   CDN-cached WebP portrait asynchronously across both parting panels with zero render blocking.
 */
/**
 * Authentic multi-ring counter-rotating Sri Lankan Rata Mandala:
 * - Outer Palapethi (16 carved scalloped lotus petals with valley buds)
 * - Double Arimbuwa (48 beaded pearl ring)
 * - Middle Liyawela (12 flowing creeper scrolls & curled fern tips)
 * - Inner Nelum Mala (layered double-tier sacred lotus with midribs & stamens)
 */
function RataMandalaBackdrop({
  stroke,
  isUnsealing,
  isParting,
  embeddedPreview,
}: {
  stroke: string;
  isUnsealing: boolean;
  isParting: boolean;
  embeddedPreview: boolean;
}) {
  const sizeClass = embeddedPreview
    ? 'w-[350px] h-[350px] sm:w-[430px] sm:h-[430px]'
    : 'w-[390px] h-[390px] sm:w-[540px] sm:h-[540px]';

  const palapethi16 = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const arimbuwa48 = Array.from({ length: 48 }, (_, i) => i * 7.5);
  const liyawela12 = Array.from({ length: 12 }, (_, i) => i * 30);
  const nelum8 = Array.from({ length: 8 }, (_, i) => i * 45);

  return (
    <div
      aria-hidden="true"
      style={{
        opacity: isParting ? 0 : isUnsealing ? 0.98 : 0.86,
        transform: isParting
          ? 'scale(1.22) rotate(96deg)'
          : isUnsealing
          ? 'scale(1.06) rotate(18deg)'
          : 'scale(1) rotate(0deg)',
        transition: isParting
          ? 'opacity 1800ms cubic-bezier(0.4, 0, 0.2, 1) 950ms, transform 2900ms cubic-bezier(0.22, 1, 0.36, 1)'
          : 'opacity 360ms ease-out, transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`pointer-events-none absolute flex items-center justify-center ${sizeClass} z-[5] will-change-transform`}
    >
      {/* Outer Palapethi, Arimbuwa & Liyawela Ring (Clockwise Rotation) */}
      <svg
        viewBox="0 0 400 400"
        fill="none"
        className="absolute inset-0 w-full h-full animate-rata-cw"
        style={{ color: stroke }}
      >
        {/* Outer Framing Hairlines */}
        <circle cx="200" cy="200" r="194" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
        <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.3" />
        <circle cx="200" cy="200" r="160" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.65" />
        <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="1" strokeOpacity="0.58" />
        <circle cx="200" cy="200" r="112" stroke="currentColor" strokeWidth="1" strokeOpacity="0.52" />

        {/* 16 Carved Palapethi Lotus Petals + Interlocking Valley Buds */}
        {palapethi16.map((deg) => (
          <g key={deg} transform={`rotate(${deg} 200 200)`}>
            {/* Broad Scalloped Outer Petal */}
            <path
              d="M200 10C204 18 214 23 213 33C212 37 207 40 200 40C193 40 188 37 187 33C186 23 196 18 200 10Z"
              fill="currentColor"
              fillOpacity="0.1"
              stroke="currentColor"
              strokeWidth="1.05"
              strokeLinejoin="round"
              strokeOpacity="0.78"
            />
            {/* Inner Double-Vein Carved Groove */}
            <path
              d="M200 17C203 23 207 26 207 32C206 35 203 37 200 37C197 37 194 35 193 32C193 26 197 23 200 17Z"
              stroke="currentColor"
              strokeWidth="0.7"
              strokeOpacity="0.52"
            />
            {/* Central Midrib & Tip Dot */}
            <path d="M200 21V36" stroke="currentColor" strokeWidth="0.65" strokeOpacity="0.45" />
            <circle cx="200" cy="7" r="1.4" fill="currentColor" fillOpacity="0.72" />
            {/* Small Lotus Bud Nestled in Valley */}
            <g transform="rotate(11.25 200 200)">
              <path
                d="M200 27C203 31 203 35 200 38C197 35 197 31 200 27Z"
                fill="currentColor"
                fillOpacity="0.22"
                stroke="currentColor"
                strokeWidth="0.65"
                strokeOpacity="0.6"
              />
            </g>
          </g>
        ))}

        {/* 48 Authentic Arimbuwa Pearl Beads */}
        {arimbuwa48.map((deg) => (
          <circle
            key={`bead-${deg}`}
            cx="200"
            cy="45"
            r="1.9"
            fill="currentColor"
            fillOpacity="0.68"
            transform={`rotate(${deg} 200 200)`}
          />
        ))}

        {/* 12 Continuous Liyawela Flowing Creeper Scrolls */}
        {liyawela12.map((deg) => (
          <g key={`liya-${deg}`} transform={`rotate(${deg} 200 200)`}>
            {/* Sweeping S-Curve Vine Stem */}
            <path
              d="M170 62C184 53 202 54 214 66C222 74 218 84 208 84C201 84 198 78 202 74C205 71 210 72 210 76"
              stroke="currentColor"
              strokeWidth="1.15"
              strokeLinecap="round"
              strokeOpacity="0.76"
            />
            {/* Secondary Curling Fern Frond */}
            <path
              d="M188 57C185 65 180 71 174 71C170 71 169 67 172 64"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeLinecap="round"
              strokeOpacity="0.62"
            />
            {/* Binara Mala Floret Tucked Inside Scroll */}
            <circle cx="187" cy="75" r="2.6" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.7" />
            <circle cx="187" cy="75" r="0.9" fill="currentColor" fillOpacity="0.85" />
            <circle cx="222" cy="60" r="1.2" fill="currentColor" fillOpacity="0.65" />
          </g>
        ))}
      </svg>

      {/* Inner Double-Layer Sacred Nelum Mala Lotus Ring (Counter-Clockwise Rotation) */}
      <svg
        viewBox="0 0 400 400"
        fill="none"
        className="absolute inset-0 w-full h-full animate-rata-ccw"
        style={{ color: stroke }}
      >
        <circle cx="200" cy="200" r="108" stroke="currentColor" strokeWidth="0.85" strokeOpacity="0.48" />
        <circle cx="200" cy="200" r="102" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 4" strokeOpacity="0.5" />
        <circle cx="200" cy="200" r="56" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />

        {/* 8 Secondary Valley Lotus Petals (Offset 22.5deg) */}
        {nelum8.map((deg) => (
          <g key={`nelum-back-${deg}`} transform={`rotate(${deg + 22.5} 200 200)`}>
            <path
              d="M200 94C212 110 214 128 200 144C186 128 188 110 200 94Z"
              fill="currentColor"
              fillOpacity="0.06"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeOpacity="0.52"
            />
            <path d="M200 102V138" stroke="currentColor" strokeWidth="0.65" strokeOpacity="0.38" />
          </g>
        ))}

        {/* 8 Primary Broad Kandyan Nelum Petals */}
        {nelum8.map((deg) => (
          <g key={`nelum-front-${deg}`} transform={`rotate(${deg} 200 200)`}>
            <path
              d="M200 88C207 100 218 110 216 126C214 136 208 144 200 146C192 144 186 136 184 126C182 110 193 100 200 88Z"
              fill="currentColor"
              fillOpacity="0.11"
              stroke="currentColor"
              strokeWidth="1.15"
              strokeLinejoin="round"
              strokeOpacity="0.78"
            />
            <path
              d="M200 98C205 107 211 114 210 125C209 132 205 138 200 140C195 138 191 132 190 125C189 114 195 107 200 98Z"
              stroke="currentColor"
              strokeWidth="0.75"
              strokeOpacity="0.5"
            />
            <path d="M200 102V138" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.45" />
            <circle cx="200" cy="84" r="1.6" fill="currentColor" fillOpacity="0.72" />
            {/* Fine Lotus Stamen Dots */}
            <circle cx="200" cy="149" r="1.5" fill="currentColor" fillOpacity="0.7" />
            <circle cx="208" cy="147" r="1.1" fill="currentColor" fillOpacity="0.55" />
            <circle cx="192" cy="147" r="1.1" fill="currentColor" fillOpacity="0.55" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function WeddingOpeningCurtain({
  theme,
  coupleNames,
  eventDate,
  venueName,
  coverMode = 'pattern',
  coverImageUrl = '',
  resetSignal,
  onOpeningStart,
  onOpened,
  embeddedPreview = false,
  ctaLabel = 'Open Invitation',
}: WeddingOpeningCurtainProps) {
  const spec = getStationerySpec(theme);
  const patternStyle = getPatternCssStyle(spec);
  const monogram = buildCoupleMonogram(coupleNames);

  const [phase, setPhase] = useState<'sealed' | 'unsealing' | 'parting' | 'done'>('sealed');
  const [imageReady, setImageReady] = useState<boolean>(false);
  const openTimerRef = useRef<number | null>(null);
  const partTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (partTimerRef.current !== null) {
      window.clearTimeout(partTimerRef.current);
      partTimerRef.current = null;
    }
    setPhase('sealed');
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
        openTimerRef.current = null;
      }
      if (partTimerRef.current !== null) {
        window.clearTimeout(partTimerRef.current);
        partTimerRef.current = null;
      }
    };
  }, [resetSignal, theme, coverMode]);

  const showImageCover = coverMode === 'image' && Boolean(coverImageUrl);

  useEffect(() => {
    setImageReady(false);
    if (!showImageCover) return;
    let active = true;
    const pre = new Image();
    pre.decoding = 'async';
    pre.src = coverImageUrl;
    const markReady = () => {
      if (active) setImageReady(true);
    };
    if (pre.complete && pre.naturalWidth > 0) {
      markReady();
    } else {
      pre.onload = markReady;
      pre.onerror = () => {};
    }
    return () => {
      active = false;
    };
  }, [showImageCover, coverImageUrl]);

  const handleTriggerOpen = () => {
    if (phase !== 'sealed') return;
    setPhase('unsealing');
    onOpeningStart?.();
    if (openTimerRef.current !== null) window.clearTimeout(openTimerRef.current);
    if (partTimerRef.current !== null) window.clearTimeout(partTimerRef.current);

    partTimerRef.current = window.setTimeout(() => {
      partTimerRef.current = null;
      setPhase('parting');
    }, 360);

    openTimerRef.current = window.setTimeout(() => {
      openTimerRef.current = null;
      setPhase('done');
      onOpened?.();
    }, 3260);
  };

  if (phase === 'done' && !embeddedPreview) {
    return null;
  }

  const wrapperClass = embeddedPreview
    ? 'relative w-full h-full min-h-[380px] sm:min-h-[420px] overflow-hidden flex items-center justify-center'
    : 'fixed inset-0 z-40 overflow-hidden flex items-center justify-center';

  const isUnsealing = phase === 'unsealing';
  const isParting = phase === 'parting' || phase === 'done';
  const rataStrokeColor = showImageCover
    ? 'rgba(255, 248, 232, 0.85)'
    : spec.isDark
    ? 'rgba(229, 198, 130, 0.8)'
    : 'rgba(139, 94, 24, 0.72)';

  return (
    <div
      className={wrapperClass}
      style={{ perspective: '1800px', transformStyle: 'preserve-3d' }}
      role={embeddedPreview ? undefined : 'dialog'}
      aria-modal={embeddedPreview ? undefined : true}
      aria-label={`Wedding invitation cover for ${coupleNames}`}
    >
      {/* LEFT HINGED 3D DOOR (Slow ceremonial swing open from left hinge) */}
      <div
        aria-hidden="true"
        style={{
          ...patternStyle,
          transformOrigin: 'left center',
          backfaceVisibility: 'hidden',
          transform: isParting
            ? 'rotateY(-102deg) translate3d(-6%, 0, 0)'
            : 'rotateY(0deg) translate3d(0, 0, 0)',
          transition: 'transform 2900ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className={`absolute inset-y-0 left-0 w-1/2 overflow-hidden border-r ${spec.gateSeamColor} will-change-transform shadow-[inset_-18px_0_32px_rgba(0,0,0,0.18)]`}
      >
        {showImageCover && (
          <img
            src={coverImageUrl}
            alt=""
            decoding="async"
            fetchPriority="high"
            className={`absolute inset-y-0 left-0 w-[200%] max-w-none h-full ${
              embeddedPreview ? 'object-contain bg-[#F7F3EC] object-center' : 'object-cover object-center'
            } transition-opacity duration-300 ${
              imageReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
        <div
          className={`absolute inset-0 pointer-events-none ${
            showImageCover
              ? 'bg-gradient-to-l from-black/40 via-black/25 to-black/35'
              : spec.isDark
              ? 'bg-gradient-to-r from-black/30 via-transparent to-black/10'
              : 'bg-gradient-to-r from-stone-900/[0.06] via-transparent to-stone-900/[0.04]'
          }`}
        />
      </div>

      {/* RIGHT HINGED 3D DOOR (Slow ceremonial swing open from right hinge) */}
      <div
        aria-hidden="true"
        style={{
          ...patternStyle,
          transformOrigin: 'right center',
          backfaceVisibility: 'hidden',
          transform: isParting
            ? 'rotateY(102deg) translate3d(6%, 0, 0)'
            : 'rotateY(0deg) translate3d(0, 0, 0)',
          transition: 'transform 2900ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className={`absolute inset-y-0 right-0 w-1/2 overflow-hidden border-l ${spec.gateSeamColor} will-change-transform shadow-[inset_18px_0_32px_rgba(0,0,0,0.18)]`}
      >
        {showImageCover && (
          <img
            src={coverImageUrl}
            alt=""
            decoding="async"
            fetchPriority="high"
            className={`absolute inset-y-0 -left-full w-[200%] max-w-none h-full ${
              embeddedPreview ? 'object-contain bg-[#F7F3EC] object-center' : 'object-cover object-center'
            } transition-opacity duration-300 ${
              imageReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
        <div
          className={`absolute inset-0 pointer-events-none ${
            showImageCover
              ? 'bg-gradient-to-r from-black/40 via-black/25 to-black/35'
              : spec.isDark
              ? 'bg-gradient-to-l from-black/30 via-transparent to-black/10'
              : 'bg-gradient-to-l from-stone-900/[0.06] via-transparent to-stone-900/[0.04]'
          }`}
        />
      </div>

      {/* COUNTER-ROTATING SRI LANKAN RATA MANDALA ORNAMENT */}
      <RataMandalaBackdrop
        stroke={rataStrokeColor}
        isUnsealing={isUnsealing}
        isParting={isParting}
        embeddedPreview={embeddedPreview}
      />

      {/* CENTER STATIONERY PLACARD & SEAL */}
      <div
        style={{
          opacity: isParting ? 0 : isUnsealing ? 0.92 : 1,
          transform: isParting
            ? 'translate3d(0, -18px, 0) scale(0.94)'
            : isUnsealing
            ? 'translate3d(0, -3px, 0) scale(1.02)'
            : 'translate3d(0, 0, 0) scale(1)',
          transition: 'opacity 850ms ease-out, transform 920ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="relative z-10 w-full max-w-md mx-4 sm:mx-5"
      >
        <div
          className={`relative ${spec.gateCardBg} ${spec.gateText} border ${spec.gateCardBorder} p-2.5 sm:p-4 shadow-[0_26px_64px_-22px_rgba(12,10,8,0.56)]`}
        >
          {spec.id === 'military' && (
            <div aria-hidden="true" className="flex h-1 w-full mb-2">
              <div className="flex-1 bg-[#D4AF63]" />
              <div className="w-10 bg-[#8D2330]" />
              <div className="flex-1 bg-[#D4AF63]" />
            </div>
          )}
          <StationeryCornerFlourishes spec={spec} />

          <div className={`border ${spec.gateCardInnerBorder} px-5 py-6 sm:px-9 sm:py-11 text-center space-y-4 sm:space-y-5`}>
            <StationeryCrestOrnament
              kind={spec.ornament}
              className={`mx-auto ${spec.gateAccentText}`}
            />

            <div className={`text-[10px] font-semibold uppercase tracking-[0.28em] ${spec.gateAccentText}`}>
              Wedding Invitation
            </div>

            {/* Embossed Double-Ring Wax / Brass Monogram Seal */}
            <div className="flex justify-center">
              <StationeryMonogramSeal spec={spec} monogram={monogram} size="md" />
            </div>

            <div className="space-y-1.5 sm:space-y-2">
              <p className="text-2xl sm:text-4xl font-serif font-bold tracking-tight leading-[1.12]">
                {coupleNames}
              </p>
              {(eventDate || venueName) && (
                <p className={`text-xs sm:text-sm ${spec.gateMutedText}`}>
                  {[eventDate, venueName].filter(Boolean).join('  •  ')}
                </p>
              )}
            </div>

            <div className="pt-1 sm:pt-2">
              <button
                type="button"
                onClick={handleTriggerOpen}
                className={`inline-flex items-center justify-center min-h-[44px] px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition cursor-pointer ${spec.gateButton}`}
              >
                {ctaLabel}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
