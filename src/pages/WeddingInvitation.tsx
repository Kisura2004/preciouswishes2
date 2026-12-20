import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Calendar,
  CalendarPlus,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  Heart,
  Lock,
  MapPin,
  RotateCcw,
  Search,
  Shirt,
  Users,
  Utensils,
  X,
  XCircle,
} from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import {
  DIETARY_OPTIONS,
  getWeddingHeadingFontClass,
  normalizeWeddingCustomization,
  validateWeddingSlug,
  WeddingRecord,
  WeddingRsvpStatus,
} from '../lib/weddingTypes';
import {
  getPatternCssStyle,
  getStationerySpec,
  StationeryCornerFlourishes,
  StationeryCrestOrnament,
  WeddingOpeningCurtain,
} from '../components/weddings/WeddingStationery';

interface PublicGuestMatch {
  id: string;
  full_name: string;
  table_number: string;
  seat_count: number;
  guest_group: string;
  rsvp_status: WeddingRsvpStatus;
  attending_count: number;
  dietary_notes: string;
  guest_message: string;
}

const EMPTY_WEDDING_SCHEMA: Array<Record<string, any>> = [];
const DEFAULT_WEDDING_OG_IMAGE = 'https://preciouswishes.com/assets/weddings/kandyan-couple-cartoon.webp';

function safeHttpUrl(raw?: string | null): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    // Reject non-URL / javascript: payloads
  }
  return '';
}

function inferImageMimeType(url: string): string {
  const clean = url.split('?')[0].toLowerCase();
  if (clean.endsWith('.jpg') || clean.endsWith('.jpeg')) return 'image/jpeg';
  if (clean.endsWith('.png')) return 'image/png';
  if (clean.endsWith('.avif')) return 'image/avif';
  return 'image/webp';
}

function buildGoogleMapsEmbedUrl(
  venueMapUrl?: string | null,
  venueName?: string | null,
  venueAddress?: string | null
): string {
  const rawUrl = safeHttpUrl(venueMapUrl);
  const fallbackQuery = [venueName, venueAddress].filter(Boolean).join(', ').trim();

  if (rawUrl) {
    if (/\/maps\/embed/i.test(rawUrl) || /[?&]output=embed\b/i.test(rawUrl)) {
      return rawUrl;
    }
    const coordMatch = /@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/.exec(rawUrl);
    if (coordMatch) {
      return `https://maps.google.com/maps?q=${coordMatch[1]},${coordMatch[2]}&z=15&output=embed`;
    }
    try {
      const parsed = new URL(rawUrl);
      const qParam = parsed.searchParams.get('q') || parsed.searchParams.get('query');
      if (qParam) {
        return `https://maps.google.com/maps?q=${encodeURIComponent(qParam)}&output=embed`;
      }
      const placeMatch = /\/maps\/place\/([^/]+)/.exec(parsed.pathname);
      if (placeMatch && placeMatch[1]) {
        const placeName = decodeURIComponent(placeMatch[1].replace(/\+/g, ' '));
        return `https://maps.google.com/maps?q=${encodeURIComponent(placeName)}&output=embed`;
      }
    } catch {
      // Fall back to venue name / address query
    }
  }

  if (fallbackQuery) {
    return `https://maps.google.com/maps?q=${encodeURIComponent(fallbackQuery)}&output=embed`;
  }
  return '';
}

function parseWeddingCalendarRange(
  eventDate?: string | null,
  eventTime?: string | null
): {
  start: Date;
  end: Date;
} {
  const now = new Date();
  let hours = 16;
  let minutes = 0;

  const rawTime = (eventTime || '').trim();
  if (rawTime) {
    const timeMatch = /(\d{1,2})(?:[:.](\d{2}))?\s*(a\.?m\.?|p\.?m\.?)?/i.exec(rawTime);
    if (timeMatch) {
      let h = parseInt(timeMatch[1], 10);
      const m = timeMatch[2] ? parseInt(timeMatch[2], 10) : 0;
      const meridiem = (timeMatch[3] || '').replace(/\./g, '').toLowerCase();
      if (meridiem === 'pm' && h < 12) h += 12;
      else if (meridiem === 'am' && h === 12) h = 0;
      if (h >= 0 && h <= 23 && m >= 0 && m <= 59) {
        hours = h;
        minutes = m;
      }
    }
  }

  const rawDate = (eventDate || '').trim();
  let start: Date | null = null;

  if (rawDate) {
    const isoMatch = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(rawDate);
    if (isoMatch) {
      start = new Date(
        parseInt(isoMatch[1], 10),
        parseInt(isoMatch[2], 10) - 1,
        parseInt(isoMatch[3], 10),
        hours,
        minutes,
        0
      );
    } else {
      const cleaned = rawDate
        .replace(/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b,?/gi, ' ')
        .replace(/\b(\d{1,2})(st|nd|rd|th)\b/gi, '$1')
        .replace(/\s+/g, ' ')
        .trim();

      const hasYear = /\b(19|20)\d{2}\b/.test(cleaned);
      const candidateStr = hasYear ? cleaned : `${cleaned} ${now.getFullYear()}`;
      const parsed = new Date(candidateStr);
      if (!Number.isNaN(parsed.getTime())) {
        if (!hasYear) {
          const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
          if (parsed < todayStart) {
            parsed.setFullYear(now.getFullYear() + 1);
          }
        }
        start = new Date(
          parsed.getFullYear(),
          parsed.getMonth(),
          parsed.getDate(),
          hours,
          minutes,
          0
        );
      }
    }
  }

  if (!start || Number.isNaN(start.getTime())) {
    start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours, minutes, 0);
  }

  const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);
  return { start, end };
}

