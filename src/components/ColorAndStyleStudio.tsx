import React, { useState, useMemo } from 'react';
import { 
  Pipette, 
  Paintbrush, 
  Grid, 
  Palette, 
  Image as ImageIcon, 
  Check, 
  Sliders, 
  Eye, 
  Sun, 
  Droplet, 
  RotateCcw, 
  Trash2, 
  LayoutTemplate, 
  Search, 
  X, 
  Sparkles,
  Upload
} from 'lucide-react';
import { CardDesign, UserPhoto, CardLayoutVariant, CardTone, CardParticleEffect, FontPairingId } from '../types';
import { TEMPLATE_STOCK_BACKGROUNDS } from '../constants';
import {
  CURATED_THEMES_LIST,
  CuratedThemeId,
  FONT_PAIRINGS_LIST,
  applyCuratedThemeToDesign,
  applyFontPairingToDesign,
  ensureStudioFontsLoaded,
} from '../data/curatedThemes';
import ColorSpectrumPicker from './ColorSpectrumPicker';
import { BlurUpImage } from './BlurUpImage';

export interface ColorAndStyleStudioProps {
  design: CardDesign;
  onChangeDesign?: (updated: Partial<CardDesign>) => void;
  onUpdateDesign?: (designOrUpdater: any) => void;
  presetImages?: { name: string; url: string; thumb: string }[];
  onUploadCustomImage?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onCustomImageUpload?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  userPhotos?: UserPhoto[];
  defaultTab?: 'themes' | 'templates' | 'layouts' | 'solid' | 'gradients' | 'patterns' | 'art';
}

// Preset Gradients
const PRESET_GRADIENTS = [
  { name: 'Sunrise Glow', value: 'linear-gradient(135deg, #fff1f2 0%, #fef3c7 100%)' },
  { name: 'Sunset Romance', value: 'linear-gradient(135deg, #ffedd5 0%, #f43f5e 100%)' },
  { name: 'Midnight Velvet', value: 'linear-gradient(135deg, #0f172a 0%, #312e81 100%)' },
  { name: 'Emerald Oasis', value: 'linear-gradient(135deg, #ecfdf5 0%, #065f46 100%)' },
  { name: 'Sweet Lavender', value: 'linear-gradient(135deg, #faf5ff 0%, #a855f7 100%)' },
  { name: 'Golden Elegance', value: 'linear-gradient(135deg, #fefce8 0%, #ca8a04 100%)' },
  { name: 'Ocean Breeze', value: 'linear-gradient(135deg, #f0f9ff 0%, #0284c7 100%)' },
  { name: 'Velvet Rose', value: 'linear-gradient(135deg, #fdf2f8 0%, #831843 100%)' },
  { name: 'Dark Neon Synth', value: 'linear-gradient(135deg, #09090b 0%, #3b0764 100%)' },
  { name: 'Rose Gold', value: 'linear-gradient(135deg, #fff1f2 0%, #fda4af 100%)' },
  { name: 'Champagne Linen', value: 'linear-gradient(135deg, #faf8f5 0%, #e7e5e4 100%)' },
  { name: 'Cosmic Nebula', value: 'linear-gradient(135deg, #18181b 0%, #831843 100%)' }
];

// Preset Patterns
const PATTERN_OPTIONS = [
  { id: 'none', name: 'Clean Solid / Gradient', class: '' },
  { id: 'grid', name: 'Dark Grid Lines', class: 'pattern-grid' },
  { id: 'grid-white', name: 'Light Grid Lines', class: 'pattern-grid-white bg-stone-900' },
  { id: 'dots', name: 'Dark Matrix Dots', class: 'pattern-dots' },
  { id: 'dots-white', name: 'Light Matrix Dots', class: 'pattern-dots-white bg-stone-900' },
  { id: 'stripes', name: 'Diagonal Stripes', class: 'pattern-stripes' },
  { id: 'stripes-white', name: 'Light Stripes', class: 'pattern-stripes-white bg-stone-900' },
  { id: 'crosshatch', name: 'Crosshatch Grid', class: 'pattern-crosshatch' },
  { id: 'mesh', name: 'Gradient Mesh', class: 'pattern-mesh' }
];

export const LAYOUT_VARIANTS: { id: CardLayoutVariant; name: string; desc: string; icon: string; badge: string }[] = [
  {
    id: 'editorial-minimal',
    name: 'Editorial Minimal',
    desc: 'Asymmetric headline, crisp paper texture, minimal issue badge & clean whitespace',
    icon: '✦',
    badge: 'Modern'
  },
  {
    id: 'vintage-postcard',
    name: 'Vintage Postcard',
    desc: 'Classic postcard split layout, postage stamp + postmark, address lines',
    icon: '✉',
    badge: 'Retro'
  },
  {
    id: 'bold-pop',
    name: 'Bold Pop',
    desc: 'Thick brutalist border, sticker badges, vibrant color blocking, high energy',
    icon: '★',
    badge: 'Vibrant'
  },
  {
    id: 'luxury-foil',
    name: 'Luxury Foil',
    desc: 'Double-line gold metallic frame, classic serif typography, centered crest',
    icon: '❖',
    badge: 'Classic'
  },
  {
    id: 'botanical-quiet',
    name: 'Botanical Quiet',
    desc: 'Soft organic wash, generous margins, minimal corner leaf sprigs, calm serif',
    icon: '🌿',
    badge: 'Serene'
  }
];

