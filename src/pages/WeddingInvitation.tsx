import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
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
  Search,
  Sparkles,
  Users,
  Utensils,
  XCircle,
} from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import {
  validateWeddingSlug,
  WeddingDesignTheme,
  WeddingRecord,
  WeddingRsvpStatus,
} from '../lib/weddingTypes';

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

interface ThemeVisualPalette {
  pageBg: string;
  pageText: string;
  cardBg: string;
  cardBorder: string;
  innerBorder: string;
  mutedText: string;
  accentText: string;
  primaryBtn: string;
  secondaryBtn: string;
  pillBg: string;
  inputBg: string;
  envelopeBg: string;
  envelopeBorder: string;
  sealBg: string;
  sealText: string;
  timelineDot: string;
  isDark: boolean;
}

const THEME_PALETTES: Record<WeddingDesignTheme, ThemeVisualPalette> = {
  kandyan: {
    pageBg: 'bg-[#FAF4EC]',
    pageText: 'text-[#2A181B]',
    cardBg: 'bg-[#FFFDF9]',
    cardBorder: 'border-[#9A6E2A]/45',
    innerBorder: 'border-[#9A6E2A]/25',
    mutedText: 'text-[#685255]',
    accentText: 'text-[#6E182A]',
    primaryBtn: 'bg-[#5A1221] hover:bg-[#420C17] text-[#F5E3B3]',
    secondaryBtn: 'bg-[#FAF1E4] hover:bg-[#F3E4CE] text-[#420C17] border border-[#B88B42]/45',
    pillBg: 'bg-[#F5E7CE] text-[#5A1221] border border-[#B88B42]/45',
    inputBg: 'bg-[#FAF6EE] border-[#D8C7AF] text-[#2A181B] placeholder-[#8E767A]',
    envelopeBg: 'bg-[#FBF3E6]',
    envelopeBorder: 'border-[#7A182D]/55',
    sealBg: 'bg-[#5A1221]',
    sealText: 'text-[#F5E3B3]',
    timelineDot: 'bg-[#6E182A]',
    isDark: false,
  },
  traditional: {
    pageBg: 'bg-[#F7F3E9]',
    pageText: 'text-[#2A2218]',
    cardBg: 'bg-[#FFFDF8]',
    cardBorder: 'border-[#B88635]/50',
    innerBorder: 'border-[#B88635]/30',
    mutedText: 'text-[#6B5D4D]',
    accentText: 'text-[#8C5E14]',
    primaryBtn: 'bg-[#7D5211] hover:bg-[#613E0B] text-[#FFFDF8]',
    secondaryBtn: 'bg-[#F3EBD8] hover:bg-[#EADDC1] text-[#2A2218] border border-[#B88635]/45',
    pillBg: 'bg-[#F4EAD2] text-[#7D5211] border border-[#B88635]/40',
    inputBg: 'bg-[#FAF7EF] border-[#DCCBB0] text-[#2A2218] placeholder-[#94836E]',
    envelopeBg: 'bg-[#F0E6D2]',
    envelopeBorder: 'border-[#B88635]/60',
    sealBg: 'bg-[#8C5E14]',
    sealText: 'text-[#FFFDF8]',
    timelineDot: 'bg-[#8C5E14]',
    isDark: false,
  },
  western: {
    pageBg: 'bg-[#F8F8F5]',
    pageText: 'text-[#1C1E1B]',
    cardBg: 'bg-white',
    cardBorder: 'border-stone-300',
    innerBorder: 'border-stone-200',
    mutedText: 'text-stone-500',
    accentText: 'text-[#4F5D4E]',
    primaryBtn: 'bg-stone-900 hover:bg-stone-800 text-white',
    secondaryBtn: 'bg-white hover:bg-stone-50 text-stone-900 border border-stone-300',
    pillBg: 'bg-stone-100 text-stone-700 border border-stone-300',
    inputBg: 'bg-white border-stone-300 text-stone-950 placeholder-stone-400',
    envelopeBg: 'bg-white',
    envelopeBorder: 'border-stone-300',
    sealBg: 'bg-stone-900',
    sealText: 'text-white',
    timelineDot: 'bg-[#4F5D4E]',
    isDark: false,
  },
  military: {
    pageBg: 'bg-[#09121F]',
    pageText: 'text-[#F5F1E8]',
    cardBg: 'bg-[#101E33]',
    cardBorder: 'border-[#D4B062]/55',
    innerBorder: 'border-[#D4B062]/30',
    mutedText: 'text-[#AEBCCF]',
    accentText: 'text-[#E5C67E]',
    primaryBtn: 'bg-[#D4B062] hover:bg-[#E2C27A] text-[#09121F]',
    secondaryBtn: 'bg-[#152742] hover:bg-[#1B3152] text-[#F5F1E8] border border-[#D4B062]/45',
    pillBg: 'bg-[#162945] text-[#E5C67E] border border-[#D4B062]/40',
    inputBg: 'bg-[#0B1524] border-[#29436B] text-[#F5F1E8] placeholder-[#7C93B3]',
    envelopeBg: 'bg-[#0D1A2D]',
    envelopeBorder: 'border-[#D4B062]/65',
    sealBg: 'bg-[#D4B062]',
    sealText: 'text-[#09121F]',
    timelineDot: 'bg-[#E5C67E]',
    isDark: true,
  },
  'ivory-letterpress': {
    pageBg: 'bg-[#FAF6EE]',
    pageText: 'text-[#2C241E]',
    cardBg: 'bg-[#FFFDF9]',
    cardBorder: 'border-[#C5A467]/50',
    innerBorder: 'border-[#C5A467]/30',
    mutedText: 'text-[#6E5F52]',
    accentText: 'text-[#8B6B2E]',
    primaryBtn: 'bg-[#8B6B2E] hover:bg-[#755823] text-[#FFFDF9]',
    secondaryBtn: 'bg-[#FAF6EE] hover:bg-[#F3EBD9] text-[#2C241E] border border-[#C5A467]/50',
    pillBg: 'bg-[#F5EEDB] text-[#7A5C24] border border-[#C5A467]/40',
    inputBg: 'bg-[#FAF8F4] border-[#D8CBB8] text-[#2C241E] placeholder-[#9B8B7B]',
    envelopeBg: 'bg-[#F4ECE0]',
    envelopeBorder: 'border-[#C5A467]/60',
    sealBg: 'bg-[#8B6B2E]',
    sealText: 'text-[#FFFDF9]',
    timelineDot: 'bg-[#8B6B2E]',
    isDark: false,
  },
  'emerald-foil': {
    pageBg: 'bg-[#081712]',
    pageText: 'text-[#F5EFE2]',
    cardBg: 'bg-[#0F261F]',
    cardBorder: 'border-[#D4AF6A]/60',
    innerBorder: 'border-[#D4AF6A]/30',
    mutedText: 'text-[#B5C6BE]',
    accentText: 'text-[#E3C587]',
    primaryBtn: 'bg-[#D4AF6A] hover:bg-[#E2C282] text-[#081712]',
    secondaryBtn: 'bg-[#14332A] hover:bg-[#1B4236] text-[#F5EFE2] border border-[#D4AF6A]/45',
    pillBg: 'bg-[#15352B] text-[#E3C587] border border-[#D4AF6A]/40',
    inputBg: 'bg-[#0A1C16] border-[#2A5447] text-[#F5EFE2] placeholder-[#7FA095]',
    envelopeBg: 'bg-[#0C211A]',
    envelopeBorder: 'border-[#D4AF6A]/65',
    sealBg: 'bg-[#D4AF6A]',
    sealText: 'text-[#081712]',
    timelineDot: 'bg-[#E3C587]',
    isDark: true,
  },
  'botanical-linen': {
    pageBg: 'bg-[#F4F3EE]',
    pageText: 'text-[#252B21]',
    cardBg: 'bg-[#FAF9F6]',
    cardBorder: 'border-[#737C67]/40',
    innerBorder: 'border-[#737C67]/25',
    mutedText: 'text-[#5C6454]',
    accentText: 'text-[#4F5B42]',
    primaryBtn: 'bg-[#4F5B42] hover:bg-[#3F4A34] text-[#FAF9F6]',
    secondaryBtn: 'bg-[#ECEEE7] hover:bg-[#E2E5DB] text-[#252B21] border border-[#737C67]/40',
    pillBg: 'bg-[#E9ECE3] text-[#434F37] border border-[#737C67]/35',
    inputBg: 'bg-white border-[#CBD0C3] text-[#252B21] placeholder-[#8A9182]',
    envelopeBg: 'bg-[#ECEEE6]',
    envelopeBorder: 'border-[#737C67]/45',
    sealBg: 'bg-[#4F5B42]',
    sealText: 'text-[#FAF9F6]',
    timelineDot: 'bg-[#4F5B42]',
    isDark: false,
  },
  'editorial-minimal': {
    pageBg: 'bg-[#F8F8F7]',
    pageText: 'text-stone-950',
    cardBg: 'bg-white',
    cardBorder: 'border-stone-900',
    innerBorder: 'border-stone-200',
    mutedText: 'text-stone-500',
    accentText: 'text-stone-800',
    primaryBtn: 'bg-stone-950 hover:bg-stone-800 text-white',
    secondaryBtn: 'bg-white hover:bg-stone-50 text-stone-950 border border-stone-900',
    pillBg: 'bg-stone-100 text-stone-800 border border-stone-300',
    inputBg: 'bg-white border-stone-300 text-stone-950 placeholder-stone-400',
    envelopeBg: 'bg-white',
    envelopeBorder: 'border-stone-900',
    sealBg: 'bg-stone-950',
    sealText: 'text-white',
    timelineDot: 'bg-stone-950',
    isDark: false,
  },
};

