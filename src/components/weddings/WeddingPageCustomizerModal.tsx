import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Clock,
  Eye,
  Image as ImageIcon,
  Layers,
  MapPin,
  Monitor,
  Palette,
  Plus,
  RotateCcw,
  Shirt,
  Smartphone,
  Trash2,
  Type,
  Upload,
  X,
} from 'lucide-react';
import {
  getWeddingHeadingFontClass,
  normalizeWeddingCustomization,
  WEDDING_HEADING_FONTS,
  WEDDING_THEMES,
  WeddingBgTint,
  WeddingCoverMode,
  WeddingDesignTheme,
  WeddingHeroImageStyle,
  WeddingPageCustomization,
  WeddingWithStats,
} from '../../lib/weddingTypes';
import { optimizeWeddingCoverImage } from '../../lib/weddingImageOptimizer';
import {
  getPatternCssStyle,
  getStationerySpec,
  StationeryCornerFlourishes,
  StationeryCrestOrnament,
} from './WeddingStationery';

interface WeddingPageCustomizerModalProps {
  wedding: WeddingWithStats;
  onClose: () => void;
  onSaved: (updated: WeddingWithStats) => void;
}

type StudioTab = 'images' | 'style' | 'details' | 'sections';

const LUXURY_ACCENT_SWATCHES = ['#B6893B', '#5A1221', '#5E6B5C', '#0C1829', '#8A6732', '#7C3F4D'];
const LUXURY_SURFACE_SWATCHES = ['#FAF6EE', '#FFFFFF', '#F5EFE4', '#181615', '#0C1829', '#3D0F18'];