export const TONE_OPTIONS: { id: CardTone; name: string; desc: string }[] = [
  { id: 'playful', name: 'Playful', desc: 'Fun, bubbly & upbeat' },
  { id: 'warm', name: 'Warm', desc: 'Heartfelt, cozy & loving' },
  { id: 'punchy', name: 'Punchy', desc: 'Short, direct & impactful' },
  { id: 'formal', name: 'Formal', desc: 'Elegant, ceremonial & dignified' },
];

export const PARTICLE_EFFECT_OPTIONS: { id: CardParticleEffect; name: string; icon: string }[] = [
  { id: 'confetti', name: 'Confetti', icon: '🎉' },
  { id: 'petals', name: 'Petals', icon: '🌸' },
  { id: 'sparks', name: 'Sparks', icon: '✨' },
  { id: 'fireflies', name: 'Fireflies', icon: '💡' },
  { id: 'none', name: 'None (Still)', icon: '🚫' },
];

// Occasion categories for filtering template stock backgrounds
const TEMPLATE_BG_CATEGORIES = [
  { id: 'all', label: 'All Backdrops' },
  { id: 'birthday', label: 'Birthday' },
  { id: 'wedding', label: 'Wedding & Romance' },
  { id: 'anniversary', label: 'Anniversary' },
  { id: 'thankyou', label: 'Thank You' },
  { id: 'congratulations', label: 'Congratulations' },
  { id: 'goodluck', label: 'Starlight & Celestial' },
  { id: 'nature', label: 'Nature & Floral' },
  { id: 'getwell', label: 'Healing & Solace' },
  { id: 'christmas', label: 'Holiday & Festive' }
];