function BotanicalOliveSprig({ className = '' }: { className?: string }) {
  return (
    <svg
      width="72"
      height="36"
      viewBox="0 0 72 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 26C19 23 30 17 36 10C42 17 53 23 66 26" />
      <path d="M20 22C19 16 22 12 26 11C26 16 24 20 20 22Z" />
      <path d="M30 16C28 11 30 6 34 5C35 9 33 14 30 16Z" />
      <path d="M52 22C53 16 50 12 46 11C46 16 48 20 52 22Z" />
      <path d="M42 16C44 11 42 6 38 5C37 9 39 14 42 16Z" />
      <circle cx="36" cy="24" r="1.5" />
    </svg>
  );
}

function buildGoogleMapsEmbedUrl(
  venueMapUrl?: string | null,
  venueName?: string | null,
  venueAddress?: string | null
): string {
  const rawUrl = (venueMapUrl || '').trim();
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

function parseWeddingCalendarRange(eventDate?: string | null, eventTime?: string | null): {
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

function getCoupleMonogram(coupleNames: string): string {
  const parts = (coupleNames || '')
    .split(/&|\+|and/i)
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0].charAt(0).toUpperCase()} & ${parts[1].charAt(0).toUpperCase()}`;
  }
  return (coupleNames || 'W').trim().slice(0, 2).toUpperCase();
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

  useDocumentMetadata({
    title: wedding
      ? `${wedding.couple_names} — Wedding Invitation`
      : 'Private Wedding Invitation',
    description: wedding
      ? `You are warmly invited to celebrate the wedding of ${wedding.couple_names}${wedding.event_date ? ` on ${wedding.event_date}` : ''}.`
      : 'Private digital wedding invitation and RSVP concierge.',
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
          dietaryNotes,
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
      <div className="min-h-screen bg-[#FAF8F4] text-stone-900 flex items-center justify-center p-6 font-sans">
        <div className="max-w-md w-full rounded-[2rem] border border-[#C5A467]/45 bg-[#FFFDF9] p-8 sm:p-10 text-center shadow-xl space-y-5">
          <div className="w-12 h-12 rounded-full bg-[#FAF6EE] border border-[#C5A467]/50 text-[#8B6B2E] mx-auto flex items-center justify-center">
            <Lock size={20} />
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
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B6B2E] hover:underline"
            >
              <span>Weddings Atelier Portal</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (notFoundState) {
    return (
      <div className="min-h-screen bg-[#FAF8F4] text-stone-900 flex items-center justify-center p-6 font-sans">
        <div className="max-w-md w-full rounded-[2rem] border border-stone-200 bg-white p-8 sm:p-10 text-center shadow-xl space-y-5">
          <div className="w-12 h-12 rounded-full bg-[#FAF6EE] border border-[#C5A467]/45 text-[#8B6B2E] mx-auto flex items-center justify-center">
            <Heart size={20} />
          </div>
          <div className="space-y-2">
            <div className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8B6B2E]">
              Weddings Concierge
            </div>
            <h1 className="text-2xl font-serif font-bold text-stone-900">
              Wedding Invitation Not Found
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              We couldn&apos;t find an active wedding invitation at this address. Please verify the private invitation URL shared by the couple.
            </p>
          </div>
          <div className="pt-2">
            <Link
              to="/weddings"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F261F] hover:bg-[#17382E] text-[#E3C587] text-xs font-semibold transition"
            >
              <span>Explore Weddings Atelier</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (loading || !wedding) {
    return (
      <div className="min-h-screen bg-[#FAF8F4] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-10 h-10 rounded-full border-2 border-[#C5A467] border-t-transparent animate-spin" />
        <p className="mt-4 text-xs font-serif tracking-widest uppercase text-stone-500">
          Preparing Invitation...
        </p>
      </div>
    );
  }

  const palette = THEME_PALETTES[wedding.design_theme] || THEME_PALETTES['ivory-letterpress'];
  const monogram = getCoupleMonogram(wedding.couple_names);
  const mapsHref =
    wedding.venue_map_url?.trim() ||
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
    <div className={`min-h-screen ${palette.pageBg} ${palette.pageText} font-sans transition-colors`}>
      <AnimatePresence mode="wait">
        {!isOpened ? (
          /* STAGE 1: Tactile Envelope Reveal */
          <motion.section
            key="envelope-cover"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -16 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="min-h-screen flex flex-col items-center justify-center px-5 py-12"
          >
            <div
              className={`w-full max-w-lg rounded-[2rem] border-2 ${palette.envelopeBg} ${palette.envelopeBorder} p-8 sm:p-12 shadow-2xl text-center relative overflow-hidden`}
            >
              {/* Inner hairline framing */}
              <div
                className={`border ${palette.innerBorder} rounded-[1.5rem] px-6 py-10 sm:py-14 space-y-6`}
              >
                {wedding.design_theme === 'botanical-linen' && (
                  <BotanicalOliveSprig className={`mx-auto ${palette.accentText} opacity-80`} />
                )}

                <div className={`text-[11px] font-semibold uppercase tracking-[0.28em] ${palette.accentText}`}>
                  Wedding Invitation
                </div>

                {/* Wax Monogram Crest */}
                <div className="flex justify-center py-2">
                  <div
                    className={`w-20 h-20 rounded-full ${palette.sealBg} ${palette.sealText} flex items-center justify-center shadow-lg border border-white/20`}
                  >
                    <span className="font-serif text-xl font-bold tracking-wider">
                      {monogram}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h1 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight leading-tight">
                    {wedding.couple_names}
                  </h1>
                  {(wedding.event_date || wedding.venue_name) && (
                    <p className={`text-xs sm:text-sm ${palette.mutedText}`}>
                      {[wedding.event_date, wedding.venue_name].filter(Boolean).join(' • ')}
                    </p>
                  )}
                </div>

                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => setIsOpened(true)}
                    className={`inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold tracking-wider uppercase shadow-md transition cursor-pointer ${palette.primaryBtn}`}
                  >
                    <Sparkles size={15} />
                    <span>Open Invitation</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.section>
        ) : (
          /* STAGE 2: Full Luxury Invitation Suite */
          <motion.main
            key="invitation-suite"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-8"
          >
            {/* 1. INVITATION HERO */}
            <section
              className={`rounded-[2rem] border ${palette.cardBg} ${palette.cardBorder} p-6 sm:p-10 shadow-xl`}
            >
              <div
                className={`border ${palette.innerBorder} rounded-[1.5rem] px-5 py-10 sm:px-10 sm:py-14 ${
                  wedding.design_theme === 'editorial-minimal' ? 'text-left' : 'text-center'
                } space-y-6`}
              >
                {wedding.design_theme === 'botanical-linen' && (
                  <BotanicalOliveSprig className={`mx-auto ${palette.accentText}`} />
                )}

                <div className={`text-[11px] font-semibold uppercase tracking-[0.28em] ${palette.accentText}`}>
                  Together With Their Families
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold tracking-tight leading-[1.08]">
                  {wedding.couple_names}
                </h1>

                {(wedding.event_date || wedding.event_time) && (
                  <div
                    className={`inline-flex flex-wrap items-center gap-2 px-4 py-2 rounded-full text-xs font-medium ${palette.pillBg}`}
                  >
                    <Calendar size={14} />
                    <span>
                      {[wedding.event_date, wedding.event_time].filter(Boolean).join(' • ')}
                    </span>
                  </div>
                )}

                {wedding.welcome_message && (
                  <p
                    className={`text-sm sm:text-base leading-relaxed max-w-xl ${
                      wedding.design_theme === 'editorial-minimal' ? '' : 'mx-auto'
                    } ${palette.mutedText}`}
                  >
                    {wedding.welcome_message}
                  </p>
                )}

                <div
                  className={`pt-2 flex flex-wrap items-center gap-3 ${
                    wedding.design_theme === 'editorial-minimal' ? '' : 'justify-center'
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
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition ${palette.primaryBtn}`}
                  >
                    <Users size={14} />
                    <span>Find Your Table &amp; RSVP</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleSaveToCalendar}
                    className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${palette.secondaryBtn}`}
                  >
                    <CalendarPlus size={14} className={palette.accentText} />
                    <span>Save to Calendar</span>
                  </button>
                  <a
                    href={googleCalendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition ${palette.secondaryBtn}`}
                  >
                    <Calendar size={14} className={palette.accentText} />
                    <span>Google Calendar</span>
                  </a>
                </div>
              </div>
            </section>

            {/* 2. TIME & EVENT SCHEDULE */}
            <section
              className={`rounded-[2rem] border ${palette.cardBg} ${palette.cardBorder} p-7 sm:p-10 shadow-lg space-y-6`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-4 border-current/10">
                <div>
                  <div className={`text-[10px] font-semibold uppercase tracking-[0.25em] ${palette.accentText}`}>
                    Order Of Events
                  </div>
                  <h2 className="text-2xl font-serif font-bold mt-1">
                    Wedding Day Schedule
                  </h2>
                </div>
                {wedding.event_date && (
                  <div className={`inline-flex items-center gap-1.5 text-xs ${palette.mutedText}`}>
                    <Clock size={14} className={palette.accentText} />
                    <span>
                      {wedding.event_date}
                      {wedding.event_time ? ` • Begins ${wedding.event_time}` : ''}
                    </span>
                  </div>
                )}
              </div>

              {Array.isArray(wedding.schedule) && wedding.schedule.length > 0 ? (
                <div className="space-y-5 relative pl-6 border-l border-current/15 ml-2">
                  {wedding.schedule.map((item, idx) => (
                    <div key={idx} className="relative space-y-1">
                      <span
                        className={`absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full ${palette.timelineDot} ring-4 ring-transparent`}
                      />
                      {item.time && (
                        <div className={`text-xs font-mono font-semibold ${palette.accentText}`}>
                          {item.time}
                        </div>
                      )}
                      {item.title && (
                        <h3 className="text-base sm:text-lg font-serif font-bold">
                          {item.title}
                        </h3>
                      )}
                      {item.description && (
                        <p className={`text-xs sm:text-sm leading-relaxed ${palette.mutedText}`}>
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className={`text-sm ${palette.mutedText}`}>
                  Ceremony begins at {wedding.event_time || 'the scheduled time'}. Full celebration schedule will follow upon arrival.
                </div>
              )}
            </section>

            {/* 3. VENUE & DIRECTIONS */}
            <section
              className={`rounded-[2rem] border ${palette.cardBg} ${palette.cardBorder} p-7 sm:p-10 shadow-lg space-y-6`}
            >
              <div>
                <div className={`text-[10px] font-semibold uppercase tracking-[0.25em] ${palette.accentText}`}>
                  Celebration Setting
                </div>
                <h2 className="text-2xl font-serif font-bold mt-1">
                  Venue &amp; Directions
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className={`p-5 rounded-2xl border ${palette.innerBorder} space-y-2`}>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className={palette.accentText} />
                    <span className="text-xs font-semibold uppercase tracking-wider">Location</span>
                  </div>
                  <div className="text-lg font-serif font-bold">
                    {wedding.venue_name || 'Venue Details'}
                  </div>
                  {wedding.venue_address && (
                    <p className={`text-xs leading-relaxed ${palette.mutedText}`}>
                      {wedding.venue_address}
                    </p>
                  )}
                </div>

                <div className={`p-5 rounded-2xl border ${palette.innerBorder} space-y-2`}>
                  <div className="flex items-center gap-2">
                    <Sparkles size={16} className={palette.accentText} />
                    <span className="text-xs font-semibold uppercase tracking-wider">Dress Code</span>
                  </div>
                  <div className="text-lg font-serif font-bold">
                    {wedding.dress_code || 'Cocktail & Formal Attire'}
                  </div>
                  <p className={`text-xs leading-relaxed ${palette.mutedText}`}>
                    Comfortable evening celebration footwear is warmly encouraged.
                  </p>
                </div>
              </div>

              {mapsEmbedUrl && (
                <div className={`rounded-2xl overflow-hidden border ${palette.innerBorder} bg-stone-100`}>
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

              {mapsHref && (
                <div className="pt-1">
                  <a
                    href={mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold transition ${palette.secondaryBtn}`}
                  >
                    <MapPin size={14} className={palette.accentText} />
                    <span>Open in Google Maps</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              )}
            </section>

            {/* 4. PRIVATE TABLE FINDER & INTERACTIVE RSVP */}
            <section
              id="rsvp-concierge"
              className={`rounded-[2rem] border ${palette.cardBg} ${palette.cardBorder} p-7 sm:p-10 shadow-xl space-y-6`}
            >
              <div>
                <div className={`text-[10px] font-semibold uppercase tracking-[0.25em] ${palette.accentText}`}>
                  Private Guest Concierge
                </div>
                <h2 className="text-2xl font-serif font-bold mt-1">
                  Table Finder &amp; Interactive RSVP
                </h2>
                <p className={`text-xs sm:text-sm mt-1 ${palette.mutedText}`}>
                  Enter your name below to view your assigned table, reserved seats, and confirm your attendance.
                </p>
              </div>

              {/* Search Bar */}
              <form onSubmit={handleSearchGuests} className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Search
                    size={16}
                    className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${palette.mutedText}`}
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Type your full or first name..."
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-current/25 ${palette.inputBg}`}
                  />
                </div>
                <button
                  type="submit"
                  disabled={searching}
                  className={`px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer disabled:opacity-60 ${palette.primaryBtn}`}
                >
                  {searching ? 'Searching...' : 'Find Invitation'}
                </button>
              </form>

              {searchError && (
                <div className="rounded-xl bg-rose-500/10 border border-rose-400/40 p-3 text-xs text-rose-500">
                  {searchError}
                </div>
              )}

              {/* Search Matches */}
              {hasSearched && !searching && guestMatches.length === 0 && !searchError && (
                <div className={`rounded-2xl border ${palette.innerBorder} p-5 text-xs ${palette.mutedText}`}>
                  No invitation match was found for &ldquo;{searchQuery.trim()}&rdquo;. Try searching with just your first or last name, or contact the couple for assistance.
                </div>
              )}

              {guestMatches.length > 0 && !selectedGuest && (
                <div className="space-y-2.5">
                  <div className={`text-xs font-semibold ${palette.mutedText}`}>
                    Select your name to view your table &amp; RSVP:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {guestMatches.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => handleSelectGuest(g)}
                        className={`text-left p-4 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-3 ${palette.secondaryBtn}`}
                      >
                        <div>
                          <div className="font-serif font-bold text-base">{g.full_name}</div>
                          <div className={`text-xs mt-0.5 ${palette.mutedText}`}>
                            {g.seat_count} Reserved {g.seat_count === 1 ? 'Seat' : 'Seats'}
                            {g.guest_group ? ` • ${g.guest_group}` : ''}
                          </div>
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${palette.pillBg}`}>
                          Select &rarr;
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Selected Guest Seating Details + Interactive RSVP Form */}
              {selectedGuest && (
                <div className={`rounded-2xl border ${palette.innerBorder} p-5 sm:p-7 space-y-6`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-current/10 pb-4">
                    <div>
                      <div className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${palette.accentText}`}>
                        Guest Seating Pass
                      </div>
                      <h3 className="text-2xl font-serif font-bold mt-0.5">
                        {selectedGuest.full_name}
                      </h3>
                      {selectedGuest.guest_group && (
                        <p className={`text-xs ${palette.mutedText}`}>{selectedGuest.guest_group}</p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedGuest(null);
                        setRsvpConfirmed(false);
                      }}
                      className={`self-start px-3 py-1.5 rounded-xl text-xs font-medium cursor-pointer ${palette.secondaryBtn}`}
                    >
                      Switch Guest
                    </button>
                  </div>

                  {/* Table Number & Reserved Seat Count Callout */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className={`p-4 rounded-2xl border ${palette.innerBorder} text-center`}>
                      <div className={`text-[10px] font-semibold uppercase tracking-widest ${palette.mutedText}`}>
                        Assigned Table
                      </div>
                      <div className={`text-2xl sm:text-3xl font-serif font-bold mt-1 ${palette.accentText}`}>
                        {selectedGuest.table_number}
                      </div>
                    </div>
                    <div className={`p-4 rounded-2xl border ${palette.innerBorder} text-center`}>
                      <div className={`text-[10px] font-semibold uppercase tracking-widest ${palette.mutedText}`}>
                        Reserved Seats
                      </div>
                      <div className="text-2xl sm:text-3xl font-serif font-bold mt-1">
                        {selectedGuest.seat_count}
                      </div>
                    </div>
                  </div>

                  {rsvpConfirmed && (
                    <div className="rounded-2xl bg-emerald-500/15 border border-emerald-500/40 p-4 flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                      <div className="text-xs sm:text-sm space-y-1">
                        <div className="font-bold">
                          Thank you, {selectedGuest.full_name}! Your RSVP has been recorded.
                        </div>
                        <div className={palette.mutedText}>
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
                    {/* Accept / Decline Choice */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setRsvpStatus('attending');
                          if (attendingCount < 1) setAttendingCount(selectedGuest.seat_count);
                        }}
                        className={`p-3.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer ${
                          rsvpStatus === 'attending'
                            ? palette.primaryBtn
                            : palette.secondaryBtn
                        }`}
                      >
                        <Check size={15} />
                        <span>Joyfully Accepts</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setRsvpStatus('declined')}
                        className={`p-3.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer ${
                          rsvpStatus === 'declined'
                            ? 'bg-rose-700 text-white border-rose-700'
                            : palette.secondaryBtn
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
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${palette.inputBg}`}
                        >
                          {Array.from({ length: selectedGuest.seat_count }, (_, idx) => idx + 1).map(
                            (count) => (
                              <option
                                key={count}
                                value={count}
                                className={palette.isDark ? 'bg-[#0F261F] text-[#F5EFE2]' : 'bg-white text-stone-900'}
                              >
                                {count} {count === 1 ? 'Guest Attending' : 'Guests Attending'}
                              </option>
                            )
                          )}
                        </select>
                      </div>
                    )}

                    <div>
                      <label className="flex items-center gap-1.5 text-xs font-semibold mb-1.5">
                        <Utensils size={13} className={palette.accentText} />
                        <span>Dietary Preferences or Allergies (Optional)</span>
                      </label>
                      <input
                        type="text"
                        value={dietaryNotes}
                        onChange={(e) => setDietaryNotes(e.target.value)}
                        placeholder="Vegetarian, nut allergy, gluten-free..."
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${palette.inputBg}`}
                      />
                    </div>

                    <div>
                      <label className="flex items-center gap-1.5 text-xs font-semibold mb-1.5">
                        <Heart size={13} className={palette.accentText} />
                        <span>A Wish for {wedding.couple_names} (Optional)</span>
                      </label>
                      <textarea
                        rows={3}
                        value={guestMessage}
                        onChange={(e) => setGuestMessage(e.target.value)}
                        placeholder="Share a heartfelt note for the couple..."
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${palette.inputBg}`}
                      />
                    </div>

                    {rsvpError && (
                      <div className="rounded-xl bg-rose-500/10 border border-rose-400/40 p-3 text-xs text-rose-500">
                        {rsvpError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={savingRsvp}
                      className={`w-full py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md transition cursor-pointer disabled:opacity-60 ${palette.primaryBtn}`}
                    >
                      {savingRsvp ? 'Saving Your Response...' : 'Confirm RSVP'}
                    </button>
                  </form>
                </div>
              )}
            </section>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