function formatIcsLocalDateTime(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    `${date.getFullYear()}` +
    `${pad(date.getMonth() + 1)}` +
    `${pad(date.getDate())}T` +
    `${pad(date.getHours())}` +
    `${pad(date.getMinutes())}` +
    `${pad(date.getSeconds())}`
  );
}

function escapeIcsText(val: string): string {
  return val
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export default function WeddingInvitation() {
  const { coupleSlug } = useParams<{ coupleSlug: string }>();

  const preloadedWedding = useMemo<WeddingRecord | null>(() => {
    if (typeof window === 'undefined') return null;
    const pre = (window as any).__PW_WEDDING__ as WeddingRecord | undefined;
    if (!pre || !coupleSlug) return null;
    const normalized = validateWeddingSlug(coupleSlug);
    return normalized.valid && pre.slug === normalized.slug ? pre : null;
  }, [coupleSlug]);

  const [wedding, setWedding] = useState<WeddingRecord | null>(preloadedWedding);
  const [loading, setLoading] = useState<boolean>(!preloadedWedding);
  const [pausedCoupleNames, setPausedCoupleNames] = useState<string | null>(null);
  const [notFoundState, setNotFoundState] = useState<boolean>(false);
  const [isOpened, setIsOpened] = useState<boolean>(false);
  const [isRevealing, setIsRevealing] = useState<boolean>(false);
  const [curtainKey, setCurtainKey] = useState<number>(0);
  const mainSuiteRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = mainSuiteRef.current as (HTMLElement & { inert?: boolean }) | null;
    if (el && 'inert' in el) {
      el.inert = !isOpened && !loading && !notFoundState && pausedCoupleNames === null;
    }
  }, [isOpened, loading, notFoundState, pausedCoupleNames]);

  // Guest Search & RSVP State
  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [guestMatches, setGuestMatches] = useState<PublicGuestMatch[]>([]);
  const [selectedGuest, setSelectedGuest] = useState<PublicGuestMatch | null>(null);

  // Selected Guest RSVP Form Fields
  const [rsvpStatus, setRsvpStatus] = useState<'attending' | 'declined'>('attending');
  const [attendingCount, setAttendingCount] = useState<number>(1);
  const [dietaryNotes, setDietaryNotes] = useState<string>('');
  const [guestMessage, setGuestMessage] = useState<string>('');
  const [savingRsvp, setSavingRsvp] = useState<boolean>(false);
  const [rsvpError, setRsvpError] = useState<string>('');
  const [rsvpConfirmed, setRsvpConfirmed] = useState<boolean>(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  useEffect(() => {
    (window as any).__PW_DISABLE_ADSENSE__ = true;
  }, []);

  useEffect(() => {
    if (!coupleSlug) {
      setNotFoundState(true);
      setLoading(false);
      return;
    }

    const check = validateWeddingSlug(coupleSlug);
    if (!check.valid) {
      setNotFoundState(true);
      setLoading(false);
      return;
    }

    if (preloadedWedding && preloadedWedding.slug === check.slug) {
      setWedding(preloadedWedding);
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);
    setNotFoundState(false);
    setPausedCoupleNames(null);

    fetch(`/api/weddings/rsvp?mode=wedding&slug=${encodeURIComponent(check.slug)}`)
      .then(async (res) => {
        if (!active) return;
        const data = await res.json().catch(() => ({}));
        if (res.status === 403 && data?.status === 'paused') {
          setPausedCoupleNames(data.couple_names || '');
          setWedding(null);
          return;
        }
        if (!res.ok) {
          setNotFoundState(true);
          setWedding(null);
          return;
        }
        if (data?.wedding) {
          setWedding(data.wedding);
        } else {
          setNotFoundState(true);
        }
      })
      .catch(() => {
        if (active) setNotFoundState(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [coupleSlug, preloadedWedding]);

  const hasCustomCoverOg = Boolean(
    wedding && wedding.cover_mode === 'image' && wedding.cover_image_url
  );
  const resolvedOgImage = hasCustomCoverOg
    ? wedding!.cover_image_url!
    : DEFAULT_WEDDING_OG_IMAGE;

  useDocumentMetadata({
    title: wedding
      ? `${wedding.couple_names} — Wedding Invitation`
      : 'Private Wedding Invitation',
    rawTitle: true,
    description: wedding
      ? `You are warmly invited to celebrate the wedding of ${wedding.couple_names}${
          wedding.event_date ? ` on ${wedding.event_date}` : ''
        }.`
      : 'Private digital wedding invitation and guest table RSVP.',
    rawDescription: true,
    ogImage: resolvedOgImage,
    ogImageWidth: hasCustomCoverOg ? 0 : 1200,
    ogImageHeight: hasCustomCoverOg ? 0 : 896,
    ogImageType: hasCustomCoverOg ? inferImageMimeType(resolvedOgImage) : 'image/webp',
    ogImageAlt: wedding
      ? `${wedding.couple_names} — Wedding Invitation`
      : 'Private Wedding Invitation',
    siteName: 'PreciousWeddings',
    author: 'PreciousWeddings',
    structuredData: EMPTY_WEDDING_SCHEMA,
    noindex: true,
  });

  const handleSearchGuests = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wedding) return;

    const cleanQ = searchQuery.trim();
    setSearchError('');
    if (cleanQ.length < 2) {
      setSearchError('Please enter at least 2 characters of your name.');
      return;
    }

    setSearching(true);
    setHasSearched(true);
    setRsvpConfirmed(false);
    setRsvpError('');

    try {
      const res = await fetch(
        `/api/weddings/rsvp?slug=${encodeURIComponent(wedding.slug)}&q=${encodeURIComponent(cleanQ)}`
      );
      const data = await res.json();
      if (!res.ok) {
        setSearchError(data.error || 'Could not search guest list.');
        setGuestMatches([]);
      } else {
        setGuestMatches(Array.isArray(data.guests) ? data.guests : []);
      }
    } catch {
      setSearchError('Network error while checking guest table.');
      setGuestMatches([]);
    } finally {
      setSearching(false);
    }
  };

  const handleSelectGuest = (guest: PublicGuestMatch) => {
    setSelectedGuest(guest);
    setRsvpConfirmed(false);
    setRsvpError('');
    setRsvpStatus(guest.rsvp_status === 'declined' ? 'declined' : 'attending');
    setAttendingCount(
      guest.rsvp_status === 'attending' && guest.attending_count > 0
        ? Math.min(guest.seat_count, guest.attending_count)
        : guest.seat_count
    );
    setDietaryNotes(guest.dietary_notes || '');
    setGuestMessage(guest.guest_message || '');
  };

  const handleSubmitRsvp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wedding || !selectedGuest) return;

    setSavingRsvp(true);
    setRsvpError('');

    try {
      const res = await fetch('/api/weddings/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: wedding.slug,
          weddingId: wedding.id,
          guestId: selectedGuest.id,
          rsvpStatus,
          attendingCount: rsvpStatus === 'attending' ? attendingCount : 0,
          dietaryNotes: wedding.dietary_enabled === false ? '' : dietaryNotes,
          guestMessage,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setRsvpError(data.error || 'Could not save your RSVP. Please try again.');
        return;
      }

      if (data.guest) {
        setSelectedGuest(data.guest);
        setGuestMatches((prev) =>
          prev.map((g) => (g.id === data.guest.id ? data.guest : g))
        );
      }
      setRsvpConfirmed(true);
    } catch {
      setRsvpError('Network error while saving your RSVP.');
    } finally {
      setSavingRsvp(false);
    }
  };

  if (pausedCoupleNames !== null) {
    return (
      <div className="min-h-screen bg-[#FAF7F1] text-stone-900 flex items-center justify-center p-6 font-sans">
        <div className="max-w-md w-full border border-[#B6893B]/50 bg-[#FFFDF8] p-8 sm:p-10 text-center space-y-5">
          <div className="w-11 h-11 rounded-full bg-[#FAF5EA] border border-[#B6893B]/45 text-[#6A1627] mx-auto flex items-center justify-center">
            <Lock size={18} />
          </div>
          <div className="space-y-2">
            <div className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8B6B2E]">
              Private Wedding Portal
            </div>
            <h1 className="text-2xl font-serif font-bold text-stone-900">
              {pausedCoupleNames
                ? `${pausedCoupleNames} Invitation Paused`
                : 'Wedding Invitation Currently Private'}
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              This wedding invitation is currently paused by the hosts. Please contact the couple directly for seating or schedule details.
            </p>
          </div>
          <div className="pt-2">
            <Link
              to="/weddings"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6A1627] hover:underline"
            >
              PreciousWeddings
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (notFoundState) {
    return (
      <div className="min-h-screen bg-[#FAF7F1] text-stone-900 flex items-center justify-center p-6 font-sans">
        <div className="max-w-md w-full border border-stone-300 bg-white p-8 sm:p-10 text-center space-y-5">
          <div className="w-11 h-11 rounded-full bg-[#FAF6EE] border border-[#C5A467]/45 text-[#8B6B2E] mx-auto flex items-center justify-center">
            <Heart size={18} />
          </div>
          <div className="space-y-2">
            <div className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8B6B2E]">
              Wedding Guest Directory
            </div>
            <h1 className="text-2xl font-serif font-bold text-stone-900">
              Wedding Invitation Not Found
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              We could not find an active wedding invitation at this address. Please check the private invitation URL shared by the couple.
            </p>
          </div>
          <div className="pt-2">
            <Link
              to="/weddings"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#5A1221] hover:bg-[#420C17] text-[#F5E3B3] text-xs font-semibold tracking-wider uppercase transition"
            >
              Explore Weddings Studio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (loading || !wedding) {
    return (
      <div className="min-h-screen bg-[#FAF7F1] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#B6893B] border-t-transparent animate-spin" />
        <p className="mt-4 text-[11px] font-serif tracking-[0.22em] uppercase text-stone-500">
          Loading Stationery...
        </p>
      </div>
    );
  }

  const spec = getStationerySpec(wedding.design_theme);
  const patternBackdropStyle = getPatternCssStyle(spec);
  const isLeftAlignedEditorial = wedding.design_theme === 'editorial-minimal';
  const custom = normalizeWeddingCustomization(wedding.customization);
  const headingFontClass = getWeddingHeadingFontClass(custom.heading_font);
  const galleryImages = (custom.gallery_images || []).filter(Boolean);
  const cardSurfaceStyle: React.CSSProperties = custom.card_bg_color
    ? { backgroundColor: custom.card_bg_color }
    : {};
  const accentTextStyle: React.CSSProperties = custom.accent_color
    ? { color: custom.accent_color }
    : {};
  const headingTextStyle: React.CSSProperties = custom.heading_color
    ? { color: custom.heading_color }
    : {};
  const primaryBtnStyle: React.CSSProperties = custom.accent_color
    ? { backgroundColor: custom.accent_color, color: '#FFFFFF', borderColor: custom.accent_color }
    : {};
  const bgTintOverlay = custom.page_bg_image_url
    ? custom.page_bg_tint === 'ivory'
      ? 'rgba(250, 246, 238, 0.58)'
      : custom.page_bg_tint === 'dark'
      ? 'rgba(18, 16, 14, 0.55)'
      : custom.page_bg_tint === 'custom'
      ? `${custom.page_bg_tint_color || '#181615'}88`
      : ''
    : '';
  const eyebrowLabel = custom.eyebrow_text || 'Together With Their Families';

  const mapsHref =
    safeHttpUrl(wedding.venue_map_url) ||
    (wedding.venue_name || wedding.venue_address
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          [wedding.venue_name, wedding.venue_address].filter(Boolean).join(', ')
        )}`
      : '');
  const mapsEmbedUrl = buildGoogleMapsEmbedUrl(
    wedding.venue_map_url,
    wedding.venue_name,
    wedding.venue_address
  );

  const calendarRange = parseWeddingCalendarRange(wedding.event_date, wedding.event_time);
  const eventLocation = [wedding.venue_name, wedding.venue_address].filter(Boolean).join(', ');
  const calendarTitle = `${wedding.couple_names} — Wedding Celebration`;
  const calendarDetails = [
    wedding.welcome_message,
    wedding.dress_code ? `Dress Code: ${wedding.dress_code}` : '',
    mapsHref ? `Directions: ${mapsHref}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');
  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    calendarTitle
  )}&dates=${formatIcsLocalDateTime(calendarRange.start)}/${formatIcsLocalDateTime(
    calendarRange.end
  )}${eventLocation ? `&location=${encodeURIComponent(eventLocation)}` : ''}${
    calendarDetails ? `&details=${encodeURIComponent(calendarDetails)}` : ''
  }`;

  const handleSaveToCalendar = () => {
    const pageUrl = typeof window !== 'undefined' ? window.location.href : '';
    const fullDesc = [calendarDetails, pageUrl ? `Invitation: ${pageUrl}` : '']
      .filter(Boolean)
      .join('\n\n');
    const icsLines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//PreciousWishes//Wedding Invitation//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:${wedding.id}@preciouswishes.com`,
      `DTSTAMP:${formatIcsLocalDateTime(new Date())}`,
      `DTSTART:${formatIcsLocalDateTime(calendarRange.start)}`,
      `DTEND:${formatIcsLocalDateTime(calendarRange.end)}`,
      `SUMMARY:${escapeIcsText(calendarTitle)}`,
      eventLocation ? `LOCATION:${escapeIcsText(eventLocation)}` : '',
      fullDesc ? `DESCRIPTION:${escapeIcsText(fullDesc)}` : '',
      pageUrl ? `URL:${pageUrl}` : '',
      'END:VEVENT',
      'END:VCALENDAR',
    ]
      .filter(Boolean)
      .join('\r\n');

    const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${wedding.slug}-wedding.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`min-h-screen ${spec.pageBg} ${spec.headingText} font-sans relative overflow-x-hidden`}>
      {/* Full-page custom background image (when configured) or subtle stationery pattern */}
      {custom.page_bg_image_url ? (
        <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden">
          <img
            src={custom.page_bg_image_url}
            alt=""
            decoding="async"
            className="w-full h-full object-cover scale-[1.03]"
            style={{
              opacity: (custom.page_bg_opacity ?? 85) / 100,
              filter: custom.page_bg_blur ? `blur(${custom.page_bg_blur}px)` : undefined,
            }}
          />
          {bgTintOverlay && (
            <div
              className="absolute inset-0"
              style={{ backgroundColor: bgTintOverlay }}
            />
          )}
        </div>
      ) : (
        <div
          aria-hidden="true"
          style={{
            ...patternBackdropStyle,
            opacity: spec.isDark ? 0.35 : 0.25,
          }}
          className="fixed inset-0 pointer-events-none"
        />
      )}

      {/* STAGE 1 OVERLAY: Animated Ornamental Pattern (or Optimized Custom Photo) Opening Gates */}
      {!isOpened && (
        <WeddingOpeningCurtain
          resetSignal={curtainKey}
          theme={wedding.design_theme}
          coupleNames={wedding.couple_names}
          eventDate={wedding.event_date}
          venueName={wedding.venue_name}
          coverMode={wedding.cover_mode || 'pattern'}
          coverImageUrl={wedding.cover_image_url || ''}
          onOpeningStart={() => setIsRevealing(true)}
          onOpened={() => {
            setIsRevealing(false);
            setIsOpened(true);
          }}
        />
      )}

      {/* STAGE 2: Full Stationery Invitation Suite (mounted underneath so reveal transitions zero-jump) */}
      <main
        ref={mainSuiteRef}
        aria-hidden={!isOpened}
        className={`relative z-10 max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-14 space-y-7 transition-all duration-700 ease-out ${
          isOpened
            ? 'opacity-100 scale-100'
            : isRevealing
            ? 'opacity-100 scale-[0.99] pointer-events-none select-none'
            : 'opacity-95 scale-[0.985] pointer-events-none select-none'
        }`}
      >
        {isOpened && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setCurtainKey((k) => k + 1);
                setIsRevealing(false);
                setIsOpened(false);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium tracking-wider uppercase transition cursor-pointer ${spec.secondaryBtn}`}
            >
              <RotateCcw size={12} />
              <span>Replay Opening</span>
            </button>
          </div>
        )}

        {/* 1. BESPOKE EDITORIAL INVITATION SHEET */}
        <section
          className={`relative ${spec.paperBg} border ${spec.paperBorder} p-3 sm:p-4 shadow-xl overflow-hidden`}
          style={cardSurfaceStyle}
        >
          {custom.hero_image_url && custom.hero_image_style === 'background' && (
            <img
              src={custom.hero_image_url}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-28 pointer-events-none"
            />
          )}
          {wedding.design_theme === 'military' && (
            <div className="relative z-10 flex h-1 w-full mb-2">
              <div className="flex-1 bg-[#D4AF63]" />
              <div className="w-16 bg-[#8D2330]" />
              <div className="flex-1 bg-[#D4AF63]" />
            </div>
          )}

          <StationeryCornerFlourishes spec={spec} />

          <div
            className={`relative z-10 border ${spec.paperInnerRule} px-5 py-10 sm:px-11 sm:py-14 ${
              isLeftAlignedEditorial ? 'text-left' : 'text-center'
            } space-y-6`}
          >
            {custom.hero_image_url && custom.hero_image_style !== 'background' && (
              <div className={`flex ${isLeftAlignedEditorial ? 'justify-start' : 'justify-center'}`}>
                <img
                  src={custom.hero_image_url}
                  alt={wedding.couple_names}
                  className={
                    custom.hero_image_style === 'arch'
                      ? 'w-52 h-64 sm:w-60 sm:h-72 object-cover rounded-t-full border border-[#C5A467]/55 shadow-md'
                      : custom.hero_image_style === 'oval'
                      ? 'w-44 h-56 sm:w-52 sm:h-64 object-cover rounded-full border border-[#C5A467]/55 shadow-md'
                      : 'w-full max-h-80 object-cover rounded-lg border border-[#C5A467]/35 shadow-sm'
                  }
                />
              </div>
            )}

            <StationeryCrestOrnament
              kind={spec.ornament}
              className={`${isLeftAlignedEditorial ? '' : 'mx-auto'} ${spec.accentText}`}
            />

            <div
              className={`text-[11px] font-semibold uppercase tracking-[0.28em] ${spec.accentText}`}
              style={accentTextStyle}
            >
              {eyebrowLabel}
            </div>

            <h1
              className={`text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.08] ${headingFontClass}`}
              style={headingTextStyle}
            >
              {wedding.couple_names}
            </h1>

            {(wedding.event_date || wedding.event_time) && (
              <div
                className={`inline-flex flex-wrap items-center gap-2 px-4 py-1.5 border text-xs font-medium ${spec.pillClass}`}
              >
                <Calendar size={13} />
                <span>
                  {[wedding.event_date, wedding.event_time].filter(Boolean).join('  •  ')}
                </span>
              </div>
            )}

            {wedding.welcome_message && (
              <p
                className={`text-sm sm:text-base leading-relaxed max-w-xl ${
                  isLeftAlignedEditorial ? '' : 'mx-auto'
                } ${spec.bodyText}`}
              >
                {wedding.welcome_message}
              </p>
            )}

            <div
              className={`pt-3 flex flex-wrap items-center gap-2.5 ${
                isLeftAlignedEditorial ? '' : 'justify-center'
              }`}
            >
              <a
                href={`/${wedding.slug}#rsvp-concierge`}
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('rsvp-concierge')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className={`inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition ${spec.primaryBtn}`}
                style={primaryBtnStyle}
              >
                <Users size={14} />
                <span>Find Table &amp; RSVP</span>
              </a>
              <button
                type="button"
                onClick={handleSaveToCalendar}
                className={`inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition cursor-pointer ${spec.secondaryBtn}`}
              >
                <CalendarPlus size={14} className={spec.accentText} />
                <span>Save to Calendar</span>
              </button>
              <a
                href={googleCalendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition ${spec.secondaryBtn}`}
              >
                <Calendar size={14} className={spec.accentText} />
                <span>Google Calendar</span>
              </a>
            </div>
          </div>
        </section>

        {/* OPTIONAL PHOTO GALLERY STRIP */}
        {custom.show_gallery !== false && galleryImages.length > 0 && (
          <section
            className={`${spec.paperBg} border ${spec.paperBorder} p-6 sm:p-10 shadow-lg space-y-5`}
            style={cardSurfaceStyle}
          >
            <div className="border-b border-current/15 pb-4 text-center">
              <div
                className={`text-[10px] font-semibold uppercase tracking-[0.26em] ${spec.accentText}`}
                style={accentTextStyle}
              >
                Captured Moments
              </div>
              <h2 className="text-2xl font-serif font-bold mt-1" style={headingTextStyle}>
                Our Gallery
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {galleryImages.map((url, idx) => (
                <button
                  key={`${url}-${idx}`}
                  type="button"
                  onClick={() => setLightboxImage(url)}
                  className="group relative aspect-square overflow-hidden rounded-lg border border-black/10 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#B6893B]"
                >
                  <img
                    src={url}
                    alt={`${wedding.couple_names} photo ${idx + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </section>
        )}

        {/* 2. ORDER OF CEREMONY & TIMELINE */}
        {custom.show_schedule !== false && (
        <section
          className={`${spec.paperBg} border ${spec.paperBorder} p-6 sm:p-10 shadow-lg space-y-6`}
          style={cardSurfaceStyle}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b pb-4 border-current/15">
            <div>
              <div className={`text-[10px] font-semibold uppercase tracking-[0.26em] ${spec.accentText}`}>
                Order Of Events
              </div>
              <h2 className="text-2xl font-serif font-bold mt-1">
                Wedding Day Schedule
              </h2>
            </div>
            {wedding.event_date && (
              <div className={`inline-flex items-center gap-1.5 text-xs ${spec.mutedText}`}>
                <Clock size={14} className={spec.accentText} />
                <span>
                  {wedding.event_date}
                  {wedding.event_time ? ` • Begins ${wedding.event_time}` : ''}
                </span>
              </div>
            )}
          </div>

          {Array.isArray(wedding.schedule) && wedding.schedule.length > 0 ? (
            <div className={`space-y-6 relative pl-6 border-l ${spec.timelineLine} ml-2`}>
              {wedding.schedule.map((item, idx) => (
                <div key={idx} className="relative space-y-1">
                  <span
                    className={`absolute -left-[29px] top-1.5 w-2.5 h-2.5 rotate-45 ${spec.timelineDot}`}
                  />
                  {item.time && (
                    <div className={`text-xs font-mono font-semibold ${spec.accentText}`}>
                      {item.time}
                    </div>
                  )}
                  {item.title && (
                    <h3 className="text-base sm:text-lg font-serif font-bold">
                      {item.title}
                    </h3>
                  )}
                  {item.description && (
                    <p className={`text-xs sm:text-sm leading-relaxed ${spec.mutedText}`}>
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className={`text-sm ${spec.mutedText}`}>
              Ceremony begins at {wedding.event_time || 'the scheduled time'}. Full celebration schedule will follow upon arrival.
            </div>
          )}
        </section>
        )}

        {/* 3. VENUE, ATTIRE & DIRECTIONS */}
        {(custom.show_venue_map !== false || custom.show_dress_code !== false) && (
        <section
          className={`${spec.paperBg} border ${spec.paperBorder} p-6 sm:p-10 shadow-lg space-y-6`}
          style={cardSurfaceStyle}
        >
          <div className="border-b border-current/15 pb-4">
            <div
              className={`text-[10px] font-semibold uppercase tracking-[0.26em] ${spec.accentText}`}
              style={accentTextStyle}
            >
              Celebration Setting
            </div>
            <h2 className="text-2xl font-serif font-bold mt-1" style={headingTextStyle}>
              Venue &amp; Directions
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {custom.show_venue_map !== false && (
            <div className={`p-5 border ${spec.paperInnerRule} ${spec.accentBgSoft} space-y-2`}>
              <div className="flex items-center gap-2">
                <MapPin size={15} className={spec.accentText} style={accentTextStyle} />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">
                  Location
                </span>
              </div>
              <div className="text-lg font-serif font-bold">
                {wedding.venue_name || 'Venue Details'}
              </div>
              {wedding.venue_address && (
                <p className={`text-xs leading-relaxed ${spec.mutedText}`}>
                  {wedding.venue_address}
                </p>
              )}
            </div>
            )}

            {custom.show_dress_code !== false && (
            <div className={`p-5 border ${spec.paperInnerRule} ${spec.accentBgSoft} space-y-2`}>
              <div className="flex items-center gap-2">
                <Shirt size={15} className={spec.accentText} style={accentTextStyle} />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">
                  Attire Guide
                </span>
              </div>
              <div className="text-lg font-serif font-bold">
                {wedding.dress_code || 'Ceremonial & Formal Attire'}
              </div>
              <p className={`text-xs leading-relaxed ${spec.mutedText}`}>
                Thoughtful formal or Sri Lankan traditional attire is warmly appreciated.
              </p>
            </div>
            )}
          </div>

          {custom.show_venue_map !== false && mapsEmbedUrl && (
            <div className={`overflow-hidden border ${spec.paperInnerRule} bg-stone-100`}>
              <iframe
                title={`Map to ${wedding.venue_name || wedding.couple_names}`}
                src={mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-72 sm:h-80 border-0 block"
                allowFullScreen
              />
            </div>
          )}

          {custom.show_venue_map !== false && mapsHref && (
            <div>
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition ${spec.secondaryBtn}`}
              >
                <MapPin size={14} className={spec.accentText} style={accentTextStyle} />
                <span>Open in Google Maps</span>
                <ExternalLink size={13} />
              </a>
            </div>
          )}
        </section>
        )}

        {/* 4. PRIVATE TABLE FINDER & INTERACTIVE RSVP */}
        <section
          id="rsvp-concierge"
          className={`${spec.paperBg} border ${spec.paperBorder} p-6 sm:p-10 shadow-xl space-y-6`}
        >
          <div className="border-b border-current/15 pb-4">
            <div className={`text-[10px] font-semibold uppercase tracking-[0.26em] ${spec.accentText}`}>
              Private Guest Concierge
            </div>
            <h2 className="text-2xl font-serif font-bold mt-1">
              Table Finder &amp; Interactive RSVP
            </h2>
            <p className={`text-xs sm:text-sm mt-1 ${spec.mutedText}`}>
              Enter your name below to view your assigned table, reserved seats, and confirm your attendance.
            </p>
          </div>

          <form onSubmit={handleSearchGuests} className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search
                size={15}
                className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${spec.mutedText}`}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Type your full or first name..."
                className={`w-full pl-10 pr-4 py-3 border text-sm focus:outline-none focus:ring-1 focus:ring-current ${spec.inputClass}`}
              />
            </div>
            <button
              type="submit"
              disabled={searching}
              className={`px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition cursor-pointer disabled:opacity-60 ${spec.primaryBtn}`}
            >
              {searching ? 'Searching...' : 'Find Invitation'}
            </button>
          </form>

          {searchError && (
            <div className="border border-rose-400/50 bg-rose-500/10 p-3 text-xs text-rose-500">
              {searchError}
            </div>
          )}

          {hasSearched && !searching && guestMatches.length === 0 && !searchError && (
            <div className={`border ${spec.paperInnerRule} p-5 text-xs ${spec.mutedText}`}>
              No invitation match was found for &ldquo;{searchQuery.trim()}&rdquo;. Try searching with just your first or last name, or contact the couple for assistance.
            </div>
          )}

          {guestMatches.length > 0 && !selectedGuest && (
            <div className="space-y-3">
              <div className={`text-xs font-semibold ${spec.mutedText}`}>
                Select your name to view your table &amp; RSVP:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {guestMatches.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => handleSelectGuest(g)}
                    className={`text-left p-4 border transition cursor-pointer flex items-center justify-between gap-3 ${spec.secondaryBtn}`}
                  >
                    <div>
                      <div className="font-serif font-bold text-base">{g.full_name}</div>
                      <div className={`text-xs mt-0.5 ${spec.mutedText}`}>
                        {g.seat_count} Reserved {g.seat_count === 1 ? 'Seat' : 'Seats'}
                        {g.guest_group ? ` • ${g.guest_group}` : ''}
                      </div>
                    </div>
                    <span className={`px-2.5 py-1 border text-[11px] font-semibold ${spec.pillClass}`}>
                      Select &rarr;
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {selectedGuest && (
            <div className={`border ${spec.paperInnerRule} ${spec.accentBgSoft} p-5 sm:p-7 space-y-6`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-current/15 pb-4">
                <div>
                  <div className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${spec.accentText}`}>
                    Guest Seating Pass
                  </div>
                  <h3 className="text-2xl font-serif font-bold mt-0.5">
                    {selectedGuest.full_name}
                  </h3>
                  {selectedGuest.guest_group && (
                    <p className={`text-xs ${spec.mutedText}`}>{selectedGuest.guest_group}</p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedGuest(null);
                    setRsvpConfirmed(false);
                  }}
                  className={`self-start px-3.5 py-1.5 text-xs font-medium cursor-pointer ${spec.secondaryBtn}`}
                >
                  Switch Guest
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className={`p-4 border ${spec.paperInnerRule} ${spec.paperBg} text-center`}>
                  <div className={`text-[10px] font-semibold uppercase tracking-widest ${spec.mutedText}`}>
                    Assigned Table
                  </div>
                  <div className={`text-2xl sm:text-3xl font-serif font-bold mt-1 ${spec.accentText}`}>
                    {selectedGuest.table_number}
                  </div>
                </div>
                <div className={`p-4 border ${spec.paperInnerRule} ${spec.paperBg} text-center`}>
                  <div className={`text-[10px] font-semibold uppercase tracking-widest ${spec.mutedText}`}>
                    Reserved Seats
                  </div>
                  <div className="text-2xl sm:text-3xl font-serif font-bold mt-1">
                    {selectedGuest.seat_count}
                  </div>
                </div>
              </div>

              {rsvpConfirmed && (
                <div className="border border-emerald-500/45 bg-emerald-500/15 p-4 flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm space-y-1">
                    <div className="font-bold">
                      Thank you, {selectedGuest.full_name}! Your RSVP has been recorded.
                    </div>
                    <div className={spec.mutedText}>
                      Status:{' '}
                      <strong className="capitalize">{selectedGuest.rsvp_status}</strong>
                      {selectedGuest.rsvp_status === 'attending'
                        ? ` (${selectedGuest.attending_count} attending • Table ${selectedGuest.table_number})`
                        : ''}
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmitRsvp} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setRsvpStatus('attending');
                      if (attendingCount < 1) setAttendingCount(selectedGuest.seat_count);
                    }}
                    className={`p-3.5 border text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer ${
                      rsvpStatus === 'attending' ? spec.primaryBtn : spec.secondaryBtn
                    }`}
                  >
                    <Check size={15} />
                    <span>Joyfully Accepts</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRsvpStatus('declined')}
                    className={`p-3.5 border text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer ${
                      rsvpStatus === 'declined'
                        ? 'bg-rose-800 text-white border-rose-800'
                        : spec.secondaryBtn
                    }`}
                  >
                    <XCircle size={15} />
                    <span>Regretfully Declines</span>
                  </button>
                </div>

                {rsvpStatus === 'attending' && (
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">
                      Number of Guests Attending (Up to {selectedGuest.seat_count} reserved)
                    </label>
                    <select
                      value={attendingCount}
                      onChange={(e) => setAttendingCount(Number(e.target.value))}
                      className={`w-full px-3.5 py-2.5 border text-sm focus:outline-none ${spec.inputClass}`}
                    >
                      {Array.from({ length: selectedGuest.seat_count }, (_, idx) => idx + 1).map(
                        (count) => (
                          <option
                            key={count}
                            value={count}
                            className={spec.isDark ? 'bg-[#0E1C31] text-[#F5F1E8]' : 'bg-white text-stone-900'}
                          >
                            {count} {count === 1 ? 'Guest Attending' : 'Guests Attending'}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                )}

                {wedding.dietary_enabled !== false && (
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-semibold mb-1.5">
                      <Utensils size={13} className={spec.accentText} />
                      <span>Dietary Preference (Optional)</span>
                    </label>
                    <select
                      value={dietaryNotes || 'None'}
                      onChange={(e) => setDietaryNotes(e.target.value)}
                      className={`w-full px-3.5 py-2.5 border text-sm focus:outline-none ${spec.inputClass}`}
                    >
                      {DIETARY_OPTIONS.map((opt) => (
                        <option
                          key={opt.value}
                          value={opt.value}
                          className={spec.isDark ? 'bg-[#0E1C31] text-[#F5F1E8]' : 'bg-white text-stone-900'}
                        >
                          {opt.label}
                        </option>
                      ))}
                      {dietaryNotes &&
                        !DIETARY_OPTIONS.some((opt) => opt.value === dietaryNotes) && (
                          <option
                            value={dietaryNotes}
                            className={spec.isDark ? 'bg-[#0E1C31] text-[#F5F1E8]' : 'bg-white text-stone-900'}
                          >
                            {dietaryNotes}
                          </option>
                        )}
                    </select>
                  </div>
                )}

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold mb-1.5">
                    <Heart size={13} className={spec.accentText} />
                    <span>A Wish for {wedding.couple_names} (Optional)</span>
                  </label>
                  <textarea
                    rows={3}
                    value={guestMessage}
                    onChange={(e) => setGuestMessage(e.target.value)}
                    placeholder="Share a warm blessing for the couple..."
                    className={`w-full px-3.5 py-2.5 border text-sm focus:outline-none ${spec.inputClass}`}
                  />
                </div>

                {rsvpError && (
                  <div className="border border-rose-400/50 bg-rose-500/10 p-3 text-xs text-rose-500">
                    {rsvpError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={savingRsvp}
                  className={`w-full py-3.5 text-xs font-bold uppercase tracking-[0.18em] shadow-sm transition cursor-pointer disabled:opacity-60 ${spec.primaryBtn}`}
                >
                  {savingRsvp ? 'Saving Your Response...' : 'Confirm RSVP'}
                </button>
              </form>
            </div>
          )}
        </section>
      </main>

      {/* Gallery Lightbox */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label="Close photo preview"
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
          >
            <X size={20} />
          </button>
          <img
            src={lightboxImage}
            alt="Full gallery preview"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[88dvh] rounded-xl object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