export default function WeddingPageCustomizerModal({
  wedding,
  onClose,
  onSaved,
}: WeddingPageCustomizerModalProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('images');
  const [previewViewport, setPreviewViewport] = useState<'desktop' | 'mobile'>('mobile');
  const [previewView, setPreviewView] = useState<'page' | 'cover'>('page');

  // Editable core fields
  const [designTheme, setDesignTheme] = useState<WeddingDesignTheme>(wedding.design_theme);
  const [coverMode, setCoverMode] = useState<WeddingCoverMode>(
    wedding.cover_mode === 'image' && wedding.cover_image_url ? 'image' : 'pattern'
  );
  const [coverImageUrl, setCoverImageUrl] = useState<string>(wedding.cover_image_url || '');
  const [dietaryEnabled, setDietaryEnabled] = useState<boolean>(wedding.dietary_enabled !== false);

  const [coupleNames, setCoupleNames] = useState<string>(wedding.couple_names || '');
  const [eventDate, setEventDate] = useState<string>(wedding.event_date || '');
  const [eventTime, setEventTime] = useState<string>(wedding.event_time || '');
  const [venueName, setVenueName] = useState<string>(wedding.venue_name || '');
  const [venueAddress, setVenueAddress] = useState<string>(wedding.venue_address || '');
  const [venueMapUrl, setVenueMapUrl] = useState<string>(wedding.venue_map_url || '');
  const [dressCode, setDressCode] = useState<string>(wedding.dress_code || '');
  const [welcomeMessage, setWelcomeMessage] = useState<string>(wedding.welcome_message || '');

  // Rich page customization state
  const [custom, setCustom] = useState<WeddingPageCustomization>(() =>
    normalizeWeddingCustomization(wedding.customization)
  );

  // Upload & save status
  const [uploadingSlot, setUploadingSlot] = useState<string | null>(null);
  const [saving, setSaving] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const spec = useMemo(() => getStationerySpec(designTheme), [designTheme]);
  const patternStyle = useMemo(() => getPatternCssStyle(spec), [spec]);
  const headingFontClass = getWeddingHeadingFontClass(custom.heading_font);

  const uploadOptimizedImage = async (
    file: File,
    kind: 'page_bg' | 'hero' | 'gallery' | 'cover'
  ): Promise<string> => {
    const optimized = await optimizeWeddingCoverImage(file, {
      maxDimension: kind === 'page_bg' ? 1600 : 1400,
      maxTargetBytes: kind === 'gallery' ? 160 * 1024 : 220 * 1024,
    });
    const res = await fetch('/api/weddings/admin?action=upload-image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({
        weddingId: wedding.id,
        imageData: optimized.dataUrl,
        kind,
      }),
    });
    const data = await res.json();
    if (!res.ok || !data?.url) {
      throw new Error(data?.error || 'Failed to upload image.');
    }
    return String(data.url);
  };

  const handleUploadSlot = async (
    file: File | null | undefined,
    slot: 'page_bg' | 'hero' | 'gallery' | 'cover'
  ) => {
    if (!file) return;
    setError('');
    setUploadingSlot(slot);
    try {
      const url = await uploadOptimizedImage(file, slot);
      if (slot === 'page_bg') {
        setCustom((prev) => ({ ...prev, page_bg_image_url: url }));
        setPreviewView('page');
      } else if (slot === 'hero') {
        setCustom((prev) => ({ ...prev, hero_image_url: url }));
        setPreviewView('page');
      } else if (slot === 'cover') {
        setCoverImageUrl(url);
        setCoverMode('image');
        setPreviewView('cover');
      } else if (slot === 'gallery') {
        setCustom((prev) => {
          const existing = prev.gallery_images || [];
          if (existing.length >= 6) return prev;
          return { ...prev, gallery_images: [...existing, url] };
        });
        setPreviewView('page');
      }
    } catch (err: any) {
      setError(err?.message || 'Image upload failed. Please try another photo.');
    } finally {
      setUploadingSlot(null);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (coverMode === 'image' && !coverImageUrl) {
      setError('Please upload a cover image or switch Opening Cover back to Pattern.');
      setActiveTab('images');
      return;
    }

    setSaving(true);
    setError('');
    try {
      const res = await fetch('/api/weddings/admin', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          id: wedding.id,
          design_theme: designTheme,
          cover_mode: coverMode,
          cover_image_url: coverMode === 'image' ? coverImageUrl : '',
          dietary_enabled: dietaryEnabled,
          couple_names: coupleNames,
          event_date: eventDate,
          event_time: eventTime,
          venue_name: venueName,
          venue_address: venueAddress,
          venue_map_url: venueMapUrl,
          dress_code: dressCode,
          welcome_message: welcomeMessage,
          customization: custom,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Failed to save wedding page customization.');
        return;
      }
      onSaved({ ...wedding, ...data.wedding });
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Network error while saving customization.');
    } finally {
      setSaving(false);
    }
  };

  // Compute live preview tint overlay
  const previewTintOverlay = useMemo(() => {
    if (!custom.page_bg_image_url) return null;
    if (custom.page_bg_tint === 'ivory') return 'rgba(250, 246, 238, 0.58)';
    if (custom.page_bg_tint === 'dark') return 'rgba(18, 16, 14, 0.55)';
    if (custom.page_bg_tint === 'custom') {
      const hex = custom.page_bg_tint_color || '#181615';
      return `${hex}88`;
    }
    return null;
  }, [custom.page_bg_image_url, custom.page_bg_tint, custom.page_bg_tint_color]);

  const cardSurfaceStyle: React.CSSProperties = custom.card_bg_color
    ? { backgroundColor: custom.card_bg_color }
    : {};
  const accentStyle: React.CSSProperties = custom.accent_color
    ? { color: custom.accent_color }
    : {};
  const headingStyle: React.CSSProperties = custom.heading_color
    ? { color: custom.heading_color }
    : {};
  const primaryBtnStyle: React.CSSProperties = custom.accent_color
    ? { backgroundColor: custom.accent_color, color: '#FFFFFF', borderColor: custom.accent_color }
    : {};

  const gallery = custom.gallery_images || [];
  const eyebrowLabel = custom.eyebrow_text || 'Together With Their Families';

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
      <form
        onSubmit={handleSave}
        className="bg-white rounded-3xl max-w-6xl w-full h-[94dvh] max-h-[920px] border border-stone-200 shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Top Header */}
        <div className="px-5 py-3.5 border-b border-stone-200 flex items-center justify-between gap-4 bg-[#FAF8F4] shrink-0">
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-serif font-bold text-stone-900 truncate">
              Customize Wedding Page — {coupleNames || wedding.couple_names}
            </h3>
            <p className="text-[11px] text-stone-500 font-mono truncate">
              /{wedding.slug} • Changes appear live in the preview
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-stone-500 hover:text-stone-900 hover:bg-stone-200/60 cursor-pointer"
              aria-label="Close customizer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Main Split Studio */}
        <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
          {/* LEFT: Controls */}
          <div className="w-full lg:w-[430px] xl:w-[460px] shrink-0 border-b lg:border-b-0 lg:border-r border-stone-200 flex flex-col min-h-0 max-h-[48dvh] lg:max-h-none">
            {/* Tabs */}
            <div className="grid grid-cols-4 border-b border-stone-200 bg-stone-50/80 shrink-0">
              {(
                [
                  { id: 'images', label: 'Images', icon: ImageIcon },
                  { id: 'style', label: 'Style', icon: Palette },
                  { id: 'details', label: 'Details', icon: Type },
                  { id: 'sections', label: 'Sections', icon: Layers },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center justify-center gap-1.5 py-3 text-[11px] font-bold border-b-2 transition cursor-pointer ${
                      active
                        ? 'border-stone-900 text-stone-900 bg-white'
                        : 'border-transparent text-stone-500 hover:text-stone-800'
                    }`}
                  >
                    <Icon size={13} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5 text-xs">
              {activeTab === 'images' && (
                <>
                  {/* 1. PAGE BACKGROUND IMAGE */}
                  <div className="p-4 rounded-2xl border border-stone-200 bg-[#FAF8F4] space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-bold text-stone-900">Page Background Image</div>
                        <div className="text-[11px] text-stone-500">
                          Replaces the subtle outer stationery pattern
                        </div>
                      </div>
                      {custom.page_bg_image_url && (
                        <button
                          type="button"
                          onClick={() =>
                            setCustom((prev) => ({ ...prev, page_bg_image_url: '' }))
                          }
                          className="inline-flex items-center gap-1 text-[11px] text-rose-700 hover:text-rose-900 font-semibold cursor-pointer"
                        >
                          <Trash2 size={12} />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>

                    {custom.page_bg_image_url && (
                      <div className="space-y-3">
                        <img
                          src={custom.page_bg_image_url}
                          alt="Background preview"
                          className="w-full h-24 rounded-xl object-cover border border-stone-300"
                        />
                        <div className="grid grid-cols-2 gap-3">
                          <label className="space-y-1">
                            <div className="flex justify-between text-[11px] text-stone-600">
                              <span>Opacity</span>
                              <span className="font-mono">{custom.page_bg_opacity ?? 85}%</span>
                            </div>
                            <input
                              type="range"
                              min={10}
                              max={100}
                              value={custom.page_bg_opacity ?? 85}
                              onChange={(e) =>
                                setCustom((prev) => ({
                                  ...prev,
                                  page_bg_opacity: Number(e.target.value),
                                }))
                              }
                              className="w-full accent-stone-900"
                            />
                          </label>
                          <label className="space-y-1">
                            <div className="flex justify-between text-[11px] text-stone-600">
                              <span>Blur</span>
                              <span className="font-mono">{custom.page_bg_blur ?? 0}px</span>
                            </div>
                            <input
                              type="range"
                              min={0}
                              max={16}
                              value={custom.page_bg_blur ?? 0}
                              onChange={(e) =>
                                setCustom((prev) => ({
                                  ...prev,
                                  page_bg_blur: Number(e.target.value),
                                }))
                              }
                              className="w-full accent-stone-900"
                            />
                          </label>
                        </div>

                        <div className="space-y-1.5">
                          <div className="text-[11px] font-semibold text-stone-600">Tint Overlay</div>
                          <div className="grid grid-cols-4 gap-1.5">
                            {(['none', 'ivory', 'dark', 'custom'] as WeddingBgTint[]).map((tint) => (
                              <button
                                key={tint}
                                type="button"
                                onClick={() =>
                                  setCustom((prev) => ({ ...prev, page_bg_tint: tint }))
                                }
                                className={`py-1.5 rounded-lg border text-[10px] font-bold capitalize cursor-pointer ${
                                  (custom.page_bg_tint || 'none') === tint
                                    ? 'bg-stone-900 text-white border-stone-900'
                                    : 'bg-white text-stone-700 border-stone-300'
                                }`}
                              >
                                {tint}
                              </button>
                            ))}
                          </div>
                          {custom.page_bg_tint === 'custom' && (
                            <div className="flex items-center gap-2 pt-1">
                              <input
                                type="color"
                                value={custom.page_bg_tint_color || '#181615'}
                                onChange={(e) =>
                                  setCustom((prev) => ({
                                    ...prev,
                                    page_bg_tint_color: e.target.value,
                                  }))
                                }
                                className="w-8 h-8 rounded-lg border border-stone-300 cursor-pointer"
                              />
                              <span className="font-mono text-[11px] text-stone-600">
                                {custom.page_bg_tint_color || '#181615'}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-300 font-semibold text-stone-800 cursor-pointer">
                      <Upload size={13} />
                      <span>
                        {uploadingSlot === 'page_bg'
                          ? 'Optimizing & Uploading...'
                          : custom.page_bg_image_url
                          ? 'Replace Background Image'
                          : 'Upload Background Image'}
                      </span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/avif"
                        className="sr-only"
                        disabled={Boolean(uploadingSlot)}
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          e.target.value = '';
                          handleUploadSlot(f, 'page_bg');
                        }}
                      />
                    </label>
                  </div>

                  {/* 2. HERO / COUPLE PHOTO */}
                  <div className="p-4 rounded-2xl border border-stone-200 bg-[#FAF8F4] space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-bold text-stone-900">Couple / Hero Photo</div>
                        <div className="text-[11px] text-stone-500">
                          Featured portrait displayed on the invitation card
                        </div>
                      </div>
                      {custom.hero_image_url && (
                        <button
                          type="button"
                          onClick={() =>
                            setCustom((prev) => ({ ...prev, hero_image_url: '' }))
                          }
                          className="inline-flex items-center gap-1 text-[11px] text-rose-700 hover:text-rose-900 font-semibold cursor-pointer"
                        >
                          <Trash2 size={12} />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>

                    {custom.hero_image_url && (
                      <div className="space-y-3">
                        <img
                          src={custom.hero_image_url}
                          alt="Hero photo preview"
                          className="w-full h-28 rounded-xl object-cover border border-stone-300"
                        />
                        <div className="grid grid-cols-4 gap-1.5">
                          {(
                            [
                              { id: 'banner', label: 'Banner' },
                              { id: 'arch', label: 'Arch' },
                              { id: 'oval', label: 'Oval' },
                              { id: 'background', label: 'Card BG' },
                            ] as Array<{ id: WeddingHeroImageStyle; label: string }>
                          ).map((st) => (
                            <button
                              key={st.id}
                              type="button"
                              onClick={() =>
                                setCustom((prev) => ({ ...prev, hero_image_style: st.id }))
                              }
                              className={`py-1.5 rounded-lg border text-[10px] font-bold cursor-pointer ${
                                (custom.hero_image_style || 'banner') === st.id
                                  ? 'bg-stone-900 text-white border-stone-900'
                                  : 'bg-white text-stone-700 border-stone-300'
                              }`}
                            >
                              {st.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-300 font-semibold text-stone-800 cursor-pointer">
                      <Upload size={13} />
                      <span>
                        {uploadingSlot === 'hero'
                          ? 'Optimizing & Uploading...'
                          : custom.hero_image_url
                          ? 'Replace Couple Photo'
                          : 'Upload Couple Photo'}
                      </span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/avif"
                        className="sr-only"
                        disabled={Boolean(uploadingSlot)}
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          e.target.value = '';
                          handleUploadSlot(f, 'hero');
                        }}
                      />
                    </label>
                  </div>

                  {/* 3. PHOTO GALLERY (UP TO 6 PHOTOS) */}
                  <div className="p-4 rounded-2xl border border-stone-200 bg-[#FAF8F4] space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-bold text-stone-900">Photo Gallery ({gallery.length}/6)</div>
                        <div className="text-[11px] text-stone-500">
                          Shown as a clean photo strip with guest lightbox
                        </div>
                      </div>
                    </div>

                    {gallery.length > 0 && (
                      <div className="grid grid-cols-3 gap-2">
                        {gallery.map((url, idx) => (
                          <div key={`${url}-${idx}`} className="relative group rounded-xl overflow-hidden border border-stone-300 aspect-square bg-stone-200">
                            <img src={url} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={() =>
                                setCustom((prev) => ({
                                  ...prev,
                                  gallery_images: (prev.gallery_images || []).filter(
                                    (_, i) => i !== idx
                                  ),
                                }))
                              }
                              className="absolute top-1 right-1 p-1 rounded-full bg-black/70 text-white hover:bg-rose-700 cursor-pointer"
                              aria-label={`Remove gallery image ${idx + 1}`}
                            >
                              <X size={11} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {gallery.length < 6 && (
                      <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-300 font-semibold text-stone-800 cursor-pointer">
                        <Plus size={13} />
                        <span>
                          {uploadingSlot === 'gallery'
                            ? 'Uploading Photo...'
                            : 'Add Gallery Photo'}
                        </span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/avif"
                          className="sr-only"
                          disabled={Boolean(uploadingSlot)}
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            e.target.value = '';
                            handleUploadSlot(f, 'gallery');
                          }}
                        />
                      </label>
                    )}
                  </div>

                  {/* 4. OPENING COVER */}
                  <div className="p-4 rounded-2xl border border-stone-200 bg-[#FAF8F4] space-y-3">
                    <div className="font-bold text-stone-900">Opening Gate Cover</div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setCoverMode('pattern');
                          setPreviewView('cover');
                        }}
                        className={`p-2.5 rounded-xl border text-left cursor-pointer ${
                          coverMode === 'pattern'
                            ? 'border-stone-900 bg-white'
                            : 'border-stone-200 bg-white/60'
                        }`}
                      >
                        <div className="font-bold text-stone-900">Rata Pattern</div>
                        <div className="text-[10px] text-stone-500">Default door reveal</div>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCoverMode('image');
                          setPreviewView('cover');
                        }}
                        className={`p-2.5 rounded-xl border text-left cursor-pointer ${
                          coverMode === 'image'
                            ? 'border-stone-900 bg-white'
                            : 'border-stone-200 bg-white/60'
                        }`}
                      >
                        <div className="font-bold text-stone-900">Cover Photo</div>
                        <div className="text-[10px] text-stone-500">Custom photo gate</div>
                      </button>
                    </div>
                    {coverMode === 'image' && (
                      <div className="space-y-2.5">
                        {coverImageUrl && (
                          <img
                            src={coverImageUrl}
                            alt="Opening cover preview"
                            className="w-full h-24 rounded-xl object-cover border border-stone-300"
                          />
                        )}
                        <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-300 font-semibold text-stone-800 cursor-pointer">
                          <Upload size={13} />
                          <span>
                            {uploadingSlot === 'cover'
                              ? 'Uploading Cover...'
                              : coverImageUrl
                              ? 'Replace Cover Photo'
                              : 'Upload Cover Photo'}
                          </span>
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp,image/avif"
                            className="sr-only"
                            disabled={Boolean(uploadingSlot)}
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              e.target.value = '';
                              handleUploadSlot(f, 'cover');
                            }}
                          />
                        </label>
                      </div>
                    )}
                  </div>
                </>
              )}

              {activeTab === 'style' && (
                <>
                  {/* Base Theme Preset */}
                  <div className="space-y-2">
                    <label className="block font-bold text-stone-800">Base Stationery Theme</label>
                    <div className="grid grid-cols-2 gap-2">
                      {WEDDING_THEMES.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setDesignTheme(t.id)}
                          className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                            designTheme === t.id
                              ? 'border-stone-900 bg-[#FAF8F4]'
                              : 'border-stone-200 bg-white hover:border-stone-300'
                          }`}
                        >
                          <div className="font-serif font-bold text-stone-900">{t.name}</div>
                          <div className="text-[10px] text-stone-500 line-clamp-1">{t.subtitle}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Heading Font */}
                  <div className="space-y-2">
                    <label className="block font-bold text-stone-800">Couple Names Font</label>
                    <div className="grid grid-cols-2 gap-2">
                      {WEDDING_HEADING_FONTS.map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setCustom((prev) => ({ ...prev, heading_font: f.id }))}
                          className={`p-2.5 rounded-xl border text-center cursor-pointer ${
                            (custom.heading_font || 'serif') === f.id
                              ? 'border-stone-900 bg-[#FAF8F4]'
                              : 'border-stone-200 bg-white'
                          }`}
                        >
                          <div className={`text-base ${f.className} text-stone-900`}>A &amp; B</div>
                          <div className="text-[10px] text-stone-500">{f.label}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Custom Eyebrow Text */}
                  <div className="space-y-1.5">
                    <label className="block font-bold text-stone-800">Top Eyebrow Text</label>
                    <input
                      type="text"
                      maxLength={80}
                      value={custom.eyebrow_text || ''}
                      onChange={(e) =>
                        setCustom((prev) => ({ ...prev, eyebrow_text: e.target.value }))
                      }
                      placeholder="Together With Their Families"
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-xs text-stone-900"
                    />
                  </div>

                  {/* Accent Color */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="font-bold text-stone-800">Accent Color</label>
                      {custom.accent_color && (
                        <button
                          type="button"
                          onClick={() => setCustom((prev) => ({ ...prev, accent_color: '' }))}
                          className="text-[10px] text-stone-500 hover:text-stone-900 underline cursor-pointer"
                        >
                          Reset
                        </button>
                      )}
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      {LUXURY_ACCENT_SWATCHES.map((hex) => (
                        <button
                          key={hex}
                          type="button"
                          onClick={() => setCustom((prev) => ({ ...prev, accent_color: hex }))}
                          className={`w-7 h-7 rounded-full border-2 cursor-pointer ${
                            custom.accent_color === hex ? 'border-stone-900 scale-110' : 'border-stone-200'
                          }`}
                          style={{ backgroundColor: hex }}
                          aria-label={`Accent ${hex}`}
                        />
                      ))}
                      <input
                        type="color"
                        value={custom.accent_color || '#B6893B'}
                        onChange={(e) =>
                          setCustom((prev) => ({ ...prev, accent_color: e.target.value }))
                        }
                        className="w-8 h-8 rounded-lg border border-stone-300 cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Card Background Color */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="font-bold text-stone-800">Card Surface Color</label>
                      {custom.card_bg_color && (
                        <button
                          type="button"
                          onClick={() => setCustom((prev) => ({ ...prev, card_bg_color: '' }))}
                          className="text-[10px] text-stone-500 hover:text-stone-900 underline cursor-pointer"
                        >
                          Reset
                        </button>
                      )}
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      {LUXURY_SURFACE_SWATCHES.map((hex) => (
                        <button
                          key={hex}
                          type="button"
                          onClick={() => setCustom((prev) => ({ ...prev, card_bg_color: hex }))}
                          className={`w-7 h-7 rounded-full border-2 cursor-pointer ${
                            custom.card_bg_color === hex ? 'border-amber-500 scale-110' : 'border-stone-300'
                          }`}
                          style={{ backgroundColor: hex }}
                          aria-label={`Surface ${hex}`}
                        />
                      ))}
                      <input
                        type="color"
                        value={custom.card_bg_color || '#FAF6EE'}
                        onChange={(e) =>
                          setCustom((prev) => ({ ...prev, card_bg_color: e.target.value }))
                        }
                        className="w-8 h-8 rounded-lg border border-stone-300 cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Heading Color */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="font-bold text-stone-800">Couple Names Color</label>
                      {custom.heading_color && (
                        <button
                          type="button"
                          onClick={() => setCustom((prev) => ({ ...prev, heading_color: '' }))}
                          className="text-[10px] text-stone-500 hover:text-stone-900 underline cursor-pointer"
                        >
                          Reset
                        </button>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={custom.heading_color || '#181615'}
                        onChange={(e) =>
                          setCustom((prev) => ({ ...prev, heading_color: e.target.value }))
                        }
                        className="w-8 h-8 rounded-lg border border-stone-300 cursor-pointer"
                      />
                      <span className="font-mono text-[11px] text-stone-600">
                        {custom.heading_color || 'Theme Default'}
                      </span>
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'details' && (
                <div className="space-y-3">
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Couple Names</label>
                    <input
                      type="text"
                      value={coupleNames}
                      onChange={(e) => setCoupleNames(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-xs text-stone-900"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block font-semibold text-stone-700 mb-1">Event Date</label>
                      <input
                        type="text"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-xs text-stone-900"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-stone-700 mb-1">Event Time</label>
                      <input
                        type="text"
                        value={eventTime}
                        onChange={(e) => setEventTime(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-xs text-stone-900"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Venue Name</label>
                    <input
                      type="text"
                      value={venueName}
                      onChange={(e) => setVenueName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-xs text-stone-900"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Venue Address</label>
                    <input
                      type="text"
                      value={venueAddress}
                      onChange={(e) => setVenueAddress(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-xs text-stone-900"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Google Maps Link</label>
                    <input
                      type="url"
                      value={venueMapUrl}
                      onChange={(e) => setVenueMapUrl(e.target.value)}
                      placeholder="https://maps.google.com/..."
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-xs text-stone-900"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Dress Code</label>
                    <input
                      type="text"
                      value={dressCode}
                      onChange={(e) => setDressCode(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-xs text-stone-900"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-stone-700 mb-1">Welcome Message</label>
                    <textarea
                      rows={4}
                      value={welcomeMessage}
                      onChange={(e) => setWelcomeMessage(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-xs text-stone-900"
                    />
                  </div>
                </div>
              )}

              {activeTab === 'sections' && (
                <div className="space-y-2.5">
                  {(
                    [
                      {
                        label: 'Show Wedding Day Schedule',
                        desc: 'Displays the order of events timeline',
                        checked: custom.show_schedule !== false,
                        toggle: (v: boolean) => setCustom((prev) => ({ ...prev, show_schedule: v })),
                      },
                      {
                        label: 'Show Venue & Google Map',
                        desc: 'Displays address, directions button & map',
                        checked: custom.show_venue_map !== false,
                        toggle: (v: boolean) => setCustom((prev) => ({ ...prev, show_venue_map: v })),
                      },
                      {
                        label: 'Show Dress Code',
                        desc: 'Displays attire guidance block',
                        checked: custom.show_dress_code !== false,
                        toggle: (v: boolean) => setCustom((prev) => ({ ...prev, show_dress_code: v })),
                      },
                      {
                        label: 'Show Photo Gallery',
                        desc: 'Shows uploaded engagement photos strip',
                        checked: custom.show_gallery !== false,
                        toggle: (v: boolean) => setCustom((prev) => ({ ...prev, show_gallery: v })),
                      },
                      {
                        label: 'Enable Dietary Preference Dropdown',
                        desc: 'Asks guests for Meat / Fish / Veg / Vegan in RSVP',
                        checked: dietaryEnabled,
                        toggle: (v: boolean) => setDietaryEnabled(v),
                      },
                    ] as const
                  ).map((item) => (
                    <label
                      key={item.label}
                      className="flex items-start justify-between gap-3 p-3.5 rounded-xl border border-stone-200 bg-[#FAF8F4] cursor-pointer"
                    >
                      <div>
                        <div className="font-bold text-stone-900">{item.label}</div>
                        <div className="text-[11px] text-stone-500">{item.desc}</div>
                      </div>
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={(e) => item.toggle(e.target.checked)}
                        className="mt-1 w-4 h-4 accent-stone-900 cursor-pointer shrink-0"
                      />
                    </label>
                  ))}

                  <button
                    type="button"
                    onClick={() => setCustom(normalizeWeddingCustomization({}))}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 font-semibold cursor-pointer mt-2"
                  >
                    <RotateCcw size={13} />
                    <span>Reset All Custom Styles &amp; Images</span>
                  </button>
                </div>
              )}

              {error && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700">
                  {error}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Live Preview */}
          <div className="flex-1 min-h-0 bg-stone-200/80 flex flex-col overflow-hidden">
            {/* Preview Toolbar */}
            <div className="px-4 py-2.5 border-b border-stone-300 bg-stone-100 flex items-center justify-between gap-2 shrink-0">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-stone-700">
                <Eye size={13} />
                <span>Live Preview</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="inline-flex rounded-lg bg-white border border-stone-300 p-0.5">
                  <button
                    type="button"
                    onClick={() => setPreviewView('page')}
                    className={`px-2.5 py-1 rounded-md text-[10px] font-bold cursor-pointer ${
                      previewView === 'page' ? 'bg-stone-900 text-white' : 'text-stone-600'
                    }`}
                  >
                    Page
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewView('cover')}
                    className={`px-2.5 py-1 rounded-md text-[10px] font-bold cursor-pointer ${
                      previewView === 'cover' ? 'bg-stone-900 text-white' : 'text-stone-600'
                    }`}
                  >
                    Cover
                  </button>
                </div>

                <div className="hidden sm:inline-flex rounded-lg bg-white border border-stone-300 p-0.5">
                  <button
                    type="button"
                    onClick={() => setPreviewViewport('mobile')}
                    className={`p-1 rounded-md cursor-pointer ${
                      previewViewport === 'mobile' ? 'bg-stone-900 text-white' : 'text-stone-600'
                    }`}
                    aria-label="Mobile preview"
                  >
                    <Smartphone size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewViewport('desktop')}
                    className={`p-1 rounded-md cursor-pointer ${
                      previewViewport === 'desktop' ? 'bg-stone-900 text-white' : 'text-stone-600'
                    }`}
                    aria-label="Desktop preview"
                  >
                    <Monitor size={13} />
                  </button>
                </div>
              </div>
            </div>

            {/* Preview Viewport Canvas */}
            <div className="flex-1 overflow-y-auto p-3 sm:p-5 flex justify-center items-start">
              <div
                className={`relative rounded-2xl overflow-hidden shadow-2xl border border-stone-300 transition-all duration-300 ${
                  previewViewport === 'mobile' ? 'w-full max-w-[350px]' : 'w-full max-w-[680px]'
                } ${spec.pageBg} ${spec.headingText}`}
              >
                {/* Live Background Layer */}
                {custom.page_bg_image_url ? (
                  <>
                    <img
                      src={custom.page_bg_image_url}
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                      style={{
                        opacity: (custom.page_bg_opacity ?? 85) / 100,
                        filter: custom.page_bg_blur ? `blur(${custom.page_bg_blur}px)` : undefined,
                      }}
                    />
                    {previewTintOverlay && (
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{ backgroundColor: previewTintOverlay }}
                      />
                    )}
                  </>
                ) : (
                  <div
                    aria-hidden="true"
                    style={{ ...patternStyle, opacity: spec.isDark ? 0.35 : 0.25 }}
                    className="absolute inset-0 pointer-events-none"
                  />
                )}

                {previewView === 'cover' ? (
                  /* Cover Gate Preview */
                  <div className="relative z-10 min-h-[460px] flex flex-col items-center justify-center p-8 text-center">
                    {coverMode === 'image' && coverImageUrl ? (
                      <>
                        <img
                          src={coverImageUrl}
                          alt="Opening cover preview"
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/45" />
                      </>
                    ) : (
                      <div
                        style={{ ...patternStyle }}
                        className={`absolute inset-0 ${spec.curtainBg}`}
                      />
                    )}
                    <div className="relative z-10 space-y-3 text-white bg-black/30 backdrop-blur-xs rounded-2xl px-6 py-7 border border-white/25">
                      <div className="text-[10px] uppercase tracking-[0.26em] opacity-85">
                        {eyebrowLabel}
                      </div>
                      <div className={`text-3xl font-bold leading-tight ${headingFontClass}`}>
                        {coupleNames || 'Couple Names'}
                      </div>
                      <div className="text-[11px] opacity-85">
                        {[eventDate, venueName].filter(Boolean).join(' • ') || 'Wedding Invitation'}
                      </div>
                      <div className="pt-2">
                        <span className="inline-block px-5 py-2 rounded-full bg-[#F5E8C7] text-stone-900 text-[10px] font-bold uppercase tracking-widest">
                          Tap to Open
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Full Invitation Page Preview */
                  <div className="relative z-10 p-4 sm:p-6 space-y-4">
                    {/* Hero Card */}
                    <div
                      className={`relative ${spec.paperBg} border ${spec.paperBorder} p-2.5 shadow-lg overflow-hidden`}
                      style={cardSurfaceStyle}
                    >
                      {custom.hero_image_url && custom.hero_image_style === 'background' && (
                        <>
                          <img
                            src={custom.hero_image_url}
                            alt=""
                            className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
                          />
                        </>
                      )}
                      <StationeryCornerFlourishes spec={spec} />

                      <div className={`relative z-10 border ${spec.paperInnerRule} px-4 py-6 text-center space-y-3.5`}>
                        {custom.hero_image_url && custom.hero_image_style !== 'background' && (
                          <div className="flex justify-center">
                            <img
                              src={custom.hero_image_url}
                              alt="Couple portrait"
                              className={
                                custom.hero_image_style === 'arch'
                                  ? 'w-32 h-40 object-cover rounded-t-full border border-[#C5A467]/50 shadow-sm'
                                  : custom.hero_image_style === 'oval'
                                  ? 'w-28 h-36 object-cover rounded-full border border-[#C5A467]/50 shadow-sm'
                                  : 'w-full h-36 object-cover rounded-md border border-[#C5A467]/30'
                              }
                            />
                          </div>
                        )}

                        <StationeryCrestOrnament
                          kind={spec.ornament}
                          className={`mx-auto ${spec.accentText}`}
                        />

                        <div
                          className={`text-[9px] font-semibold uppercase tracking-[0.26em] ${spec.accentText}`}
                          style={accentStyle}
                        >
                          {eyebrowLabel}
                        </div>

                        <div
                          className={`text-2xl sm:text-3xl font-bold leading-tight ${headingFontClass}`}
                          style={headingStyle}
                        >
                          {coupleNames || 'Couple Names'}
                        </div>

                        {(eventDate || eventTime) && (
                          <div className={`inline-flex items-center gap-1.5 px-3 py-1 border text-[10px] font-medium ${spec.pillClass}`}>
                            <Calendar size={11} />
                            <span>{[eventDate, eventTime].filter(Boolean).join(' • ')}</span>
                          </div>
                        )}

                        {welcomeMessage && (
                          <p className={`text-[11px] leading-relaxed max-w-sm mx-auto ${spec.bodyText}`}>
                            {welcomeMessage}
                          </p>
                        )}

                        <div className="pt-1">
                          <span
                            className={`inline-flex items-center gap-1.5 px-4 py-2 text-[10px] font-bold uppercase tracking-widest ${spec.primaryBtn}`}
                            style={primaryBtnStyle}
                          >
                            Find Table &amp; RSVP
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Gallery Preview */}
                    {custom.show_gallery !== false && gallery.length > 0 && (
                      <div className={`${spec.paperBg} border ${spec.paperBorder} p-4 shadow-md space-y-2.5`} style={cardSurfaceStyle}>
                        <div className={`text-[9px] font-bold uppercase tracking-[0.24em] text-center ${spec.accentText}`} style={accentStyle}>
                          Captured Moments
                        </div>
                        <div className="grid grid-cols-3 gap-1.5">
                          {gallery.map((url, idx) => (
                            <img
                              key={`${url}-${idx}`}
                              src={url}
                              alt=""
                              className="w-full aspect-square object-cover rounded-md border border-black/10"
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Schedule Preview */}
                    {custom.show_schedule !== false && (
                      <div className={`${spec.paperBg} border ${spec.paperBorder} p-4 shadow-md space-y-2`} style={cardSurfaceStyle}>
                        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em]" style={accentStyle}>
                          <Clock size={11} />
                          <span>Order of Events</span>
                        </div>
                        {(wedding.schedule || []).slice(0, 2).map((item, idx) => (
                          <div key={idx} className="flex gap-2.5 text-[10px]">
                            <span className="font-mono font-semibold shrink-0" style={accentStyle}>
                              {item.time}
                            </span>
                            <span className="font-serif font-bold">{item.title}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Venue & Dress Code Preview */}
                    {(custom.show_venue_map !== false || custom.show_dress_code !== false) && (
                      <div className={`${spec.paperBg} border ${spec.paperBorder} p-4 shadow-md space-y-2 text-[10px]`} style={cardSurfaceStyle}>
                        {custom.show_venue_map !== false && (venueName || venueAddress) && (
                          <div className="flex items-start gap-2">
                            <MapPin size={12} className="shrink-0 mt-0.5" style={accentStyle} />
                            <div>
                              <div className="font-serif font-bold text-xs">{venueName}</div>
                              <div className={spec.mutedText}>{venueAddress}</div>
                            </div>
                          </div>
                        )}
                        {custom.show_dress_code !== false && dressCode && (
                          <div className="flex items-center gap-2">
                            <Shirt size={12} className="shrink-0" style={accentStyle} />
                            <span>Dress Code: {dressCode}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Save Bar */}
        <div className="px-5 py-3 border-t border-stone-200 bg-stone-50 flex items-center justify-between gap-3 shrink-0">
          <div className="text-[11px] text-stone-500 hidden sm:block">
            Images are automatically optimized &amp; CDN-cached so guest links stay fast.
          </div>
          <div className="flex items-center gap-2.5 ml-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-stone-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || Boolean(uploadingSlot)}
              className="px-6 py-2 rounded-xl bg-[#0F261F] hover:bg-[#17382E] text-[#E3C587] text-xs font-bold cursor-pointer disabled:opacity-60"
            >
              {saving ? 'Saving Page...' : 'Save Customization'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