export const ColorAndStyleStudio: React.FC<ColorAndStyleStudioProps> = ({
  design,
  onChangeDesign,
  onUpdateDesign,
  presetImages,
  onUploadCustomImage,
  onCustomImageUpload,
  userPhotos = [],
  defaultTab = 'themes'
}) => {
  const [activeTab, setActiveTab] = useState<'themes' | 'templates' | 'layouts' | 'solid' | 'gradients' | 'patterns' | 'art'>(defaultTab);

  // Template backgrounds filter & search states
  const [bgCategoryFilter, setBgCategoryFilter] = useState<string>('all');
  const [bgSearchQuery, setBgSearchQuery] = useState<string>('');

  // Custom gradient builder state
  const [gradColor1, setGradColor1] = useState<string>('#fff1f2');
  const [gradColor2, setGradColor2] = useState<string>('#fef3c7');
  const [gradAngle, setGradAngle] = useState<string>('135deg');
  const [gradType, setGradType] = useState<'linear' | 'radial'>('linear');

  // EyeDropper API support
  const isEyeDropperSupported = typeof window !== 'undefined' && 'EyeDropper' in window;

  // Unified updater supporting both onChangeDesign and onUpdateDesign
  const applyDesignUpdate = (updated: Partial<CardDesign>) => {
    if (onChangeDesign) {
      onChangeDesign(updated);
    }
    if (onUpdateDesign) {
      onUpdateDesign((prev: CardDesign) => ({ ...prev, ...updated }));
    }
  };

  const handlePickEyeDropper = async (target: 'bg' | 'cover' | 'grad1' | 'grad2') => {
    if (isEyeDropperSupported) {
      try {
        const eyeDropper = new (window as any).EyeDropper();
        const result = await eyeDropper.open();
        if (result && result.sRGBHex) {
          const hex = result.sRGBHex.toUpperCase();
          if (target === 'bg') {
            applyDesignUpdate({ backgroundColor: hex, backgroundGradient: undefined, backgroundImage: undefined });
          } else if (target === 'cover') {
            applyDesignUpdate({ coverColor: hex });
          } else if (target === 'grad1') {
            setGradColor1(hex);
          } else if (target === 'grad2') {
            setGradColor2(hex);
          }
        }
      } catch {
        // User canceled eye dropper
      }
    }
  };

  const applyCustomGradient = () => {
    const val = gradType === 'linear' 
      ? `linear-gradient(${gradAngle}, ${gradColor1}, ${gradColor2})`
      : `radial-gradient(circle at center, ${gradColor1} 0%, ${gradColor2} 100%)`;
    
    applyDesignUpdate({
      backgroundGradient: val,
      backgroundImage: undefined
    });
  };

  // Filtered template stock backgrounds
  const filteredTemplateBackgrounds = useMemo(() => {
    return TEMPLATE_STOCK_BACKGROUNDS.filter((bg) => {
      // Category filter matching
      let matchesCat = bgCategoryFilter === 'all';
      if (!matchesCat) {
        if (bgCategoryFilter === 'nature') {
          matchesCat = bg.occasion === 'nature' || 
            bg.keywords.some(k => ['nature', 'forest', 'meadow', 'flower', 'floral', 'leaf', 'ocean', 'pine'].includes(k.toLowerCase()));
        } else if (bgCategoryFilter === 'wedding') {
          matchesCat = bg.occasion === 'wedding' || bg.occasion === 'romance' || bg.occasion === 'mothersday' ||
            bg.keywords.some(k => ['wedding', 'love', 'romance', 'vows', 'bride', 'rose'].includes(k.toLowerCase()));
        } else if (bgCategoryFilter === 'goodluck') {
          matchesCat = bg.occasion === 'goodluck' || bg.occasion === 'graduation' ||
            bg.keywords.some(k => ['celestial', 'starlight', 'stars', 'aurora', 'cosmic', 'sky', 'dream'].includes(k.toLowerCase()));
        } else if (bgCategoryFilter === 'christmas') {
          matchesCat = bg.occasion === 'christmas' || bg.occasion === 'holiday' ||
            bg.keywords.some(k => ['christmas', 'holiday', 'winter', 'snow', 'festive', 'lights'].includes(k.toLowerCase()));
        } else {
          matchesCat = bg.occasion.toLowerCase() === bgCategoryFilter.toLowerCase();
        }
      }

      // Search query matching
      if (!bgSearchQuery.trim()) return matchesCat;
      const q = bgSearchQuery.toLowerCase().trim();
      const text = `${bg.title} ${bg.occasion} ${bg.category} ${(bg.keywords || []).join(' ')}`.toLowerCase();
      return matchesCat && text.includes(q);
    });
  }, [bgCategoryFilter, bgSearchQuery]);

  // Find active background title if matches one of the templates
  const activeTemplateBg = useMemo(() => {
    if (!design.backgroundImage) return null;
    return TEMPLATE_STOCK_BACKGROUNDS.find(b => b.url === design.backgroundImage) || null;
  }, [design.backgroundImage]);

  const currentBgColor = design.backgroundColor || '#FFFFFF';

  return (
    <div className="space-y-4">
      {/* ACTIVE BACKGROUND IMAGE FINE-TUNING CONTROLS */}
      {design.backgroundImage && (
        <div className="bg-stone-900 text-white p-3.5 sm:p-4 rounded-2xl border border-stone-800 space-y-3.5 shadow-md animate-fadeIn">
          <div className="flex items-center justify-between border-b border-stone-800 pb-2.5 gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Sliders size={15} className="text-amber-400 shrink-0" />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h4 className="text-xs font-bold text-white truncate">Active Backdrop Adjustments</h4>
                  {activeTemplateBg && (
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 font-bold truncate max-w-[140px]">
                      {activeTemplateBg.title}
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-stone-400 truncate">Fine-tune opacity, soft blur, and lighting to make text pop</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => applyDesignUpdate({ backgroundImage: undefined })}
              className="px-2.5 py-1 rounded-lg bg-rose-950/80 hover:bg-rose-900 text-rose-300 hover:text-white text-[10px] font-bold transition flex items-center gap-1 border border-rose-800 cursor-pointer shrink-0"
              title="Remove background image and restore clean paper"
            >
              <Trash2 size={11} />
              <span>Remove</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {/* Image Opacity Slider */}
            <div className="space-y-1 bg-stone-800/60 p-2.5 rounded-xl border border-stone-700/50">
              <div className="flex justify-between items-center text-[10px] font-bold text-stone-300">
                <span className="flex items-center gap-1"><Eye size={11} className="text-amber-400" /> Image Opacity</span>
                <span className="font-mono text-amber-400">{design.backgroundImageOpacity ?? 100}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                value={design.backgroundImageOpacity ?? 100}
                onChange={(e) => applyDesignUpdate({ backgroundImageOpacity: Number(e.target.value) })}
                className="w-full h-1.5 bg-stone-700 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>

            {/* Background Blur Slider */}
            <div className="space-y-1 bg-stone-800/60 p-2.5 rounded-xl border border-stone-700/50">
              <div className="flex justify-between items-center text-[10px] font-bold text-stone-300">
                <span className="flex items-center gap-1"><Droplet size={11} className="text-amber-400" /> Soft Blur</span>
                <span className="font-mono text-amber-400">{design.backgroundImageBlur ?? 0}px</span>
              </div>
              <input
                type="range"
                min={0}
                max={16}
                value={design.backgroundImageBlur ?? 0}
                onChange={(e) => applyDesignUpdate({ backgroundImageBlur: Number(e.target.value) })}
                className="w-full h-1.5 bg-stone-700 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>

            {/* Brightness Slider */}
            <div className="space-y-1 bg-stone-800/60 p-2.5 rounded-xl border border-stone-700/50">
              <div className="flex justify-between items-center text-[10px] font-bold text-stone-300">
                <span className="flex items-center gap-1"><Sun size={11} className="text-amber-400" /> Brightness</span>
                <span className="font-mono text-amber-400">{design.backgroundImageBrightness ?? 100}%</span>
              </div>
              <input
                type="range"
                min={50}
                max={150}
                value={design.backgroundImageBrightness ?? 100}
                onChange={(e) => applyDesignUpdate({ backgroundImageBrightness: Number(e.target.value) })}
                className="w-full h-1.5 bg-stone-700 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>

            {/* Background Fit Selector & Reset */}
            <div className="space-y-1 bg-stone-800/60 p-2.5 rounded-xl border border-stone-700/50 flex flex-col justify-between">
              <span className="text-[10px] font-bold text-stone-300 block">Background Display Fit</span>
              <div className="flex items-center gap-2">
                <select
                  value={design.backgroundImageFit || 'cover'}
                  onChange={(e) => applyDesignUpdate({ backgroundImageFit: e.target.value as 'cover' | 'contain' | 'tile' })}
                  className="flex-1 bg-stone-900 border border-stone-700 text-stone-200 text-[11px] font-bold rounded-lg px-2 py-1 cursor-pointer"
                >
                  <option value="cover">Fill Canvas (Cover)</option>
                  <option value="contain">Fit Full Image (Contain)</option>
                  <option value="tile">Repeat Pattern (Tile)</option>
                </select>
                <button
                  type="button"
                  onClick={() => applyDesignUpdate({
                    backgroundImageOpacity: 85,
                    backgroundImageBlur: 0,
                    backgroundImageBrightness: 100,
                    backgroundImageContrast: 100,
                    backgroundImageFit: 'cover'
                  })}
                  className="p-1.5 bg-stone-700 hover:bg-stone-600 text-stone-200 rounded-lg transition"
                  title="Reset image adjustments"
                >
                  <RotateCcw size={12} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Studio Tab Navigation */}
      <div className="flex bg-stone-100 p-1 rounded-2xl border border-stone-200/80 gap-1 text-xs font-bold text-stone-600 overflow-x-auto no-scrollbar whitespace-nowrap min-w-0 w-full max-w-full">
        <button
          type="button"
          onClick={() => {
            ensureStudioFontsLoaded();
            setActiveTab('themes');
          }}
          className={`shrink-0 sm:flex-1 py-1.5 px-3 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === 'themes' ? 'bg-stone-900 text-white shadow-3xs font-extrabold' : 'hover:text-stone-900'
          }`}
          title="Select a curated stationery theme and typography pairing"
        >
          <Sparkles size={13} className={activeTab === 'themes' ? 'text-amber-400' : 'text-amber-600'} />
          <span>Themes</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('templates')}
          className={`shrink-0 sm:flex-1 py-1.5 px-3 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === 'templates' ? 'bg-stone-900 text-white shadow-3xs font-extrabold' : 'hover:text-stone-900'
          }`}
          title="Browse and select any template stock background"
        >
          <LayoutTemplate size={13} className={activeTab === 'templates' ? 'text-amber-400' : 'text-amber-600'} />
          <span>Backdrops</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('layouts')}
          className={`shrink-0 sm:flex-1 py-1.5 px-3 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === 'layouts' ? 'bg-amber-600 text-white shadow-3xs font-extrabold' : 'hover:text-stone-900'
          }`}
          title="Select distinct card interior layout style"
        >
          <Sparkles size={13} className={activeTab === 'layouts' ? 'text-amber-200' : 'text-amber-600'} />
          <span>Layout</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('solid')}
          className={`shrink-0 sm:flex-1 py-1.5 px-3 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === 'solid' ? 'bg-white text-stone-900 shadow-3xs font-extrabold' : 'hover:text-stone-900'
          }`}
        >
          <Palette size={13} className="text-amber-600" />
          <span>Color</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('gradients')}
          className={`shrink-0 sm:flex-1 py-1.5 px-3 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === 'gradients' ? 'bg-white text-stone-900 shadow-3xs font-extrabold' : 'hover:text-stone-900'
          }`}
        >
          <Paintbrush size={13} className="text-amber-600" />
          <span>Gradients</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('patterns')}
          className={`shrink-0 sm:flex-1 py-1.5 px-3 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === 'patterns' ? 'bg-white text-stone-900 shadow-3xs font-extrabold' : 'hover:text-stone-900'
          }`}
        >
          <Grid size={13} className="text-amber-600" />
          <span>Patterns</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('art')}
          className={`shrink-0 sm:flex-1 py-1.5 px-3 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === 'art' ? 'bg-white text-stone-900 shadow-3xs font-extrabold' : 'hover:text-stone-900'
          }`}
        >
          <ImageIcon size={13} className="text-amber-600" />
          <span>Uploads & Art</span>
        </button>
      </div>

      {/* TAB 0: CURATED ART DIRECTION THEMES & TYPOGRAPHY PAIRINGS */}
      {activeTab === 'themes' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="space-y-2">
            <div className="flex items-center justify-between border-b border-stone-200/80 pb-2">
              <div>
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-stone-700 font-mono block">
                  Curated Stationery Editions
                </span>
                <p className="text-[11px] text-stone-500 mt-0.5">
                  Cohesive paper textures, envelope wax seals, and ink palettes.
                </p>
              </div>
              <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                5 Themes
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {CURATED_THEMES_LIST.map((theme) => {
                const isSelected = design.themeId === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => {
                      ensureStudioFontsLoaded();
                      if (onUpdateDesign) {
                        onUpdateDesign((prev: CardDesign) => applyCuratedThemeToDesign(prev, theme.id as CuratedThemeId));
                      } else {
                        applyDesignUpdate(applyCuratedThemeToDesign(design, theme.id as CuratedThemeId));
                      }
                    }}
                    className={`group p-3 rounded-2xl border text-left transition flex items-center gap-3 cursor-pointer ${
                      isSelected
                        ? 'border-amber-500 ring-2 ring-amber-400/35 bg-amber-50/40 shadow-sm'
                        : 'border-stone-200 hover:border-stone-400 bg-white hover:bg-stone-50/70'
                    }`}
                  >
                    {/* Miniature Paper & Wax Seal Preview Swatch */}
                    <div
                      className={`w-12 h-14 rounded-xl shrink-0 border relative overflow-hidden flex items-center justify-center shadow-xs ${theme.paperGrainClass}`}
                      style={{
                        backgroundColor: theme.paperColor,
                        borderColor: theme.frameColor,
                      }}
                    >
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-serif font-bold shadow-sm border"
                        style={{
                          backgroundColor: theme.waxColor,
                          borderColor: theme.waxRimColor,
                          color: theme.waxTextColor,
                        }}
                      >
                        PW
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold font-serif text-stone-950 truncate">
                          {theme.name}
                        </span>
                        {isSelected && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-stone-900 text-white text-[9px] font-mono font-bold shrink-0">
                            <Check size={9} className="text-amber-400" />
                            <span>Active</span>
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] font-medium text-stone-600 truncate mt-0.5">
                        {theme.tagline}
                      </p>
                      <div className="flex items-center gap-1.5 mt-1.5">
                        {theme.previewSwatches.map((hex, i) => (
                          <span
                            key={i}
                            className="w-3.5 h-3.5 rounded-full border border-black/15 shadow-2xs"
                            style={{ backgroundColor: hex }}
                            title={hex}
                          />
                        ))}
                        <span className="text-[9px] font-mono text-stone-400 ml-1">
                          {theme.defaultFontPairing === 'editorial-serif'
                            ? 'Serif Pairing'
                            : theme.defaultFontPairing === 'handwritten'
                              ? 'Script Pairing'
                              : 'Modern Sans'}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Font Pairing Toggle Bar */}
          <div className="pt-2 border-t border-stone-200/80 space-y-2">
            <span className="text-[10px] uppercase tracking-wider font-extrabold text-stone-700 font-mono block">
              Typography Pairing
            </span>
            <div className="grid grid-cols-3 gap-2">
              {FONT_PAIRINGS_LIST.map((pairing) => {
                const isSelected = (design.fontPairing || 'editorial-serif') === pairing.id;
                return (
                  <button
                    key={pairing.id}
                    type="button"
                    onClick={() => {
                      ensureStudioFontsLoaded();
                      if (onUpdateDesign) {
                        onUpdateDesign((prev: CardDesign) => applyFontPairingToDesign(prev, pairing.id as FontPairingId));
                      } else {
                        applyDesignUpdate(applyFontPairingToDesign(design, pairing.id as FontPairingId));
                      }
                    }}
                    className={`p-2.5 rounded-xl border text-center transition cursor-pointer flex flex-col items-center gap-1 ${
                      isSelected
                        ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                        : 'border-stone-200 bg-white text-stone-800 hover:border-stone-400 hover:bg-stone-50'
                    }`}
                  >
                    <span className={`text-base leading-none ${pairing.headlineFontClass}`}>
                      Aa
                    </span>
                    <span className="text-[10px] font-bold leading-tight truncate w-full">
                      {pairing.name}
                    </span>
                    <span className={`text-[9px] leading-tight truncate w-full ${isSelected ? 'text-stone-300' : 'text-stone-400'}`}>
                      {pairing.subtitle.split('+')[0].trim()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 1: TEMPLATE STOCK BACKGROUNDS GALLERY */}
      {activeTab === 'templates' && (
        <div className="space-y-3.5 animate-fadeIn">
          {/* Header & Subtitle */}
          <div className="border-b border-stone-200/80 pb-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-stone-600 font-mono flex items-center gap-1.5">
                <Sparkles size={12} className="text-amber-500" />
                <span>Stock Backgrounds from Templates ({filteredTemplateBackgrounds.length})</span>
              </span>
              {design.backgroundImage && (
                <button
                  type="button"
                  onClick={() => applyDesignUpdate({ backgroundImage: undefined })}
                  className="text-[10px] font-bold text-rose-600 hover:text-rose-800 transition cursor-pointer"
                >
                  Clear Background
                </button>
              )}
            </div>
            <p className="text-[11px] text-stone-500 mt-0.5">
              Click any stock backdrop to apply it to your canvas while preserving all your custom text and stickers.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="Search template backgrounds (e.g. starry, floral, birthday, gold)..."
              value={bgSearchQuery}
              onChange={(e) => setBgSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-2 rounded-xl border border-stone-200 text-xs bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
            />
            {bgSearchQuery && (
              <button
                type="button"
                onClick={() => setBgSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 p-0.5 rounded cursor-pointer"
              >
                <X size={12} />
              </button>
            )}
          </div>

          {/* Occasion / Category Pills */}
          <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
            {TEMPLATE_BG_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setBgCategoryFilter(cat.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition cursor-pointer ${
                  bgCategoryFilter === cat.id 
                    ? 'bg-stone-900 text-white shadow-3xs' 
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Template Stock Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
            {filteredTemplateBackgrounds.length === 0 ? (
              <div className="col-span-full text-center py-8 bg-stone-50 rounded-2xl border border-dashed border-stone-200 text-xs text-stone-500 space-y-1">
                <p className="font-bold text-stone-700">No matching template backgrounds</p>
                <p className="text-[11px]">Try searching for "gold", "floral", "sunset", "pine", or "sparkler".</p>
                <button
                  type="button"
                  onClick={() => { setBgSearchQuery(''); setBgCategoryFilter('all'); }}
                  className="text-amber-600 font-bold underline text-xs mt-1"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              filteredTemplateBackgrounds.map((bg) => {
                const isSelected = design.backgroundImage === bg.url;
                return (
                  <button
                    key={bg.id}
                    type="button"
                    onClick={() => {
                      applyDesignUpdate({
                        backgroundImage: bg.url,
                        backgroundImageOpacity: design.backgroundImageOpacity ?? bg.defaultOpacity ?? 85,
                        backgroundImageBlur: design.backgroundImageBlur ?? bg.defaultBlur ?? 0,
                        backgroundImageBrightness: design.backgroundImageBrightness ?? 100,
                        backgroundImageContrast: design.backgroundImageContrast ?? 100,
                        backgroundImageFit: design.backgroundImageFit || 'cover',
                        backgroundGradient: undefined
                      });
                    }}
                    className={`group relative rounded-xl overflow-hidden border aspect-[4/3] bg-stone-100 text-left transition cursor-pointer ${
                      isSelected
                        ? 'ring-2 ring-amber-500 border-amber-500 shadow-md scale-[0.98]'
                        : 'border-stone-200 hover:border-amber-400 hover:shadow-sm'
                    }`}
                  >
                    <BlurUpImage
                      src={bg.thumb}
                      alt={bg.title}
                      aspectRatio="h-full w-full"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />

                    {/* Gradient Overlay with title & occasion badge */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-2 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <span className="text-[8px] font-mono uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded bg-black/60 text-amber-300 backdrop-blur-xs">
                          {bg.occasion}
                        </span>
                        {isSelected && (
                          <span className="p-1 rounded-full bg-amber-400 text-stone-950 shadow-md">
                            <Check size={11} strokeWidth={3} />
                          </span>
                        )}
                      </div>

                      <div>
                        <span className="text-[10px] font-bold text-white line-clamp-1 group-hover:text-amber-300 transition">
                          {bg.title}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* TAB: CARD INTERIOR LAYOUT VARIANTS & PARTICLES */}
      {activeTab === 'layouts' && (
        <div className="space-y-4 animate-fadeIn">
          {/* Section: Layout Variant */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-black uppercase tracking-wider text-stone-800">
                Card Interior Layout Structure
              </span>
              <span className="text-[10px] text-stone-500 font-medium">
                5 Distinct Styles
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {LAYOUT_VARIANTS.map((variant) => {
                const isSelected = (design.layoutVariant || 'luxury-foil') === variant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => applyDesignUpdate({ layoutVariant: variant.id })}
                    className={`p-3 rounded-xl border text-left transition flex items-start gap-2.5 cursor-pointer ${
                      isSelected
                        ? 'bg-amber-50/70 border-amber-500 ring-2 ring-amber-400 shadow-xs'
                        : 'bg-white border-stone-200 hover:border-stone-400 hover:bg-stone-50/50'
                    }`}
                  >
                    <span className="text-lg shrink-0 mt-0.5">{variant.icon}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-stone-900 truncate">
                          {variant.name}
                        </span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-stone-100 font-mono text-stone-600 uppercase">
                          {variant.badge}
                        </span>
                      </div>
                      <p className="text-[10px] text-stone-500 leading-tight mt-0.5">
                        {variant.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section: Tone of Voice */}
          <div className="space-y-2 pt-2 border-t border-stone-200/80">
            <span className="text-xs font-black uppercase tracking-wider text-stone-800">
              Message Tone
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {TONE_OPTIONS.map((t) => {
                const isSelected = (design.tone || 'warm') === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => applyDesignUpdate({ tone: t.id })}
                    className={`py-2 px-2.5 rounded-xl border text-center transition cursor-pointer ${
                      isSelected
                        ? 'bg-stone-900 text-white border-stone-900 shadow-2xs font-extrabold'
                        : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400 font-medium'
                    }`}
                  >
                    <div className="text-xs">{t.name}</div>
                    <div className={`text-[9px] truncate ${isSelected ? 'text-stone-300' : 'text-stone-400'}`}>
                      {t.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section: Opening Celebration Particle Effect */}
          <div className="space-y-2 pt-2 border-t border-stone-200/80">
            <span className="text-xs font-black uppercase tracking-wider text-stone-800">
              Celebration Particles
            </span>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
              {PARTICLE_EFFECT_OPTIONS.map((p) => {
                const isSelected = (design.particleEffect || 'confetti') === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => applyDesignUpdate({ particleEffect: p.id })}
                    className={`py-2 px-1 rounded-xl border flex flex-col items-center justify-center gap-1 transition cursor-pointer ${
                      isSelected
                        ? 'bg-amber-500 text-white border-amber-600 shadow-2xs font-extrabold'
                        : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400 font-medium'
                    }`}
                  >
                    <span className="text-base">{p.icon}</span>
                    <span className="text-[10px] truncate max-w-full">{p.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SOLID COLOR SPECTRUM PICKER */}
      {activeTab === 'solid' && (
        <div className="space-y-4 animate-fadeIn">
          {design.backgroundGradient && (
            <div className="flex justify-between items-center bg-amber-50 border border-amber-200 p-2.5 rounded-xl text-xs">
              <span className="text-amber-900 font-medium">Card is using a background gradient.</span>
              <button
                type="button"
                onClick={() => applyDesignUpdate({ backgroundGradient: undefined })}
                className="text-[10px] text-amber-800 font-bold bg-amber-200 hover:bg-amber-300 px-2.5 py-1 rounded-lg transition cursor-pointer"
              >
                Switch to Solid Color
              </button>
            </div>
          )}

          {design.backgroundImage && (
            <div className="flex justify-between items-center bg-stone-100 border border-stone-200 p-2.5 rounded-xl text-xs">
              <span className="text-stone-700 font-medium">Background image is currently active.</span>
              <button
                type="button"
                onClick={() => applyDesignUpdate({ backgroundImage: undefined })}
                className="text-[10px] text-stone-800 font-bold bg-stone-200 hover:bg-stone-300 px-2.5 py-1 rounded-lg transition cursor-pointer"
              >
                Remove Image & Use Solid Color
              </button>
            </div>
          )}

          <ColorSpectrumPicker
            label="Background Color"
            color={currentBgColor}
            onChange={(hexColor) => applyDesignUpdate({ backgroundColor: hexColor, backgroundGradient: undefined, backgroundImage: undefined })}
          />

          {isEyeDropperSupported && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => handlePickEyeDropper('bg')}
                className="px-3.5 py-2 rounded-xl bg-stone-900 text-white hover:bg-stone-800 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-3xs"
                title="Pick color from anywhere on screen with EyeDropper"
              >
                <Pipette size={14} className="text-amber-400" />
                <span>Screen EyeDropper</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: GRADIENTS STUDIO (CUSTOM BUILDER + PRESETS) */}
      {activeTab === 'gradients' && (
        <div className="space-y-4 animate-fadeIn">
          {/* Custom Gradient Generator */}
          <div className="bg-stone-50 p-3.5 rounded-2xl border border-stone-200/80 space-y-3">
            <span className="text-[10px] uppercase tracking-wider font-extrabold text-stone-600 font-mono block">
              Custom Gradient Generator
            </span>

            <div className="grid grid-cols-2 gap-2">
              {/* Color 1 */}
              <div className="space-y-1">
                <span className="text-[9px] font-bold text-stone-500 font-mono uppercase block">Start Color</span>
                <div className="flex items-center gap-1.5">
                  <input
                    type="color"
                    value={gradColor1}
                    onChange={(e) => setGradColor1(e.target.value.toUpperCase())}
                    className="h-8 w-8 cursor-pointer rounded-lg border border-stone-300 bg-white p-0.5 overflow-hidden"
                  />
                  <input
                    type="text"
                    value={gradColor1}
                    onChange={(e) => setGradColor1(e.target.value.toUpperCase())}
                    className="w-full px-2 py-1 rounded-lg border border-stone-200 bg-white font-mono text-[10px] font-bold uppercase text-stone-900"
                  />
                </div>
              </div>

              {/* Color 2 */}
              <div className="space-y-1">
                <span className="text-[9px] font-bold text-stone-500 font-mono uppercase block">End Color</span>
                <div className="flex items-center gap-1.5">
                  <input
                    type="color"
                    value={gradColor2}
                    onChange={(e) => setGradColor2(e.target.value.toUpperCase())}
                    className="h-8 w-8 cursor-pointer rounded-lg border border-stone-300 bg-white p-0.5 overflow-hidden"
                  />
                  <input
                    type="text"
                    value={gradColor2}
                    onChange={(e) => setGradColor2(e.target.value.toUpperCase())}
                    className="w-full px-2 py-1 rounded-lg border border-stone-200 bg-white font-mono text-[10px] font-bold uppercase text-stone-900"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <select
                value={gradType}
                onChange={(e) => setGradType(e.target.value as 'linear' | 'radial')}
                className="rounded-xl border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-bold text-stone-800 cursor-pointer"
              >
                <option value="linear">Linear Gradient</option>
                <option value="radial">Radial Gradient</option>
              </select>

              {gradType === 'linear' && (
                <select
                  value={gradAngle}
                  onChange={(e) => setGradAngle(e.target.value)}
                  className="rounded-xl border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-bold text-stone-800 cursor-pointer"
                >
                  <option value="0deg">0° (Up)</option>
                  <option value="90deg">90° (Right)</option>
                  <option value="135deg">135° (Diagonal)</option>
                  <option value="180deg">180° (Down)</option>
                  <option value="270deg">270° (Left)</option>
                </select>
              )}

              <button
                type="button"
                onClick={applyCustomGradient}
                className="flex-1 py-1.5 px-3 rounded-xl bg-amber-400 hover:bg-amber-500 text-stone-950 font-bold text-xs shadow-3xs cursor-pointer transition"
              >
                Apply Gradient
              </button>
            </div>
          </div>

          {/* Preset Gradients */}
          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-wider font-extrabold text-stone-500 font-mono block">
              Preset Color Gradients
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[220px] overflow-y-auto pr-1">
              {PRESET_GRADIENTS.map((grad) => {
                const isSelected = design.backgroundGradient === grad.value;
                return (
                  <button
                    key={grad.name}
                    type="button"
                    onClick={() => applyDesignUpdate({ backgroundGradient: grad.value, backgroundImage: undefined })}
                    className={`h-12 rounded-xl border p-2 text-left transition flex items-end justify-between cursor-pointer relative overflow-hidden ${
                      isSelected ? 'ring-2 ring-amber-500 border-amber-600 shadow-sm' : 'border-stone-200 hover:border-stone-400'
                    }`}
                    style={{ background: grad.value }}
                  >
                    <span className="text-[10px] font-bold text-stone-900 bg-white/85 backdrop-blur-xs px-2 py-0.5 rounded-md shadow-2xs">
                      {grad.name}
                    </span>
                    {isSelected && (
                      <span className="bg-amber-500 text-stone-950 p-1 rounded-full">
                        <Check size={10} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: PATTERNS */}
      {activeTab === 'patterns' && (
        <div className="space-y-3 animate-fadeIn">
          <span className="text-[10px] uppercase tracking-wider font-extrabold text-stone-500 font-mono block">
            Grid & Mesh Overlays
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[260px] overflow-y-auto pr-1">
            {PATTERN_OPTIONS.map((pat) => {
              const isSelected = (design.backgroundPattern || 'none') === pat.id;
              return (
                <button
                  key={pat.id}
                  type="button"
                  onClick={() => applyDesignUpdate({ backgroundPattern: pat.id })}
                  className={`h-16 rounded-xl border p-2 flex flex-col justify-between transition cursor-pointer relative ${
                    isSelected ? 'ring-2 ring-amber-500 border-amber-600 bg-amber-50/20' : 'border-stone-200 hover:border-stone-400 bg-stone-50'
                  }`}
                >
                  <div className={`w-full h-8 rounded-lg border border-stone-200 relative overflow-hidden ${pat.class}`}>
                    {pat.id === 'none' && <span className="text-[9px] text-stone-400 font-mono flex items-center justify-center h-full">None</span>}
                  </div>
                  <div className="flex justify-between items-center w-full">
                    <span className="text-[10px] font-bold text-stone-800 truncate">{pat.name}</span>
                    {isSelected && <Check size={12} className="text-amber-600 shrink-0" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 5: UPLOADS & ART */}
      {activeTab === 'art' && (
        <div className="space-y-4 animate-fadeIn">
          {/* Top Upload bar */}
          <div className="flex justify-between items-center">
            <span className="text-[10px] uppercase tracking-wider font-extrabold text-stone-500 font-mono">
              Custom Uploads & Textures
            </span>
            <label className="text-[10px] font-bold text-stone-950 bg-amber-400 hover:bg-amber-500 px-3 py-1.5 rounded-xl transition cursor-pointer shadow-3xs flex items-center gap-1.5">
              <Upload size={12} />
              <span>+ Upload Background</span>
              <input 
                type="file" 
                accept="image/*" 
                onChange={(e) => {
                  if (onUploadCustomImage) {
                    onUploadCustomImage(e);
                  } else if (onCustomImageUpload) {
                    onCustomImageUpload(e);
                  } else {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = (ev) => {
                      const raw = ev.target?.result as string;
                      if (raw) {
                        applyDesignUpdate({ 
                          backgroundImage: raw, 
                          backgroundImageOpacity: design.backgroundImageOpacity ?? 85,
                          backgroundGradient: undefined 
                        });
                      }
                    };
                    reader.readAsDataURL(file);
                    e.target.value = '';
                  }
                }} 
                className="hidden" 
              />
            </label>
          </div>

          {/* USER UPLOADED PHOTOS (IF ANY) */}
          {userPhotos && userPhotos.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase font-bold text-amber-800 font-mono block">
                Your Uploaded Photos ({userPhotos.length})
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-h-36 overflow-y-auto pr-1">
                {userPhotos.map((photo) => {
                  const isSelected = design.backgroundImage === photo.url;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => applyDesignUpdate({ 
                        backgroundImage: photo.url, 
                        backgroundImageOpacity: design.backgroundImageOpacity ?? 85,
                        backgroundGradient: undefined 
                      })}
                      className={`h-16 rounded-xl border overflow-hidden transition relative cursor-pointer group bg-stone-100 ${
                        isSelected ? 'ring-2 ring-amber-500 border-amber-600' : 'border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      <BlurUpImage
                        src={photo.url}
                        alt={photo.title}
                        aspectRatio="h-full w-full"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-200"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent p-1 flex items-end justify-between">
                        <span className="text-[8px] font-bold text-white truncate max-w-[80%]">{photo.title}</span>
                        {isSelected && <Check size={10} className="text-amber-400 shrink-0" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* PRESET ART GALLERY */}
          {presetImages && presetImages.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase font-bold text-stone-500 font-mono block">
                Preset Background Textures & Art
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[220px] overflow-y-auto pr-1 w-full max-w-full">
                {presetImages.map((art) => {
                  const isSelected = design.backgroundImage === art.url;
                  return (
                    <button
                      key={art.name}
                      type="button"
                      onClick={() => applyDesignUpdate({ 
                        backgroundImage: art.url, 
                        backgroundImageOpacity: design.backgroundImageOpacity ?? 85,
                        backgroundGradient: undefined 
                      })}
                      className={`h-20 rounded-xl border overflow-hidden transition relative cursor-pointer group bg-stone-100 ${
                        isSelected ? 'ring-2 ring-amber-500 border-amber-600' : 'border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      <BlurUpImage
                        src={art.thumb || art.url}
                        alt={art.name}
                        aspectRatio="h-full w-full"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-200"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent p-1.5 flex items-end justify-between">
                        <span className="text-[9px] font-bold text-white truncate max-w-[80%]">{art.name}</span>
                        {isSelected && <Check size={12} className="text-amber-400 shrink-0" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};